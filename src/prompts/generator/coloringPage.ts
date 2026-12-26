import type { Language } from '../../types'

export function coloringPagePrompt(values: Record<string, string>, language: Language): string {
  const texts = {
    es: {
      intro: 'Crea una ilustración para colorear sobre',
      fallback: 'el tema indicado',
      layout: 'Formato A4, con márgenes blancos para imprimir; encaja toda la ilustración dentro de la página.',
      vertical: 'Orientación vertical.',
      horizontal: 'Orientación horizontal.',
      style:
        'Usa únicamente contornos negros claros sobre fondo blanco, con zonas cerradas para colorear. Sin colores, grises, sombras, texturas ni grandes masas negras. No incluyas texto ni ejercicios.',
      detail: {
        Sencillo: 'Pocas formas sencillas y zonas amplias.',
        Intermedio: 'Detalles moderados y zonas cómodas para colorear.',
        Detallado: 'Más detalles y zonas pequeñas, conservando contornos claros.',
      },
      audience: 'Adapta la complejidad a',
      elements: 'Incluye',
      additional: 'Indicaciones adicionales',
      context: 'Contexto',
      constraints: 'Restricciones',
      qualityCriteria: 'Criterios de calidad',
      referenceExample: 'Ejemplo de referencia',
      tool: 'Herramienta de imagen',
    },
    'ca-valencia': {
      intro: 'Crea una il·lustració per a pintar sobre',
      fallback: 'el tema indicat',
      layout: 'Format A4, amb marges blancs per a imprimir; encaixa tota la il·lustració dins de la pàgina.',
      vertical: 'Orientació vertical.',
      horizontal: 'Orientació horitzontal.',
      style:
        'Utilitza només contorns negres clars sobre fons blanc, amb zones tancades per a pintar. Sense colors, grisos, ombres, textures ni grans masses negres. No inclogues text ni exercicis.',
      detail: {
        Sencillo: 'Poques formes senzilles i zones àmplies.',
        Intermedio: 'Detalls moderats i zones còmodes per a pintar.',
        Detallado: 'Més detalls i zones menudes, mantenint contorns clars.',
      },
      audience: 'Adapta la complexitat a',
      elements: 'Inclou',
      additional: 'Indicacions addicionals',
      context: 'Context',
      constraints: 'Restriccions',
      qualityCriteria: 'Criteris de qualitat',
      referenceExample: 'Exemple de referència',
      tool: 'Ferramenta d’imatge',
    },
    ca: {
      intro: 'Crea una il·lustració per pintar sobre',
      fallback: 'el tema indicat',
      layout: 'Format A4, amb marges blancs per imprimir; encaixa tota la il·lustració dins de la pàgina.',
      vertical: 'Orientació vertical.',
      horizontal: 'Orientació horitzontal.',
      style:
        'Utilitza només contorns negres clars sobre fons blanc, amb zones tancades per pintar. Sense colors, grisos, ombres, textures ni grans masses negres. No incloguis text ni exercicis.',
      detail: {
        Sencillo: 'Poques formes senzilles i zones àmplies.',
        Intermedio: 'Detalls moderats i zones còmodes per pintar.',
        Detallado: 'Més detalls i zones petites, mantenint contorns clars.',
      },
      audience: 'Adapta la complexitat a',
      elements: 'Inclou',
      additional: 'Indicacions addicionals',
      context: 'Context',
      constraints: 'Restriccions',
      qualityCriteria: 'Criteris de qualitat',
      referenceExample: 'Exemple de referència',
      tool: 'Eina d’imatge',
    },
    en: {
      intro: 'Create a colouring illustration about',
      fallback: 'the specified subject',
      layout: 'Use an A4 page with white print margins; fit the entire illustration inside the page.',
      vertical: 'Portrait orientation.',
      horizontal: 'Landscape orientation.',
      style:
        'Use clear black outlines on a white background, with closed areas to colour. No colours, greys, shading, textures or large black areas. Do not include text or exercises.',
      detail: {
        Sencillo: 'Few simple shapes and large areas.',
        Intermedio: 'Moderate detail and comfortably sized areas to colour.',
        Detallado: 'More detail and smaller areas, keeping the outlines clear.',
      },
      audience: 'Adapt the complexity for',
      elements: 'Include',
      additional: 'Additional instructions',
      context: 'Context',
      constraints: 'Constraints',
      qualityCriteria: 'Quality criteria',
      referenceExample: 'Reference example',
      tool: 'Image tool',
    },
  }[language]
  const detail = values.coloringDetail as keyof typeof texts.detail
  const lines = [
    `${texts.intro} ${values.topic?.trim() || texts.fallback}.`,
    texts.layout,
    values.coloringOrientation === 'Horizontal' ? texts.horizontal : texts.vertical,
    texts.style,
    texts.detail[detail] || texts.detail.Sencillo,
    values.audience?.trim() && `${texts.audience} ${values.audience.trim()}.`,
    values.themeElements?.trim() && `${texts.elements}: ${values.themeElements.trim()}.`,
  ]
  for (const [key, label] of Object.entries({
    refinement: texts.additional,
    context: texts.context,
    constraints: texts.constraints,
    qualityCriteria: texts.qualityCriteria,
    referenceExample: texts.referenceExample,
  })) {
    if (values[key]?.trim()) lines.push(`${label}: ${values[key].trim()}`)
  }
  if (values.outputFormat)
    lines.push(
      `${language === 'en' ? 'Output format' : language === 'es' ? 'Formato de salida' : language === 'ca' ? 'Format de sortida' : 'Format d’eixida'}: ${values.outputFormat}`,
    )
  if (values.aiTool && values.aiTool !== 'Sin preferencia') lines.push(`${texts.tool}: ${values.aiTool}`)
  return lines.filter(Boolean).join('\n\n')
}
