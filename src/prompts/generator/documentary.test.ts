import { describe, expect, it } from 'vitest'
import { templates } from '../../templates'
import { generatePrompt } from '../../generator'
import type { Language } from '../../types'

const template = templates.find((item) => item.id === 'documentary')!
const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']

describe('documental d’investigació', () => {
  it('genera per defecte la pàgina HTML amb mapa real, zones segures i fases', () => {
    const result = generatePrompt(template, { topic: 'Enigma', outputFormat: 'HTML animado' }, 'ca-valencia')
    for (const text of ['Enigma', 'Natural Earth', 'Ken Burns', 'MANIFEST', 'zones segures', 'Recreació', 'Fase 4'])
      expect(result).toContain(text)
    expect(result).not.toContain('guion.json')
  })

  it('genera el guió i el pla de producció amb guion.json i .srt', () => {
    const result = generatePrompt(template, { topic: 'Enigma', outputFormat: 'Guion y plan de producción' }, 'es')
    for (const text of ['guion.json', '.srt', 'CapCut', 'Recreación']) expect(result).toContain(text)
    expect(result).not.toContain('MANIFEST')
  })

  it('afig rols i rúbrica només quan el crea l’alumnat', () => {
    const teacher = generatePrompt(template, { docCreator: 'Lo presenta el docente' }, 'es')
    const students = generatePrompt(template, { docCreator: 'Lo crea el alumnado' }, 'es')
    expect(teacher).not.toContain('Proyecto del alumnado')
    expect(students).toContain('Proyecto del alumnado')
  })

  it.each(languages)('no deixa buits en %s', (language) => {
    const result = generatePrompt(template, {}, language)
    expect(result).not.toContain('undefined')
    expect(result).not.toContain('TODO')
  })
})
