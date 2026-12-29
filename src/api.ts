import { currentExpectedAccount } from './expectedAccount'
import type { PreferenceName, PreferenceValues } from './app/preferenceEvents'
import type { SavedPrompt } from './types'

const API_URL = (import.meta.env.VITE_PROMPT_API_URL || '').replace(/\/$/, '')
const apiUrl = (path: string) => `${API_URL}${path}`

export interface AuthUser {
  sub: string
  name?: string
  email?: string
}
export interface AuthState {
  authenticated: boolean
  user: AuthUser | null
  central?: boolean
}

export const accountChangedEvent = 'prompt:account-changed'

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const account = currentExpectedAccount()
  const response = await fetch(apiUrl(path), {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(account ? { 'X-Prompt-Account': encodeURIComponent(account) } : {}),
      ...(init?.headers || {}),
    },
  })
  // El servidor compara la cuenta esperada con la sesión en la misma operación.
  if (response.status === 412) {
    window.dispatchEvent(new Event(accountChangedEvent))
    throw new Error('account changed')
  }
  if (!response.ok) throw new Error(`API ${response.status}`)
  return response.status === 204 ? (undefined as T) : (response.json() as Promise<T>)
}

export const authMe = () => apiRequest<AuthState>('/api/auth/me')
// La sesión es del navegador, no de la pestaña: otra pestaña puede haberla
// cambiado. Se comprueba antes de enviar o guardar datos de una cuenta para no
// mezclar los de dos personas en un ordenador compartido.
export async function requireAccount(sub: string | undefined): Promise<void> {
  const { user } = await authMe()
  if (sub ? user?.sub === sub : sub === undefined && user === null) return
  window.dispatchEvent(new Event(accountChangedEvent))
  throw new Error('account changed')
}
export const login = () => {
  window.location.href = apiUrl(`/api/auth/login?next=${encodeURIComponent(window.location.href)}`)
}
export const logout = () => {
  const home = window.location.origin + window.location.pathname
  window.location.href = apiUrl(`/api/auth/logout?next=${encodeURIComponent(home)}`)
}
export const getRemotePrompts = () => apiRequest<{ prompts: SavedPrompt[] }>('/api/prompts')
export const putRemotePrompt = (prompt: SavedPrompt) =>
  apiRequest<SavedPrompt>(`/api/prompts/${encodeURIComponent(prompt.id)}`, {
    method: 'PUT',
    body: JSON.stringify(prompt),
  })
export const deleteRemotePrompt = (id: string) =>
  apiRequest<void>(`/api/prompts/${encodeURIComponent(id)}`, { method: 'DELETE' })

export const getPreferences = () => apiRequest<Partial<Record<PreferenceName, string | null>>>('/api/preferences')
export const putPreferences = (values: PreferenceValues) =>
  apiRequest<PreferenceValues>('/api/preferences', {
    method: 'PUT',
    body: JSON.stringify(values),
  })

// Banc de prompts del centre (codi oficial de Conselleria, llista tancada en el servidor).
export interface Centre {
  code: string
  name: string
  locality: string
}
export interface CentrePrompt {
  id: string
  sourceId: string
  title: string
  prompt: string
  templateId?: string
  values?: Record<string, string>
  language: SavedPrompt['language']
  tags: string[]
  notes?: string
  categoryName?: string
  authorName: string
  sharedAt: string
  mine: boolean
}
export const isStudentAccount = (user: AuthUser | null) => Boolean(user?.sub.startsWith('student:'))
export const getCentre = () => apiRequest<{ available: boolean; centre: Centre | null }>('/api/centre')
export const lookupCentre = (code: string) => apiRequest<Centre>(`/api/centre/lookup?code=${encodeURIComponent(code)}`)
export const joinCentre = (code: string) =>
  apiRequest<{ centre: Centre }>('/api/centre', { method: 'PUT', body: JSON.stringify({ code }) })
export const leaveCentre = () => apiRequest<void>('/api/centre', { method: 'DELETE' })
export const getCentrePrompts = () => apiRequest<{ centre: Centre; prompts: CentrePrompt[] }>('/api/centre/prompts')
export const shareWithCentre = (prompt: SavedPrompt, anonymous: boolean) =>
  apiRequest<CentrePrompt>(`/api/centre/prompts/${encodeURIComponent(prompt.id)}`, {
    method: 'PUT',
    body: JSON.stringify({
      title: prompt.title,
      prompt: prompt.prompt,
      templateId: prompt.templateId,
      values: prompt.values,
      language: prompt.language,
      tags: prompt.tags,
      notes: prompt.notes,
      categoryName: prompt.categoryName,
      anonymous,
    }),
  })
export const unshareFromCentre = (id: string) =>
  apiRequest<void>(`/api/centre/prompts/${encodeURIComponent(id)}`, { method: 'DELETE' })
