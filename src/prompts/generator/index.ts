import { coloringPagePrompt } from './coloringPage'
import { educationalOptions } from './educationalOptions'
import { generateRubricCsv, RUBRIC_CSV_FORMAT } from './rubricCsv'
import { ADULT_LEVEL } from '../../templates'
import type { Language, PromptTemplate } from '../../types'
import { asksOnlyForImagePrompt, fileFormatInstructionFor, imageFormatInstructionFor, returnTextFor } from './formats'
import { buildRoleDefault, levelText, ofLevel } from './roles'
import { referenceExampleSection } from './referenceExample'
import { buildTask } from './tasks'
import {
  accessibilityTexts,
  assessmentTexts,
  defaults,
  extraLabels,
  gameTexts,
  imageToolTexts,
  labels,
  reviewTypes,
  reviews,
  udlTemplates,
  udlTexts,
  type LabelKey,
} from './texts'
import { mechanicsFor, readCurriculum, readValue } from './values'
import { videoBriefs } from './video'
import { documentaryBrief } from './documentary'
import { rubricChecks } from './rubricChecks'
import { scormRequirements } from './scorm'

// Sin decirlo, algunas IA mezclan formas valencianas y del catalán central.
const answerInValencian =
  'Respon en valencià, amb les formes valencianes («este», «cada una», «seua», «eixida»), llevat que l’encàrrec o el contingut demane una altra llengua.'

