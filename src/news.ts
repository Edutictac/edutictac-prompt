import type { Language } from './types'

// Novedades que se anuncian en la portada (sustituyen a los casos listos para
// usar). Cada una abre su herramienta o sección. Actualizar en cada versión con cambios
// visibles para el profesorado; se muestran las tres primeras, de más reciente
// a más antigua. El historial completo está en el CHANGELOG.
export const newsVersion = '1.10.3'
export const changelogUrl = 'https://git.edutictac.es/Edutictac/edutictac-prompt/src/branch/master/CHANGELOG.md'

export type NewsItem = ({ templateId: string } | { view: 'agents' | 'library' }) & { text: Record<Language, string> }

export const news: NewsItem[] = [
  {
    templateId: 'scorm',
    text: {
      es: 'Elige el tipo de actividad del paquete SCORM, como en el juego HTML.',
      'ca-valencia': 'Tria el tipus d’activitat del paquet SCORM, com en el joc HTML.',
      ca: 'Tria el tipus d’activitat del paquet SCORM, com en el joc HTML.',
      en: 'Choose the activity type for your SCORM package, as in the HTML game.',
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
  {
    templateId: 'virtual-classroom-review',
    text: {
      es: 'Revisa la claridad, navegación y carga de trabajo de tu aula virtual.',
      'ca-valencia': 'Revisa la claredat, navegació i càrrega de treball de l’aula virtual.',
      ca: 'Revisa la claredat, navegació i càrrega de treball de l’aula virtual.',
      en: 'Review clarity, navigation and workload in your virtual classroom.',
    },
  },
  {
    templateId: 'ai-literacy-activity',
    text: {
      es: 'Prepara una actividad para contrastar respuestas y reflexionar sobre el uso crítico de la IA.',
      'ca-valencia': 'Prepara una activitat per a contrastar respostes i reflexionar sobre l’ús crític de la IA.',
      ca: 'Prepara una activitat per contrastar respostes i reflexionar sobre l’ús crític de la IA.',
      en: 'Plan an activity to verify responses and reflect on critical AI use.',
    },
  },
]
