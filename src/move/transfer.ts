import { db } from '../db'
import { parseExportData } from '../prompts/transfer'
import { validateDefinition } from '../skills/model'
import type { AgentRevision, SavedAgent } from '../agents/types'
import type { Skill, SkillRevision } from '../skills/types'
import type { Category, SavedPrompt } from '../types'

// Mudanza de https://pages.edutictac.es a https://prompts.edutictac.es. El
// navegador guarda la biblioteca por dirección, así que hay que copiarla. Se copia
// todo sin cambiar de quién es cada cosa: en la dirección nueva cada cuenta sigue
// viendo solo lo suyo, y lo que estaba pendiente de sincronizar sigue pendiente.
export const MOVE_FORMAT = 'edutictac-prompt-move'
const PREFERENCE_PREFIX = 'edutictac-'

export interface MoveData {
  format: typeof MOVE_FORMAT
  version: 1
  prompts: unknown[]
  categories: unknown[]
  skills: unknown[]
  skillRevisions: unknown[]
  agents: unknown[]
  agentRevisions: unknown[]
  preferences: Record<string, string>
}
export interface MoveSummary {
  prompts: number
  skills: number
  agents: number
  skipped: number
}

type Row = Record<string, unknown>
const isRow = (value: unknown): value is Row => typeof value === 'object' && value !== null && !Array.isArray(value)
const isText = (value: unknown): value is string => typeof value === 'string' && value.length > 0
const hasTexts = (row: Row, ...keys: string[]) => keys.every((key) => isText(row[key]))
const isRevision = (value: unknown) => Number.isInteger(value) && (value as number) > 0

export async function collectMoveData(): Promise<MoveData> {
  const [prompts, categories, skills, skillRevisions, agents, agentRevisions] = await Promise.all([
    db.prompts.toArray(),
    db.categories.toArray(),
    db.skills.toArray(),
    db.skillRevisions.toArray(),
    db.agents.toArray(),
    db.agentRevisions.toArray(),
  ])
  const preferences: Record<string, string> = {}
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index)!
    if (key.startsWith(PREFERENCE_PREFIX)) preferences[key] = localStorage.getItem(key)!
  }
  return {
    format: MOVE_FORMAT,
    version: 1,
    prompts,
    categories,
    skills,
    skillRevisions,
    agents,
    agentRevisions,
    preferences,
  }
}

export function isMoveData(value: unknown): value is MoveData {
  return (
    isRow(value) &&
    value.format === MOVE_FORMAT &&
    value.version === 1 &&
    [value.prompts, value.categories, value.skills, value.skillRevisions, value.agents, value.agentRevisions].every(
      Array.isArray,
    ) &&
    isRow(value.preferences)
  )
}

// Los elementos dañados se descartan uno a uno: no deben impedir copiar el resto.
function keep<T>(rows: unknown[], parse: (row: Row) => T | undefined): T[] {
  return rows.flatMap((row) => {
    try {
      const parsed = isRow(row) ? parse(row) : undefined
      return parsed ? [parsed] : []
    } catch {
      return []
    }
  })
}

const parsePrompt = (row: Row): SavedPrompt =>
  parseExportData({ format: 'edutictac-prompts', version: 1, prompts: [row] }).prompts[0]

function parseSkill(row: Row): Skill | undefined {
  if (!hasTexts(row, 'id', 'ownerId', 'createdAt', 'updatedAt') || !isRevision(row.revision)) return
  if (row.source !== 'personal' && row.source !== 'imported') return
  return { ...(row as unknown as Skill), ...validateDefinition(row), visibility: 'private' }
}

function parseAgent(row: Row): SavedAgent | undefined {
  if (!hasTexts(row, 'id', 'ownerId', 'createdAt', 'updatedAt') || !isRevision(row.revision)) return
  return isRow(row.draft) && isRow(row.configuration) ? (row as unknown as SavedAgent) : undefined
}

export async function importMoveData(data: MoveData): Promise<MoveSummary> {
  const prompts = keep(data.prompts, parsePrompt)
  const skills = keep(data.skills, parseSkill)
  const agents = keep(data.agents, parseAgent)
  const categories = keep(data.categories, (row) =>
    hasTexts(row, 'id', 'name', 'createdAt') ? (row as unknown as Category) : undefined,
  )
  const skillRevisions = keep(data.skillRevisions, (row) => {
    const snapshot = isRow(row.snapshot) ? parseSkill(row.snapshot) : undefined
    return snapshot && hasTexts(row, 'key', 'skillId', 'ownerId') && isRevision(row.revision)
      ? ({ ...row, snapshot } as unknown as SkillRevision)
      : undefined
  })
  const agentRevisions = keep(data.agentRevisions, (row) => {
    const snapshot = isRow(row.snapshot) ? parseAgent(row.snapshot) : undefined
    return snapshot && hasTexts(row, 'key', 'agentId', 'ownerId') && isRevision(row.revision)
      ? ({ ...row, snapshot } as unknown as AgentRevision)
      : undefined
  })
  const summary: MoveSummary = {
    prompts: 0,
    skills: 0,
    agents: 0,
    skipped:
      data.prompts.length + data.skills.length + data.agents.length - prompts.length - skills.length - agents.length,
  }
  const tables = [db.prompts, db.categories, db.skills, db.skillRevisions, db.agents, db.agentRevisions]
  const isNew = await db.transaction('rw', tables, async () => {
    const counts = await Promise.all([db.prompts.count(), db.skills.count(), db.agents.count()])
    const empty = counts.every((count) => count === 0)
    // Al abrir la dirección nueva se han creado las categorías iniciales, quizá en
    // otro idioma. Si aún no hay nada guardado, sobran: llegan las anteriores.
    if (empty) await db.categories.filter((category) => !category.ownerId).delete()
    const ids = new Map<string, string>()
    const present = await db.categories.toArray()
    for (const category of categories) {
      const same = present.find((item) => item.name === category.name && item.ownerId === category.ownerId)
      if (same) ids.set(category.id, same.id)
      else if (!(await db.categories.get(category.id))) await db.categories.add(category)
    }
    // Lo que ya está en la dirección nueva no se sobrescribe: repetir la copia es seguro.
    for (const prompt of prompts) {
      if (await db.prompts.get(prompt.id)) continue
      const categoryId = prompt.categoryId && (ids.get(prompt.categoryId) || prompt.categoryId)
      await db.prompts.add({ ...prompt, categoryId })
      summary.prompts += 1
    }
    for (const skill of skills) {
      if (await db.skills.get(skill.id)) continue
      await db.skills.add(skill)
      await db.skillRevisions.bulkPut(skillRevisions.filter((item) => item.skillId === skill.id))
      summary.skills += 1
    }
    for (const agent of agents) {
      if (await db.agents.get(agent.id)) continue
      await db.agents.add(agent)
      await db.agentRevisions.bulkPut(agentRevisions.filter((item) => item.agentId === agent.id))
      summary.agents += 1
    }
    return empty
  })
  for (const [key, value] of Object.entries(data.preferences))
    if (key.startsWith(PREFERENCE_PREFIX) && typeof value === 'string' && (isNew || localStorage.getItem(key) === null))
      localStorage.setItem(key, value)
  return summary
}
