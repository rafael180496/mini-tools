# mini-tools

![Versión](https://img.shields.io/badge/versi%C3%B3n-2.10.8-6750A4)
![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Go](https://img.shields.io/badge/go-1.26-00ADD8)
![Wails](https://img.shields.io/badge/wails-v2-DF0000)
![Binario](https://img.shields.io/badge/binario-78MB-success)
![Sin telemetría](https://img.shields.io/badge/telemetr%C3%ADa-ninguna-informational)
[![Documentación](https://img.shields.io/badge/documentaci%C3%B3n-leer%20online-6750A4)](https://rafael180496.github.io/mini-tools/)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-apoyar-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/rhidalgo)
[![Patreon](https://img.shields.io/badge/Patreon-suscribirse-F96854?logo=patreon&logoColor=white)](https://www.patreon.com/16966547/join)
[![Listed on ValtersIT IT Projects](https://www.valtersit.com/it-projects/badge.svg)](https://www.valtersit.com/it-projects/)

### Tu cliente de base de datos, tu cliente HTTP, tu terminal, tu cliente Git y tus agentes de IA — en un solo binario de menos de 80 MB.

Sin Electron. Sin JVM. Sin cuenta. Sin telemetría. Tus credenciales cifradas en tu máquina y nada saliendo a ningún lado.

**Oracle · PostgreSQL · SQLite · SQL Server · Redis · MongoDB · HTTP · SSH · SFTP · Git · Claude Code · Codex · OpenCode · Antigravity · Ollama · Anthropic**

📖 **[Documentación completa →](https://rafael180496.github.io/mini-tools/)** — qué hace cada módulo,
ejemplos de uso y recetas de principio a fin. Es la mejor forma de empezar si nunca la usaste
(y está a un clic desde la app: el **?** del pie de la barra lateral).

<p align="center">
  <img src="docs/screenshots/ui-workspace.png" width="900" alt="mini-tools: barra lateral con el menú de módulos arriba (bases, SSH, Git, notas) y el árbol de conexiones en carpetas; editor SQL al centro con pestañas rotuladas por tipo y panel de resultados abajo">
</p>

---

## Novedades — 2.10.2

**OpenCode como cuarto asistente de código, y el cerebro que recuerda solo.**
OpenCode se suma a Claude Code, Codex y Antigravity —terminal y chat nativo, con
consumo y límites—, el servidor MCP se conecta a tu agente con un clic, las notas
del cerebro llegan al chat sin pedirlas y el editor SQL trae varios gestos de
DataGrip.

- **OpenCode** se detecta solo y funciona en la terminal y en el **chat nativo**
  (respuestas, razonamiento, herramientas y diffs pintados), con el mismo formato de
  **Consumo, Plan y Límites** que los demás.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-chat--opencode)
- **Conectar el servidor MCP con un clic**: *Acceso de la IA* dice, agente por
  agente, si mini-tools figura en su configuración (*Conectado*, *Desactualizado*…)
  y lo registra por vos.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-mcp--conectar-agente)
- **El cerebro recuerda solo**: con «Guardar en mi cerebro» encendido, cada mensaje
  lleva las notas que se parecen a lo que escribiste (nunca las privadas), y sobre
  la respuesta ves *Recordó N notas: …*, que abren la nota.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-cerebro--recordar)
- **«Validar con otro»** le entrega al revisor lo que necesita para revisar de
  verdad, en vez de pedirle que mire un `git diff` que no recibe.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-chat--validar)
- **Las mismas reglas para todos los agentes, con un clic**: el botón **Crear** de
  la solapa Agentes genera el `CLAUDE.md`, `AGENTS.md` o `GEMINI.md` que falta a
  partir de los que ya tiene el repositorio.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-proyectos--crear-instrucciones)
- **Pulidos del chat**: los bloques de código de las respuestas se pintan con los
  colores del editor y llevan números de línea; los `diff` colorean lo agregado y
  lo quitado; el panel de buscar y reemplazar sigue el tema de la app.
- **Editor y grilla SQL**: tiempo de ejecución junto a cada sentencia, formatear SQL
  (<kbd>⌥⌘L</kbd> / <kbd>Ctrl+Alt+L</kbd>), <kbd>⌘</kbd>+clic para abrir el DDL, expresiones SQL
  al editar una celda, tablas agrupadas por prefijo, filtro rápido, estadísticas de
  columna y vista de registro; el autocompletado entiende los bloques PL/SQL.
- **Apoyar el proyecto**: mini-tools sigue siendo gratis, y ahora se puede apoyar con
  un aporte único o una suscripción mensual.
  [Ver cómo →](https://rafael180496.github.io/mini-tools/es/#introduccion--apoyar)

No agrega migraciones del vault: una instalación de la 2.10.1 abre sin pasos
manuales. La **2.10.2 se verificó en Windows 10 y Windows 11** (probada por el
usuario). Todo el detalle en el [CHANGELOG](CHANGELOG.md).

## Novedades — 2.10.1

**Las sesiones de IA, dentro de Utilidades.** El módulo «IA» de la barra lateral
desaparece (vuelve a haber seis módulos) y todo lo que mostraba vive en
**Utilidades → Chat de IA**, junto con tres mejoras al historial.

- **Abiertas y Recientes bajo la fila Chat de IA.** Todas tus conversaciones
  abiertas, con su estado (trabajando, pide permiso, terminó, interrumpida…), se
  ven y se manejan desde ahí (abrir, detener, aprobar, fijar, cerrar chat), con la
  insignia de Utilidades.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-sesiones)
- **Conversaciones persistentes y fijadas.** Un chat nuevo se guarda desde que se
  crea y sigue ahí hasta que lo cierres o lo elimines; podés **fijarlo** arriba de
  la lista; al cerrar la app las que trabajaban quedan «interrumpidas» (nada
  arranca solo) y **las pestañas de Chat de IA se reabren al arrancar**.
- **Filtros del historial en una barra compacta**: proveedor, proyecto u origen,
  fecha, estado y orden, con fichas que se quitan de a una.
- **Renombrar conversaciones y títulos que dicen algo**: doble clic o F2, y las
  nuevas se nombran con su primer mensaje en vez de «Chat con Claude Code».
  Renombrar ya no las sube al principio del historial.

Agrega la **migración 65 del vault** (aditiva: una instalación de la 2.10.0 migra
sola al abrir, sin rollback; conviene un backup antes). La
**2.10.1 no se verificó todavía en Windows real** (la 2.10.0 sí, en 10 y 11).
Todo el detalle en el [CHANGELOG](CHANGELOG.md).

## Novedades — 2.10.0

**La versión de los modelos propios y los chats que no se detienen.** Ollama,
cualquier servidor compatible con OpenAI y las APIs en la nube se administran en
un solo lugar, conversan con herramientas sobre tus archivos y notas, y varios
chats pueden trabajar a la vez en segundo plano.

- **Proveedores de IA.** Ollama (local o en otra máquina), LM Studio, vLLM,
  llama.cpp y APIs en la nube —OpenRouter, OpenAI, **Anthropic con su SDK
  oficial**, Groq, DeepSeek, Mistral, Together, xAI, Gemini— en una utilidad que
  los agrupa en Locales, Remotos y Nube: se activan, se ordenan, tienen modelo por
  defecto y su propio consumo. Tokens y cabeceras cifrados, certificados
  autofirmados, punto de estado y ventana de contexto por servidor.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-modelos)
- **Agente de código local.** Un modelo propio lee y edita archivos y corre
  comandos en un **proyecto** (un repositorio o cualquier carpeta) con los modos
  de permiso que elijas; los comandos de riesgo preguntan siempre. Carga solo el
  `AGENTS.md`/`CLAUDE.md` y las skills del proyecto, y puede escribir notas en tu
  **cerebro** si se lo permitís.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-agente-local)
- **Chat de IA a pantalla completa, con historial cifrado y buscable** para
  cualquier proveedor, **adjuntos** (imágenes, PDF, texto y código) y descargar
  o borrar modelos de un Ollama sin abrir una terminal.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#utilidades-chat-ia)
- **Varios chats a la vez, en segundo plano.** Cerrar la pestaña no corta un
  turno; el módulo **IA** de la barra lateral muestra cuáles trabajan o esperan
  tu aprobación, y los permisos llegan como una tarjeta que nombra la
  conversación que los pide.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#ia-sesiones)
- **Git rehecho.** Una sola barra con selector rápido de ramas, un panel de
  trabajo (Historial, Cambios, Stash, Archivos), un diff compacto y las ramas,
  remotos, tags y stashes en un único árbol en la barra lateral.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#git-trabajo)

El vault suma migraciones aditivas (57 a 64): una instalación de la 2.9.0 abre y
migra sola. Todo el detalle en el [CHANGELOG](CHANGELOG.md).

## Novedades — 2.9.0

**La versión con herramientas de sistema.** La barra lateral suma un módulo
**Utilidades**: mini-programas que se abren cada uno en su propia pestaña, sin
salir de la app y **sin costo mientras están cerrados** —solo consultan con la
pestaña abierta y a la vista—.

- **Liberador de puertos (Port Killer).** Qué proceso tiene ocupado el puerto
  3000, y un botón para terminarlo —o forzarlo— tras confirmar. Pide permisos al
  sistema solo cuando hace falta, y los procesos del sistema no se ofrecen.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#utilidades-port-killer)
- **Monitor de actividad.** Procesos con CPU % y memoria en vivo, ordenables y
  filtrables, más tarjetas de CPU, memoria y red de toda la máquina con los
  últimos dos minutos. Funciona en macOS, Windows y Linux.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#utilidades-activity-monitor)
- **Docker.** Comprueba que Docker esté instalado y su motor corriendo (si no,
  la entrada aparece deshabilitada). Contenedores agrupados por proyecto de
  Compose, imágenes, volúmenes, redes y builds, con **logs en vivo** (búsqueda
  con índice, tamaño a medida, auto-refresco), iniciar/detener, **Docker
  Compose** y **exportar** logs de contenedores y de builds (100 a 10 000
  líneas). Sus secciones son un submenú de la barra lateral, como el de Git.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/#utilidades-docker)

Todo el detalle en el [CHANGELOG](CHANGELOG.md).

## Novedades — 2.8.0

**La versión que habla tu idioma.** La app entera —interfaz, mensajes de error,
ayuda y hasta lo que les pide a los agentes de IA— existe en inglés y en
español, y la barra lateral pasa a leerse como un explorador de archivos.

- **Inglés y español.** Se elige en *Configuración → Apariencia → Idioma* o con
  el botón de idioma de la pantalla de desbloqueo, y cambia al instante, sin
  cortar terminales ni consultas. **La primera vez arranca en inglés** —y al
  actualizar desde una versión anterior también: se vuelve a español una sola
  vez y queda guardado—. Los agentes de IA contestan en el idioma elegido.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/es/)
- **La barra lateral, estilo explorador.** Íconos por tipo en los cinco módulos
  (carpetas, motores de base, servidores, repos, ramas, notas, métodos HTTP),
  con los colores del tema, líneas guía por nivel y **clic derecho en todo**:
  cambiar nombre, duplicar, mover a otra carpeta, copiar, borrar…
- **Notas: fijar, fundir y exportar.** Fijá las que usás siempre en una sección
  «Fijadas», fundí una nota dentro de otra (si una era privada, el resultado
  también) y exportá cualquiera a Markdown con sus imágenes incluidas, lista
  para abrir en Obsidian.
- **Un pull grande ya no tapa el módulo Git.** Se resume en una línea —archivos,
  líneas agregadas y quitadas, rango de commits— y la lista de archivos se
  despliega a pedido, con filtro y clic para abrir cada uno.

Todo el detalle en el [CHANGELOG](CHANGELOG.md).

## Novedades — 2.6.0

**La versión que deja de hacerte esperar.** Una consulta larga ya no bloquea el
resto de la aplicación, un servidor SSH admite todas las terminales que quieras
—una compilando, otra mirando el log—, importar dejó de exigir saber de antemano
qué tenías, y el historial de peticiones HTTP pasó a estar donde se lo busca.

- **Ejecutar ya no bloquea nada.** Mientras una consulta corre podés ejecutar
  otra: en otra pestaña, contra otra conexión, o **en la misma pestaña sin
  esperar la anterior**. Resultados, consola, `DBMS_OUTPUT` y cancelación son de
  quien los pidió, y la pestaña que está trabajando lo dice con un anillo
  girando en su solapa. [Ver la documentación →](https://rafael180496.github.io/mini-tools/#bases-consultas)
- **Varias terminales SSH contra el mismo servidor.** Antes la segunda cerraba
  la primera sin avisar y se llevaba lo que estuvieras corriendo. Ahora cada
  pestaña es una sesión aparte —con su directorio, su historial y su buffer— y
  siguen siendo **canales sobre una sola conexión**: una autenticación, un
  socket, una entrada en el log del servidor.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#ssh-terminal)
- **Importar es un solo diálogo, y reconoce solo qué le diste.** Se pega o se
  suelta: colección de Postman (v2.0/v2.1), entorno, volcado completo de datos,
  un comando cURL, una petición en texto plano o una URL. Dice qué reconoció
  **antes** de escribir nada, acepta varios archivos o una carpeta entera, y lo
  que no entiende explica por qué. [Ver la documentación →](https://rafael180496.github.io/mini-tools/#http-importar)
- **Historial de peticiones, de todas y en un solo lugar**, agrupado por día y
  al lado de las colecciones — más **colecciones favoritas**, que quedan fijadas
  arriba sin tener que reordenar nada.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#http-historial)
- **Editar una celda de la grilla queda registrado en la consola**, con las
  sentencias exactas que se ejecutaron, sus binds y el **valor anterior** de
  cada celda — que no aparece en ningún `UPDATE` y es lo único que permite
  deshacer a mano. [Ver la documentación →](https://rafael180496.github.io/mini-tools/#bases-editar)
- **El panel de «Código» se lee como código**: el mismo editor, el mismo
  resaltado y el mismo tamaño de letra que el resto de la app. Con él se fueron
  los últimos desplegables del sistema operativo del módulo HTTP.
- **Una corrida de una hora ya no se informa en milisegundos** — `1h 9m 26s
  452ms` en vez de `4166452ms` — y en la grilla de resultados <kbd>Shift</kbd> y
  <kbd>Ctrl</kbd> vuelven a seleccionar filas en vez de sombrear las letras.

---

## Novedades — 2.5.0

**La versión que se saca el cromo de encima.** El editor pasa de dos barras a
una sola de íconos, la terminal SSH pierde otras dos y gana un pie, el historial
de consultas se retira porque la consola ya hacía ese trabajo mejor, y el chat
del agente deja de reiniciarse al cambiar de módulo — que era el bug que se
llevaba una respuesta a medio escribir.

- **El chat del agente ya no se reinicia al cambiar de módulo.** Pasar de una
  conexión a una terminal SSH y volver mostraba el chat en blanco: se perdían
  los turnos, lo que estabas escribiendo y, si el agente estaba respondiendo, la
  respuesta no volvía nunca. Cada módulo sigue teniendo su propia conversación;
  lo que cambió es que ahora **siguen vivas** en segundo plano.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#ia-chat)
- **Una sola barra en el editor, de íconos.** Guardar, Ejecutar, Explain y
  compañía comparten fila con la conexión, el esquema, el auto-commit y el
  `DBMS_OUTPUT`: el nombre y el atajo de cada botón viven en su tooltip, y el
  único que conserva su rótulo es **Ejecutar**. La terminal SSH hizo lo mismo, y
  a qué servidor está atada —y si sigue conectada— pasó a su pie.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#la-ventana)
- **La consola de ejecución se lee con colores.** El SQL ejecutado se resalta
  como en el editor y los errores van en un bloque propio con el código del
  motor (`ORA-01843`) destacado, más una barra de color por statement para
  encontrar el que falló desplazándose en vez de leyendo.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#bases-consultas)
- **Se retiró el historial de consultas**, y con él el registro en disco de cada
  sentencia ejecutada. La consola dice lo mismo con más contexto; lo que quedaba
  grabado se borra al actualizar (migración 51 del vault).
- **Un cURL pegado en el panel de IA se importa, no se le pregunta al agente.**
  Instantáneo, sin gastar cuota, sin necesitar un CLI agéntico instalado y sin
  que nadie «mejore» el comando — al lado queda el botón para pedirle un cambio,
  que es lo que sí es trabajo del agente.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#http-colecciones)
- **Clic central de la rueda para cerrar una pestaña**, como en VS Code: las del
  workspace, las de «Resultado N» y las de los archivos abiertos en el editor de
  Git.
- **Tema y Configuración se mudaron al pie de la barra lateral**, junto a la
  ayuda y la versión: la barra donde vivían desaparece en una nota o una
  terminal, así que para cambiar el tema había que abrir una consulta primero.
- **Editor de remotos de Git** con la URL a la vista, y la selección de los
  paneles SFTP arreglada de punta a punta (Ctrl+click, Shift+click y arrastrar
  una selección de varios).

---

## Novedades — 2.4.0

**La versión de que se pueda leer.** El tamaño de letra de toda la interfaz pasa
a ser ajustable —hasta el 150 %, íconos incluidos, en todos los módulos—, la
documentación deja de ser una landing y se vuelve un sitio de ayuda con índice y
buscador, y se corrigen cuatro cosas que hacían trabajo de más: copiar filas
como SQL, el historial del agente y el aviso de versión nueva.

- **Tamaño de letra de la interfaz, ajustable.** Configuración → **Apariencia**:
  cinco pasos del 90 % al 150 % que agrandan texto **e íconos** en toda la app.
  Se aplica al instante, se recuerda entre sesiones y vale **también en la
  pantalla de desbloqueo** — quien no puede leer la app tampoco podría leer el
  formulario que le pide la clave para arreglarlo. El editor de código y las
  terminales conservan su propio cuerpo, que se ajusta por separado.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#ajustes-apariencia)
- **Copiar filas como `INSERT`/`UPDATE` ahora genera SQL que corre.** Antes
  usaba el nombre de la **conexión** como nombre de tabla (`INSERT INTO
  "Sgctest"`), y las fechas salían como texto ISO que Oracle rechazaba con
  `ORA-01861`. Ahora la tabla sale del catálogo **calificada con su esquema** y
  las fechas se convierten al motor de destino: `TO_DATE`/`TO_TIMESTAMP` en
  Oracle, `TIMESTAMP '…'` en PostgreSQL, `CAST(… AS datetime2)` en SQL Server.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#bases-copiar)
- **El historial del agente abre la conversación.** Hacer clic en una fila no
  hacía nada visible: la conversación se retomaba de verdad, pero el panel
  seguía mostrando lo de antes.
- **El aviso de versión nueva descarga el archivo de tu sistema** —el `.dmg` o el
  `.exe`— en vez de dejarte buscando entre releases y adjuntos. Y solo avisa
  cuando hay algo que efectivamente se puede bajar: antes leía el archivo
  `VERSION` de la rama, que se bumpea *antes* de publicar.
- **La documentación es un sitio de ayuda.** Índice jerárquico, un tema por
  pantalla, «en esta página», buscador con <kbd>/</kbd> y anterior/siguiente —
  36 temas en 10 grupos, en vez de trece secciones apiladas en un scroll. Con
  las capturas regeneradas: las que había mostraban la barra lateral de hace
  tres versiones. [Ver →](https://rafael180496.github.io/mini-tools/)
- **Publicar es empujar un tag.** Un workflow de GitHub Actions crea el release
  con las notas del CHANGELOG y adjunta los dos binarios — los mismos que se
  probaron acá, no una recompilación que nadie corrió.

---

## Novedades — 2.3.0

**La versión del módulo nuevo.** mini-tools deja de ser cuatro herramientas y
pasa a ser cinco: un **cliente HTTP con colecciones** compatible con Postman,
guardado en el mismo vault cifrado que tus conexiones. Además, Git gana la red
que le faltaba, las notas se ordenan de verdad, y la app estrena documentación
pública.

- **Módulo nuevo: peticiones HTTP con colecciones.** Import y export de Postman
  v2.1 **sin perder nada** —cada petición conserva su JSON original—, variables
  de entorno y de colección con resolución anidada, autenticación con herencia
  (Basic, Bearer, API Key, JWT, Digest, AWS SigV4 y OAuth 2.0 con PKCE), cuerpos
  con archivos, generación de código en diez lenguajes, runner de colección,
  cookies por entorno y firmas declarativas sin motor de JavaScript. Los
  secretos **nunca** salen en un export ni llegan a un prompt de IA.
  [Ver la documentación →](https://rafael180496.github.io/mini-tools/#peticiones-http--un-cliente-de-api-que-no-se-lleva-tus-secretos)
- **Reflog en la pestaña Git.** El módulo ya sabía hacer `reset --hard`, rebase y
  `push --force` — todas las operaciones que dejan commits huérfanos— y no tenía
  la red que va debajo. Ahora recuperás el commit perdido creando una rama ahí,
  sin salir a la terminal.
- **Notas: mover a una carpeta ya funciona** (no hacía nada visible; la lectura
  perdía la carpeta), **la lista dejó de reordenarse sola** con cada guardado, y
  **cada carpeta se abre como tabla** con fecha de creación, de modificación y
  buscador propio.
- **El autocompletado de SQL dejó de morirse**: después de usar un atajo podía
  quedar mudo hasta cerrar y reabrir la pestaña. Y trae casi el doble de atajos:
  46 comunes, hasta 64 según el motor.
- **Documentación pública** en [rafael180496.github.io/mini-tools](https://rafael180496.github.io/mini-tools/),
  con ejemplos de uso y recetas de principio a fin — a un clic desde la app, con
  el **?** del pie de la barra lateral.
- **Explorador SFTP**: se arregló el hueco entre «..» y el listado, las columnas
  que no entran se esconden en vez de cortarse, y en macOS **vuelve a pedir
  permiso** para Descargas, Escritorio y Documentos en vez de fallar en silencio.

---

## Novedades — 2.2.0

**La versión en la que el agente deja de ser solo un lector.** La 2.0.0 trajo la
IA a todos los módulos y la 2.1.0 se ocupó de la app en sí; esta le da al
asistente permiso para escribir en tu base de conocimiento, suma las terminales
del sistema operativo al módulo SSH, y pone a la vista cuánta cuota te queda en
cada proveedor.

- **El servidor MCP ahora escribe: el agente puede crear notas y corregir las
  suyas.** Con el permiso activado —apagado por defecto, con su propio
  interruptor— cualquier CLI conectado puede dejar asentado lo que averiguó como
  una nota nueva en tu «cerebro», y volver sobre ella para ampliarla. **Nunca
  toca lo que escribiste vos**: solo reescribe notas que creó él y que nadie
  editó después, apenas guardás una de las suyas pasa a ser tuya, una nota
  privada le queda fuera de alcance igual que para leer, y borrar no puede nunca.
  Cada nota que crea queda marcada como suya en su frontmatter, y cada alta y
  cada cambio quedan en el registro de accesos.
- **Terminales de tu máquina dentro del módulo SSH.** PowerShell, zsh, bash o el
  intérprete que tengas configurado, cada uno en su pestaña, con **los mismos
  snippets** que ya usabas contra los servidores y **su propio historial** por
  intérprete —cifrado, con el mismo filtro que descarta las líneas que parecen
  traer una contraseña—. El trabajo real cruza las dos orillas todo el tiempo: se
  mira un log en el server, se copia algo a la máquina de uno, se corre un `scp`.
- **Cuánta cuota llevás usada, por proveedor y sin salir de la app.** Barras con
  el porcentaje de la ventana de 5 horas y de la semanal, la hora en que se
  midieron y cuándo se reinician. No es una división inventada: se lee el número
  que ya calculó el servidor de cada proveedor y que su CLI dejó cacheado en
  disco. Antigravity, que no lo guarda en ningún archivo, se consulta
  preguntándole a su propio CLI con un botón.
- **Las notas entienden tablas** —y listas numeradas, de verificación, anidadas,
  tachado, imágenes y bloques plegables—. Las tablas se dibujan como tablas
  **mientras escribís** y vuelven a texto plano cuando el cursor entra en ellas,
  igual que ya pasaba con los títulos y los enlaces. Y cada renglón que escribís
  es un renglón al leer la nota, como en Obsidian.
- **Git: el commit se escribe solo si querés.** Un botón ✦ dentro del campo del
  mensaje se lo pide al agente por defecto, a partir del diff **preparado** y del
  estilo de los últimos commits del repositorio. Y hacer clic en un commit ahora
  muestra qué hizo: mensaje, refs, churn y **cada archivo desplegable con su
  diff adentro**, sin ir y volver al panel de la derecha.
- **El chat deja de hacerte esperar.** Escribí mientras el agente trabaja: el
  mensaje queda en cola y sale al terminar el turno (y si el turno falla o lo
  cortás, la cola se frena en vez de vaciarse). Además se puede **buscar dentro
  de la conversación** y **reusar** un mensaje propio para mandarlo corregido.

---

## Trabajar con agentes, de verdad

<p align="center">
  <img src="docs/screenshots/ui-repo.png" width="900" alt="Pestaña Git con ramas plegables, grafo de commits y el panel de agentes abierto abajo mostrando instrucciones del proyecto y skills">
</p>

Abrí un repositorio y el panel **Agentes** te dice lo que ningún otro cliente te dice:

- **Qué tiene preparado este repo** para un agente: sus skills, sus subagentes, sus comandos — y **cuáles archivos de instrucciones le faltan**. Cada CLI lee el suyo y no el de los otros: un repo impecablemente documentado en `CLAUDE.md` no le dice *nada* a Codex. Eso es invisible hasta que alguien lo dibuja.
- **Qué herramientas MCP ve cada agente**, de dónde salen, y cuáles son remotas — las que mandan contexto de tu repo fuera de la máquina. Podés agregar y quitar servidores desde acá.
- **Cuántos tokens llevás gastados**, con qué modelo, cuánto se fue en *este* repositorio, y **con qué plan** estás.

### Modo agente: un botón que despeja la pantalla

<p align="center">
  <img src="docs/screenshots/ui-agentmode.png" width="900" alt="Modo agente activo: sin panel de ramas, sin grafo de commits y sin diff; en su lugar el árbol de archivos del proyecto con indicadores de cambio y el panel de agentes abajo">
</p>

Cuando trabajás con un agente no te importan las ramas, el grafo ni el diff — te importa **qué archivos hay** y **qué está haciendo**. El botón **Agente** esconde el resto del módulo Git y deja eso: el árbol del proyecto, con la letra de git en cada archivo modificado y el conteo de cambios en cada carpeta, más la conversación. El mismo botón te devuelve todo tal como lo tenías.

### El historial de todas tus conversaciones, también las de afuera

<p align="center">
  <img src="docs/screenshots/ui-history.png" width="900" alt="Vista Historial de la solapa Agentes: pestañas por proveedor con su contador, buscador por título y filas con la antigüedad relativa; las conversaciones que vienen del propio CLI se marcan con un icono de nube">
</p>

Cada repositorio tiene su historial, con **pestañas por proveedor**, buscador, y renombrar o quitar en cada fila. Y no solo lo que abriste desde acá: también lista **las conversaciones que el CLI ya tenía** de ese repositorio — las mismas que ves en la extensión de VS Code o en la terminal. Abrir una la retoma donde la dejaste; los mensajes los sigue teniendo el CLI, esta app no guarda una segunda copia.

### Chat con permisos que se entienden

<p align="center">
  <img src="docs/screenshots/ui-chat.png" width="760" alt="Chat con un agente: mensaje del usuario destacado, la llamada a herramienta plegada mostrando el archivo leído, y la barra de controles con modo, esfuerzo, imagen y modelo">
</p>

El chat muestra **qué está haciendo** el agente: cada llamada a herramienta con su archivo y su tamaño, plegable, y los tokens de cada turno. Arriba de la caja de texto elegís qué le permitís:

| Modo | Qué puede hacer |
|---|---|
| **Solo consulta** | Lee, razona y propone. No toca nada. |
| **Plan** | Explora y arma un plan, explícitamente sin editar. |
| **Aprobar cada acción** | Trabaja, pero **te pregunta antes de cada acción** y espera tu respuesta. |
| **Automático** | Aprueba lo que pasa su propio control de seguridad y frena en lo riesgoso. |
| **Aplicar ediciones** | Modifica archivos sin preguntar. |

Los tres últimos **se aprueban una vez, explícitamente**, con un diálogo que dice qué vas a permitir. Y hay una línea que no se cruza: **nunca se le pasa al CLI la bandera que saltea todos los permisos**, ni en el modo más suelto — esa cubre también ejecutar comandos arbitrarios, y no es lo mismo que editar archivos versionados.

Cuando el agente termina de trabajar solo, te dice **cuántos archivos tocó** y te lleva a revisarlos. Caen en el árbol de trabajo de git: los ves en Cambios y los descartás con un clic.

### El mismo chat, sobre tu base de datos

<p align="center">
  <img src="docs/screenshots/chat-db.png" width="760" alt="Chat abierto sobre una conexión: la consulta del editor adjunta abajo, y la respuesta con dos bloques SQL, cada uno con su barra de Copiar y Al editor">
</p>

Es el **mismo componente** que el chat de código, abierto sobre una conexión: la
consulta que estás escribiendo va adjunta —se puede abrir para ver exactamente
qué se manda, y sacarla con un clic—, así que *"mejorá esta query"* por fin
tiene una query. Y cada bloque de la respuesta trae **Copiar** y **Al editor**:
el SQL corregido entra en la posición del cursor sin pisar lo que tenías.

Cada módulo mantiene su propia conversación: la de una conexión no arrastra lo
que hablaste sobre un servidor SSH ni sobre una nota.

### Cuánto llevás gastado, sin inventar el número

<p align="center">
  <img src="docs/screenshots/chat-usage.png" width="440" alt="Panel de consumo del chat: lo gastado en esta conversación arriba, y debajo cada CLI con su plan, el total de tokens, el porcentaje de caché y el reparto por modelo">
</p>

Lo de **esta** conversación arriba, y debajo cada CLI de los últimos 30 días con
su plan al lado — sin él, un total de tokens es un número sin escala—, el
reparto por modelo y qué parte de la entrada resolvió el caché, que es el único
de esos números sobre el que se puede actuar.

Lo que **no** vas a ver es un "82% de tu plan usado": ese dato lo tiene el
servidor de tu proveedor, no un archivo local. Un porcentaje sacado de una
división inventada es la clase de número que se lee mal y se cree igual.

### Servidor MCP: que el agente pida, en vez de mandarle

<p align="center">
  <img src="docs/screenshots/mcp-setup.png" width="440" alt="Panel Acceso de la IA: el interruptor del servidor MCP encendido con su socket local, el instructivo de tres pasos y la configuración lista para copiar de Claude Code, Codex y Antigravity">
</p>

Encendido, Claude Code, Codex o Antigravity pueden **pedirle** datos a
mini-tools desde su propia conversación: buscar en tus notas, leer el esquema de
una tabla, mirar las últimas líneas de una terminal. Con el instructivo adentro
de la app y la configuración lista para copiar, con la ruta real de tu
ejecutable ya puesta.

**Apagado no hay absolutamente nada corriendo** — ni socket, ni proceso, ni
consumo. Nunca se abre un puerto de red: el canal es un socket local con
permisos de tu usuario. Y sin la ventana abierta y el vault desbloqueado no hay
datos, porque el proceso que lanza el CLI **no tiene la clave maestra**. Debajo
del interruptor queda el registro de qué se pidió y cuándo: confiar en la regla
y poder verificarla son dos cosas distintas.

### Y lo que se espera de un chat

Pegá una captura con `⌘V` en cualquier parte del panel, escribí `@` para referenciar un archivo del repo, retomá una conversación de la semana pasada con **el mismo modelo y esfuerzo** con los que la venías trabajando, o abrí **dos agentes en paralelo** — uno escribiendo, otro revisando lo que el primero hizo.

---

## Peticiones HTTP — un cliente de API que no se lleva tus secretos

<p align="center">
  <img src="docs/screenshots/ui-http.png" width="900" alt="Módulo HTTP: a la izquierda el árbol de colecciones con una carpeta de autenticación y las peticiones rotuladas por método; al centro la petición POST con su cuerpo JSON; abajo la respuesta 201 Created con su tiempo, su tamaño y las solapas de cuerpo, headers e historial">
</p>

Colecciones, carpetas, variables, entornos y herencia de autenticación —
**guardado en el mismo vault cifrado** que tus conexiones, no en un archivo de
configuración ni en la nube de nadie.

**Importar es una sola puerta.** Pegás un cURL, una petición en texto o una URL,
o soltás colecciones y entornos exportados de Postman —incluso una carpeta
entera—, y la aplicación reconoce sola qué es y te lo dice antes de escribir
nada. Al lado, el **historial** junta todo lo que mandaste, agrupado por día:
un clic reabre la petición. No guarda headers ni cuerpo a propósito, porque un
historial con el `Authorization` de cada envío es un archivo de tokens.

**Importa y exporta Postman sin perder nada.** Cada petición conserva su JSON
original, así que las respuestas de ejemplo, el `_postman_id` y cualquier campo
que Postman agregue mañana sobreviven al viaje de ida y vuelta. Al importar te
dice qué entró y con qué salvedades —una autenticación que esta versión no firma,
un archivo cuya ruta no viajaba en el export— **al importar**, no cuando la
petición falla. Y al exportar, **los secretos no viajan**: una variable marcada
como secreta sale declarada y vacía, y el token de OAuth 2.0 directamente no
sale. Un archivo de colección se manda por chat y termina en un repositorio.

**Autenticación de verdad**, con herencia petición → carpeta → colección: Basic,
Bearer, API Key, JWT (HS256/384/512), Digest, **AWS Signature v4** y OAuth 2.0
—incluido el flujo de aplicación nativa (RFC 8252): navegador del sistema,
captura del redirect en un puerto de loopback y **PKCE S256** siempre—. Lo que
esta versión todavía no firma se guarda y se exporta intacto, y lo dice.

**Firmar sin escribir JavaScript.** En vez de incorporar un motor de scripts
—+19,8 MB contra un techo de 80— las firmas se declaran: HMAC, SHA, base64 y
encadenadas entre sí, con `{{marcadores}}` adentro. Lo que sale queda marcado
como secreto, así que no aparece en el historial ni en el export.

**Correr una colección entera**, en orden y de a una, con avance en vivo y el
resultado de cada petición. Y un **tarro de cookies por entorno**: el login de una
petición vale para las siguientes, y probar producción y desarrollo a la vez no
mezcla las sesiones.

**La documentación de una colección se publica como nota del vault**: se busca
desde el buscador de notas, se enlaza desde un runbook con `[[…]]` y el agente la
puede consultar. Regenerarla **no pisa lo que editaste a mano**. Y ninguna
credencial entra ahí: de la autenticación se documenta su forma, nunca su valor.

**IA sobre la petición**: explicar la respuesta, diagnosticar el fallo —con la
configuración del cliente delante, que es donde se explica la mitad de los
errores de transporte—, escribirla desde una descripción, redactar su
documentación o sus tests. Al modelo **no le llega ningún secreto**: los
marcadores van sin resolver, las cabeceras de credencial tapadas, y de la
autenticación solo el tipo.

Y para probar algo de una sola vez, **peticiones rápidas**: se manda sin crear ni
nombrar ninguna colección, y si al final servía, «Guardar en…» la mete donde
elijas.

---

## Notas — tu documentación, viva y cifrada

<p align="center">
  <img src="docs/screenshots/notes-editor.png" width="900" alt="Editor de notas: el Markdown se ve formateado mientras se escribe — títulos grandes, negritas, enlaces entre notas subrayados y etiquetas como pastillas — con la barra de formato arriba y el panel de enlaces salientes y backlinks a la derecha">
</p>

Los runbooks, los procedimientos y las notas de incidentes viven **adentro del
vault**, cifrados con la misma clave maestra que tus conexiones. Y se escriben
como en Notion: el Markdown **se ve formateado mientras lo escribís** —las
marcas aparecen solo en la línea donde está el cursor, que es cuando hacen
falta—, con barra de formato para quien no lo escribe de memoria, alineación de
documento, autocompletado de `[[enlaces]]` y de `#etiquetas`, y un revisor que
avisa lo que ninguna otra herramienta te va a marcar: un enlace a una nota que
todavía no existe (con "crearla" a un clic), un bloque de código sin cerrar, o
el `#Titulo` sin espacio que vos creías que era un título y en realidad es una
etiqueta.

**Pegá una captura con `⌘V`** y queda incrustada en el documento, cifrada igual
que el texto: una captura de un tablero de producción es tan sensible como el
párrafo que la acompaña — y más delatora, porque se entiende de un vistazo. Solo
PNG y JPG, y los PNG se recomprimen **sin perder un solo píxel**.

<p align="center">
  <img src="docs/screenshots/notes-preview.png" width="900" alt="La misma nota en vista renderizada: callout de atención, bloque SQL con botón Ejecutar contra la conexión SGCPRO, enlaces entre notas y etiquetas">
</p>

**Los runbooks se ejecutan.** Un bloque ```` ```sql connection="SGCPRO" ````
trae su botón **Ejecutar**, contra tu conexión de verdad y con el mismo
Production Guard del editor. El resultado no se guarda en la nota: es una
consulta, no documentación.

<p align="center">
  <img src="docs/screenshots/notes-graph.png" width="900" alt="Grafo de conocimiento: los nodos son notas, las líneas los enlaces entre ellas, la nota abierta resaltada y las privadas con un anillo alrededor">
</p>

Todo lo que enlazás arma un **grafo** — y también el árbol del panel lateral,
donde cada nota cuelga de la que la enlaza. Los **backlinks** son la mitad más
útil: los enlaces que salen ya los ves al escribir, los que entran son los que
uno no recuerda haber puesto.

**El candado es contra los agentes, no contra vos.** Marcar una nota como
privada la esconde de forma absoluta —ni el chat ni el servidor MCP pueden
leerla, y el filtro está en la consulta, no en un `if`—, sin dejar de verla vos
ni de aparecer en tu grafo y tus búsquedas. Las notas nacen **visibles**, porque
para eso está el grafo; esconder una es una decisión con su propia confirmación.

Y un buscador que sirve para buscar: encuentra `Diagnóstico` escribiendo
`diagnostico`, exige todas las palabras en cualquier orden, entiende frases
entre comillas y filtros (`tag:`, `enlaza:`, `privado:`), y te muestra el
fragmento donde acertó.

<p align="center">
  <img src="docs/screenshots/notes-folder.png" width="820" alt="La carpeta Runbooks abierta como tabla: las notas numeradas, su título, la fecha de creación y la de última modificación, con un buscador propio arriba y un botón para crear una nota dentro de la carpeta">
</p>

**Una carpeta también se abre como tabla.** La barra lateral sirve para navegar;
para *revisar* una carpeta —cuántas notas hay, cuál se tocó la última vez, cuál
quedó sin actualizar desde hace un año— hace falta lo contrario: fechas,
ordenable, con un buscador que filtra solo ahí adentro. Clic en el nombre de la
carpeta la abre; la flecha sigue plegando, como en cualquier explorador de
archivos. Y cada carpeta tiene su propio **«+» de nota**, que la crea ya adentro.

---

## Git, completo

<p align="center">
  <img src="docs/screenshots/git-commit-graph.png" width="900" alt="Pestaña Git: grafo de commits con carriles de colores y badges de rama y tag, un commit seleccionado, y a la derecha su detalle con autor, hash y la lista de archivos con el diff del primero desplegado">
</p>

Cliente Git estilo Sublime Merge sobre el `git` de tu sistema — así que tus credential helpers, tu `ssh-agent` y tus hooks siguen funcionando igual. Grafo de commits, diff unificado o lado a lado, stage por bloque, stashes, worktrees, resolutor de conflictos de tres vías, y un **log de los comandos exactos** que la app ejecutó por debajo, con su salida.

**Ramas y tags** con carpetas por prefijo (`feature/…` se pliega como una), anclado de las que usás siempre, y alta desde el propio panel — incluso dentro de una carpeta, con el prefijo ya puesto. **Rebase** de los dos tipos: el interactivo para reordenar y combinar tus commits, y el de una rama sobre otra desde su menú; los dos se pueden **abortar** y volver a donde estabas. **Push, pull y fetch con todas sus variantes** (`--force-with-lease`, `--ff-only`, `--rebase --autostash`, `--prune`…), y si la rama todavía no está publicada, cualquiera de ellas te ofrece vincularla sin perder los flags que elegiste.

**Submódulos** con el estado que importa: sin inicializar, *movido* respecto del commit que fija el repositorio —la forma más común de que una compilación deje de ser reproducible, y que no aparece en la lista de cambios del padre— o en conflicto; con alta, actualización, sincronización de URLs y baja completa. **Git Flow nativo**, sin instalar nada: escribe las mismas claves que el comando `git flow`, averigua si tu rama de producción es `main` o `master` en vez de asumirlo, y cada tipo de rama arranca desde la base que le corresponde.

<p align="center">
  <img src="docs/screenshots/git-reflog.png" width="900" alt="Solapa Reflog: los movimientos de HEAD con su selector, el commit, la acción marcada por color, el detalle y la fecha; el reset resaltado en rojo por ser de los que dejan commits sin referencia">
</p>

**Y el reflog, que es la red debajo de todo eso.** Un `reset --hard`, un rebase o
un cambio de rama con cambios encima dejan commits sin referencia, y hasta ahora
la única salida era la terminal. La solapa muestra los últimos movimientos de
HEAD con lo que hizo git en cada uno, y las acciones que reescriben historia van
marcadas — que es lo que uno busca cuando entra preguntándose «¿qué pasó recién?».
La primera acción que ofrece es **crear una rama** en esa posición: no mueve nada
y le da nombre propio al commit perdido. El `reset --hard` también está, detrás de
una confirmación que dice qué se pierde.

Además: **editor de archivos** con resaltado para más de treinta lenguajes, acceso directo a `.gitignore` y `.gitattributes`, árbol plegable con los indicadores de cambio de git, vista previa de Markdown en tres modos, y **botones para abrir el proyecto en VS Code o en el explorador de archivos** de tu sistema — que aparecen solo si están instalados de verdad.

---

## Bases de datos, SSH y SFTP

<p align="center">
  <img src="docs/screenshots/ui-redis.png" width="900" alt="Redis Browser: lista de keys con badges de tipo (string, hash, json, list, zset, set, stream), stats de total y memoria, y panel de detalle con el hash editable campo a campo y su TTL">
</p>

Seis motores nativos sin instalar un cliente aparte, editor con autocompletado que **entiende el contexto** (sugiere columnas de las tablas que realmente referenciaste, resolviendo alias), ejecución con streaming y cancelación, `EXPLAIN PLAN` visual, y export a CSV/JSON/XLSX/DDL.

Terminal SSH real con `xterm.js`, transferencia SFTP de doble panel con cola y cancelación, y snippets reutilizables.

Y cuando algo falla, **"Analizar error"**: le manda al agente lo que tengas seleccionado junto con el **sistema operativo del servidor** —el mismo error se arregla distinto en SunOS, RHEL, Ubuntu o Alpine— y devuelve los comandos exactos. Ninguno se ejecuta solo: se copian o se insertan en la línea, sin el Enter. Los secretos que hayan quedado impresos en la pantalla (`mysql -p…`, un token en una cabecera) **se ocultan antes de salir**, diciéndote cuántos. El explorador además puede **seguir a la terminal**: cuando hacés `cd`, el panel salta a esa carpeta.

---

## La grilla que escribe el UPDATE

<p align="center">
  <img src="docs/screenshots/grid-edit.png" width="900" alt="Grilla de resultados con una celda editada resaltada y la barra inferior: 1 cambio sin guardar, Ver el SQL, Guardar en la base, Descartar">
</p>

Doble clic en una celda, corregís el dato, y la app arma el `UPDATE` con su
`WHERE` por clave primaria. El cambio **queda pendiente y marcado** hasta que lo
mandás con `⌘↵` / `Ctrl+↵` — esa demora es a propósito: te deja ver el SQL
exacto antes, cambiar de opinión, y mandar varios cambios juntos.

**La regla que gobierna toda la función es no escribir nunca una fila que no se
pueda identificar sin ninguna duda**, porque un `WHERE` de más no se deshace con
Ctrl+Z. Por eso solo se ofrece editar cuando la consulta sale de **una** tabla
—sin JOIN, sin GROUP BY, sin subconsultas—, cuando esa tabla tiene **clave
primaria** y cuando la clave está en el resultado. Cuando no se puede, la grilla
**te dice por qué** en vez de esconder el botón.

Cada `UPDATE` corre en una transacción y tiene que afectar **exactamente una
fila**: si afecta otra cantidad se revierte el lote entero y te lo explica. Los
valores viajan como parámetros, nunca concatenados. Y el editor de cada celda
depende del tipo: selector de fecha y hora para un timestamp, desplegable para
un booleano, campo numérico para un número — con `NULL` como botón aparte,
porque «sin dato» y «texto vacío» no son lo mismo y la base guarda esa
diferencia.

### Copiar filas como SQL que se puede correr

Seleccionás filas y salen como `INSERT` o como `UPDATE`, listas para pegar en
otro entorno — con la **tabla y el esquema reales**, que la app lee de dónde
salió la consulta en vez de usar el nombre de la conexión, y con las **fechas
convertidas para el motor de destino** según el tipo que el driver declara para
ese resultado (así también salen bien las de un sinónimo o una tabla al otro
lado de un DB link, que el catálogo no conoce):

```sql
INSERT INTO "SGCPRO"."FACTURAS" ("ID", "FECHA_EMISION", "TOTAL")
VALUES (88213, TO_DATE('2026-08-25 09:11:40', 'YYYY-MM-DD HH24:MI:SS'), 41250.00);
```

En Oracle sale `TO_DATE`, o `TO_TIMESTAMP` cuando la columna tiene fracción de
segundo —que `TO_DATE` truncaría sin avisar—; en PostgreSQL `TIMESTAMP '…'`; en
SQL Server `CAST(… AS datetime2)`. Antes la fecha viajaba como texto ISO y
Oracle la rechazaba con `ORA-01861` salvo que el `NLS_DATE_FORMAT` de quien la
corriera coincidiera de casualidad.

Cuando la consulta no sale de una sola tabla —un `JOIN`, una vista— el nombre
queda como `tabla`: que se vea que hay que completarlo es mejor que un nombre
plausible que no existe.

---

## Que se lea, y que se lea como vos querés

Configuración → **Apariencia**. Tres cuerpos distintos, porque son tres cosas
distintas de leer.

- **Tamaño de letra de la interfaz** — del 90 % al 150 % en cinco pasos, y
  agranda *todo*: barra lateral, menús, listas, diálogos, etiquetas e íconos, en
  todos los módulos. Se aplica en el momento, se recuerda entre sesiones y vale
  también en la **pantalla de desbloqueo**: quien no puede leer la app tampoco
  podría leer el formulario que le pide la clave para arreglarlo. Escala la
  *letra*, no los espaciados — no es un zoom de ventana, así que la disposición
  se mantiene y las barras se acomodan en dos filas en vez de desbordar.
- **El editor de código** tiene su propia fuente y su propio cuerpo, más ajuste
  de línea, numeración y ancho de tabulación: se elige para leer código, no
  interfaz.
- **Las terminales** —la local y las de SSH— comparten el suyo entre todas,
  junto al tema de colores.

Y el **tema claro/oscuro** de la app, con el del editor y el de la terminal
siguiéndolo por defecto o fijados a mano.

### Cuando hay versión nueva

La app le pregunta **una vez por sesión** a GitHub si hay un release más nuevo
que el binario que estás corriendo. Si lo hay, aparece un aviso discreto en el
pie de la barra lateral y el clic **descarga directamente el archivo de tu
sistema** — el `.dmg` en macOS, el `.exe` en Windows—, sin tener que buscar cuál
era entre los adjuntos del release. Si la consulta falla (sin red, sin permiso,
lo que sea) no hay aviso y la app arranca igual de rápido: nunca es un error ni
demora nada.

---

## Descargas

| Plataforma | Archivo | Notas |
|---|---|---|
| macOS (Apple Silicon) | **[⬇ mini-tools-v2.10.8.dmg](https://github.com/rafael180496/mini-tools/releases/download/v2.10.8/mini-tools-v2.10.8.dmg)** | Sin firmar — Gatekeeper avisa "desarrollador no identificado", ver [workaround](#distribución--empaquetado-macos) |
| Windows (x86-64) | **[⬇ mini-tools-v2.10.8-windows-amd64.exe](https://github.com/rafael180496/mini-tools/releases/download/v2.10.8/mini-tools-v2.10.8-windows-amd64.exe)** | Portable, sin instalador, sin firmar — SmartScreen avisa, ver [workaround](#distribución--empaquetado-windows). **2.10.8 sin verificar en una Windows real** (la 2.10.3 sí se probó en Windows 10 y 11), ver [detalle](releases/windows/README.md). |

Los binarios se publican como assets del [GitHub Release](https://github.com/rafael180496/mini-tools/releases) de cada versión, no dentro del repositorio. Checksums, detalle de compatibilidad e instrucciones paso a paso en [releases/macos/README.md](releases/macos/README.md) y [releases/windows/README.md](releases/windows/README.md).

## Todo lo que trae

<details>
<summary><strong>Ver la lista completa de funcionalidades</strong></summary>

### Agentes de código

- **Tres CLIs integrados**: Claude Code, Codex CLI y Antigravity CLI, detectados solos en el PATH y en las rutas donde se instalan de verdad (`~/.local/bin`, npm, bun).
- **Dos formas de usarlos**: su terminal completa —con su propio render y su diálogo de permisos— o el **chat nativo**, que muestra cada acción y los tokens de cada turno.
- **Cinco modos de permiso**, del solo-consulta al aplicar-ediciones, cada uno aprobado explícitamente. La bandera que saltea *todos* los permisos no se pasa nunca.
- **Aprobación acción por acción** con un diálogo que dice qué está por hacer. Si algo falla en esa cadena, la respuesta es denegar: si no se pudo preguntar, no se pudo haber aprobado.
- **Consumo de tokens y plan** por agente, con el desglose por modelo y cuánto se fue en este repositorio.
- **Servidores MCP** de los tres CLIs, leídos de donde cada uno los guarda; se pueden agregar y quitar los que son archivos de configuración.
- **Skills, subagentes, comandos e instrucciones** que el repositorio le ofrece a un agente — incluidos los archivos que le faltan.
- **Historial de chats** por repositorio, agrupado por agente, con nombres editables y retomable después de cerrar la app.
- **Acciones agénticas en Git**: redactar el mensaje de commit desde el diff preparado, revisar antes de pushear, explicar un commit, describir un PR, asistir un conflicto, explicar un comando fallido.
- **Adjuntar imágenes** pegándolas o arrastrándolas.
- **Un solo chat para toda la app** (`⌘L` / `Ctrl+L`): la misma conversación desde el editor SQL, una terminal SSH o una nota. Cambiar de pestaña actualiza el contexto, no reinicia el hilo.
- **Sistema `@` de referencias**: `@db:Conexión/tabla` (DDL, cero filas), `@explain:last`, `@git:staged`, `@file:ruta`, `@note:"Título"`, `@ssh:Servidor`. Cada una se muestra como ficha desplegable con el texto exacto que se va a enviar.
- **Servidor MCP nativo**, apagado por defecto: encendido, los agentes pueden pedir datos ellos mismos; apagado no hay socket ni proceso. Sin la ventana abierta y el vault desbloqueado, no hay datos.
- **Registro de accesos** de la IA: qué pidió y cuándo, sin el contenido.
- **Instructivo del servidor MCP** adentro de la app: tres pasos y la configuración lista para copiar de cada CLI, con la ruta real de tu ejecutable ya puesta.
- **Copiar cualquier mensaje o bloque de código** del chat, y **"Al editor"** para insertar ese bloque donde está el cursor —el editor SQL o la nota abierta— sin pisar lo que tenías.
- **Consumo y plan desde el chat**, no solo desde Git: lo de esta conversación arriba, y debajo cada CLI de los últimos 30 días con su reparto por modelo.
- **Elegir el proveedor para un análisis puntual** (plan de ejecución, error de terminal) sin cambiar el agente activo de la app.
- **Contexto del módulo en cada conversación**: la del editor SQL lleva adjunta la consulta que estás escribiendo; la de una terminal, sus últimas líneas.
- **Servidores de modelos y APIs en la nube** como agentes más: Ollama, LM Studio, vLLM, llama.cpp, OpenRouter, OpenAI, Anthropic (SDK oficial)… con token o API key cifrados, cabeceras propias, certificado autofirmado, punto de estado y ventana de contexto; se administran juntos en **Utilidades → Proveedores de IA**.
- **Agente de código local** sobre un proyecto (repositorio o carpeta): `read_file`, `search`, `glob`, `write_file`, `edit_file`, `run_command` y skills, con modos de permiso y confirmación siempre para los comandos de riesgo; las herramientas corren en tu máquina aunque el modelo esté en otra.
- **Cerebro**: con tu permiso, el agente anota lo que vale conservar en tus notas, enlazado y etiquetado, sin tocar lo que escribiste vos.
- **Adjuntos** (imágenes, PDF, texto y código) por clip, arrastre o pegado, con aviso si el modelo elegido no los lee; el historial guarda solo nombre, tipo y tamaño, cifrados.
- **Varios chats a la vez en segundo plano**, con el módulo **IA** para seguirlos y aprobar permisos sin perder el hilo.

### Peticiones HTTP

- **Colecciones, carpetas y peticiones** guardadas en el vault cifrado, con árbol propio en la barra lateral y una pestaña por petición.
- **Un solo diálogo para importar, que reconoce solo qué le diste**: colecciones de Postman (v2.0/v2.1), entornos y el volcado completo de datos, arrastrando archivos o una carpeta entera; y pegando, un comando cURL, una petición HTTP en texto plano o una URL suelta. Dice qué detectó **antes** de escribir nada y qué entró, uno por uno, al terminar. Lo que no reconoce dice por qué.
- **Import/export de Postman v2.1 con round-trip**: cada ítem conserva su JSON original, así que las respuestas de ejemplo, el `_postman_id` y los campos que esta versión no modela sobreviven al viaje. El import avisa sus salvedades al importar, no al fallar la petición.
- **Historial de todo lo que mandaste**, agrupado por día y filtrable, con el status y la duración de cada envío. Un clic reabre la petición guardada; si fue una petición rápida, una pestaña nueva con su método y su URL. **No guarda headers ni cuerpo**, a propósito: un historial con el `Authorization` de cada envío es un archivo de tokens.
- **Colecciones favoritas**: la estrella fija arriba las dos con las que estás trabajando hoy, y entre varias manda la última marcada.
- **Los secretos no salen en el export**: una variable marcada como secreta viaja declarada y vacía, y el token de OAuth 2.0 no viaja.
- **Variables de entorno y de colección** con `{{marcadores}}`, precedencia dinámicas → entorno → colección, resolución anidada (`baseUrl = {{protocol}}://{{host}}`) y aviso de lo que quedó sin definir. Un entorno se puede fijar a una colección.
- **Autenticación con herencia** petición → carpeta → colección: No Auth, Basic, Bearer, API Key (header o query), JWT HS256/384/512, Digest (RFC 7616), AWS Signature v4 y OAuth 2.0 —client credentials, refresh token, password y authorization code al estándar de aplicaciones nativas (RFC 8252) con PKCE S256—. Lo que no se firma se preserva intacto y se dice.
- **Variables calculadas**: HMAC, SHA, base64 y encadenadas entre sí, para firmar una petición sin motor de JavaScript. Lo que sale queda marcado como secreto.
- **Cuerpos completos**: raw (JSON/XML/HTML/texto con formateo), form-data con archivos, x-www-form-urlencoded, binario y GraphQL. Respuestas grandes se vuelcan a disco y «Guardar…» baja el archivo entero.
- **Runner de colección**: manda una colección o una carpeta en orden, con avance en vivo, pausa opcional entre peticiones y resumen de pasa/falla. Los scripts de test se guardan y se exportan, pero **no se ejecutan acá** — los corre Postman o newman.
- **Cookies por entorno**: el login de una petición vale para las siguientes, y probar producción y desarrollo a la vez no mezcla las sesiones. Visibles y borrables por dominio.
- **Generación de código** en cURL, HTTP, Go, JavaScript, Python, Java, C#, PHP, Ruby y PowerShell, con las variables resueltas y los secretos tapados por defecto.
- **Pegar un «Copy as cURL»** del navegador —en el diálogo de importar o directamente en la barra de URL— y queda una petición lista para editar.
- **Peticiones rápidas**: probar un endpoint sin guardarlo en ninguna colección, con «Guardar en…» si al final servía.
- **Documentación publicada como nota del vault**, con procedencia y `[[enlaces]]`; regenerarla no pisa lo que editaste a mano.
- **IA sobre la petición**: explicar la respuesta, diagnosticar el fallo, escribirla desde una descripción, redactar su documentación o sus tests — sin que ningún secreto llegue al modelo.

### Notas — base de conocimiento cifrada

- **Tu documentación adentro del vault**: runbooks, procedimientos, notas de incidentes, cifrados columna a columna con la misma clave maestra que las conexiones.
- **Markdown puro**: una nota exportada se abre en Obsidian sin pérdida.
- **Enlaces `[[entre notas]]`** con autocompletado, backlinks, enlaces sin crear y **grafo de conocimiento** interactivo.
- **Buscador que sirve para buscar**: encuentra `Diagnóstico` escribiendo `diagnostico`, exige todas las palabras en cualquier orden, entiende frases entre comillas y filtros (`tag:`, `enlaza:`, `privado:`), ordena por relevancia y muestra el fragmento donde acertó.
- **Menú `/`** de bloques: encabezados, callouts, tablas, plegables, checklists.
- **Runbooks vivos**: bloques SQL que se ejecutan contra tus conexiones, uno por uno, con el mismo Production Guard del editor. El resultado no se guarda en la nota.
- **Candado por nota**: marcarla la esconde de los agentes de forma absoluta, sin dejar de verla vos ni de aparecer en el grafo. Las notas nacen visibles; esconderlas es una decisión con su propia confirmación, y el estado se refleja al instante en todas las vistas.
- **Editor tipo Notion**: el Markdown se ve formateado mientras se escribe y las marcas aparecen solo en la línea del cursor, con barra de formato (títulos, negrita, listas, citas, tablas, plegables), alineación del documento (izquierda/centro/derecha/justificado) guardada como propiedad de la nota — el Markdown queda limpio y se sigue abriendo en cualquier otro editor.
- **Imágenes pegadas con `⌘V`** (o arrastradas, o desde el disco), guardadas **cifradas** dentro del vault. Solo PNG y JPG, validados por sus bytes y no por lo que declaren; los PNG se recomprimen sin perder un píxel y los JPEG se guardan byte a byte, porque recodificar un JPEG pierde calidad siempre.
- **Revisor con corrección aplicable**: enlaces a notas que no existen (con "crearla"), bloques de código sin cerrar, encabezados sin el espacio. No es un corrector ortográfico: eso ya lo hace el sistema operativo, y un diccionario pesaría más que la app.
- **Autocompletado de `[[enlaces]]` y de `#etiquetas`** con las que ya usaste, para no terminar con tres etiquetas distintas para lo mismo.
- **Árbol que sigue a los enlaces**: cada nota cuelga de la que la enlaza, plegable, con las carpetas como organización explícita por encima.

### Asistencia sobre bases de datos

- **`⌘I` / `Ctrl+I`**: describís la consulta en castellano y se escribe **en el dialecto de tu motor**. Llega como diff y nunca se ejecuta sola.
- **"Explicar y corregir"** pegado al error del motor, con el error tal cual lo devolvió y el esquema de las tablas que menciona.
- **Diagnóstico de `EXPLAIN`** determinista —escaneos completos, estimaciones erradas, `CREATE INDEX` sugerido— que funciona **sin ningún agente instalado**, más un botón para pedirle al agente el porqué y el qué hacer.
- **Lo que viaja son columnas, tipos y claves. Ninguna fila.** En Mongo, nombres de campo con su tipo; en Redis, **patrones** de clave, nunca claves reales.

### Bases de datos, terminal y Git

- **6 motores nativos**: Oracle (TNS / Easy Connect / SID / Service Name), PostgreSQL (SSL modes completos), SQLite y SQL Server (T-SQL, instancias con nombre, modos de encriptación) — vía `database/sql`, sin cliente Oracle/Postgres/SQL Server instalado aparte —, Redis (Standalone/Cluster/Sentinel, ACL, TLS) vía `go-redis`, con soporte de primera clase para RediSearch (`FT.SEARCH`/`FT.AGGREGATE`) y RedisJSON (`JSON.*`), y MongoDB (`mongodb://` y SRV/Atlas, replica sets) con lenguaje mongosh en el editor y explorador de documentos estilo Compass.
- **Vault cifrado local**: las conexiones se guardan en SQLite, con el DSN cifrado columna a columna (AES-256-GCM, clave derivada con Argon2id). Sin clave maestra correcta, no hay acceso — no hay bypass.
- **Backup/restore protegido por clave maestra**: exportar e importar el vault completo (conexiones + salt) como un solo archivo. Tanto generar el backup como restaurarlo piden tu clave maestra — se verifica contra el propio archivo antes de tocar nada, así que un backup que termine en otra máquina, USB o la nube no sirve de nada sin ella.
- **Pegar connection string**: copiá una URL de Postgres, un Easy Connect/SID/TNS de Oracle, un JDBC, o una ruta SQLite (directo de un `.env`) y el formulario de conexión se completa solo, detectando el motor.
- **Ícono real por motor y color de etiqueta por conexión**: cada conexión muestra el logo de Oracle/PostgreSQL/SQLite/Redis y un color a elección (elegible al crear o editar) — distinguís de un vistazo cuál es cuál sin leer el nombre, sobre todo útil con muchas conexiones abiertas.
- **Carpetas para organizar conexiones**: crear, renombrar, mover y reordenar carpetas desde el propio árbol, con la carpeta que contiene una coincidencia expandiéndose sola al buscar.
- **Conexiones SSH** en su propio módulo de la barra lateral — "SSH", separado de "Conexiones" — con el mismo patrón de carpetas (crear/renombrar/mover/reordenar) pero un árbol completamente propio, nunca mezclado con las carpetas de base de datos. Auth por password o private key (+ passphrase opcional) más Agent Forwarding, y Test Connection antes de guardar como cualquier otro motor.
- **Terminal interactiva real (xterm.js)** por conexión SSH: se abre en su propia pestaña — reabrir la misma conexión enfoca esa pestaña en vez de duplicarla — con streaming de la sesión remota vía PTY y resize automático. Cerrar la pestaña corta la sesión del lado remoto, no la deja colgada.
- **Temas de terminal**: selector visual con muestra de paleta (Dracula, Nord, Solarized Dark/Light, Gruvbox, One Half, Tomorrow Night, GitHub Light…) o Automático siguiendo el tema de la app — un ajuste global que aplica a todas las sesiones SSH abiertas.
- **Snippets SSH**: comandos o scripts guardados, reutilizables en cualquier sesión SSH abierta (no atados a una conexión), con carpetas propias y buscador por nombre/contenido — botones Ejecutar (corre cada línea) y Pegar (los escribe sin confirmar).
- **Transferencia de archivos por SFTP** reutilizando tus conexiones SSH: explorador de doble panel (estilo Termius) que se abre desde el árbol SSH. Transferí en cualquier dirección — **local → remoto, remoto → local y remoto → remoto** (streaming a través de tu máquina) — arrastrando entre paneles o con el botón Enviar. Cola de transferencias con **porcentaje/bytes/archivos en vivo** y **cancelación** por transferencia; los lotes grandes se procesan en paralelo (pool de goroutines) y **no dejan procesos colgados** al cancelar o perder la conexión. Listado tipo Finder con columnas ordenables (Nombre, Fecha, Tamaño, Kind, Permisos), menú contextual (Enviar/Renombrar/Eliminar/Nueva carpeta/Refrescar) y diálogo de **permisos (chmod)** con toggles Lectura/Escritura/Ejecución para Propietario/Grupo/Otros.
- **Guardar sin depender de un ping**: crear o editar una conexión nunca exige que el Test Connection haya sido exitoso — guardás igual si el servidor está apagado ahora pero lo vas a usar más tarde. Test Connection sigue ahí como verificación opcional.
- **Selector de esquemas al crear la conexión**: en Postgres, después de un Test Connection exitoso elegís qué esquemas escanear — clave en catálogos con cientos de esquemas donde un escaneo completo es lento. Editable después desde el árbol de conexiones.
- **Editor** (CodeMirror 6, sin CDN) con syntax highlighting real para SQL y para comandos Redis, tabs reordenables por drag-and-drop, archivos recientes, y pestañas restauradas automáticamente al reabrir la app — incluidas las pestañas del Redis Browser. Cada pestaña lleva **su tipo escrito** (`SQL`, `REDIS`, `SSH`, `SFTP`, `GIT`, `NOTA`) y, si está vinculada a una conexión, el logo real del motor: qué es la pestaña y contra qué corre se leen sin pasar el mouse.
- **El editor se configura como cualquier editor de texto**: tema de colores, fuente, cuerpo, ajuste de línea, números de línea y ancho de la tabulación — con muestra en vivo, y aplicado a la vez al editor SQL y al de archivos del módulo Git. La **barra de acciones** tiene tres modos: normal, compacta (solo íconos) u oculta, que no desactiva nada porque todo tiene atajo de teclado. Todo queda guardado en el vault.
- **Redis Browser**: pestaña de ventana completa por conexión Redis — filtro por tipo con badges de color, buscador por patrón, stats de header (total de keys / memoria), selección múltiple con exportación a JSON/CSV, y edición inline del valor (string, JSON, hash, list, set, zset — streams de solo lectura) que siempre preserva el TTL existente.
- **Scanner de objetos de esquema**: procedures, functions y triggers (PostgreSQL, Oracle) y packages (Oracle) además de tablas, agrupados en categorías colapsables por schema. Un click muestra el DDL actual en un visor con syntax highlighting (CodeMirror), botón de copiar y de exportar a `.sql`.
- **Reflog de Git**: los últimos movimientos de HEAD con la acción de cada uno, para recuperar el commit que un `reset --hard`, un rebase o un cambio de rama dejaron sin referencia — creando una rama ahí (no mueve nada) o con un `reset` detrás de confirmación.
- **Autocompletado consciente del contexto**: sugiere tablas después de `FROM`/`INSERT INTO`/`UPDATE` y columnas acotadas a las tablas realmente referenciadas después de `SELECT`/`WHERE`/`SET`; resuelve alias y esquema al tipear un punto (`u.` → columnas de `users` si `u` es su alias). Además **propone el alias** de la tabla que acabás de escribir (`FROM clientes ` → `c`, el mismo que usan los JOIN que genera desde las llaves foráneas), **lee la lista del `SELECT`** para que un `ORDER BY` ofrezca los alias que la consulta inventó (`AS total` no existe en ningún catálogo) y las columnas que ya proyecta, y con Ctrl-Espacio **expande el `*`** a la lista de columnas —calificada con el alias de cada tabla cuando hay un JOIN—, que es lo que hace falta justo cuando querés sacar una sola columna.
- **Procedures y functions con su firma completa**, como en DataGrip: el autocompletado dice qué parámetros pide cada uno, en qué orden, de qué tipo y cuáles son `OUT`, e inserta la llamada con un tab stop por parámetro ya rotulado. Mientras escribís los argumentos, un **tooltip resalta en cuál estás parado** — entiende llamadas anidadas y la notación nombrada `p_total =>` de Oracle. En Oracle se indexan además **los miembros de cada package** (`PKG.PROCEDIMIENTO`), que es donde vive casi todo el código invocable.
- **Consultas con parámetros**: escribís `:desde` y la app pregunta el valor antes de correr, con el tipo de cada uno (texto, número, booleano o `NULL`) y los valores recordados por pestaña. **Nunca entran al texto del SQL**: viajan aparte y se enlazan como argumentos del driver. Reconoce `:nombre` en los cuatro motores, `$1` en PostgreSQL y `?` en SQLite/SQL Server — y reconoce lo que **no** es un parámetro: el `:=` de PL/SQL, el `::` de los casts, el `:NEW`/`:OLD` de los triggers, y todo lo que esté dentro de un literal, un comentario o un `CREATE PROCEDURE`.
- **Transacciones explícitas**: auto-commit es un interruptor de un clic en la barra del editor —teñido cuando está activo— y pasar a manual hace aparecer el aviso «Transacción abierta» con Commit y Rollback al lado. Nunca hay ambigüedad sobre si un cambio quedó confirmado, y no hay botones apagados esperando el 1 % de las veces en que sirven.
- **Ejecución con streaming**: resultados en vivo statement por statement, cancelación en caliente, soporte de scripts multi-statement y bloques PL/SQL de Oracle (con `DBMS_OUTPUT` capturado). Múltiples resultados (uno por statement) en pestañas que se cierran individualmente o todas juntas.
- **Consola de ejecución** (estilo DataGrip/SQL Developer): pestaña propia junto a Resultados que registra cada statement de un script con su texto completo y una línea de resultado con hora (`N filas obtenidas en 412ms`, `completado en 1h 9m 26s 452ms` —la duración se escribe en horas, minutos y segundos en cuanto pasa del segundo, con el valor exacto en milisegundos en el tooltip—, o el `ERROR` completo sin recortar) — se activa sola en cualquier script de más de un statement. El SQL se muestra **resaltado con los colores del editor** y lo que falló se ve sin leer: barra roja al costado, el mensaje en un bloque propio con el código del motor (`ORA-01843`) destacado, y la cuenta de errores en la cabecera. Es un log corrido de la sesión, y es el **único** registro de lo ejecutado: la app no guarda tus consultas en disco, y al actualizar borra el historial que hubiera guardado antes.
- **Grid de resultados** virtualizado para miles de filas sin lag, columnas redimensionables/ordenables (el sort reemite la query con `ORDER BY`, no ordena en cliente). Seleccionar filas habilita copiarlas como CSV, `INSERT` o `UPDATE` listos para pegar — con la tabla y el esquema reales sacados del catálogo, y las fechas convertidas al motor de destino (`TO_DATE`/`TO_TIMESTAMP` en Oracle, `TIMESTAMP '…'` en PostgreSQL, `CAST(… AS datetime2)` en SQL Server).
- **Grid editable**: doble clic en una celda y la app escribe el `UPDATE` con su `WHERE` por clave primaria. Los cambios quedan pendientes hasta que los mandás (`⌘↵`), con vista previa del SQL exacto, en una transacción donde cada sentencia tiene que afectar exactamente una fila. Solo se habilita cuando la consulta sale de una sola tabla con clave primaria; si no, dice por qué.
- **Explain y Explain Analyze sobre lo seleccionado**, o sobre la sentencia donde está el cursor — no sobre el archivo entero.
- **Barra lateral con menú de módulos**: los cinco módulos —bases de datos, SSH, Git, notas y HTTP— se eligen desde una fila de íconos arriba y se ve **uno a la vez**, así que el que estás usando se queda con toda la altura en vez de la franja que le dejaban los otros apilados. La **búsqueda sigue siendo una sola para todos**: los íconos muestran cuántas coincidencias tiene cada módulo, que es lo que evita tener que decidir de antemano en cuál buscar algo que recordás nada más que por el nombre. La barra se **arrastra para cambiarle el ancho** y se oculta entera dejando una columna de íconos; ancho, módulo abierto y alto del editor quedan **guardados entre sesiones**.
<p align="center">
  <img src="docs/screenshots/sidebar-modules.png" width="900" alt="Barra lateral con el menú de módulos arriba: el ícono de bases activo, y sobre cada ícono el contador de coincidencias de la búsqueda escrita abajo — 1 en bases, 1 en SSH, ninguna en Git, 6 en notas, y el módulo HTTP al final; el árbol filtrado muestra la carpeta Producción abierta con la única conexión que coincide">
</p>

- **Árbol de conexiones** con buscador que cubre tablas y también procedures/functions/triggers/packages, categoría de tablas colapsable y siempre ordenada alfabéticamente (probado con un schema real de 342 tablas), y export de DDL (objeto puntual o esquema completo) desde el propio árbol.
- **Configuración centralizada**: backup del vault y "recordar clave maestra" viven en un modal de Configuración propio, abierto desde el engranaje del **pie de la barra lateral** —junto al tema, la ayuda y la versión— y no sueltos en la barra de herramientas. Ahí están los controles que valen para toda la app: el pie se ve en todos los módulos, mientras que la barra del editor no se muestra en una nota, una terminal o un repositorio.
- **EXPLAIN PLAN visual**: árbol de plan de ejecución para los 3 motores, con detección de full table scan resaltada.
- **Linter SQL básico**: marca `SELECT *` como sugerencia visual (no bloquea) y `UPDATE`/`DELETE` sin `WHERE` con confirmación antes de ejecutar.
- **Export**: CSV, JSON, XLSX, DDL de tabla/schema completo, y config de conexión (sin password) — más copiar filas como CSV, `INSERT` o `UPDATE` desde el grid.
- **Tooltips contextuales** en cada control, pensados para alguien que abre la app por primera vez. Toda confirmación (borrar historial, backup del vault) usa un modal propio con el tema de la app, nunca un diálogo nativo del navegador.
- **Tamaño de letra de la interfaz ajustable** (Configuración → Apariencia, del 90 % al 150 %): escala el texto y los íconos de todos los módulos, se recuerda entre sesiones y vale también en la pantalla de desbloqueo. El editor y las terminales conservan su propio cuerpo, que se ajusta aparte.
- **Aviso de versión nueva** en el pie de la barra: una consulta por sesión al último release de GitHub, y el clic descarga el archivo de tu sistema. Falla en silencio si no hay red.
- Interfaz Material Design 3, dark/light con toggle persistido, tipografías e íconos empaquetados con la app (sin depender de internet para renderizar).

</details>

## Requisitos

- [Go](https://go.dev/dl/) 1.27 o superior
- [pnpm](https://pnpm.io/) — nunca `npm` ni `yarn`. **No lo instales con `npm install -g`**: los paquetes globales de npm son por versión de Node, así que el próximo `nvm install` lo deja atrás y el build muere con `exec: "pnpm": executable file not found in $PATH` desde adentro de wails. Sale de corepack, que viene con Node, y la versión la fija el campo `packageManager` de `frontend/package.json`:

  ```bash
  corepack enable pnpm
  ```

  Los scripts de `scripts/` lo habilitan solos si falta (ver `scripts/ensure-pnpm.sh`).
- Node.js 26 LTS (solo para compilar el frontend; no hay runtime Node en producción). La versión está fijada en `frontend/.nvmrc` (`cd frontend && nvm use`). Node 25 en adelante ya no trae corepack: `npm install -g corepack` una vez, o deja que `scripts/ensure-pnpm.sh` lo haga.
- [Wails CLI v2](https://wails.io/) (el script de instalación de abajo lo instala si falta)

## Instalación

```bash
git clone https://github.com/rafael180496/mini-tools.git
cd mini-tools
./scripts/install.sh
```

## Comandos

```bash
./scripts/install.sh      # toolchain (Wails CLI si falta) + deps de Go y frontend
./scripts/start-dev.sh    # wails dev — backend Go + frontend Vite con hot reload
./scripts/build.sh        # wails build -clean — build de producción, binario objetivo <100MB
./scripts/start.sh        # corre el binario ya compilado en build/bin/, sin recompilar
./scripts/clean.sh        # borra build/bin + frontend/dist (--all también node_modules y cache de Go)
```

Equivalentes directos, por si hace falta correrlos sin los wrappers:

```bash
wails dev
wails build -clean

cd frontend && pnpm install   # pnpm siempre, nunca npm/yarn
cd frontend && pnpm build

go build ./...
go vet ./...
go test ./...
```

Detalle de cada script en [scripts/README.md](scripts/README.md).

## Publicar una versión

**Empujar un tag `vX.Y.Z` publica el release solo.** Un workflow de GitHub
Actions crea el GitHub Release, le pega las notas de esa versión sacadas del
`CHANGELOG.md` y le adjunta los dos binarios.

```bash
./scripts/bump-version.sh minor      # o patch/major
./scripts/package-all.sh             # genera el .dmg y el .exe
cp build/bin/mini-tools-v2.10.3.dmg releases/macos/
cp build/bin/mini-tools-v2.10.3-windows-amd64.exe releases/windows/
# … volcar el CHANGELOG, actualizar los README con los checksums e index.html …
git add -A && git commit -m "release: v2.10.3"
git tag v2.10.3 && git push origin main --tags
#  ↑ el release se crea solo
```

**El workflow no compila nada**: sube los binarios que ya están versionados en
`releases/`, que son los mismos que probaste. Dos compilaciones de Go en
máquinas distintas no dan un archivo bit a bit idéntico, así que compilar en CI
publicaría un binario que nadie corrió y cuyo checksum no coincidiría con el que
documentan los README.

Antes de publicar comprueba tres cosas y falla si alguna no da:

1. **El tag coincide con el archivo `VERSION`** — si no, se estaría publicando un
   binario que por dentro se llama distinto que el release.
2. **Los dos artefactos de esa versión están commiteados** y tienen un tamaño
   creíble (un archivo de pocos KB suele ser un puntero de LFS sin resolver).
3. **El SHA-256 de cada archivo aparece en su `releases/<so>/README.md`.** Es la
   comprobación que hace seguro reusar: si alguien regeneró el binario y no
   actualizó el README —o al revés—, el release saldría documentando un hash que
   no es el del archivo.

Para ensayar sin gastar un tag: *Actions → Release → Run workflow* con la
versión como parámetro. Corre todas las comprobaciones y muestra las notas que
publicaría, sin crear nada.

> Los binarios **no van firmados** (ni Apple Developer ID ni Authenticode). Las
> advertencias de Gatekeeper y SmartScreen siguen valiendo.

## Empaquetar una versión nueva

```bash
./scripts/bump-version.sh patch   # opcional — bumpea VERSION antes de empaquetar
./scripts/package-all.sh          # empaqueta macOS + Windows juntos (default)
```

`package-all.sh` corre `package-macos.sh` (salteado automáticamente si no
se ejecuta desde macOS) y `package-windows.sh` en una sola pasada. Para
empaquetar un solo SO puntual, correr su script directo — ver el detalle
de cada plataforma abajo.

## Distribución / Empaquetado macOS

```bash
./scripts/bump-version.sh patch   # opcional — bumpea VERSION antes de empaquetar
./scripts/package-macos.sh        # genera build/bin/mini-tools-vX.Y.Z.dmg
```

El `.dmg` resultante **no está firmado** (sin Apple Developer ID ni notarización) — al abrirlo en otra Mac, Gatekeeper va a mostrar "desarrollador no identificado". Workaround: clic derecho sobre la app → Abrir, o `xattr -cr /Applications/mini-tools.app`, o Ajustes del Sistema → Privacidad y Seguridad → Abrir de todas formas.

`package-macos.sh` solo genera el `.dmg` localmente — no crea releases ni sube nada a ningún lado, eso es manual.

### Última versión empaquetada

| Campo | Valor |
|---|---|
| Versión | 2.10.8 |
| Plataforma | macOS — **Apple Silicon (`arm64`) únicamente**, no corre en Mac Intel ni vía Rosetta |
| Compatible desde | macOS 11 (Big Sur) en la práctica — es la primera versión de macOS con hardware Apple Silicon; el `Info.plist` de Wails declara `10.13.0` por plantilla genérica (heredada de cuando también soportaba Intel), no es una garantía real |
| Archivo | **[⬇ Descargar mini-tools-v2.10.8.dmg](https://github.com/rafael180496/mini-tools/releases/download/v2.10.8/mini-tools-v2.10.8.dmg)** |
| SHA-256 | `5eb4c428a2a982208c3eb0beffc89a37dd425ceb8eed55f4d9e05534bf42975b` |
| Firma | Sin firmar (ver workaround de Gatekeeper arriba) |

## Distribución / Empaquetado Windows

```bash
./scripts/bump-version.sh patch   # opcional — bumpea VERSION antes de empaquetar
./scripts/package-windows.sh      # genera build/bin/mini-tools-vX.Y.Z-windows-amd64.exe
```

Cross-compilado desde macOS/Linux con `wails build -platform windows/amd64` — ninguno de los conectores de base de datos usa CGO, así que no hace falta un toolchain de Windows. **Portable, sin instalador** (no arma NSIS) y **sin firma Authenticode** — SmartScreen va a avisar "Windows protegió su PC" al abrirlo; workaround: "Más información" → "Ejecutar de todas formas".

> **2.10.8 todavía no se verificó en una Windows real** (la 2.10.3 se probó en Windows 10 y 11). Es un `.exe` cross-compilado desde macOS y sin firma Authenticode, así que SmartScreen igual avisa la primera vez. Detalle y qué conviene mirar en [releases/windows/README.md](releases/windows/README.md).

`package-windows.sh` solo genera el `.exe` localmente — no crea releases ni sube nada a ningún lado, eso es manual.

### Última versión empaquetada

| Campo | Valor |
|---|---|
| Versión | 2.10.8 |
| Plataforma | Windows — **`amd64` (x86-64) únicamente**, cross-compilado desde macOS; **sin verificar en una Windows real** (la 2.10.3 se probó en Windows 10 y 11) |
| Archivo | **[⬇ Descargar mini-tools-v2.10.8-windows-amd64.exe](https://github.com/rafael180496/mini-tools/releases/download/v2.10.8/mini-tools-v2.10.8-windows-amd64.exe)** |
| SHA-256 | `bb3aacdf1adbfa2181918744bdac7c60bb0ed6fb910e8864f2ac7154617460b8` |
| Firma | Sin firmar (SmartScreen va a avisar, ver workaround arriba) |

Detalle completo, checksum de verificación e instrucciones de instalación paso a paso en [releases/windows/README.md](releases/windows/README.md).

## Estructura del proyecto

```text
/backend        crypto (Argon2id + AES-256-GCM), vault (SQLite cifrado columna a columna),
                 conectores de los 6 motores de base de datos (Oracle/PostgreSQL/SQLite/SQL Server/Redis/MongoDB),
                 ejecución de queries (streaming/cancelación), sshconn (sesiones SSH interactivas vía PTY),
                 EXPLAIN PLAN, export, generador de CLAUDE.md
/frontend       React + TypeScript + Vite + Tailwind v4, editor CodeMirror 6, terminal xterm.js
app.go          superficie completa de binding Go ↔ React
main.go         bootstrap de Wails, embed de frontend/dist
```

Detalle completo (stack, estructura fase a fase, contrato de bindings) en [CLAUDE.md](CLAUDE.md) → [.claude/specs/architecture.md](.claude/specs/architecture.md).

## Página del proyecto

**→ [rafael180496.github.io/mini-tools](https://rafael180496.github.io/mini-tools/)**

La documentación completa —qué es, cómo se instala, cómo se usa cada módulo y
recetas de punta a punta— vive en [`index.html`](index.html) y se publica con
**GitHub Pages**. Se abre también desde la propia app: el botón **?** del pie de
la barra lateral, y el enlace *Documentación* del pie de Configuración.

Tiene forma de **sitio de ayuda**, no de landing: índice jerárquico a la
izquierda, **un tema por pantalla**, «en esta página» a la derecha, buscador
(<kbd>/</kbd>) y navegación anterior/siguiente. Es un solo archivo: el orden de
los temas, las migas, el anterior/siguiente y el índice del buscador se derivan
del propio índice al cargar, así que agregar un tema es agregar su `<article>` y
su entrada en el índice — no hay una segunda lista que mantener.

### Publicarla

1. **Subí el archivo**: `index.html` va en la raíz del repositorio, junto con
   `docs/screenshots/` (las imágenes que usa). Commiteá y empujá a `main`.
2. En GitHub: **Settings → Pages**.
3. En *Build and deployment*, **Source: Deploy from a branch**.
4. **Branch: `main`**, **Folder: `/ (root)`** → *Save*.
5. Esperá el despliegue (1-2 minutos; hay un check verde en la pestaña Actions)
   y entrá a `https://<usuario>.github.io/<repositorio>/`.

> **Si las capturas no cargan**, es casi siempre lo mismo: `docs/screenshots/`
> quedó sin subir, o el `.gitignore` se lo comió. Las rutas del HTML son
> relativas (`docs/screenshots/…`), así que funcionan igual en local que
> publicado — abrí `index.html` con doble clic para comprobarlo antes de subir.
>
> **No hace falta desactivar Jekyll**: el archivo no empieza con guion bajo ni
> usa nada que Jekyll procese. Si algún día se agrega una carpeta que empiece
> con `_`, ahí sí hay que crear un archivo vacío llamado `.nojekyll` en la raíz.

Es un solo archivo sin dependencias: **no hace una sola petición externa** — sin
CDN, sin fuentes remotas y sin analítica—, usa los mismos colores Material
Design 3 que la app y respeta el tema claro/oscuro del sistema. Las capturas son
las de `docs/screenshots/`, generadas con `./scripts/uishot.sh`.

> Cada módulo o funcionalidad nueva se documenta ahí **en la misma tarea**, igual
> que la entrada del CHANGELOG. La regla completa —dónde va cada cosa y cómo se
> escribe un tema— está en
> [.claude/rules/conventions.md](.claude/rules/conventions.md).

## Sobre las capturas de este README

Las imágenes de este archivo **no son de una instalación real**: salen de
`./scripts/uishot.sh`, que monta los componentes en un navegador headless con
datos inventados —incluidas las tres nuevas (`http`, `reflog`, `notesfolder`)—. No hay rutas, repositorios, hosts ni credenciales de nadie —
no porque se hayan borrado después, sino porque nunca estuvieron ahí. Es
también la razón por la que ninguna está borroneada: no hay nada que tapar.

## Seguridad

- El DSN de cada conexión se cifra con AES-256-GCM antes de guardarse; la clave se deriva de tu clave maestra con Argon2id y nunca se persiste en ningún lado. Para SSH esto incluye el password, la private key completa y su passphrase — mismo tratamiento que el DSN de cualquier otro motor, nunca un campo aparte sin cifrar.
- Sin clave maestra correcta, la app no arranca — no hay bypass, ni siquiera desde las bindings internas.
- El DSN (y las credenciales SSH) nunca llegan al frontend ni se loguean, tampoco en modo debug — "Exportar configuración" redacta password/private key/passphrase antes de escribir el archivo.
- Los backups del vault están atados a la clave maestra: generarlos y restaurarlos piden la clave, verificada contra el propio archivo de backup — no contra la instalación local, porque un backup puede restaurarse en otra máquina.

## Apoyá el proyecto

mini-tools es gratis, de código abierto y sin telemetría, y va a seguir así. Si te
ahorra trabajo y querés que siga creciendo, podés apoyarlo:

<p>
  <a href="https://buymeacoffee.com/rhidalgo"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Coffee-invitame%20un%20caf%C3%A9-FFDD00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy Me a Coffee"></a>
  <a href="https://www.patreon.com/16966547/join"><img src="https://img.shields.io/badge/Patreon-suscribite-F96854?style=for-the-badge&logo=patreon&logoColor=white" alt="Patreon"></a>
</p>

- **Buy Me a Coffee** — un aporte único: [buymeacoffee.com/rhidalgo](https://buymeacoffee.com/rhidalgo)
- **Patreon** — una suscripción mensual: [suscribirse](https://www.patreon.com/16966547/join) · [ver la página](https://www.patreon.com/cw/TotoLab2026)

También está a un clic desde la app: el pie de **Configuración**.

## Licencia

[MIT](LICENSE)
