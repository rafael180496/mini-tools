import {useEffect, useRef, type MutableRefObject} from 'react'
import {EditorState, Compartment, Prec, EditorSelection, type Extension, type TransactionSpec} from '@codemirror/state'
import {EditorView, keymap} from '@codemirror/view'
import {indentWithTab} from '@codemirror/commands'
import {search} from '@codemirror/search'
import {basicSetup} from 'codemirror'
import {editorAppearanceExtension, type EditorAppearance} from '../../codemirror/editorAppearance'
import {db} from '../../../wailsjs/go/models'
import type {EditorTab, TabLanguage} from './EditorTabs'
import {sqlGoToObject, sqlLanguageExtension, sqlSchemaHover, type SchemaObjectRef} from '../../codemirror/sqlSchema'
import {completionStatus, startCompletion} from '@codemirror/autocomplete'
import {forgetPrimeCooldown, onSchemaIndexReady, primeSchemaIndex} from '../../codemirror/sqlIntel'
import {redisCli} from '../../codemirror/redisLanguage'
import {mongosh} from '../../codemirror/mongoLanguage'
import {lintExtension} from '../../codemirror/lintAdapter'
import {resolveEditorTheme} from '../../codemirror/themes'
import type {Theme} from '../../hooks/useTheme'
import {execFlashField, execFlashTheme, execTimeField, execTimeTheme} from '../../codemirror/execTimeMarks'

// Comandos del editor SQL que resuelve el Workspace (ejecutar, guardar…).
// Viven en el keymap del PROPIO editor, con precedencia máxima, y no solo en
// el listener global de la ventana: CodeMirror trae `Mod-Enter` =
// insertBlankLine, que corría ANTES que el atajo de la app. Cada Ctrl+Enter
// metía un renglón vacío (empujando la marca de tiempo hacia abajo, que es la
// acumulación que se veía) y, según el orden de eventos del webview — en
// Windows, WebView2 —, movía el cursor a ese renglón vacío antes de leer qué
// ejecutar, así que el atajo «no hacía nada». `Mod` es Ctrl en Windows/Linux y
// Cmd en macOS: el mismo binding vale para los dos.
export type EditorCommand = 'run' | 'runAll' | 'save' | 'assistant' | 'explain' | 'cancel'

// Mayúsculas/minúsculas de la selección (o de la palabra bajo el cursor):
// si todo está en mayúsculas pasa a minúsculas, si no, a mayúsculas.
function toggleCase(view: EditorView): boolean {
    const {state} = view
    const changes = state.changeByRange((range) => {
        let {from, to} = range
        if (range.empty) {
            const word = state.wordAt(range.head)
            if (!word) return {range}
            ;({from, to} = word)
        }
        const text = state.sliceDoc(from, to)
        const next = text === text.toUpperCase() ? text.toLowerCase() : text.toUpperCase()
        return {changes: {from, to, insert: next}, range: range.empty ? range : EditorSelection.range(from, to)}
    })
    view.dispatch(changes, {userEvent: 'input.case'})
    return true
}

// TabbedEditorApi deja escribir en el estado de UNA pestaña aunque no sea la
// que se ve. Lo necesita lo que llega de forma asíncrona y pertenece a una
// pestaña concreta —la marca de tiempo de una sentencia que terminó mientras
// se miraba otra—: despacharlo al view lo aplicaría a la pestaña equivocada.
export interface TabbedEditorApi {
    applyToTab: (tabId: string, build: (state: EditorState) => TransactionSpec | null) => void
}

// Shared across every tab's independent EditorState — a Compartment is
// just an addressable slot within a state's extension list, so the same
// instance can be reconfigured per-state without states interfering with
// each other (see frontend/src/codemirror's module docs / the migration
// plan's "Hallazgo clave").
const languageCompartment = new Compartment()
const themeCompartment = new Compartment()

// La apariencia (fuente, cuerpo, ajuste de línea, numeración, tabulación)
// viaja en el MISMO compartment que el tema de colores, no como extensión
// fija: las dos cosas cambian desde Configuración mientras el editor está
// abierto, y reconfigurar un compartment es lo único que evita recrear el
// estado de cada pestaña —y con él el historial de deshacer— en cada cambio.

function languageExtensions(
    language: TabLanguage,
    dbType: string | null,
    connId: string | null,
    meta: db.SchemaMetadata | null,
    openObject: (ref: SchemaObjectRef) => void,
): Extension[] {
    if (language === 'redis-cli') return [redisCli(), lintExtension(language)]
    if (language === 'mongosh') return [mongosh(), lintExtension(language)]
    // connId drives completion (answered by backend/sqlintel, keyed by
    // connection); meta drives the hover, which is still resolved locally
    // from the metadata the workspace already holds.
    return [sqlLanguageExtension(dbType, connId), sqlSchemaHover(meta), sqlGoToObject(meta, openObject), lintExtension(language)]
}

