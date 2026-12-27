// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { deleteRemotePrompt, getRemotePrompts, putRemotePrompt, type AuthUser } from '../api'
import { db } from '../db'
import type { SavedPrompt } from '../types'
import { translations } from '../locales'
import { defaultCategories } from './defaultCategories'
import { usePromptLibrary } from './usePromptLibrary'

vi.mock('../api', () => ({
  getRemotePrompts: vi.fn(),
  putRemotePrompt: vi.fn(),
  deleteRemotePrompt: vi.fn(),
  requireAccount: vi.fn(),
}))

const remoteGet = vi.mocked(getRemotePrompts)
const remotePut = vi.mocked(putRemotePrompt)
const remoteDelete = vi.mocked(deleteRemotePrompt)
const user: AuthUser = { sub: 'user-a', name: 'Docente' }

const prompt = (overrides: Partial<SavedPrompt> = {}): SavedPrompt => ({
  id: crypto.randomUUID(),
  title: 'Prompt',
  prompt: 'Texto',
  templateId: 'free',
  values: {},
  language: 'es',
  tags: [],
  notes: '',
  favorite: false,
  createdAt: '2026-11-09T08:00:00.000Z',
  updatedAt: '2026-11-09T08:00:00.000Z',
  version: 1,
  syncStatus: 'local',
  ownerId: user.sub,
  ...overrides,
})

beforeEach(() => {
  remoteGet.mockResolvedValue({ prompts: [] })
  remotePut.mockImplementation(async (item) => ({ ...item, remoteId: item.id, syncStatus: 'synced' }))
  remoteDelete.mockResolvedValue(undefined)
})

afterEach(async () => {
  await Promise.all([db.prompts.clear(), db.categories.clear()])
  vi.clearAllMocks()
})

