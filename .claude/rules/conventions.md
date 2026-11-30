# Convenciones — mini-tools

## Go

- Paquetes en minúsculas, sin guiones bajos (`vaultgate`, no `vault_gate`).
- Errores: envolver con contexto (`fmt.Errorf("...: %w", err)`), nunca silenciar un error de conexión/cifrado.
- IDs generados con `crypto/rand` + `encoding/hex.EncodeToString`, no `google/uuid` (mantiene mínimas las dependencias).
- Un solo `*sql.DB` por conexión activa, guardado en `pool_manager.go`; nunca abrir una conexión nueva por query.
- Todo método bindeado en `App` que toque el vault o una conexión debe revisar el flag `unlocked` del `vaultgate` antes de ejecutar.
- Nunca loguear (`fmt.Println`, `log.Print*`, etc.) un DSN, un password, ni filas de resultados — ni en rutas de debug.

## Frontend (React/TypeScript)

- Componentes en PascalCase, un componente por archivo, agrupados por dominio bajo `src/components/<dominio>/`.
- **Desviación del plan original:** el estado cross-cutting (tabs abiertas, conexión activa, resultados en streaming, tema) NO vive en Zustand — terminó siendo todo `useState`/props, mayormente concentrado en `Workspace.tsx` y pasado hacia abajo (ver `.claude/specs/architecture.md`). No introducir una librería de estado global nueva salvo que el prop-drilling se vuelva real problema, no solo "se ve feo".
- Componentes gateados por un booleano de mostrar/ocultar (no los que se renderizan siempre) se cargan con `React.lazy` + `Suspense` — ver `ConnectionDialog`/`ExplainPlanPanel` en `Workspace.tsx` como ejemplo. No envolver en lazy algo que se monta incondicionalmente, ni algo que hace falta de inmediato (Monaco).
- **Desviación del plan original:** no hay wrapper `wailsClient.ts` — los componentes importan `../../wailsjs/go/main/App` directamente, es el patrón establecido en todo el código existente.
- Tailwind: usar la clase `dark` en `<html>` como fuente de verdad del tema (ver `@custom-variant dark` en `globals.css`, aplicada por `frontend/src/hooks/useTheme.ts`), nunca depender de `prefers-color-scheme` como estado real de la app. El tema se persiste en el vault (`backend/vault/settings_repo.go`, tabla `settings` sin cifrar) vía `GetSettings`/`SetTheme` — los únicos métodos de `App` que no requieren el vault desbloqueado, ver [.claude/rules/technical.md](technical.md) punto 5.
- **Todo `<button>` (y cualquier otro control interactivo: `<select>`, checkboxes con significado no obvio, iconos clicables) debe llevar `title="..."`.** El texto tiene que explicar QUÉ hace y, cuando no sea obvio, POR QUÉ importa o cuándo usarlo — pensado para alguien que abre la app por primera vez y no conoce el dominio (transacciones, EXPLAIN, vault, etc.), no una repetición del label del botón (`title="Guardar"` sobre un botón "Guardar" no aporta nada). Si el botón cambia de comportamiento según estado (disabled, loading, condicional), el `title` debe reflejar ese estado — ver `regenerateProjectDocs`/el botón "Regenerar CLAUDE.md" en `Workspace.tsx` como ejemplo de tooltip descriptivo, o el botón "Test Connection" en `ConnectionDialog.tsx` como ejemplo de tooltip condicional (nunca dejar la rama "no aplica" en `undefined` — siempre hay que explicar algo). Esto aplica a **toda funcionalidad nueva** de acá en adelante, sin excepción — no es opcional ni se puede dejar "para después".
- **Sistema de diseño: Material Design 3 (post-lanzamiento), ver [.claude/specs/design-system.md](../specs/design-system.md) para el detalle completo — es de lectura obligatoria antes de tocar cualquier estilo.** Reemplazó la paleta neutral de Tailwind. En resumen, para todo componente nuevo o editado:
  - Colores: solo los tokens semánticos del `@theme` (`bg-primary`, `text-on-surface-variant`, `bg-surface-container-high`, etc.) — nunca `neutral-*`/`emerald-*`/`red-*`/`amber-*` de Tailwind directo, esos ya no existen en la paleta activa de la app.
  - Iconos: siempre `<Icon name="..." />` (`frontend/src/components/Icon.tsx`, Material Symbols Outlined self-hosted) — nunca emoji, nunca texto Unicode como ícono (✕, ▸, ⏻, etc.), nunca escribir el `<span className="material-symbols-outlined">` a mano. Verificar que el nombre del ícono existe antes de usarlo (fonts.google.com/icons, familia Outlined) — un nombre inválido renderiza como texto roto sin ningún error.
  - Tipografía: `font-sans` (Hanken Grotesk, texto de UI) y `font-mono` (JetBrains Mono, código/datos/rutas) ya están remapeados globalmente — no hace falta ni hay que declarar una fuente por componente.
  - Todo se sirve local (self-hosted) — la app es 100% offline, nunca agregar un `<link>` a Google Fonts ni ningún otro CDN de assets.
