import {useState, type RefObject} from 'react'
import {git, vault} from '../../../wailsjs/go/models'
import Icon from '../Icon'
import {useT} from '../../i18n'
import {describeSearch, EMPTY_SEARCH, GIT_SEARCH_HELP, isEmptySearch, parseGitSearch, type GitSearch} from '../../lib/gitSearch'
import {useTreeMenu} from '../sidebar/TreeMenu'
import RepoRefsTree, {type RepoRefsUi} from './RepoRefsTree'
import {useRepoRefActions} from './useRepoRefActions'

// Columna de trabajo cuando se mira el HISTORIAL: búsqueda de commits, «Solo mi
// trabajo» y el MISMO árbol de referencias de la barra lateral (`RepoRefsTree`):
// ramas con carpetas por prefijo, remotos, tags y stashes, con anclas, ahead /
// behind y los menús completos. El campo de filtro de ramas y tags es de este
// panel (el árbol se monta sin el suyo). Un clic en una rama la revela en el
// grafo y un doble clic cambia a ella.

interface Props {
    searchText: string
    onSearchText: (v: string) => void
    search: GitSearch
    onSearch: (s: GitSearch) => void
    inputRef: RefObject<HTMLInputElement | null>
    focusMode: boolean
    onFocusMode: (v: boolean) => void
    commitCount: number
    loading: boolean
    repo: vault.GitRepo
    branches: git.Branch[]
    remotes: git.Remote[]
    tags: git.Tag[]
    stashes: git.Stash[]
    pinned: string[]
    // Secciones y carpetas abiertas del árbol de referencias. Viven en la
    // pestaña (este panel se desmonta al cambiar de vista) para que lo que el
    // usuario plegó siga plegado al volver al historial.
    openSections: Set<string>
    onToggleSection: (key: string) => void
    selectedBranch: string | null
    onTogglePin: (name: string) => void
    // Git cambió (una acción del árbol): recarga la pestaña y avisa a la barra.
    onChanged: () => void
    onError: (msg: string | null) => void
    onOpenSettings: (tab: 'identity' | 'remotes') => void
}

