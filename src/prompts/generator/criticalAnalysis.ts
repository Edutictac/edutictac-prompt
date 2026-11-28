import type { Language } from '../../types'

// Análisis crítico de un contenido (noticia, respuesta de una IA, publicación,
// imagen o vídeo descritos, material didáctico). Idea tomada de la estrategia
// «revisar críticamente» del curso «Uso crítico de la IA» del INTEF (CC BY-SA);
// los textos están redactados de nuevo.
export const CLASSROOM_PURPOSE = 'Actividad para que el alumnado detecte si es fiable'
// Nombre de la 1.6.0, que aún puede llegar en prompts guardados o enlaces compartidos.
const LEGACY_CLASSROOM_PURPOSE = 'Convertirlo en una actividad de verificación para el alumnado'
export const isClassroomPurpose = (value?: string) => value === CLASSROOM_PURPOSE || value === LEGACY_CLASSROOM_PURPOSE

const texts: Record<
  Language,
  { intro: (type: string, topic: string) => string; review: string; classroom: string; common: string }
> = {
  es: {
    intro: (type, topic) =>
      `Analiza con espíritu crítico el contenido aportado${type ? ` (${type})` : ''}${topic ? ` sobre ${topic}` : ''}.`,
    review:
      'Prepara un informe para la persona docente que vaya a usarlo en clase: resumen de lo que afirma; afirmaciones que habría que comprobar, con el motivo; posibles errores, datos sin fuente, sesgos, lenguaje manipulador o señales de generación o edición artificial; qué partes se pueden usar tal como están, cuáles conviene corregir y cuáles descartar; y cómo comprobar cada punto (tipo de fuente fiable que consultar, búsqueda inversa de imágenes, contraste con otras fuentes).',
    classroom:
      'Convierte el contenido en una actividad de verificación para el alumnado del nivel indicado: entre seis y ocho señales de alerta que el alumnado debe buscar, explicadas con lenguaje adecuado a su edad; dos actividades de verificación concretas y realizables en clase (por ejemplo, contrastar con dos fuentes o rastrear el origen de una imagen); preguntas para justificar sus conclusiones; y un apartado separado para la persona docente con las respuestas esperadas y los puntos que no se pueden confirmar.',
    common:
      'Distingue con claridad lo que está comprobado, lo que es dudoso y lo que no puedes verificar. No inventes fuentes, datos, enlaces ni autorías: si necesitas una fuente, indica el tipo de fuente que hay que consultar. Si el contenido falta o está incompleto, pídelo antes de continuar.',
  },
  'ca-valencia': {
    intro: (type, topic) =>
      `Analitza amb esperit crític el contingut aportat${type ? ` (${type})` : ''}${topic ? ` sobre ${topic}` : ''}.`,
    review:
      'Prepara un informe per al docent que l’haja d’usar a classe: resum del que afirma; afirmacions que caldria comprovar, amb el motiu; possibles errors, dades sense font, biaixos, llenguatge manipulador o senyals de generació o edició artificial; quines parts es poden usar tal com estan, quines convé corregir i quines descartar; i com comprovar cada punt (tipus de font fiable que cal consultar, cerca inversa d’imatges, contrast amb altres fonts).',
    classroom:
      'Convertix el contingut en una activitat de verificació per a l’alumnat del nivell indicat: entre sis i huit senyals d’alerta que l’alumnat ha de buscar, explicats amb un llenguatge adequat a la seua edat; dues activitats de verificació concretes i realitzables a classe (per exemple, contrastar amb dues fonts o rastrejar l’origen d’una imatge); preguntes per a justificar les conclusions; i un apartat separat per al docent amb les respostes esperades i els punts que no es poden confirmar.',
    common:
      'Distingix amb claredat el que està comprovat, el que és dubtós i el que no pots verificar. No inventes fonts, dades, enllaços ni autories: si necessites una font, indica el tipus de font que cal consultar. Si el contingut falta o està incomplet, demana’l abans de continuar.',
  },
  ca: {
    intro: (type, topic) =>
      `Analitza amb esperit crític el contingut aportat${type ? ` (${type})` : ''}${topic ? ` sobre ${topic}` : ''}.`,
    review:
      'Prepara un informe per al docent que l’hagi de fer servir a classe: resum del que afirma; afirmacions que caldria comprovar, amb el motiu; possibles errors, dades sense font, biaixos, llenguatge manipulador o senyals de generació o edició artificial; quines parts es poden fer servir tal com estan, quines convé corregir i quines descartar; i com comprovar cada punt (tipus de font fiable que cal consultar, cerca inversa d’imatges, contrast amb altres fonts).',
    classroom:
      'Converteix el contingut en una activitat de verificació per a l’alumnat del nivell indicat: entre sis i vuit senyals d’alerta que l’alumnat ha de buscar, explicats amb un llenguatge adequat a la seva edat; dues activitats de verificació concretes i realitzables a classe (per exemple, contrastar amb dues fonts o rastrejar l’origen d’una imatge); preguntes per justificar les conclusions; i un apartat separat per al docent amb les respostes esperades i els punts que no es poden confirmar.',
    common:
      'Distingeix amb claredat el que està comprovat, el que és dubtós i el que no pots verificar. No inventis fonts, dades, enllaços ni autories: si necessites una font, indica el tipus de font que cal consultar. Si el contingut falta o està incomplet, demana’l abans de continuar.',
  },
  en: {
    intro: (type, topic) =>
      `Critically analyse the content provided${type ? ` (${type})` : ''}${topic ? ` on ${topic}` : ''}.`,
    review:
      'Prepare a report for the teacher who will use it in class: a summary of what it claims; claims that should be checked, with the reason; possible errors, unsourced data, bias, manipulative language or signs of artificial generation or editing; which parts can be used as they are, which should be corrected and which should be discarded; and how to check each point (type of reliable source to consult, reverse image search, comparison with other sources).',
    classroom:
      'Turn the content into a fact-checking activity for learners at the stated level: six to eight red flags for learners to look for, explained in age-appropriate language; two concrete verification activities that can be done in class (for example, comparing with two sources or tracing where an image comes from); questions so learners justify their conclusions; and a separate section for the teacher with expected answers and the points that cannot be confirmed.',
    common:
      'Clearly separate what is verified, what is doubtful and what you cannot verify. Do not invent sources, data, links or authorship: if a source is needed, state the type of source to consult. If the content is missing or incomplete, ask for it before continuing.',
  },
}

export function criticalAnalysisTask(
  language: Language,
  value: (key: string) => string,
  raw: Record<string, string>,
): string {
  const text = texts[language]
  const purpose = isClassroomPurpose(raw.analysisPurpose) ? text.classroom : text.review
  return `${text.intro(value('contentType'), value('topic'))} ${purpose} ${text.common}`
}
