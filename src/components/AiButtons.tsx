import { useState } from 'react'
import { aiTargetUrl, orderedAiTargets, preferredAiTarget, rememberAiTarget } from '../followUps'

export function AiButtons({
  t,
  prompt,
  aiTool,
  copyPrompt,
  onStatus,
}: {
  t: Record<string, string>
  prompt: string
  aiTool?: string
  copyPrompt: (text: string) => Promise<boolean>
  onStatus: (text: string) => void
}) {
  const preferred = preferredAiTarget(aiTool || '')
  const [selected, setSelected] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('edutictac-compare-ai') || '[]')
      return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : []
    } catch {
      return []
    }
  })
  const toggle = (id: string) => {
    const next = selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]
    setSelected(next)
    try {
      localStorage.setItem('edutictac-compare-ai', JSON.stringify(next))
    } catch {
      /* optional */
    }
  }
  const targets = orderedAiTargets(preferred)
  const chosen = targets.filter((target) => selected.includes(target.id))
  return (
    <div>
      <div className="ai-buttons">
        {targets.map((target) => (
          <button
            type="button"
            key={target.id}
            className={preferred === target.id ? 'preferred' : ''}
            onClick={async () => {
              rememberAiTarget(target.id)
              const copying = copyPrompt(prompt)
              const url = aiTargetUrl(target, prompt)
              window.open(url, '_blank', 'noopener')
              const copied = await copying
              onStatus(
                (url.includes('q=') ? t.openedWithPrompt : copied ? t.openedPaste : t.copyFailed).replace(
                  '{name}',
                  target.name,
                ),
              )
            }}
          >
            {target.name} ↗
          </button>
        ))}
      </div>
      <details className="ai-compare">
        <summary>{t.compareAi}</summary>
        <p>{t.compareHint}</p>
        <fieldset>
          <legend>{t.compareChoose}</legend>
          {targets.map((target) => (
            <label key={target.id}>
              <input type="checkbox" checked={selected.includes(target.id)} onChange={() => toggle(target.id)} />
              {target.name}{' '}
              <small>
                (
                {target.acceptsQuery && aiTargetUrl(target, prompt).includes('?q=')
                  ? t.comparePrefilled
                  : t.comparePaste}
                )
              </small>
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          disabled={!chosen.length}
          onClick={() => {
            const copying = copyPrompt(prompt)
            const blocked: string[] = []
            for (const target of chosen) {
              const popup = window.open('', '_blank')
              if (!popup) {
                blocked.push(target.name)
                continue
              }
              popup.opener = null
              popup.location.href = aiTargetUrl(target, prompt)
            }
            void copying
              .then((copied) =>
                onStatus(
                  [
                    copied ? t.compareCopied : t.copyFailed,
                    blocked.length ? t.compareBlocked.replace('{names}', blocked.join(', ')) : t.compareOpened,
                  ].join(' '),
                ),
              )
              .catch(() => onStatus(t.copyFailed))
          }}
        >
          {t.compareOpen}
        </button>
        <p>{t.compareReview}</p>
      </details>
    </div>
  )
}
