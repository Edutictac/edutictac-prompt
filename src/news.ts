import type { Language } from './types'

// Novedades que se anuncian en la portada (sustituyen a los casos listos para
// usar). Cada una abre su herramienta o sección. Actualizar en cada versión con cambios
// visibles para el profesorado; se muestran las tres primeras, de más reciente
// a más antigua. El historial completo está en el CHANGELOG.
export const newsVersion = '1.14.0'
export const changelogUrl = 'https://git.edutictac.es/Edutictac/edutictac-prompt/src/branch/master/CHANGELOG.md'

export type NewsItem = ({ templateId: string } | { view: 'agents' | 'library' }) & { text: Record<Language, string> }

export const news: NewsItem[] = [
  {
    templateId: 'free',
    text: {
      es: 'Copilot te recuerda que debes pegar el prompt; puedes desactivar el aviso.',
      'ca-valencia': 'Copilot et recorda que has d’apegar el prompt; pots desactivar l’avís.',
      ca: 'Copilot et recorda que has d’enganxar el prompt; pots desactivar l’avís.',
      en: 'Copilot reminds you to paste the prompt; you can turn the notice off.',
    },
  },
  {
    templateId: 'scorm',
    text: {
      es: 'Elige el tipo de actividad SCORM y prepara su nota y progreso para Moodle y Aules.',
      'ca-valencia': 'Tria el tipus d’activitat SCORM i prepara la nota i el progrés per a Moodle i Aules.',
      ca: 'Tria el tipus d’activitat SCORM i prepara la nota i el progrés per a Moodle i Aules.',
      en: 'Choose a SCORM activity type and prepare its grade and progress for Moodle and Aules.',
    },
  },
  {
    templateId: 'prompt-coach',
    text: {
      es: 'Protege tu borrador: confirma antes de cargar un ejemplo o salir del formulario.',
      'ca-valencia': 'Protegix l’esborrany: confirma abans de carregar un exemple o eixir del formulari.',
      ca: 'Protegeix l’esborrany: confirma abans de carregar un exemple o sortir del formulari.',
      en: 'Protect your draft: confirm before loading an example or leaving the form.',
    },
  },
  {
    templateId: 'expression-options',
    text: {
      es: 'Propón alternativas para demostrar los mismos aprendizajes con criterios comunes.',
      'ca-valencia': 'Proposa alternatives per a demostrar els mateixos aprenentatges amb criteris comuns.',
      ca: 'Proposa alternatives per demostrar els mateixos aprenentatges amb criteris comuns.',
      en: 'Suggest alternative ways to demonstrate the same learning against common criteria.',
    },
  },
]
