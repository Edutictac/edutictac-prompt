import type { Language } from '../../types'
import { preferredInitialValues, reconcileCurriculum } from './defaultFormat'

// Los valores predeterminados no son trabajo introducido por el usuario.
export function hasDraftContent(
  templateId: string,
  values: Record<string, string>,
  prompt: string,
  language: Language,
) {
  if (prompt.trim()) return true
  const defaults = reconcileCurriculum(preferredInitialValues(templateId, language))
  return [...new Set([...Object.keys(defaults), ...Object.keys(values)])].some(
    (key) => (values[key] || '') !== (defaults[key] || ''),
  )
}
