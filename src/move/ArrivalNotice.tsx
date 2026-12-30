import { useState } from 'react'
import type { Language } from '../types'
import { dismissArrivalNotice, OLD_URL, showArrivalNotice } from './channel'
import { moveTexts } from './texts'

// Aviso en la dirección nueva para quien tenía su biblioteca en la anterior.
export default function ArrivalNotice({ language }: { language: Language }) {
  const t = moveTexts[language]
  const [visible, setVisible] = useState(showArrivalNotice)
  if (!visible) return null
  const dismiss = () => {
    dismissArrivalNotice()
    setVisible(false)
  }
  return (
    <section className="move-notice" aria-labelledby="arrival-title">
      <div>
        <h2 id="arrival-title">{t.arrivalTitle}</h2>
        <p>{t.arrivalText}</p>
      </div>
      <div className="move-actions">
        <a className="secondary" href={OLD_URL}>
          {t.arrivalGo}
        </a>
        <button className="secondary" onClick={dismiss}>
          {t.arrivalDismiss}
        </button>
      </div>
    </section>
  )
}
