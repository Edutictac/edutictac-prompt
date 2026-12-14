import type { Language } from '../types'

// Banc de prompts del centre.
type Texts = Record<string, string>

const es: Texts = {
  centreSearchPlaceholder: 'Buscar en el banco del centro…',
  centreTabMine: 'Mi biblioteca',
  centreTabBank: 'Banco del centro',
  centreChooseTitle: 'Elige tu centro',
  centreChooseHint:
    'Escribe el código oficial del centro (8 cifras; empieza por 03 en Alicante, 12 en Castellón y 46 en Valencia). Solo tienen banco los centros que participan en la formación de IA.',
  centreCode: 'Código del centro',
  centreSearch: 'Buscar',
  centreConfirm: 'Sí, es mi centro',
  centreCodeInvalid: 'El código debe tener 8 cifras y empezar por 03, 12 o 46.',
  centreNotAvailable: 'Este centro todavía no tiene banco de prompts.',
  centreError: 'No se ha podido conectar con el banco del centro. Inténtalo de nuevo.',
  centreBankOff: 'El banco de prompts del centro no está disponible.',
  centreBankOf: 'Banco de {name}',
  centreBankHint:
    'Prompts que ha compartido el profesorado del centro. Cópialos a tu biblioteca para adaptarlos: el original no cambia.',
  centreBankEmpty: 'Todavía no hay prompts. Comparte el primero desde «Mi biblioteca».',
  centreLeave: 'Cambiar de centro',
  centreLeaveConfirm: '¿Quieres dejar este centro? Los prompts que has compartido seguirán en su banco.',
  centreAnonymousAuthor: 'Docente del centro',
  centreCopyToLibrary: 'Copiar a mi biblioteca',
  centreCopied: 'Copiado a tu biblioteca',
  centreUnshare: 'Retirar del banco',
  centreUnshareConfirm: '¿Retirar este prompt del banco del centro? Tu copia personal no se borra.',
  centreShare: 'Compartir con el centro',
  centreShareWarning:
    'Antes de compartir, comprueba que el prompt no contiene datos personales del alumnado, de familias ni de compañeros.',
  centreShareCopyHint:
    'Se comparte una copia. Si después cambias el prompt, vuelve a compartirlo para actualizar la del banco.',
  centreShareAnonymous: 'Publicar sin mi nombre (aparecerá como «Docente del centro»)',
  centreShareConfirm: 'Compartir',
  centreShared: 'Compartido con el centro',
}

const caValencia: Texts = {
  centreSearchPlaceholder: 'Buscar en el banc del centre…',
  centreTabMine: 'La meua biblioteca',
  centreTabBank: 'Banc del centre',
  centreChooseTitle: 'Tria el teu centre',
  centreChooseHint:
    'Escriu el codi oficial del centre (8 xifres; comença per 03 a Alacant, 12 a Castelló i 46 a València). Només tenen banc els centres que participen en la formació d’IA.',
  centreCode: 'Codi del centre',
  centreSearch: 'Buscar',
  centreConfirm: 'Sí, és el meu centre',
  centreCodeInvalid: 'El codi ha de tindre 8 xifres i començar per 03, 12 o 46.',
  centreNotAvailable: 'Este centre encara no té banc de prompts.',
  centreError: 'No s’ha pogut connectar amb el banc del centre. Torna-ho a provar.',
  centreBankOff: 'El banc de prompts del centre no està disponible.',
  centreBankOf: 'Banc de {name}',
  centreBankHint:
    'Prompts que ha compartit el professorat del centre. Copia’ls a la teua biblioteca per a adaptar-los: l’original no canvia.',
  centreBankEmpty: 'Encara no hi ha prompts. Compartix el primer des de «La meua biblioteca».',
  centreLeave: 'Canviar de centre',
  centreLeaveConfirm: 'Vols deixar este centre? Els prompts que has compartit continuaran en el seu banc.',
  centreAnonymousAuthor: 'Docent del centre',
  centreCopyToLibrary: 'Copiar a la meua biblioteca',
  centreCopied: 'Copiat a la teua biblioteca',
  centreUnshare: 'Retirar del banc',
  centreUnshareConfirm: 'Vols retirar este prompt del banc del centre? La teua còpia personal no s’esborra.',
  centreShare: 'Compartir amb el centre',
  centreShareWarning:
    'Abans de compartir, comprova que el prompt no conté dades personals de l’alumnat, de famílies ni de companys.',
  centreShareCopyHint:
    'Es compartix una còpia. Si després canvies el prompt, torna a compartir-lo per a actualitzar la del banc.',
  centreShareAnonymous: 'Publicar sense el meu nom (eixirà com a «Docent del centre»)',
  centreShareConfirm: 'Compartir',
  centreShared: 'Compartit amb el centre',
}