- **Configuración general de la app (no de una conexión particular) vive en `SettingsDialog.tsx`, abierto desde el engranaje del PIE de la barra lateral (`components/sidebar/Sidebar.tsx`, junto al tema, la ayuda y la versión) — nunca suelta en el toolbar principal.** El engranaje estaba en la barra del editor (`Workspace.tsx`) y se mudó: esa barra no se muestra en una nota, una terminal local, una petición HTTP ni un repositorio, así que un ajuste de toda la app dejaba de existir según qué pestaña estuviera abierta. Todo control que valga para la aplicación entera —y no para la pestaña activa— va en ese pie. Backup vault y "Recordar clave" se movieron ahí desde la fila de acciones del toolbar por esta regla. Cualquier preferencia nueva de la app (no de una conexión ni de una tabla puntual) se agrega dentro de ese modal, no como botón/checkbox nuevo en el toolbar.
- **Nunca `window.confirm()`/`window.alert()` nativos — usar `ConfirmDialog.tsx` (genérico) o `PasswordConfirmDialog.tsx` (si hace falta reconfirmar la clave maestra).** Un `window.confirm()` dentro del webview de Wails no se percibe obviamente como un diálogo — ya causó confusión real dos veces: el linter de `SELECT *` ("no me deja ejecutar") y el botón de borrar historial ("no borra", cuando en realidad el usuario nunca confirmaba un diálogo nativo poco visible). Cualquier acción que necesite confirmación usa el modal temado, consistente con el resto de la UI.

## Textos de la interfaz — siempre por i18n (inglés y español)

**Regla dura, sin excepción desde la fase 1 de [.claude/specs/i18n.md](../specs/i18n.md):
ningún texto que vea el usuario se escribe a mano en un componente.** Todo sale
del diccionario (`frontend/src/i18n/`), en inglés **y** en español, en el mismo
cambio. Vale para texto entre etiquetas, `title`, `placeholder`, `aria-label`,
ítems de menú, mensajes de error y avisos, confirmaciones y los `label`/`hint`
de las opciones de un `Select`.

- **Cómo se lee:** `const t = useT()` en el componente y `t.<área>.<clave>`.
  Fuera de un componente (lib/, un callback que no está en render), `t()` en el
  momento de usarlo — **nunca** guardar un texto en una constante de módulo: se
  queda en el idioma con el que arrancó. Una lista de opciones con texto
  (presets, catálogos) se arma dentro del componente, o guarda la clave y no el
  texto.
- **Con datos:** el texto es una función en el diccionario
  (`deleteConfirm: (p: {title: string}) => \`«${p.title}» se borra…\``), no una
  concatenación en el componente: el orden de las palabras cambia entre
  idiomas. Los plurales también se resuelven ahí.
- **Dónde va:** cada área tiene su archivo (`i18n/es/<área>.ts` + su par en
  `i18n/en/`). `common` solo para lo que significa lo mismo en todas partes
  (Cancelar, Guardar, Cargando…). El español es la referencia de forma y el
  inglés se tipa contra él: una clave que falta en inglés no compila.
- **Qué NO se traduce:** los datos del usuario (nombres de conexiones, notas,
  resultados), los nombres técnicos y marcas (SQL, Git, Redis, `HEAD`), y las
  fechas leídas de una base en hora de pared. Fechas y números generados por la
  app usan `formatDateTime`/`formatNumber` de `i18n`, que respetan el idioma.
