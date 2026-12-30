import type { Language } from '../types'

const es = {
  title: 'EduTicTac Prompt se ha mudado',
  intro:
    'La dirección nueva es prompts.edutictac.es. Lo que tienes guardado en este navegador no pasa solo: cópialo con este botón. Aquí no se borra nada.',
  bring: 'Llevar mi biblioteca',
  go: 'Ir a la dirección nueva',
  waiting: 'Confirma la copia en la pestaña nueva.',
  blocked:
    'No se ha podido abrir la dirección nueva o no ha respondido. Permite las ventanas emergentes y vuelve a intentarlo. También puedes exportar tu biblioteca aquí e importarla allí.',
  failed: 'No se ha hecho la copia. Puedes volver a intentarlo.',
  done: 'Copia hecha. Usa a partir de ahora la dirección nueva; si tenías la aplicación instalada, instálala otra vez desde allí.',
  receiveTitle: 'Traer tu biblioteca',
  receiveLoading: 'Esperando los datos de la dirección anterior…',
  receiveText:
    'Se copiará en este navegador lo que tenías en pages.edutictac.es: {prompts} prompts, {skills} Skills y {agents} agentes. Lo que era de una cuenta se verá al entrar con ella.',
  accept: 'Copiar',
  cancel: 'Cancelar',
  result: 'Copiado: {prompts} prompts, {skills} Skills y {agents} agentes.',
  skipped: 'No se han podido copiar {skipped} elementos dañados. Siguen en la dirección anterior.',
  error: 'No se ha podido guardar la copia. En la dirección anterior no se ha perdido nada.',
  open: 'Ver mi biblioteca',
  arrivalTitle: '¿Ya usabas EduTicTac Prompt?',
  arrivalText:
    'Lo que tenías guardado en este navegador sigue en la dirección anterior. Ábrela y pulsa «Llevar mi biblioteca». Si allí te avisa de una versión nueva, actualízala primero.',
  arrivalGo: 'Ir a buscar mi biblioteca',
  arrivalDismiss: 'No, gracias',
}
type Texts = typeof es

const valencian: Texts = {
  title: 'EduTicTac Prompt s’ha mudat',
  intro:
    'L’adreça nova és prompts.edutictac.es. El que tens guardat en este navegador no passa sol: copia-ho amb este botó. Ací no s’esborra res.',
  bring: 'Porta la meua biblioteca',
  go: 'Ves a l’adreça nova',
  waiting: 'Confirma la còpia en la pestanya nova.',
  blocked:
    'No s’ha pogut obrir l’adreça nova o no ha respost. Permet les finestres emergents i torna-ho a provar. També pots exportar la teua biblioteca ací i importar-la allí.',
  failed: 'No s’ha fet la còpia. Pots tornar-ho a provar.',
  done: 'Còpia feta. Usa a partir d’ara l’adreça nova; si tenies l’aplicació instal·lada, instal·la-la una altra vegada des d’allí.',
  receiveTitle: 'Porta la teua biblioteca',
  receiveLoading: 'Esperant les dades de l’adreça anterior…',
  receiveText:
    'Es copiarà en este navegador el que tenies en pages.edutictac.es: {prompts} prompts, {skills} Skills i {agents} agents. El que era d’un compte es veurà en entrar-hi.',
  accept: 'Copia',
  cancel: 'Cancel·la',
  result: 'Copiat: {prompts} prompts, {skills} Skills i {agents} agents.',
  skipped: 'No s’han pogut copiar {skipped} elements danyats. Continuen en l’adreça anterior.',
  error: 'No s’ha pogut guardar la còpia. En l’adreça anterior no s’ha perdut res.',
  open: 'Mostra la meua biblioteca',
  arrivalTitle: 'Ja usaves EduTicTac Prompt?',
  arrivalText:
    'El que tenies guardat en este navegador continua en l’adreça anterior. Obri-la i polsa «Porta la meua biblioteca». Si allí t’avisa d’una versió nova, actualitza-la primer.',
  arrivalGo: 'Ves a buscar la meua biblioteca',
  arrivalDismiss: 'No, gràcies',
}

const ca: Texts = {
  ...valencian,
  intro:
    'L’adreça nova és prompts.edutictac.es. El que tens desat en aquest navegador no passa sol: copia-ho amb aquest botó. Aquí no s’esborra res.',
  bring: 'Porta la meva biblioteca',
  waiting: 'Confirma la còpia a la pestanya nova.',
  blocked:
    'No s’ha pogut obrir l’adreça nova o no ha respost. Permet les finestres emergents i torna-ho a provar. També pots exportar la teva biblioteca aquí i importar-la allà.',
  done: 'Còpia feta. Fes servir a partir d’ara l’adreça nova; si tenies l’aplicació instal·lada, instal·la-la una altra vegada des d’allà.',
  receiveTitle: 'Porta la teva biblioteca',
  receiveText:
    'Es copiarà en aquest navegador el que tenies a pages.edutictac.es: {prompts} prompts, {skills} Skills i {agents} agents. El que era d’un compte es veurà en entrar-hi.',
  skipped: 'No s’han pogut copiar {skipped} elements danyats. Continuen a l’adreça anterior.',
  error: 'No s’ha pogut desar la còpia. A l’adreça anterior no s’ha perdut res.',
  open: 'Mostra la meva biblioteca',
  arrivalTitle: 'Ja feies servir EduTicTac Prompt?',
  arrivalText:
    'El que tenies desat en aquest navegador continua a l’adreça anterior. Obre-la i prem «Porta la meva biblioteca». Si allà t’avisa d’una versió nova, actualitza-la primer.',
  arrivalGo: 'Ves a buscar la meva biblioteca',
  arrivalDismiss: 'No, gràcies',
}

const en: Texts = {
  title: 'EduTicTac Prompt has moved',
  intro:
    'The new address is prompts.edutictac.es. What you have saved in this browser does not move by itself: copy it with this button. Nothing is deleted here.',
  bring: 'Bring my library',
  go: 'Go to the new address',
  waiting: 'Confirm the copy in the new tab.',
  blocked:
    'The new address could not be opened or did not respond. Allow pop-ups and try again. You can also export your library here and import it there.',
  failed: 'The copy was not made. You can try again.',
  done: 'Copy complete. Use the new address from now on; if you had installed the app, install it again from there.',
  receiveTitle: 'Bring your library',
  receiveLoading: 'Waiting for the data from the previous address…',
  receiveText:
    'What you had at pages.edutictac.es will be copied to this browser: {prompts} prompts, {skills} Skills and {agents} agents. Items from an account will appear when you sign in with it.',
  accept: 'Copy',
  cancel: 'Cancel',
  result: 'Copied: {prompts} prompts, {skills} Skills and {agents} agents.',
  skipped: '{skipped} damaged items could not be copied. They are still at the previous address.',
  error: 'The copy could not be saved. Nothing has been lost at the previous address.',
  open: 'Show my library',
  arrivalTitle: 'Already using EduTicTac Prompt?',
  arrivalText:
    'What you had saved in this browser is still at the previous address. Open it and press “Bring my library”. If it tells you there is a new version, update it first.',
  arrivalGo: 'Go and get my library',
  arrivalDismiss: 'No, thanks',
}

export const moveTexts: Record<Language, Texts> = { es, 'ca-valencia': valencian, ca, en }
export const fill = (text: string, values: object) =>
  Object.entries(values).reduce((result, [key, value]) => result.replace(`{${key}}`, String(value)), text)
