import { deliverablesFor } from './deliverables'
import { asksOnlyForImagePrompt } from './formats'
import { threeLevelsTask } from './threeLevels'
import { editableLatexTask } from './editableLatex'
import { codingActivityTask } from './codingActivity'
import { illustratedWorksheetTask } from './illustratedWorksheet'
import { profileAdaptationTask } from './profileAdaptation'
import { schoolDocumentTask } from './schoolDocument'
import { criticalAnalysisTask } from './criticalAnalysis'
import { educationalSupportTask, supportTemplateIds } from './educationalSupport'
import { classActivityIds, classActivityTask } from './classActivities'
import { localizeOption } from '../../optionLocales'
import type { Language } from '../../types'
import type { AssessmentTexts, DefaultTexts, GameTexts, UdlTexts } from './texts'

// El encargo escrito por el docente se suma al de la plantilla: si lo
// sustituyera, el tema y el método de la herramienta se perderían.
const withOwnTask = (base: string, own: string) => (own ? `${base}\n${own}` : base)

// Contrae la preposición final con el artículo: «de el» → «del», «per a els» → «per als».
const withArticle = (text: string, topic: string, language: Language) =>
  language !== 'en' && / (de|a)$/.test(text) && (language === 'es' ? /^el / : /^els? /).test(topic)
    ? `${text}${topic.slice(1)}`
    : `${text} ${topic}`

const designOpenings: Record<Language, Record<string, string>> = {
  es: {
    'learning-situation': 'Diseña una situación de aprendizaje completa sobre',
    lesson: 'Diseña una sesión de clase lista para impartir sobre',
    sequence: 'Diseña una secuencia didáctica de varias sesiones sobre',
    'competency-activity': 'Diseña una actividad competencial sobre',
    project: 'Planifica un proyecto de aprendizaje (ABP) sobre',
    challenge: 'Plantea un reto abierto para que el alumnado investigue sobre',
  },
  'ca-valencia': {
    'learning-situation': 'Dissenya una situació d’aprenentatge completa sobre',
    lesson: 'Dissenya una sessió de classe preparada per a impartir sobre',
    sequence: 'Dissenya una seqüència didàctica de diverses sessions sobre',
    'competency-activity': 'Dissenya una activitat competencial sobre',
    project: 'Planifica un projecte d’aprenentatge (ABP) sobre',
    challenge: 'Planteja un repte obert perquè l’alumnat investigue sobre',
  },
  ca: {
    'learning-situation': 'Dissenya una situació d’aprenentatge completa sobre',
    lesson: 'Dissenya una sessió de classe a punt per impartir sobre',
    sequence: 'Dissenya una seqüència didàctica de diverses sessions sobre',
    'competency-activity': 'Dissenya una activitat competencial sobre',
    project: 'Planifica un projecte d’aprenentatge (ABP) sobre',
    challenge: 'Planteja un repte obert perquè l’alumnat investigui sobre',
  },
  en: {
    'learning-situation': 'Design a complete learning situation about',
    lesson: 'Design a ready-to-teach lesson about',
    sequence: 'Design a teaching sequence of several sessions about',
    'competency-activity': 'Design a competency-based activity about',
    project: 'Plan a project-based learning (PBL) project about',
    challenge: 'Set an open challenge for learners to investigate, about',
  },
}

