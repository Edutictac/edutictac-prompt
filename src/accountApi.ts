import * as api from './api'
import { asAccount } from './expectedAccount'
import type { SavedPrompt } from './types'

// Peticiones que leen o cambian datos de una cuenta. Todas reciben primero la
// cuenta esperada y preguntan qué sesión hay justo antes de enviarse, para que
// una pantalla nueva no pueda olvidarlo. ESLint avisa si se usan las de `api.ts`.
export const forAccount =
  <Args extends unknown[], Result>(request: (...args: Args) => Promise<Result>) =>
  async (sub: string | undefined, ...args: Args): Promise<Result> => {
    await api.requireAccount(sub)
    return asAccount(sub, () => request(...args))
  }

export const getRemotePrompts = forAccount(() => api.getRemotePrompts())
export const putRemotePrompt = forAccount((prompt: SavedPrompt) => api.putRemotePrompt(prompt))
export const deleteRemotePrompt = forAccount((id: string) => api.deleteRemotePrompt(id))

export const getPreferences = forAccount(() => api.getPreferences())
export const putPreferences = forAccount((values: Parameters<typeof api.putPreferences>[0]) =>
  api.putPreferences(values),
)

export const getCentre = forAccount(() => api.getCentre())
export const joinCentre = forAccount((code: string) => api.joinCentre(code))
export const leaveCentre = forAccount(() => api.leaveCentre())
export const getCentrePrompts = forAccount(() => api.getCentrePrompts())
export const shareWithCentre = forAccount((prompt: SavedPrompt, anonymous: boolean) =>
  api.shareWithCentre(prompt, anonymous),
)
export const unshareFromCentre = forAccount((id: string) => api.unshareFromCentre(id))
