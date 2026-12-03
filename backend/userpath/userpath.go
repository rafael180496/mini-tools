// Package userpath averigua el PATH que el usuario tiene en su terminal.
//
// Una app de escritorio abierta desde el Dock (macOS) o desde un lanzador
// gráfico (Linux) no hereda el entorno de un shell interactivo, sino uno
// mínimo —`/usr/bin:/bin:/usr/sbin:/sbin`—. Los programas que el usuario
// instaló con nvm, volta, fnm, asdf, mise, el home de pnpm, brew, etc. no
// están ahí, y eso rompe cualquier cosa que la app lance y que a su vez
// necesite esos programas: un hook de husky/lefthook/pre-commit que llama a
// `pnpm`, un agente que busca `node`, un script de proyecto.
//
// Esos gestores no tienen una lista fija de directorios (nvm, por ejemplo,
// guarda cada versión de node en ~/.nvm/versions/node/vX/bin y la activa desde
// el rc del shell), así que la única fuente fiable es preguntárselo al shell
// de login del propio usuario, que es quien corre sus archivos de arranque.
// Se hace una sola vez, en segundo plano, y el resultado se cachea: un login
// shell puede tardar cientos de milisegundos y no debe pagarse en cada
// comando.
//
// En Windows el entorno de una app gráfica sí es el del usuario, así que no se
// hace nada y LoginPath devuelve nil.
package userpath

import (
	"bytes"
	"context"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"time"

	"mini-tools/backend/hidewin"
)

const (
	marker = "__MT_PATH__"

	// resolveTimeout acota el shell de login: un rc file que se cuelga no debe
	// colgar la app, solo dejarla con el PATH heredado.
	resolveTimeout = 3 * time.Second

	// waitDelay corta la espera del stdout cuando el shell ya terminó pero un
	// hijo suyo (lanzado desde un rc file) sigue reteniéndolo.
	waitDelay = 500 * time.Millisecond
)

var (
	warmOnce sync.Once
	pathOnce sync.Once
	cached   []string
)

// Warm lanza la resolución en segundo plano. Es idempotente; sirve para que la
// latencia del shell de login no caiga sobre el primer comando que la necesite.
func Warm() {
	warmOnce.Do(func() {
		go LoginPath()
	})
}

// LoginPath devuelve las entradas del PATH del shell de login del usuario, en
// su orden. Espera a que la resolución termine (la primera vez) y cachea el
// resultado. Devuelve nil si falla, expira o la plataforma es Windows. Solo
// quedan rutas absolutas, sin vacías ni duplicados. El slice devuelto es una
// copia: se puede modificar.
//
// El resultado se resuelve una sola vez por sesión y no se reintenta: si el
// shell de login expira (resolveTimeout) o falla, la caché queda vacía hasta
// reiniciar la app y los procesos siguen con el PATH heredado.
func LoginPath() []string {
	pathOnce.Do(func() { cached = resolve() })
	if len(cached) == 0 {
		return nil
	}
	return append([]string(nil), cached...)
}

func resolve() []string {
	if runtime.GOOS == "windows" {
		return nil
	}
	shell := loginShell()
	if shell == "" {
		return nil
	}

	ctx, cancel := context.WithTimeout(context.Background(), resolveTimeout)
	defer cancel()

	cmd := exec.CommandContext(ctx, shell, "-ilc", printCommand(shell))
	hidewin.Hide(cmd)
	setupProc(cmd)
	cmd.Env = append(os.Environ(), "TERM=dumb")
	cmd.Stdin = nil
	cmd.Stderr = nil
	var stdout bytes.Buffer
	cmd.Stdout = &stdout
	cmd.WaitDelay = waitDelay

	// Un fallo o un timeout no se informa: sin PATH de login la app sigue con
	// el heredado, que es lo que hacía antes. Se aprovecha la salida parcial
	// solo si llegó completa (los dos marcadores).
	_ = cmd.Run()
	return parse(stdout.String())
}

// loginShell es $SHELL si es una ruta absoluta existente; si no, un shell
// que siempre está.
func loginShell() string {
	if s := os.Getenv("SHELL"); filepath.IsAbs(s) {
		if info, err := os.Stat(s); err == nil && !info.IsDir() {
			return s
		}
	}
	fallback := "/bin/sh"
	if runtime.GOOS == "darwin" {
		fallback = "/bin/zsh"
	}
	if info, err := os.Stat(fallback); err == nil && !info.IsDir() {
		return fallback
	}
	return ""
}

// printCommand imprime $PATH entre marcadores, para separarlo del ruido que
// los rc files (motd, banners, avisos de nvm) escriben en stdout. fish no
// expande "$PATH" como una cadena con ':' en todas sus versiones, así que se
// le pide la unión explícita.
func printCommand(shell string) string {
	if filepath.Base(shell) == "fish" {
		return "printf '" + marker + "%s" + marker + "' (string join : $PATH)"
	}
	return "printf '" + marker + "%s" + marker + "' \"$PATH\""
}

// parse extrae el PATH entre el primer par de marcadores.
func parse(out string) []string {
	start := strings.Index(out, marker)
	if start < 0 {
		return nil
	}
	rest := out[start+len(marker):]
	end := strings.Index(rest, marker)
	if end < 0 {
		return nil
	}
	seen := make(map[string]bool)
	var entries []string
	for _, p := range strings.Split(rest[:end], ":") {
		if p == "" || !filepath.IsAbs(p) || seen[p] {
			continue
		}
		seen[p] = true
		entries = append(entries, p)
	}
	return entries
}
