import type { Language } from './types'

// Novedades que se anuncian en la portada (sustituyen a los casos listos para
// usar). Cada una abre su herramienta o sección. Actualizar en cada versión con cambios
// visibles para el profesorado; se muestran las tres primeras, de más reciente
// a más antigua. El historial completo está en el CHANGELOG.
export const newsVersion = '1.17.0'
export const changelogUrl = 'https://git.edutictac.es/Edutictac/edutictac-prompt/src/branch/master/CHANGELOG.md'

export type NewsItem = ({ templateId: string } | { view: 'agents' | 'library' }) & { text: Record<Language, string> }

export const news: NewsItem[] = [
  {
    templateId: 'support-plan',
    text: {
      es: 'Cinco herramientas nuevas: plan de apoyo individual, plan de recuperación, comentarios para familias, debate y tutoría de grupo.',
      'ca-valencia':
        'Cinc eines noves: pla de suport individual, pla de recuperació, comentaris per a famílies, debat i tutoria de grup.',
      ca: 'Cinc eines noves: pla de suport individual, pla de recuperació, comentaris per a famílies, debat i tutoria de grup.',
      en: 'Five new tools: individual support plan, recovery plan, family comments, debate and group tutoring.',
    },
  },
  {
    templateId: 'coloring-page',
    text: {
      es: 'Crea dibujos A4 para colorear con la escena y el nivel de detalle que elijas.',
      'ca-valencia': 'Crea dibuixos A4 per a pintar amb l’escena i el nivell de detall que tries.',
      ca: 'Crea dibuixos A4 per pintar amb l’escena i el nivell de detall que triïs.',
      en: 'Create A4 colouring pages with your chosen scene and level of detail.',
    },
  },
  {
    templateId: 'free',
    text: {
      es: 'Nueva imagen y ayuda para pegar tus prompts en la IA que elijas.',
      'ca-valencia': 'Imatge nova i ajuda per a apegar els prompts en la IA que tries.',
      ca: 'Imatge nova i ajuda per enganxar els prompts a la IA que triïs.',
      en: 'New look and guidance for pasting prompts into your chosen AI tool.',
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
]
