import { useCallback, useEffect, useState } from 'react'
import {
  getCentre,
  getCentrePrompts,
  joinCentre,
  leaveCentre,
  lookupCentre,
  requireAccount,
  shareWithCentre,
  unshareFromCentre,
  type Centre,
  type CentrePrompt,
} from '../api'
import type { SavedPrompt } from '../types'
import { AiButtons } from './AiButtons'
import { CopyPromptButton } from './CopyPromptButton'
import { useDialogFocus } from './useDialogFocus'

export const CENTRE_CODE_PATTERN = /^(03|12|46)\d{6}$/

export interface CentreState {
  sub: string
  available: boolean
  centre: Centre | null
  loaded: boolean
  reload: () => Promise<void>
  setCentre: (centre: Centre | null) => void
}

// Estat del centre de la persona; només es consulta amb un compte docent.
export function useCentre(sub: string): CentreState {
  const [available, setAvailable] = useState(false)
  const [centre, setCentre] = useState<Centre | null>(null)
  const [loaded, setLoaded] = useState(false)
  const reload = useCallback(async () => {
    if (!sub) return
    try {
      await requireAccount(sub)
      const data = await getCentre()
      setAvailable(data.available)
      setCentre(data.centre)
    } catch {
      setAvailable(false)
    } finally {
      setLoaded(true)
    }
  }, [sub])
  useEffect(() => {
    void reload()
  }, [reload])
  return { sub, available, centre, loaded, reload, setCentre }
}

// El QR de la formació pot portar ?centre=03009993 per a omplir el codi.
const codeFromUrl = () => {
  try {
    const code = new URLSearchParams(window.location.search).get('centre') || ''
    return CENTRE_CODE_PATTERN.test(code) ? code : ''
  } catch {
    return ''
  }
}

function JoinCentre({
  sub,
  t,
  onJoined,
}: {
  sub: string
  t: Record<string, string>
  onJoined: (centre: Centre) => void
}) {
  const [code, setCode] = useState(codeFromUrl)
  const [found, setFound] = useState<Centre | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const search = async () => {
    setError('')
    setFound(null)
    const clean = code.trim()
    if (!CENTRE_CODE_PATTERN.test(clean)) return setError(t.centreCodeInvalid)
    setBusy(true)
    try {
      setFound(await lookupCentre(clean))
    } catch (error) {
      setError(String(error).includes('404') ? t.centreNotAvailable : t.centreError)
    } finally {
      setBusy(false)
    }
  }
  const confirm = async () => {
    if (!found) return
    setBusy(true)
    try {
      await requireAccount(sub)
      onJoined((await joinCentre(found.code)).centre)
    } catch {
      setError(t.centreError)
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="centre-join">
      <h2>{t.centreChooseTitle}</h2>
      <p className="mode-hint">{t.centreChooseHint}</p>
      <form
        className="centre-join-form"
        onSubmit={(e) => {
          e.preventDefault()
          void search()
        }}
      >
        <label>
          {t.centreCode}
          <input
            inputMode="numeric"
            maxLength={8}
            placeholder="03000000"
            value={code}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, ''))
              setFound(null)
            }}
          />
        </label>
        <button type="submit" className="secondary" disabled={busy}>
          {t.centreSearch}
        </button>
      </form>
      {error && (
        <p className="warning" role="alert">
          {error}
        </p>
      )}
      {found && (
        <div className="centre-found" role="status">
          <p>
            <strong>{found.name}</strong>
            {found.locality && ` · ${found.locality}`}
          </p>
          <button type="button" className="primary" disabled={busy} onClick={() => void confirm()}>
            {t.centreConfirm}
          </button>
        </div>
      )}
    </section>
  )
}

