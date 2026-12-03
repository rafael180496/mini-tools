//go:build !windows

package userpath

import (
	"os/exec"
	"syscall"
)

// setupProc arranca el shell en una sesión nueva (Setsid) y, al cancelarse,
// mata todo su grupo de procesos.
//
// Sin sesión propia, un shell interactivo lanzado desde una terminal (p. ej.
// `wails dev`) queda en el grupo foreground del tty: puede leer de /dev/tty y
// recibir SIGTTIN/SIGTTOU, y los nietos que lance un rc file sobreviven a la
// cancelación porque CommandContext solo mata al shell. Con Setsid no hay tty
// controlador, y matar el grupo entero se lleva a esos nietos.
func setupProc(cmd *exec.Cmd) {
	cmd.SysProcAttr = &syscall.SysProcAttr{Setsid: true}
	cmd.Cancel = func() error {
		if cmd.Process == nil {
			return nil
		}
		return syscall.Kill(-cmd.Process.Pid, syscall.SIGKILL)
	}
}
