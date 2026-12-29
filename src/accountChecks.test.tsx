// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, renderHook, screen, waitFor, within } from '@testing-library/react'
import { accountChangedEvent, type Centre } from './api'
import { getPreferenceSyncStatus, useAccountPreferencesSync } from './app/useAccountPreferencesSync'
import { CentreBank, ShareCentreDialog, useCentre } from './components/CentreBank'
import { db } from './db'
import { translations } from './locales'
import { writeDefaultFormat } from './prompts/form/defaultFormat'
import { downloadRemote, uploadPending } from './prompts/sync'
import { usePromptLibrary } from './prompts/usePromptLibrary'
import { skillLocales } from './skills/locales'
import SkillsView from './skills/SkillsView'
import { makePrompt, makeSkill } from './test/fixtures'

// Cada operación de una cuenta pregunta qué sesión hay justo antes de enviarse.
// Se comprueba en la red, sin depender de qué función hace la pregunta.
const t = translations.es
const s = skillLocales.es
const user = { sub: 'a' }
const centre: Centre = { code: '03009993', name: 'CEIP Fictici', locality: 'Dénia' }
const shared = { id: 'e1', title: 'Rúbrica', prompt: 'Texto', language: 'es', tags: [], authorName: '', mine: true }

let session: string | null
let requests: string[]
let accounts: Record<string, string | null>
// Cambia la sesión justo después de responder qué cuenta hay.
let switchAfterCheck: boolean

function answer(request: string, body: unknown): unknown {
  if (request === 'GET /api/auth/me') return { user: session ? { sub: session } : null }
  if (request === 'GET /api/prompts') return { prompts: [] }
  if (request === 'GET /api/skills') return { skills: [] }
  if (request === 'GET /api/skills/capabilities') return { providers: [{ id: 'x', name: 'X', models: ['m'] }] }
  if (request === 'POST /api/skills/infer') return { text: 'Respuesta' }
  if (request === 'GET /api/centre') return { available: true, centre }
  if (request === 'PUT /api/centre') return { centre }
  if (request.startsWith('GET /api/centre/lookup')) return centre
  if (request === 'GET /api/centre/prompts') return { centre, prompts: [shared] }
  if (request.startsWith('PUT /api/prompts/')) return { ...(body as object), remoteId: 'p1', syncStatus: 'synced' }
  return body ?? {}
}

beforeEach(() => {
  session = 'a'
  requests = []
  accounts = {}
  switchAfterCheck = false
  localStorage.clear()
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
    const request = `${init?.method || 'GET'} ${String(url).replace(/^https?:\/\/[^/]+/, '')}`
    requests.push(request)
    const expected = new Headers(init?.headers).get('X-Prompt-Account')
    accounts[request] = expected
    if (expected !== null && decodeURIComponent(expected) !== session)
      return Response.json({ detail: 'account changed' }, { status: 412 })
    if (switchAfterCheck && request === 'GET /api/auth/me') {
      const response = Response.json(answer(request, undefined))
      session = 'b'
      return response
    }
    return Response.json(answer(request, init?.body ? JSON.parse(String(init.body)) : undefined))
  })
})
afterEach(async () => {
  cleanup()
  await Promise.all([db.prompts.clear(), db.categories.clear(), db.skills.clear(), db.skillRevisions.clear()])
  vi.restoreAllMocks()
})

const click = async (name: string | RegExp) => fireEvent.click(await screen.findByRole('button', { name }))
const bank = (current: Centre | null) =>
  render(
    <CentreBank
      t={t}
      state={{ sub: 'a', available: true, centre: current, loaded: true, reload: vi.fn(), setCentre: vi.fn() }}
      copyPrompt={vi.fn()}
      copyToLibrary={vi.fn()}
    />,
  )
const skills = () =>
  render(<SkillsView sub="a" language="es" prompts={[]} copy={async () => true} onSaveResult={async () => {}} />)

// Hay otro permiso para copiar y abrir la IA; el del proveedor aparece cuando la API lo ofrece.
const consentToProvider = async () => {
  await screen.findByLabelText(s.provider)
  fireEvent.click(screen.getAllByLabelText(s.consent).at(-1)!)
}

interface Operation {
  request: string
  prepare?: () => unknown
  run: () => unknown
}
let library: { current: ReturnType<typeof usePromptLibrary> }

