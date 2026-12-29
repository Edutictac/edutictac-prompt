import { db, uid } from '../db'
import type { Category, SavedPrompt } from '../types'
import { isDefaultCategory } from './defaultCategories'

// Propietario de la biblioteca. El servidor de prompts identifica al usuario con
// el `sub` de Authentik, sin prefijo; los prompts anónimos se quedan en el
// dispositivo y nunca se suben.
export const LOCAL_OWNER = 'local:device'
export const promptOwner = (sub?: string) => (sub ? sub : LOCAL_OWNER)
export const belongsTo = (prompt: SavedPrompt, ownerId: string) => (prompt.ownerId || LOCAL_OWNER) === ownerId

// Las categorías antiguas no tienen propietario. Solo se reconocen por un
// prompt propio que ya las use o por su nombre predeterminado.
export async function listCategories(ownerId: string): Promise<Category[]> {
  const mine = new Set((await listPrompts(ownerId)).map((prompt) => prompt.categoryId))
  return (await db.categories.toArray()).filter((category) =>
    category.ownerId ? category.ownerId === ownerId : mine.has(category.id) || isDefaultCategory(category.name),
  )
}

// Mantiene el comportamiento anterior: solo se crean las categorías iniciales si
// la base está vacía, para no reintroducirlas después de que el usuario las borre.
export async function ensureDefaultCategories(names: string[]): Promise<Category[]> {
  // En una transacción: dos llamadas seguidas no deben crearlas dos veces.
  return db.transaction('rw', db.categories, async () => {
    const existing = await db.categories.toArray()
    if (existing.length) return existing
    const created = names.map((name) => ({ id: uid(), name, createdAt: new Date().toISOString() }))
    await db.categories.bulkAdd(created)
    return created
  })
}

export async function getCategory(id: string, ownerId: string): Promise<Category | undefined> {
  const category = await db.categories.get(id)
  if (!category) return
  if (category.ownerId) return category.ownerId === ownerId ? category : undefined
  if (isDefaultCategory(category.name)) return category
  const linked = await db.prompts
    .where('categoryId')
    .equals(id)
    .filter((item) => belongsTo(item, ownerId))
    .first()
  return linked ? category : undefined
}

export async function addCategory(name: string, ownerId: string): Promise<Category> {
  const category: Category = { id: uid(), name, ownerId, createdAt: new Date().toISOString() }
  await db.categories.add(category)
  return category
}

export async function findCategoryByName(name: string, ownerId: string): Promise<Category | undefined> {
  const normalized = name.toLocaleLowerCase()
  for (const item of await db.categories.toArray()) {
    if (item.name.toLocaleLowerCase() === normalized && (await getCategory(item.id, ownerId))) return item
  }
  return undefined
}

export async function listPrompts(ownerId: string): Promise<SavedPrompt[]> {
  return (await db.prompts.toArray()).filter((prompt) => belongsTo(prompt, ownerId))
}

export async function pendingPrompts(ownerId: string): Promise<SavedPrompt[]> {
  return (await listPrompts(ownerId)).filter(
    (prompt) => prompt.syncStatus === 'local' || prompt.syncStatus === 'modified' || !prompt.remoteId,
  )
}

export async function getPrompt(id: string): Promise<SavedPrompt | undefined> {
  return db.prompts.get(id)
}

export async function addPrompt(prompt: SavedPrompt): Promise<SavedPrompt> {
  await db.prompts.add(prompt)
  return prompt
}

export async function putPrompt(prompt: SavedPrompt): Promise<SavedPrompt> {
  await db.prompts.put(prompt)
  return prompt
}

export async function deletePrompt(id: string, ownerId: string): Promise<boolean> {
  const prompt = await db.prompts.get(id)
  if (!prompt || !belongsTo(prompt, ownerId)) return false
  await db.prompts.delete(id)
  return true
}
