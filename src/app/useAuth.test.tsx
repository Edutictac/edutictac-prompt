// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { requireAccount } from '../api'
import { db } from '../db'
import { usePromptLibrary } from '../prompts/usePromptLibrary'
import type { SavedPrompt } from '../types'
import { useAuth } from './useAuth'

// Servidor de prueba: la cookie es del navegador, así que `session` puede
// cambiar (otra pestaña) sin que esta página se entere.
let session: string | null
let stored: Record<string, SavedPrompt[]>

beforeEach(() => {
  session = 'docente-a'
  stored = { 'docente-a': [], 'docente-b': [] }
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const path = new URL(String(input), 'https://prompts.example').pathname
    if (path === '/api/auth/me')
      return Response.json({ authenticated: Boolean(session), user: session ? { sub: session } : null })
    if (!session) return new Response(null, { status: 401 })
    if (init?.method === 'PUT') {
      const item = { ...JSON.parse(String(init.body)), ownerId: session, syncStatus: 'synced' } as SavedPrompt
      stored[session].push({ ...item, remoteId: item.id })
      return Response.json(stored[session].at(-1))
    }
    return Response.json({ prompts: stored[session] })
  })
})
afterEach(async () => {
  vi.restoreAllMocks()
  await Promise.all([db.prompts.clear(), db.categories.clear()])
})

const page = () =>
  renderHook(() => {
    const { user } = useAuth()
    return { user, library: usePromptLibrary({ user, defaultCategories: ['Evaluación'] }) }
  })
const draft = { title: 'Privado de A', prompt: 'Texto', language: 'es' as const, tags: [], notes: '', favorite: false }

it('no sube la biblioteca de una cuenta a otra si la sesión cambia en otra pestaña', async () => {
  const { result } = page()
  await waitFor(() => expect(result.current.user?.sub).toBe('docente-a'))
  await waitFor(() => expect(result.current.library.syncBusy).toBe(false))

  session = 'docente-b'
  await act(async () => {
    await result.current.library.create(draft)
  })
  const noticed = () => result.current.user?.sub === 'docente-b'
  await waitFor(() => expect(noticed() || stored['docente-b'].length > 0).toBe(true))
  expect(stored['docente-b']).toEqual([])
  // La página se da cuenta al ir a subirlo y pasa a la cuenta actual.
  expect(noticed()).toBe(true)
  await waitFor(() => expect(result.current.library.saved).toEqual([]))
  expect(await db.prompts.toArray()).toMatchObject([{ ownerId: 'docente-a', syncStatus: 'local' }])
})

it('deja de mostrar la biblioteca al volver a la página con la sesión cerrada', async () => {
  const { result } = page()
  await waitFor(() => expect(result.current.user?.sub).toBe('docente-a'))
  await act(async () => {
    await result.current.library.create(draft)
  })
  await waitFor(() => expect(result.current.library.saved).toHaveLength(1))

  session = null
  act(() => void window.dispatchEvent(new Event('focus')))
  await waitFor(() => expect(result.current.user).toBeNull())
  await waitFor(() => expect(result.current.library.saved).toEqual([]))
})

it('sin red conserva la cuenta y no repite la sincronización si es la misma', async () => {
  const { result } = page()
  await waitFor(() => expect(result.current.user?.sub).toBe('docente-a'))
  const { user } = result.current
  await act(async () => void window.dispatchEvent(new Event('focus')))
  vi.mocked(fetch).mockRejectedValueOnce(new TypeError('offline'))
  await act(async () => void window.dispatchEvent(new Event('focus')))
  expect(result.current.user).toBe(user)
})

it('solo mantiene la acción anónima si el navegador sigue sin sesión', async () => {
  session = null
  await expect(requireAccount(undefined)).resolves.toBeUndefined()
  session = 'docente-b'
  await expect(requireAccount(undefined)).rejects.toThrow('account changed')
})
