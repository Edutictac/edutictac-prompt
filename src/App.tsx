import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { templates } from './templates'
import { translations } from './locales'
import type { SavedPrompt } from './types'
import { login, logout, type CentrePrompt } from './api'
import { defaultCategories } from './prompts/defaultCategories'
import { usePromptLibrary, type PromptLibraryEvent } from './prompts/usePromptLibrary'
import { useAuth } from './app/useAuth'
import { usePreferences } from './app/usePreferences'
import { useAccountPreferencesSync } from './app/useAccountPreferencesSync'
import { useAccountChip } from './app/useAccountChip'
import { usePwaUpdate } from './app/usePwaUpdate'
import { AppHeader } from './components/AppHeader'
import { AppFooter } from './components/AppFooter'
import { HomeView } from './components/HomeView'
import { Library } from './components/Library'
import { SaveModal } from './components/SaveModal'
import { getTemplateName } from './prompts/form/labels'
import { usePromptDraft } from './prompts/form/usePromptDraft'
import { hasDraftContent } from './prompts/form/hasDraftContent'
import { continuationValues } from './prompts/form/continueActivity'
import { splitTemplateHash } from './shareHash'
import { isMoveTarget, showArrivalNotice, showMoveNotice } from './move/channel'
import { readRecentTools, rememberRecentTool } from './recentTools'
const SettingsView = lazy(() =>
  import('./components/SettingsView').then((module) => ({ default: module.SettingsView })),
)
const AgentsView = lazy(() => import('./agents/AgentsView'))
const CreateView = lazy(() => import('./prompts/form/CreateView').then((module) => ({ default: module.CreateView })))
const MoveNotice = lazy(() => import('./move/MoveNotice'))
const ArrivalNotice = lazy(() => import('./move/ArrivalNotice'))
const MoveReceiver = lazy(() => import('./move/MoveReceiver'))
const HelpView = lazy(() => import('./components/HelpView').then((module) => ({ default: module.HelpView })))
const eventNoticeKeys: Record<PromptLibraryEvent, string> = {
  saved: 'savedOk',
  updated: 'updatedOk',
  deleteFailed: 'deleteFailed',
  syncDownloaded: 'syncDownloaded',
  syncUploaded: 'syncUploaded',
  syncFailed: 'syncFailed',
  importOk: 'importOk',
  invalidFile: 'invalidFile',
}

const TEMPLATE_HASH = '#template/'
type View = 'home' | 'create' | 'library' | 'privacy' | 'help' | 'agents' | 'settings'
type NavigationState = {
  index: number
  view: View
  draft: { templateId: string; values: Record<string, string>; prompt: string; editingId: string | null }
}

function viewFromHash(hash: string): View {
  if (templateIdFromHash(hash)) return 'create'
  if (hash === '#agents' || hash === '#skills') return 'agents'
  if (hash === '#library') return 'library'
  if (hash === '#privacy') return 'privacy'
  if (hash === '#help') return 'help'
  if (hash === '#settings') return 'settings'
  return 'home'
}

function hashForView(view: View, templateId: string): string {
  if (view === 'home') return ''
  if (view === 'create') return `#template/${templateId}`
  return `#${view}`
}

// Enlace directo a una plantilla: «#template/<id>». Un id desconocido se ignora.
export function templateIdFromHash(hash: string): string | undefined {
  if (!hash.startsWith(TEMPLATE_HASH)) return undefined
  let id = splitTemplateHash(hash).rawId.slice(TEMPLATE_HASH.length)
  try {
    id = decodeURIComponent(id)
  } catch {
    return undefined
  }
  return templates.some((template) => template.id === id) ? id : undefined
}

// Valores compartidos en «#template/<id>?d=…» (enlace con el formulario relleno).
// El descompresor solo se descarga cuando el enlace trae datos.
export async function sharedValuesFromHash(hash: string): Promise<Record<string, string>> {
  const id = templateIdFromHash(hash)
  const { data } = splitTemplateHash(hash)
  if (!id || !data) return {}
  const { decodeShareData } = await import('./shareLink')
  return decodeShareData(id, data)
}

export default function App() {
  const { workspace, ...auth } = useAuth()
  const pwa = usePwaUpdate()
  return <Workspace key={workspace} {...auth} {...pwa} />
}

