import { describe, expect, it } from 'vitest'
import { templates } from '../../templates'
import { generatePrompt } from './index'
import type { Language } from '../../types'

const template = (id: string) => templates.find((item) => item.id === id)!
const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']

describe('análisis del grupo y reflexión docente', () => {
  it.each(languages)('incluye las observaciones en las dos herramientas (%s)', (language) => {
    for (const id of ['group-error-analysis', 'unit-reflection']) {
      const item = template(id)
      expect(item.fields.some((field) => field.id === 'sourceText')).toBe(true)
      expect(generatePrompt(item, { topic: 'Test topic', sourceText: 'Evidence 12/18' }, language)).toContain(
        'Evidence 12/18',
      )
    }
  })

  it.each(['written-test', 'multiple-choice'])('añade versiones A/B solo cuando se solicitan (%s)', (id) => {
    const item = template(id)
    expect(item.fields.some((field) => field.id === 'testVersions')).toBe(true)
    expect(generatePrompt(item, {}, 'es')).not.toContain('dos versiones A y B equivalentes')
    expect(generatePrompt(item, { testVersions: 'Sí' }, 'es')).toContain('dos versiones A y B equivalentes')
  })
})
