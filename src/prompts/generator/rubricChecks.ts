import type { Language } from '../../types'

// Condiciones propias de la rúbrica, además de las comunes de evaluación (texts/reviews.ts).
export const rubricChecks: Record<Language, string[]> = {
  es: [
    'Redacta cada descriptor con lo que se ve o se oye en el trabajo; evita «adecuado», «correctamente» y «bien».',
    'Limítate a los criterios aportados: no añadas otros ni códigos que no se hayan dado.',
    'Los niveles se distinguen por la calidad del trabajo, no solo por la cantidad («da tres razones» frente a «da una»).',
    'La rúbrica debe valer para todas las formas de entrega que admita la actividad (texto, audio, esquema…).',
    'Al final, indica qué indicador es más difícil de observar y por qué.',
  ],
  'ca-valencia': [
    'Redacta cada descriptor amb el que es veu o se sent en el treball; evita «adequat», «correctament» i «bé».',
    'Limita’t als criteris aportats: no n’afigques d’altres ni codis que no s’hagen donat.',
    'Els nivells es distingeixen per la qualitat del treball, no només per la quantitat («dona tres raons» davant de «dona una»).',
    'La rúbrica ha de servir per a totes les formes de lliurament que admeta l’activitat (text, àudio, esquema…).',
    'Al final, indica quin indicador és més difícil d’observar i per què.',
  ],
  ca: [
    'Redacta cada descriptor amb el que es veu o se sent en el treball; evita «adequat», «correctament» i «bé».',
    'Limita’t als criteris aportats: no n’afegeixis d’altres ni codis que no s’hagin donat.',
    'Els nivells es distingeixen per la qualitat del treball, no només per la quantitat («dona tres raons» davant de «dona una»).',
    'La rúbrica ha de servir per a totes les formes de lliurament que admeti l’activitat (text, àudio, esquema…).',
    'Al final, indica quin indicador és més difícil d’observar i per què.',
  ],
  en: [
    'Write each descriptor as what can be seen or heard in the work; avoid “adequate”, “correctly” and “well”.',
    'Stick to the criteria provided: do not add others or codes that were not given.',
    'Levels differ in the quality of the work, not only in quantity (“gives three reasons” versus “gives one”).',
    'The rubric must work for every way of submitting that the activity allows (text, audio, diagram…).',
    'At the end, say which indicator is hardest to observe and why.',
  ],
}
