import { describe, expect, it } from 'vitest'
import { templates } from '../../templates'
import { generatePrompt } from './index'
import type { Language } from '../../types'

const prompt = (id: string, language: Language, values: Record<string, string>) =>
  generatePrompt(
    templates.find((item) => item.id === id)!,
    values,
    language,
  )

describe('herramientas para inclusión, aula virtual y uso crítico de IA', () => {
  it('conserva actividad y criterios para proponer alternativas evaluables', () => {
    const result = prompt('expression-options', 'es', {
      activity: 'Exposición oral',
      criteria: 'Justificar con evidencias',
    })
    expect(result).toContain('Exposición oral')
    expect(result).toContain('Justificar con evidencias')
    expect(result).toContain('comprueba la equivalencia')
  })
  it('limita la revisión del aula a la información disponible', () => {
    const result = prompt('virtual-classroom-review', 'es', { sourceText: 'Diez PDF sin indicaciones' })
    expect(result).toContain('Diez PDF sin indicaciones')
    expect(result).toContain('No afirmes haber accedido')
  })
  it('incluye verificación y alternativa sin conexión en todos los idiomas', () => {
    for (const language of ['es', 'ca-valencia', 'ca', 'en'] as Language[]) {
      const result = prompt('ai-literacy-activity', language, { topic: 'Ecosystems' })
      expect(result).toContain('Ecosystems')
      expect(result).toMatch(/verifica|verify/i)
      expect(result).toMatch(/sin conexión|sense connexió|offline/i)
    }
  })
})