export default function HistoryPanel({
    searchText,
    onSearchText,
    search,
    onSearch,
    inputRef,
    focusMode,
    onFocusMode,
    commitCount,
    loading,
    repo,
    branches,
    remotes,
    tags,
    stashes,
    pinned,
    openSections,
    onToggleSection,
    selectedBranch,
    onTogglePin,
    onChanged,
    onError,
    onOpenSettings,
}: Props) {
    const t = useT()
    const g = t.git.tab
    const w = t.git.workbench.history
    const [showHelp, setShowHelp] = useState(false)
    const [refFilter, setRefFilter] = useState('')

    const [selectedRef, setSelectedRef] = useState<string | null>(null)
    // La rama marcada sigue a la de la pestaña (que se pone en null al revelar
    // un tag); un tag marcado lo guarda este panel.
    const selected = selectedBranch ? `b:${selectedBranch}` : selectedRef?.startsWith('t:') ? selectedRef : null

    const menu = useTreeMenu()
    const actions = useRepoRefActions({
        menu,
        onChanged,
        setError: onError,
        // La pestaña ya está abierta: los pedidos de revelar los atiende ella misma.
        onOpenRepo: () => {},
        openSettings: (_r, tab) => onOpenSettings(tab),
        togglePin: (_r, name) => onTogglePin(name),
        isPinned: (_r, name) => pinned.includes(name),
    })

    const ui: RepoRefsUi = {
        isOpen: (key) => openSections.has(key),
        toggle: onToggleSection,
        filter: refFilter,
        setFilter: setRefFilter,
        filterOpen: false,
        closeFilter: () => setRefFilter(''),
        selected,
        select: setSelectedRef,
    }

    const clear = () => {
        onSearchText('')
        onSearch(EMPTY_SEARCH)
    }

    // Un prefijo se agrega al final del texto y deja el cursor ahí: es la
    // forma de descubrir la sintaxis sin leer la ayuda.
    const addPrefix = (prefix: string) => {
        const text = searchText && !searchText.endsWith(' ') ? `${searchText} ${prefix}` : `${searchText}${prefix}`
        onSearchText(text)
        requestAnimationFrame(() => {
            const el = inputRef.current
            if (!el) return
            el.focus()
            el.setSelectionRange(text.length, text.length)
        })
    }

    const prefixes = [w.prefixAuthor, w.prefixMessage, w.prefixFile, w.prefixSince, w.prefixUntil]

    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="min-h-0 flex-1 overflow-y-auto">
            {/* --- búsqueda ----------------------------------------------------
                Distinta de cualquier filtro de ramas: ésta va a git y acota el
                HISTORIAL. Confundirlas es concluir que un commit no existe
                cuando solo no está en esta página. */}
            <div className="shrink-0 space-y-1.5 p-2">
                <div className="flex items-center gap-1 rounded bg-surface-container px-1.5 py-1 focus-within:ring-1 focus-within:ring-primary">
                    <Icon name="manage_search" size={15} className="shrink-0 text-on-surface-variant/70" />
                    <input
                        ref={inputRef}
                        value={searchText}
                        onChange={(e) => onSearchText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') onSearch(parseGitSearch(searchText))
                            if (e.key === 'Escape') clear()
                        }}
                        onBlur={() => onSearch(parseGitSearch(searchText))}
                        placeholder={g.search.placeholder}
                        title={g.search.inputTitle({help: GIT_SEARCH_HELP()})}
                        className="min-w-0 flex-1 bg-transparent text-ui-12 text-on-surface outline-none placeholder:text-on-surface-variant/50"
                    />
                    {searchText && (
                        <button onClick={clear} title={g.search.clearTitle} aria-label={g.search.clearTitle} className="shrink-0 rounded text-on-surface-variant/70 hover:text-on-surface">
                            <Icon name="close" size={14} />
                        </button>
                    )}
                    <button
                        onClick={() => setShowHelp((v) => !v)}
                        title={g.search.helpTitle}
                        aria-label={g.search.helpTitle}
                        aria-pressed={showHelp}
                        className={`shrink-0 rounded ${showHelp ? 'text-primary' : 'text-on-surface-variant/70 hover:text-on-surface'}`}
                    >
                        <Icon name="help" size={14} />
                    </button>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                    {prefixes.map((p) => (
                        <button
                            key={p}
                            onClick={() => addPrefix(p)}
                            title={w.prefixTitle({prefix: p})}
                            className="rounded-full border border-outline-variant px-2 py-px font-mono text-ui-10 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface"
                        >
                            {p}
                        </button>
                    ))}
                </div>

                {showHelp && (
                    <pre className="whitespace-pre-wrap rounded bg-surface-container px-2 py-1.5 text-ui-10 leading-relaxed text-on-surface-variant">{GIT_SEARCH_HELP()}</pre>
                )}

                {/* El filtro activo, dicho en voz alta: una búsqueda que acota
                    el historial en silencio es como alguien concluye que un
                    commit desapareció. */}
                {!isEmptySearch(search) && (
                    <p className="flex items-start gap-1 rounded bg-tertiary-container/40 px-2 py-1 text-ui-10 text-on-tertiary-container">
                        <Icon name="filter_alt" size={12} className="mt-px shrink-0" />
                        <span className="min-w-0 flex-1">{g.search.filteredBy({filter: describeSearch(search)})}</span>
                        <button onClick={clear} title={g.search.clearTitle} aria-label={g.search.clearTitle} className="shrink-0 rounded hover:opacity-70">
                            <Icon name="close" size={12} />
                        </button>
                    </p>
                )}

                {/* «Solo mi trabajo»: la rama actual, los troncos y las ancladas.
                    En un repo con cientos de remotas es la diferencia entre un
                    grafo legible y una pared de carriles. */}
                <button
                    role="switch"
                    aria-checked={focusMode}
                    onClick={() => onFocusMode(!focusMode)}
                    title={g.search.focusTitle}
                    className={`flex w-full items-center gap-2 rounded border px-2 py-1.5 text-left transition-colors ${
                        focusMode ? 'border-transparent bg-primary-container text-on-primary-container' : 'border-outline-variant text-on-surface hover:bg-surface-variant'
                    }`}
                >
                    <Icon name="center_focus_strong" size={16} className="shrink-0" />
                    <span className="min-w-0 flex-1">
                        <span className="block text-ui-12 font-medium">{g.search.focus}</span>
                        <span className="block text-ui-10 opacity-70">{w.focusHint}</span>
                    </span>
                    <span
                        aria-hidden
                        className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${focusMode ? 'bg-primary' : 'bg-outline-variant'}`}
                    >
                        <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-surface transition-all ${focusMode ? 'left-3.5' : 'left-0.5'}`} />
                    </span>
                </button>
            </div>

            {/* --- referencias: el mismo árbol de la barra lateral ------------ */}
            <div className="border-t border-outline-variant py-1">
                {/* Buscador instantáneo de ramas locales, remotas y tags */}
                <div className="px-2 pb-1.5 pt-1">
                    <div className="flex items-center gap-1.5 rounded-lg bg-surface-container px-2 py-1 focus-within:ring-1 focus-within:ring-primary">
                        <Icon name="search" size={13} className="shrink-0 text-on-surface-variant/70" />
                        <input
                            type="text"
                            value={refFilter}
                            onChange={(e) => setRefFilter(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') setRefFilter('')
                            }}
                            placeholder={t.sidebar.gitRefs.filterPlaceholder}
                            title={t.sidebar.gitRefs.filterTitle}
                            className="min-w-0 flex-1 bg-transparent text-ui-11 text-on-surface outline-none placeholder:text-on-surface-variant/60"
                        />
                        {refFilter && (
                            <button
                                type="button"
                                onClick={() => setRefFilter('')}
                                title={t.shell.sidebar.clearSearch}
                                className="shrink-0 text-on-surface-variant hover:text-on-surface"
                            >
                                <Icon name="close" size={12} />
                            </button>
                        )}
                    </div>
                </div>

                <RepoRefsTree
                    ctx={{repo, detail: {branches, remotes, tags, stashes}}}
                    depth={0}
                    pinned={pinned}
                    ui={ui}
                    actions={actions}
                    onTogglePin={onTogglePin}
                    onManageRemotes={() => onOpenSettings('remotes')}
                    hideFilterRow
                />
            </div>
            </div>

            {menu.element}
            {actions.dialogs}

            <div className="shrink-0 border-t border-outline-variant/60 bg-surface-container-low/60 px-3 py-1.5 text-ui-10 text-on-surface-variant/75">
                {loading ? w.loading : w.loaded({n: commitCount})}
            </div>
        </div>
    )
}
