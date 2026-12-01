import { describe, expect, it } from 'vitest'
import { generatePrompt } from '../../generator'
import { templates } from '../../templates'
import type { Language } from '../../types'
import { CLASSROOM_PURPOSE } from './criticalAnalysis'

const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']
const byId = (id: string) => templates.find((item) => item.id === id)!

describe('ficha editable con imágenes', () => {
  it.each(languages)('incluye la alternativa de subir imágenes solo para DOCX en %s', (language) => {
    const plain = generatePrompt(byId('worksheet'), { topic: 'Agua', outputFormat: 'Texto' }, language)
    const docx = generatePrompt(byId('worksheet'), { topic: 'Agua', outputFormat: 'DOCX' }, language)
    const upload =
      language === 'es' ? 'suba al chat' : language === 'en' ? 'upload the images to the chat' : 'puge al xat'
    expect(docx).toContain(upload)
    expect(docx).toContain('Microsoft Copilot')
    expect(plain).not.toContain(upload)
  })
})

describe('ejemplo de referencia', () => {
  it('se ofrece en todas las herramientas salvo el asistente de prompts', () => {
    for (const template of templates)
      expect(template.fields.some((field) => field.id === 'referenceExample')).toBe(template.id !== 'prompt-coach')
  })

  it.each(languages)('añade el ejemplo y pide no copiarlo en %s', (language) => {
    const plain = generatePrompt(byId('worksheet'), { topic: 'El agua' }, language)
    const prompt = generatePrompt(byId('worksheet'), { topic: 'El agua', referenceExample: 'MODELO-DOCENTE' }, language)
    expect(prompt).toContain('MODELO-DOCENTE')
    expect(prompt.length - plain.length).toBeGreaterThan(150)
  })
})

describe('el alumnado empieza sin IA', () => {
  it('solo aparece en planificación y actividades', () => {
    for (const template of templates) {
      const has = template.fields.some((field) => field.id === 'studentAgency')
      const planning = ['learning-situation', 'lesson', 'sequence', 'learning-stations'].includes(template.id)
      expect(has).toBe(planning || template.category === 'activities')
    }
  })

  it.each(languages)('organiza las tres fases en %s', (language) => {
    const plain = generatePrompt(byId('lesson'), { topic: 'La fotosíntesis' }, language)
    const prompt = generatePrompt(byId('lesson'), { topic: 'La fotosíntesis', studentAgency: 'Sí' }, language)
    expect(plain).not.toContain('3)')
    expect(prompt).toContain('1)')
    expect(prompt).toContain('3)')
  })
})

describe('análisis crítico de un contenido', () => {
  const template = byId('critical-analysis')

  it.each(languages)('distingue revisión docente y actividad de verificación en %s', (language) => {
    const review = generatePrompt(template, { sourceText: 'TEXTO-DUDOSO' }, language)
    const classroom = generatePrompt(
      template,
      { sourceText: 'TEXTO-DUDOSO', analysisPurpose: CLASSROOM_PURPOSE },
      language,
    )
    expect(review).toContain('TEXTO-DUDOSO')
    expect(classroom).toContain('TEXTO-DUDOSO')
    expect(review).not.toEqual(classroom)
    const legacy = generatePrompt(
      template,
      { sourceText: 'TEXTO-DUDOSO', analysisPurpose: 'Convertirlo en una actividad de verificación para el alumnado' },
      language,
    )
    expect(legacy).toEqual(classroom)
    expect(classroom).toMatch(
      language === 'en' ? /six to eight/ : language === 'es' ? /seis y ocho/ : /sis i (huit|vuit)/,
    )
  })
})
