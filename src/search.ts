import { translations } from './locales'
import { getTemplateName } from './prompts/form/labels'
import { templates } from './templates'
import type { Language, PromptTemplate } from './types'

const languages: Language[] = ['es', 'ca-valencia', 'ca', 'en']

// Sinónimos y necesidades reales del profesorado que no aparecen en el nombre
// de la plantilla. Se mezclan los cuatro idiomas porque la búsqueda normaliza
// y compara todo el texto, sin importar el idioma activo de la interfaz.
const keywords: Record<string, string[]> = {
  'learning-situation': ['programacion', 'unidad didactica', 'situacion de aprendizaje', 'ud', 'lomloe'],
  lesson: ['sesion', 'clase', 'planificacion diaria', 'plan de clase'],
  sequence: ['secuencia', 'unidades', 'programacion', 'itinerario'],
  'competency-activity': ['competencial', 'competencias clave', 'tarea competencial'],
  project: ['abp', 'pbl', 'proyecto', 'interdisciplinar'],
  challenge: ['reto', 'problema', 'abp', 'pbl'],
  rubric: ['rubrica', 'evaluacion', 'criterios', 'niveles', 'desempeno', 'csv', 'aules', 'moodle'],
  checklist: ['lista de cotejo', 'verificacion', 'observacion', 'coteig'],
  'rating-scale': ['escala', 'valoracion', 'estimacion', 'niveles'],
  'systematic-observation': ['observacion', 'registro', 'seguimiento', 'aula'],
  portfolio: ['portafolio', 'carpeta', 'evidencias', 'aprendizaje'],
  production: ['produccion', 'tarea', 'alumnado', 'trabajo'],
  'written-test': ['examen', 'prueba escrita', 'control', 'evaluacion', 'test'],
  product: ['producto final', 'artefacto', 'elaboracion'],
  presentation: ['exposicion', 'presentacion oral', 'hablar en publico', 'oratoria'],
  h5p: ['h5p', 'interactivo', 'aules', 'moodle'],
  scorm: ['scorm', 'paquete', 'aules', 'moodle'],
  'html-game': ['juego', 'videojuego', 'gamificacion', 'html', 'interactivo'],
  gift: ['gift', 'banco de preguntas', 'aules', 'moodle', 'test', 'examen'],
  qti: ['moodle', 'xml', 'preguntas', 'cuestionario', 'aules', 'qti'],
  'common-cartridge': ['common cartridge', 'imscc', 'ims', 'paquete', 'cartucho'],
  feedback: ['feedback', 'retroalimentacion', 'comentarios', 'formativas'],
  'three-levels': ['tres niveles', 'multinivel', 'diversidad', 'niveles'],
  'easy-reading': ['lectura facil', 'accesibilidad', 'simplificar', 'adaptar texto'],
  'bias-check': ['sesgos', 'genero', 'diversidad', 'revision critica'],
  'glossary-support': ['glosario', 'vocabulario', 'apoyos visuales', 'definiciones'],
  'family-note': ['familias', 'comunicacion', 'circular', 'nota informativa'],
  'tutoring-script': ['tutoria', 'guion', 'entrevista', 'familias'],
  free: ['constructor libre', 'personalizado', 'a medida', 'libre'],
  'scientific-illustration': ['ilustracion', 'cientifica', 'imagen', 'dibujo', 'esquema visual'],
  infographic: ['infografia', 'cartel', 'poster', 'visual'],
  'mind-map': ['mapa mental', 'esquema', 'mermaid', 'diagrama'],
  'explainer-video': [
    'video',
    'pelicula',
    'animacion',
    'pixel art',
    'acuarela',
    'storyboard',
    'guion',
    'explicativo',
    'documental',
  ],
  'udl-review': ['dua', 'revision', 'accesibilidad', 'actividad'],
  'udl-matrix': ['dua', 'matriz', 'principios', 'planificacion'],
  'student-tutor': ['tutor', 'alumno', 'acompanamiento', 'estudio'],
  analogies: ['analogias', 'metaforas', 'explicar', 'comparaciones'],
  participation: ['participacion', 'equitativa', 'turnos de palabra', 'aula'],
  'conflict-mediation': ['conflicto', 'mediacion', 'convivencia', 'resolucion'],
  worksheet: [
    'ficha',
    'fitxa',
    'worksheet',
    'imprimible',
    'ejercicios',
    'solucionario',
    'word',
    'pasatiempos',
    'passatemps',
    'sopa de letras',
    'sopa de lletres',
    'crucigrama',
    'mots encreuats',
    'accesible',
    'dislexia',
  ],
  'coloring-page': ['colorear', 'pintar', 'colorear dibujos', 'dibuix', 'colouring', 'coloring', 'a4'],
  'illustrated-worksheet': [
    'ficha ilustrada',
    'fitxa il·lustrada',
    'colorear',
    'pintar',
    'imagen',
    'imatge',
    'gamificada',
    'laberinto',
    'unir puntos',
    'diferencias',
    'tematica',
    'infantil',
  ],
  'case-study': ['caso practico', 'cas practic', 'supuesto', 'suposit', 'fp', 'empresa', 'problema'],
  'lab-guide': ['laboratorio', 'laboratori', 'taller', 'practica', 'experimento', 'seguridad', 'guion'],
  'class-presentation': ['presentacion', 'presentacio', 'diapositivas', 'powerpoint', 'gamma', 'canva', 'exposicion'],
  'escape-room': ['escape room', 'breakout', 'enigmas', 'candados', 'cadenats', 'gamificacion', 'reto'],
  'reading-comprehension': ['lectura', 'comprension', 'comprensio', 'texto', 'literal', 'inferencial', 'vocabulario'],
  'multiple-choice': ['test', 'tipo test', 'cuestionario', 'opcion multiple', 'examen'],
  'ethical-dilemma': ['dilema', 'etico', 'debate', 'valores'],
  'study-plan': ['plan de estudio', 'organizacion', 'habitos', 'estudiar'],
  'historical-interview': ['entrevista', 'personaje historico', 'historia', 'biografia'],
  'coding-activity': [
    'ficha',
    'actividad',
    'programacion',
    'bloques',
    'scratch',
    'robot',
    'bee-bot',
    'pensamiento computacional',
    'robotica',
    'blockly',
  ],
  'code-coach': ['codigo', 'programacion', 'revisar', 'errores', 'depurar'],
  'profile-adaptation': [
    'adaptacion',
    'adaptacio',
    'tdah',
    'dislexia',
    'tea',
    'autismo',
    'altas capacidades',
    'necesidades especificas',
    'nese',
    'perfil',
    'accesibilidad',
  ],
  'school-document': [
    'acta',
    'memoria',
    'informe',
    'plan de refuerzo',
    'recuperacion',
    'reclamacion',
    'direccion',
    'documento',
    'burocracia',
    'administracion',
  ],
  'editable-latex': [
    'latex',
    'fórmulas',
    'formulas',
    'equacions',
    'ecuaciones',
    'equations',
    'cálculos',
    'calculations',
    'editable',
    'matemáticas',
    'word',
    'overleaf',
  ],
  'learning-stations': ['estaciones', 'racons', 'rotación', 'stations', 'prácticas'],
  'activity-evidence': ['evidencias', 'observación', 'evaluación formativa', 'evidence', 'assessment'],
  flashcards: ['tarjetas', 'memoria', 'repaso', 'recuperación', 'targetes', 'flashcards', 'retrieval'],
  'prompt-coach': ['crear prompt', 'mejorar prompt', 'asistente', 'ayuda', 'idea', 'prompt designer', 'assistant'],
  'critical-analysis': [
    'bulos',
    'noticias falsas',
    'fake news',
    'deepfake',
    'desinformacion',
    'verificar',
    'fuentes',
    'alfabetizacion mediatica',
    'pensamiento critico',
    'respuesta de la ia',
  ],
  'group-error-analysis': ['errores frecuentes', 'refuerzo', 'resultados del grupo', 'misconceptions'],
  'expression-options': ['dua', 'alternativas evaluación', 'demostrar aprendizaje', 'multiple means of expression'],
  'virtual-classroom-review': ['aules', 'moodle', 'aula virtual', 'carga de trabajo', 'lms'],
  'ai-literacy-activity': ['alfabetización ia', 'sesgos', 'verificar ia', 'ai literacy'],
  'support-plan': [
    'aci',
    'nese',
    'nee',
    'plan de apoyo',
    'pla de suport',
    'adaptación curricular',
    'support plan',
    'pti',
  ],
  'recovery-plan': ['recuperación', 'recuperació', 'refuerzo', 'reforç', 'suspensos', 'pendientes', 'recovery'],
  'student-report': [
    'informe familias',
    'informe famílies',
    'boletín',
    'butlletí',
    'comentarios notas',
    'report comments',
  ],
  'structured-debate': ['debate', 'debat', 'tertulia', 'tertúlia', 'oratoria', 'argumentar'],
  'group-cohesion': ['tutoría', 'tutoria', 'convivencia', 'convivència', 'cohesión', 'cohesió', 'acoso', 'assetjament'],
  'unit-reflection': ['reflexión docente', 'reflexión práctica', 'mejora unidad', 'teacher reflection'],
  documentary: [
    'documental',
    'documentary',
    'vídeo',
    'video',
    'mapa',
    'historia',
    'història',
    'reels',
    'shorts',
    'tiktok',
    'ken burns',
  ],
  'word-search': ['pasatiempo', 'passatemps', 'vocabulario', 'puzzle', 'wordsearch'],
  crossword: ['palabras cruzadas', 'pasatiempo', 'passatemps', 'vocabulario', 'puzzle'],
  'true-false': ['afirmaciones', 'cierto', 'cert', 'test', 'quiz'],
  'fill-gaps': ['rellenar', 'frases', 'cloze', 'banco de palabras', 'espais'],
  matching: ['parejas', 'relacionar', 'unir', 'memory', 'parelles'],
  ordering: ['línea del tiempo', 'cronología', 'pasos', 'timeline', 'passos'],
  classifying: ['categorías', 'agrupar', 'sorting', 'ordenar por grupos'],
  'listening-comprehension': ['audio', 'comprensión oral', 'listening', 'idiomas', 'música', 'transcripción'],
  'calculation-worksheet': [
    'matemáticas',
    'sumas',
    'restas',
    'multiplicar',
    'dividir',
    'operaciones',
    'problemas',
    'maths',
  ],
  'exercise-battery': ['ejercicios variados', 'repaso', 'test', 'quiz', 'mixto'],
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[·’'`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const languageText = (language: Language, key: string) => translations[language][key] || ''

export function templateSearchText(template: PromptTemplate): string {
  const names = languages.map((language) => getTemplateName(template.id, translations[language]))
  const categories = languages.map((language) => languageText(language, template.category))
  return normalizeSearchText([...names, ...categories, ...(keywords[template.id] || [])].join(' '))
}

export function searchTemplates(query: string, category = 'all'): PromptTemplate[] {
  const terms = normalizeSearchText(query).split(' ').filter(Boolean)
  return templates.filter((template) => {
    if (category !== 'all' && template.category !== category) return false
    if (terms.length === 0) return true
    const haystack = templateSearchText(template)
    return terms.every((term) => haystack.includes(term))
  })
}