function Workspace({
  user,
  central,
  updateAvailable,
  applyUpdate,
}: Omit<ReturnType<typeof useAuth>, 'workspace'> & ReturnType<typeof usePwaUpdate>) {
  const { lang, setLang, themeMode, setThemeMode, darkMode } = usePreferences()
  useAccountPreferencesSync(user?.sub)
  const chipReady = useAccountChip()
  const t = translations[lang]
  const [view, setView] = useState<View>(() => viewFromHash(location.hash))
  const [initialHash] = useState(() => location.hash)
  const draft = usePromptDraft(lang, templateIdFromHash(initialHash))
  const { selected, values, setValues, prompt, setPrompt, editingId } = draft
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [recentTools, setRecentTools] = useState(readRecentTools)
  const [modal, setModal] = useState(false)
  const [receiving, setReceiving] = useState(isMoveTarget)
  const [notice, setNotice] = useState('')
  const library = usePromptLibrary({
    user,
    defaultCategories: defaultCategories(t),
    onEvent: (event) => setNotice(t[eventNoticeKeys[event]]),
  })
  const { saved, categories, syncBusy } = library
  const editing = saved.find((p) => p.id === editingId)
  const restoring = useRef(false)
  const returningToDraft = useRef(false)
  // Los borradores viven solo en esta sesión. El historial conserva una referencia.
  const [session] = useState(() => crypto.getRandomValues(new Uint32Array(2)).join('-'))
  const entries = useRef(new Map<number, NavigationState>())
  const navigationIndex = useRef(0)
  function remember(state: NavigationState) {
    entries.current.set(state.index, state)
    return { session, index: state.index }
  }
  const lastLocation = useRef(location.href)
  const snapshot: NavigationState = {
    index: navigationIndex.current,
    view,
    draft: { templateId: selected.id, values, prompt, editingId },
  }
  const latestSnapshot = useRef(snapshot)
  latestSnapshot.current = snapshot
  const latestLanguage = useRef(lang)
  latestLanguage.current = lang

  // Actualizar la entrada actual sin borrar otras entradas del navegador.
  useEffect(() => {
    if (restoring.current) {
      restoring.current = false
      return
    }
    const hash = hashForView(view, selected.id)
    const url = location.pathname + location.search + hash
    history.replaceState(remember(snapshot), '', url)
    lastLocation.current = location.href
  }, [view, selected.id, values, prompt, editingId])

  function navigate(next: View, templateId = selected.id) {
    const hash = hashForView(next, templateId)
    if (view === next && location.hash === hash) return
    history.replaceState(remember(latestSnapshot.current), '', location.href)
    history.pushState(null, '', location.pathname + location.search + hash)
    navigationIndex.current += 1
    lastLocation.current = location.href
    setView(next)
  }

  useEffect(() => {
    const id = templateIdFromHash(initialHash)
    if (id && splitTemplateHash(initialHash).data)
      void sharedValuesFromHash(initialHash).then((shared) => {
        if (Object.keys(shared).length) draft.choose(id, shared)
      })
  }, [])

  useEffect(() => {
    const onNavigation = (event: PopStateEvent | HashChangeEvent) => {
      if (returningToDraft.current) {
        if (event.type === 'popstate') {
          returningToDraft.current = false
          lastLocation.current = location.href
        }
        return
      }
      // popstate y hashchange pueden llegar para el mismo movimiento.
      if (event.type === 'hashchange' && lastLocation.current === location.href) return
      const entry = history.state
      const state = entry?.session === session ? entries.current.get(entry.index) : undefined
      const current = latestSnapshot.current
      const destinationView = state ? state.view : viewFromHash(location.hash)
      const destinationId = state ? state.draft.templateId : templateIdFromHash(location.hash)
      if (
        current.view === 'create' &&
        (destinationView !== 'create' || destinationId !== current.draft.templateId) &&
        hasDraftContent(current.draft.templateId, current.draft.values, current.draft.prompt, latestLanguage.current) &&
        !window.confirm(translations[latestLanguage.current].leaveDraftConfirm)
      ) {
        if (state && typeof state.index === 'number' && state.index !== current.index) {
          returningToDraft.current = true
          history.go(current.index - state.index)
        } else {
          history.pushState(remember(current), '', lastLocation.current)
        }
        return
      }
      lastLocation.current = location.href
      if (state) {
        navigationIndex.current = state.index ?? navigationIndex.current
        restoring.current = true
        draft.restore(state.draft)
        setView(state.view)
        return
      }
      const hash = location.hash
      const id = templateIdFromHash(hash)
      if (id) {
        if (splitTemplateHash(hash).data) {
          void sharedValuesFromHash(hash).then((shared) => {
            if (location.hash === hash) draft.choose(id, shared)
          })
        } else if (latestSnapshot.current.draft.templateId !== id) draft.choose(id)
      }
      setView(viewFromHash(hash))
    }
    window.addEventListener('popstate', onNavigation)
    window.addEventListener('hashchange', onNavigation)
    return () => {
      window.removeEventListener('popstate', onNavigation)
      window.removeEventListener('hashchange', onNavigation)
    }
  }, [])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])
  useEffect(() => {
    if (view !== 'create' || !hasDraftContent(selected.id, values, prompt, lang)) return
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [view, selected.id, values, prompt, lang])
  useEffect(() => {
    if (view === 'create' && selected.id !== 'free') setRecentTools(rememberRecentTool(selected.id))
  }, [view, selected.id])
  const categoryLabel = (id: string) => t[id] || id
  const templateName = (id: string) => getTemplateName(id, t)
  function choose(id: string) {
    navigate('create', id)
    draft.choose(id)
  }
  function continueWith(id: string) {
    const target = templates.find((template) => template.id === id)
    if (!target) return
    const preset = continuationValues(values, target)
    navigate('create', id)
    draft.choose(id, preset)
  }
  function openSavedPrompt(item: SavedPrompt) {
    if (!draft.open(item)) {
      setNotice(t.noPrompts)
      return
    }
    navigate('create', item.templateId)
  }
  async function generate() {
    setNotice('')
    await draft.generate()
  }
  async function copyPrompt(text: string) {
    if (!text) return false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        return true
      }
    } catch {
      /* Use the legacy fallback below. */
    }
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    area.style.pointerEvents = 'none'
    document.body.appendChild(area)
    area.focus()
    area.select()
    area.setSelectionRange(0, text.length)
    let copied = false
    try {
      copied = document.execCommand('copy')
    } catch {
      /* El comando antiguo no está disponible: se mantiene el valor inicial. */
    }
    document.body.removeChild(area)
    return copied
  }
  async function save(meta: {
    title: string
    categoryId?: string
    categoryName?: string
    tags: string[]
    notes: string
    favorite: boolean
  }) {
    const created = await library.create({
      title: meta.title || templateName(selected.id),
      prompt,
      templateId: selected.id,
      values,
      language: lang,
      categoryId: meta.categoryId,
      categoryName: meta.categoryName,
      tags: meta.tags,
      notes: meta.notes,
      favorite: meta.favorite,
    })
    draft.beginEditing(created.id)
    setModal(false)
    // «Guardar» pasa a ser «Actualizar»: sin esto el foco se pierde al cerrar el diálogo.
    window.setTimeout(() => document.getElementById('prompt-result-title')?.focus({ preventScroll: true }), 60)
  }
  // Sobrescribe el prompt de la biblioteca que se está editando en lugar de crear una copia.
  async function update() {
    if (!editing) return
    await library.update(editing, { prompt, templateId: selected.id, values, language: lang })
  }
  async function remove(id: string) {
    const item = saved.find((p) => p.id === id)
    if (!item) return
    const removed = await library.remove(item)
    if (removed && id === editingId) draft.stopEditing()
  }
  async function duplicate(item: SavedPrompt) {
    await library.duplicate(item, t.duplicateSuffix)
  }
  // Copia un prompt del banc del centre a la biblioteca personal, com un prompt nou.
  async function copyFromCentre(item: CentrePrompt) {
    const now = new Date().toISOString()
    await library.duplicate(
      {
        id: item.id,
        title: item.title,
        prompt: item.prompt,
        templateId: item.templateId,
        values: item.values,
        language: item.language,
        tags: item.tags,
        notes: item.notes,
        favorite: false,
        createdAt: now,
        updatedAt: now,
        version: 1,
      },
      '',
    )
  }
  function download(name: string, data: string, type = 'application/json') {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([data], { type }))
    a.download = name
    a.click()
    URL.revokeObjectURL(a.href)
  }
  function exportAll() {
    download('edutictac-prompts.json', JSON.stringify(library.exportData(), null, 2))
  }
  function importFile(file: File) {
    void library.importFile(file)
  }
  return (
    <div className="app" data-theme={darkMode ? 'dark' : 'light'}>
      <AppHeader
        t={t}
        lang={lang}
        onLanguageChange={setLang}
        darkMode={darkMode}
        onToggleTheme={() => setThemeMode(darkMode ? 'light' : 'dark')}
        onNavigate={(next) => navigate(next)}
        user={user}
        chipReady={chipReady}
        syncBusy={syncBusy}
        onSync={() => void library.syncLocal()}
        onLogin={login}
        onLogout={logout}
      />
      {notice && (
        <div className="notice" role="status">
          {notice}
          <button onClick={() => setNotice('')} aria-label={t.close}>
            ×
          </button>
        </div>
      )}
      {updateAvailable && (
        <div className="update-banner" role="alert">
          <span>{t.updateAvailable}</span>
          <button className="primary" onClick={applyUpdate}>
            {t.updateButton}
          </button>
        </div>
      )}
      {showMoveNotice && (
        <Suspense fallback={null}>
          <MoveNotice language={lang} />
        </Suspense>
      )}
      {!receiving && (view === 'home' || view === 'library') && showArrivalNotice() && (
        <Suspense fallback={null}>
          <ArrivalNotice language={lang} />
        </Suspense>
      )}
      {receiving && (
        <Suspense fallback={null}>
          <MoveReceiver language={lang} onClose={() => setReceiving(false)} />
        </Suspense>
      )}
      {view === 'home' && (
        <HomeView
          t={t}
          lang={lang}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          recentTools={recentTools}
          onChoose={choose}
          onCreate={() => choose('prompt-coach')}
          onAgents={() => navigate('agents')}
          onLibrary={() => navigate('library')}
          templateName={templateName}
          categoryLabel={categoryLabel}
        />
      )}
      {view === 'create' && (
        <Suspense fallback={<main className="page" aria-busy="true" />}>
          <CreateView
            t={t}
            language={lang}
            selected={selected}
            values={values}
            setValues={setValues}
            prompt={prompt}
            setPrompt={setPrompt}
            generate={generate}
            setModal={setModal}
            goHome={() => {
              if (hasDraftContent(selected.id, values, prompt, lang) && !window.confirm(t.leaveDraftConfirm)) return
              navigate('home')
              window.scrollTo(0, 0)
            }}
            copyPrompt={copyPrompt}
            clear={draft.clear}
            continueWith={continueWith}
            editingTitle={editing?.title}
            update={update}
          />
        </Suspense>
      )}
      {view === 'library' && (
        <Library
          key={user?.sub || 'local'}
          t={t}
          saved={saved}
          categories={categories}
          updateMetadata={library.updateMetadata}
          templateName={templateName}
          search={search}
          setSearch={setSearch}
          remove={remove}
          duplicate={duplicate}
          copyFromCentre={copyFromCentre}
          exportAll={exportAll}
          importFile={importFile}
          openSavedPrompt={openSavedPrompt}
          copyPrompt={copyPrompt}
          user={user}
          syncBusy={syncBusy}
          onSync={library.syncLocal}
          onLogin={login}
          central={central}
        />
      )}
      {view === 'agents' && (
        <Suspense
          fallback={
            <main className="page" aria-busy="true">
              {t.agents}…
            </main>
          }
        >
          <AgentsView
            language={lang}
            sub={user?.sub}
            prompts={saved}
            copy={copyPrompt}
            onSaveResult={async (title, text, language) => {
              await library.create({
                title,
                prompt: text,
                templateId: 'free',
                language,
                tags: ['skill-result'],
                notes: '',
                favorite: false,
              })
            }}
          />
        </Suspense>
      )}
      {view === 'settings' && (
        <Suspense fallback={<main className="page" aria-busy="true" />}>
          <SettingsView
            t={t}
            language={lang}
            setLanguage={setLang}
            themeMode={themeMode}
            setThemeMode={setThemeMode}
            exportAll={exportAll}
            importFile={importFile}
          />
        </Suspense>
      )}
      {view === 'help' && (
        <Suspense
          fallback={
            <main className="page" aria-busy="true">
              {t.help}…
            </main>
          }
        >
          <HelpView t={t} language={lang} onChoose={choose} />
        </Suspense>
      )}
      {view === 'privacy' && (
        <main className="page">
          <p className="eyebrow">{t.privacy}</p>
          <h1>{t.privacyTitle}</h1>
          <p>{t.privacyText}</p>
          <p>
            <a href="https://edutictac.es/privacitat.html" target="_blank" rel="noopener">
              {t.privacyPolicy}
            </a>
          </p>
          <h2>{t.privacyHeading}</h2>
          <p>{t.privacyBody}</p>
          <h2>{t.licenseHeading}</h2>
          <p>{t.licenseBody}</p>
          <p className="callout">{t.warning}</p>
        </main>
      )}
      {modal && <SaveModal t={t} categories={categories} onCancel={() => setModal(false)} onSave={save} />}
      <AppFooter t={t} />
    </div>
  )
}
