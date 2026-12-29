import { applyExtended1 } from './locales/extended1'
import { applyExtended2 } from './locales/extended2'
import { applyExtended3 } from './locales/extended3'
import { applyExtended4 } from './locales/extended4'
import { applyExtended5 } from './locales/extended5'
import { applyExtended6 } from './locales/extended6'
import type { Language } from './types'
export const translations: Record<Language, Record<string, string>> = {
  es: {
    promptAddItem: 'Añadir elemento después del elemento',
    promptRemoveItem: 'Eliminar elemento',
    promptVisualHint: 'Pulsa en un título, párrafo o elemento de lista para editarlo.',
    promptEditorMode: 'Vista del prompt',
    promptVisual: 'Editor visual',
    promptSource: 'Texto original',
    promptComplexHint: 'Este prompt incluye formato especial. Para conservarlo íntegro, edítalo en texto original.',
    promptHeading: 'Título',
    promptListItem: 'Elemento de lista',
    promptParagraph: 'Párrafo',
    libraryUpdateFailed: 'No se han podido guardar los cambios en este dispositivo. Vuelve a intentarlo.',
    editDetails: 'Editar datos',
    saveChanges: 'Guardar cambios',
    libraryFilters: 'Filtros de la biblioteca',
    favoritesOnly: 'Solo favoritos',
    allCategories: 'Todas las categorías',
    libraryTag: 'Etiqueta',
    allTags: 'Todas las etiquetas',
    libraryTool: 'Herramienta',
    allTools: 'Todas las herramientas',
    librarySort: 'Ordenar por',
    sortRecent: 'Última modificación',
    sortTitle: 'Título',
    libraryNoResults: 'No hay prompts que coincidan con estos filtros.',
    addFavorite: 'Añadir a favoritos',
    removeFavorite: 'Quitar de favoritos',
    libraryDeviceOnly: 'Solo en este dispositivo',
    libraryPending: 'Pendiente de sincronizar',
    librarySynced: 'Sincronizado con tu cuenta',
    librarySyncConflict: 'Conflicto de sincronización',
    defaultCurriculum: 'Perfil curricular predeterminado',
    defaultCurriculumHint:
      'Se usará en las herramientas compatibles al empezar; los criterios y saberes se eligen en cada prompt. El perfil se guarda en este navegador.',
    preferredAi: 'IA preferida',
    lastAiUsed: 'Última IA utilizada',
    preferredAiHint:
      'Se destaca al abrir prompts; se guarda en este navegador. Una IA elegida en la herramienta tiene prioridad.',
    languageAppearance: 'Idioma y apariencia',
    libraryData: 'Biblioteca y datos',
    libraryDataHint: 'Exporta o importa una copia JSON de tu biblioteca. La importación conserva los datos existentes.',
    settings: 'Configuración',
    creationPreferences: 'Preferencias de creación',
    settingsFormatDescription:
      'Elige el formato que se seleccionará al abrir una herramienta compatible. Puedes cambiar el formato de cada prompt en su formulario. Si una herramienta no lo admite, utilizará el suyo. La preferencia se guarda en este navegador y, si inicias sesión, también en tu cuenta.',
    defaultFormatLocal:
      'La configuración se guarda en este navegador. Inicia sesión para usarla en otros dispositivos.',
    defaultFormatAccount: 'La configuración se guarda en tu cuenta y se aplica en todos tus dispositivos.',
    defaultFormatSyncing: 'Sincronizando con tu cuenta…',
    continueActivity: 'Continuar con esta actividad',
    continueActivityHint:
      'Usar los datos de este formulario para preparar evidencias o una rúbrica. Puedes añadir la actividad completa cuando la IA la haya creado.',
    prepareEvidence: 'Preparar evidencias',
    createRubric: 'Crear rúbrica',
    defaultFormatSyncFailed:
      'No se ha podido sincronizar la configuración con tu cuenta. Se conserva en este navegador y se reintentará al recuperar la conexión.',
    defaultOutputFormat: 'Formato predeterminado',
    defaultOutputFormatHint: 'Se guarda en este navegador y se aplica cuando la herramienta lo admite.',
    defaultOutputFormatNone: 'Usar el de cada herramienta',
    coachIdea: '¿Qué quieres conseguir?',
    placeholderCoachIdea: 'Por ejemplo: quiero una actividad para analizar noticias falsas.',
    coachSource: 'Prompt que quieres mejorar (opcional)',
    placeholderCoachSource: 'Pega aquí tu prompt si quieres revisarlo.',
    lessonOpening: 'Proponer inicios breves para la clase',
    priorKnowledge: 'Incluir conocimientos previos y cómo comprobarlos',
    peerAssessment: 'Preparar para coevaluación entre iguales',
    guidedQuestions: 'Pedir aclaraciones breves si faltan datos esenciales',
    studentAgency: 'El alumnado empieza sin IA y la usa como tutor, no para que le haga la tarea',
    referenceExample: 'Ejemplo de lo que considero un buen resultado (opcional)',
    placeholderReferenceExample:
      'Pega un material, un fragmento o una actividad que te guste. Servirá de modelo de nivel, tono y estructura; no se copiará.',
    contentType: 'Tipo de contenido',
    analysisPurpose: 'Para qué lo quieres',
    analysisPurposeHintReview:
      'Para ti: la IA te dice qué afirma el contenido, qué hay que comprobar, qué errores o sesgos tiene y qué partes puedes usar en clase.',
    analysisPurposeHintClassroom:
      'Para tu alumnado: la IA prepara una actividad en la que el alumnado busca señales de que el contenido es falso o engañoso (dato sin fuente, titular alarmista, imagen retocada…), lo contrasta con otras fuentes y justifica si se fía o no. Incluye las respuestas para ti.',
    'placeholderSourceText-critical-analysis':
      'Pega aquí la noticia, el texto, la publicación o la respuesta de la IA. Si es una imagen o un vídeo, descríbelo y añade el enlace.',
    app: 'EduTicTac Prompt',
    tagline: 'Crea mejores prompts educativos, sin complicaciones.',
    toolsCount: '24 herramientas educativas en evolución',
    home: 'Inicio',
    create: 'Crear',
    library: 'Mi biblioteca',
    privacy: 'Privacidad',
    cookies: 'Cookies',
    terms: 'Términos',
    source: 'Código fuente',
    about: 'Acerca de',
    search: 'Buscar herramienta...',
    all: 'Todas',
    planning: 'Planificación docente',
    activities: 'Actividades',
    assessment: 'Evaluación',
    adaptation: 'Adaptación',
    content: 'Contenidos',
    digital: 'Recursos digitales',
    communication: 'Comunicación',
    free: 'Constructor libre',
    generate: 'Generar prompt',
    preview: 'Vista previa del prompt',
    copy: 'Copiar',
    save: 'Guardar',
    clear: 'Limpiar',
    saved: 'Guardado',
    noPrompts: 'Aún no tienes prompts guardados.',
    librarySearch: 'Buscar en mi biblioteca...',
    title: 'Título',
    category: 'Categoría',
    tags: 'Etiquetas (separadas por comas)',
    notes: 'Notas',
    favorite: 'Favorito',
    cancel: 'Cancelar',
    confirm: 'Guardar prompt',
    export: 'Exportar',
    import: 'Importar',
    delete: 'Eliminar',
    duplicate: 'Duplicar',
    language: 'Idioma',
    theme: 'Tema',
    system: 'Automático',
    light: 'Claro',
    dark: 'Oscuro',
    warning: 'No introduzcas nombres, datos personales ni información sensible del alumnado.',
    empty: 'Completa el formulario para generar tu prompt.',
    savedOk: 'Prompt guardado en tu biblioteca.',
    importOk: 'Importación completada.',
    choose: 'Elige una herramienta',
    privacyText:
      'Tus prompts se guardan en este dispositivo mediante IndexedDB y generar un prompt no llama a ninguna IA. Solo si inicias sesión con tu cuenta EduTicTac y sincronizas la biblioteca, se guardan también en el servidor de la comunidad (prompts.edutictac.es, en la Unión Europea), asociados a tu cuenta y visibles solo para ti.',
    privacyPolicy: 'Política de privacidad completa',
  },
  'ca-valencia': {
    promptAddItem: 'Afegir un element després de l’element',
    promptRemoveItem: 'Eliminar element',
    promptVisualHint: 'Prem un títol, paràgraf o element de llista per a editar-lo.',
    promptEditorMode: 'Vista del prompt',
    promptVisual: 'Editor visual',
    promptSource: 'Text original',
    promptComplexHint: 'Este prompt inclou format especial. Per a conservar-lo íntegre, edita’l en text original.',
    promptHeading: 'Títol',
    promptListItem: 'Element de llista',
    promptParagraph: 'Paràgraf',
    libraryUpdateFailed: 'No s’han pogut guardar els canvis en este dispositiu. Torna a intentar-ho.',
    editDetails: 'Editar dades',
    saveChanges: 'Guardar canvis',
    libraryFilters: 'Filtres de la biblioteca',
    favoritesOnly: 'Només favorits',
    allCategories: 'Totes les categories',
    libraryTag: 'Etiqueta',
    allTags: 'Totes les etiquetes',
    libraryTool: 'Ferramenta',
    allTools: 'Totes les ferramentes',
    librarySort: 'Ordenar per',
    sortRecent: 'Última modificació',
    sortTitle: 'Títol',
    libraryNoResults: 'No hi ha prompts que coincidisquen amb estos filtres.',
    addFavorite: 'Afegir a favorits',
    removeFavorite: 'Llevar de favorits',
    libraryDeviceOnly: 'Només en este dispositiu',
    libraryPending: 'Pendent de sincronitzar',
    librarySynced: 'Sincronitzat amb el teu compte',
    librarySyncConflict: 'Conflicte de sincronització',
    defaultCurriculum: 'Perfil curricular predeterminat',
    defaultCurriculumHint:
      'S’usarà en les ferramentes compatibles en començar; els criteris i sabers es trien en cada prompt. El perfil es guarda en este navegador.',
    preferredAi: 'IA preferida',
    lastAiUsed: 'Última IA utilitzada',
    preferredAiHint:
      'Es destaca en obrir prompts; es guarda en este navegador. Una IA triada en la ferramenta té prioritat.',
    languageAppearance: 'Llengua i aparença',
    libraryData: 'Biblioteca i dades',
    libraryDataHint: 'Exporta o importa una còpia JSON de la biblioteca. La importació conserva les dades existents.',
    settings: 'Configuració',
    creationPreferences: 'Preferències de creació',
    settingsFormatDescription:
      'Tria el format que se seleccionarà en obrir una ferramenta compatible. Pots canviar el format de cada prompt en el formulari. Si una ferramenta no l’admet, usarà el seu. La preferència es guarda en este navegador i, si inicies sessió, també en el teu compte.',
    defaultFormatLocal:
      'La configuració es guarda en este navegador. Inicia la sessió per a usar-la en altres dispositius.',
    defaultFormatAccount: 'La configuració es guarda en el teu compte i s’aplica en tots els teus dispositius.',
    defaultFormatSyncing: 'Sincronitzant amb el teu compte…',
    continueActivity: 'Continuar amb esta activitat',
    continueActivityHint:
      'Usa les dades d’este formulari per a preparar evidències o una rúbrica. Pots afegir l’activitat completa quan la IA l’haja creada.',
    prepareEvidence: 'Preparar evidències',
    createRubric: 'Crear rúbrica',
    defaultFormatSyncFailed:
      'No s’ha pogut sincronitzar la configuració amb el teu compte. Es conserva en este navegador i es tornarà a intentar quan torne la connexió.',
    defaultOutputFormat: 'Format predeterminat',
    defaultOutputFormatHint: 'Es guarda en este navegador i s’aplica quan la ferramenta l’admet.',
    defaultOutputFormatNone: 'Usa el de cada ferramenta',
    coachIdea: 'Què vols aconseguir?',
    placeholderCoachIdea: 'Per exemple: vull una activitat per a analitzar notícies falses.',
    coachSource: 'Prompt que vols millorar (opcional)',
    placeholderCoachSource: 'Pega ací el teu prompt si vols revisar-lo.',
    lessonOpening: 'Proposar inicis breus per a la classe',
    priorKnowledge: 'Incloure coneixements previs i com comprovar-los',
    peerAssessment: 'Preparar per a la coavaluació entre iguals',
    guidedQuestions: 'Demanar aclariments breus si falten dades essencials',
    studentAgency: 'L’alumnat comença sense IA i la usa com a tutora, no perquè li faça la tasca',
    referenceExample: 'Exemple del que considere un bon resultat (opcional)',
    placeholderReferenceExample:
      'Apega un material, un fragment o una activitat que t’agrade. Servirà de model de nivell, to i estructura; no es copiarà.',
    contentType: 'Tipus de contingut',
    analysisPurpose: 'Per a què el vols',
    analysisPurposeHintReview:
      'Per a tu: la IA et diu què afirma el contingut, què cal comprovar, quins errors o biaixos té i quines parts pots usar a classe.',
    analysisPurposeHintClassroom:
      'Per al teu alumnat: la IA prepara una activitat en què l’alumnat busca senyals que el contingut és fals o enganyós (dada sense font, titular alarmista, imatge retocada…), el contrasta amb altres fonts i justifica si se’n fia o no. Inclou les respostes per a tu.',
    'placeholderSourceText-critical-analysis':
      'Apega ací la notícia, el text, la publicació o la resposta de la IA. Si és una imatge o un vídeo, descriu-lo i afig l’enllaç.',
    app: 'EduTicTac Prompt',
    tagline: 'Crea millors prompts educatius, sense complicacions.',
    toolsCount: '24 ferramentes educatives en evolució',
    home: 'Inici',
    create: 'Crear',
    library: 'La meua biblioteca',
    privacy: 'Privacitat',
    cookies: 'Galetes',
    terms: 'Termes',
    source: 'Codi font',
    about: 'Quant a',
    search: 'Buscar ferramenta...',
    all: 'Totes',
    planning: 'Planificació docent',
    activities: 'Activitats',
    assessment: 'Avaluació',
    adaptation: 'Adaptació',
    content: 'Continguts',
    digital: 'Recursos digitals',
    communication: 'Comunicació',
    free: 'Constructor lliure',
    generate: 'Generar prompt',
    preview: 'Vista prèvia del prompt',
    copy: 'Copiar',
    save: 'Guardar',
    clear: 'Netejar',
    saved: 'Guardat',
    noPrompts: 'Encara no tens prompts guardats.',
    librarySearch: 'Buscar en la meua biblioteca...',
    title: 'Títol',
    category: 'Categoria',
    tags: 'Etiquetes (separades per comes)',
    notes: 'Notes',
    favorite: 'Favorit',
    cancel: 'Cancel·lar',
    confirm: 'Guardar prompt',
    export: 'Exportar',
    import: 'Importar',
    delete: 'Eliminar',
    duplicate: 'Duplicar',
    language: 'Idioma',
    theme: 'Tema',
    system: 'Automàtic',
    light: 'Clar',
    dark: 'Fosc',
    warning: 'No introduïsques noms, dades personals ni informació sensible de l’alumnat.',
    empty: 'Completa el formulari per a generar el teu prompt.',
    savedOk: 'Prompt guardat en la teua biblioteca.',
    importOk: 'Importació completada.',
    choose: 'Tria una ferramenta',
    privacyText:
      'Els teus prompts es guarden en este dispositiu mitjançant IndexedDB i generar un prompt no crida cap IA. Només si inicies sessió amb el teu compte EduTicTac i sincronitzes la biblioteca, es guarden també en el servidor de la comunitat (prompts.edutictac.es, en la Unió Europea), associats al teu compte i visibles només per a tu.',
    privacyPolicy: 'Política de privacitat completa',
  },
  ca: {
    promptAddItem: 'Afegir un element després de l’element',
    promptRemoveItem: 'Eliminar element',
    promptVisualHint: 'Prem un títol, paràgraf o element de llista per editar-lo.',
    promptEditorMode: 'Vista del prompt',
    promptVisual: 'Editor visual',
    promptSource: 'Text original',
    promptComplexHint: 'Aquest prompt inclou format especial. Per conservar-lo íntegre, edita’l en text original.',
    promptHeading: 'Títol',
    promptListItem: 'Element de llista',
    promptParagraph: 'Paràgraf',
    libraryUpdateFailed: 'No s’han pogut desar els canvis en aquest dispositiu. Torna-ho a provar.',
    editDetails: 'Editar dades',
    saveChanges: 'Desar canvis',
    libraryFilters: 'Filtres de la biblioteca',
    favoritesOnly: 'Només preferits',
    allCategories: 'Totes les categories',
    libraryTag: 'Etiqueta',
    allTags: 'Totes les etiquetes',
    libraryTool: 'Eina',
    allTools: 'Totes les eines',
    librarySort: 'Ordenar per',
    sortRecent: 'Última modificació',
    sortTitle: 'Títol',
    libraryNoResults: 'No hi ha prompts que coincideixin amb aquests filtres.',
    addFavorite: 'Afegir a preferits',
    removeFavorite: 'Treure de preferits',
    libraryDeviceOnly: 'Només en aquest dispositiu',
    libraryPending: 'Pendent de sincronitzar',
    librarySynced: 'Sincronitzat amb el teu compte',
    librarySyncConflict: 'Conflicte de sincronització',
    defaultCurriculum: 'Perfil curricular predeterminat',
    defaultCurriculumHint:
      'Es farà servir a les eines compatibles en començar; els criteris i sabers es trien a cada prompt. El perfil es desa en aquest navegador.',
    preferredAi: 'IA preferida',
    lastAiUsed: 'Última IA utilitzada',
    preferredAiHint: 'Es destaca en obrir prompts; es desa en aquest navegador. Una IA triada a l’eina té prioritat.',
    languageAppearance: 'Llengua i aparença',
    libraryData: 'Biblioteca i dades',
    libraryDataHint: 'Exporta o importa una còpia JSON de la biblioteca. La importació conserva les dades existents.',
    settings: 'Configuració',
    creationPreferences: 'Preferències de creació',
    settingsFormatDescription:
      'Tria el format que se seleccionarà en obrir una eina compatible. Pots canviar el format de cada prompt al formulari. Si una eina no l’admet, farà servir el seu. La preferència es desa en aquest navegador i, si inicies sessió, també al teu compte.',
    defaultFormatLocal:
      'La configuració es desa en aquest navegador. Inicia la sessió per fer-la servir en altres dispositius.',
    defaultFormatAccount: 'La configuració es desa al teu compte i s’aplica a tots els teus dispositius.',
    defaultFormatSyncing: 'Sincronitzant amb el teu compte…',
    continueActivity: 'Continuar amb aquesta activitat',
    continueActivityHint:
      'Fes servir les dades d’aquest formulari per preparar evidències o una rúbrica. Pots afegir l’activitat completa quan la IA l’hagi creada.',
    prepareEvidence: 'Preparar evidències',
    createRubric: 'Crear rúbrica',
    defaultFormatSyncFailed:
      'No s’ha pogut sincronitzar la configuració amb el teu compte. Es conserva en aquest navegador i es tornarà a intentar quan torni la connexió.',
    defaultOutputFormat: 'Format predeterminat',
    defaultOutputFormatHint: 'Es desa en aquest navegador i s’aplica quan l’eina l’admet.',
    defaultOutputFormatNone: 'Fes servir el de cada eina',
    coachIdea: 'Què vols aconseguir?',
    placeholderCoachIdea: 'Per exemple: vull una activitat per analitzar notícies falses.',
    coachSource: 'Prompt que vols millorar (opcional)',
    placeholderCoachSource: 'Enganxa aquí el teu prompt si vols revisar-lo.',
    lessonOpening: 'Proposar inicis breus per a la classe',
    priorKnowledge: 'Incloure coneixements previs i com comprovar-los',
    peerAssessment: 'Preparar per a la coavaluació entre iguals',
    guidedQuestions: 'Demanar aclariments breus si falten dades essencials',
    studentAgency: 'L’alumnat comença sense IA i la fa servir com a tutora, no perquè li faci la tasca',
    referenceExample: 'Exemple del que considero un bon resultat (opcional)',
    placeholderReferenceExample:
      'Enganxa un material, un fragment o una activitat que t’agradi. Servirà de model de nivell, to i estructura; no es copiarà.',
    contentType: 'Tipus de contingut',
    analysisPurpose: 'Per a què el vols',
    analysisPurposeHintReview:
      'Per a tu: la IA et diu què afirma el contingut, què cal comprovar, quins errors o biaixos té i quines parts pots fer servir a classe.',
    analysisPurposeHintClassroom:
      'Per al teu alumnat: la IA prepara una activitat en què l’alumnat busca senyals que el contingut és fals o enganyós (dada sense font, titular alarmista, imatge retocada…), el contrasta amb altres fonts i justifica si se’n fia o no. Inclou les respostes per a tu.',
    'placeholderSourceText-critical-analysis':
      'Enganxa aquí la notícia, el text, la publicació o la resposta de la IA. Si és una imatge o un vídeo, descriu-lo i afegeix l’enllaç.',
    app: 'EduTicTac Prompt',
    tagline: 'Crea millors prompts educatius, sense complicacions.',
    toolsCount: '24 eines educatives en evolució',
    home: 'Inici',
    create: 'Crear',
    library: 'La meva biblioteca',
    privacy: 'Privacitat',
    cookies: 'Galetes',
    terms: 'Termes',
    source: 'Codi font',
    about: 'Quant a',
    search: 'Cerca una eina...',
    all: 'Totes',
    planning: 'Planificació docent',
    activities: 'Activitats',
    assessment: 'Avaluació',
    adaptation: 'Adaptació',
    content: 'Continguts',
    digital: 'Recursos digitals',
    communication: 'Comunicació',
    free: 'Constructor lliure',
    generate: 'Genera el prompt',
    preview: 'Vista prèvia del prompt',
    copy: 'Copia',
    save: 'Desa',
    clear: 'Neteja',
    saved: 'Desat',
    noPrompts: 'Encara no tens prompts desats.',
    librarySearch: 'Cerca a la meva biblioteca...',
    title: 'Títol',
    category: 'Categoria',
    tags: 'Etiquetes (separades per comes)',
    notes: 'Notes',
    favorite: 'Preferit',
    cancel: 'Cancel·la',
    confirm: 'Desa el prompt',
    export: 'Exporta',
    import: 'Importa',
    delete: 'Elimina',
    duplicate: 'Duplica',
    language: 'Llengua',
    theme: 'Tema',
    system: 'Automàtic',
    light: 'Clar',
    dark: 'Fosc',
    warning: 'No introdueixis noms, dades personals ni informació sensible de l’alumnat.',
    empty: 'Completa el formulari per generar el teu prompt.',
    savedOk: 'Prompt desat a la teva biblioteca.',
    importOk: 'Importació completada.',
    choose: 'Tria una eina',
    privacyText:
      'Els teus prompts es desen en aquest dispositiu mitjançant IndexedDB i generar un prompt no crida cap IA. Només si inicies sessió amb el teu compte EduTicTac i sincronitzes la biblioteca, es desen també al servidor de la comunitat (prompts.edutictac.es, a la Unió Europea), associats al teu compte i visibles només per a tu.',
    privacyPolicy: 'Política de privacitat completa',
  },
  en: {
    promptAddItem: 'Add item after item',
    promptRemoveItem: 'Remove item',
    promptVisualHint: 'Select a heading, paragraph or list item to edit it.',
    promptEditorMode: 'Prompt view',
    promptVisual: 'Visual editor',
    promptSource: 'Original text',
    promptComplexHint: 'This prompt contains special formatting. Edit the original text to preserve it in full.',
    promptHeading: 'Heading',
    promptListItem: 'List item',
    promptParagraph: 'Paragraph',
    libraryUpdateFailed: 'Could not save the changes on this device. Please try again.',
    editDetails: 'Edit details',
    saveChanges: 'Save changes',
    libraryFilters: 'Library filters',
    favoritesOnly: 'Favorites only',
    allCategories: 'All categories',
    libraryTag: 'Tag',
    allTags: 'All tags',
    libraryTool: 'Tool',
    allTools: 'All tools',
    librarySort: 'Sort by',
    sortRecent: 'Last modified',
    sortTitle: 'Title',
    libraryNoResults: 'No prompts match these filters.',
    addFavorite: 'Add to favorites',
    removeFavorite: 'Remove from favorites',
    libraryDeviceOnly: 'Only on this device',
    libraryPending: 'Waiting to sync',
    librarySynced: 'Synced to your account',
    librarySyncConflict: 'Sync conflict',
    defaultCurriculum: 'Default curriculum profile',
    defaultCurriculumHint:
      'Used when starting compatible tools; criteria and knowledge are selected for each prompt. The profile is saved in this browser.',
    preferredAi: 'Preferred AI',
    lastAiUsed: 'Last AI used',
    preferredAiHint:
      'Highlighted when opening prompts; saved in this browser. An AI chosen in the tool takes priority.',
    languageAppearance: 'Language and appearance',
    libraryData: 'Library and data',
    libraryDataHint: 'Export or import a JSON copy of your library. Importing keeps existing data.',
    settings: 'Settings',
    creationPreferences: 'Creation preferences',
    settingsFormatDescription:
      'Choose the format selected when opening a compatible tool. You can change the format for each prompt in its form. If a tool does not support it, its own default is used. The preference is saved in this browser and, when signed in, in your account too.',
    defaultFormatLocal: 'Settings are saved in this browser. Sign in to use them on other devices.',
    defaultFormatAccount: 'Settings are saved to your account and apply on all your devices.',
    defaultFormatSyncing: 'Syncing with your account…',
    continueActivity: 'Continue with this activity',
    continueActivityHint:
      'Use this form’s details to prepare evidence or a rubric. You can add the full activity after the AI creates it.',
    prepareEvidence: 'Prepare evidence',
    createRubric: 'Create rubric',
    defaultFormatSyncFailed:
      'Could not sync your settings to your account. They are saved in this browser and will retry when the connection returns.',
    defaultOutputFormat: 'Default output format',
    defaultOutputFormatHint: 'Saved in this browser and applied when the tool supports it.',
    defaultOutputFormatNone: 'Use each tool’s default',
    coachIdea: 'What do you want to achieve?',
    placeholderCoachIdea: 'For example: I want an activity for analysing misinformation.',
    coachSource: 'Prompt to improve (optional)',
    placeholderCoachSource: 'Paste your prompt here if you want to revise it.',
    lessonOpening: 'Suggest brief lesson openings',
    priorKnowledge: 'Include prior knowledge and how to check it',
    peerAssessment: 'Prepare for peer assessment',
    guidedQuestions: 'Ask brief clarifying questions if essential details are missing',
    studentAgency: 'Students start without AI and use it as a tutor, not to do the task for them',
    referenceExample: 'Example of what I consider a good result (optional)',
    placeholderReferenceExample:
      'Paste a material, excerpt or activity you like. It will be used as a model for level, tone and structure; it will not be copied.',
    contentType: 'Content type',
    analysisPurpose: 'What you need it for',
    analysisPurposeHintReview:
      'For you: the AI tells you what the content claims, what needs checking, what errors or bias it has and which parts you can use in class.',
    analysisPurposeHintClassroom:
      'For your learners: the AI prepares an activity in which learners look for signs that the content is false or misleading (unsourced data, alarmist headline, edited image…), compare it with other sources and justify whether they trust it. Includes the answers for you.',
    'placeholderSourceText-critical-analysis':
      'Paste the news item, text, post or AI answer here. For an image or video, describe it and add the link.',
    app: 'EduTicTac Prompt',
    tagline: 'Create better educational prompts, simply.',
    toolsCount: '24 educational tools and growing',
    home: 'Home',
    create: 'Create',
    library: 'My library',
    privacy: 'Privacy',
    cookies: 'Cookies',
    terms: 'Terms',
    source: 'Source code',
    about: 'About',
    search: 'Search tools...',
    all: 'All',
    planning: 'Lesson planning',
    activities: 'Activities',
    assessment: 'Assessment',
    adaptation: 'Adaptation',
    content: 'Content',
    digital: 'Digital resources',
    communication: 'Communication',
    free: 'Free builder',
    generate: 'Generate prompt',
    preview: 'Prompt preview',
    copy: 'Copy',
    save: 'Save',
    clear: 'Clear',
    saved: 'Saved',
    noPrompts: 'You have no saved prompts yet.',
    librarySearch: 'Search my library...',
    title: 'Title',
    category: 'Category',
    tags: 'Tags (comma separated)',
    notes: 'Notes',
    favorite: 'Favorite',
    cancel: 'Cancel',
    confirm: 'Save prompt',
    export: 'Export',
    import: 'Import',
    delete: 'Delete',
    duplicate: 'Duplicate',
    language: 'Language',
    theme: 'Theme',
    system: 'Automatic',
    light: 'Light',
    dark: 'Dark',
    warning: 'Do not enter names, personal data or sensitive student information.',
    empty: 'Complete the form to generate your prompt.',
    savedOk: 'Prompt saved to your library.',
    importOk: 'Import complete.',
    choose: 'Choose a tool',
    privacyText:
      'Your prompts are stored on this device using IndexedDB and generating a prompt does not call any AI. Only if you sign in with your EduTicTac account and sync your library are they also stored on the community server (prompts.edutictac.es, in the European Union), linked to your account and visible only to you.',
    privacyPolicy: 'Full privacy policy',
  },
}
applyExtended1(translations)
applyExtended2(translations)
applyExtended3(translations)
applyExtended4(translations)
applyExtended5(translations)
applyExtended6(translations)
export function detectLanguage(): Language {
  const value = localStorage.getItem('edutictac-language')
  if (value === 'es' || value === 'ca' || value === 'ca-valencia' || value === 'en') return value
  const browser = navigator.language.toLowerCase()
  // «ca» y «ca-ES» no dicen qué variedad quieren: se abre en valenciano, que es
  // la del público principal. Otras regiones (Andorra, Francia…) siguen en «ca».
  if (/^ca(-es)?$|^ca-(.+-)?valencia\b/.test(browser)) return 'ca-valencia'
  return browser.startsWith('en') ? 'en' : browser.startsWith('ca') ? 'ca' : 'es'
}