interface CodeMirrorTabbedEditorProps {
    tabs: EditorTab[]
    activeTabId: string
    onChangeContent: (tabId: string, value: string) => void
    onMount?: (view: EditorView) => void
    // The active tab's bound connection dbType/metadata — mirrors what
    // Workspace.tsx used to push into the retired monaco/metadataStore.ts +
    // activeDbTypeStore.ts singletons, now consumed directly as props
    // instead (no global mutable store, see the module comment above).
    dbType: string | null
    // connId is the active tab's bound connection. It is what makes SQL
    // completion schema-aware — the Go engine looks its compiled schema
    // index up under this id — and null means "unbound tab", which gets
    // dialect highlighting but no schema suggestions.
    connId: string | null
    schemaMetadata: db.SchemaMetadata | null
    editorThemeId: string
    appTheme: Theme
    // Cómo se ve el texto: fuente, cuerpo, ajuste de línea, numeración y
    // tabulación. Compartido con el editor de archivos de Git y el de notas
    // — ver frontend/src/codemirror/editorAppearance.ts.
    appearance: EditorAppearance
    // Ctrl/Cmd+clic sobre una tabla o un procedimiento: abre su DDL.
    onOpenObject?: (ref: SchemaObjectRef) => void
    apiRef?: MutableRefObject<TabbedEditorApi | null>
    // Devuelve true si tomó el comando; false deja que la tecla siga su curso.
    onCommand?: (cmd: EditorCommand) => boolean
}