export function generatePrompt(template: PromptTemplate, input: Record<string, string>, language: Language): string {
  // La plantilla «qti» genera ahora Moodle XML; los prompts guardados conservan el formato antiguo.
  const values =
    template.id === 'qti' && input.outputFormat === 'QTI 2.1' ? { ...input, outputFormat: 'Moodle XML' } : input
  if (template.id === 'coloring-page') return coloringPagePrompt(values, language)
  if (template.id === 'rubric' && values.outputFormat === RUBRIC_CSV_FORMAT)
    return generateRubricCsv(values, language, template)
  const l = labels[language]
  const d = defaults[language]
  const u = udlTexts[language]
  const g = gameTexts[language]
  const a = assessmentTexts[language]
  const value = (key: string) => readValue(values, key, language)
  const curriculumValue = (key: string) => readCurriculum(values, key)
  const mechanics = mechanicsFor(value)
  const lines: string[] = []
  const level = levelText(value('level'), value('course'))
  const roleDefault = buildRoleDefault(template.id, language, value, d, level)
  lines.push(`## ${l.role}\n${value('role') || roleDefault}`)
  if (value('context') || level || value('curriculumContext'))
    lines.push(
      `## ${l.context}\n${level ? `${ofLevel(d.workingWith, level, language)}.` : ''}${values.level === ADULT_LEVEL ? ` ${d.adultGuidance}` : ''}\n${value('curriculumContext')}\n${value('context')}`.trim(),
    )
  if (curriculumValue('curriculumCompetences'))
    lines.push(`## ${l.specificCompetences}\n${curriculumValue('curriculumCompetences')}`)
  // Encargo propio de cada plantilla; las que no tienen uno usan la tarea
  // escrita por el docente o el diseño de una actividad sobre el tema.
  const topic = value('topic') || d.topic
  const activity = value('activity') || d.topic
  const task = buildTask({
    templateId: template.id,
    language,
    value,
    d,
    u,
    g,
    a,
    topic,
    activity,
    mechanics,
    raw: values,
  })
  lines.push(`## ${l.task}\n${task}`)
  if (values.testVersions === 'Sí' && ['written-test', 'multiple-choice'].includes(template.id)) {
    const versions: Record<Language, string> = {
      es: 'Crea dos versiones A y B equivalentes en objetivos, contenidos, duración, puntuación y dificultad. Cambia el orden o los datos cuando proceda sin alterar lo evaluado. Incluye solucionarios separados y una tabla de correspondencia entre preguntas y criterios aportados; no inventes criterios. Comprueba las soluciones y señala cualquier diferencia de dificultad para revisión docente.',
      'ca-valencia':
        'Crea dos versions A i B equivalents en objectius, continguts, duració, puntuació i dificultat. Canvia l’ordre o les dades quan siga adequat sense alterar el que s’avalua. Inclou solucionaris separats i una taula de correspondència entre preguntes i criteris aportats; no inventes criteris. Comprova les solucions i assenyala qualsevol diferència de dificultat per a la revisió docent.',
      ca: 'Crea dues versions A i B equivalents en objectius, continguts, durada, puntuació i dificultat. Canvia l’ordre o les dades quan sigui adequat sense alterar el que s’avalua. Inclou solucionaris separats i una taula de correspondència entre preguntes i criteris aportats; no inventis criteris. Comprova les solucions i assenyala qualsevol diferència de dificultat per a la revisió docent.',
      en: 'Create two A and B versions equivalent in objectives, content, duration, marks and difficulty. Change order or data where appropriate without changing what is assessed. Include separate answer keys and a mapping of questions to supplied criteria; do not invent criteria. Check the answers and flag any differences in difficulty for teacher review.',
    }
    lines.push(versions[language])
  }

  if (value('sourceText')) lines.push(`## ${l.sourceText}\n${value('sourceText')}`)
  for (const key of [
    'objectives',
    'criteria',
    'methodology',
    'duration',
    'resources',
    'levels',
    'constraints',
    'qualityCriteria',
  ])
    if (value(key))
      lines.push(
        `## ${key === 'levels' && template.id === 'written-test' ? a.maxScore : l[key as LabelKey]}\n${value(key)}`,
      )
  if (value('referenceExample') && template.fields.some((field) => field.id === 'referenceExample'))
    lines.push(referenceExampleSection(value('referenceExample'), language))
  if (curriculumValue('curriculumCriteria'))
    lines.push(`## ${l.assessmentCriteria}\n${curriculumValue('curriculumCriteria')}`)
  if (curriculumValue('curriculumKnowledge'))
    lines.push(`## ${l.basicKnowledge}\n${curriculumValue('curriculumKnowledge')}`)
  for (const key of Object.keys(extraLabels[language]))
    if (value(key)) lines.push(`## ${extraLabels[language][key]}\n${value(key)}`)
  if (template.id === 'html-game') {
    lines.push(`## ${g.items}\n${value('gameItems') ? `${value('gameItems')}\n${g.itemsNote}` : g.noItems}`)
    lines.push(`## ${g.tech}\n${g.techItems.map((item) => `- ${item}`).join('\n')}`)
    const features = (values['gameFeatures'] || '')
      .split(' · ')
      .map((item) => item.trim())
      .filter((item) => item in g.featureTexts)
    if (features.length)
      lines.push(`## ${g.features}\n${features.map((item) => `- ${g.featureTexts[item]}`).join('\n')}`)
  }
  // En la matriz DUA, si no se elige ningún principio, se trabajan los tres.
  const chosenPrinciples = (values['udl'] || '')
    .split(' · ')
    .map((item) => item.trim())
    .filter((item) => item in u.principles)
  const principles =
    template.id === 'udl-matrix' && !chosenPrinciples.length ? Object.keys(u.principles) : chosenPrinciples
  if (principles.length)
    lines.push(`## ${l.udl}\n${u.intro}\n${principles.map((item) => `- ${u.principles[item]}`).join('\n')}`)
  // Accesibilidad del material impreso: solo en las plantillas que ofrecen el campo.
  const access = accessibilityTexts[language]
  const accessItems = template.fields.some((field) => field.id === 'accessibility')
    ? (values['accessibility'] || '')
        .split(' · ')
        .map((item) => item.trim())
        .filter((item) => item in access.items)
    : []
  if (accessItems.length)
    lines.push(
      `## ${access.title}\n${access.intro}\n${accessItems.map((item) => `- ${access.items[item]}`).join('\n')}`,
    )
  if (value('barriers')) lines.push(`## ${l.barriers}\n${value('barriers')}\n${u.barriers}`)
  // Solo las plantillas de imagen ofrecen el campo; se ignora en prompts antiguos
  // guardados con una herramienta en otras plantillas.
  const tool = template.fields.some((field) => field.id === 'aiTool') ? (values['aiTool'] || '').trim() : ''
  const toolText = imageToolTexts[language][tool]
  if (toolText)
    lines.push(
      `## ${l.aiTool}: ${tool}\n${toolText.replace(
        '{ratio}',
        (values['aspectRatio'] || (template.id === 'illustrated-worksheet' ? '5:7' : '1:1')).split(' ')[0],
      )}`,
    )
  if (value('refinement')) lines.push(`## ${l.refinement}\n${value('refinement')}`)
  if (template.id === 'explainer-video') lines.push(`## ${l.videoBrief}\n${videoBriefs[language]}`)
  if (template.id === 'documentary') lines.push(`## ${l.videoBrief}\n${documentaryBrief(values, language)}`)
  const fileFormatInstruction =
    (!asksOnlyForImagePrompt(template.id, tool) &&
      imageFormatInstructionFor(template.id, language, value('outputFormat'))) ||
    fileFormatInstructionFor(language, value('outputFormat'))
  const review = udlTemplates.has(template.id)
    ? u.checks
    : principles.length
      ? [...reviews[language][reviewTypes[template.id] || 'generic'], ...u.checks.slice(0, 2)]
      : reviews[language][reviewTypes[template.id] || 'generic']
  const checks = [
    ...(template.id === 'html-game' ? [...review, ...g.checks] : review),
    ...(template.id === 'scorm' ? scormRequirements[language] : []),
    ...(template.id === 'rubric' ? rubricChecks[language] : []),
    d.askIfMissing,
    ...educationalOptions(template, values, language),
    ...(language === 'ca-valencia' && !asksOnlyForImagePrompt(template.id, tool) ? [answerInValencian] : []),
  ]
  lines.push(
    `## ${l.requirements}\n${checks.map((item) => `- ${item}`).join('\n')}`,
    `## ${l.format}\n${fileFormatInstruction || `${returnTextFor(language)} ${value('outputFormat') || d.structured}.`}`,
  )
  if (template.id === 'gift') lines.push(`## ${l.giftRules}\n${d.giftRules}`)
  return lines.join('\n\n')
}