- **Chequeo:** `./scripts/i18n-check.sh` falla si un archivo suma texto escrito
  a mano respecto de `scripts/i18n-baseline.txt`. Mientras dura la migración,
  la línea base solo baja (`--update` tras migrar); en la fase 9 queda vacía.
  Correrlo antes de cerrar cualquier tarea que toque el frontend.
- **Capturas:** `UISHOT_LANG=es|en ./scripts/uishot.sh …`. Una pantalla nueva se
  mira en los dos idiomas: un texto en inglés suele ser más corto y uno en
  español más largo, y es ahí donde un botón se corta.
- **La ayuda también** (`index.html`): todo tema nuevo o cambiado se escribe en
  los dos idiomas en el mismo cambio (ver la sección de la ayuda, más abajo, y
  la fase 8 del plan).
- **El backend también** (fase 7): todo mensaje que Go pueda devolverle a la
  interfaz —errores de bindings, rótulos, avisos, prompts a agentes— se escribe
  con `backend/i18n` (`i18n.Msg{ES, EN}` + `i18n.Errorf`/`i18n.New`/`i18n.T`),
  nunca con `fmt.Errorf("texto")` a mano. Nunca comparar contra el texto de un
  error: en Go, `errors.Is` con un sentinel; en el frontend, un código
  (`i18n.NewCoded` + `errorCode()`).
- **El idioma por defecto es inglés** mientras el usuario no elija otro; se
  guarda en `settings.language` y se lee antes de desbloquear el vault
  (`GetSettings`/`SetLanguage`, excepción de la regla 5 de technical.md).

## Testing

- **No escribir tests, ni en backend (`_test.go`) ni en frontend**, para ahorrar tokens. Verificar cada fase manualmente: `go build ./...`, `go vet ./...`, `wails build`, y correr la app (`scripts/start.sh` o `wails dev`) para probar el flujo real.
- Los tests de las Fases 1-3 (`backend/**/*_test.go`) ya existen y se dejan como están — no se borran retroactivamente — pero no se agregan tests nuevos a partir de esta regla en adelante.

## Commits / PRs

- **Regla dura — Commits solo con permiso explícito, cada vez.** Por defecto nunca `git add`, `commit`, `push`, merge, tags ni PRs —ni Claude ni ningún sub-agente—: los cambios quedan en el árbol de trabajo. La única excepción es que el usuario lo autorice **en esa misma conversación y para ese cambio**; un permiso no vale para el siguiente, y Claude **siempre pregunta antes** (nunca lo hace por iniciativa propia). Con el permiso, el flujo es fijo: commit en `develop` → merge de `develop` en `main` → tag `vX.Y.Z` sobre `main` (si es una versión) → push de `develop`, `main` y el tag. Nunca `push --force`, reescribir historia ni borrar ramas o tags; los sub-agentes nunca commitean.
- Cada fase del plan (`.claude/specs/`, ver historial de planning) es idealmente un commit o PR separado, con su propio criterio de "listo" verificado antes de pasar a la siguiente — pero el commit en sí lo arma el usuario.

## Bindings de Wails

- **Nunca escribir a mano un tipo en `frontend/wailsjs/go/models.ts`.** Ese
  archivo lo regenera `wails build` y borra lo agregado. Si un tipo de Go no
  aparece en la firma de ningún binding, el generador **no lo emite**: se
  define en el frontend (ver `components/http/httpShared.ts`). Detalle del
  incidente en [go-react-contract.md](../specs/go-react-contract.md).
- Antes de empaquetar, correr `python3 scripts/check-bindings.py`: compara
  `App.js`, `App.d.ts` y los métodos de `*App`, y verifica que toda clase
  que el frontend usa exista en los modelos generados.

## Equipo de agentes (3 roles)

Toda tarea de código pasa por el equipo de [.claude/agents/](../agents/), bajo **mando centralizado**:

- **El orquestador asigna siempre primero.** Ningún `fullstack-dev` ni `qa-reviewer` actúa sin un brief del `architect-orchestrator`, que evalúa y descompone cada tarea antes.
- **El orquestador nunca desarrolla.** No escribe ni edita código de implementación, ni siquiera una línea: solo arquitectura, `.claude/specs/`, asignación, supervisión y aprobación final. Su `Edit`/`Write` es para specs, `CLAUDE.md` y `.claude/rules/`.
- **El orquestador revisa siempre después.** Revisa el `CHANGED`/`SUMMARY`/`BLOCKERS` de los devs antes del sync y de QA, y los dos dictámenes de QA antes de cerrar. Nada avanza de etapa sin su revisión.

