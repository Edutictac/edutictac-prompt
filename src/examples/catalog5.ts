import type { Example } from '../examples'

export const examples5: Record<string, Example> = {
  'activity-evidence': {
    options: { level: 'ESO' },
    es: {
      subject: 'Ciencias',
      activity: 'En grupos elaboran un cartel sobre cómo ahorrar agua en el centro y explican sus propuestas.',
      objectives: 'Justificar medidas de ahorro de agua.',
      criteria: 'Argumenta propuestas a partir de datos.',
    },
    va: {
      subject: 'Ciències',
      activity: 'En grups elaboren un cartell sobre com estalviar aigua al centre i expliquen les propostes.',
      objectives: 'Justificar mesures d’estalvi d’aigua.',
      criteria: 'Argumenta propostes a partir de dades.',
    },
    en: {
      subject: 'Science',
      activity: 'Groups make a poster on saving water at school and explain their suggestions.',
      objectives: 'Justify water-saving measures.',
      criteria: 'Supports proposals with evidence.',
    },
  },
  flashcards: {
    options: { level: 'Primaria', questionCount: '10' },
    es: {
      subject: 'Ciencias',
      topic: 'El ciclo del agua',
      objectives: 'Recordar las fases y explicar ejemplos cotidianos.',
    },
    va: {
      subject: 'Ciències',
      topic: 'El cicle de l’aigua',
      objectives: 'Recordar les fases i explicar exemples quotidians.',
    },
    en: {
      subject: 'Science',
      topic: 'The water cycle',
      objectives: 'Recall the stages and explain everyday examples.',
    },
  },
  'prompt-coach': {
    options: { level: 'ESO' },
    es: {
      coachIdea: 'Quiero que mi clase aprenda a contrastar noticias sobre el cambio climático.',
      coachSource: '',
      subject: 'Ciencias',
    },
    va: {
      coachIdea: 'Vull que la classe aprenga a contrastar notícies sobre el canvi climàtic.',
      coachSource: '',
      subject: 'Ciències',
    },
    en: {
      coachIdea: 'I want my class to learn to check news about climate change.',
      coachSource: '',
      subject: 'Science',
    },
  },
  'critical-analysis': {
    options: {
      level: 'ESO',
      analysisPurpose: 'Actividad para que el alumnado detecte si es fiable',
      contentType: 'Publicación en redes sociales',
    },
    es: {
      subject: 'Ciencias',
      topic: 'El cambio climático',
      sourceText:
        'URGENTE: un estudio demuestra que el hielo del Ártico ha aumentado un 60 % en los últimos años y que el calentamiento global es un invento. Los medios no quieren que lo sepas. ¡Compártelo antes de que lo borren!',
    },
    va: {
      subject: 'Ciències',
      topic: 'El canvi climàtic',
      sourceText:
        'URGENT: un estudi demostra que el gel de l’Àrtic ha augmentat un 60 % en els últims anys i que l’escalfament global és un invent. Els mitjans no volen que ho sàpies. Compartix-ho abans que ho esborren!',
    },
    ca: {
      sourceText:
        'URGENT: un estudi demostra que el gel de l’Àrtic ha augmentat un 60 % en els últims anys i que l’escalfament global és un invent. Els mitjans no volen que ho sàpigues. Comparteix-ho abans que ho esborrin!',
    },
    en: {
      subject: 'Science',
      topic: 'Climate change',
      sourceText:
        'BREAKING: a study proves Arctic ice has grown 60% in recent years and that global warming is a hoax. The media do not want you to know. Share this before it gets deleted!',
    },
  },
  'group-error-analysis': {
    options: { level: 'ESO' },
    es: {
      subject: 'Matemáticas',
      topic: 'Fracciones',
      sourceText:
        'En 18 ejercicios, 12 respuestas sumaron numeradores y denominadores; 4 fueron correctas y 2 quedaron en blanco.',
      objectives: 'Comprender la suma de fracciones',
      constraints: 'Una sesión de 30 minutos',
    },
    va: {
      subject: 'Matemàtiques',
      topic: 'Fraccions',
      sourceText:
        'En 18 exercicis, 12 respostes han sumat numeradors i denominadors; 4 han sigut correctes i 2 han quedat en blanc.',
      objectives: 'Comprendre la suma de fraccions',
      constraints: 'Una sessió de 30 minuts',
    },
    en: {
      subject: 'Mathematics',
      topic: 'Fractions',
      sourceText: 'Of 18 answers, 12 added numerators and denominators; 4 were correct and 2 were blank.',
      objectives: 'Understand fraction addition',
      constraints: 'One 30-minute lesson',
    },
  },
  'unit-reflection': {
    options: { level: 'Primaria' },
    es: {
      subject: 'Ciencias',
      topic: 'El ciclo del agua',
      sourceText:
        'Las maquetas ayudaron a explicar la evaporación; varias explicaciones confundían condensación y precipitación. Faltó tiempo para el cierre.',
      objectives: 'Explicar el ciclo del agua',
      constraints: 'Próxima unidad: cuatro sesiones',
    },
    va: {
      subject: 'Ciències',
      topic: 'El cicle de l’aigua',
      sourceText:
        'Les maquetes han ajudat a explicar l’evaporació; algunes explicacions confonien condensació i precipitació. Ha faltat temps per al tancament.',
      objectives: 'Explicar el cicle de l’aigua',
      constraints: 'Pròxima unitat: quatre sessions',
    },
    en: {
      subject: 'Science',
      topic: 'The water cycle',
      sourceText:
        'Models helped explain evaporation; several explanations confused condensation with precipitation. There was too little time for the closing discussion.',
      objectives: 'Explain the water cycle',
      constraints: 'Next unit: four lessons',
    },
  },
  'expression-options': {
    options: { level: 'ESO' },
    es: {
      subject: 'Ciencias',
      activity: 'Explicar el ciclo del agua',
      objectives: 'Explicar los cambios de estado',
      criteria: 'Precisión y relaciones entre procesos',
    },
    va: {
      subject: 'Ciències',
      activity: 'Explicar el cicle de l’aigua',
      objectives: 'Explicar els canvis d’estat',
      criteria: 'Precisió i relacions entre processos',
    },
    en: {
      subject: 'Science',
      activity: 'Explain the water cycle',
      objectives: 'Explain changes of state',
      criteria: 'Accuracy and relationships between processes',
    },
  },
  'virtual-classroom-review': {
    options: { level: 'ESO' },
    es: {
      subject: 'Ciencias',
      sourceText: 'Unidad con diez PDF, tres tareas sin fechas y enlaces sin descripción.',
      objectives: 'Comprender los ecosistemas',
    },
    va: {
      subject: 'Ciències',
      sourceText: 'Unitat amb deu PDF, tres tasques sense dates i enllaços sense descripció.',
      objectives: 'Comprendre els ecosistemes',
    },
    en: {
      subject: 'Science',
      sourceText: 'A unit with ten PDFs, three tasks without dates and undescribed links.',
      objectives: 'Understand ecosystems',
    },
  },
  'ai-literacy-activity': {
    options: { level: 'ESO' },
    es: {
      subject: 'Ciencias',
      topic: 'Cambio climático',
      objectives: 'Contrastar afirmaciones con fuentes fiables',
      duration: '45 minutos',
    },
    va: {
      subject: 'Ciències',
      topic: 'Canvi climàtic',
      objectives: 'Contrastar afirmacions amb fonts fiables',
      duration: '45 minuts',
    },
    en: {
      subject: 'Science',
      topic: 'Climate change',
      objectives: 'Check claims against reliable sources',
      duration: '45 minutes',
    },
  },
  'support-plan': {
    options: { level: 'ESO' },
    es: {
      subject: 'Matemáticas',
      topic: 'Un alumno con dificultades de comprensión lectora',
      sourceText:
        'Le cuesta entender los enunciados de los problemas; rinde mejor con apoyos visuales y tareas cortas.',
      objectives: 'Resolver problemas con ayuda de esquemas',
      duration: 'Un trimestre',
    },
    va: {
      subject: 'Matemàtiques',
      topic: 'Un alumne amb dificultats de comprensió lectora',
      sourceText:
        'Li costa entendre els enunciats dels problemes; rendeix millor amb suports visuals i tasques curtes.',
      objectives: 'Resoldre problemes amb l’ajuda d’esquemes',
      duration: 'Un trimestre',
    },
    en: {
      subject: 'Mathematics',
      topic: 'A student with reading comprehension difficulties',
      sourceText: 'Finds problem statements hard to understand; works better with visual supports and short tasks.',
      objectives: 'Solve problems with the help of diagrams',
      duration: 'One term',
    },
  },
  'recovery-plan': {
    options: { level: 'ESO' },
    es: {
      subject: 'Lengua',
      topic: 'Análisis sintáctico de la oración simple',
      sourceText: 'Confunden sujeto y complementos; fallan al identificar el verbo.',
      objectives: 'Analizar oraciones simples',
      duration: 'Cuatro semanas',
    },
    va: {
      subject: 'Llengua',
      topic: 'Anàlisi sintàctica de l’oració simple',
      sourceText: 'Confonen subjecte i complements; fallen en identificar el verb.',
      objectives: 'Analitzar oracions simples',
      duration: 'Quatre setmanes',
    },
    en: {
      subject: 'Language',
      topic: 'Syntactic analysis of simple sentences',
      sourceText: 'They confuse subject and complements; they fail to identify the verb.',
      objectives: 'Analyse simple sentences',
      duration: 'Four weeks',
    },
  },
  'student-report': {
    options: { level: 'Primaria' },
    es: {
      subject: 'Ciencias',
      sourceText:
        'A.: participa mucho y hace preguntas; le cuesta terminar las tareas a tiempo. M.: trabajo cuidado; poco dispuesta a hablar en grupo.',
      constraints: 'Máximo 60 palabras por comentario',
    },
    va: {
      subject: 'Ciències',
      sourceText:
        'A.: participa molt i fa preguntes; li costa acabar les tasques a temps. M.: treball cuidat; poc disposada a parlar en grup.',
      constraints: 'Màxim 60 paraules per comentari',
    },
    en: {
      subject: 'Science',
      sourceText:
        'A.: participates a lot and asks questions; struggles to finish tasks on time. M.: careful work; reluctant to speak in groups.',
      constraints: 'Maximum 60 words per comment',
    },
  },
  'structured-debate': {
    options: { level: 'Bachillerato' },
    es: {
      subject: 'Filosofía',
      topic: '¿Deben los móviles prohibirse en los institutos?',
      objectives: 'Argumentar y rebatir con respeto',
      duration: 'Dos sesiones de 50 minutos',
    },
    va: {
      subject: 'Filosofia',
      topic: 'Han de prohibir-se els mòbils als instituts?',
      objectives: 'Argumentar i rebatre amb respecte',
      duration: 'Dues sessions de 50 minuts',
    },
    en: {
      subject: 'Philosophy',
      topic: 'Should mobile phones be banned in schools?',
      objectives: 'Argue and rebut respectfully',
      duration: 'Two 50-minute sessions',
    },
  },
  'group-cohesion': {
    options: { level: 'ESO' },
    es: {
      topic: 'La cohesión del grupo tras el cambio de curso',
      sourceText: 'Grupo nuevo con subgrupos muy marcados y poca colaboración.',
      duration: '50 minutos',
    },
    va: {
      topic: 'La cohesió del grup després del canvi de curs',
      sourceText: 'Grup nou amb subgrups molt marcats i poca col·laboració.',
      duration: '50 minuts',
    },
    en: {
      topic: 'Group cohesion after the change of year',
      sourceText: 'New group with marked subgroups and little collaboration.',
      duration: '50 minutes',
    },
  },
  documentary: {
    options: {
      level: 'ESO',
      docCreator: 'Lo crea el alumnado',
      docFormat: 'Horizontal 16:9',
      duration: '1 minuto',
      docMapStyle: 'Antiguo (sepia)',
      tone: 'Intriga y misterio',
      voice: 'Voz del navegador',
      docMusic: 'Música ambiental generada',
      outputFormat: 'Guion y plan de producción',
    },
    es: {
      subject: 'Geografía e Historia',
      topic: 'Cómo se descifró la máquina Enigma en la Segunda Guerra Mundial',
      objectives: 'Comprender el papel de la criptografía en la guerra y distinguir hechos verificados de leyendas.',
      audience: 'Alumnado de 4.º de ESO',
      mustShow: 'Que fue un trabajo colectivo, con muchas mujeres en el equipo.',
      avoid: 'Escenas violentas y presentar a una sola persona como única responsable.',
    },
    va: {
      subject: 'Geografia i Història',
      topic: 'Com es va desxifrar la màquina Enigma en la Segona Guerra Mundial',
      objectives: 'Comprendre el paper de la criptografia en la guerra i distingir fets verificats de llegendes.',
      audience: 'Alumnat de 4t d’ESO',
      mustShow: 'Que va ser un treball col·lectiu, amb moltes dones en l’equip.',
      avoid: 'Escenes violentes i presentar una sola persona com a única responsable.',
    },
    ca: {
      mustShow: 'Que va ser una feina col·lectiva, amb moltes dones a l’equip.',
    },
    en: {
      subject: 'History',
      topic: 'How the Enigma machine was broken in the Second World War',
      objectives: 'Understand the role of cryptography in the war and tell verified facts apart from legends.',
      audience: 'Year 11 students',
      mustShow: 'That it was collective work, with many women on the team.',
      avoid: 'Violent scenes and presenting a single person as solely responsible.',
    },
  },
}
