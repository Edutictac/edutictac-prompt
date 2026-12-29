import { useState } from 'react'
import type { Language } from '../types'
import { MoveBlocked, NEW_URL, sendLibrary } from './channel'
import { moveTexts } from './texts'

// Aviso en la dirección antigua. No redirige: quien no copiara antes su
// biblioteca dejaría de verla.
export default function MoveNotice({ language }: { language: Language }) {
  const t = moveTexts[language]
  const [state, setState] = useState<'idle' | 'waiting' | 'blocked' | 'failed' | 'done'>('idle')
  const bring = () => {
    setState('waiting')
    sendLibrary().then(
      () => setState('done'),
      (error) => setState(error instanceof MoveBlocked ? 'blocked' : 'failed'),
    )
  }
  return (
    <section className="move-notice" aria-labelledby="move-title">
      <div>
        <h2 id="move-title">{t.title}</h2>
        <p>{t.intro}</p>
        <p role="status">{state !== 'idle' && <strong>{t[state]}</strong>}</p>
      </div>
      <div className="move-actions">
        <button className="primary" onClick={bring}>
          {t.bring}
        </button>
        <a className="secondary" href={NEW_URL + location.hash}>
          {t.go}
        </a>
      </div>
    </section>
  )
}