export function CentreBank({
  t,
  state,
  copyPrompt,
  copyToLibrary,
}: {
  t: Record<string, string>
  state: CentreState
  copyPrompt: (text: string) => Promise<boolean>
  copyToLibrary: (item: CentrePrompt) => Promise<void>
}) {
  const [items, setItems] = useState<CentrePrompt[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState<{ id: string; text: string } | null>(null)
  const { centre, sub } = state
  const load = useCallback(async () => {
    if (!centre) return
    setError('')
    try {
      await requireAccount(sub)
      const data = await getCentrePrompts()
      if (data.centre.code !== centre.code) throw new Error('centre changed')
      setItems(data.prompts)
    } catch {
      setError(t.centreError)
    }
  }, [centre, sub, t.centreError])
  useEffect(() => {
    void load()
  }, [load])
  if (!state.loaded) return <p className="mode-hint">…</p>
  if (!state.available) return <div className="empty">{t.centreBankOff}</div>
  if (!centre) return <JoinCentre sub={sub} t={t} onJoined={state.setCentre} />
  const normalize = (value: string) => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLocaleLowerCase()
  const filtered = items.filter((item) =>
    normalize(`${item.title} ${item.prompt} ${item.tags.join(' ')} ${item.authorName}`).includes(
      normalize(search.trim()),
    ),
  )
  return (
    <section className="centre-bank">
      <div className="library-account">
        <span>
          {t.centreBankOf.replace('{name}', centre.name)}
          {centre.locality && ` · ${centre.locality}`}
        </span>
        <button
          type="button"
          className="secondary"
          onClick={() => {
            if (!window.confirm(t.centreLeaveConfirm)) return
            void requireAccount(sub)
              .then(() => leaveCentre())
              .then(() => state.setCentre(null))
              .catch(() => setError(t.centreError))
          }}
        >
          {t.centreLeave}
        </button>
      </div>
      <p className="mode-hint">{t.centreBankHint}</p>
      <input
        className="library-search"
        placeholder={t.centreSearchPlaceholder}
        aria-label={t.centreSearchPlaceholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {error && (
        <p className="warning" role="alert">
          {error}
        </p>
      )}
      {filtered.length === 0 ? (
        <div className="empty">{items.length ? t.libraryNoResults : t.centreBankEmpty}</div>
      ) : (
        <div className="saved-list">
          {filtered.map((item) => (
            <article className="saved-card" key={item.id}>
              <div className="saved-main">
                <div className="saved-meta">
                  <small>
                    {item.authorName || t.centreAnonymousAuthor} · {new Date(item.sharedAt).toLocaleDateString()}
                  </small>
                </div>
                <h3>{item.title}</h3>
                {item.notes && <p className="library-item-notes">{item.notes}</p>}
                <p>
                  {item.prompt.slice(0, 220)}
                  {item.prompt.length > 220 ? '…' : ''}
                </p>
                <div className="tag-row">
                  {item.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
                <div className="ai-launch saved-ai">
                  <p className="eyebrow">{t.openIn}</p>
                  <AiButtons
                    t={t}
                    prompt={item.prompt}
                    aiTool={item.values?.aiTool}
                    copyPrompt={copyPrompt}
                    onStatus={(text) => setStatus({ id: item.id, text })}
                  />
                  {status?.id === item.id && (
                    <span className="copy-status" role="status">
                      {status.text}
                    </span>
                  )}
                </div>
              </div>
              <div className="saved-actions">
                <button
                  onClick={() =>
                    void copyToLibrary(item)
                      .then(() => setStatus({ id: item.id, text: t.centreCopied }))
                      .catch(() => setStatus({ id: item.id, text: t.centreError }))
                  }
                >
                  {t.centreCopyToLibrary}
                </button>
                <CopyPromptButton
                  t={t}
                  prompt={item.prompt}
                  copyPrompt={copyPrompt}
                  onStatus={(text) => setStatus({ id: item.id, text })}
                />
                {item.mine && (
                  <button
                    className="danger"
                    onClick={() => {
                      if (!window.confirm(t.centreUnshareConfirm)) return
                      void requireAccount(sub)
                        .then(() => unshareFromCentre(item.id))
                        .then(() => setItems((current) => current.filter((x) => x.id !== item.id)))
                        .catch(() => setStatus({ id: item.id, text: t.centreError }))
                    }}
                  >
                    {t.centreUnshare}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export function ShareCentreDialog({
  t,
  prompt,
  centre,
  onClose,
}: {
  t: Record<string, string>
  prompt: SavedPrompt
  centre: Centre
  onClose: (shared: boolean) => void
}) {
  const [anonymous, setAnonymous] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const dialogRef = useDialogFocus<HTMLFormElement>(() => onClose(false))
  return (
    <div className="modal-backdrop">
      <form
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-centre-title"
        onSubmit={(e) => {
          e.preventDefault()
          setBusy(true)
          setError('')
          void requireAccount(prompt.ownerId || '')
            .then(() => shareWithCentre(prompt, anonymous))
            .then(() => onClose(true))
            .catch(() => setError(t.centreError))
            .finally(() => setBusy(false))
        }}
      >
        <div className="modal-head">
          <h2 id="share-centre-title">{t.centreShare}</h2>
          <button type="button" onClick={() => onClose(false)} aria-label={t.close}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <p>
          <strong>{prompt.title}</strong> → {centre.name}
        </p>
        <p className="warning">{t.centreShareWarning}</p>
        <p className="mode-hint">{t.centreShareCopyHint}</p>
        <label className="check">
          <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} />{' '}
          {t.centreShareAnonymous}
        </label>
        {error && (
          <p className="warning" role="alert">
            {error}
          </p>
        )}
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={() => onClose(false)}>
            {t.cancel}
          </button>
          <button type="submit" className="primary" disabled={busy}>
            {t.centreShareConfirm}
          </button>
        </div>
      </form>
    </div>
  )
}
