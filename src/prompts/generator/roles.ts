import type { Language } from '../../types'
import type { DefaultTexts } from './texts'

const commTemplates = new Set(['family-note', 'tutoring-script', 'conflict-mediation', 'school-document'])

// «Primaria (5.º)»; si el curso ya nombra la etapa («1.º de ESO»), basta el curso.
export function levelText(level: string, course: string): string {
  if (!level || !course) return level || course
  return course.toLocaleLowerCase().includes(level.toLocaleLowerCase()) ? course : `${level} (${course})`
}

// Une un texto acabado en «de» con el nivel y apostrofa en valenciano y catalán: «d’ESO».
export function ofLevel(text: string, level: string, language: Language): string {
  const catalan = language === 'ca' || language === 'ca-valencia'
  return catalan && /(^| )de$/.test(text) && /^[aeiouhàèéíòóú]/i.test(level)
    ? `${text.slice(0, -1)}’${level}`
    : `${text} ${level}`
}

export function buildRoleDefault(
  templateId: string,
  language: Language,
  value: (key: string) => string,
  d: DefaultTexts,
  level: string,
): string {
  const catalan = language === 'ca' || language === 'ca-valencia'
  if (templateId === 'documentary')
    return language === 'en'
      ? `You are a documentary researcher, scriptwriter, editor and creative programmer${value('subject') ? ` specialising in ${value('subject')}` : ''}. You tell true stories rigorously, with verified sources, and with the pace of a cinematic documentary.`
      : language === 'ca-valencia'
        ? `Eres documentalista, guionista, muntador i programador creatiu${value('subject') ? ` especialitzat en ${value('subject')}` : ''}. Contes històries reals amb rigor, fonts verificades i el ritme d’un documental de cine.`
        : language === 'ca'
          ? `Ets documentalista, guionista, muntador i programador creatiu${value('subject') ? ` especialitzat en ${value('subject')}` : ''}. Expliques històries reals amb rigor, fonts verificades i el ritme d’un documental de cinema.`
          : `Eres documentalista, guionista, montador y programador creativo${value('subject') ? ` especializado en ${value('subject')}` : ''}. Cuentas historias reales con rigor, fuentes verificadas y el ritmo de un documental de cine.`
  return templateId === 'explainer-video'
    ? language === 'en'
      ? `You are a scriptwriter, information designer, animation director and creative programmer. You turn documents${value('subject') ? ` about ${value('subject')}` : ''} into animated explainer films that anyone can understand at first sight.`
      : language === 'ca-valencia'
        ? `Eres guionista, dissenyador d’informació, director d’animació i programador creatiu. Convertixes documents${value('subject') ? ` de ${value('subject')}` : ''} en pel·lícules explicatives animades que s’entenen a la primera.`
        : language === 'ca'
          ? `Ets guionista, dissenyador d’informació, director d’animació i programador creatiu. Converteixes documents${value('subject') ? ` de ${value('subject')}` : ''} en pel·lícules explicatives animades que s’entenen a la primera.`
          : `Eres guionista, diseñador de información, director de animación y programador creativo. Conviertes documentos${value('subject') ? ` de ${value('subject')}` : ''} en películas explicativas animadas que se entienden a la primera.`
    : templateId === 'profile-adaptation'
      ? language === 'en'
        ? `Act as a specialist in inclusive education and classroom support design${value('subject') ? ` in ${value('subject')}` : ''}.`
        : catalan
          ? `Actua com a especialista en atenció a la diversitat i disseny de suports a l’aula ordinària${value('subject') ? ` de ${value('subject')}` : ''}.`
          : `Actúa como especialista en atención a la diversidad y diseño de apoyos en el aula ordinaria${value('subject') ? ` de ${value('subject')}` : ''}.`
      : templateId === 'student-tutor'
        ? language === 'en'
          ? `Act as a patient, Socratic tutor${value('subject') ? ` in ${value('subject')}` : ''}.`
          : catalan
            ? `Actua com a tutor/a pacient i socràtic/a${value('subject') ? ` de ${value('subject')}` : ''}.`
            : `Actúa como tutor/a paciente y socrático/a${value('subject') ? ` de ${value('subject')}` : ''}.`
        : templateId === 'historical-interview'
          ? language === 'en'
            ? `Role-play as the historical figure requested${value('subject') ? ` in ${value('subject')}` : ''}, grounded in verified facts.`
            : catalan
              ? `Interpreta el personatge històric indicat${value('subject') ? ` de ${value('subject')}` : ''} basant-te en fets verificables.`
              : `Interpreta al personaje histórico indicado${value('subject') ? ` de ${value('subject')}` : ''} basándote en hechos verificables.`
          : templateId === 'coding-activity'
            ? language === 'en'
              ? `You are a computational thinking and programming teacher${value('subject') ? ` working with ${value('subject')}` : ''} who designs clear, ready-to-use activity sheets for other teachers.`
              : catalan
                ? `Ets docent de pensament computacional i programació, d’Infantil a Formació Professional${value('subject') ? ` i de ${value('subject')}` : ''}, i dissenyes fitxes d’activitat clares i llestes per usar per a altres docents.`
                : `Eres docente de pensamiento computacional y programación, de Infantil a Formación Profesional${value('subject') ? ` y de ${value('subject')}` : ''}, y diseñas fichas de actividad claras y listas para usar para otros docentes.`
            : templateId === 'code-coach'
              ? language === 'en'
                ? `Act as a programming teacher${value('subject') ? ` for ${value('subject')}` : ''} who helps the learner debug independently.`
                : catalan
                  ? `Actua com a docent de programació${value('subject') ? ` de ${value('subject')}` : ''} i ajuda l’estudiant a depurar per si mateix.`
                  : `Actúa como docente de programación${value('subject') ? ` de ${value('subject')}` : ''} y ayuda al estudiante a depurar por sí mismo.`
              : commTemplates.has(templateId)
                ? d.roleComm
                : value('subject')
                  ? `${d.role} ${value('subject')}${level ? ` ${ofLevel(language === 'en' ? 'at' : 'de', level, language)}` : ''}.`
                  : `${d.role} ${ofLevel(d.education, level || d.stage, language)}.`
}
