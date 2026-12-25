import { describe, expect, it } from 'vitest'
import { templates } from './templates'
import {
  EDUCEREA_URL,
  eduCreaHandoffUrl,
  eduCreaLanguage,
  eduCreaLevel,
  eduCreaMeta,
  eduCreaNewProjectUrl,
  eduCreaPromptUrl,
  encodePromptPayload,
} from './integrations'

async function decode(payload: string): Promise<string> {
  const [kind, data] = payload.split('.', 2)
  const base64 = data
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .padEnd(data.length + ((4 - (data.length % 4)) % 4), '=')
  const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0))
  if (kind === 'z') {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))
    return new TextDecoder().decode(await new Response(stream).arrayBuffer())
  }
  return new TextDecoder().decode(bytes)
}

describe('EduCrea bridge', () => {
  it('opens the guided creation with the bridge marker', () => {
    expect(eduCreaNewProjectUrl()).toBe('https://crea.edutictac.es/projects?nuevo=1&desde=eduprompt')
  })

  it('accepts a configured base URL and trims trailing slashes', () => {
    expect(eduCreaNewProjectUrl('https://beta.example.org/')).toBe(
      'https://beta.example.org/projects?nuevo=1&desde=eduprompt',
    )
  })

  it('exposes the production URL by default', () => {
    expect(EDUCEREA_URL).toBe('https://crea.edutictac.es')
  })

  it('builds the direct handoff URL with the prompt in the fragment', () => {
    expect(eduCreaHandoffUrl('z.abc')).toBe('https://crea.edutictac.es/eduprompt#encargo=z.abc')
  })

  it('sends the Prompt template so EduCrea can propose the matching product', () => {
    expect(eduCreaHandoffUrl('z.abc', 'learning-situation')).toBe(
      'https://crea.edutictac.es/eduprompt#encargo=z.abc&plantilla=learning-situation',
    )
  })

  it('includes the template in the direct URL', async () => {
    const url = await eduCreaPromptUrl('Encargo de prueba', 'learning-situation')
    expect(url).toContain('#encargo=')
    expect(url).toContain('&plantilla=learning-situation')
  })

  it('sends the language and level in EduCrea terms', async () => {
    const url = await eduCreaPromptUrl('Encargo', 'learning-situation', undefined, {
      language: 'ca-valencia',
      level: 'ESO',
    })
    expect(url).toContain('&plantilla=learning-situation')
    expect(url).toContain('&idioma=va')
    expect(url).toContain('&nivel=secundaria')
  })

  it('maps Prompt languages and levels, dropping empty or unknown values', () => {
    expect(eduCreaLanguage('ca-valencia')).toBe('va')
    expect(eduCreaLanguage('ca')).toBe('ca')
    expect(eduCreaLanguage('es')).toBe('es')
    expect(eduCreaLanguage('xx')).toBe('')
    expect(eduCreaLevel('Infantil')).toBe('infantil')
    expect(eduCreaLevel('Primaria')).toBe('primaria')
    expect(eduCreaLevel('ESO')).toBe('secundaria')
    expect(eduCreaLevel('Bachillerato')).toBe('bachillerato')
    expect(eduCreaLevel('FP')).toBe('fp')
    expect(eduCreaLevel('Educación de personas adultas')).toBe('otros')
    expect(eduCreaLevel('')).toBe('')
  })

  it('encodes a prompt and round-trips it', async () => {
    const text = 'Encargo de prueba con tildes: programación, evaluación y acción.'
    const payload = await encodePromptPayload(text)
    expect(payload).toMatch(/^[zr]\.[A-Za-z0-9_-]+$/)
    await expect(decode(payload!)).resolves.toBe(text)
  })

  it('returns null when the payload would be too long', async () => {
    const original = globalThis.CompressionStream
    const text = 'x'.repeat(80_000)
    globalThis.CompressionStream = undefined as unknown as typeof CompressionStream
    try {
      await expect(encodePromptPayload(text)).resolves.toBeNull()
    } finally {
      globalThis.CompressionStream = original
    }
  })

  it('reconoce todos los niveles que ofrecen las plantillas', () => {
    const levels = new Set(
      templates.flatMap((template) => template.fields.find((field) => field.id === 'level')?.options || []),
    )
    expect([...levels].filter((level) => !eduCreaLevel(level))).toEqual([])
  })

  it('sends the operations and the exercise types chosen in the form', async () => {
    const calc = eduCreaMeta('calculation-worksheet', { calcOperations: 'Sumas · Divisiones', itemCount: '20' }, 'es')
    const calcUrl = await eduCreaPromptUrl('Encargo', 'calculation-worksheet', undefined, calc)
    expect(new URLSearchParams(new URL(calcUrl!).hash.slice(1)).get('opciones')).toBe('add,div')
    expect(new URLSearchParams(new URL(calcUrl!).hash.slice(1)).get('cantidad')).toBe('20')
    const battery = eduCreaMeta('exercise-battery', { activityType: 'Completar huecos', itemCount: '10' }, 'es')
    const batteryUrl = await eduCreaPromptUrl('Encargo', 'exercise-battery', undefined, battery)
    expect(batteryUrl).toMatch(/&opciones=gap$/)
    const other = await eduCreaPromptUrl('Encargo', 'rubric', undefined, eduCreaMeta('rubric', { level: 'ESO' }, 'es'))
    expect(other).not.toContain('opciones')
  })
})
