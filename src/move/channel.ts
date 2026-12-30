import { collectMoveData, isMoveData, type MoveData, type MoveSummary } from './transfer'

// Las dos direcciones se hablan con postMessage entre la pestaña antigua y la que
// ella abre. Cada mensaje se comprueba por origen y por ventana, y se envía solo
// al origen esperado.
export const OLD_ORIGIN: string = import.meta.env.VITE_PROMPT_OLD_ORIGIN || 'https://pages.edutictac.es'
export const NEW_URL: string = import.meta.env.VITE_PROMPT_NEW_URL || 'https://prompts.edutictac.es/'
const NEW_ORIGIN = new URL(NEW_URL).origin
export const OLD_URL: string = import.meta.env.VITE_PROMPT_OLD_URL || `${OLD_ORIGIN}/Edutictac/edutictac-prompt/`
const MOVE_HASH = '#move'
const WAIT = 20_000

// El aviso se activa al compilar, cuando la dirección nueva ya funciona.
const page = typeof window === 'undefined' ? undefined : window
export const showMoveNotice = import.meta.env.VITE_PROMPT_MOVED === '1' && page?.location.origin === OLD_ORIGIN
// En la nueva, quien llega por un enlace encuentra la biblioteca vacía: se le explica
// dónde está la suya, hasta que la copia o cierra el aviso.
const SEEN_KEY = 'edutictac-move-seen'
export const showArrivalNotice = () =>
  import.meta.env.VITE_PROMPT_MOVED === '1' && page?.location.origin === NEW_ORIGIN && !localStorage.getItem(SEEN_KEY)
export const dismissArrivalNotice = () => localStorage.setItem(SEEN_KEY, '1')
// Se lee al cargar: la navegación de la aplicación limpia después el fragmento.
export const isMoveTarget =
  page?.location.origin === NEW_ORIGIN && page.location.hash === MOVE_HASH && Boolean(page.opener)

const message = (step: string, value?: unknown) => ({ type: `edutictac-prompt-move:${step}`, value })
const isStep = (event: MessageEvent, step: string) => event.data?.type === message(step).type

export class MoveBlocked extends Error {}

// Dirección antigua: abre la nueva, espera a que esté lista y le pasa la biblioteca.
export function sendLibrary(): Promise<MoveSummary> {
  // Debe abrirse dentro del clic: después el navegador la bloquearía.
  const target = window.open(NEW_URL + MOVE_HASH, '_blank')
  if (!target) return Promise.reject(new MoveBlocked())
  return new Promise((resolve, reject) => {
    const finish = (action: () => void) => {
      clearTimeout(timer)
      window.removeEventListener('message', onMessage)
      action()
    }
    const timer = setTimeout(() => finish(() => reject(new MoveBlocked())), WAIT)
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== NEW_ORIGIN || event.source !== target) return
      if (isStep(event, 'ready')) {
        // A partir de aquí espera a que la persona confirme, sin límite.
        clearTimeout(timer)
        collectMoveData().then(
          (data) => target.postMessage(message('data', data), NEW_ORIGIN),
          (error) => finish(() => reject(error)),
        )
      }
      if (isStep(event, 'done')) finish(() => resolve(event.data.value as MoveSummary))
      if (isStep(event, 'cancelled')) finish(() => reject(new Error('cancelled')))
    }
    window.addEventListener('message', onMessage)
  })
}

// Dirección nueva: avisa a la pestaña que la ha abierto y espera los datos.
export function receiveLibrary(onData: (data: MoveData) => void): () => void {
  const opener = window.opener as Window
  const onMessage = (event: MessageEvent) => {
    if (event.origin !== OLD_ORIGIN || event.source !== opener || !isStep(event, 'data')) return
    if (isMoveData(event.data.value)) onData(event.data.value)
  }
  window.addEventListener('message', onMessage)
  opener.postMessage(message('ready'), OLD_ORIGIN)
  return () => window.removeEventListener('message', onMessage)
}
export const confirmMove = (summary: MoveSummary) =>
  (window.opener as Window | null)?.postMessage(message('done', summary), OLD_ORIGIN)
export const cancelMove = () => (window.opener as Window | null)?.postMessage(message('cancelled'), OLD_ORIGIN)