export function buildTask({
  templateId,
  language,
  value,
  d,
  u,
  g,
  a,
  topic,
  activity,
  mechanics,
  raw = {},
}: {
  templateId: string
  language: Language
  value: (key: string) => string
  d: DefaultTexts
  u: UdlTexts
  g: GameTexts
  a: AssessmentTexts
  topic: string
  activity: string
  mechanics: string[]
  raw?: Record<string, string>
}): string {
  const catalan = language === 'ca' || language === 'ca-valencia'
  // Pasatiempos de la ficha: la IA suele fallar en cuadrículas y retos de
  // ingenio, así que se le pide comprobarlos cuando se elige alguno.
  const puzzleOptions = [
    'Sopa de letras',
    'Crucigrama',
    'Anagramas',
    'Adivinanzas',
    'Jeroglífico',
    'Mensaje secreto',
    'Series y patrones',
    'Encuentra el intruso',
    'Llega al número',
    'La palabra más larga',
  ]
  const hasPuzzle = puzzleOptions.some((option) => mechanics.includes(localizeOption(option, language)))
  const puzzleCheck = !hasPuzzle
    ? ''
    : language === 'en'
      ? ' For each puzzle, make sure it has a single correct solution and is fully solvable (in word searches and crosswords, every word fits and appears exactly as listed; in number challenges, the operations really give the target), and include every solution in the answer key.'
      : catalan
        ? ' En cada passatemps, comprova que té una única solució correcta i que es pot resoldre del tot (en les sopes de lletres i els mots encreuats, totes les paraules hi caben i apareixen tal com s’indica; en els reptes numèrics, les operacions donen de veritat el resultat), i inclou-ne totes les solucions en el solucionari.'
        : ' En cada pasatiempo, comprueba que tiene una única solución correcta y que se puede resolver por completo (en las sopas de letras y los crucigramas, todas las palabras caben y aparecen tal como se indican; en los retos numéricos, las operaciones dan de verdad el resultado), e incluye todas sus soluciones en el solucionario.'
  const worksheetDocx =
    raw.outputFormat !== 'DOCX'
      ? ''
      : language === 'en'
        ? ' Create an editable Word document with a polished, professional design: use consistent heading styles, readable typography, coherent colours, suitable margins and spacing, aligned images and clean page breaks without overlapping elements. Use accessible language and a balanced layout suitable for colour and black-and-white printing. Add a brief introduction, glossary and progressive comprehension, critical thinking and practical activities where appropriate to the topic and requested exercises. Include visual supports and clear, predictable instructions. Generate suitable images if available and insert them in the document; otherwise ask the user to upload the images to the chat before finishing. Do not claim to have searched for or inserted images when you cannot. Add a caption, contextual alt text and accurate credits for each image; for images generated with Microsoft Copilot, credit: “Educational image generated with Microsoft Copilot for teaching use.” If images or DOCX creation are unavailable, explain the limitation and provide editable content with clearly marked image positions. Check the editable text, inserted images and credits before delivery.'
        : catalan
          ? ' Crea un document Word editable amb un disseny cuidat i professional: usa estils de títol coherents, tipografia llegible, colors harmònics, marges i espais adequats, imatges alineades i salts de pàgina nets, sense elements superposats. Usa llenguatge accessible i una maquetació equilibrada per a imprimir en color i en blanc i negre. Inclou una introducció breu, glossari i activitats progressives de comprensió, reflexió crítica i aplicació quan siguen adequades al tema i als exercicis demanats. Afig suports visuals i instruccions clares i previsibles. Si pots, genera imatges adequades i inserix-les al document; si no, demana a la persona usuària que les puge al xat abans d’acabar. No afirmes que has cercat o inserit imatges si no ho has fet. Afig a cada imatge un peu, text alternatiu contextual i crèdits precisos; per a imatges generades amb Microsoft Copilot, indica: «Imatge educativa generada amb Microsoft Copilot per a ús didàctic.» Si no pots obtindre imatges o crear el DOCX, explica la limitació i entrega el contingut editable amb els llocs de les imatges clarament indicats. Comprova el text editable, les imatges inserides i els crèdits abans de l’entrega.'
          : ' Crea un documento Word editable con un diseño cuidado y profesional: utiliza estilos de título coherentes, tipografía legible, colores armónicos, márgenes y espacios adecuados, imágenes alineadas y saltos de página limpios, sin elementos superpuestos. Usa lenguaje accesible y una maquetación equilibrada para imprimir en color y en blanco y negro. Incluye una breve introducción, glosario y actividades progresivas de comprensión, reflexión crítica y aplicación cuando sean adecuadas al tema y a los ejercicios solicitados. Añade apoyos visuales e instrucciones claras y predecibles. Si puedes, genera imágenes adecuadas e insértalas en el documento; si no, pide al usuario que las suba al chat antes de terminar. No afirmes haber buscado o insertado imágenes si no lo has hecho. Añade a cada imagen un pie de foto, texto alternativo contextual y créditos precisos; para imágenes generadas con Microsoft Copilot, indica: «Imagen educativa generada con Microsoft Copilot para uso didáctico.» Si no puedes obtener imágenes o crear el DOCX, explica la limitación y entrega el contenido editable con los lugares de las imágenes claramente señalados. Comprueba el texto editable, las imágenes insertadas y los créditos antes de la entrega.'
  const taskBuilders: Record<string, () => string> = {
    ...Object.fromEntries(
      Object.keys(a.tasks).map((id) => [id, () => `${withArticle(a.tasks[id], activity, language)}.`]),
    ),
    rubric: () => `${withArticle(d.rubric, activity, language)}.`,
    checklist: () => `${withArticle(d.checklist, activity, language)}.`,
    h5p: () => `${d.h5p} ${value('activityType') || d.interactive} ${language === 'en' ? 'about' : 'sobre'} ${topic}.`,
    'easy-reading': () => `${d.easyReading}${value('topic') ? ` ${a.topic}: ${value('topic')}.` : ''}`,
    'bias-check': () => `${d.biasCheck}${value('topic') ? ` ${a.topic}: ${value('topic')}.` : ''}`,
    'glossary-support': () => `${d.glossary} ${topic}.`,
    feedback: () => value('task') || d.feedback,
    'family-note': () => value('task') || d.familyNote,
    'tutoring-script': () => value('task') || d.tutoringScript,
    'three-levels': () => threeLevelsTask(language, value, raw),
    scorm: () =>
      `${d.scorm} ${topic}.${mechanics.length ? ` ${mechanics.length > 1 ? g.mechanics : g.mechanic} ${mechanics.join(', ')}.` : ''}`,
    gift: () => `${d.gift} ${topic}.`,
    qti: () => `${d.qti} ${topic}.`,
    'common-cartridge': () => `${d.commonCartridge} ${topic}.`,
    'scientific-illustration': () => `${d.illustration} ${topic}.`,
    infographic: () => `${d.infographic} ${topic}.`,
    'mind-map': () => `${d.mindMap} ${topic}.`,
    'html-game': () =>
      `${g.task} ${topic}.${mechanics.length ? ` ${mechanics.length > 1 ? g.mechanics : g.mechanic} ${mechanics.join(', ')}.` : ''}`,
    'explainer-video': () =>
      language === 'en'
        ? `Turn the source document into an animated explainer film about this topic: ${topic}. Take into account the audience and objective given. Follow the phase method and do not program until the script is approved.`
        : language === 'ca-valencia'
          ? `Convertix el document de partida en una pel·lícula explicativa animada sobre este tema: ${topic}. Tingues en compte el públic i l’objectiu indicats. Seguix el mètode per fases i no programes fins que s’aprova el guió.`
          : language === 'ca'
            ? `Converteix el document de partida en una pel·lícula explicativa animada sobre aquest tema: ${topic}. Tingues en compte el públic i l’objectiu indicats. Segueix el mètode per fases i no programis fins que s’aprovi el guió.`
            : `Convierte el documento de partida en una película explicativa animada sobre este tema: ${topic}. Ten en cuenta el público y el objetivo indicados. Sigue el método por fases y no programes hasta que se apruebe el guion.`,
    'udl-review': () => u.review,
    'udl-matrix': () => `${u.matrix} ${topic}. ${u.matrixFormat}`,
    'student-tutor': () =>
      withOwnTask(
        language === 'en'
          ? `Help the learner understand ${topic}. Ask one question at a time, adapt to each answer, offer hints rather than the solution, and end with a brief reflection.`
          : catalan
            ? `Ajuda l’estudiant a comprendre ${topic}. Fes una pregunta cada vegada, adapta el diàleg a cada resposta, dona pistes en lloc de donar la solució i acaba amb una breu reflexió.`
            : `Ayuda al estudiante a comprender ${topic}. Haz una pregunta cada vez, adapta el diálogo a cada respuesta, ofrece pistas en lugar de dar la solución y termina con una breve reflexión.`,
        value('task'),
      ),
    analogies: () =>
      withOwnTask(
        language === 'en'
          ? `Suggest five accurate, varied analogies to explain ${topic}. Connect them to learners’ everyday interests, explain what each analogy clarifies, and state where it stops being accurate.`
          : catalan
            ? `Proposa cinc analogies variades i rigoroses per explicar ${topic}. Relaciona-les amb interessos quotidians de l’alumnat, explica què ajuda a entendre cadascuna i indica on deixa de ser vàlida.`
            : `Propón cinco analogías variadas y rigurosas para explicar ${topic}. Conéctalas con intereses cotidianos del alumnado, explica qué aclara cada una e indica dónde deja de ser válida.`,
        value('task'),
      ),
    participation: () =>
      language === 'en'
        ? `Suggest practical routines for equitable participation in work on ${topic}. Include quiet and written ways to contribute, clear turn-taking, thinking time, and a way to check whose voices are missing. Avoid putting learners on the spot.`
        : catalan
          ? `Proposa rutines pràctiques per aconseguir una participació equitativa en el treball sobre ${topic}. Inclou maneres tranquil·les i escrites de contribuir, torns clars, temps per pensar i una manera de detectar quines veus falten. Evita posar l’alumnat en evidència.`
          : `Propón rutinas prácticas para lograr una participación equitativa en el trabajo sobre ${topic}. Incluye formas tranquilas y escritas de contribuir, turnos claros, tiempo para pensar y una manera de detectar qué voces faltan. Evita poner al alumnado en evidencia.`,
    'conflict-mediation': () =>
      value('task') ||
      (language === 'en'
        ? 'Help me plan a calm, restorative response to the classroom situation described.'
        : catalan
          ? 'Ajuda’m a preparar una resposta serena i restaurativa davant la situació d’aula descrita.'
          : 'Ayúdame a preparar una respuesta serena y restaurativa ante la situación de aula descrita.'),
    'multiple-choice': () =>
      language === 'en'
        ? `Create a multiple-choice quiz about ${topic}. For each question, provide one correct answer, three plausible distractors, and a short explanation of why each option is correct or reflects a common misconception. ${value('task') || 'Ask for the number and difficulty of questions if not specified.'}`
        : catalan
          ? `Crea un qüestionari de resposta múltiple sobre ${topic}. Per a cada pregunta, inclou una resposta correcta, tres distractors plausibles i una explicació breu de per què cada opció és correcta o reflecteix un error freqüent. ${value('task') || 'Pregunta quantes preguntes i quin nivell de dificultat es volen si no s’indica.'}`
          : `Crea un cuestionario de opción múltiple sobre ${topic}. Para cada pregunta, incluye una respuesta correcta, tres distractores plausibles y una explicación breve de por qué cada opción es correcta o refleja un error frecuente. ${value('task') || 'Pregunta cuántas preguntas y qué dificultad se desean si no se indica.'}`,
    worksheet: () =>
      language === 'en'
        ? `Create a printable student worksheet about ${topic}: a header with title, name and date; short, clear instructions; varied exercises${mechanics.length ? ` (${mechanics.join(', ')})` : ''}, ordered from easier to harder; and enough space to answer on paper. If a source text is provided, use only its information and do not invent facts. After the worksheet, in a separate section, include the answer key for the teacher. Use a simple format that can be pasted into a word processor.${puzzleCheck}${worksheetDocx}`
        : catalan
          ? `Crea una fitxa de treball imprimible per a l’alumnat sobre ${topic}: encapçalament amb títol, nom i data; instruccions breus i clares; exercicis variats${mechanics.length ? ` (${mechanics.join(', ')})` : ''}, ordenats de menys a més dificultat, i espai suficient per a respondre en paper. Si s’aporta un text de partida, utilitza només la informació del text, sense inventar dades. Després de la fitxa, en un apartat separat, inclou el solucionari per al docent. Fes servir un format senzill, adequat per a un processador de textos.${puzzleCheck}${worksheetDocx}`
          : `Crea una ficha de trabajo imprimible para el alumnado sobre ${topic}: encabezado con título, nombre y fecha; instrucciones breves y claras; ejercicios variados${mechanics.length ? ` (${mechanics.join(', ')})` : ''}, ordenados de menor a mayor dificultad, y espacio suficiente para responder en papel. Si se aporta un texto de partida, usa solo su información y no inventes datos. Después de la ficha, en un apartado separado, incluye el solucionario para el docente. Usa un formato sencillo, apto para un procesador de textos.${puzzleCheck}${worksheetDocx}`,
    'case-study': () =>
      language === 'en'
        ? `Create a case study about ${topic}: a realistic, plausible situation from the professional or social field of the subject, with the data needed to solve it (figures, documents or facts); tasks or questions graded from understanding to analysis and decision-making; the objective or learning outcome each task works on; and, in a separate section, the answer key for the teacher with expected answers and common mistakes. All data must be fictitious and consistent; do not use real personal data or identifiable real companies.`
        : catalan
          ? `Crea un cas pràctic sobre ${topic}: una situació realista i versemblant de l’àmbit professional o social de la matèria, amb les dades necessàries per a resoldre-la (xifres, documents o fets); tasques o preguntes graduades de la comprensió a l’anàlisi i la presa de decisions; l’objectiu o resultat d’aprenentatge que treballa cadascuna; i, en un apartat separat, el solucionari per al docent amb les respostes esperades i els errors freqüents. Les dades han de ser fictícies i coherents entre si, sense dades personals reals ni empreses reals identificables.`
          : `Crea un caso práctico sobre ${topic}: una situación realista y verosímil del ámbito profesional o social de la materia, con los datos necesarios para resolverla (cifras, documentos o hechos); tareas o preguntas graduadas de la comprensión al análisis y la toma de decisiones; el objetivo o resultado de aprendizaje que trabaja cada una; y, en un apartado aparte, el solucionario para el docente con las respuestas esperadas y los errores frecuentes. Los datos deben ser ficticios y coherentes entre sí; no uses datos personales reales ni empresas reales identificables.`,
    'lab-guide': () =>
      language === 'en'
        ? `Write a student guide for a lab or workshop practical about ${topic}: objective, brief background, materials and equipment, specific safety rules (protective equipment, risks and what to do if something goes wrong), a numbered step-by-step procedure, a table to record data, and analysis and conclusion questions. In a separate section for the teacher, add expected results, preparation notes and common mistakes. Do not invent safety rules or reference values: flag anything that depends on the actual equipment or product so the teacher can check it.`
        : catalan
          ? `Redacta un guió per a l’alumnat d’una pràctica de laboratori o taller sobre ${topic}: objectiu, fonament breu, material i equips, normes de seguretat específiques (equips de protecció, riscos i què cal fer si alguna cosa va malament), procediment numerat pas a pas, una taula per a recollir dades i preguntes d’anàlisi i conclusió. En un apartat separat per al docent, inclou els resultats esperats, notes de preparació i errors freqüents. Les normes de seguretat i els valors de referència no s’han d’inventar: assenyala el que varia segons l’equip o el producte concret i indica que el docent ho ha de comprovar.`
          : `Redacta un guion para el alumnado de una práctica de laboratorio o taller sobre ${topic}: objetivo, fundamento breve, material y equipos, normas de seguridad específicas (equipos de protección, riesgos y qué hacer si algo sale mal), procedimiento numerado paso a paso, una tabla para recoger datos y preguntas de análisis y conclusión. En un apartado aparte para el docente, añade los resultados esperados, notas de preparación y errores frecuentes. No inventes normas de seguridad ni valores de referencia: señala lo que dependa del equipo o del producto concreto para que el docente lo compruebe.`,
    'class-presentation': () =>
      language === 'en'
        ? `Prepare the outline of a classroom presentation about ${topic}. For each slide: a short title, three to five brief ideas, a suggested image or diagram (from free sources, with a search term) and speaker notes for the teacher. Start with a question that activates prior knowledge, include a short activity halfway through and end with a summary slide. Keep the text on slides short and ready to paste into PowerPoint with Copilot, Gamma or Canva. Flag any fact the teacher should check.`
        : catalan
          ? `Prepara l’esquema d’una presentació per a classe sobre ${topic}. Per a cada diapositiva: un títol curt, de tres a cinc idees breus, una proposta d’imatge o esquema (de fonts lliures, amb un terme de cerca) i notes per al docent. Comença amb una pregunta per a activar els coneixements previs, inclou una activitat breu a la meitat i acaba amb una diapositiva de síntesi. El text de les diapositives ha de ser breu i a punt per a copiar en PowerPoint amb Copilot, Gamma o Canva. Assenyala les dades que el docent ha de comprovar.`
          : `Prepara el esquema de una presentación para clase sobre ${topic}. Para cada diapositiva: un título corto, de tres a cinco ideas breves, una propuesta de imagen o esquema (de fuentes libres, con un término de búsqueda) y notas para el docente. Empieza con una pregunta que active los conocimientos previos, incluye una actividad breve a mitad y termina con una diapositiva de síntesis. El texto de las diapositivas debe ser breve y listo para pegar en PowerPoint con Copilot, Gamma o Canva. Señala cualquier dato que el docente deba comprobar.`,
    'escape-room': () =>
      language === 'en'
        ? `Design an educational escape room about ${topic}: a short story that frames the challenge, a sequence of chained puzzles in which each answer gives the code or clue for the next lock, and a final mission. Every puzzle must require using the learning content, not just guessing. For each puzzle: statement for students, type of lock or code, solution and two graded hints. Add the printable materials, how to set up the room with paper or digital locks (for example a form with answer validation), group organisation, timing and, in a separate section, the teacher's solution sheet. Check that every solution is unique and cannot be reached by trial and error.`
        : catalan
          ? `Dissenya un escape room educatiu sobre ${topic}: una història breu que emmarca el repte, una seqüència d’enigmes encadenats en què cada resposta dona el codi o la pista per al cadenat següent, i una missió final. Cada enigma ha d’exigir usar els continguts d’aprenentatge, no només endevinar. Per a cada enigma: enunciat per a l’alumnat, tipus de cadenat o codi, solució i dues pistes graduades. Inclou els materials imprimibles, com muntar la sala amb cadenats de paper o digitals (per exemple, un formulari amb validació de respostes), l’organització dels grups, la temporització i, en un apartat separat, el full de solucions per al docent. Comprova que cada solució és única i que no s’hi pot arribar provant a l’atzar.`
          : `Diseña un escape room educativo sobre ${topic}: una historia breve que enmarca el reto, una secuencia de enigmas encadenados en la que cada respuesta da el código o la pista para el candado siguiente, y una misión final. Cada enigma debe exigir usar los contenidos de aprendizaje, no solo adivinar. Para cada enigma: enunciado para el alumnado, tipo de candado o código, solución y dos pistas graduadas. Añade los materiales imprimibles, cómo montar la sala con candados de papel o digitales (por ejemplo, un formulario con validación de respuestas), la organización de los grupos, la temporización y, en un apartado aparte, la hoja de soluciones para el docente. Comprueba que cada solución es única y que no se puede llegar a ella probando al azar.`,
    'reading-comprehension': () =>
      language === 'en'
        ? `Prepare a graded reading comprehension activity about ${topic}. If a source text is provided, use it exactly and do not change it; otherwise write a text suited to the level, without invented data that looks real. Then add: key vocabulary with short definitions, and questions in three blocks, the same number in each: literal (information stated in the text), inferential (relating ideas and deducing) and critical (giving an opinion with reasons and connecting with the student's world). Mark the level of each question and, in a separate section, give the teacher the expected answers and what to look for in open answers.`
        : catalan
          ? `Prepara una activitat de lectura comprensiva graduada sobre ${topic}. Si s’aporta un text de partida, fes-lo servir tal com és, sense canviar-lo; si no, escriu un text adequat al nivell, sense dades inventades que semblen reals. Després inclou: vocabulari clau amb definicions breus i preguntes en tres blocs, amb el mateix nombre en cadascun: literals (informació que diu el text), inferencials (relacionar idees i deduir) i crítiques (opinar amb arguments i connectar amb el món de l’alumnat). Marca el nivell de cada pregunta i, en un apartat separat, dona al docent les respostes esperades i què cal valorar en les respostes obertes.`
          : `Prepara una actividad de lectura comprensiva graduada sobre ${topic}. Si se aporta un texto de partida, úsalo tal cual, sin cambiarlo; si no, escribe un texto adecuado al nivel, sin datos inventados que parezcan reales. Después añade: vocabulario clave con definiciones breves y preguntas en tres bloques, con el mismo número en cada uno: literales (información que dice el texto), inferenciales (relacionar ideas y deducir) y críticas (opinar con argumentos y conectar con el mundo del alumnado). Marca el nivel de cada pregunta y, en un apartado aparte, da al docente las respuestas esperadas y qué valorar en las respuestas abiertas.`,
    'ethical-dilemma': () =>
      language === 'en'
        ? `Create three age-appropriate ethical dilemmas about ${topic}. Each should put two worthwhile values in tension, include perspectives from different stakeholders, and end with open questions rather than a single correct answer.`
        : catalan
          ? `Crea tres dilemes ètics adequats al nivell sobre ${topic}. Cadascun ha d’enfrontar dos valors legítims, incloure perspectives de diferents persones implicades i acabar amb preguntes obertes, sense una única resposta correcta.`
          : `Crea tres dilemas éticos adecuados al nivel sobre ${topic}. Cada uno debe enfrentar dos valores legítimos, incluir perspectivas de distintas personas implicadas y terminar con preguntas abiertas, sin una única respuesta correcta.`,
    'study-plan': () =>
      language === 'en'
        ? `Create a realistic study plan for ${topic}. Use the available time and constraints in the context, alternate focused study with breaks and retrieval practice, and include a flexible catch-up block.`
        : catalan
          ? `Crea un pla d’estudi realista per a ${topic}. Tingues en compte el temps disponible i les condicions del context, alterna estudi concentrat, descansos i pràctica de recuperació, i inclou un bloc flexible per als imprevistos.`
          : `Crea un plan de estudio realista para ${topic}. Ten en cuenta el tiempo disponible y las condiciones del contexto, alterna estudio concentrado, descansos y práctica de recuperación, e incluye un bloque flexible para imprevistos.`,
    'historical-interview': () =>
      `${language === 'en' ? `Role-play an interview with ${topic}. Answer in first person while distinguishing well-established facts from uncertainty; do not invent quotations or claim access to private thoughts. Invite the learner to ask the first question.` : catalan ? `Interpreta una entrevista amb ${topic}. Respon en primera persona i diferencia els fets ben establerts de les incerteses; no inventes cites ni atribueixes pensaments privats. Convida l’estudiant a fer la primera pregunta.` : `Interpreta una entrevista con ${topic}. Responde en primera persona y distingue los hechos bien establecidos de las incertidumbres; no inventes citas ni atribuyas pensamientos privados. Invita al estudiante a hacer la primera pregunta.`}${value('task') ? ` ${value('task')}` : ''}`,
    'coding-activity': () => codingActivityTask(language, topic, value),
    'illustrated-worksheet': () => illustratedWorksheetTask(language, topic, value, raw),
    'profile-adaptation': () => profileAdaptationTask(language, value, raw),
    'school-document': () => schoolDocumentTask(language, value, raw),
    'code-coach': () =>
      `${language === 'en' ? `Review the code below for ${topic}. Explain the first issue and give a hint before showing a correction; adapt the explanation to the learner’s level.` : catalan ? `Revisa el codi següent sobre ${topic}. Explica el primer problema i dona una pista abans de mostrar-ne la correcció; adapta l’explicació al nivell de l’estudiant.` : `Revisa el código siguiente sobre ${topic}. Explica el primer problema y ofrece una pista antes de mostrar una corrección; adapta la explicación al nivel del estudiante.`}${value('task') ? ` ${value('task')}` : ''}`,
    'editable-latex': () => editableLatexTask(language, topic, value),
    'learning-stations': () =>
      language === 'en'
        ? `Design practical learning stations about ${topic}. Propose a manageable number of stations and a timetable that fits the available time, including introduction, transitions, hands-on work and a shared closing reflection. For each station provide the goal, materials, student-ready instructions, expected evidence and teacher support. Explain grouping, rotation and accessible alternatives. If essential logistical details are missing, ask before designing; do not invent supplied constraints.`
        : catalan
          ? `Dissenya estacions d’aprenentatge pràctiques sobre ${topic}. Proposa un nombre assumible d’estacions i un horari que respecte el temps disponible, incloent-hi introducció, transicions, pràctica i tancament compartit. Per a cada estació indica objectiu, materials, instruccions preparades per a l’alumnat, evidències esperades i suport docent. Explica agrupaments, rotació i alternatives accessibles. Si falten dades logístiques imprescindibles, pregunta abans de dissenyar; no inventes les condicions aportades.`
          : `Diseña estaciones de aprendizaje prácticas sobre ${topic}. Propón un número asumible de estaciones y un horario que respete el tiempo disponible, incluyendo introducción, transiciones, práctica y cierre compartido. Para cada estación indica objetivo, materiales, instrucciones listas para el alumnado, evidencias esperadas y apoyo docente. Explica agrupamientos, rotación y alternativas accesibles. Si faltan datos logísticos imprescindibles, pregunta antes de diseñar; no inventes las condiciones aportadas.`,
    'activity-evidence': () =>
      language === 'en'
        ? `Analyse this existing activity: ${value('activity') || '[activity not supplied]'}. If the activity is missing, ask for it before proceeding. Identify a small set of observable learning evidence linked to the supplied objectives and criteria; do not invent curriculum codes or imply alignment has been verified. For each item explain when and how to collect it, propose a proportionate instrument and a constructive feedback example. Distinguish observed evidence from interpretation, avoid personal data and leave assessment decisions to the teacher.`
        : catalan
          ? `Analitza aquesta activitat existent: ${value('activity') || '[activitat no facilitada]'}. Si falta l’activitat, demana-la abans de continuar. Identifica un conjunt reduït d’evidències observables d’aprenentatge vinculades als objectius i criteris aportats; no inventes codis curriculars ni afirmes que s’ha verificat l’alineament. Per a cada evidència explica quan i com recollir-la, proposa un instrument proporcionat i un exemple de retroalimentació constructiva. Distingeix les evidències de les interpretacions, evita dades personals i deixa les decisions d’avaluació al professorat.`
          : `Analiza esta actividad existente: ${value('activity') || '[actividad no facilitada]'}. Si falta la actividad, pídela antes de continuar. Identifica un conjunto reducido de evidencias observables de aprendizaje vinculadas a los objetivos y criterios aportados; no inventes códigos curriculares ni afirmes que se ha verificado la alineación. Para cada evidencia explica cuándo y cómo recogerla, propone un instrumento proporcionado y un ejemplo de retroalimentación constructiva. Distingue las evidencias de las interpretaciones, evita datos personales y deja las decisiones de evaluación al profesorado.`,
    flashcards: () =>
      language === 'en'
        ? `Create ${value('questionCount') || '10'} flashcards about ${topic}, appropriate for the specified learners and objectives. For each card give a numbered front with one clear question or cue and a numbered back with a concise, accurate answer. Include a mix of recall and understanding or application when appropriate. Use any supplied source text as the basis; flag uncertainty or gaps instead of inventing facts. Arrange matching fronts and backs clearly so they can be copied or printed, and suggest a brief retrieval practice routine. Do not claim a physical print layout or imported file has been tested.`
        : catalan
          ? `Crea ${value('questionCount') || '10'} targetes de memòria sobre ${topic}, adequades al nivell i als objectius indicats. En cada targeta presenta l’anvers numerat amb una pregunta o pista clara i el revers amb el mateix número i una resposta breu i precisa. Combina record, comprensió i aplicació segons el nivell. Pren com a base el text aportat, si n’hi ha, i assenyala els dubtes o buits sense inventar dades. Organitza anversos i reversos per a copiar-los o imprimir-los i proposa una rutina breu de recuperació de la informació. No afirmes que s’ha provat la impressió ni cap importació.`
          : `Crea ${value('questionCount') || '10'} tarjetas de memoria sobre ${topic}, adecuadas al nivel y a los objetivos indicados. En cada tarjeta presenta el anverso numerado con una pregunta o pista clara y el reverso con el mismo número y una respuesta breve y precisa. Combina recuerdo, comprensión y aplicación cuando sea adecuado. Toma como base el texto aportado, si lo hay, y señala dudas o lagunas sin inventar datos. Organiza anversos y reversos para poder copiarlos o imprimirlos y propone una rutina breve de recuperación de la información. No afirmes que se ha probado la impresión ni ninguna importación.`,
    'prompt-coach': () => {
      const idea = value('coachIdea')
      const original = value('coachSource')
      const input = [
        idea && `${language === 'en' ? 'Goal' : catalan ? 'Objectiu' : 'Objetivo'}: ${idea}`,
        original &&
          `${language === 'en' ? 'Prompt to improve' : catalan ? 'Prompt a millorar' : 'Prompt para mejorar'}:\n${original}`,
      ]
        .filter(Boolean)
        .join('\n\n')
      return language === 'en'
        ? `Help the teacher design or improve a reusable educational prompt, not carry out the underlying task. Teacher input:\n${input || '[No idea or prompt supplied yet]'}\nFirst identify the essential information missing for this particular goal, taking supplied details into account. If necessary ask at most three concise questions, one at a time, waiting for each answer; do not repeat information already given. If nothing essential is missing, proceed directly. If the teacher supplies an existing prompt, preserve its intent, useful details and constraints. Then deliver a complete prompt ready to copy into a new chat, with relevant context, the task, constraints, output and a check for accuracy. Do not invent curriculum requirements or learner details. Keep the finished prompt distinct from a short explanation of the main improvements. Never complete the underlying task unless the teacher explicitly asks afterwards.`
        : catalan
          ? `Ajuda el professorat a dissenyar o millorar un prompt educatiu reutilitzable, sense executar la tasca de fons. Informació aportada:\n${input || '[Encara no s’ha facilitat cap idea ni prompt]'}\nPrimer identifica quina informació essencial falta per a aquest objectiu, tenint en compte les dades ja aportades. Si cal, formula un màxim de tres preguntes concises, una cada vegada, i espera cada resposta; evita repetir la informació ja facilitada. Si no falta res essencial, continua directament. Si hi ha un prompt existent, conserva la intenció, els detalls útils i les condicions. Després entrega un prompt complet per a copiar en una conversa nova, amb context pertinent, tasca, condicions, format i comprovació de l’exactitud. Evita inventar requisits curriculars o dades de l’alumnat. Separa el prompt final d’una explicació breu dels canvis principals. Evita fer la tasca de fons si el professorat no ho demana després.`
          : `Ayuda al profesorado a diseñar o mejorar un prompt educativo reutilizable, sin realizar la tarea de fondo. Información aportada:\n${input || '[Todavía no se ha facilitado ninguna idea ni prompt]'}\nPrimero identifica qué información esencial falta para este objetivo, teniendo en cuenta los datos ya aportados. Si hace falta, formula un máximo de tres preguntas breves, una cada vez, y espera cada respuesta; no repitas información ya facilitada. Si no falta nada esencial, continúa directamente. Si hay un prompt existente, conserva su intención, los detalles útiles y las condiciones. Después entrega un prompt completo para copiar en una conversación nueva, con contexto pertinente, tarea, condiciones, formato y comprobación de exactitud. No inventes requisitos curriculares ni datos del alumnado. Separa el prompt final de una explicación breve de los cambios principales. No realices la tarea de fondo salvo que el profesorado lo pida después.`
    },
    'critical-analysis': () => criticalAnalysisTask(language, value, raw),
    ...Object.fromEntries(
      supportTemplateIds.map((id) => [id, () => educationalSupportTask(id, language, topic) as string]),
    ),
    ...Object.fromEntries(classActivityIds.map((id) => [id, () => classActivityTask(id, language, topic, value)])),
    'expression-options': () =>
      language === 'en'
        ? `For the activity ${activity}, propose three feasible alternative ways for learners to demonstrate the same learning. For each, give instructions, resources, accessibility supports, evidence and how the supplied assessment criteria apply. Explain any trade-offs and ask for missing objectives or criteria rather than inventing them. The teacher checks equivalence and makes the assessment decisions.`
        : catalan
          ? `Per a l’activitat ${activity}, proposa tres maneres alternatives i viables de demostrar els mateixos aprenentatges. Per a cadascuna, indica instruccions, recursos, suports d’accessibilitat, evidències i aplicació dels criteris d’avaluació aportats. Explica les diferències i demana els objectius o criteris que falten sense inventar-los. El professorat comprova l’equivalència i pren les decisions d’avaluació.`
          : `Para la actividad ${activity}, propón tres maneras alternativas y viables de demostrar los mismos aprendizajes. Para cada una, indica instrucciones, recursos, apoyos de accesibilidad, evidencias y aplicación de los criterios de evaluación aportados. Explica las diferencias y pide los objetivos o criterios que falten sin inventarlos. El profesorado comprueba la equivalencia y toma las decisiones de evaluación.`,
    'virtual-classroom-review': () =>
      language === 'en'
        ? 'Review the supplied description of a virtual classroom or unit. If it is missing, ask for the structure and materials. Identify navigation, clarity, accessibility and workload issues based on the evidence provided; distinguish observations from assumptions. Prioritise practical improvements, suggest an improved sequence and a short student checklist. Do not claim to have accessed links or tested accessibility.'
        : catalan
          ? 'Revisa la descripció aportada d’una aula virtual o unitat. Si falta, demana l’estructura i els materials. Identifica dificultats de navegació, claredat, accessibilitat i càrrega de treball segons les evidències disponibles; separa observacions i hipòtesis. Prioritza millores pràctiques, proposa una seqüència millorada i una llista breu per a l’alumnat. No afirmes haver accedit a enllaços ni haver comprovat l’accessibilitat.'
          : 'Revisa la descripción aportada de un aula virtual o unidad. Si falta, pide la estructura y los materiales. Identifica dificultades de navegación, claridad, accesibilidad y carga de trabajo según las evidencias disponibles; separa observaciones e hipótesis. Prioriza mejoras prácticas, propone una secuencia mejorada y una lista breve para el alumnado. No afirmes haber accedido a enlaces ni comprobado la accesibilidad.',
    'ai-literacy-activity': () =>
      language === 'en'
        ? `Design a practical, age-appropriate activity about critical use of AI on ${topic}. Include objectives, timing, materials, steps to compare and verify a supplied or clearly fictional AI response, questions about bias and limitations, and a reflection on responsible use. Provide a teacher guide, expected observations and an offline alternative. Do not invent sources or ask for personal data.`
        : catalan
          ? `Dissenya una activitat pràctica sobre l’ús crític de la IA en ${topic}, adequada a l’edat. Inclou objectius, temps, materials, passos per a contrastar i verificar una resposta d’IA aportada o clarament fictícia, preguntes sobre biaixos i limitacions i una reflexió sobre l’ús responsable. Afig una guia docent, observacions esperades i una alternativa sense connexió. No inventes fonts ni demanes dades personals.`
          : `Diseña una actividad práctica sobre el uso crítico de la IA en ${topic}, adecuada a la edad. Incluye objetivos, tiempos, materiales, pasos para contrastar y verificar una respuesta de IA aportada o claramente ficticia, preguntas sobre sesgos y limitaciones y una reflexión sobre el uso responsable. Añade una guía docente, observaciones esperadas y una alternativa sin conexión. No inventes fuentes ni pidas datos personales.`,
    'group-error-analysis': () =>
      language === 'en'
        ? `Analyse the group-level errors about ${topic} from the supplied observations or aggregate results. If no observations are supplied, ask for them before analysing. Separate evidence from tentative explanations; do not diagnose or label learners. Propose targeted short activities, accessible supports and a follow-up check, with feasible timing. Do not invent results or curriculum references; keep assessment decisions with the teacher.`
        : catalan
          ? `Analitza els errors del grup sobre ${topic} a partir de les observacions o els resultats agregats aportats. Si no hi ha observacions, demana-les abans d’analitzar. Separa les evidències de les possibles explicacions, sense diagnosticar ni etiquetar l’alumnat. Proposa activitats breus de reforç, suports accessibles i una comprovació posterior, amb temps viable. No s’han d’inventar resultats ni referències curriculars; la decisió d’avaluació correspon al professorat.`
          : `Analiza los errores del grupo sobre ${topic} a partir de las observaciones o resultados agregados aportados. Si no hay observaciones, pídelas antes de analizar. Separa las evidencias de las posibles explicaciones, sin diagnosticar ni etiquetar al alumnado. Propón actividades breves de refuerzo, apoyos accesibles y una comprobación posterior, con tiempos viables. No inventes resultados ni referencias curriculares; la decisión de evaluación corresponde al profesorado.`,
    'unit-reflection': () =>
      language === 'en'
        ? `Help the teacher reflect on the completed unit about ${topic} using only the supplied observations. If observations are missing, ask for them first. Separate what happened from interpretation and uncertainty. Identify what worked, remaining difficulties and possible causes without blame; suggest two or three practical changes, how to carry them out next time and what evidence would show whether they helped. Do not invent outcomes.`
        : catalan
          ? `Ajuda el professorat a reflexionar sobre la unitat acabada de ${topic} només amb les observacions aportades. Si falten observacions, demana-les primer. Separa els fets de les interpretacions i els dubtes. Identifica què ha funcionat, les dificultats pendents i possibles causes sense culpabilitzar; proposa dos o tres canvis pràctics, com aplicar-los la pròxima vegada i quines evidències permetrien valorar-los. No s’han d’inventar resultats.`
          : `Ayuda al profesorado a reflexionar sobre la unidad terminada de ${topic} usando solo las observaciones aportadas. Si faltan observaciones, pídelas primero. Separa los hechos de las interpretaciones y las dudas. Identifica qué ha funcionado, las dificultades pendientes y posibles causas sin culpabilizar; propón dos o tres cambios prácticos, cómo aplicarlos la próxima vez y qué evidencias permitirían valorarlos. No inventes resultados.`,
    documentary: () =>
      language === 'en'
        ? `Create a short documentary about this topic: ${topic}. It is told on an investigation board with a real map, pinned images and typed notes. Take into account the audience and objective given. Follow the phase method: research and verify first, then the script, and do not build anything until the script is approved.`
        : language === 'ca-valencia'
          ? `Crea un documental breu sobre este tema: ${topic}. Es conta sobre un tauler d’investigació amb un mapa real, imatges clavades i notes teclejades. Tingues en compte el públic i l’objectiu indicats. Seguix el mètode per fases: primer investiga i verifica, després el guió, i no construïsques res fins que s’aprove el guió.`
          : language === 'ca'
            ? `Crea un documental breu sobre aquest tema: ${topic}. S’explica sobre un tauler d’investigació amb un mapa real, imatges clavades i notes picades a màquina. Tingues en compte el públic i l’objectiu indicats. Segueix el mètode per fases: primer investiga i verifica, després el guió, i no construeixis res fins que s’aprovi el guió.`
            : `Crea un documental breve sobre este tema: ${topic}. Se cuenta sobre un tablero de investigación con un mapa real, imágenes clavadas y notas mecanografiadas. Ten en cuenta el público y el objetivo indicados. Sigue el método por fases: primero investiga y verifica, después el guion, y no construyas nada hasta que se apruebe el guion.`,
  }

  // Encargos de planificación y actividades que nombran lo que promete la herramienta.
  const opening = designOpenings[language][templateId]
  const build =
    taskBuilders[templateId] || (() => (opening ? `${opening} ${topic}.` : value('task') || `${d.design} ${topic}.`))
  return asksOnlyForImagePrompt(templateId, raw.aiTool) ? build() : `${build()}${deliverablesFor(templateId, language)}`
}