// One shared CodeMirror EditorView for the whole workspace, with one
// EditorState per tab (created lazily on first visit, kept alive across
// tab switches) — same "one editor, N models" shape as the retired
// MonacoTabbedEditor.tsx, ported to CM6's immutable-state API:
// view.setState(state) instead of editor.setModel(model), and
// Compartment.reconfigure() instead of monaco.editor.setModelLanguage()/
// global provider stores. Every tab's own EditorState carries an
// EditorView.updateListener that writes the latest state back into
// statesRef on EVERY update (typing, or a Compartment reconfigure) — since
// EditorState is immutable, without this a background tab's cached state
// would go stale (losing edits or a schema/theme reconfigure) the moment
// it stops being the visible one.
export default function CodeMirrorTabbedEditor({
    tabs,
    activeTabId,
    onChangeContent,
    onMount,
    dbType,
    connId,
    schemaMetadata,
    editorThemeId,
    appTheme,
    appearance,
    onOpenObject,
    apiRef,
    onCommand,
}: CodeMirrorTabbedEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const viewRef = useRef<EditorView | null>(null)
    const statesRef = useRef<Map<string, EditorState>>(new Map())
    const onChangeContentRef = useRef(onChangeContent)
    onChangeContentRef.current = onChangeContent
    const tabsRef = useRef(tabs)
    tabsRef.current = tabs
    // Por ref: la extensión se arma al reconfigurar el lenguaje, y una
    // función capturada ahí quedaría vieja en cuanto el padre se redibuja.
    const onOpenObjectRef = useRef(onOpenObject)
    onOpenObjectRef.current = onOpenObject
    const openObject = (ref: SchemaObjectRef) => onOpenObjectRef.current?.(ref)
    const onCommandRef = useRef(onCommand)
    onCommandRef.current = onCommand
    const command = (cmd: EditorCommand) => () => onCommandRef.current?.(cmd) ?? false
    const sqlKeys = Prec.highest(
        keymap.of([
            {key: 'Mod-Enter', run: command('run'), preventDefault: true},
            {key: 'Shift-Mod-Enter', run: command('runAll'), preventDefault: true},
            {key: 'Mod-s', run: command('save'), preventDefault: true},
            {key: 'Mod-i', run: command('assistant')},
            {key: 'Shift-Mod-e', run: command('explain'), preventDefault: true},
            {key: 'Shift-Mod-Backspace', run: command('cancel'), preventDefault: true},
            {key: 'Shift-Mod-u', run: toggleCase, preventDefault: true},
        ]),
    )

    // Colores + apariencia, que es lo que va adentro del compartment.
    function lookExtensions(): Extension {
        return [resolveEditorTheme(editorThemeId, appTheme), ...editorAppearanceExtension(appearance)]
    }

    function createStateForTab(tab: EditorTab, theme: Extension): EditorState {
        return EditorState.create({
            doc: tab.content,
            extensions: [
                basicSetup,
                // Arriba, igual que en el visor de diffs: el panel de búsqueda
                // queda junto a la barra del editor y no al borde que da a la
                // grilla de resultados.
                search({top: true}),
                sqlKeys,
                keymap.of([indentWithTab]),
                execTimeField,
                execTimeTheme,
                execFlashField,
                execFlashTheme,
                languageCompartment.of(languageExtensions(tab.language, dbType, connId, schemaMetadata, openObject)),
                themeCompartment.of(theme),
                EditorView.updateListener.of((update) => {
                    statesRef.current.set(tab.id, update.state)
                    if (update.docChanged) {
                        onChangeContentRef.current(tab.id, update.state.doc.toString())
                    }
                }),
            ],
        })
    }

    // Mount once: create the shared view with whatever tab is active at
    // that moment.
    useEffect(() => {
        if (!containerRef.current) return
        const tab = tabsRef.current.find((t) => t.id === activeTabId) ?? tabsRef.current[0]
        const state = tab ? createStateForTab(tab, lookExtensions()) : EditorState.create({extensions: [basicSetup, ...editorAppearanceExtension(appearance)]})
        if (tab) statesRef.current.set(tab.id, state)

        const view = new EditorView({parent: containerRef.current, state})
        viewRef.current = view
        onMount?.(view)

        return () => {
            view.destroy()
            statesRef.current.clear()
            viewRef.current = null
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    if (apiRef) {
        apiRef.current = {
            applyToTab(tabId, build) {
                const view = viewRef.current
                // El view muestra esta pestaña si su estado ES el guardado para
                // ella (el updateListener los mantiene iguales). Más seguro que
                // comparar con activeTabId, que cambia un render antes de que
                // el efecto haga el setState.
                if (view && statesRef.current.get(tabId) === view.state) {
                    const spec = build(view.state)
                    if (spec) view.dispatch(spec)
                    return
                }
                const state = statesRef.current.get(tabId)
                if (!state) return
                const spec = build(state)
                if (spec) statesRef.current.set(tabId, state.update(spec).state)
            },
        }
    }

    // Drop states for tabs that no longer exist — unlike Monaco's
    // ITextModel, EditorState needs no explicit dispose, just dereferencing.
    useEffect(() => {
        const liveIds = new Set(tabs.map((t) => t.id))
        for (const id of statesRef.current.keys()) {
            if (!liveIds.has(id)) statesRef.current.delete(id)
        }
    }, [tabs])

    // Switch the shared view to the active tab's state, creating it on
    // first visit. Deliberately keyed ONLY on activeTabId (via tabsRef for
    // the tab's data) — keying on `tabs` too would re-run this on every
    // keystroke (tabs' reference changes whenever content updates) and
    // reset the editor's view state each time.
    useEffect(() => {
        const view = viewRef.current
        const tab = tabsRef.current.find((t) => t.id === activeTabId)
        if (!view || !tab) return

        let state = statesRef.current.get(tab.id)
        if (!state) {
            state = createStateForTab(tab, lookExtensions())
            statesRef.current.set(tab.id, state)
        }
        view.setState(state)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeTabId])

    // Reconfigure the active tab's language/schema/lint whenever the bound
    // connection, its cached metadata, or the tab's own language changes —
    // covers both a newly bound/unbound connection and F5 metadata
    // refresh, same triggers the retired setActiveMetadata/setActiveDbType
    // effects in Workspace.tsx used to react to.
    const activeLanguage = tabs.find((t) => t.id === activeTabId)?.language
    useEffect(() => {
        const view = viewRef.current
        if (!view || !activeLanguage) return
        view.dispatch({effects: languageCompartment.reconfigure(languageExtensions(activeLanguage, dbType, connId, schemaMetadata, openObject))})
    }, [activeTabId, dbType, connId, schemaMetadata, activeLanguage])

    // Build the connection's schema index in the background as soon as a
    // tab binds to it, so completion is already schema-aware by the time
    // the first character is typed instead of warming up on the first
    // request. Idempotent — an index that already exists is not rebuilt.
    useEffect(() => {
        // Binding a tab is an explicit user action, so it primes even if a
        // failed background attempt is still inside its cooldown.
        forgetPrimeCooldown(connId)
        primeSchemaIndex(connId)
    }, [connId])

    // The index usually lands before the first keystroke, but on a large
    // catalog or a slow link it does not — and a popup already on screen
    // when it arrives was built from keywords alone. Re-running the request
    // the moment the scan settles is what turns that into the schema-aware
    // list the user was waiting for, instead of one that only comes back
    // after retyping the word.
    useEffect(() => {
        return onSchemaIndexReady(connId, () => {
            const view = viewRef.current
            if (!view) return
            if (completionStatus(view.state) === null) return
            startCompletion(view)
        })
    }, [connId])

    // Theme changes are app-wide, not per-tab — reconfigure every cached
    // state (not just the active one) so a tab switched back to later
    // doesn't briefly show a stale theme.
    useEffect(() => {
        const view = viewRef.current
        if (!view) return
        const look = lookExtensions()
        for (const [id, state] of statesRef.current) {
            statesRef.current.set(id, state.update({effects: themeCompartment.reconfigure(look)}).state)
        }
        const activeState = statesRef.current.get(activeTabId)
        if (activeState) view.setState(activeState)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editorThemeId, appTheme, appearance])

    // Push content set from OUTSIDE the editor (e.g. double-click a
    // table/key auto-filling a query, or opening a file) into the active
    // tab's document. The equality check makes this a no-op on every
    // ordinary keystroke (the editor was the source of that change in the
    // first place) — same round-trip the Monaco version already relied on.
    const activeTabContent = tabs.find((t) => t.id === activeTabId)?.content
    useEffect(() => {
        const view = viewRef.current
        if (!view || activeTabContent === undefined) return
        if (view.state.doc.toString() !== activeTabContent) {
            view.dispatch({changes: {from: 0, to: view.state.doc.length, insert: activeTabContent}})
        }
    }, [activeTabId, activeTabContent])

    return <div ref={containerRef} className="h-full w-full" />
}
