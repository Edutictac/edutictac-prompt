// Preferencias de usuario que se guardan en la cuenta de EduTicTac.
// Solo los cambios hechos por la persona disparan este evento; los valores que
// llegan de la cuenta se aplican sin volver a enviarse.
export const preferenceNames = [
  'defaultOutputFormat',
  'defaultCurriculum',
  'preferredAi',
  'visibleAiButtons',
  'language',
  'theme',
] as const
export type PreferenceName = (typeof preferenceNames)[number]
export type PreferenceValues = Partial<Record<PreferenceName, string>>

export const preferenceChangeEvent = 'prompt:preference-change'

export function notifyPreferenceChange(name: PreferenceName, value: string) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(preferenceChangeEvent, { detail: { name, value } }))
}
