# mini-tools

App de escritorio tipo DataGrip para Oracle/PostgreSQL/SQLite. Go + Wails v2 + React + Tailwind. Sin Electron. Filosofía: simple, minimalista, sin feature bloat.

`README.md` (raíz) es la presentación pública del repo — no confundir con este archivo.

Este archivo es solo un índice; el contenido real vive en archivos dedicados, cada uno enfocado en una sola cosa:

| Archivo | Qué tiene |
| --- | --- |
| [docs/SPEC.md](docs/SPEC.md) | Spec funcional completo (intención original del proyecto) |
| [index.html](index.html) | **Sitio de ayuda público** (GitHub Pages): índice jerárquico, un tema por pantalla, buscador y anterior/siguiente. Documenta cómo se usa cada módulo. Se actualiza con el mismo cambio que agrega un módulo o una funcionalidad — ver la regla en `conventions.md` |
| [.claude/specs/architecture.md](.claude/specs/architecture.md) | Stack y estructura de carpetas **actuales** (mantenido fase a fase, con notas de desviación vs. el plan original) |
| [.claude/specs/commands.md](.claude/specs/commands.md) | Comandos de dev/build/test, wrappers de `scripts/` |
| [.claude/specs/releases.md](.claude/specs/releases.md) | Proceso de empaquetado/publicación (`releases/<os>/`) — trigger "compila la versión oficial" |
| [.claude/specs/go-react-contract.md](.claude/specs/go-react-contract.md) | Contrato completo de bindings `App` (Go↔React), fase por fase |
| [.claude/specs/vault-migrations.md](.claude/specs/vault-migrations.md) | Sistema de migraciones del vault (schema_migrations, cómo agregar una migración, verificación) |
| [.claude/specs/design-system.md](.claude/specs/design-system.md) | Sistema de diseño Material Design 3 — tokens de color, tipografía/iconos self-hosted, mapeo semántico. Leer antes de tocar cualquier estilo. |
| [.claude/specs/agentic-git-workbench.md](.claude/specs/agentic-git-workbench.md) | **Implementado, S0 a S9.** Plan segmentado para editar código en el módulo Git (CodeMirror multi-lenguaje) e integrarlo con los CLIs agénticos: skills del repo, MCP, `.md` agénticos, chat y acciones agénticas sobre Git |
| [.claude/specs/vault-notes.md](.claude/specs/vault-notes.md) | Módulo de notas: cifrado por columna, cortafuegos de privacidad (`is_private`), grafo de WikiLinks por hash de título y diseño del buscador. Leer antes de tocar `backend/vault/notes*` o `components/notes/` |
| [.claude/specs/sistema-agentico-unificado.md](.claude/specs/sistema-agentico-unificado.md) | **Fases 1-7 implementadas y verificadas** (queda el empaquetado de la 2.0.0, que es un trigger del usuario). Plan 1.4.0 → 2.0.0: chat integral único para todos los módulos, sistema `@` de contexto, IA en bases de datos y SSH/SFTP, módulo nuevo Vault Notes (grafo + bloques, cifrado), servidor MCP nativo embebido y AI Access Firewall |
| [.claude/specs/http-client.md](.claude/specs/http-client.md) | **Implementado (las nueve fases).** Plan en fases del módulo de peticiones HTTP: colecciones estilo Postman en el vault, import/export Postman v2.1 con round-trip, variables de entorno/colección, auth estándar con herencia, cuerpos con archivos, snippets de código, docs sobre Vault Notes e IA |
| [.claude/specs/harness-mejoras.md](.claude/specs/harness-mejoras.md) | Plan por fases: conectar el MCP con un clic, recuerdo automático del cerebro, paridad de OpenCode en Consumo/Límites/Plan, revisión cruzada con contexto, instrucciones con un clic y pulidos del chat |
| [.claude/specs/ux-ade-redesign.md](.claude/specs/ux-ade-redesign.md) | **Completado (F0–F9.4 + migración 66).** Rediseño UX hacia Agent Development Environment (ADE) unificado: Proyectos + Git + Archivos + Ramas + Agentes, Chat Harness, Terminal Harness Multi-Agente PTY Grid, búsqueda de archivos en `⌘K`, módulos del sidebar personalizables en SQLite, `Select` con buscador y logo de la guacamaya |
| [.claude/rules/technical.md](.claude/rules/technical.md) | Restricciones técnicas duras y no negociables (cgo, `database/sql`, cifrado, tamaño de binario, migraciones, etc.) |
| [.claude/specs/i18n.md](.claude/specs/i18n.md) | **Completo (fases 0 a 9).** Frontend, backend (`backend/i18n`) y ayuda. Inglés y español: núcleo sin dependencias (`frontend/src/i18n/`), idioma guardado en `settings.language` (inglés por defecto), chequeo `scripts/i18n-check.sh` y el plan de migración por módulo. La regla permanente está en `conventions.md` («Textos de la interfaz») |
| [.claude/rules/conventions.md](.claude/rules/conventions.md) | Convenciones de Go/frontend, testing, commits, equipo de agentes, CodeGraph y Graphify, y la regla de mantener `index.html` (el sitio de ayuda de GitHub Pages) al día con cada módulo o funcionalidad nueva — incluye cómo se escribe un tema |
| [.claude/agents/](.claude/agents/) | Sub-agentes del repo, equipo de 3 roles: `architect-orchestrator` (Opus, esfuerzo medio, escala solo cuando lo declara — mando centralizado: asigna toda tarea antes de que actúe un subagente, nunca escribe código de implementación y revisa cada resultado antes de avanzar; dueño de `.claude/specs/`, planea, reparte, sincroniza CodeGraph por lote, lanza QA y cierra), `fullstack-dev` ×2 (Sonnet, esfuerzo alto, caveman full — implementan en paralelo y preparan la versión) y `qa-reviewer` ×2 (Haiku, esfuerzo medio, caveman ultra — auditan el diff: PASS/FAIL), más `marketing` (Opus, esfuerzo medio — videos, textos para redes y Patreon; produce en `share/`, ignorado por git). Flujo y reglas en `conventions.md` («Equipo de agentes») |
| [.claude/skills/mini-tools-patterns/SKILL.md](.claude/skills/mini-tools-patterns/SKILL.md) | Patrones de conectores/queries/theming — consultar antes de tocar un motor de BD, el executor, o el sistema de temas |

Antes de un cambio no trivial: leer `architecture.md` para el estado actual, `go-react-contract.md` si toca `app.go`, `vault-migrations.md` si toca el schema de `vault.db`, `design-system.md` si toca cualquier estilo/color/ícono/fuente del frontend, y el `SKILL.md` si toca conectores/executor/explain/theming — tienen las desviaciones reales vs. lo planeado y los bugs ya encontrados, para no repetirlos.
