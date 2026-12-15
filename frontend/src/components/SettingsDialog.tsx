import {useEffect, useMemo, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import {AppVersion, DefaultShellID, ListShells} from '../../wailsjs/go/main/App'
import {localterm, updatecheck} from '../../wailsjs/go/models'
import Icon from './Icon'
import {BrowserOpenURL} from '../../wailsjs/runtime'
import {BUY_ME_A_COFFEE_URL, PATREON_URL} from '../lib/support'
import {docsUrl} from './sidebar/Sidebar'
import Select, {type SelectOption} from './Select'
import Toggle from './Toggle'
import {EDITOR_THEME_IDS, EDITOR_THEME_LABELS} from '../codemirror/themes'
import {UI_FONT_SCALES} from '../hooks/useUIFontScale'
import {ALL_SIDEBAR_MODULES, useHiddenSidebarModules} from '../hooks/useSidebarVisibility'
import {useLanguage} from '../hooks/useLanguage'
import {LANGUAGES, formatNumber, useT, type Lang} from '../i18n'
import {TERMINAL_THEME_IDS, TERMINAL_THEME_LABELS, type TerminalThemeId} from '../xterm/terminalThemes'
import {TERMINAL_FONT_MAX, TERMINAL_FONT_MIN} from '../xterm/terminalFont'
import AgentSettings from './AgentSettings'
import ModelServersSettings from './ModelServersSettings'
import {
    EDITOR_FONTS,
    EDITOR_FONT_SIZES,
    EDITOR_TAB_SIZES,
    EDITOR_TOOLBAR_MODES,
    editorFontStack,
    type EditorAppearance,
} from '../codemirror/editorAppearance'
import AiAccessPanel from './AiAccessPanel'
import BrainSettingsPanel from './BrainSettingsPanel'

interface SettingsDialogProps {
    rememberMasterKey: boolean
    onToggleRememberMasterKey: (checked: boolean) => void
    editorThemeId: string
    onChangeEditorThemeId: (id: string) => void
    // El resto de la apariencia de los editores de código. Va y vuelve como
    // un objeto entero, no campo por campo: son seis ajustes que se editan
    // acá juntos y que los editores consumen juntos.
    editorAppearance: EditorAppearance
    onChangeEditorAppearance: (next: EditorAppearance) => void
    // Tema de colores compartido por TODAS las terminales de la app (las
    // sesiones SSH y la terminal local del módulo Git). Hasta ahora solo se
    // podía cambiar desde el selector de una pestaña SSH abierta, que es un
    // lugar poco obvio para una preferencia global.
    terminalThemeId: string
    onChangeTerminalThemeId: (id: TerminalThemeId) => void
    // Cuerpo de fuente de todas las terminales. También se ajusta desde la
    // barra de la propia terminal; los dos lugares escriben el mismo valor.
    terminalFontSize: number
    onChangeTerminalFontSize: (px: number) => void
    // Intérprete que abre la terminal local integrada. "" = automático.
    localShellId: string
    onChangeLocalShellId: (id: string) => void
    onBackupVault: () => void
    // Cómo terminó el último backup, para contarlo ACÁ.
    //
    // Antes la ruta del archivo se anunciaba en la barra de contexto del
    // toolbar de bases de datos: un renglón truncado, al lado del selector de
    // esquema y del Auto-commit, en una pantalla que no tiene nada que ver con
    // el vault y que ni siquiera está a la vista si estabas en otro módulo. El
    // resultado de una acción se cuenta donde se pidió la acción.
    backupResult: {ok: boolean; text: string} | null
    onRestoreVault: () => void
    autoBackupEnabled: boolean
    onToggleAutoBackup: (checked: boolean) => void
    autoBackupIntervalHours: number
    onChangeAutoBackupInterval: (hours: number) => void
    autoBackupPath: string
    onPickAutoBackupFolder: () => void
    autoSaveEnabled: boolean
    onToggleAutoSave: (checked: boolean) => void
    autoSaveIntervalSeconds: number
    onChangeAutoSaveInterval: (seconds: number) => void
    // Tamaño de letra de TODA la interfaz, en porcentaje. Distinto del cuerpo
    // del editor de acá abajo: aquello es para leer código, esto es para leer
    // la app.
    uiFontScale: number
    onChangeUIFontScale: (pct: number) => void
    updateInfo: updatecheck.Info | null
    onRecheckUpdate?: () => Promise<updatecheck.Info | null>
    onOpenRepo: () => void
    onClose: () => void
    // Sección con la que abre. Sirve para llegar directo a «IA» desde donde algo
    // dice «encendelo en Configuración» (el interruptor del cerebro del chat).
    initialSection?: SettingsSectionId
}

// Las secciones del modal. Agrupadas por DÓNDE se nota el ajuste, no por
// qué parte del código lo implementa: "recordar clave maestra" vivía entre
// las preferencias generales aunque lo único que hace es abrir el vault, y
// el backup automático estaba a tres pantallas del backup manual siendo la
// versión programada de lo mismo.
type SettingsSectionId = 'general' | 'vault' | 'terminal' | 'ai'

const SECTIONS: {id: SettingsSectionId; icon: string}[] = [
    // "Apariencia" y no "Editor": desde que acá vive el tamaño de letra de
    // TODA la interfaz, la sección dejó de ser solo del editor de código. El
    // ajuste con más alcance no puede estar escondido detrás de una etiqueta
    // que sugiere que no aplica salvo que estés escribiendo SQL.
    {id: 'general', icon: 'format_size'},
    {id: 'vault', icon: 'lock'},
    {id: 'terminal', icon: 'terminal'},
    {id: 'ai', icon: 'smart_toy'},
]

// Configuración general de la app (no de una conexión particular) — se abre
// desde el ícono de engranaje en la esquina del toolbar. Regla del proyecto:
// toda opción de este tipo vive acá, no suelta en el toolbar principal (ver
// .claude/rules/conventions.md). Diseño MD3: modal en surface-container-high,
// cada opción en una tarjeta surface-container-highest, agrupadas por sección
// (ver .claude/specs/design-system.md para el mapeo de roles de color).
export default function SettingsDialog({
    initialSection,
    rememberMasterKey,
    onToggleRememberMasterKey,
    editorThemeId,
    onChangeEditorThemeId,
    editorAppearance,
    onChangeEditorAppearance,
    terminalThemeId,
    onChangeTerminalThemeId,
    terminalFontSize,
    onChangeTerminalFontSize,
    localShellId,
    onChangeLocalShellId,
    onBackupVault,
    backupResult,
    onRestoreVault,
    autoBackupEnabled,
    onToggleAutoBackup,
    autoBackupIntervalHours,
    onChangeAutoBackupInterval,
    autoBackupPath,
    onPickAutoBackupFolder,
    autoSaveEnabled,
    onToggleAutoSave,
    autoSaveIntervalSeconds,
    onChangeAutoSaveInterval,
    uiFontScale,
    onChangeUIFontScale,
    updateInfo,
    onRecheckUpdate,
    onOpenRepo,
    onClose,
}: SettingsDialogProps) {
    const t = useT()
    const st = t.settings
    // Resultado del botón «Buscar actualizaciones». Si encuentra una versión
    // nueva, updateInfo cambia y el pie muestra el enlace de descarga en su
    // lugar; acá solo hace falta distinguir «al día» de «no se pudo».
    const [updateCheck, setUpdateCheck] = useState<'idle' | 'checking' | 'upToDate' | 'failed'>('idle')
    async function recheck() {
        if (!onRecheckUpdate) return
        setUpdateCheck('checking')
        const info = await onRecheckUpdate()
        // Sin `latest` no se llegó a leer ninguna versión: offline o GitHub
        // no contestó. Decirlo, en vez de un «al día» que sería mentira.
        setUpdateCheck(!info || !info.latest ? 'failed' : info.available ? 'idle' : 'upToDate')
    }
    const {hidden: hiddenModules, isVisible: isModuleVisible, visibleCount: visibleModulesCount, toggleModule: toggleSidebarModule, resetAll: resetSidebarModules, saveError: sidebarModulesSaveError} = useHiddenSidebarModules()
    const {lang, changeLanguage} = useLanguage()

    // Las listas de opciones se arman acá y no a nivel de módulo: sus textos
    // tienen que seguir el idioma activo.
    const themeOptions = EDITOR_THEME_IDS.map((id) => ({value: id, label: EDITOR_THEME_LABELS[id]}))
    const editorFontOptions = EDITOR_FONTS.map((f) => ({value: f.id, label: st.appearance.fonts[f.id].label, hint: st.appearance.fonts[f.id].hint}))
    const editorFontSizeOptions = EDITOR_FONT_SIZES.map((n) => ({value: String(n), label: st.px(n)}))
    const uiFontScaleOptions = UI_FONT_SCALES.map((sc) => ({
        value: String(sc.value),
        label: `${st.uiScale[sc.key].label} · ${formatNumber(sc.value)}%`,
        hint: st.uiScale[sc.key].hint,
    }))
    const editorTabSizeOptions = EDITOR_TAB_SIZES.map((n) => ({value: String(n), label: st.appearance.tabSpaces(n)}))
    const editorToolbarOptions = EDITOR_TOOLBAR_MODES.map((m) => ({
        value: m.id,
        label: st.appearance.toolbarModes[m.id].label,
        hint: st.appearance.toolbarModes[m.id].hint,
    }))
    const terminalThemeOptions = TERMINAL_THEME_IDS.map((id) => ({value: id, label: TERMINAL_THEME_LABELS[id]}))
    const autoBackupHourOptions = Array.from({length: 23}, (_, i) => i + 1).map((h) => ({value: String(h), label: st.hours(h)}))
    const autoSaveIntervalOptions = [5, 10, 15, 30, 60, 120, 300, 600].map((sec) => ({value: String(sec), label: st.seconds(sec)}))
    // Stamped at build time (main.appVersion). "dev" for an unstamped build.
    // Qué sección está abierta. Arranca siempre en General y no se recuerda
    // entre aperturas: el modal se abre para cambiar una cosa puntual, y
    // devolverlo donde quedó la última vez esconde las otras tres detrás de
    // una decisión vieja.
    const [section, setSection] = useState<SettingsSectionId>(initialSection ?? 'general')
    const isSection = (id: SettingsSectionId) => section === id
    const panelScrollRef = useRef<HTMLDivElement>(null)
    const activeSectionMeta = SECTIONS.find((s) => s.id === section) ?? SECTIONS[0]

    useEffect(() => {
        panelScrollRef.current?.scrollTo({top: 0})
    }, [section])

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose])
    const [version, setVersion] = useState('')
    useEffect(() => {
        AppVersion()
            .then(setVersion)
            .catch(() => setVersion(''))
    }, [])

    // Shells de ESTE sistema operativo. Se piden a Go y no se hardcodean en
    // el frontend porque la lista depende de qué hay realmente instalado:
    // en Windows, Git Bash y WSL están o no según la máquina, y en macOS
    // fish suele venir de Homebrew.
    const [shells, setShells] = useState<localterm.Shell[]>([])
    const [defaultShellId, setDefaultShellId] = useState('')
    useEffect(() => {
        ListShells()
            .then((s) => setShells(s ?? []))
            .catch(() => setShells([]))
        DefaultShellID()
            .then(setDefaultShellId)
            .catch(() => setDefaultShellId(''))
    }, [])

    const shellOptions: SelectOption[] = useMemo(() => {
        const auto = shells.find((s) => s.id === defaultShellId)
        const options: SelectOption[] = [
            {
                value: '',
                label: st.shell.auto,
                // Nombrar cuál va a abrir convierte "Automático" en una
                // opción informada: sin esto no hay forma de saber qué se
                // está eligiendo.
                hint: auto ? st.shell.autoUses({shell: auto.label}) : st.shell.autoSystem,
            },
        ]
        for (const s of shells) {
            options.push({
                value: s.id,
                label: s.label,
                // Los no instalados se listan igual, deshabilitados: omitirlos
                // no permitiría distinguir "no existe en este sistema" de "no
                // lo tenés instalado todavía", y lo segundo es accionable.
                hint: s.available ? s.path : st.shell.notInstalled,
                disabled: !s.available,
            })
        }
        return options
    }, [shells, defaultShellId, st])

    const selectedShell = shells.find((s) => s.id === localShellId)

    return createPortal(
        <div
            role="dialog"
            aria-modal="true"
            aria-label={st.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                // Tamaño estable (alto fijo relativo al viewport) para que el
                // contenedor nunca salte ni se retraiga al cambiar de sección.
                className="flex h-[min(680px,86vh)] w-[58rem] max-w-[94vw] flex-col overflow-hidden rounded-2xl border border-outline-variant/80 bg-surface-container-low text-on-surface shadow-2xl"
            >
                {/* Header */}
                <div className="flex shrink-0 items-center gap-3 border-b border-outline-variant/60 bg-surface-container-lowest/50 px-5 py-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                        <Icon name="settings" size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2 className="text-sm font-semibold leading-tight">{st.title}</h2>
                        <p className="text-ui-11 text-on-surface-variant">{st.subtitle}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        title={st.close}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-variant hover:text-on-surface"
                    >
                        <Icon name="close" size={18} />
                    </button>
                </div>

                {/* Navegación por secciones + cuerpo de la sección abierta */}
                <div className="flex min-h-0 flex-1 overflow-hidden">
                    <nav
                        role="tablist"
                        aria-orientation="vertical"
                        aria-label={st.sectionsLabel}
                        className="flex w-52 shrink-0 flex-col gap-1 overflow-y-auto border-r border-outline-variant/60 bg-surface-container-lowest/35 p-2.5"
                    >
                        {SECTIONS.map((sec) => {
                            const isActive = sec.id === section
                            return (
                                <button
                                    key={sec.id}
                                    type="button"
                                    role="tab"
                                    data-section={sec.id}
                                    aria-selected={isActive}
                                    onClick={() => setSection(sec.id)}
                                    title={st.sectionTitle({label: st.sections[sec.id].label, hint: st.sections[sec.id].hint})}
                                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                                        isActive
                                            ? 'bg-primary-container text-on-primary-container'
                                            : 'text-on-surface-variant hover:bg-surface-variant/60 hover:text-on-surface'
                                    }`}
                                >
                                    <Icon name={sec.icon} size={17} className="shrink-0" />
                                    <span className="min-w-0 flex-1 truncate">{st.sections[sec.id].label}</span>
                                </button>
                            )
                        })}
                    </nav>

                    <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
                        {/* Cabecera fija de la sección activa */}
                        <div className="flex shrink-0 items-center gap-2 border-b border-outline-variant/50 px-6 py-2.5">
                            <Icon name={activeSectionMeta.icon} size={16} className="shrink-0 text-primary" />
                            <span className="text-xs font-semibold text-on-surface">{st.sections[section].label}</span>
                            <span className="min-w-0 flex-1 truncate text-ui-11 text-on-surface-variant/80">
                                — {st.sections[section].hint}
                            </span>
                        </div>

                        <div ref={panelScrollRef} role="tabpanel" className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-6 py-4">
                        {isSection('general') && (
                            <>
                                {/* Idioma. Primero de todo: cambia TODA la
                                    pantalla, incluida esta, y quien no entiende
                                    el idioma actual tiene que encontrarlo sin
                                    leer el resto. El nombre de cada idioma va
                                    en su propio idioma ("English", "Español")
                                    por el mismo motivo. */}
                                <div className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                        <Icon name="translate" size={18} />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-sm font-medium text-on-surface">{t.settings.language.title}</span>
                                        <span className="block truncate text-xs text-on-surface-variant">{t.settings.language.note}</span>
                                    </div>
                                    <Select
                                        value={lang}
                                        options={LANGUAGES.map((l) => ({value: l.id, label: l.label}))}
                                        onChange={(v) => changeLanguage(v as Lang)}
                                        ariaLabel={t.settings.language.title}
                                        title={t.settings.language.tooltip}
                                        className="w-52"
                                    />
                                </div>

                                {/* Tema del editor */}
                                                    <div className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                            <Icon name="palette" size={18} />
                                                        </span>
                                                        <div className="min-w-0 flex-1">
                                                            <span className="block text-sm font-medium text-on-surface">{st.appearance.editorTheme}</span>
                                                            <span className="block truncate text-xs text-on-surface-variant">{st.appearance.editorThemeHint}</span>
                                                        </div>
                                                        <Select
                                                            value={editorThemeId}
                                                            options={themeOptions}
                                                            onChange={onChangeEditorThemeId}
                                                            ariaLabel={st.appearance.editorTheme}
                                                            className="w-52"
                                                        />
                                                    </div>
                                {/* Tamaño de letra de la interfaz.

                                    Va ANTES del cuerpo del editor y no al lado:
                                    es el ajuste de mayor alcance de esta
                                    pantalla —vale para los menús, las listas,
                                    los diálogos y los íconos de todos los
                                    módulos— y quien viene a Configuración
                                    porque no llega a leer la app tiene que
                                    encontrarlo antes que una preferencia del
                                    editor SQL. */}
                                <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                            <Icon name="format_size" size={18} />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-on-surface">{st.appearance.uiScale}</span>
                                            <span className="block truncate text-xs text-on-surface-variant">
                                                {st.appearance.uiScaleHint}
                                            </span>
                                        </div>
                                        <Select
                                            value={String(uiFontScale)}
                                            options={uiFontScaleOptions}
                                            onChange={(v) => onChangeUIFontScale(Number(v))}
                                            ariaLabel={st.appearance.uiScale}
                                            title={st.appearance.uiScaleTitle}
                                            className="w-52"
                                        />
                                    </div>

                                    {/* El cambio se ve en el momento y en toda
                                        la ventana, así que no hace falta una
                                        muestra aparte como la de la tipografía:
                                        la muestra es el diálogo mismo. Lo que sí
                                        hace falta es decir qué NO cambia, que es
                                        de donde salen las sorpresas. */}
                                    <p className="text-xs text-on-surface-variant">
                                        {st.appearance.uiScaleNote}
                                    </p>
                                </div>

                                {/* Módulos visibles en el Activity Rail izquierdo */}
                                <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                            <Icon name="view_sidebar" size={18} />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-on-surface">{st.appearance.sidebarModules}</span>
                                            <span className="block truncate text-xs text-on-surface-variant">
                                                {st.appearance.sidebarModulesHint}
                                            </span>
                                        </div>
                                        {hiddenModules.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={resetSidebarModules}
                                                title={st.appearance.sidebarModulesResetTitle}
                                                className="shrink-0 rounded-md border border-outline-variant bg-surface-container px-2.5 py-1 text-xs font-medium text-on-surface transition-colors hover:bg-surface-variant"
                                            >
                                                {st.appearance.sidebarModulesReset}
                                            </button>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                        {ALL_SIDEBAR_MODULES.map((id) => {
                                            const meta: Record<string, {icon: string; label: string}> = {
                                                connections: {icon: 'storage', label: t.workspace.modules.connections},
                                                ssh: {icon: 'terminal', label: 'SSH'},
                                                git: {icon: 'account_tree', label: 'Git'},
                                                notes: {icon: 'description', label: t.workspace.modules.notes},
                                                http: {icon: 'http', label: 'HTTP'},
                                                utilities: {icon: 'handyman', label: t.workspace.modules.utilities},
                                            }
                                            const info = meta[id]
                                            const visible = isModuleVisible(id)
                                            const isLastVisible = visible && visibleModulesCount <= 1
                                            return (
                                                <div
                                                    key={id}
                                                    className="flex items-center justify-between gap-2 rounded-lg border border-outline-variant/70 bg-surface-container px-2.5 py-1.5"
                                                >
                                                    <span className="flex min-w-0 items-center gap-1.5 text-xs text-on-surface">
                                                        <Icon name={info.icon} size={15} className="shrink-0 text-primary" />
                                                        <span className="truncate">{info.label}</span>
                                                    </span>
                                                    <Toggle
                                                        checked={visible}
                                                        disabled={isLastVisible}
                                                        onChange={() => toggleSidebarModule(id)}
                                                        ariaLabel={info.label}
                                                        title={
                                                            isLastVisible
                                                                ? st.appearance.sidebarModuleLastTitle
                                                                : st.appearance.sidebarModuleToggleTitle({label: info.label, visible})
                                                        }
                                                    />
                                                </div>
                                            )
                                        })}
                                    </div>
                                    <p className="text-xs text-on-surface-variant">{st.appearance.sidebarModulesNote}</p>
                                    {sidebarModulesSaveError && (
                                        <p role="alert" className="text-xs text-error">
                                            {st.appearance.sidebarModulesSaveError({error: sidebarModulesSaveError})}
                                        </p>
                                    )}
                                </div>

                                {/* Apariencia del texto. Vale para el editor SQL
                                    y para el editor de archivos del módulo Git —
                                    los dos son editores de código y no hay razón
                                    para que se vean distinto. El editor de notas
                                    queda fuera a propósito: es prosa, con
                                    tipografía de documento, ancho de lectura
                                    acotado y sin gutter (ver
                                    codemirror/markdownTheme.ts); ponerle una
                                    monoespaciada y numeración de línea sería
                                    deshacer una decisión, no aplicar una
                                    preferencia. */}
                                <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                            <Icon name="text_fields" size={18} />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-on-surface">{st.appearance.typography}</span>
                                            <span className="block truncate text-xs text-on-surface-variant">
                                                {st.appearance.typographyHint}
                                            </span>
                                        </div>
                                        <Select
                                            value={editorAppearance.fontFamily}
                                            options={editorFontOptions}
                                            onChange={(v) => onChangeEditorAppearance({...editorAppearance, fontFamily: v as EditorAppearance['fontFamily']})}
                                            ariaLabel={st.appearance.fontLabel}
                                            title={st.appearance.fontTitle}
                                            className="w-52"
                                        />
                                        <Select
                                            value={String(editorAppearance.fontSize)}
                                            options={editorFontSizeOptions}
                                            onChange={(v) => onChangeEditorAppearance({...editorAppearance, fontSize: Number(v)})}
                                            ariaLabel={st.appearance.fontSizeLabel}
                                            title={st.appearance.fontSizeTitle}
                                            className="w-24"
                                        />
                                    </div>

                                    {/* Muestra en vivo, con la fuente y el cuerpo
                                        elegidos: los nombres de una lista no
                                        dicen cómo se ve una tipografía, y menos
                                        cuál de las del sistema existe realmente
                                        en esta máquina. */}
                                    <div
                                        className="overflow-x-auto rounded border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface"
                                        style={{fontFamily: editorFontStack(editorAppearance.fontFamily), fontSize: `${editorAppearance.fontSize}px`}}
                                    >
                                        <span className="whitespace-pre">{st.appearance.fontSample}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                            <Icon name="format_align_left" size={18} />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <span className="block text-sm font-medium text-on-surface">{st.appearance.textBehavior}</span>
                                            <span className="block truncate text-xs text-on-surface-variant">
                                                {st.appearance.textBehaviorHint}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-3 border-t border-outline-variant pt-3 pl-12">
                                        <span className="min-w-0 text-xs text-on-surface-variant">
                                            {st.appearance.lineWrap}
                                            <span className="block text-ui-11 opacity-70">{st.appearance.lineWrapHint}</span>
                                        </span>
                                        <Toggle
                                            checked={editorAppearance.lineWrap}
                                            onChange={(checked) => onChangeEditorAppearance({...editorAppearance, lineWrap: checked})}
                                            title={editorAppearance.lineWrap ? st.appearance.lineWrapOff : st.appearance.lineWrapOn}
                                            ariaLabel={st.appearance.lineWrap}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-3 border-t border-outline-variant pt-3 pl-12">
                                        <span className="min-w-0 text-xs text-on-surface-variant">
                                            {st.appearance.lineNumbers}
                                            <span className="block text-ui-11 opacity-70">{st.appearance.lineNumbersHint}</span>
                                        </span>
                                        <Toggle
                                            checked={editorAppearance.lineNumbers}
                                            onChange={(checked) => onChangeEditorAppearance({...editorAppearance, lineNumbers: checked})}
                                            title={editorAppearance.lineNumbers ? st.appearance.lineNumbersOff : st.appearance.lineNumbersOn}
                                            ariaLabel={st.appearance.lineNumbers}
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-3 border-t border-outline-variant pt-3 pl-12">
                                        <span className="min-w-0 text-xs text-on-surface-variant">
                                            {st.appearance.tabSize}
                                            <span className="block text-ui-11 opacity-70">{st.appearance.tabSizeHint}</span>
                                        </span>
                                        <Select
                                            value={String(editorAppearance.tabSize)}
                                            options={editorTabSizeOptions}
                                            onChange={(v) => onChangeEditorAppearance({...editorAppearance, tabSize: Number(v)})}
                                            ariaLabel={st.appearance.tabSizeLabel}
                                            title={st.appearance.tabSizeTitle}
                                            size="sm"
                                            className="w-32"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                        <Icon name="toolbar" size={18} />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <span className="block text-sm font-medium text-on-surface">{st.appearance.toolbar}</span>
                                        <span className="block truncate text-xs text-on-surface-variant">
                                            {st.appearance.toolbarHint}
                                        </span>
                                    </div>
                                    <Select
                                        value={editorAppearance.toolbar}
                                        options={editorToolbarOptions}
                                        onChange={(v) => onChangeEditorAppearance({...editorAppearance, toolbar: v as EditorAppearance['toolbar']})}
                                        ariaLabel={st.appearance.toolbarLabel}
                                        title={st.appearance.toolbarTitle}
                                        className="w-52"
                                    />
                                </div>

                                {/* Auto-guardar editores */}
                                                    <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <div className="flex items-center gap-3">
                                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                                <Icon name="save" size={18} />
                                                            </span>
                                                            <div className="min-w-0 flex-1">
                                                                <span className="block text-sm font-medium text-on-surface">{st.appearance.autoSave}</span>
                                                                <span className="block truncate text-xs text-on-surface-variant">
                                                                    {st.appearance.autoSaveHint}
                                                                </span>
                                                            </div>
                                                            <Toggle
                                                                checked={autoSaveEnabled}
                                                                onChange={onToggleAutoSave}
                                                                title={
                                                                    autoSaveEnabled
                                                                        ? st.appearance.autoSaveOff
                                                                        : st.appearance.autoSaveOn
                                                                }
                                                                ariaLabel={st.appearance.autoSave}
                                                            />
                                                        </div>

                                                        {autoSaveEnabled && (
                                                            <div className="flex items-center justify-between gap-3 border-t border-outline-variant pt-3 pl-12">
                                                                <span className="text-xs text-on-surface-variant">{st.every}</span>
                                                                <Select
                                                                    value={String(autoSaveIntervalSeconds)}
                                                                    options={autoSaveIntervalOptions}
                                                                    onChange={(v) => onChangeAutoSaveInterval(Number(v))}
                                                                    ariaLabel={st.appearance.autoSaveIntervalLabel}
                                                                    title={st.appearance.autoSaveIntervalTitle}
                                                                    className="w-32"
                                                                    size="sm"
                                                                />
                                                            </div>
                                                        )}
                                                    </div>
                            </>
                        )}

                        {isSection('vault') && (
                            <>
                                {/* Recordar clave — toggle */}
                                                    <div className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                            <Icon name="key" size={18} />
                                                        </span>
                                                        <div className="min-w-0 flex-1">
                                                            <span className="block text-sm font-medium text-on-surface">{st.vault.remember}</span>
                                                            <span
                                                                className="block truncate text-xs text-on-surface-variant"
                                                                title={st.vault.rememberTitle}
                                                            >
                                                                {st.vault.rememberHint}
                                                            </span>
                                                        </div>
                                                        <Toggle
                                                            checked={rememberMasterKey}
                                                            onChange={onToggleRememberMasterKey}
                                                            title={rememberMasterKey ? st.vault.rememberOff : st.vault.rememberOn}
                                                            ariaLabel={st.vault.remember}
                                                        />
                                                    </div>
                                <button
                                                        onClick={onBackupVault}
                                                        title={st.vault.backupTitle}
                                                        className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3 text-left transition-colors hover:border-secondary/60 hover:bg-surface-variant"
                                                    >
                                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                                                            <Icon name="backup" size={18} />
                                                        </span>
                                                        <span className="min-w-0 flex-1">
                                                            <span className="block text-sm font-medium text-on-surface">{st.vault.backup}</span>
                                                            <span className="block truncate text-xs text-on-surface-variant">
                                                                {st.vault.backupHint}
                                                            </span>
                                                        </span>
                                                        <Icon name="chevron_right" size={20} className="shrink-0 text-on-surface-variant" />
                                                    </button>

                                                    {backupResult && (
                                                        <p
                                                            className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${
                                                                backupResult.ok
                                                                    ? 'border-secondary/40 bg-secondary/10 text-secondary'
                                                                    : 'border-outline-variant bg-surface-container-highest text-on-surface-variant'
                                                            }`}
                                                        >
                                                            <Icon
                                                                name={backupResult.ok ? 'check_circle' : 'info'}
                                                                size={14}
                                                                filled={backupResult.ok}
                                                                className="mt-0.5 shrink-0"
                                                            />
                                                            {/* La ruta va ENTERA y se puede seleccionar: es
                                                                el dato por el que se hace un backup, y
                                                                truncada no sirve para ir a buscar el
                                                                archivo. */}
                                                            <span className="min-w-0 wrap-break-word select-text">{backupResult.text}</span>
                                                        </p>
                                                    )}

                                                    <button
                                                        onClick={onRestoreVault}
                                                        title={st.vault.restoreTitle}
                                                        className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3 text-left transition-colors hover:border-error/60 hover:bg-error-container/30"
                                                    >
                                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-error/15 text-error">
                                                            <Icon name="restore" size={18} />
                                                        </span>
                                                        <span className="min-w-0 flex-1">
                                                            <span className="block text-sm font-medium text-error">{st.restoreVault.title}</span>
                                                            <span className="block truncate text-xs text-on-surface-variant">
                                                                {st.vault.restoreHint}
                                                            </span>
                                                        </span>
                                                        <Icon name="chevron_right" size={20} className="shrink-0 text-error/70" />
                                                    </button>
                                {/* Backup automático */}
                                                    <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <div className="flex items-center gap-3">
                                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                                <Icon name="schedule" size={18} />
                                                            </span>
                                                            <div className="min-w-0 flex-1">
                                                                <span className="block text-sm font-medium text-on-surface">{st.vault.autoBackup}</span>
                                                                <span className="block truncate text-xs text-on-surface-variant">
                                                                    {st.vault.autoBackupHint}
                                                                </span>
                                                            </div>
                                                            <Toggle
                                                                checked={autoBackupEnabled}
                                                                onChange={onToggleAutoBackup}
                                                                title={
                                                                    autoBackupEnabled
                                                                        ? st.vault.autoBackupOff
                                                                        : st.vault.autoBackupOn
                                                                }
                                                                ariaLabel={st.vault.autoBackup}
                                                            />
                                                        </div>

                                                        {autoBackupEnabled && (
                                                            <div className="flex flex-col gap-2 border-t border-outline-variant pt-3 pl-12">
                                                                <div className="flex items-center justify-between gap-3">
                                                                    <span className="text-xs text-on-surface-variant">{st.every}</span>
                                                                    <Select
                                                                        value={String(autoBackupIntervalHours)}
                                                                        options={autoBackupHourOptions}
                                                                        onChange={(v) => onChangeAutoBackupInterval(Number(v))}
                                                                        ariaLabel={st.vault.autoBackupIntervalLabel}
                                                                        title={st.vault.autoBackupIntervalTitle}
                                                                        className="w-28"
                                                                        size="sm"
                                                                    />
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <button
                                                                        onClick={onPickAutoBackupFolder}
                                                                        title={st.vault.pickFolderTitle}
                                                                        className="flex items-center gap-1.5 rounded-md border border-outline-variant bg-surface px-2.5 py-1 text-xs font-medium text-on-surface-variant transition-colors hover:border-primary/60 hover:text-on-surface"
                                                                    >
                                                                        <Icon name="folder_open" size={14} />
                                                                        {st.vault.pickFolder}
                                                                    </button>
                                                                    <span
                                                                        className="min-w-0 flex-1 truncate text-xs text-on-surface-variant"
                                                                        title={autoBackupPath || st.vault.noFolderTitle}
                                                                    >
                                                                        {autoBackupPath || st.vault.noFolder}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                            </>
                        )}

                        {isSection('terminal') && (
                            <>
                                {/* Shell */}
                                                    <div className="flex flex-col gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <div className="flex items-center gap-3">
                                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                                <Icon name="terminal" size={18} />
                                                            </span>
                                                            <div className="min-w-0 flex-1">
                                                                <span className="block text-sm font-medium text-on-surface">{st.shell.title}</span>
                                                                <span className="block truncate text-xs text-on-surface-variant">
                                                                    {st.shell.hint}
                                                                </span>
                                                            </div>
                                                            <Select
                                                                value={localShellId}
                                                                options={shellOptions}
                                                                onChange={onChangeLocalShellId}
                                                                ariaLabel={st.shell.label}
                                                                title={st.shell.selectTitle}
                                                                className="w-52"
                                                            />
                                                        </div>

                                                        {/* La nota del shell elegido explica en una línea
                                                            para qué sirve — la diferencia entre cmd,
                                                            PowerShell y Git Bash no es obvia para quien
                                                            abre la app por primera vez. */}
                                                        <p className="border-t border-outline-variant pt-3 pl-12 text-xs text-on-surface-variant">
                                                            {selectedShell
                                                                ? selectedShell.note
                                                                : st.shell.autoNote}
                                                        </p>
                                                    </div>

                                                    {/* Tamaño de fuente */}
                                                    <div className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                            <Icon name="format_size" size={18} />
                                                        </span>
                                                        <div className="min-w-0 flex-1">
                                                            <span className="block text-sm font-medium text-on-surface">{st.terminal.fontSize}</span>
                                                            <span className="block truncate text-xs text-on-surface-variant">
                                                                {st.terminal.fontSizeHint}
                                                            </span>
                                                        </div>
                                                        <div className="flex shrink-0 items-center gap-1 rounded-md border border-outline-variant bg-surface px-1 py-0.5">
                                                            <button
                                                                onClick={() => onChangeTerminalFontSize(terminalFontSize - 1)}
                                                                disabled={terminalFontSize <= TERMINAL_FONT_MIN}
                                                                title={
                                                                    terminalFontSize <= TERMINAL_FONT_MIN
                                                                        ? st.terminal.atMin({px: TERMINAL_FONT_MIN})
                                                                        : st.terminal.shrink({px: terminalFontSize - 1})
                                                                }
                                                                className="rounded p-1 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface disabled:opacity-30 disabled:hover:bg-transparent"
                                                            >
                                                                <Icon name="text_decrease" size={16} />
                                                            </button>
                                                            <span className="w-10 text-center font-mono text-xs text-on-surface" title={st.terminal.current}>
                                                                {st.pxCompact(terminalFontSize)}
                                                            </span>
                                                            <button
                                                                onClick={() => onChangeTerminalFontSize(terminalFontSize + 1)}
                                                                disabled={terminalFontSize >= TERMINAL_FONT_MAX}
                                                                title={
                                                                    terminalFontSize >= TERMINAL_FONT_MAX
                                                                        ? st.terminal.atMax({px: TERMINAL_FONT_MAX})
                                                                        : st.terminal.grow({px: terminalFontSize + 1})
                                                                }
                                                                className="rounded p-1 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface disabled:opacity-30 disabled:hover:bg-transparent"
                                                            >
                                                                <Icon name="text_increase" size={16} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {/* Tema de terminal */}
                                                    <div className="flex items-center gap-3 rounded-xl border border-outline-variant/65 bg-surface-container/75 p-3">
                                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                                                            <Icon name="palette" size={18} />
                                                        </span>
                                                        <div className="min-w-0 flex-1">
                                                            <span className="block text-sm font-medium text-on-surface">{st.terminal.theme}</span>
                                                            <span className="block truncate text-xs text-on-surface-variant">
                                                                {st.terminal.themeHint}
                                                            </span>
                                                        </div>
                                                        <Select
                                                            value={terminalThemeId}
                                                            options={terminalThemeOptions}
                                                            onChange={(v) => onChangeTerminalThemeId(v as TerminalThemeId)}
                                                            ariaLabel={st.terminal.theme}
                                                            title={st.terminal.themeTitle}
                                                            className="w-52"
                                                        />
                                                    </div>
                            </>
                        )}

                        {isSection('ai') && (
                            <>
                                <AiAccessPanel />
                                <BrainSettingsPanel />
                                <ModelServersSettings />
                                <AgentSettings />
                            </>
                        )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex shrink-0 items-center justify-center gap-1.5 border-t border-outline-variant/60 bg-surface-container-lowest/40 px-5 py-2 text-ui-11 text-on-surface-variant">
                    {updateInfo?.available ? (
                        <button
                            onClick={onOpenRepo}
                            title={
                                updateInfo.assetName
                                    ? st.footer.updateDownload({latest: updateInfo.latest, current: version || '—', file: updateInfo.assetName})
                                    : st.footer.updatePage({latest: updateInfo.latest, current: version || '—'})
                            }
                            className="flex items-center gap-1.5 text-primary hover:underline"
                        >
                            <Icon name="new_releases" size={14} />
                            {st.footer.updateAvailable({current: version, latest: updateInfo.latest})}
                            <Icon name={updateInfo.downloadUrl ? 'download' : 'open_in_new'} size={12} />
                        </button>
                    ) : (
                        <>
                            <Icon name="info" size={14} />
                            mini-tools {version ? `v${version}` : '—'}
                        </>
                    )}
                    {onRecheckUpdate && !updateInfo?.available && (
                        <>
                            <span aria-hidden className="text-outline-variant">·</span>
                            <button
                                onClick={() => void recheck()}
                                disabled={updateCheck === 'checking'}
                                title={st.footer.checkUpdateTitle}
                                className="flex items-center gap-1.5 hover:text-on-surface hover:underline disabled:opacity-60"
                            >
                                <Icon name={updateCheck === 'checking' ? 'progress_activity' : 'sync'} size={14} className={updateCheck === 'checking' ? 'animate-spin' : ''} />
                                {updateCheck === 'checking'
                                    ? st.footer.checkingUpdate
                                    : updateCheck === 'upToDate'
                                      ? st.footer.upToDate
                                      : updateCheck === 'failed'
                                        ? st.footer.checkFailed
                                        : st.footer.checkUpdate}
                            </button>
                        </>
                    )}
                    {/* La documentación también acá: Configuración es donde
                        mira quien busca ayuda y no encontró el botón de la
                        barra lateral. */}
                    <span aria-hidden className="text-outline-variant">·</span>
                    <button
                        onClick={() => BrowserOpenURL(docsUrl(lang))}
                        title={t.shell.sidebar.helpTitle}
                        className="flex items-center gap-1.5 hover:text-on-surface hover:underline"
                    >
                        <Icon name="help" size={14} />
                        {st.footer.docs}
                        <Icon name="open_in_new" size={12} />
                    </button>
                    {/* Apoyar el proyecto: al final y con el mismo peso que la
                        documentación, nunca como un aviso que interrumpe. */}
                    <span aria-hidden className="text-outline-variant">·</span>
                    <button
                        onClick={() => BrowserOpenURL(BUY_ME_A_COFFEE_URL)}
                        title={st.footer.coffeeTitle}
                        className="flex items-center gap-1.5 hover:text-on-surface hover:underline"
                    >
                        <Icon name="local_cafe" size={14} />
                        {st.footer.coffee}
                        <Icon name="open_in_new" size={12} />
                    </button>
                    <span aria-hidden className="text-outline-variant">·</span>
                    <button
                        onClick={() => BrowserOpenURL(PATREON_URL)}
                        title={st.footer.patreonTitle}
                        className="flex items-center gap-1.5 hover:text-on-surface hover:underline"
                    >
                        <Icon name="favorite" size={14} />
                        {st.footer.patreon}
                        <Icon name="open_in_new" size={12} />
                    </button>
                </div>
            </div>
        </div>,
        document.body,
    )
}
