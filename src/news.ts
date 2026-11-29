import type { Language } from './types'

// Novedades que se anuncian en la portada (sustituyen a los casos listos para
// usar). Cada una abre su herramienta o sección. Actualizar en cada versión con cambios
// visibles para el profesorado; se muestran las tres primeras, de más reciente
// a más antigua. El historial completo está en el CHANGELOG.
export const newsVersion = '1.8.0'
export const changelogUrl = 'https://git.edutictac.es/Edutictac/edutictac-prompt/src/branch/master/CHANGELOG.md'

export type NewsItem = ({ templateId: string } | { view: 'agents' | 'library' }) & { text: Record<Language, string> }

export const news: NewsItem[] = [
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
  {
    templateId: 'group-error-analysis',
    text: {
      es: 'Analiza errores frecuentes del grupo y prepara actividades de refuerzo y una comprobación posterior.',
      'ca-valencia': 'Analitza errors freqüents del grup i prepara activitats de reforç i una comprovació posterior.',
      ca: 'Analitza errors freqüents del grup i prepara activitats de reforç i una comprovació posterior.',
      en: 'Analyse common group errors and plan targeted practice and a follow-up check.',
    },
  },
  {
    templateId: 'unit-reflection',
    text: {
      es: 'Reflexiona sobre una unidad terminada y concreta mejoras. Las pruebas escritas y tipo test también ofrecen versiones A y B.',
      'ca-valencia':
        'Reflexiona sobre una unitat acabada i concreta millores. Les proves escrites i tipus test també oferixen versions A i B.',
      ca: 'Reflexiona sobre una unitat acabada i concreta millores. Les proves escrites i de tipus test també ofereixen versions A i B.',
      en: 'Reflect on a completed unit and plan improvements. Written and multiple-choice tests now offer A and B versions.',
    },
  },
  {
    templateId: 'three-levels',
    text: {
      es: 'Adapta una actividad con los apoyos y versiones que necesites, manteniendo el objetivo de aprendizaje.',
      'ca-valencia':
        'Adapta una activitat amb els suports i les versions que necessites, mantenint l’objectiu d’aprenentatge.',
      ca: 'Adapta una activitat amb els suports i les versions que necessitis, mantenint l’objectiu d’aprenentatge.',
      en: 'Adapt an activity with the supports and versions you need while keeping its learning objective.',
    },
  },
  {
    view: 'library',
    text: {
      es: 'Filtra tu biblioteca, edita los datos y marca favoritos; comprueba qué prompts están sincronizados.',
      'ca-valencia':
        'Filtra la biblioteca, edita les dades i marca favorits; comprova quins prompts estan sincronitzats.',
      ca: 'Filtra la biblioteca, edita les dades i marca preferits; comprova quins prompts estan sincronitzats.',
      en: 'Filter your library, edit details and mark favorites; check which prompts are synced.',
    },
  },
]
