import { useEffect, useState } from 'react'
import { useDialogFocus } from '../components/useDialogFocus'
import type { Language } from '../types'
import { cancelMove, confirmMove, dismissArrivalNotice, receiveLibrary } from './channel'
import { fill, moveTexts } from './texts'
import { importMoveData, type MoveData, type MoveSummary } from './transfer'

// Diálogo en la dirección nueva: enseña qué va a llegar y espera confirmación.
export default function MoveReceiver({ language, onClose }: { language: Language; onClose: () => void }) {
  const t = moveTexts[language]
  const [data, setData] = useState<MoveData>()
  const [summary, setSummary] = useState<MoveSummary>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  useEffect(() => receiveLibrary((received) => setData((current) => current || received)), [])
  // Se recarga para que la biblioteca y las preferencias lean lo que ha llegado.
  const openLibrary = () => {
    location.hash = '#library'
    location.reload()
  }
  const close = () => {
    if (busy) return
    if (summary) return openLibrary()
    cancelMove()
    onClose()
  }
  const accept = async () => {
    setBusy(true)
    setError(false)
    try {
      const result = await importMoveData(data!)
      setSummary(result)
      confirmMove(result)
      dismissArrivalNotice()
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }
  const ref = useDialogFocus<HTMLDivElement>(close)
  const counts = data && { prompts: data.prompts.length, skills: data.skills.length, agents: data.agents.length }
  return (
    <div className="modal-backdrop">
      <div ref={ref} className="modal" role="dialog" aria-modal="true" aria-labelledby="move-dialog-title">
        <div className="modal-head">
          <h2 id="move-dialog-title">{t.receiveTitle}</h2>
        </div>
        <p role="status">
          {summary ? fill(t.result, summary) : counts ? fill(t.receiveText, counts) : t.receiveLoading}
        </p>
        {Boolean(summary?.skipped) && <p className="warning">{fill(t.skipped, summary!)}</p>}
        {error && (
          <p className="warning" role="alert">
            {t.error}
          </p>
        )}
        <div className="modal-actions">
          {summary ? (
            <button className="primary" onClick={openLibrary}>
              {t.open}
            </button>
          ) : (
            <>
              <button className="secondary" onClick={close} disabled={busy} data-autofocus>
                {t.cancel}
              </button>
              <button className="primary" onClick={() => void accept()} disabled={!data || busy}>
                {t.accept}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