const ca: Texts = {
  ...caValencia,
  centreSearchPlaceholder: 'Cerca al banc del centre…',
  centreTabMine: 'La meva biblioteca',
  centreChooseTitle: 'Tria el teu centre',
  centreCode: 'Codi del centre',
  centreSearch: 'Cerca',
  centreConfirm: 'Sí, és el meu centre',
  centreCodeInvalid: 'El codi ha de tenir 8 xifres i començar per 03, 12 o 46.',
  centreNotAvailable: 'Aquest centre encara no té banc de prompts.',
  centreLeave: 'Canvia de centre',
  centreLeaveConfirm: 'Vols deixar aquest centre? Els prompts que has compartit continuaran al seu banc.',
  centreBankHint:
    'Prompts que ha compartit el professorat del centre. Copia’ls a la teva biblioteca per adaptar-los: l’original no canvia.',
  centreBankEmpty: 'Encara no hi ha prompts. Comparteix el primer des de «La meva biblioteca».',
  centreCopyToLibrary: 'Copia a la meva biblioteca',
  centreCopied: 'Copiat a la teva biblioteca',
  centreUnshare: 'Retira del banc',
  centreUnshareConfirm: 'Vols retirar aquest prompt del banc del centre? La teva còpia personal no s’esborra.',
  centreShare: 'Comparteix amb el centre',
  centreShareCopyHint:
    'Es comparteix una còpia. Si després canvies el prompt, torna a compartir-lo per actualitzar la del banc.',
  centreShareAnonymous: 'Publica sense el meu nom (sortirà com a «Docent del centre»)',
  centreShareConfirm: 'Comparteix',
}

const en: Texts = {
  centreSearchPlaceholder: 'Search the school bank…',
  centreTabMine: 'My library',
  centreTabBank: 'School bank',
  centreChooseTitle: 'Choose your school',
  centreChooseHint:
    'Enter the official school code (8 digits; it starts with 03 in Alicante, 12 in Castellón and 46 in Valencia). Only schools taking part in the AI training have a bank.',
  centreCode: 'School code',
  centreSearch: 'Search',
  centreConfirm: 'Yes, this is my school',
  centreCodeInvalid: 'The code must have 8 digits and start with 03, 12 or 46.',
  centreNotAvailable: 'This school does not have a prompt bank yet.',
  centreError: 'Could not connect to the school bank. Please try again.',
  centreBankOff: 'The school prompt bank is not available.',
  centreBankOf: '{name} bank',
  centreBankHint:
    'Prompts shared by teachers at your school. Copy them to your library to adapt them: the original stays the same.',
  centreBankEmpty: 'No prompts yet. Share the first one from “My library”.',
  centreLeave: 'Change school',
  centreLeaveConfirm: 'Leave this school? The prompts you shared will stay in its bank.',
  centreAnonymousAuthor: 'Teacher at the school',
  centreCopyToLibrary: 'Copy to my library',
  centreCopied: 'Copied to your library',
  centreUnshare: 'Remove from bank',
  centreUnshareConfirm: 'Remove this prompt from the school bank? Your personal copy is kept.',
  centreShare: 'Share with school',
  centreShareWarning:
    'Before sharing, check that the prompt contains no personal data about students, families or colleagues.',
  centreShareCopyHint: 'A copy is shared. If you change the prompt later, share it again to update the bank copy.',
  centreShareAnonymous: 'Publish without my name (shown as “Teacher at the school”)',
  centreShareConfirm: 'Share',
  centreShared: 'Shared with the school',
}

export function applyExtended6(translations: Record<Language, Record<string, string>>) {
  Object.assign(translations.es, es)
  Object.assign(translations['ca-valencia'], caValencia)
  Object.assign(translations.ca, ca)
  Object.assign(translations.en, en)
}
