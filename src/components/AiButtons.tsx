import { useEffect, useState } from 'react'
import { CopilotNotice, copilotNoticeEnabled } from './CopilotNotice'
import { aiTargetUrl, orderedAiTargets, preferredAiTarget, rememberAiTarget, visibleAiButtons } from '../followUps'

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
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const withCopilotNotice = (includesCopilot: boolean, action: () => void) => {
    if (includesCopilot && copilotNoticeEnabled()) setPendingAction(() => action)
    else action()
  }
  const preferred = preferredAiTarget(aiTool || '')
  const [visible, setVisible] = useState(visibleAiButtons)
  useEffect(() => {
    const refresh = () => setVisible(visibleAiButtons())
    window.addEventListener('prompt:visible-ai-buttons', refresh)
    return () => window.removeEventListener('prompt:visible-ai-buttons', refresh)
  }, [])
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
  const primaryTargets = targets.filter((target) => visible.includes(target.id))
  const chosen = targets.filter((target) => selected.includes(target.id))
  const receivesText = (target: (typeof targets)[number]) =>
    target.acceptsQuery && aiTargetUrl(target, prompt) !== target.url.replace(/[?&](?:q|text)=$/, '')
  const groups = [
    {
      label: t.comparePrefilledGroup,
      hint: t.comparePrefilledHint,
      targets: targets.filter(receivesText),
      className: 'prefilled',
    },
    {
      label: t.comparePasteGroup,
      hint: t.comparePasteHint,
      targets: targets.filter((target) => !receivesText(target)),
      className: 'paste',
    },
  ]
  return (
    <div>
      {pendingAction && (
        <CopilotNotice
          t={t}
          onCancel={() => setPendingAction(null)}
          onContinue={() => {
            const action = pendingAction
            setPendingAction(null)
            action()
          }}
        />
      )}
      <div className="ai-buttons">
        {primaryTargets.map((target) => (
          <button
            type="button"
            key={target.id}
            className={preferred === target.id ? 'preferred' : ''}
            onClick={() =>
              withCopilotNotice(target.id === 'Copilot' || target.id === 'Copilot personal', async () => {
                rememberAiTarget(target.id)
                const copying = copyPrompt(prompt)
                const url = aiTargetUrl(target, prompt)
                window.open(url, '_blank', 'noopener')
                const copied = await copying
                onStatus(
                  (target.acceptsQuery && url !== target.url.replace(/[?&](?:q|text)=$/, '')
                    ? t.openedWithPrompt
                    : copied
                      ? t.openedPaste
                      : t.copyFailed
                  ).replace('{name}', target.name),
                )
              })
            }
          >
            {target.name} ↗
          </button>
        ))}
      </div>
      <details className="ai-compare">
        <summary>{t.compareAi}</summary>
        <p>{t.compareHint}</p>
        {groups.map(
          (group) =>
            group.targets.length > 0 && (
              <fieldset className={`ai-compare-group ${group.className}`} key={group.className}>
                <legend>{group.label}</legend>
                <p>{group.hint}</p>
                <div className="ai-compare-options">
                  {group.targets.map((target) => (
                    <label key={target.id}>
                      <input
                        type="checkbox"
                        checked={selected.includes(target.id)}
                        onChange={() => toggle(target.id)}
                      />
                      {target.name}
                    </label>
                  ))}
                </div>
              </fieldset>
            ),
        )}
        <button
          type="button"
          className="ai-compare-submit"
          disabled={!chosen.length}
          onClick={() =>
            withCopilotNotice(
              chosen.some((target) => target.id === 'Copilot' || target.id === 'Copilot personal'),
              () => {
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
              },
            )
          }
        >
          {t.compareOpen}
        </button>
        <p>{t.compareReview}</p>
      </details>
    </div>
  )
}
