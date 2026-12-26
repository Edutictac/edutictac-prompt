import { CopyPromptButton } from '../../components/CopyPromptButton'
import { useCallback, useEffect, useState } from 'react'
import { exampleValues } from '../../examples'
import { sharedValues, shareUrl } from '../../shareLink'
import { QrDialog } from '../../components/QrDialog'
import { loadGenerator } from './usePromptDraft'
import { continuationTargets } from './continueActivity'
import { essentialsReady, guidedSteps } from '../../guided'
import { followUps } from '../../followUps'
import { EDUCEREA_URL, eduCreaMeta, eduCreaNewProjectUrl, eduCreaPromptUrl } from '../../integrations'
import { AiButtons } from '../../components/AiButtons'
import type { Language, PromptTemplate } from '../../types'
import { CurriculumElementsSelector } from './CurriculumSelector'
import { FieldControl } from './FieldControl'
import { PromptEditor } from './PromptEditor'
import { stepHelp, stepTitle } from './GuidedSummary'
import { getTemplateName } from './labels'
import { templateTip } from '../../templateTips'
import { preferredInitialValues, reconcileCurriculum } from './defaultFormat'
import { hasDraftContent } from './hasDraftContent'

type FormMode = 'advanced' | 'guided'

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView?.({
    behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  })

// Cada vez que se abre una herramienta se empieza en «Paso a paso»; «Avanzado» se elige
// a mano y no se recuerda entre visitas (el modo «Sencillo» desapareció en la 0.28.0).
const defaultFormMode: FormMode = 'guided'