| Agente | Modelo y esfuerzo | Estilo | Rol |
| --- | --- | --- | --- |
| `architect-orchestrator` | Opus, **medium** (escala a high/máximo solo cuando él lo declara: problema muy difícil, decisión crítica, bug que persiste) | lenguaje natural y detallado con el usuario, **nunca** caveman | dueño de `.claude/specs/` y de la arquitectura: divide el plan en sub-tareas atómicas con criterios de aceptación, fija el contrato, delega, sincroniza, lanza QA y cierra |
| `fullstack-dev` ×2 | Sonnet, **high** | `/caveman full`; cierra con `CHANGED` / `SUMMARY` / `BLOCKERS` | implementan en paralelo su sub-tarea de punta a punta (Go → binding → React), sin archivos compartidos |
| `qa-reviewer` ×2 | Haiku, **medium** | `/caveman ultra`; `PASS` o `FAIL` + `- [HIGH\|MED\|LOW] archivo:línea -> defecto -> fix` | auditan `git diff HEAD`: QA 1 contrato y spec, QA 2 edge cases y seguridad |
| `marketing` | Opus, medium | — | difusión (videos, redes, Patreon) en `share/`; fuera del ciclo de una feature |

Ciclo por feature:

1. **Planificación** (`architect-orchestrator`): Graphify si existe, spec en `.claude/specs/` dividido en sub-tareas atómicas con criterios verificables, plan explicado al usuario en lenguaje normal.
2. **Implementación en paralelo**: dos `fullstack-dev` en un solo mensaje, sin archivos compartidos (puntos de choque: `app.go`/`main.go`, `frontend/wailsjs/`, `backend/vault/migrations.go`, i18n, `CHANGELOG.md`, `index.html`/`es/index.html`, `Workspace.tsx`, `go.mod`/`package.json`).
3. **Revisión dev y sync de código**: el orquestador revisa los dos reportes y después corre **un** `codegraph sync` sobre los cambios consolidados (no por archivo ni por dev).
4. **QA en paralelo**: dos `qa-reviewer` en un solo mensaje sobre el diff de la sub-tarea.
5. **Revisión QA, corrección y cierre**: el orquestador revisa los dos dictámenes; con `FAIL`, solo las viñetas vuelven al dev dueño; con dos `PASS`, verificación final (`go build`/`vet`/`test`, `pnpm build`, `i18n-check.sh`, `check-bindings.py` si cambiaron bindings), `graphify update .` si cerró la feature o cambió un spec, y resumen al usuario.

Si el `architect-orchestrator` corre como sub-agente sin la herramienta `Agent`, devuelve los briefs `dev A` / `dev B` y la sesión principal los lanza en un mismo mensaje. Los agentes de `.claude/agents/` se cargan al abrir la sesión: tras crear o editar uno, reiniciar Claude Code (o `/agents`).

## CodeGraph y Graphify

- Este repo tiene `.codegraph/` (índice de símbolos/edges). **`codegraph sync` se corre una sola vez por lote, no tras cada archivo**: cuando los `fullstack-dev` terminan su sub-tarea (justo antes de lanzar a los `qa-reviewer`) y antes de dar una tarea por cerrada. Lo corre el `architect-orchestrator` (o la sesión principal si trabaja sola); los devs no lo corren. Es incremental, rápido y seguro. No hay hooks de auto-sync por archivo y no se agregan. **No** correr `codegraph init`/`index`/`uninit` salvo pedido explícito del usuario.
- **Graphify = capa macro, CodeGraph = capa micro, nunca los dos para la misma pregunta.** Graphify (`graphify query "…"`, `graphify explain "X"`, grafo en `graphify-out/`) responde qué spec, regla o documento cubre algo y cómo se relacionan los módulos; CodeGraph, dónde está un símbolo, quién lo llama y qué rompe un cambio. Mientras no exista `graphify-out/graph.json`, la capa macro es el índice de `CLAUDE.md`, `.claude/specs/` y `.claude/rules/`. El grafo inicial se construye con `/graphify .` (consume tokens: lo decide el usuario).
- **`graphify update .` solo al crear o modificar un spec o al cerrar una feature completa**, nunca en ediciones intermedias.

## CHANGELOG — todo cambio se acumula en `[Unreleased]` primero

