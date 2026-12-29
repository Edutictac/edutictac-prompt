// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../db'
import { makePrompt, makeSkill } from '../test/fixtures'
import { fill, moveTexts } from './texts'
import { collectMoveData, importMoveData, isMoveData } from './transfer'

const now = '2026-12-29T10:00:00.000Z'
const clear = async () => {
  await Promise.all(db.tables.map((table) => table.clear()))
  localStorage.clear()
}
const agent = (id: string, ownerId: string) =>
  ({ id, ownerId, draft: { name: id }, configuration: {}, revision: 1, createdAt: now, updatedAt: now }) as never

async function fillOldAddress() {
  await db.categories.bulkPut([
    { id: 'c1', name: 'Planificació', createdAt: now },
    { id: 'c2', name: 'Meua', ownerId: 'local:device', createdAt: now },
  ])
  await db.prompts.bulkPut([
    makePrompt({ id: 'p1', ownerId: 'local:device', categoryId: 'c1' }),
    makePrompt({ id: 'p2', ownerId: 'compte-a', syncStatus: 'modified', remoteId: 'p2' }),
  ])
  const skill = makeSkill({ id: 's1', ownerId: 'local:device' })
  await db.skills.put(skill)
  await db.skillRevisions.put({ key: 's1:1', skillId: 's1', ownerId: 'local:device', revision: 1, snapshot: skill })
  await db.agents.put(agent('a1', 'oidc:compte-a'))
  await db.agentRevisions.put({
    key: 'a1:1',
    agentId: 'a1',
    ownerId: 'oidc:compte-a',
    revision: 1,
    snapshot: agent('a1', 'oidc:compte-a'),
  })
  localStorage.setItem('edutictac-theme', 'dark')
  localStorage.setItem('otra-web', 'no')
}
// Como en postMessage: los datos llegan clonados.
const collect = async () => structuredClone(await collectMoveData())

beforeEach(clear)

describe('copia de la biblioteca a la dirección nueva', () => {
  it('copia todo y conserva de quién es y qué falta por sincronizar', async () => {
    await fillOldAddress()
    const data = await collect()
    expect(isMoveData(data)).toBe(true)
    expect(data.preferences).toEqual({ 'edutictac-theme': 'dark' })
    const before = [await db.prompts.toArray(), await db.agents.toArray(), await db.skillRevisions.toArray()]
    await clear()
    await db.categories.put({ id: 'nueva', name: 'Planificación', createdAt: now })
    localStorage.setItem('edutictac-theme', 'light')
    expect(await importMoveData(data)).toEqual({ prompts: 2, skills: 1, agents: 1, skipped: 0 })
    expect([await db.prompts.toArray(), await db.agents.toArray(), await db.skillRevisions.toArray()]).toEqual(before)
    expect((await db.categories.toArray()).map((item) => item.name).sort()).toEqual(['Meua', 'Planificació'])
    expect(localStorage.getItem('edutictac-theme')).toBe('dark')
  })

  it('al repetirla no duplica ni sobrescribe lo que ya hay', async () => {
    await fillOldAddress()
    const data = await collect()
    await db.prompts.update('p1', { title: 'Editado en la nueva' })
    localStorage.setItem('edutictac-theme', 'light')
    expect(await importMoveData(data)).toEqual({ prompts: 0, skills: 0, agents: 0, skipped: 0 })
    expect((await db.prompts.get('p1'))!.title).toBe('Editado en la nueva')
    expect(localStorage.getItem('edutictac-theme')).toBe('light')
  })

  it('une las categorías iguales y mantiene el prompt en la suya', async () => {
    await fillOldAddress()
    const data = await collect()
    await clear()
    await db.prompts.put(makePrompt({ id: 'otro' }))
    await db.categories.put({ id: 'x', name: 'Planificació', createdAt: now })
    await importMoveData(data)
    expect((await db.prompts.get('p1'))!.categoryId).toBe('x')
    expect(await db.categories.where('name').equals('Planificació').count()).toBe(1)
  })

  it('descarta los elementos dañados sin perder los demás', async () => {
    await fillOldAddress()
    const data = await collect()
    await clear()
    data.prompts.push({ id: 'mal' }, null)
    data.skills.push({ id: 's2', ownerId: 'x' })
    data.preferences['otra-clave'] = 'no'
    expect(await importMoveData(data)).toEqual({ prompts: 2, skills: 1, agents: 1, skipped: 3 })
    expect(localStorage.getItem('otra-clave')).toBeNull()
  })

  it('rechaza otros formatos', () => {
    for (const value of [null, [], {}, { format: 'edutictac-prompt-move', version: 1 }])
      expect(isMoveData(value)).toBe(false)
  })

  it('tiene los mismos huecos en los cuatro idiomas', () => {
    const holes = (text: string) => (text.match(/\{\w+\}/g) || []).sort()
    for (const texts of Object.values(moveTexts))
      for (const [key, text] of Object.entries(texts))
        expect(holes(text), key).toEqual(holes(moveTexts.es[key as keyof typeof texts]))
    expect(fill('{a} y {b}', { a: 1, b: 2 })).toBe('1 y 2')
  })
})
