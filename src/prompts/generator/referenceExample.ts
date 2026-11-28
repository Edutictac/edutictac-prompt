import type { Language } from '../../types'

// Ejemplo de lo que el docente considera aceptable: orienta nivel, tono y
// estructura sin que la IA lo copie ni reutilice sus datos.
const texts: Record<Language, { title: string; note: string }> = {
  es: {
    title: 'Ejemplo de referencia',
    note: 'Usa este ejemplo solo como modelo del nivel, el tono, la extensión y la estructura que espero. No lo copies ni reutilices sus datos, nombres o contenidos si no forman parte de la tarea; crea un resultado nuevo y adaptado a lo indicado.',
  },
  'ca-valencia': {
    title: 'Exemple de referència',
    note: 'Usa este exemple només com a model del nivell, el to, l’extensió i l’estructura que espere. No el copies ni reutilitzes les seues dades, noms o continguts si no formen part de la tasca; crea un resultat nou i adaptat al que s’ha indicat.',
  },
  ca: {
    title: 'Exemple de referència',
    note: 'Fes servir aquest exemple només com a model del nivell, el to, l’extensió i l’estructura que espero. No el copiïs ni en reutilitzis les dades, els noms o els continguts si no formen part de la tasca; crea un resultat nou i adaptat al que s’ha indicat.',
  },
  en: {
    title: 'Reference example',
    note: 'Use this example only as a model of the level, tone, length and structure I expect. Do not copy it or reuse its data, names or content unless they are part of the task; create a new result adapted to the instructions.',
  },
}

export function referenceExampleSection(example: string, language: Language): string {
  const text = texts[language]
  return `## ${text.title}\n${example}\n${text.note}`
}
