import type { Language } from '../../types'

export function returnTextFor(language: Language): string {
  return language === 'en'
    ? 'Return the result in'
    : language === 'es'
      ? 'Devuelve el resultado en'
      : language === 'ca-valencia'
        ? 'Retorna el resultat en'
        : 'Retorna el resultat en'
}

export const fileFormatInstructions: Record<Language, Record<string, string>> = {
  es: {
    PNG: 'Entrega la ficha como una única imagen PNG en alta resolución, en A4 vertical, lista para imprimir.',
    PDF: 'Crea un archivo PDF descargable si puedes generar archivos; si no, entrega el contenido maquetado y listo para exportar a PDF.',
    ODT: 'Crea un archivo de texto OpenDocument (.odt) descargable si puedes generar archivos; si no, entrega el contenido estructurado y listo para guardar en ODT.',
    DOCX: 'Crea un documento de Word (.docx) descargable si puedes generar archivos; si no, entrega el contenido estructurado y listo para guardar en DOCX.',
    H5P: 'Devuelve los textos de cada campo, en el orden del editor de H5P y listos para copiarlos y pegarlos; no un archivo .h5p.',
  },
  'ca-valencia': {
    PNG: 'Entrega la fitxa com una única imatge PNG en alta resolució, en A4 vertical, preparada per a imprimir.',
    PDF: 'Crea un arxiu PDF descarregable si pots generar arxius; si no, entrega el contingut maquetat i preparat per a exportar-lo a PDF.',
    ODT: 'Crea un arxiu de text OpenDocument (.odt) descarregable si pots generar arxius; si no, entrega el contingut estructurat i preparat per a guardar-lo en ODT.',
    DOCX: 'Crea un document de Word (.docx) descarregable si pots generar arxius; si no, entrega el contingut estructurat i preparat per a guardar-lo en DOCX.',
    H5P: 'Retorna els textos de cada camp, en l’orde de l’editor H5P i preparats per a copiar-los i apegar-los; no un fitxer .h5p.',
  },
  ca: {
    PNG: 'Lliura la fitxa com una única imatge PNG en alta resolució, en A4 vertical, a punt per imprimir.',
    PDF: 'Crea un fitxer PDF descarregable si pots generar fitxers; si no, lliura el contingut maquetat i a punt per exportar-lo a PDF.',
    ODT: 'Crea un fitxer de text OpenDocument (.odt) descarregable si pots generar fitxers; si no, lliura el contingut estructurat i a punt per desar-lo en ODT.',
    DOCX: 'Crea un document de Word (.docx) descarregable si pots generar fitxers; si no, lliura el contingut estructurat i a punt per desar-lo en DOCX.',
    H5P: 'Retorna els textos de cada camp, en l’ordre de l’editor H5P i a punt per copiar-los i enganxar-los; no un fitxer .h5p.',
  },
  en: {
    PNG: 'Deliver the worksheet as a single high-resolution PNG image, A4 portrait, ready to print.',
    PDF: 'Create a downloadable PDF if you can generate files; otherwise provide the fully formatted content ready to export as PDF.',
    ODT: 'Create a downloadable OpenDocument Text (.odt) file if you can generate files; otherwise provide structured content ready to save as ODT.',
    DOCX: 'Create a downloadable Word (.docx) document if you can generate files; otherwise provide structured content ready to save as DOCX.',
    H5P: 'Return the text for each field, in the order of the H5P editor and ready to copy and paste; not an .h5p file.',
  },
}

export function fileFormatInstructionFor(language: Language, outputFormat: string): string | undefined {
  return fileFormatInstructions[language][outputFormat]
}

// En las plantillas de imagen, «Texto» o «Markdown» es el formato de lo que
// acompaña a la imagen, no del resultado: sin aclararlo, la IA responde con texto.
const imageFormats: Record<Language, (format: string) => string> = {
  es: (format) =>
    `Genera la imagen y entrega aparte los textos que la acompañan en ${format}. Si no puedes generar imágenes, dilo y entrega una descripción detallada lista para pegarla en una herramienta de imagen.`,
  'ca-valencia': (format) =>
    `Genera la imatge i entrega a banda els textos que l’acompanyen en ${format}. Si no pots generar imatges, digues-ho i entrega una descripció detallada preparada per a apegar-la en una ferramenta d’imatge.`,
  ca: (format) =>
    `Genera la imatge i lliura a part els textos que l’acompanyen en ${format}. Si no pots generar imatges, digues-ho i lliura una descripció detallada a punt per enganxar-la en una eina d’imatge.`,
  en: (format) =>
    `Generate the image and provide the accompanying text separately in ${format}. If you cannot generate images, say so and provide a detailed description ready to paste into an image tool.`,
}

const imageTemplates = ['scientific-illustration', 'infographic']

// Con Midjourney y Canva se pide «solo ese prompt» (imageToolTexts): encargar
// además la imagen o los textos que la acompañan sería contradictorio.
export function asksOnlyForImagePrompt(templateId: string, tool?: string): boolean {
  return imageTemplates.includes(templateId) && ['Midjourney', 'Canva'].includes(tool || '')
}

export function imageFormatInstructionFor(
  templateId: string,
  language: Language,
  outputFormat: string,
): string | undefined {
  if (!imageTemplates.includes(templateId) || !outputFormat) return undefined
  return outputFormat in fileFormatInstructions[language] ? undefined : imageFormats[language](outputFormat)
}
