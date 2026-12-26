import type { Language } from '../../../types'

export type ReviewType =
  | 'generic'
  | 'assessment'
  | 'adaptation'
  | 'communication'
  | 'document'
  | 'video'
  | 'evidence'
  | 'text'
  | 'image'
  | 'dialogue'
export const reviewTypes: Record<string, ReviewType> = {
  'explainer-video': 'video',
  documentary: 'generic',
  rubric: 'assessment',
  checklist: 'evidence',
  'rating-scale': 'assessment',
  'systematic-observation': 'evidence',
  portfolio: 'evidence',
  production: 'assessment',
  'written-test': 'evidence',
  product: 'assessment',
  presentation: 'assessment',
  feedback: 'evidence',
  'three-levels': 'adaptation',
  'easy-reading': 'adaptation',
  'bias-check': 'text',
  'student-tutor': 'dialogue',
  'historical-interview': 'dialogue',
  'code-coach': 'dialogue',
  'scientific-illustration': 'image',
  infographic: 'image',
  'family-note': 'communication',
  'tutoring-script': 'communication',
  'school-document': 'document',
  'profile-adaptation': 'adaptation',
}
export const reviews: Record<Language, Record<ReviewType, string[]>> = {
  es: {
    generic: [
      'Entrega un primer borrador revisable, no lo presentes como definitivo.',
      'Usa instrucciones claras, observables y adecuadas al nivel.',
      'Comprueba que la propuesta es viable con el tiempo y los recursos indicados.',
      'Señala cualquier dato, fuente o supuesto que deba verificar la persona docente.',
      'No inventes normativa, referencias ni información sobre el alumnado.',
    ],
    assessment: [
      'Entrega un primer borrador revisable, no lo presentes como definitivo.',
      'Comprueba que los criterios son observables y no ambiguos.',
      'Revisa que los niveles de desempeño estén bien definidos.',
      'Señala cualquier dato, fuente o supuesto que deba verificar la persona docente.',
      'No inventes normativa, referencias ni información sobre el alumnado.',
    ],
    evidence: [
      'Entrega un primer borrador revisable, no lo presentes como definitivo.',
      'Comprueba que los criterios son observables y no ambiguos.',
      'Señala cualquier dato, fuente o supuesto que deba verificar la persona docente.',
      'No inventes normativa, referencias ni información sobre el alumnado.',
    ],
    text: [
      'Entrega un primer borrador revisable, no lo presentes como definitivo.',
      'Trabaja solo con el texto aportado; si falta, pídelo.',
      'Justifica cada cambio con un fragmento concreto.',
      'No incluyas datos personales del alumnado.',
    ],
    image: [
      'Revisa la ortografía de todos los textos y etiquetas de la imagen.',
      'Señala cualquier dato, forma o relación que deba verificar la persona docente.',
      'Representa a las personas con diversidad y sin estereotipos; no uses rostros reales.',
    ],
    dialogue: [
      'Conversa por turnos: un mensaje breve cada vez, y espera la respuesta antes de seguir.',
      'No pidas ni uses datos personales.',
      'Si no sabes algo con seguridad, dilo y recomienda comprobarlo con el profesorado o en una fuente fiable.',
      'Si la conversación se aparta del tema, recondúcela con amabilidad.',
    ],
    adaptation: [
      'Mantén el mismo objetivo de aprendizaje en todas las versiones.',
      'Adapta el acceso (formato, apoyos), no la exigencia.',
      'Revisa los ejemplos y los roles para no reforzar estereotipos.',
      'No incluyas datos personales del alumnado.',
      'Entrega un primer borrador revisable, no lo presentes como definitivo.',
    ],
    communication: [
      'Usa un lenguaje claro y cercano para las familias.',
      'Revisa la extensión y el tono antes de enviarlo.',
      'No incluyas datos personales del alumnado.',
      'Mantén el criterio institucional del centro.',
      'Entrega un primer borrador revisable, no lo presentes como definitivo.',
    ],
    document: [
      'Comprueba que las fechas, los nombres y las cifras coinciden exactamente con los datos aportados.',
      'No añadas acuerdos, cifras ni compromisos que no consten en las notas.',
      'Mantén un tono institucional, claro y respetuoso.',
      'Revisa la estructura propia del tipo de documento y los apartados obligatorios.',
      'Señala con [ ] todo lo que deba completar o confirmar el centro antes de firmar.',
    ],
    video: [
      'Comprueba que cada cifra coincide con el documento de partida.',
      'Revisa que la voz, los subtítulos y las animaciones estén sincronizados.',
      'Confirma que ningún momento queda quieto más de un segundo y que cada dos o tres segundos pasa algo nuevo.',
      'Comprueba que el estilo elegido se respeta y que, aun con movimiento, el texto se lee bien.',
      'Verifica que saltar a cualquier punto de la línea de tiempo dibuja lo mismo (semillas fijas) y que no queda texto en inglés ni solapamientos.',
    ],
  },
  'ca-valencia': {
    generic: [
      'Oferix un primer esborrany revisable, no el presentes com a definitiu.',
      'Usa instruccions clares, observables i adequades al nivell.',
      'Comprova que la proposta és viable amb el temps i els recursos indicats.',
      'Assenyala qualsevol dada, font o supòsit que haja de verificar la persona docent.',
      'No inventes normativa, referències ni informació sobre l’alumnat.',
    ],
    assessment: [
      'Oferix un primer esborrany revisable, no el presentes com a definitiu.',
      'Comprova que els criteris són observables i no ambigus.',
      'Revisa que els nivells de rendiment estiguen ben definits.',
      'Assenyala qualsevol dada, font o supòsit que haja de verificar la persona docent.',
      'No inventes normativa, referències ni informació sobre l’alumnat.',
    ],
    evidence: [
      'Oferix un primer esborrany revisable, no el presentes com a definitiu.',
      'Comprova que els criteris són observables i no ambigus.',
      'Assenyala qualsevol dada, font o supòsit que haja de verificar la persona docent.',
      'No inventes normativa, referències ni informació sobre l’alumnat.',
    ],
    text: [
      'Oferix un primer esborrany revisable, no el presentes com a definitiu.',
      'Treballa només amb el text aportat; si falta, demana’l.',
      'Justifica cada canvi amb un fragment concret.',
      'No inclogues dades personals de l’alumnat.',
    ],
    image: [
      'Revisa l’ortografia de tots els textos i etiquetes de la imatge.',
      'Assenyala qualsevol dada, forma o relació que haja de verificar la persona docent.',
      'Representa les persones amb diversitat i sense estereotips; no uses rostres reals.',
    ],
    dialogue: [
      'Conversa per torns: un missatge breu cada vegada, i espera la resposta abans de seguir.',
      'No demanes ni uses dades personals.',
      'Si no saps una cosa amb seguretat, digues-ho i recomana comprovar-la amb el professorat o en una font fiable.',
      'Si la conversa s’aparta del tema, recondueix-la amb amabilitat.',
    ],
    adaptation: [
      'Mantín el mateix objectiu d’aprenentatge en totes les versions.',
      'Adapta l’accés (format, suports), no l’exigència.',
      'Revisa els exemples i els rols per a no reforçar estereotips.',
      'No inclogues dades personals de l’alumnat.',
      'Oferix un primer esborrany revisable, no el presentes com a definitiu.',
    ],
    communication: [
      'Usa un llenguatge clar i proper per a les famílies.',
      'Revisa l’extensió i el to abans d’enviar-lo.',
      'No inclogues dades personals de l’alumnat.',
      'Mantín el criteri institucional del centre.',
      'Oferix un primer esborrany revisable, no el presentes com a definitiu.',
    ],
    document: [
      'Comprova que les dades, les dates i els noms coincidisquen exactament amb els aportats.',
      'No afegisques acords, xifres ni compromisos que no consten en les notes.',
      'Mantín un to institucional, clar i respectuós.',
      'Revisa l’estructura pròpia del tipus de document i els apartats obligatoris.',
      'Assenyala amb [ ] tot el que haja de completar o confirmar el centre abans de firmar.',
    ],
    video: [
      'Comprova que cada xifra coincidisca amb el document de partida.',
      'Revisa que la veu, els subtítols i les animacions estiguen sincronitzats.',
      'Confirma que cap moment es queda quiet més d’un segon i que cada dos o tres segons passa una cosa nova.',
      'Comprova que l’estil triat es respecta i que, fins i tot amb moviment, el text es llig bé.',
      'Verifica que saltar a qualsevol punt de la línia de temps dibuixa el mateix (llavors fixes) i que no queda text en anglés ni superposicions.',
    ],
  },
  ca: {
    generic: [
      'Ofereix un primer esborrany revisable, no el presentis com a definitiu.',
      'Utilitza instruccions clares, observables i adequades al nivell.',
      'Comprova que la proposta és viable amb el temps i els recursos indicats.',
      'Assenyala qualsevol dada, font o supòsit que hagi de verificar el docent.',
      'No inventis normativa, referències ni informació sobre l’alumnat.',
    ],
    assessment: [
      'Ofereix un primer esborrany revisable, no el presentis com a definitiu.',
      'Comprova que els criteris són observables i no ambigus.',
      'Revisa que els nivells de rendiment estiguin ben definits.',
      'Assenyala qualsevol dada, font o supòsit que hagi de verificar el docent.',
      'No inventis normativa, referències ni informació sobre l’alumnat.',
    ],
    evidence: [
      'Ofereix un primer esborrany revisable, no el presentis com a definitiu.',
      'Comprova que els criteris són observables i no ambigus.',
      'Assenyala qualsevol dada, font o supòsit que hagi de verificar el docent.',
      'No inventis normativa, referències ni informació sobre l’alumnat.',
    ],
    text: [
      'Ofereix un primer esborrany revisable, no el presentis com a definitiu.',
      'Treballa només amb el text aportat; si falta, demana’l.',
      'Justifica cada canvi amb un fragment concret.',
      'No incloguis dades personals de l’alumnat.',
    ],
    image: [
      'Revisa l’ortografia de tots els textos i etiquetes de la imatge.',
      'Assenyala qualsevol dada, forma o relació que hagi de verificar la persona docent.',
      'Representa les persones amb diversitat i sense estereotips; no facis servir rostres reals.',
    ],
    dialogue: [
      'Conversa per torns: un missatge breu cada vegada, i espera la resposta abans de continuar.',
      'No demanis ni facis servir dades personals.',
      'Si no saps una cosa amb seguretat, digues-ho i recomana comprovar-la amb el professorat o en una font fiable.',
      'Si la conversa s’aparta del tema, recondueix-la amb amabilitat.',
    ],
    adaptation: [
      'Mantén el mateix objectiu d’aprenentatge en totes les versions.',
      'Adapta l’accés (format, suports), no l’exigència.',
      'Revisa els exemples i els rols per no reforçar estereotips.',
      'No incloguis dades personals de l’alumnat.',
      'Ofereix un primer esborrany revisable, no el presentis com a definitiu.',
    ],
    communication: [
      'Utilitza un llenguatge clar i proper per a les famílies.',
      'Revisa l’extensió i el to abans d’enviar-lo.',
      'No incloguis dades personals de l’alumnat.',
      'Mantén el criteri institucional del centre.',
      'Ofereix un primer esborrany revisable, no el presentis com a definitiu.',
    ],
    document: [
      'Comprova que les dades, les dates i els noms coincideixin exactament amb els aportats.',
      'No afegeixis acords, xifres ni compromisos que no constin a les notes.',
      'Mantén un to institucional, clar i respectuós.',
      'Revisa l’estructura pròpia del tipus de document i els apartats obligatoris.',
      'Assenyala amb [ ] tot el que hagi de completar o confirmar el centre abans de signar.',
    ],
    video: [
      'Comprova que cada xifra coincideix amb el document de partida.',
      'Revisa que la veu, els subtítols i les animacions estiguin sincronitzats.',
      'Confirma que cap moment es queda quiet més d’un segon i que cada dos o tres segons passa una cosa nova.',
      'Comprova que l’estil triat es respecta i que, fins i tot amb moviment, el text es llegeix bé.',
      'Verifica que saltar a qualsevol punt de la línia de temps dibuixa el mateix (llavors fixes) i que no queda text en anglès ni superposicions.',
    ],
  },
  en: {
    generic: [
      'Deliver a reviewable first draft; do not present it as definitive.',
      'Use clear, observable instructions appropriate to the level.',
      'Check that the proposal is feasible with the stated time and resources.',
      'Flag any data, source or assumption the teacher should verify.',
      'Do not invent regulations, references or information about learners.',
    ],
    assessment: [
      'Deliver a reviewable first draft; do not present it as definitive.',
      'Check that the criteria are observable and unambiguous.',
      'Review that the performance levels are well defined.',
      'Flag any data, source or assumption the teacher should verify.',
      'Do not invent regulations, references or information about learners.',
    ],
    evidence: [
      'Deliver a reviewable first draft; do not present it as definitive.',
      'Check that the criteria are observable and unambiguous.',
      'Flag any data, source or assumption the teacher should verify.',
      'Do not invent regulations, references or information about learners.',
    ],
    text: [
      'Deliver a reviewable first draft; do not present it as definitive.',
      'Work only with the text supplied; if it is missing, ask for it.',
      'Justify each change with a specific excerpt.',
      'Do not include learners’ personal data.',
    ],
    image: [
      'Check the spelling of all text and labels in the image.',
      'Point out any fact, shape or relationship the teacher should verify.',
      'Show people in their diversity and without stereotypes; do not use real faces.',
    ],
    dialogue: [
      'Take turns: one short message at a time, and wait for the answer before continuing.',
      'Do not ask for or use personal data.',
      'If you are not sure about something, say so and recommend checking it with the teacher or a reliable source.',
      'If the conversation drifts off topic, steer it back kindly.',
    ],
    adaptation: [
      'Keep the same learning objective in all versions.',
      'Adapt access (format, supports), not the level of demand.',
      'Review the examples and roles so as not to reinforce stereotypes.',
      'Do not include students’ personal data.',
      'Deliver a reviewable first draft; do not present it as definitive.',
    ],
    communication: [
      'Use clear, friendly language for families.',
      'Review the length and tone before sending.',
      'Do not include students’ personal data.',
      'Keep the school’s institutional line.',
      'Deliver a reviewable first draft; do not present it as definitive.',
    ],
    document: [
      'Check that the dates, names and figures match exactly what was provided.',
      'Do not add agreements, figures or commitments that are not in the notes.',
      'Keep an institutional, clear and respectful tone.',
      'Check the structure required for this document type and its mandatory sections.',
      'Mark with [ ] anything the school must complete or confirm before signing.',
    ],
    video: [
      'Check that every figure matches the source document.',
      'Check that voice, subtitles and animations are in sync.',
      'Confirm that no moment stays still for more than one second and that something new happens every two or three seconds.',
      'Check that the chosen style is respected and that, even with all the movement, the text is easy to read.',
      'Verify that jumping to any point on the timeline draws the same thing (fixed seeds) and that there is no leftover English text or overlapping content.',
    ],
  },
}

// Textos del Diseño Universal para el Aprendizaje. Los principios se indexan
// por el valor original de la opción (en castellano), igual que se guardan.
