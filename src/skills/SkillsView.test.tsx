// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SkillsView from './SkillsView'
import { getCapabilities, inferSkill, proposeSkill, putSkill, remoteSkills } from './client'
import { skillLocales } from './locales'
import { makeSkill } from '../test/fixtures'
import { db } from '../db'
import { exportPackage } from './packages'
import { builtinSkills } from './seeds'
vi.mock('./client', () => ({
  getCapabilities: vi.fn(async () => ({ providers: [] })),
  inferSkill: vi.fn(),
  proposeSkill: vi.fn(),
  remoteSkills: vi.fn(),
  putSkill: vi.fn(),
}))
afterEach(async () => {
  cleanup()
  await db.skills.clear()
  await db.skillRevisions.clear()
  vi.restoreAllMocks()
})
const view = (sub?: string) => (
  <SkillsView
    sub={sub}
    language="es"
    prompts={[]}
    copy={async () => true}
    onSaveResult={vi.fn().mockResolvedValue(undefined)}
  />
)
const mount = (sub?: string) => render(view(sub))
describe('Skills teacher workflows', () => {
  it('keeps an open Skill when signing in and saves it as new in the account', async () => {
    const t = skillLocales.es
    const local = makeSkill()
    await db.skills.add(local)
    const user = userEvent.setup()
    const { rerender } = mount()
    await user.click(screen.getByRole('button', { name: t.mine }))
    await user.click(await screen.findByRole('button', { name: t.details }))
    await user.click(await screen.findByRole('button', { name: t.edit }))
    rerender(view('a'))
    await user.click(screen.getByRole('button', { name: t.save }))
    await screen.findByText(t.saved)
    const saved = await db.skills.toArray()
    expect(saved.find((skill) => skill.id === local.id)).toEqual(local)
    expect(saved.find((skill) => skill.id !== local.id)).toMatchObject({ ownerId: 'oidc:a', name: local.name })
  })

  it('stops syncing when the account changes between skills', async () => {
    let sub = 'a'
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json({ user: { sub } }))
    vi.mocked(putSkill).mockImplementation(async (skill) => {
      sub = 'b'
      return skill
    })
    await db.skills.bulkAdd([makeSkill({ ownerId: 'oidc:a' }), makeSkill({ ownerId: 'oidc:a' })])
    mount(sub)
    const t = skillLocales.es
    await userEvent.click(screen.getByRole('button', { name: t.mine }))
    await userEvent.click(screen.getByRole('button', { name: t.sync }))
    await screen.findByText(t.error)
    expect(putSkill).toHaveBeenCalledTimes(1)
    expect(remoteSkills).not.toHaveBeenCalled()
  })

  it.each(['create', 'execute'])('checks the account before an AI request (%s)', async (mode) => {
    const t = skillLocales.es
    vi.mocked(getCapabilities).mockResolvedValueOnce({ providers: [{ id: 'test', name: 'Test', models: ['m'] }] })
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ user: { sub: 'b' } }))
    const user = userEvent.setup()
    mount('a')
    if (mode === 'create') {
      await user.click(screen.getByRole('button', { name: t.create }))
      await user.click(screen.getByText(t.ai))
      await user.type(screen.getByLabelText(t.goal), 'Preparar una actividad de cálculo')
      await user.click(screen.getByRole('button', { name: t.prepareAi }))
    } else {
      const card = (await screen.findByRole('heading', { name: 'Crear rúbricas' })).closest('article')!
      await user.click(within(card).getByRole('button', { name: t.details }))
      await user.type(screen.getByLabelText(/Contexto y tarea/), 'Evaluar una exposición oral')
      await user.click(screen.getAllByRole('button', { name: t.run }).at(-1)!)
    }
    await user.click((await screen.findAllByLabelText(t.consent)).at(-1)!)
    await user.click(screen.getByRole('button', { name: mode === 'create' ? t.ai : t.execute }))
    await screen.findByText(t.error)
    expect(inferSkill).not.toHaveBeenCalled()
    expect(proposeSkill).not.toHaveBeenCalled()
  })

  it('creates, edits, duplicates and deletes a skill through forms', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByRole('button', { name: 'Crear' }))
    await user.type(screen.getByLabelText('Nombre', { exact: true }), 'Mi actividad')
    await user.type(screen.getByLabelText('Descripción', { exact: true }), 'Una capacidad docente')
    await user.type(
      screen.getByLabelText('Instrucciones', { exact: true }),
      'Propón actividades prácticas con los datos aportados.',
    )
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    await screen.findByText('Skill guardada.')
    expect(await db.skills.count()).toBe(1)
    await user.click(screen.getByRole('button', { name: 'Ver y utilizar' }))
    await user.click(screen.getByRole('button', { name: 'Editar' }))
    await user.clear(screen.getByLabelText('Nombre', { exact: true }))
    await user.type(screen.getByLabelText('Nombre', { exact: true }), 'Actividad revisada')
    await user.click(screen.getByRole('button', { name: 'Guardar' }))
    await screen.findByRole('heading', { name: 'Actividad revisada' })
    await user.click(screen.getByRole('button', { name: 'Ver y utilizar' }))
    await user.click(screen.getByRole('button', { name: 'Duplicar' }))
    await waitFor(async () => expect(await db.skills.count()).toBe(2))
    await user.click((await screen.findAllByRole('button', { name: 'Ver y utilizar' }))[0])
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(screen.getByRole('button', { name: 'Eliminar' }))
    await waitFor(async () => expect(await db.skills.count()).toBe(1))
  })
  it('prepares a builtin in a separate response language and requires consent for Copilot', async () => {
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByRole('button', { name: 'Explorar' }))
    const card = (await screen.findByRole('heading', { name: 'Crear rúbricas' })).closest('article')!
    await user.click(within(card).getByRole('button', { name: 'Ver y utilizar' }))
    await user.type(screen.getByLabelText(/Contexto y tarea/), 'Evaluar una exposición oral')
    await user.selectOptions(screen.getByLabelText('Idioma de respuesta'), 'ca-valencia')
    await user.click(screen.getAllByRole('button', { name: 'Preparar petición' }).at(-1)!)
    expect((screen.getByLabelText('Petición preparada') as HTMLTextAreaElement).value).toContain(
      '## Response language\nca-valencia',
    )
    const open = screen.getByRole('button', {
      name: /Copiar y abrir en Copilot M365/,
    })
    expect((open as HTMLButtonElement).disabled).toBe(true)
    await user.click(screen.getByLabelText(/autorizo enviarla/))
    expect((open as HTMLButtonElement).disabled).toBe(false)
    expect(screen.getByText(/No hay un proveedor de inferencia configurado/)).toBeTruthy()
    await user.type(screen.getByLabelText(/Contexto y tarea/), ' modificada')
    expect(screen.queryByLabelText('Petición preparada')).toBeNull()
  })
  it('imports a package as an unsaved draft and requires review after saving', async () => {
    mount()
    await userEvent.click(screen.getByRole('button', { name: 'Importar y exportar' }))
    const zip = Uint8Array.from(exportPackage(builtinSkills('es')[0]))
    const file = new File([zip.buffer], 'rubricas.zip', {
      type: 'application/zip',
    })
    file.arrayBuffer = async () => zip.buffer
    fireEvent.change(screen.getByLabelText('Importar ZIP'), {
      target: { files: [file] },
    })
    await screen.findByLabelText('Instrucciones', { exact: true })
    expect(await db.skills.count()).toBe(0)
    await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))
    await screen.findByText('Skill guardada.')
    expect((await db.skills.toArray())[0].reviewed).toBe(false)
    await userEvent.click(screen.getByRole('button', { name: 'Ver y utilizar' }))
    expect(
      screen.getByRole('button', {
        name: 'He revisado las instrucciones y los recursos de esta Skill.',
      }),
    ).toBeTruthy()
  })
  it('renders untrusted markdown without executable HTML or remote images', async () => {
    const { Markdown } = await import('./Editor')
    render(
      <Markdown
        text={
          '<script>alert(1)</script>\n\n![Tracking](https://example.invalid/track.png)\n\n[link](javascript:alert(1))'
        }
      />,
    )
    expect(document.querySelector('script,img,a')).toBeNull()
  })
})
