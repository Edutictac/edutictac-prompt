import { useState } from 'react'
import { useDialogFocus } from './useDialogFocus'

const noticeKey = 'edutictac-hide-copy-paste-notice'
export function copyNoticeEnabled() {
  try {
    return localStorage.getItem(noticeKey) !== '1'
  } catch {
    return true
  }
}
export function setCopyNoticeEnabled(enabled: boolean) {
  try {
    if (enabled) localStorage.removeItem(noticeKey)
    else localStorage.setItem(noticeKey, '1')
  } catch {
    /* optional */
  }
}
function CopyNotice({ t, onClose }: { t: Record<string, string>; onClose: () => void }) {
  const [hide, setHide] = useState(false)
  const ref = useDialogFocus<HTMLDivElement>(onClose)
  return (
    <div className="modal-backdrop">
      <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-label={t.copyNoticeTitle}>
        <h2>{t.copyNoticeTitle}</h2>
        <p>{t.copyNoticeText}</p>
        <label>
          <input type="checkbox" checked={hide} onChange={(event) => setHide(event.target.checked)} />{' '}
          {t.copyNoticeHide}
        </label>
        <div className="modal-actions">
          <button
            type="button"
            data-autofocus
            onClick={() => {
              if (hide) setCopyNoticeEnabled(false)
              onClose()
            }}
          >
            {t.copyNoticeClose}
          </button>
        </div>
      </div>
    </div>
  )
}
export function CopyPromptButton({
  t,
  prompt,
  copyPrompt,
  onStatus,
  className,
}: {
  t: Record<string, string>
  prompt: string
  copyPrompt: (text: string) => Promise<boolean>
  onStatus: (text: string) => void
  className?: string
}) {
  const [showNotice, setShowNotice] = useState(false)
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={async () => {
          let copied = false
          try {
            copied = await copyPrompt(prompt)
          } catch {
            /* show failure below */
          }
          onStatus(copied ? t.copied : t.copyFailed)
          if (copied && copyNoticeEnabled()) setShowNotice(true)
        }}
      >
        {t.copy}
      </button>
      {showNotice && <CopyNotice t={t} onClose={() => setShowNotice(false)} />}
    </>
  )
}
