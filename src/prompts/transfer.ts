import { listCategories } from './repository'
import { db, uid } from '../db'
import type { Category, ExportData, Language, SavedPrompt } from '../types'

const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

// Un campo opcional con otro tipo rompería la biblioteca al mostrarla.
const text = (value: unknown) => (typeof value === 'string' ? value : undefined)
const textValues = (value: unknown) =>
  isRecord(value)
    ? Object.fromEntries(
        Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
      )
    : undefined

export function buildExportData(
  prompts: SavedPrompt[],
  categories: Category[],
  exportedAt = new Date().toISOString(),
): ExportData {
  return {
    format: 'edutictac-prompts',
    version: 1,
    exportedAt,
    categories: categories.map(({ id, name, createdAt }) => ({ id, name, createdAt })),
    tags: [...new Set(prompts.flatMap((prompt) => prompt.tags))],
    prompts,
  }
}

// Valida el archivo completo antes de escribir nada. Así una importación
// inválida no deja categorías ni prompts a medias.
export function parseExportData(value: unknown): ExportData {
  if (!isRecord(value)) throw new Error('invalid')
  if (value.format !== 'edutictac-prompts' || value.version !== 1) throw new Error('invalid')
  if (!Array.isArray(value.prompts)) throw new Error('invalid')
  const categories = Array.isArray(value.categories) ? value.categories : []
  const parsedCategories: Category[] = categories.map((raw) => {
    if (!isRecord(raw) || typeof raw.id !== 'string' || !raw.id || typeof raw.name !== 'string' || !raw.name)
      throw new Error('invalid')
    return {
      id: raw.id,
      name: raw.name,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
    }
  })
  const now = new Date().toISOString()
  const parsedPrompts: SavedPrompt[] = value.prompts.map((raw) => {
    if (!isRecord(raw) || typeof raw.id !== 'string' || !raw.id) throw new Error('invalid')
    if (typeof raw.title !== 'string' || typeof raw.prompt !== 'string') throw new Error('invalid')
    return {
      ...(raw as unknown as SavedPrompt),
      id: raw.id,
      title: raw.title,
      prompt: raw.prompt,
      language: languages.includes(raw.language as Language) ? (raw.language as Language) : 'es',
      tags: Array.isArray(raw.tags) ? raw.tags.filter((tag): tag is string => typeof tag === 'string') : [],
      categoryId: text(raw.categoryId),
      categoryName: text(raw.categoryName),
      templateId: text(raw.templateId),
      values: textValues(raw.values),
      notes: text(raw.notes),
      favorite: raw.favorite === true,
      version: typeof raw.version === 'number' ? raw.version : 1,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
      updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : now,
    }
  })
  return {
    format: 'edutictac-prompts',
    version: 1,
    exportedAt: typeof value.exportedAt === 'string' ? value.exportedAt : now,
    categories: parsedCategories,
    tags: Array.isArray(value.tags) ? value.tags.filter((tag): tag is string => typeof tag === 'string') : [],
    prompts: parsedPrompts,
  }
}

export interface ImportSummary {
  categories: number
  prompts: number
}

// La importación es una acción explícita: los prompts pasan a pertenecer a la
// cuenta o biblioteca actual y se desvinculan de cualquier copia remota anterior.
// Los identificadores ya existentes se conservan sin sobrescribir.
export async function importExportData(
  data: ExportData,
  ownerId: string,
  defaults: string[] = [],
): Promise<ImportSummary> {
  const summary: ImportSummary = { categories: 0, prompts: 0 }
  await db.transaction('rw', [db.categories, db.prompts], async () => {
    const ids = new Map<string, string>()
    const byName = new Map((await listCategories(ownerId, defaults)).map((item) => [item.name, item.id]))
    for (const category of data.categories) {
      if (ids.has(category.id)) continue
      const existing = byName.get(category.name)
      if (existing) {
        ids.set(category.id, existing)
        continue
      }
      const id = (await db.categories.get(category.id)) ? uid() : category.id
      await db.categories.add({ ...category, id, ownerId })
      ids.set(category.id, id)
      byName.set(category.name, id)
      summary.categories += 1
    }
    for (const prompt of data.prompts) {
      if (await db.prompts.get(prompt.id)) continue
      const categoryId = prompt.categoryId ? ids.get(prompt.categoryId) : undefined
      await db.prompts.add({ ...prompt, categoryId, ownerId, remoteId: undefined, syncStatus: 'local' })
      summary.prompts += 1
    }
  })
  return summary
}
