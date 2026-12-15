import { describe, expect, it } from 'vitest'
import { templates } from '../../templates'
import { generatePrompt } from '../../generator'
import type { Language } from '../../types'

const template = templates.find((item) => item.id === 'documentary')!
const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']

describe('documental d’investigació', () => {
  it('genera per defecte la pàgina HTML amb mapa real, zones segures i fases', () => {
    const result = generatePrompt(template, { topic: 'Balmis', outputFormat: 'HTML animado' }, 'ca-valencia')
    for (const text of ['Balmis', 'Natural Earth', 'Ken Burns', 'MANIFEST', 'zones segures', 'Recreació', 'Fase 4'])
      expect(result).toContain(text)
    expect(result).not.toContain('guion.json')
  })

  it('genera el guió, el pla de producció i després el vídeo', () => {
    const result = generatePrompt(template, { topic: 'Balmis', outputFormat: 'Guion y plan de producción' }, 'es')
    for (const text of ['guion.json', '.srt', 'CapCut', 'Recreación', 'Fase 4. Genera el vídeo', 'MANIFEST', 'Fase 5'])
      expect(result).toContain(text)
    expect(result).not.toContain('usar la salida «Guion y plan de producción»')
    expect(result).not.toContain('Fase 3. Construye el documental en HTML')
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
