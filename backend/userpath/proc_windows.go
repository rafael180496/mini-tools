//go:build windows

package userpath

import "os/exec"

// setupProc no hace nada en Windows: resolve no lanza ningún shell allí.
func setupProc(*exec.Cmd) {}