for (const language of ['es', 'ca-valencia', 'ca', 'en'] as Language[])
  translations[language].agents = language === 'es' ? 'Agentes' : language === 'en' ? 'Agents' : 'Agents'

for (const language of ['es', 'ca-valencia', 'ca', 'en'] as Language[])
  Object.assign(translations[language], {
    searchPlaceholder:
      language === 'es'
        ? 'Busca por nombre, categoría o necesidad'
        : language === 'en'
          ? 'Search by name, category or need'
          : language === 'ca'
            ? 'Cerca per nom, categoria o necessitat'
            : 'Busca per nom, categoria o necessitat',
    searchHint:
      language === 'es'
        ? 'Prueba con «rúbrica», «examen», «mapa mental», «lectura fácil» o «familias».'
        : language === 'en'
          ? 'Try “rubric”, “test”, “mind map”, “easy reading” or “families”.'
          : language === 'ca'
            ? 'Prova amb «rúbrica», «examen», «mapa mental», «lectura fàcil» o «famílies».'
            : 'Prova amb «rúbrica», «examen», «mapa mental», «lectura fàcil» o «famílies».',
    searchResults:
      language === 'es'
        ? '{count} herramientas encontradas'
        : language === 'en'
          ? '{count} tools found'
          : language === 'ca'
            ? '{count} eines trobades'
            : '{count} ferramentes trobades',
    noSearchResults:
      language === 'es'
        ? 'No hay herramientas que coincidan. Prueba otra palabra o cambia de categoría.'
        : language === 'en'
          ? 'No tools match. Try another word or change the category.'
          : language === 'ca'
            ? 'No hi ha eines que coincideixin. Prova una altra paraula o canvia de categoria.'
            : 'No hi ha ferramentes que coincidisquen. Prova una altra paraula o canvia de categoria.',
    shortLink:
      language === 'es'
        ? 'Enlace corto para el aula'
        : language === 'en'
          ? 'Short link for class'
          : language === 'ca'
            ? 'Enllaç curt per a l’aula'
            : 'Enllaç curt per a l’aula',
  })

for (const language of ['es', 'ca-valencia', 'ca', 'en'] as Language[])
  Object.assign(translations[language], {
    mathDestination:
      language === 'es' ? 'Editor de destino' : language === 'en' ? 'Destination editor' : 'Editor de destinació',
    placeholderMathDestination: 'Word, Moodle / Aules, Overleaf, Markdown…',
    'placeholderTask-editable-latex':
      language === 'es'
        ? 'Ej. explica y resuelve tres ecuaciones paso a paso, o convierte mis apuntes sin cambiar el contenido.'
        : language === 'en'
          ? 'E.g. explain and solve three equations step by step, or convert my notes without changing the content.'
          : 'Ex. explica i resol tres equacions pas a pas, o transforma els apunts sense canviar el contingut.',
    'placeholderSourceText-editable-latex':
      language === 'es'
        ? 'Pega los enunciados, fórmulas o cálculos que quieres convertir (opcional).'
        : language === 'en'
          ? 'Paste the problems, formulas or calculations to convert (optional).'
          : 'Copia els enunciats, fórmules o càlculs que vols transformar (opcional).',
  })
