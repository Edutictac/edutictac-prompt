import { describe, expect, it } from 'vitest'
import { templates } from '../../templates'
import { generatePrompt } from './index'
import { supportTemplateIds } from './educationalSupport'
import type { Language } from '../../types'

const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']

describe('herramientas de apoyo al profesorado', () => {
  it.each(supportTemplateIds)('%s existe y genera un prompt sin huecos en todos los idiomas', (id) => {
    const template = templates.find((item) => item.id === id)
    expect(template).toBeDefined()
    for (const language of languages) {
      const result = generatePrompt(template!, { topic: 'Tema de prueba' }, language)
      expect(result).not.toContain('undefined')
      expect(result).toContain('Tema de prueba')
    }
  })

  it('el plan de apoyo no diagnostica y pide revisión humana', () => {
    const result = generatePrompt(
      templates.find((item) => item.id === 'support-plan')!,
      {},
      'es',
    )
    expect(result).toContain('No diagnostiques')
    expect(result).toContain('deben revisar')
  })
})