- **Regla dura: todo feature, fix o mejora se anota en `CHANGELOG.md` bajo
  `## [Unreleased]` en el momento en que se hace, como parte de la misma
  tarea** — no al final, no "cuando se empaquete", y **nunca directamente
  bajo una sección de versión**. `[Unreleased]` es el changelog temporal
  donde se junta todo lo que todavía no salió.
- **Al sacar una versión, ese contenido se mueve** (no se copia) de
  `[Unreleased]` a una sección nueva `## [X.Y.Z] - AAAA-MM-DD`, y
  `[Unreleased]` queda como encabezado vacío para la próxima tanda. Ese
  volcado es el paso 7 del proceso de [releases.md](../specs/releases.md);
  esta regla es la otra mitad: lo que garantiza que haya algo correcto
  para volcar.
- **Una sección de versión ya publicada no se toca nunca más.** Si la
  versión ya está commiteada/tageada, su sección es historia: un cambio
  posterior va a `[Unreleased]`, aunque la versión sea de hace cinco
  minutos y todavía no se haya pusheado.
- **Por qué existe esta regla (error real, no hipotético):** en la sesión
  de 0.5.0 se agregaron features *después* de empaquetar y commitear esa
  versión, y se escribieron directamente bajo `## [0.5.0]` en vez de
  `[Unreleased]`. Resultado: la sección de una versión ya publicada
  decía cosas que ese binario no tenía, y hubo que reconstruir a mano qué
  entraba en 0.5.0 y qué en 0.5.1 leyendo el historial de git. Anotar en
  `[Unreleased]` sobre la marcha hace que el corte de versión sea mecánico
  en vez de arqueológico.
- Formato de cada entrada: una línea por feature/fix, agrupada bajo
  `### Agregado` / `### Corregido` / `### Mejorado` según corresponda, con
  el mismo nivel de detalle que las entradas existentes (qué cambió y por
  qué le importa a quien lo lee) — nunca "varias mejoras" ni "fixes
  varios".

## `index.html` — la AYUDA, se actualiza con el mismo cambio

`index.html` (raíz del repo, publicado con GitHub Pages) es la **documentación
de la app entera**, con forma de sitio de ayuda: índice jerárquico a la
izquierda, **un tema por pantalla**, «en esta página» a la derecha, buscador y
anterior/siguiente. No es una landing con secciones apiladas: nadie recorre una
documentación de arriba abajo, entra buscando una cosa.

### Dos idiomas, dos archivos

Desde la fase 8 de [i18n.md](../specs/i18n.md) la ayuda son **dos páginas**:

| Archivo | Idioma | URL publicada |
| --- | --- | --- |
| `index.html` | inglés | `https://rafael180496.github.io/mini-tools/` |
| `es/index.html` | español | `https://rafael180496.github.io/mini-tools/es/` |

- **Todo tema nuevo o cambiado se escribe en las DOS en el mismo cambio.** Una
  página que se adelanta a la otra es una ayuda que dice cosas distintas según
  el idioma, y nadie lo nota hasta que alguien pregunta.
- **Los `id` son idénticos en las dos** (temas, `<h2>`, enlaces `href="#…"`), y
  no se traducen. La app abre la ayuda con un enlace profundo (`#tema`) en el
  idioma activo, y el selector de idioma de la barra (`#langsw`) lleva el
  `#fragmento` actual a la otra página: un id que difiere rompe las dos cosas.
  Chequeo rápido: `diff <(grep -o 'id="[^"]*"' index.html | sort) <(grep -o 'id="[^"]*"' es/index.html | sort)` tiene que salir vacío.
- **Rutas relativas**: `es/index.html` vive un nivel más abajo, así que sus
  capturas son `../docs/screenshots/…` (en inglés, `docs/screenshots/…`).
- **El CSS y el script son idénticos** en las dos. Los textos que arma el script
  (sin resultados, migas, Anterior/Siguiente, Copiar) salen de
  `window.HELP_TEXT`, un `<script>` chico justo antes del principal: es lo único
  que cambia entre las dos. Un cambio de comportamiento se copia tal cual a la
  otra página.

### Regla dura

**Todo módulo nuevo, y toda funcionalidad que cambie lo que un usuario puede
hacer, se documenta en la ayuda —`index.html` (inglés) y `es/index.html`
(español)— en la misma tarea** — igual que la entrada del CHANGELOG. No
"después", no "cuando haya tiempo".

