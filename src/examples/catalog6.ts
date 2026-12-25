import type { Example } from '../examples'

export const examples6: Record<string, Example> = {
  'word-search': {
    options: { level: 'Primaria', itemCount: '10' },
    es: { subject: 'Ciencias', topic: 'Los animales vertebrados' },
    va: { subject: 'Ciències', topic: 'Els animals vertebrats' },
    en: { subject: 'Science', topic: 'Vertebrate animals' },
  },
  crossword: {
    options: { level: 'ESO', itemCount: '10' },
    es: { subject: 'Geografía', topic: 'El relieve y los ríos de Europa' },
    va: { subject: 'Geografia', topic: 'El relleu i els rius d’Europa' },
    en: { subject: 'Geography', topic: 'The landforms and rivers of Europe' },
  },
  'true-false': {
    options: { level: 'ESO', itemCount: '10' },
    es: { subject: 'Biología', topic: 'La alimentación y la nutrición' },
    va: { subject: 'Biologia', topic: 'L’alimentació i la nutrició' },
    en: { subject: 'Biology', topic: 'Food and nutrition' },
  },
  'fill-gaps': {
    options: { level: 'Primaria', itemCount: '10' },
    es: { subject: 'Ciencias', topic: 'El ciclo del agua' },
    va: { subject: 'Ciències', topic: 'El cicle de l’aigua' },
    en: { subject: 'Science', topic: 'The water cycle' },
  },
  matching: {
    options: { level: 'ESO', itemCount: '8' },
    es: { subject: 'Física y Química', topic: 'Magnitudes físicas y sus unidades' },
    va: { subject: 'Física i Química', topic: 'Magnituds físiques i les seues unitats' },
    en: { subject: 'Physics', topic: 'Physical quantities and their units' },
    ca: { topic: 'Magnituds físiques i les seves unitats' },
  },
  ordering: {
    options: { level: 'ESO', itemCount: '6' },
    es: { subject: 'Historia', topic: 'De la convocatoria de los Estados Generales a la caída de Robespierre' },
    va: { subject: 'Història', topic: 'De la convocatòria dels Estats Generals a la caiguda de Robespierre' },
    en: { subject: 'History', topic: 'From the calling of the Estates General to the fall of Robespierre' },
  },
  classifying: {
    options: { level: 'Primaria', itemCount: '12' },
    es: { subject: 'Música', topic: 'Instrumentos de viento, cuerda y percusión' },
    va: { subject: 'Música', topic: 'Instruments de vent, corda i percussió' },
    en: { subject: 'Music', topic: 'Wind, string and percussion instruments' },
  },
  'calculation-worksheet': {
    options: { level: 'Primaria', itemCount: '20', calcOperations: 'Sumas · Restas' },
    es: { subject: 'Matemáticas', topic: 'Sumas y restas con llevadas hasta 1000' },
    va: { subject: 'Matemàtiques', topic: 'Sumes i restes portant-ne fins a 1000' },
    en: { subject: 'Maths', topic: 'Addition and subtraction with regrouping up to 1000' },
  },
  'exercise-battery': {
    options: { level: 'ESO', itemCount: '10', activityType: 'Opción múltiple · Verdadero/Falso · Completar huecos' },
    es: { subject: 'Lengua', topic: 'Las categorías gramaticales' },
    va: { subject: 'Llengua', topic: 'Les categories gramaticals' },
    en: { subject: 'Language', topic: 'Parts of speech' },
  },
  'listening-comprehension': {
    options: { level: 'ESO', itemCount: '4' },
    es: {
      subject: 'Inglés',
      topic: 'Una visita a la biblioteca',
      sourceText:
        'Good morning. Welcome to the city library. We open at nine o’clock and close at eight. You can borrow three books for two weeks. Please leave your bag in the lockers near the entrance.',
    },
    va: {
      subject: 'Anglés',
      topic: 'Una visita a la biblioteca',
      sourceText:
        'Good morning. Welcome to the city library. We open at nine o’clock and close at eight. You can borrow three books for two weeks. Please leave your bag in the lockers near the entrance.',
    },
    ca: { subject: 'Anglès' },
    en: {
      subject: 'English',
      topic: 'A visit to the library',
      sourceText:
        'Good morning. Welcome to the city library. We open at nine o’clock and close at eight. You can borrow three books for two weeks. Please leave your bag in the lockers near the entrance.',
    },
  },
}