describe('estado de la biblioteca', () => {
  it('crea el prompt con el propietario de la sesión y lo sube', async () => {
    const onEvent = vi.fn()
    const { result } = renderHook(() => usePromptLibrary({ user, defaultCategories: ['Evaluación'], onEvent }))
    await waitFor(() => expect(result.current.categories).toHaveLength(1))

    let created: SavedPrompt | undefined
    await act(async () => {
      created = await result.current.create({
        title: 'Nuevo',
        prompt: 'Texto',
        templateId: 'free',
        language: 'es',
        tags: [],
        notes: '',
        favorite: false,
      })
    })

    expect(created?.ownerId).toBe('user-a')
    expect(onEvent).toHaveBeenCalledWith('saved')
    await waitFor(async () => expect((await db.prompts.get(created!.id))?.syncStatus).toBe('synced'))
  })

  it('no enseña ni exporta las categorías que solo usa otra cuenta', async () => {
    const createdAt = '2026-11-09T08:00:00.000Z'
    await db.categories.bulkAdd([
      { id: 'default', name: 'Evaluación', createdAt },
      { id: 'mine', name: 'Mía', createdAt },
      { id: 'other', name: 'De otra persona', createdAt },
      { id: 'unused', name: 'Sin usar', createdAt },
    ])
    await db.prompts.bulkAdd([
      prompt({ categoryId: 'mine', remoteId: 'r1', syncStatus: 'synced' }),
      prompt({ categoryId: 'other', ownerId: 'user-b' }),
      prompt({ categoryId: 'default', ownerId: 'user-b' }),
    ])
    const { result } = renderHook(() => usePromptLibrary({ user, defaultCategories: ['Evaluación'] }))
    await waitFor(() => expect(result.current.saved).toHaveLength(1))
    await waitFor(() => expect(result.current.categories).not.toHaveLength(0))
    const names = (items: { name: string }[]) => items.map((item) => item.name).sort()
    expect(names(result.current.categories)).toEqual(['Evaluación', 'Mía'])
    expect(names(result.current.exportData().categories)).toEqual(['Evaluación', 'Mía'])
  })

  it('mantiene una categoría personal separada incluso después de borrar el último prompt', async () => {
    const { result, rerender } = renderHook(
      ({ current }: { current: AuthUser }) => usePromptLibrary({ user: current, defaultCategories: ['Evaluación'] }),
      { initialProps: { current: user } },
    )
    await waitFor(() => expect(result.current.categories).toHaveLength(1))
    await act(async () => {
      const item = await result.current.create({ ...prompt(), notes: '', categoryName: 'Privada' })
      await result.current.remove(item)
    })
    await waitFor(async () => expect(await db.prompts.count()).toBe(0))
    await act(async () => result.current.refresh())
    expect(result.current.categories.map((c) => c.name)).toContain('Privada')
    rerender({ current: { sub: 'user-b' } })
    await act(async () => result.current.refresh())
    expect(result.current.exportData().categories.map((c) => c.name)).not.toContain('Privada')
  })

  it('no duplica una categoría predeterminada al descargar un prompt', async () => {
    const [planning] = defaultCategories(translations.es)
    const remote = prompt({
      remoteId: 'r1',
      syncStatus: 'synced',
      categoryId: 'otro-dispositivo',
      categoryName: planning,
    })
    remoteGet.mockResolvedValue({ prompts: [remote] })
    const { result, rerender } = renderHook(
      ({ current }: { current: AuthUser | null }) =>
        usePromptLibrary({ user: current, defaultCategories: defaultCategories(translations.es) }),
      { initialProps: { current: null as AuthUser | null } },
    )
    await waitFor(() => expect(result.current.categories).toHaveLength(4))
    rerender({ current: user })
    await waitFor(() => expect(result.current.saved).toHaveLength(1))
    const { id } = result.current.categories.find((item) => item.name === planning)!
    expect(result.current.saved[0].categoryId).toBe(id)
    expect(await db.categories.count()).toBe(4)
  })

  it('no duplica una categoría predeterminada al crear un prompt o editar sus datos', async () => {
    const [planning] = defaultCategories(translations.es)
    const { result } = renderHook(() =>
      usePromptLibrary({ user, defaultCategories: defaultCategories(translations.es) }),
    )
    await waitFor(() => expect(result.current.categories).toHaveLength(4))
    const { id } = result.current.categories.find((item) => item.name === planning)!
    let created: SavedPrompt | undefined
    await act(async () => {
      created = await result.current.create({ ...prompt(), notes: '', categoryName: planning })
    })
    expect(created?.categoryId).toBe(id)
    const plain = prompt()
    await db.prompts.clear()
    await db.prompts.add(plain)
    await act(async () => result.current.updateMetadata(plain, { ...plain, notes: '', categoryName: planning }))
    expect((await db.prompts.get(plain.id))?.categoryId).toBe(id)
    expect(await db.categories.count()).toBe(4)
    expect(result.current.categories).toHaveLength(4)
  })

  it('mantiene las categorías predeterminadas al cambiar la lengua y oculta las de otra cuenta', async () => {
    const { result, rerender } = renderHook(
      ({ names }: { names: string[] }) => usePromptLibrary({ user, defaultCategories: names }),
      { initialProps: { names: defaultCategories(translations['ca-valencia']) } },
    )
    await waitFor(() => expect(result.current.categories).toHaveLength(4))
    await db.categories.bulkAdd([
      { id: 'b', name: 'Tutoría de B', ownerId: 'user-b', createdAt: '2026-11-09T08:00:00.000Z' },
      { id: 'antigua', name: 'Antigua de B', createdAt: '2026-11-09T08:00:00.000Z' },
    ])
    await db.prompts.add(prompt({ ownerId: 'user-b', categoryId: 'antigua' }))
    const expected = defaultCategories(translations['ca-valencia']).sort()
    for (const lang of ['es', 'ca', 'en', 'ca-valencia'] as const) {
      rerender({ names: defaultCategories(translations[lang]) })
      await act(async () => result.current.refresh())
      expect(result.current.categories.map((item) => item.name).sort()).toEqual(expected)
    }
  })

  it('conserva el prompt si falla el borrado remoto', async () => {
    const item = prompt({ remoteId: 'remote-1', syncStatus: 'synced' })
    await db.prompts.put(item)
    const onEvent = vi.fn()
    const { result } = renderHook(() => usePromptLibrary({ user, defaultCategories: ['Evaluación'], onEvent }))
    await waitFor(() => expect(result.current.saved).toHaveLength(1))
    remoteDelete.mockRejectedValue(new Error('offline'))

    let removed = true
    await act(async () => {
      removed = await result.current.remove(item)
    })

    expect(removed).toBe(false)
    expect(await db.prompts.get(item.id)).toBeTruthy()
    expect(onEvent).toHaveBeenCalledWith('deleteFailed')
  })

  it('cambia de biblioteca al cambiar de cuenta y al cerrar sesión', async () => {
    const fromA = prompt({ ownerId: 'user-a' })
    const fromB = prompt({ ownerId: 'user-b' })
    const anonymous = prompt({ ownerId: undefined })
    await db.prompts.bulkPut([fromA, fromB, anonymous])
    const { result, rerender } = renderHook(
      ({ current }: { current: AuthUser | null }) =>
        usePromptLibrary({ user: current, defaultCategories: ['Evaluación'] }),
      { initialProps: { current: user as AuthUser | null } },
    )
    await waitFor(() => expect(result.current.saved.map((item) => item.id)).toEqual([fromA.id]))

    rerender({ current: { sub: 'user-b', name: 'Otra' } })
    await waitFor(() => expect(result.current.saved.map((item) => item.id)).toEqual([fromB.id]))

    rerender({ current: null })
    await waitFor(() => expect(result.current.saved.map((item) => item.id)).toEqual([anonymous.id]))
  })

  it('no muestra ni sube los prompts anónimos al haber sesión', async () => {
    const anonymous = prompt({ ownerId: undefined, syncStatus: 'local' })
    const mine = prompt({ ownerId: 'user-a', syncStatus: 'local' })
    await db.prompts.bulkPut([anonymous, mine])
    const { result } = renderHook(() => usePromptLibrary({ user, defaultCategories: ['Evaluación'] }))
    await waitFor(() => expect(result.current.saved).toHaveLength(1))

    await act(async () => {
      await result.current.syncLocal()
    })

    expect(result.current.saved.map((item) => item.id)).toEqual([mine.id])
    expect(remotePut.mock.calls.every(([item]) => item.id !== anonymous.id)).toBe(true)
    expect(remotePut).toHaveBeenCalled()
  })
})

it('guarda metadatos sin modificar el texto y conserva el cambio pendiente si la subida falla', async () => {
  const item = prompt({ title: 'Anterior', prompt: 'Texto original', remoteId: 'remote-1', syncStatus: 'synced' })
  await db.prompts.put(item)
  remotePut.mockRejectedValue(new Error('offline'))
  const onEvent = vi.fn()
  const { result } = renderHook(() => usePromptLibrary({ user, defaultCategories: ['Evaluación'], onEvent }))
  await waitFor(() => expect(result.current.saved).toHaveLength(1))
  await act(async () => {
    await result.current.updateMetadata(item, {
      title: 'Nuevo',
      tags: ['agua'],
      notes: 'Para clase',
      favorite: true,
      categoryName: 'Ciencias',
    })
  })
  await waitFor(() => expect(onEvent).toHaveBeenCalledWith('syncFailed'))
  const stored = await db.prompts.get(item.id)
  expect(stored).toMatchObject({
    title: 'Nuevo',
    prompt: 'Texto original',
    tags: ['agua'],
    notes: 'Para clase',
    favorite: true,
    syncStatus: 'modified',
    version: 2,
  })
  expect((await db.categories.get(stored!.categoryId!))?.name).toBe('Ciencias')
})