**Qué NO cuenta**: un arreglo interno, un refactor, una optimización, un bug que
nadie llegó a notar. Si el usuario no puede hacer nada nuevo ni distinto, no va.

### Dónde va cada cosa

| Cambio | Dónde |
| --- | --- |
| Módulo nuevo | **Grupo nuevo** en el índice (`<button class="grp">` + su `<ul>`) con un tema por asunto, cada uno con su captura y **al menos un ejemplo de uso concreto** |
| Funcionalidad que es un asunto en sí mismo | **Tema nuevo** (`<article class="topic">`) dentro del grupo que le corresponde, más su `<li><a href="#id">` en el índice |
| Detalle de algo que ya está documentado | **`<h2>` nuevo** dentro del tema existente — así entra solo en «En esta página» y en el buscador |
| Algo que cambia el flujo de punta a punta | Un tema más en el grupo **Recetas**, que es la parte que más se lee |
| Atajo de teclado nuevo | La tabla del tema `#atajos` |

### Cómo se escribe un tema

```html
<article class="topic" id="modulo-asunto" data-title="Título corto del tema">
  <h1>Título del tema</h1>
  <p class="lead">Una frase que diga qué resuelve.</p>

  <h2 id="modulo-asunto--seccion">Sección</h2>
  ...
</article>
```

- **`data-title`** es lo que aparece en las migas, en anterior/siguiente y en el
  buscador. Sin él se cae al texto del enlace del índice.
- **El `id` de cada `<h2>` es `<id-del-tema>--<ancla>`.** El router resuelve el
  tema cortando por el `--`, así que un `<h2>` con otro prefijo rompe el enlace
  profundo.
- **Todo `<pre>` va envuelto en `<div class="codewrap">`**, que es lo que le
  agrega el botón de copiar.
- Llamadas: `.note` (dato), `.note tip` (consejo), `.note warn` (advertencia),
  cada una con su `<span class="lbl">`. Procedimientos con `<ol class="steps">`,
  tablas dentro de `<div class="tablewrap">`.

### Lo que NO hay que mantener a mano

El orden de los temas, las migas, el anterior/siguiente, «En esta página» y el
índice del buscador **se derivan del propio índice y del DOM** al cargar la
página. Alcanza con agregar el `<article>` y su `<li>` en el índice: no hay una
segunda lista que actualizar. Es a propósito — dos listas que hay que mantener
en sincronía terminan divergiendo, y acá el síntoma sería un «siguiente» que
lleva a otro lado.

### Capturas y peticiones externas

- **Las capturas van por idioma**: inglés en `docs/screenshots/` (la usa
  `index.html`), español en `docs/screenshots/es/` (la usa `es/index.html`).
  `./scripts/help-shots.sh [archivo]` las regenera en los dos idiomas a partir
  de una tabla archivo → vista del banco → tamaño; una captura nueva de la ayuda
  se agrega a esa tabla, así se puede volver a sacar cuando la pantalla cambie.
- **Las capturas salen de `./scripts/uishot.sh`**, nunca de una instalación
  real: hay que agregar la vista al banco (`frontend/src/uishot.tsx`) con datos
  inventados. Una captura de la app de verdad mete rutas, hosts y nombres de
  alguien en una página pública. `UISHOT_SCALE=150` sirve para comprobar que la
  pantalla sigue entrando con el tamaño de letra agrandado.
- **La página no hace una sola petición externa**: sin CDN, sin fuentes
  remotas, sin analítica. Es la misma promesa que hace el programa, y romperla
  en su propia documentación sería la peor forma de romperla. Los colores salen
  de `frontend/src/styles/globals.css` — si el tema de la app cambia, se copian
  de ahí.

### Al sacar una versión

Se revisa entera, no solo lo último que se tocó: es el paso 8 de
[releases.md](../specs/releases.md). Por cada entrada que se volcó al CHANGELOG
de esa versión hay que preguntarse si cambia lo que el usuario puede hacer; si
sí, la ayuda tiene que decir **cómo se usa**, no solo que existe. Se actualiza
también la insignia de versión de la barra (`<span class="ver">`) y la línea del
pie, en las dos páginas. Y lo que salió publicado deja de estar en el bloque «En desarrollo» del
README.