export function CreateView({
  t,
  language,
  selected,
  values,
  setValues,
  prompt,
  setPrompt,
  generate,
  setModal,
  goHome,
  copyPrompt,
  clear,
  continueWith,
  editingTitle,
  update,
}: {
  t: Record<string, string>
  language: Language
  selected: PromptTemplate
  values: Record<string, string>
  setValues: (v: Record<string, string>) => void
  prompt: string
  setPrompt: (v: string) => void
  generate: () => void | Promise<void>
  setModal: (v: boolean) => void
  goHome: () => void
  copyPrompt: (text: string) => Promise<boolean>
  clear: () => void
  continueWith: (id: string) => void
  editingTitle?: string
  update: () => void
}) {
  const [copyState, setCopyState] = useState('')
  const [isFullscreen, setIsFullscreen] = useState(false)
  useEffect(() => {
    if (!isFullscreen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('.modal-backdrop')) setIsFullscreen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isFullscreen])
  const [mode, setMode] = useState<FormMode>(defaultFormMode)
  const [stepIndex, setStepIndex] = useState(0)
  const [showPreview, setShowPreview] = useState(Boolean(prompt))
  const steps = guidedSteps(selected)
  const changeMode = (next: FormMode) => setMode(next)
  useEffect(() => {
    setStepIndex(0)
    setMode(defaultFormMode)
  }, [selected.id])
  const loadExample = () => {
    const filled = hasDraftContent(selected.id, values, prompt, language)
    if (filled && !window.confirm(t.loadExampleConfirm)) return
    const example = exampleValues(selected.id, language)
    setValues(reconcileCurriculum({ ...preferredInitialValues(selected.id, language), ...example }))
    setPrompt('')
    setShowPreview(false)
  }
  const [shareState, setShareState] = useState('')
  useEffect(() => setShareState(''), [selected.id])
  // Precarga del generador mientras se rellena el formulario.
  useEffect(() => void loadGenerator(), [])
  const [qrUrl, setQrUrl] = useState('')
  const closeQr = useCallback(() => setQrUrl(''), [])
  // El QR usa el mismo enlace que «Compartir»; si el formulario está vacío,
  // abre la herramienta sin datos (útil igualmente para proyectarla).
  const showQr = () => {
    const base = location.origin + location.pathname
    const url = Object.keys(sharedValues(selected.id, values)).length
      ? shareUrl(base, selected.id, values)
      : `${base}#template/${encodeURIComponent(selected.id)}`
    if (!url) return setShareState(t.qrTooLong)
    setShareState('')
    setQrUrl(url)
  }
  const shareForm = async () => {
    if (!Object.keys(sharedValues(selected.id, values)).length) return setShareState(t.shareEmpty)
    const url = shareUrl(location.origin + location.pathname, selected.id, values)
    if (!url) return setShareState(t.shareTooLong)
    setShareState((await copyPrompt(url)) ? t.shareCopied : `${t.copyFailed} ${url}`)
  }
  const totalSteps = steps.length
  const canGenerateNow = essentialsReady(selected, values) && stepIndex + 1 < totalSteps
  const currentStep = steps[Math.min(stepIndex, totalSteps - 1)]
  const generateAndShow = async () => {
    await generate()
    setShowPreview(true)
    // El resultado puede quedar fuera de la vista (debajo en móvil, arriba en
    // escritorio con el formulario avanzado): se lleva allí la vista y el foco.
    window.setTimeout(() => {
      const top = document.getElementById('prompt-result')?.getBoundingClientRect().top
      if (top === undefined) return
      if (top < 0 || top > window.innerHeight / 2) scrollToId('prompt-result')
      document.getElementById('prompt-result-title')?.focus({ preventScroll: true })
    }, 60)
  }
  const openEduCrea = async () => {
    if (!prompt) return
    setCopyState('')
    const win = window.open('', '_blank')
    if (win) {
      try {
        win.opener = null
      } catch {
        /* Algunos navegadores no permiten modificar opener. */
      }
    }
    const url = await eduCreaPromptUrl(prompt, selected.id, EDUCEREA_URL, eduCreaMeta(selected.id, values, language))
    if (url && win) {
      try {
        win.location.replace(url)
        setCopyState(t.useInEduCreaOpened)
        return
      } catch {
        /* Si no se puede abrir con el encargo, se copia al portapapeles. */
      }
    }
    if (win) {
      try {
        win.close()
      } catch {
        /* La ventana pudo cerrarse ya. */
      }
    }
    window.open(eduCreaNewProjectUrl(), '_blank', 'noopener')
    const copied = await copyPrompt(prompt)
    setCopyState(copied ? t.useInEduCreaCopied : t.useInEduCreaCopyFailed)
  }
  return (
    <main className={`workspace${showPreview ? '' : ' workspace-form-only'}`}>
      <aside className="form-panel" id="prompt-form">
        <button className="back" onClick={goHome}>
          ← {t.choose}
        </button>
        <p className="eyebrow">{t.create}</p>
        <h1>{getTemplateName(selected.id, t)}</h1>
        {(() => {
          const tip = templateTip(selected.id, language)
          return tip ? (
            <div className="template-tip">
              <p>{tip.use}</p>
              <p className="template-tip-hint">
                <span aria-hidden="true">💡 </span>
                {tip.tip}
              </p>
            </div>
          ) : null
        })()}
        <div className="mode-switch" role="group" aria-label={t.formMode}>
          <button
            className={mode === 'guided' ? 'active' : ''}
            aria-pressed={mode === 'guided'}
            onClick={() => changeMode('guided')}
          >
            {t.guidedMode}
          </button>
          <button
            className={mode === 'advanced' ? 'active' : ''}
            aria-pressed={mode === 'advanced'}
            onClick={() => changeMode('advanced')}
          >
            {t.advancedMode}
          </button>
        </div>
        <p className="mode-hint">{mode === 'advanced' ? t.advancedModeHint : t.guidedModeHint}</p>
        <div className="form-tools">
          <button type="button" className="example-button" onClick={loadExample}>
            💡 {t.loadExample}
          </button>
          {mode === 'advanced' && (
            <>
              <button type="button" className="example-button" onClick={shareForm}>
                🔗 {t.shareForm}
              </button>
              <button type="button" className="example-button" onClick={showQr}>
                ▦ {t.showQr}
              </button>
            </>
          )}
        </div>
        {qrUrl && (
          <QrDialog
            t={t}
            url={qrUrl}
            title={getTemplateName(selected.id, t)}
            fileName={`qr-${selected.id}`}
            onClose={closeQr}
          />
        )}
        {mode === 'advanced' && shareState && (
          <p className="share-state" role="status">
            {shareState}
          </p>
        )}
        {mode === 'guided' ? (
          <section className="guided-step">
            <div className="guided-progress">
              <div className="guided-progress-text" aria-live="polite">
                <strong>
                  {t.stepOf.replace('{current}', String(stepIndex + 1)).replace('{total}', String(totalSteps))}
                </strong>
                <span>
                  {stepIndex + 1 === totalSteps
                    ? t.lastStep
                    : t.stepsLeft.replace('{count}', String(totalSteps - stepIndex - 1))}
                </span>
              </div>
              <div
                className="guided-bar"
                role="progressbar"
                aria-label={t.stepOf.replace('{current}', String(stepIndex + 1)).replace('{total}', String(totalSteps))}
                aria-valuemin={1}
                aria-valuemax={totalSteps}
                aria-valuenow={stepIndex + 1}
              >
                <i style={{ width: `${((stepIndex + 1) / totalSteps) * 100}%` }} />
              </div>
            </div>
            <h2 className="guided-title">{stepTitle(currentStep, t)}</h2>
            {stepHelp(currentStep, t) && <p className="guided-help">{stepHelp(currentStep, t)}</p>}
            {currentStep.fields.includes('level') && (
              <CurriculumElementsSelector t={t} language={language} values={values} setValues={setValues} />
            )}
            {currentStep.fields.map((id) => {
              const field = selected.fields.find((item) => item.id === id)!
              return (
                <FieldControl
                  key={id}
                  field={field}
                  t={t}
                  language={language}
                  values={values}
                  setValues={setValues}
                  templateId={selected.id}
                />
              )
            })}
          </section>
        ) : (
          <>
            <CurriculumElementsSelector t={t} language={language} values={values} setValues={setValues} />
            {selected.fields.map((field) => (
              <FieldControl
                key={field.id}
                field={field}
                t={t}
                language={language}
                values={values}
                setValues={setValues}
                templateId={selected.id}
              />
            ))}
          </>
        )}
        {mode === 'guided' && canGenerateNow && <p className="generate-now-hint">⚡ {t.generateNowHint}</p>}
        {showPreview && (
          <button type="button" className="workspace-jump" onClick={() => scrollToId('prompt-result')}>
            ↓ {t.preview}
          </button>
        )}
        <p className="warning">ⓘ {t.warning}</p>
        <div className="actions">
          {mode === 'guided' ? (
            <>
              <button
                className="primary"
                onClick={stepIndex + 1 === totalSteps ? generateAndShow : () => setStepIndex((index) => index + 1)}
              >
                {stepIndex + 1 === totalSteps ? t.generate : t.next}
              </button>
              {canGenerateNow && (
                <button
                  type="button"
                  className="secondary generate-now"
                  onClick={() => {
                    void generateAndShow()
                  }}
                >
                  ⚡ {t.generateNow}
                </button>
              )}
              {stepIndex > 0 && (
                <button className="secondary" onClick={() => setStepIndex((index) => index - 1)}>
                  {t.back}
                </button>
              )}
              {stepIndex + 1 < totalSteps && (
                <button
                  type="button"
                  className="skip-link"
                  onClick={() => setStepIndex((index) => Math.min(index + 1, totalSteps))}
                >
                  {t.skip}
                </button>
              )}
            </>
          ) : (
            <>
              <button className="primary" onClick={generateAndShow}>
                {t.generate}
              </button>
              <button
                className="secondary"
                onClick={() => {
                  clear()
                  setShowPreview(false)
                }}
              >
                {t.clear}
              </button>
            </>
          )}
        </div>
      </aside>
      {showPreview && (
        <section id="prompt-result" className={`preview${isFullscreen ? ' is-fullscreen' : ''}`}>
          <div className="preview-head">
            <div>
              <p className="eyebrow">{t.preview}</p>
              <h2 id="prompt-result-title" tabIndex={-1}>
                {getTemplateName(selected.id, t)}
              </h2>
              <small>{t.editableHint}</small>
            </div>
            <div className="preview-tools">
              <span className="status-dot">{t.localStatus}</span>
              <button
                className="secondary"
                onClick={() => setIsFullscreen((value) => !value)}
                aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen}
              >
                {isFullscreen ? '↙' : '↗'} {isFullscreen ? t.exitFullscreen : t.fullscreen}
              </button>
            </div>
          </div>
          <div className="preview-actions">
            <CopyPromptButton
              t={t}
              prompt={prompt}
              copyPrompt={copyPrompt}
              onStatus={setCopyState}
              className="secondary"
            />
            <button className="secondary" onClick={openEduCrea} title={t.useInEduCreaHint} disabled={!prompt}>
              {t.useInEduCrea}
            </button>
            {copyState && (
              <span className="copy-status" role="status">
                {copyState}
              </span>
            )}
            {editingTitle ? (
              <>
                <button className="primary" disabled={!prompt} onClick={update}>
                  {t.update}
                </button>
                <button className="secondary" disabled={!prompt} onClick={() => setModal(true)}>
                  {t.saveAsNew}
                </button>
              </>
            ) : (
              <button className="primary" disabled={!prompt} onClick={() => setModal(true)}>
                {t.save}
              </button>
            )}
          </div>
          {!isFullscreen && (
            <button type="button" className="workspace-jump" onClick={() => scrollToId('prompt-form')}>
              ↑{' '}
              {language === 'en' ? 'Back to form' : language === 'es' ? 'Volver al formulario' : 'Tornar al formulari'}
            </button>
          )}
          <PromptEditor value={prompt} onChange={setPrompt} t={t} />
          {editingTitle && (
            <p className="editing-label">
              {t.editing} <strong>{editingTitle}</strong>
            </p>
          )}
          {prompt && (
            <div className="after-prompt">
              {continuationTargets(selected).length > 0 && (
                <div className="follow-ups">
                  <p className="eyebrow">{t.continueActivity}</p>
                  <small>{t.continueActivityHint}</small>
                  <div className="follow-up-list">
                    {continuationTargets(selected).map((id) => (
                      <button type="button" key={id} onClick={() => continueWith(id)}>
                        {id === 'rubric' ? t.createRubric : t.prepareEvidence}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="ai-launch">
                <p className="eyebrow">{t.openIn}</p>
                <AiButtons
                  t={t}
                  prompt={prompt}
                  aiTool={values.aiTool}
                  copyPrompt={copyPrompt}
                  onStatus={setCopyState}
                />
              </div>
              <div className="follow-ups">
                <p className="eyebrow">{t.followUps}</p>
                <small>{t.followUpsHint}</small>
                <div className="follow-up-list">
                  {followUps(selected.id, selected.category, language).map((text) => (
                    <button
                      type="button"
                      key={text}
                      onClick={async () => setCopyState((await copyPrompt(text)) ? t.followUpCopied : t.copyFailed)}
                    >
                      {text}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  )
}
