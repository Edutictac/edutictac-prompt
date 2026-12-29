import { describe, expect, it } from 'vitest'
import { templates } from '../../templates'
import { generatePrompt } from '../../generator'
import type { Language } from '../../types'
import { deliverableIds, deliverablesFor } from './deliverables'

const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']
const template = (id: string) => templates.find((item) => item.id === id)!
const bullets = (text: string) => text.split('\n').filter((line) => line.startsWith('- ')).length

describe('contenido que debe tener la respuesta', () => {
  it('existe para plantillas reales y con los mismos puntos en los cuatro idiomas', () => {
    for (const id of deliverableIds) {
      expect(template(id), id).toBeDefined()
      const counts = languages.map((language) => bullets(deliverablesFor(id, language)))
      expect(counts[0], id).toBeGreaterThan(2)
      expect(new Set(counts).size, id).toBe(1)
    }
  })

  it('da un encargo propio a cada herramienta de planificación y actividades', () => {
    for (const language of languages) {
      const tasks = ['learning-situation', 'lesson', 'sequence', 'competency-activity', 'project', 'challenge'].map(
        (id) => generatePrompt(template(id), { topic: 'TEMA' }, language).match(/^.* TEMA\.$/m)?.[0],
      )
      expect(tasks).not.toContain(undefined)
      expect(new Set(tasks).size).toBe(tasks.length)
    }
  })

  it('conserva el tema aunque se escriba un encargo propio', () => {
    for (const id of ['student-tutor', 'analogies'])
      for (const language of languages) {
        const prompt = generatePrompt(template(id), { topic: 'TEMA', task: 'ENCARGO' }, language)
        expect(prompt).toContain('TEMA')
        expect(prompt).toContain('ENCARGO')
      }
  })

  it('redacta bien el rol con materia, etapa y curso', () => {
    const role = (values: Record<string, string>, language: Language) =>
      generatePrompt(template('lesson'), values, language).split('\n')[1]
    expect(role({ subject: 'Matemáticas' }, 'es')).toBe('Actúa como docente especialista en Matemáticas.')
    expect(role({ subject: 'Matemáticas', level: 'ESO', course: '2.º' }, 'es')).toBe(
      'Actúa como docente especialista en Matemáticas de ESO (2.º).',
    )
    expect(role({ subject: 'Matemàtiques', level: 'ESO', course: '2n d’ESO' }, 'ca-valencia')).toBe(
      'Actua com a docent especialista en Matemàtiques de 2n d’ESO.',
    )
    expect(role({ subject: 'Matemàtiques', level: 'ESO' }, 'ca-valencia')).toBe(
      'Actua com a docent especialista en Matemàtiques d’ESO.',
    )
    expect(role({}, 'es')).toBe(
      'Actúa como docente especialista en educación y diseño de actividades para alumnado de la etapa indicada.',
    )
  })

  it('contrae la preposición y el artículo', () => {
    const product = (activity: string, language: Language) =>
      generatePrompt(template('product'), { activity }, language)
    expect(product('el cartel', 'es')).toContain('el producto final del cartel.')
    expect(product('El Quijote ilustrado', 'es')).toContain('el producto final de El Quijote ilustrado.')
    expect(product('els cartells', 'ca-valencia')).toContain('el producte final dels cartells.')
    expect(generatePrompt(template('portfolio'), {}, 'ca')).toContain('per al tema indicat.')
  })

  it('no pide revisar niveles ni versiones donde no los hay', () => {
    const levels = 'niveles de desempeño'
    for (const id of ['checklist', 'written-test', 'feedback', 'portfolio', 'systematic-observation'])
      expect(generatePrompt(template(id), {}, 'es'), id).not.toContain(levels)
    expect(generatePrompt(template('rating-scale'), {}, 'es')).toContain(levels)
    expect(generatePrompt(template('bias-check'), {}, 'es')).not.toContain('todas las versiones')
  })

  it('pide responder en valenciano solo en esa variante y no en los prompts de imagen', () => {
    const line = 'Respon en valencià, amb les formes valencianes'
    expect(generatePrompt(template('lesson'), {}, 'ca-valencia')).toContain(line)
    for (const language of ['es', 'ca', 'en'] as Language[])
      expect(generatePrompt(template('lesson'), {}, language)).not.toContain(line)
    expect(generatePrompt(template('infographic'), { aiTool: 'Midjourney' }, 'ca-valencia')).not.toContain(line)
  })

  it('en la evaluación de producto pide rúbrica con niveles cuando se pone nota', () => {
    expect(generatePrompt(template('product'), {}, 'es')).toContain('Una rúbrica con niveles descritos si')
    expect(generatePrompt(template('product'), {}, 'ca-valencia')).toContain('Una rúbrica amb nivells descrits si')
  })

  it('en H5P pide los textos para el editor, no un archivo', () => {
    const closing: Record<Language, string> = {
      es: 'listos para copiarlos y pegarlos',
      'ca-valencia': 'preparats per a copiar-los i apegar-los',
      ca: 'a punt per copiar-los i enganxar-los',
      en: 'ready to copy and paste',
    }
    for (const language of languages) {
      const format = generatePrompt(template('h5p'), { outputFormat: 'H5P' }, language).split('\n## ').at(-1)
      expect(format).toContain(closing[language])
      expect(format).not.toMatch(/ (en|in) H5P\./)
    }
  })

  it('con Midjourney o Canva pide solo el prompt, sin encargar la imagen ni otros textos', () => {
    for (const id of ['scientific-illustration', 'infographic'])
      for (const aiTool of ['Midjourney', 'Canva']) {
        const prompt = generatePrompt(template(id), { aiTool, outputFormat: 'Texto' }, 'es')
        expect(prompt).toContain('No generes la imagen')
        expect(prompt).not.toContain('Genera la imagen y entrega')
        expect(prompt).not.toContain('La respuesta debe incluir')
      }
  })

  it('en las plantillas de imagen pide la imagen aunque el formato sea de texto', () => {
    for (const id of ['scientific-illustration', 'infographic'])
      expect(generatePrompt(template(id), { outputFormat: 'Markdown' }, 'es')).toContain('Genera la imagen y entrega')
  })
})