**Por qué es una regla y no una buena costumbre.** El README lo lee quien ya
decidió mirar el repo; `index.html` lo lee quien ya tiene la app y no sabe cómo
se hace algo — y quien todavía no sabe que la herramienta existe. Una
funcionalidad que no está ahí, para esos lectores no existe, y es exactamente la
que nadie va a usar.

## Releases

- **Cualquier mención de "empaquetar"/"empaquetá"/"empaquete" u "oficial" en el contexto de compilar es un trigger fijo, no se interpreta caso a caso:** ejecutar el proceso completo de [.claude/specs/releases.md](../specs/releases.md) — no alcanza con correr `package-macos.sh` y listo. Incluye bumpear la versión (`bump-version.sh patch` por default, ya no es opcional en este flujo), armar/actualizar `releases/<os>/` con el `.dmg`, su checksum SHA-256, un `README.md` con compatibilidad real (arquitectura verificada + nota sobre `LSMinimumSystemVersion` del plist vs. el piso real de macOS), reflejar esos datos (con link directo al `.dmg`) en el `README.md` raíz, **y volcar `CHANGELOG.md` (mover `[Unreleased]` a `[X.Y.Z] - fecha`, con los features/fixes nuevos de la sesión)**.
- El `.dmg`/artefacto empaquetado **sí se versiona en git** dentro de `releases/<os>/` — no agregarlo a `.gitignore`. Decisión explícita del usuario: el link del README tiene que bajar el binario directo desde GitHub. Desde el workflow de release **además es obligatorio**: lo que se publica es literalmente ese archivo, así que un tag empujado sin el artefacto de esa versión commiteado falla en CI.
- **El `git add`/`commit`/merge/tag/`push` de todo esto solo se hace con el permiso explícito del usuario y preguntando siempre** — ver la regla dura en "Commits / PRs" arriba. Sin permiso, dejar el `.dmg` + docs actualizadas en el working tree y listo; con permiso: commit en `develop` → merge en `main` → tag → push.

## Migraciones del vault

- **Regla dura, no solo convención:** `vault.db` ya está instalado en varias máquinas con datos reales (conexiones, historial, settings). Toda columna o tabla nueva se agrega vía migración — nunca borrando/recreando la base, ni siquiera "momentáneamente" para probar algo local. Ver [.claude/rules/technical.md](technical.md) punto 13.
- Para agregar una migración nueva: agregar una entrada `migration{version: N, ...}` en `backend/vault/migrations.go`, mantenerla aditiva (nunca `DELETE`/`DROP`/mutar filas, nunca tocar `vault_meta`; la única excepción es la 51, que retira datos de una funcionalidad eliminada y se decidió explícitamente — ver [technical.md](technical.md) punto 13), verificar con el patrón de script efímero sandboxeado (`HOME=$(mktemp -d) go run ./tmp_xxx`, nunca commiteado); el `codegraph sync` va con el lote, ver «CodeGraph y Graphify». Ver [.claude/specs/vault-migrations.md](../specs/vault-migrations.md) para el diseño completo y el porqué.
- El `CREATE TABLE IF NOT EXISTS settings (...)` (y demás tablas) en `backend/vault/store.go` está congelado como la definición de la versión 1 — no se le agregan columnas directamente ahí ni para una instalación nueva. Una instalación nueva y una que actualiza deben terminar en el mismo camino: crear la tabla base (versión 1) y después aplicar las mismas migraciones que cualquier otra. Ver `open_tabs`/`sidebar_collapsed`/`editor_height` en `settings` como precedente — ninguna de las tres está en el `CREATE TABLE` de `store.go`, las tres llegaron por `ALTER TABLE ... ADD COLUMN` en `migrations.go`.

## Bindings en el camino de una tecla: nunca dejar una promesa colgada

Un pánico dentro de un método bindeado NO llega al frontend como error: Wails lo
recupera y contesta `Callback("")`, que el runtime no puede parsear, así que la
promesa queda pendiente para siempre (y `Call` no tiene timeout). Un solo caso
así mató el autocompletado de SQL hasta reabrir la pestaña.

Para todo binding que se llame por tecla o por movimiento del cursor:
`defer recoverEditorCall(...)` del lado de Go **y** `settled()` del lado del
editor. Detalle y por qué en
[.claude/specs/go-react-contract.md](../specs/go-react-contract.md).