const operations: Record<string, Operation> = {
  'descargar prompts': { request: 'GET /api/prompts', run: () => downloadRemote('a').catch(() => {}) },
  'subir un prompt': {
    request: 'PUT /api/prompts/p1',
    prepare: () => db.prompts.put(makePrompt({ id: 'p1', ownerId: 'a' })),
    run: () => uploadPending('a').catch(() => {}),
  },
  'borrar un prompt': {
    request: 'DELETE /api/prompts/p1',
    prepare: async () => {
      await db.prompts.put(makePrompt({ id: 'p1', remoteId: 'p1', ownerId: 'a', syncStatus: 'synced' }))
      const { result } = renderHook(() => usePromptLibrary({ user, defaultCategories: ['A'] }))
      library = result
      await waitFor(() => {
        expect(requests).toContain('GET /api/prompts')
        expect(result.current.syncBusy).toBe(false)
        expect(result.current.saved).toHaveLength(1)
      })
    },
    run: () => act(async () => void (await library.current.remove(library.current.saved[0]))),
  },
  'leer las preferencias': {
    request: 'GET /api/preferences',
    run: () => renderHook(() => useAccountPreferencesSync('a')),
  },
  'guardar las preferencias': {
    request: 'PUT /api/preferences',
    prepare: async () => {
      renderHook(() => useAccountPreferencesSync('a'))
      await waitFor(() => expect(requests).toContain('GET /api/preferences'))
      await waitFor(() => expect(getPreferenceSyncStatus()).toBe('synced'))
    },
    run: () => writeDefaultFormat('DOCX'),
  },
  'consultar el centro': { request: 'GET /api/centre', run: () => renderHook(() => useCentre('a')) },
  'unirse a un centro': {
    request: 'PUT /api/centre',
    prepare: async () => {
      bank(null)
      fireEvent.change(screen.getByLabelText(t.centreCode), { target: { value: centre.code } })
      await click(t.centreSearch)
      await screen.findByText(centre.name)
    },
    run: () => click(t.centreConfirm),
  },
  'ver el banco del centro': { request: 'GET /api/centre/prompts', run: () => bank(centre) },
  'dejar el centro': {
    request: 'DELETE /api/centre',
    prepare: async () => {
      bank(centre)
      await screen.findByText(shared.title)
    },
    run: () => click(t.centreLeave),
  },
  'retirar un prompt del banco': {
    request: 'DELETE /api/centre/prompts/e1',
    prepare: async () => {
      bank(centre)
      await screen.findByText(shared.title)
    },
    run: () => click(t.centreUnshare),
  },
  'compartir con el centro': {
    request: 'PUT /api/centre/prompts/p1',
    prepare: () => {
      const prompt = makePrompt({ id: 'p1', ownerId: 'a' })
      render(<ShareCentreDialog t={t} prompt={prompt} centre={centre} onClose={vi.fn()} />)
    },
    run: () => click(t.centreShareConfirm),
  },
  'subir una skill': {
    request: 'PUT /api/skills/s1',
    prepare: async () => {
      await db.skills.add(makeSkill({ id: 's1', ownerId: 'oidc:a' }))
      skills()
      await click(s.mine)
    },
    run: () => click(s.sync),
  },
  'descargar skills': {
    request: 'GET /api/skills',
    prepare: async () => {
      skills()
      await click(s.mine)
    },
    run: () => click(s.sync),
  },
  'borrar una skill': {
    request: 'DELETE /api/skills/s1',
    prepare: async () => {
      await db.skills.add(makeSkill({ id: 's1', ownerId: 'oidc:a', synced: true }))
      skills()
      await click(s.mine)
      await click(s.details)
    },
    run: () => click(s.remove),
  },
  'proponer una skill con IA': {
    request: 'POST /api/skills/infer',
    prepare: async () => {
      skills()
      await click(s.create)
      fireEvent.click(screen.getByText(s.ai))
      fireEvent.change(screen.getByLabelText(s.goal), { target: { value: 'Preparar una actividad' } })
      await click(s.prepareAi)
      await consentToProvider()
    },
    run: () => click(s.ai),
  },
  'ejecutar una skill con IA': {
    request: 'POST /api/skills/infer',
    prepare: async () => {
      skills()
      const card = (await screen.findByRole('heading', { name: 'Crear rúbricas' })).closest('article')!
      fireEvent.click(within(card).getByRole('button', { name: s.details }))
      fireEvent.change(screen.getByLabelText(/Contexto y tarea/), { target: { value: 'Una exposición oral' } })
      fireEvent.click(screen.getAllByRole('button', { name: s.run }).at(-1)!)
      await consentToProvider()
    },
    run: () => click(s.execute),
  },
}

it.each(Object.keys(operations))('%s: pregunta por la cuenta justo antes de enviar', async (name) => {
  const { request, prepare, run } = operations[name]
  await prepare?.()
  requests.length = 0
  await run()
  await waitFor(() => expect(requests).toContain(request))
  expect(requests[requests.indexOf(request) - 1]).toBe('GET /api/auth/me')
  expect(accounts[request]).toBe('a')
  expect(accounts['GET /api/auth/me']).toBeNull()
})

it.each(Object.keys(operations))('%s: avisa si la sesión cambia entre la pregunta y el envío', async (name) => {
  const { request, prepare, run } = operations[name]
  await prepare?.()
  requests.length = 0
  const changed = vi.fn()
  window.addEventListener(accountChangedEvent, changed)
  switchAfterCheck = true
  await run()
  await waitFor(() => expect(requests).toContain(request))
  await waitFor(() => expect(changed).toHaveBeenCalled())
  window.removeEventListener(accountChangedEvent, changed)
})

it.each(Object.keys(operations))('%s: no envía nada si la sesión ya es de otra cuenta', async (name) => {
  const { prepare, run } = operations[name]
  await prepare?.()
  requests.length = 0
  const changed = vi.fn()
  window.addEventListener(accountChangedEvent, changed)
  session = 'b'
  await run()
  await waitFor(() => expect(changed).toHaveBeenCalled())
  // Un margen para que saliera la petición si no se hubiera interrumpido.
  await act(() => new Promise((resolve) => setTimeout(resolve, 30)))
  window.removeEventListener(accountChangedEvent, changed)
  expect(new Set(requests)).toEqual(new Set(['GET /api/auth/me']))
})

it('conserva las peticiones al borrar una skill local marcada como sincronizada', async () => {
  // La interfaz no sincroniza sin cuenta, pero IndexedDB admite este estado.
  session = null
  await db.skills.add(makeSkill({ id: 's1', ownerId: 'local:device', synced: true }))
  render(<SkillsView language="es" prompts={[]} copy={async () => true} onSaveResult={async () => {}} />)
  await click(s.mine)
  await click(s.details)
  requests.length = 0
  await click(s.remove)
  await waitFor(() => expect(requests).toContain('DELETE /api/skills/s1'))
  expect(requests).toEqual(['DELETE /api/skills/s1'])
})
