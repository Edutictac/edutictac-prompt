import { useState } from 'react'
import { useDialogFocus } from './useDialogFocus'

const noticeKey = 'edutictac-hide-copilot-paste-notice'

export function copilotNoticeEnabled() {
  try {
    return localStorage.getItem(noticeKey) !== '1'
  } catch {
    return true
  }
}
export function setCopilotNoticeEnabled(enabled: boolean) {
  try {
    if (enabled) localStorage.removeItem(noticeKey)
    else localStorage.setItem(noticeKey, '1')
  } catch {
    /* optional */
  }
  window.dispatchEvent(new Event('prompt:copilot-notice'))
}

export function CopilotNotice({
  t,
  onContinue,
  onCancel,
}: {
  t: Record<string, string>
  onContinue: () => void
  onCancel: () => void
}) {
  const [hide, setHide] = useState(false)
  const ref = useDialogFocus<HTMLDivElement>(onCancel)
  return (
    <div className="modal-backdrop">
      <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-label={t.copilotNoticeTitle}>
        <h2>{t.copilotNoticeTitle}</h2>
        <p>{t.copilotNoticeText}</p>
        <label>
          <input type="checkbox" checked={hide} onChange={(event) => setHide(event.target.checked)} />{' '}
          {t.copilotNoticeHide}
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onCancel}>
            {t.copilotNoticeCancel}
          </button>
          <button
            type="button"
            data-autofocus
            onClick={() => {
              if (hide) setCopilotNoticeEnabled(false)
              onContinue()
            }}
          >
            {t.copilotNoticeContinue}
          </button>
        </div>
      </div>
    </div>
  )
}
