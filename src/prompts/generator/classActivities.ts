import type { Language } from '../../types'

// Actividades de aula que EduCrea también sabe montar (sopa de letras, crucigrama,
// verdadero o falso, huecos, emparejar, ordenar, clasificar, escucha, cálculo y
// batería). Los encargos piden el contenido con sus soluciones y respetan los
// límites de EduCrea, pero sirven igual en cualquier asistente.
type Build = (topic: string, count: string, kinds: string) => string

const tasks: Record<string, { count: string; text: Record<Language, Build> }> = {
  'word-search': {
    count: '10',
    text: {
      es: (topic, count) =>
        `Prepara una sopa de letras sobre ${topic} con ${count} palabras distintas de 3 a 14 letras, propias del vocabulario del tema y del nivel. Para cada palabra escribe una pista o definición breve que no contenga la palabra. No dibujes la cuadrícula letra a letra si no puedes comprobarla: entrega la lista de palabras y pistas para montarla con una herramienta.`,
      'ca-valencia': (topic, count) =>
        `Prepara una sopa de lletres sobre ${topic} amb ${count} paraules diferents de 3 a 14 lletres, pròpies del vocabulari del tema i del nivell. Per a cada paraula escriu una pista o definició breu que no continga la paraula. No dibuixes la quadrícula lletra a lletra si no pots comprovar-la: entrega la llista de paraules i pistes per a muntar-la amb una ferramenta.`,
      ca: (topic, count) =>
        `Prepara una sopa de lletres sobre ${topic} amb ${count} paraules diferents de 3 a 14 lletres, pròpies del vocabulari del tema i del nivell. Per a cada paraula escriu una pista o definició breu que no contingui la paraula. No dibuixis la quadrícula lletra a lletra si no la pots comprovar: lliura la llista de paraules i pistes per muntar-la amb una eina.`,
      en: (topic, count) =>
        `Prepare a word search about ${topic} with ${count} different words of 3 to 14 letters, taken from the vocabulary of the topic and suited to the level. For each word write a short clue or definition that does not contain the word. Do not draw the grid letter by letter unless you can check it: provide the list of words and clues so it can be built with a tool.`,
    },
  },
  crossword: {
    count: '10',
    text: {
      es: (topic, count) =>
        `Prepara un crucigrama sobre ${topic} con ${count} respuestas distintas de 3 a 14 letras. Elige palabras que compartan letras para que puedan cruzarse. Para cada una escribe una pista clara, con una única respuesta posible y sin incluir la palabra ni otra de su familia. No dibujes el tablero si no puedes comprobar los cruces: entrega la lista de respuestas y pistas para montarlo con una herramienta.`,
      'ca-valencia': (topic, count) =>
        `Prepara uns mots encreuats sobre ${topic} amb ${count} respostes diferents de 3 a 14 lletres. Tria paraules que compartisquen lletres perquè es puguen encreuar. Per a cada una escriu una pista clara, amb una única resposta possible i sense incloure la paraula ni cap altra de la seua família. No dibuixes el tauler si no pots comprovar els encreuaments: entrega la llista de respostes i pistes per a muntar-lo amb una ferramenta.`,
      ca: (topic, count) =>
        `Prepara uns mots encreuats sobre ${topic} amb ${count} respostes diferents de 3 a 14 lletres. Tria paraules que comparteixin lletres perquè es puguin encreuar. Per a cadascuna escriu una pista clara, amb una única resposta possible i sense incloure la paraula ni cap altra de la seva família. No dibuixis el tauler si no pots comprovar els encreuaments: lliura la llista de respostes i pistes per muntar-lo amb una eina.`,
      en: (topic, count) =>
        `Prepare a crossword about ${topic} with ${count} different answers of 3 to 14 letters. Choose words that share letters so that they can cross. For each one write a clear clue with only one possible answer, without using the word or another from the same family. Do not draw the grid unless you can check the crossings: provide the list of answers and clues so it can be built with a tool.`,
    },
  },
  'true-false': {
    count: '10',
    text: {
      es: (topic, count) =>
        `Crea una actividad de verdadero o falso sobre ${topic} con ${count} afirmaciones. Mezcla verdaderas y falsas en un orden que no siga un patrón. Cada afirmación trata una sola idea, sin dobles negaciones, trampas ni palabras que delaten la respuesta («siempre», «nunca»). Las falsas parten de errores habituales del alumnado. Indica la respuesta y una explicación breve; si es falsa, aclara el dato correcto.`,
      'ca-valencia': (topic, count) =>
        `Crea una activitat de vertader o fals sobre ${topic} amb ${count} afirmacions. Mescla’n de vertaderes i de falses en un orde que no seguisca cap patró. Cada afirmació tracta una sola idea, sense dobles negacions, trampes ni paraules que delaten la resposta («sempre», «mai»). Les falses partixen d’errors habituals de l’alumnat. Indica la resposta i una explicació breu; si és falsa, aclarix la dada correcta.`,
      ca: (topic, count) =>
        `Crea una activitat de cert o fals sobre ${topic} amb ${count} afirmacions. Barreja’n de certes i de falses en un ordre que no segueixi cap patró. Cada afirmació tracta una sola idea, sense dobles negacions, trampes ni paraules que delatin la resposta («sempre», «mai»). Les falses parteixen d’errors habituals de l’alumnat. Indica la resposta i una explicació breu; si és falsa, aclareix la dada correcta.`,
      en: (topic, count) =>
        `Create a true or false activity about ${topic} with ${count} statements. Mix true and false ones in an order that follows no pattern. Each statement covers a single idea, with no double negatives, tricks or words that give the answer away (“always”, “never”). False statements come from common learner mistakes. Give the answer and a short explanation; if it is false, state the correct fact.`,
    },
  },
  'fill-gaps': {
    count: '10',
    text: {
      es: (topic, count) =>
        `Crea una actividad de completar huecos sobre ${topic} con ${count} frases. Cada frase tiene un único hueco, marcado con ___, en una palabra clave que se pueda deducir por el contexto. Indica la respuesta y todas las variantes que darías por válidas, con una explicación breve. Añade un banco de palabras desordenado con las respuestas. Comprueba que ninguna otra palabra del banco encaja en un hueco que no le corresponde.`,
      'ca-valencia': (topic, count) =>
        `Crea una activitat d’omplir buits sobre ${topic} amb ${count} frases. Cada frase té un únic buit, marcat amb ___, en una paraula clau que es puga deduir pel context. Indica la resposta i totes les variants que donaries per vàlides, amb una explicació breu. Afig un banc de paraules desordenat amb les respostes. Comprova que cap altra paraula del banc encaixa en un buit que no li correspon.`,
      ca: (topic, count) =>
        `Crea una activitat d’omplir buits sobre ${topic} amb ${count} frases. Cada frase té un únic buit, marcat amb ___, en una paraula clau que es pugui deduir pel context. Indica la resposta i totes les variants que donaries per vàlides, amb una explicació breu. Afegeix un banc de paraules desordenat amb les respostes. Comprova que cap altra paraula del banc encaixa en un buit que no li correspon.`,
      en: (topic, count) =>
        `Create a fill-in-the-gaps activity about ${topic} with ${count} sentences. Each sentence has exactly one gap, marked with ___, for a key word that can be worked out from the context. Give the answer and every variant you would accept, with a short explanation. Add a shuffled word bank with the answers. Check that no other word in the bank fits a gap it does not belong to.`,
    },
  },
  matching: {
    count: '8',
    text: {
      es: (topic, count) =>
        `Crea una actividad de emparejar sobre ${topic} con ${count} parejas. Usa el mismo tipo de relación en todas (por ejemplo, concepto y definición, causa y consecuencia, palabra y traducción) y dila en la consigna. Los textos son breves y cada elemento de la izquierda tiene una sola pareja correcta. Añade para cada pareja una frase que explique por qué van juntas. Presenta la segunda columna desordenada en la versión del alumnado.`,
      'ca-valencia': (topic, count) =>
        `Crea una activitat d’aparellar sobre ${topic} amb ${count} parelles. Usa el mateix tipus de relació en totes (per exemple, concepte i definició, causa i conseqüència, paraula i traducció) i digues-la en la consigna. Els textos són breus i cada element de l’esquerra té una sola parella correcta. Afig per a cada parella una frase que explique per què van juntes. Presenta la segona columna desordenada en la versió de l’alumnat.`,
      ca: (topic, count) =>
        `Crea una activitat d’aparellar sobre ${topic} amb ${count} parelles. Fes servir el mateix tipus de relació en totes (per exemple, concepte i definició, causa i conseqüència, paraula i traducció) i digues-la a la consigna. Els textos són breus i cada element de l’esquerra té una sola parella correcta. Afegeix per a cada parella una frase que expliqui per què van juntes. Presenta la segona columna desordenada a la versió de l’alumnat.`,
      en: (topic, count) =>
        `Create a matching activity about ${topic} with ${count} pairs. Use the same kind of relationship throughout (for example concept and definition, cause and effect, word and translation) and state it in the instructions. Keep the texts short, and make sure each item on the left has only one correct match. For each pair add one sentence explaining why they go together. Show the second column shuffled in the learner version.`,
    },
  },
  ordering: {
    count: '6',
    text: {
      es: (topic, count) =>
        `Crea una actividad de ordenar una secuencia sobre ${topic} con ${count} pasos (un proceso, una historia o una línea del tiempo). El orden debe poder razonarse: no pongas en los pasos fechas, números ni palabras como «primero» o «después». Cada paso solo puede ir en un sitio; si dos se pueden intercambiar, únelos. Entrega los pasos desordenados para el alumnado y, aparte, el orden correcto con una frase que justifique la posición de cada uno.`,
      'ca-valencia': (topic, count) =>
        `Crea una activitat d’ordenar una seqüència sobre ${topic} amb ${count} passos (un procés, una història o una línia del temps). L’orde s’ha de poder raonar: no poses en els passos dates, números ni paraules com «primer» o «després». Cada pas només pot anar en un lloc; si dos es poden intercanviar, unix-los. Entrega els passos desordenats per a l’alumnat i, a banda, l’orde correcte amb una frase que justifique la posició de cada un.`,
      ca: (topic, count) =>
        `Crea una activitat d’ordenar una seqüència sobre ${topic} amb ${count} passos (un procés, una història o una línia del temps). L’ordre s’ha de poder raonar: no posis als passos dates, números ni paraules com «primer» o «després». Cada pas només pot anar en un lloc; si dos es poden intercanviar, uneix-los. Lliura els passos desordenats per a l’alumnat i, a part, l’ordre correcte amb una frase que justifiqui la posició de cadascun.`,
      en: (topic, count) =>
        `Create an activity to put a sequence about ${topic} in order, with ${count} steps (a process, a story or a timeline). Learners must be able to reason the order out: do not include dates, numbers or words such as “first” or “then” in the steps. Each step fits in only one place; if two can be swapped, merge them. Provide the steps shuffled for learners and, separately, the correct order with one sentence justifying each position.`,
    },
  },
  classifying: {
    count: '12',
    text: {
      es: (topic, count) =>
        `Crea una actividad de clasificar sobre ${topic} con ${count} elementos repartidos en 2 a 6 grupos. Di en la consigna el criterio de clasificación. Los grupos no se solapan, tienen un número parecido de elementos y cada elemento pertenece a uno solo. Incluye algún caso que obligue a pensar, sin ser dudoso. Añade para cada elemento una frase con el rasgo que decide su grupo.`,
      'ca-valencia': (topic, count) =>
        `Crea una activitat de classificar sobre ${topic} amb ${count} elements repartits en 2 a 6 grups. Digues en la consigna el criteri de classificació. Els grups no se solapen, tenen un nombre semblant d’elements i cada element pertany a un de sol. Inclou algun cas que obligue a pensar, sense ser dubtós. Afig per a cada element una frase amb el tret que decidix el seu grup.`,
      ca: (topic, count) =>
        `Crea una activitat de classificar sobre ${topic} amb ${count} elements repartits en 2 a 6 grups. Digues a la consigna el criteri de classificació. Els grups no se solapen, tenen un nombre semblant d’elements i cada element pertany a un de sol. Inclou algun cas que obligui a pensar, sense ser dubtós. Afegeix per a cada element una frase amb el tret que decideix el seu grup.`,
      en: (topic, count) =>
        `Create a sorting activity about ${topic} with ${count} items divided into 2 to 6 groups. State the sorting criterion in the instructions. The groups do not overlap, have a similar number of items, and each item belongs to only one. Include a case or two that require thought without being ambiguous. For each item add one sentence naming the feature that decides its group.`,
    },
  },
  'listening-comprehension': {
    count: '6',
    text: {
      es: (topic, count) =>
        `Crea ${count} preguntas de comprensión oral sobre ${topic} a partir de la transcripción o descripción del audio aportada. No puedes oír el audio: pregunta solo por lo que consta en el texto y, si falta, pídelo antes de empezar. Combina idea general, detalles e inferencias, en el orden en que aparecen. Cada pregunta tiene de 3 a 4 opciones, una sola correcta, y una explicación que cite el fragmento que la justifica. Añade una consigna breve para antes de escuchar.`,
      'ca-valencia': (topic, count) =>
        `Crea ${count} preguntes de comprensió oral sobre ${topic} a partir de la transcripció o descripció de l’àudio aportada. No pots sentir l’àudio: pregunta només pel que consta en el text i, si falta, demana’l abans de començar. Combina idea general, detalls i inferències, en l’orde en què apareixen. Cada pregunta té de 3 a 4 opcions, una sola correcta, i una explicació que cite el fragment que la justifica. Afig una consigna breu per a abans d’escoltar.`,
      ca: (topic, count) =>
        `Crea ${count} preguntes de comprensió oral sobre ${topic} a partir de la transcripció o descripció de l’àudio aportada. No pots sentir l’àudio: pregunta només pel que consta al text i, si falta, demana’l abans de començar. Combina idea general, detalls i inferències, en l’ordre en què apareixen. Cada pregunta té de 3 a 4 opcions, una sola correcta, i una explicació que citi el fragment que la justifica. Afegeix una consigna breu per a abans d’escoltar.`,
      en: (topic, count) =>
        `Create ${count} listening comprehension questions about ${topic} from the transcript or description of the audio provided. You cannot hear the audio: ask only about what the text contains and, if it is missing, request it before you start. Combine gist, detail and inference, in the order in which they appear. Each question has 3 to 4 options, only one correct, and an explanation quoting the passage that supports it. Add a short pre-listening instruction.`,
    },
  },
  'calculation-worksheet': {
    count: '12',
    text: {
      es: (topic, count, kinds) =>
        `Crea una ficha de cálculo imprimible sobre ${topic} con ${count} operaciones${kinds ? ` de estos tipos: ${kinds}` : ''}, numeradas y ordenadas de menor a mayor dificultad, con números adecuados al nivel. Las divisiones son exactas salvo que se indique otra cosa. Añade 2 o 3 problemas breves de la vida cotidiana que usen esas mismas operaciones. Recalcula cada resultado antes de darlo por bueno.`,
      'ca-valencia': (topic, count, kinds) =>
        `Crea una fitxa de càlcul imprimible sobre ${topic} amb ${count} operacions${kinds ? ` d’estos tipus: ${kinds}` : ''}, numerades i ordenades de menys a més dificultat, amb nombres adequats al nivell. Les divisions són exactes si no s’indica una altra cosa. Afig 2 o 3 problemes breus de la vida quotidiana que usen eixes mateixes operacions. Recalcula cada resultat abans de donar-lo per bo.`,
      ca: (topic, count, kinds) =>
        `Crea una fitxa de càlcul imprimible sobre ${topic} amb ${count} operacions${kinds ? ` d’aquests tipus: ${kinds}` : ''}, numerades i ordenades de menys a més dificultat, amb nombres adequats al nivell. Les divisions són exactes si no s’indica una altra cosa. Afegeix 2 o 3 problemes breus de la vida quotidiana que facin servir aquestes mateixes operacions. Recalcula cada resultat abans de donar-lo per bo.`,
      en: (topic, count, kinds) =>
        `Create a printable calculation worksheet about ${topic} with ${count} calculations${kinds ? ` of these types: ${kinds}` : ''}, numbered and ordered from easier to harder, using numbers suited to the level. Divisions are exact unless stated otherwise. Add 2 or 3 short everyday word problems that use the same operations. Recalculate every result before accepting it.`,
    },
  },
  'exercise-battery': {
    count: '10',
    text: {
      es: (topic, count, kinds) =>
        `Crea una batería de ejercicios cortos sobre ${topic} con ${count} ítems en total, agrupados en bloques por tipo: ${kinds || 'opción múltiple, verdadero o falso y completar huecos'}. Reparte los ítems entre los bloques sin repetir ideas y ordénalos de menor a mayor dificultad. En opción múltiple hay una sola respuesta correcta y distractores plausibles; en completar huecos, un solo hueco por frase marcado con ___. Añade a cada ítem una explicación breve.`,
      'ca-valencia': (topic, count, kinds) =>
        `Crea una bateria d’exercicis curts sobre ${topic} amb ${count} ítems en total, agrupats en blocs per tipus: ${kinds || 'opció múltiple, vertader o fals i omplir buits'}. Repartix els ítems entre els blocs sense repetir idees i ordena’ls de menys a més dificultat. En opció múltiple hi ha una sola resposta correcta i distractors plausibles; en omplir buits, un sol buit per frase marcat amb ___. Afig a cada ítem una explicació breu.`,
      ca: (topic, count, kinds) =>
        `Crea una bateria d’exercicis curts sobre ${topic} amb ${count} ítems en total, agrupats en blocs per tipus: ${kinds || 'opció múltiple, cert o fals i omplir buits'}. Reparteix els ítems entre els blocs sense repetir idees i ordena’ls de menys a més dificultat. En opció múltiple hi ha una sola resposta correcta i distractors plausibles; en omplir buits, un sol buit per frase marcat amb ___. Afegeix a cada ítem una explicació breu.`,
      en: (topic, count, kinds) =>
        `Create a set of short exercises about ${topic} with ${count} items in total, grouped into blocks by type: ${kinds || 'multiple choice, true or false and fill in the gaps'}. Share the items among the blocks without repeating ideas and order them from easier to harder. Multiple-choice items have one correct answer and plausible distractors; gap sentences have a single gap marked with ___. Add a short explanation to each item.`,
    },
  },
}

const closing: Record<Language, string> = {
  es: 'Si hay un texto de partida, usa solo su contenido. Pon las soluciones al final, separadas de lo que verá el alumnado.',
  'ca-valencia':
    'Si hi ha un text de partida, usa només el seu contingut. Posa les solucions al final, separades del que veurà l’alumnat.',
  ca: 'Si hi ha un text de partida, fes servir només el seu contingut. Posa les solucions al final, separades del que veurà l’alumnat.',
  en: 'If a source text is provided, use only its content. Put the answers at the end, separate from what learners will see.',
}

export const classActivityIds = Object.keys(tasks)

export function classActivityTask(id: string, language: Language, topic: string, value: (key: string) => string) {
  const { count, text } = tasks[id]
  const kinds = value('calcOperations') || value('activityType')
  const list = kinds.split(' · ').filter(Boolean).join(', ')
  return `${text[language](topic, value('itemCount') || count, list)} ${closing[language]}`
}
