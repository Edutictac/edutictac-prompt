import type { Language } from './types'

// Novedades que se anuncian en la portada (sustituyen a los casos listos para
// usar). Cada una abre su herramienta o sección. Actualizar en cada versión con cambios
// visibles para el profesorado; se muestran las tres primeras, de más reciente
// a más antigua. El historial completo está en el CHANGELOG.
export const newsVersion = '1.20.0'
export const changelogUrl = 'https://git.edutictac.es/Edutictac/edutictac-prompt/src/branch/master/CHANGELOG.md'

export type NewsItem = ({ templateId: string } | { view: 'agents' | 'library' }) & { text: Record<Language, string> }

export const news: NewsItem[] = [
  {
    templateId: 'word-search',
    text: {
      es: 'Diez actividades nuevas (sopa de letras, crucigrama, emparejar, cálculo…) y el botón «Usar en EduCrea» para montarlas como ficha o actividad para Aules.',
      'ca-valencia':
        'Deu activitats noves (sopa de lletres, mots encreuats, aparellar, càlcul…) i el botó «Usar en EduCrea» per a muntar-les com a fitxa o activitat per a Aules.',
      ca: 'Deu activitats noves (sopa de lletres, mots encreuats, aparellar, càlcul…) i el botó «Usa en EduCrea» per muntar-les com a fitxa o activitat per a Aules.',
      en: 'Ten new activities (word search, crossword, matching, calculation…) and the “Use in EduCrea” button to build them as a worksheet or an activity for Aules.',
    },
  },
  {
    templateId: 'documentary',
    text: {
      es: 'Documental de investigación: un mapa real, imágenes clavadas y narración, como página animada o como guion para montarlo en clase.',
      'ca-valencia':
        'Documental d’investigació: un mapa real, imatges clavades i narració, com a pàgina animada o com a guió per a muntar-lo a classe.',
      ca: 'Documental d’investigació: un mapa real, imatges clavades i narració, com a pàgina animada o com a guió per muntar-lo a classe.',
      en: 'Investigation-board documentary: a real map, pinned images and narration, as an animated page or as a script to edit in class.',
    },
  },
  {
    view: 'library',
    text: {
      es: 'Banco de prompts del centro: si tu centro participa en la formación de IA, comparte tus prompts con el profesorado y copia los suyos.',
      'ca-valencia':
        'Banc de prompts del centre: si el teu centre participa en la formació d’IA, compartix els teus prompts amb el professorat i copia els seus.',
      ca: 'Banc de prompts del centre: si el teu centre participa en la formació d’IA, comparteix els teus prompts amb el professorat i copia els seus.',
      en: 'School prompt bank: if your school takes part in the AI training, share your prompts with colleagues and copy theirs.',
    },
  },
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
]
