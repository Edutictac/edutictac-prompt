import { translations } from '../locales'

const keys = ['planning', 'assessment', 'activities', 'digital']

export const defaultCategories = (texts: Record<string, string>) => keys.map((key) => texts[key])

// Las categorías iniciales se crean en la lengua del momento y se conservan al
// cambiarla: se reconocen por su nombre en cualquiera de las lenguas.
const names = new Set(Object.values(translations).flatMap(defaultCategories))
export const isDefaultCategory = (name: string) => names.has(name)
