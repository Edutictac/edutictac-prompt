import type { Language } from '../types'

export function applyExtended4(translations: Record<Language, Record<string, string>>) {
  for (const language of ['es', 'ca-valencia', 'ca', 'en'] as Language[]) {
    Object.assign(translations[language], {
      ...{
        es: {
          copyNoticeTitle: 'Prompt copiado',
          copyNoticeText: 'Abre la IA que quieras, pega el prompt en el chat y envíalo.',
          copyNoticeHide: 'No volver a mostrar este aviso en este navegador',
          copyNoticeClose: 'Entendido',
          copyNoticeSetting: 'Mostrar indicaciones después de copiar un prompt',
          copilotNoticeTitle: 'Pega el prompt en Copilot',
          copilotNoticeText:
            'Al abrir Copilot, pega el prompt en el chat y envíalo. Se copiará automáticamente al portapapeles.',
          copilotNoticeHide: 'No volver a mostrar este aviso en este navegador',
          copilotNoticeContinue: 'Continuar y abrir',
          copilotNoticeCancel: 'Cancelar',
          copilotNoticeSetting: 'Mostrar aviso antes de abrir Copilot',
          copilotNoticeSettingHint: 'Esta opción se guarda en este navegador.',
          visibleAiButtons: 'Botones de IA visibles',
          visibleAiButtonsHint:
            'Elige los accesos directos que aparecen junto a cada prompt. La comparación conserva todas las IA.',
          compareAi: 'Enviar a varias IA y comparar',
          compareHint:
            'Elige las IA. El prompt se copia para pegarlo cuando sea necesario; revisa y envía la petición en cada servicio.',
          compareChoose: 'IA para comparar',
          comparePrefilledGroup: 'Texto preparado',
          comparePrefilledHint: 'El prompt viaja en el enlace; revisa si aparece antes de enviarlo.',
          comparePasteGroup: 'Hay que pegar el texto',
          comparePasteHint: 'Copiaremos el prompt para que puedas pegarlo. Los textos largos también aparecen aquí.',
          comparePrefilled: 'con texto preparado',
          comparePaste: 'pegar manualmente',
          compareOpen: 'Abrir el prompt en las IA seleccionadas',
          compareCopied: 'Prompt copiado.',
          compareBlocked: 'El navegador ha bloqueado: {names}. Permite las ventanas emergentes y vuelve a intentarlo.',
          compareOpened: 'Se han solicitado las ventanas seleccionadas.',
          compareReview: 'Compara las respuestas y comprueba los datos antes de utilizarlos.',
        },
        'ca-valencia': {
          copyNoticeTitle: 'Prompt copiat',
          copyNoticeText: 'Obri la IA que vulgues, apega el prompt en el xat i envia’l.',
          copyNoticeHide: 'No tornes a mostrar este avís en este navegador',
          copyNoticeClose: 'Entés',
          copyNoticeSetting: 'Mostra indicacions després de copiar un prompt',
          copilotNoticeTitle: 'Apega el prompt en Copilot',
          copilotNoticeText:
            'En obrir Copilot, apega el prompt en el xat i envia’l. Es copiarà automàticament al porta-retalls.',
          copilotNoticeHide: 'No tornes a mostrar este avís en este navegador',
          copilotNoticeContinue: 'Continua i obri',
          copilotNoticeCancel: 'Cancel·la',
          copilotNoticeSetting: 'Mostra l’avís abans d’obrir Copilot',
          copilotNoticeSettingHint: 'Esta opció es guarda en este navegador.',
          visibleAiButtons: 'Botons d’IA visibles',
          visibleAiButtonsHint:
            'Tria els accessos directes que apareixen al costat de cada prompt. La comparació conserva totes les IA.',
          compareAi: 'Envia a diverses IA i compara',
          compareHint:
            'Tria les IA. El prompt es copia per a apegar-lo quan calga; revisa i envia la petició en cada servici.',
          compareChoose: 'IA per a comparar',
          comparePrefilledGroup: 'Text preparat',
          comparePrefilledHint: 'El prompt viatja en l’enllaç; revisa si apareix abans d’enviar-lo.',
          comparePasteGroup: 'Cal apegar el text',
          comparePasteHint: 'Copiarem el prompt perquè pugues apegar-lo. Els textos llargs també apareixen ací.',
          comparePrefilled: 'amb el text preparat',
          comparePaste: 'apega’l manualment',
          compareOpen: 'Obri el prompt en les IA seleccionades',
          compareCopied: 'Prompt copiat.',
          compareBlocked: 'El navegador ha bloquejat: {names}. Permet les finestres emergents i torna-ho a provar.',
          compareOpened: 'S’han sol·licitat les finestres seleccionades.',
          compareReview: 'Compara les respostes i comprova les dades abans d’utilitzar-les.',
        },
        ca: {
          copyNoticeTitle: 'Prompt copiat',
          copyNoticeText: 'Obre la IA que vulguis, enganxa el prompt al xat i envia’l.',
          copyNoticeHide: 'No tornis a mostrar aquest avís en aquest navegador',
          copyNoticeClose: 'Entesos',
          copyNoticeSetting: 'Mostra indicacions després de copiar un prompt',
          copilotNoticeTitle: 'Enganxa el prompt a Copilot',
          copilotNoticeText:
            'En obrir Copilot, enganxa el prompt al xat i envia’l. Es copiarà automàticament al porta-retalls.',
          copilotNoticeHide: 'No tornis a mostrar aquest avís en aquest navegador',
          copilotNoticeContinue: 'Continua i obre',
          copilotNoticeCancel: 'Cancel·la',
          copilotNoticeSetting: 'Mostra l’avís abans d’obrir Copilot',
          copilotNoticeSettingHint: 'Aquesta opció es desa en aquest navegador.',
          visibleAiButtons: 'Botons d’IA visibles',
          visibleAiButtonsHint:
            'Tria els accessos directes que apareixen al costat de cada prompt. La comparació conserva totes les IA.',
          compareAi: 'Envia a diverses IA i compara',
          compareHint:
            'Tria les IA. El prompt es copia per enganxar-lo quan calgui; revisa i envia la petició en cada servei.',
          compareChoose: 'IA per comparar',
          comparePrefilledGroup: 'Text preparat',
          comparePrefilledHint: 'El prompt viatja a l’enllaç; revisa si apareix abans d’enviar-lo.',
          comparePasteGroup: 'Cal enganxar el text',
          comparePasteHint: 'Copiarem el prompt perquè el puguis enganxar. Els textos llargs també apareixen aquí.',
          comparePrefilled: 'amb el text preparat',
          comparePaste: 'enganxa’l manualment',
          compareOpen: 'Obre el prompt en les IA seleccionades',
          compareCopied: 'Prompt copiat.',
          compareBlocked: 'El navegador ha bloquejat: {names}. Permet les finestres emergents i torna-ho a provar.',
          compareOpened: 'S’han sol·licitat les finestres seleccionades.',
          compareReview: 'Compara les respostes i comprova les dades abans d’utilitzar-les.',
        },
        en: {
          copyNoticeTitle: 'Prompt copied',
          copyNoticeText: 'Open your chosen AI tool, paste the prompt into the chat and send it.',
          copyNoticeHide: 'Do not show this notice again in this browser',
          copyNoticeClose: 'Got it',
          copyNoticeSetting: 'Show instructions after copying a prompt',
          copilotNoticeTitle: 'Paste the prompt into Copilot',
          copilotNoticeText:
            'When Copilot opens, paste the prompt into the chat and send it. It will be copied to your clipboard automatically.',
          copilotNoticeHide: 'Do not show this notice again in this browser',
          copilotNoticeContinue: 'Continue and open',
          copilotNoticeCancel: 'Cancel',
          copilotNoticeSetting: 'Show notice before opening Copilot',
          copilotNoticeSettingHint: 'This setting is saved in this browser.',
          visibleAiButtons: 'Visible AI buttons',
          visibleAiButtonsHint:
            'Choose the shortcuts shown next to each prompt. All AI tools remain available for comparison.',
          compareAi: 'Send to multiple AI tools and compare',
          compareHint:
            'Choose AI tools. The prompt is copied so you can paste it if needed; review and send it in each service.',
          compareChoose: 'AI tools to compare',
          comparePrefilledGroup: 'Text prepared',
          comparePrefilledHint: 'The prompt travels in the link; check it appears before sending.',
          comparePasteGroup: 'Paste the text',
          comparePasteHint: 'We will copy the prompt so you can paste it. Long prompts also appear here.',
          comparePrefilled: 'text prepared',
          comparePaste: 'paste manually',
          compareOpen: 'Open prompt in selected AI tools',
          compareCopied: 'Prompt copied.',
          compareBlocked: 'The browser blocked: {names}. Allow pop-ups and try again.',
          compareOpened: 'The selected windows were requested.',
          compareReview: 'Compare the answers and check the facts before using them.',
        },
      }[language],
      sessionOpen:
        language === 'en'
          ? 'Open the tool'
          : language === 'es'
            ? 'Abrir la herramienta'
            : language === 'ca'
              ? 'Obre l’eina'
              : 'Obri la ferramenta',
      sessionProject: language === 'en' ? 'Project QR' : language === 'es' ? 'Proyectar QR' : 'Projecta el QR',
      sessionNoData:
        language === 'en'
          ? 'Without saved answers: it opens the empty tool.'
          : language === 'es'
            ? 'Sin datos guardados: abre la herramienta vacía.'
            : language === 'ca'
              ? 'Sense dades desades: obre l’eina buida.'
              : 'Sense dades guardades: obri la ferramenta buida.',
      shareForm:
        language === 'en'
          ? 'Share with these answers'
          : language === 'es'
            ? 'Compartir con estos datos'
            : language === 'ca'
              ? 'Comparteix amb aquestes dades'
              : 'Compartix amb estes dades',
      shareCopied:
        language === 'en'
          ? 'Link copied: it opens this tool with the same answers. It does not include personal data unless you typed it, so check before sharing.'
          : language === 'es'
            ? 'Enlace copiado: abre esta herramienta con los mismos datos. Solo lleva lo que has escrito; comprueba que no haya datos personales antes de compartirlo.'
            : language === 'ca'
              ? 'Enllaç copiat: obre aquesta eina amb les mateixes dades. Només porta el que has escrit; comprova que no hi hagi dades personals abans de compartir-lo.'
              : 'Enllaç copiat: obri esta ferramenta amb les mateixes dades. Només porta el que has escrit; comprova que no hi haja dades personals abans de compartir-lo.',
      shareEmpty:
        language === 'en'
          ? 'Fill in at least one field to share it.'
          : language === 'es'
            ? 'Rellena al menos un campo para compartirlo.'
            : language === 'ca'
              ? 'Emplena almenys un camp per compartir-lo.'
              : 'Ompli almenys un camp per a compartir-lo.',
      shareTooLong:
        language === 'en'
          ? 'There is too much text for a link: shorten the long fields or save it in your library.'
          : language === 'es'
            ? 'Hay demasiado texto para un enlace: acorta los campos largos o guárdalo en tu biblioteca.'
            : language === 'ca'
              ? 'Hi ha massa text per a un enllaç: escurça els camps llargs o desa-ho a la biblioteca.'
              : 'Hi ha massa text per a un enllaç: abreuja els camps llargs o guarda-ho en la biblioteca.',
      loadExampleConfirm:
        language === 'en'
          ? 'The example will replace what you have written in the form. Continue?'
          : language === 'es'
            ? 'El ejemplo sustituirá lo que has escrito en el formulario. ¿Quieres continuar?'
            : language === 'ca'
              ? 'L’exemple substituirà el que has escrit al formulari. Vols continuar?'
              : 'L’exemple substituirà el que has escrit en el formulari. Vols continuar?',
      leaveDraftConfirm:
        language === 'en'
          ? 'If you leave without saving, you may lose what you have entered. Do you want to leave?'
          : language === 'es'
            ? 'Si sales sin guardar, puedes perder lo que has rellenado hasta ahora. ¿Quieres salir?'
            : language === 'ca'
              ? 'Si surts sense desar, pots perdre el que has emplenat fins ara. Vols sortir?'
              : 'Si ixes sense guardar, pots perdre el que has omplit fins ara. Vols eixir?',
      openIn: language === 'en' ? 'Open in' : language === 'es' ? 'Abrir en' : language === 'ca' ? 'Obre a' : 'Obri en',
      openedWithPrompt:
        language === 'en'
          ? '{name} opened with the prompt. It is also copied in case it arrives cut short.'
          : language === 'es'
            ? 'Se ha abierto {name} con el prompt. También está copiado por si llega recortado.'
            : language === 'ca'
              ? 'S’ha obert {name} amb el prompt. També és copiat per si arriba retallat.'
              : 'S’ha obert {name} amb el prompt. També està copiat per si arriba retallat.',
      openedPaste:
        language === 'en'
          ? 'Prompt copied: paste it into {name} with Ctrl+V.'
          : language === 'es'
            ? 'Prompt copiado: pégalo en {name} con Ctrl+V.'
            : 'Prompt copiat: enganxa’l a {name} amb Ctrl+V.',
      useInEduCrea:
        language === 'en'
          ? 'Use in EduCrea'
          : language === 'es'
            ? 'Usar en EduCrea'
            : language === 'ca'
              ? 'Usa en EduCrea'
              : 'Usar en EduCrea',
      useInEduCreaHint:
        language === 'en'
          ? 'Opens EduCrea with the brief already filled in.'
          : language === 'es'
            ? 'Abre EduCrea con el encargo ya rellenado.'
            : language === 'ca'
              ? 'Obri EduCrea amb l’encàrrec ja emplenat.'
              : 'Obri EduCrea amb l’encàrrec ja emplenat.',
      useInEduCreaOpened:
        language === 'en'
          ? 'EduCrea has opened with the brief.'
          : language === 'es'
            ? 'EduCrea se ha abierto con el encargo.'
            : language === 'ca'
              ? 'EduCrea s’ha obert amb l’encàrrec.'
              : 'EduCrea s’ha obert amb l’encàrrec.',
      useInEduCreaCopied:
        language === 'en'
          ? 'The brief could not be sent directly. It has been copied: paste it into Instructions.'
          : language === 'es'
            ? 'No se ha podido enviar el encargo directamente. Se ha copiado: pégalo en Instrucciones.'
            : language === 'ca'
              ? 'No s’ha pogut enviar l’encàrrec directament. S’ha copiat: enganxa’l a Instruccions.'
              : 'No s’ha pogut enviar l’encàrrec directament. S’ha copiat: enganxa’l en Instruccions.',
      useInEduCreaCopyFailed:
        language === 'en'
          ? 'Could not send or copy the brief. Try again or copy the prompt by hand.'
          : language === 'es'
            ? 'No se ha podido enviar ni copiar el encargo. Vuelve a intentarlo o copia el prompt a mano.'
            : language === 'ca'
              ? 'No s’ha pogut enviar ni copiar l’encàrrec. Torna-ho a provar o copia el prompt a mà.'
              : 'No s’ha pogut enviar ni copiar l’encàrrec. Torna-ho a provar o copia el prompt a mà.',
      followUps:
        language === 'en'
          ? 'To refine the result'
          : language === 'es'
            ? 'Para afinar el resultado'
            : language === 'ca'
              ? 'Per afinar el resultat'
              : 'Per a afinar el resultat',
      followUpsHint:
        language === 'en'
          ? 'The first answer is a draft. Copy one of these requests and paste it into the same conversation.'
          : language === 'es'
            ? 'La primera respuesta es un borrador. Copia una de estas peticiones y pégala en la misma conversación.'
            : language === 'ca'
              ? 'La primera resposta és un esborrany. Copia una d’aquestes peticions i enganxa-la a la mateixa conversa.'
              : 'La primera resposta és un esborrany. Copia una d’estes peticions i enganxa-la en la mateixa conversa.',
      followUpCopied:
        language === 'en'
          ? 'Request copied: paste it into the same conversation.'
          : language === 'es'
            ? 'Petición copiada: pégala en la misma conversación.'
            : language === 'ca'
              ? 'Petició copiada: enganxa-la a la mateixa conversa.'
              : 'Petició copiada: enganxa-la en la mateixa conversa.',
      templateUdlMatrix: language === 'en' ? 'UDL matrix' : language === 'es' ? 'Matriz DUA' : 'Matriu DUA',
      templateStudentTutor:
        language === 'en'
          ? 'Socratic study tutor'
          : language === 'es'
            ? 'Tutoría socrática para estudiar'
            : language === 'ca'
              ? 'Tutoria socràtica per estudiar'
              : 'Tutoria socràtica per a estudiar',
      templateAnalogies:
        language === 'en'
          ? 'Explain with analogies'
          : language === 'es'
            ? 'Explicar con analogías'
            : 'Explicar amb analogies',
      templateParticipation:
        language === 'en'
          ? 'Equitable classroom participation'
          : language === 'es'
            ? 'Participación equitativa en el aula'
            : 'Participació equitativa a l’aula',
      templateConflictMediation:
        language === 'en'
          ? 'Classroom conflict mediation'
          : language === 'es'
            ? 'Mediación de conflictos en el aula'
            : 'Mediació de conflictes a l’aula',
      templateMultipleChoice:
        language === 'en'
          ? 'Multiple-choice quiz with explanations'
          : language === 'es'
            ? 'Cuestionario tipo test con explicaciones'
            : 'Qüestionari tipus test amb explicacions',
      templateWorksheet:
        language === 'en'
          ? 'Printable worksheet'
          : language === 'es'
            ? 'Ficha de trabajo imprimible'
            : 'Fitxa de treball imprimible',
      templateColoringPage:
        language === 'en' ? 'Colouring page' : language === 'es' ? 'Dibujo para colorear' : 'Dibuix per a pintar',
      coloringDetail: language === 'en' ? 'Detail level' : language === 'es' ? 'Nivel de detalle' : 'Nivell de detall',
      coloringOrientation:
        language === 'en'
          ? 'Page orientation'
          : language === 'es'
            ? 'Orientación de la página'
            : 'Orientació de la pàgina',
      'placeholderTopic-coloring-page':
        language === 'en'
          ? 'What would you like to draw?'
          : language === 'es'
            ? '¿Qué quieres dibujar?'
            : 'Què vols dibuixar?',
      templateIllustratedWorksheet:
        language === 'en'
          ? 'Illustrated printable worksheet (image)'
          : language === 'es'
            ? 'Ficha ilustrada para imprimir (imagen)'
            : 'Fitxa il·lustrada per a imprimir (imatge)',
      worksheetTheme: language === 'en' ? 'Theme' : language === 'es' ? 'Temática' : 'Temàtica',
      themeElements:
        language === 'en'
          ? 'Own characters and elements'
          : language === 'es'
            ? 'Personajes y elementos propios'
            : 'Personatges i elements propis',
      printFinish: language === 'en' ? 'Finish' : language === 'es' ? 'Acabado' : 'Acabat',
      sheetLanguage:
        language === 'en' ? 'Worksheet language' : language === 'es' ? 'Idioma de la ficha' : 'Llengua de la fitxa',
      'placeholderThemeElements-illustrated-worksheet':
        language === 'en'
          ? 'E.g. A curious hedgehog, autumn leaves and mushrooms (optional; adds to or replaces the theme)'
          : language === 'es'
            ? 'Ex. Un erizo curioso, hojas de otoño y setas (opcional; se suma a la temática o la sustituye)'
            : 'Ex. Un eriçó curiós, fulles de tardor i bolets (opcional; se suma a la temàtica o la substitueix)',
      'placeholderGameItems-illustrated-worksheet':
        language === 'en'
          ? 'E.g. 7 + 5, 9 + 4, 12 − 3 … or the words for the word search (recommended: the image AI will copy them exactly)'
          : language === 'es'
            ? 'Ex. 7 + 5, 9 + 4, 12 − 3… o las palabras de la sopa de letras (recomendado: la IA de imágenes las copiará tal cual)'
            : 'Ex. 7 + 5, 9 + 4, 12 − 3… o les paraules de la sopa de lletres (recomanat: la IA d’imatges les copiarà tal qual)',
      'placeholderTopic-illustrated-worksheet':
        language === 'en' ? 'E.g. Adding up to 20' : language === 'es' ? 'Ex. Sumas hasta 20' : 'Ex. Sumes fins a 20',
      templateEditableLatex:
        language === 'en'
          ? 'Editable LaTeX formulas and calculations'
          : language === 'es'
            ? 'Fórmulas y cálculos en LaTeX editable'
            : language === 'ca'
              ? 'Fórmules i càlculs en LaTeX editable'
              : 'Fórmules i càlculs en LaTeX editable',
      templateLearningStations:
        language === 'en'
          ? 'Learning stations'
          : language === 'es'
            ? 'Estaciones de aprendizaje'
            : language === 'ca'
              ? 'Estacions d’aprenentatge'
              : 'Estacions d’aprenentatge',
      templateActivityEvidence:
        language === 'en'
          ? 'Evidence from an activity'
          : language === 'es'
            ? 'Evidencias de una actividad'
            : language === 'ca'
              ? 'Evidències d’una activitat'
              : 'Evidències d’una activitat',
      templateFlashcards:
        language === 'en'
          ? 'Flashcards'
          : language === 'es'
            ? 'Tarjetas de memoria'
            : language === 'ca'
              ? 'Targetes de memòria'
              : 'Targetes de memòria',
      templatePromptCoach:
        language === 'en'
          ? 'Help me create my prompt'
          : language === 'es'
            ? 'Ayúdame a crear mi prompt'
            : language === 'ca'
              ? 'Ajuda’m a crear el meu prompt'
              : 'Ajuda’m a crear el meu prompt',
      templateCriticalAnalysis:
        language === 'en'
          ? 'Critical analysis of content'
          : language === 'es'
            ? 'Análisis crítico de un contenido'
            : language === 'ca'
              ? 'Anàlisi crítica d’un contingut'
              : 'Anàlisi crítica d’un contingut',
      templateGroupErrorAnalysis:
        language === 'en'
          ? 'Group error analysis'
          : language === 'es'
            ? 'Análisis de errores del grupo'
            : 'Anàlisi d’errors del grup',
      templateUnitReflection:
        language === 'en'
          ? 'Reflection after a unit'
          : language === 'es'
            ? 'Reflexión tras una unidad'
            : 'Reflexió després d’una unitat',
      templateSupportPlan:
        language === 'en'
          ? 'Individual support plan'
          : language === 'es'
            ? 'Plan de apoyo individual'
            : 'Pla de suport individual',
      templateRecoveryPlan:
        language === 'en'
          ? 'Recovery or reinforcement plan'
          : language === 'es'
            ? 'Plan de recuperación o refuerzo'
            : 'Pla de recuperació o reforç',
      templateStudentReport:
        language === 'en'
          ? 'Qualitative comments for families'
          : language === 'es'
            ? 'Comentarios cualitativos para familias'
            : 'Comentaris qualitatius per a famílies',
      templateStructuredDebate:
        language === 'en' ? 'Structured debate' : language === 'es' ? 'Debate estructurado' : 'Debat estructurat',
      templateGroupCohesion:
        language === 'en'
          ? 'Group cohesion tutoring session'
          : language === 'es'
            ? 'Tutoría de cohesión de grupo'
            : 'Tutoria de cohesió de grup',
      templateExpressionOptions:
        language === 'en'
          ? 'Alternative ways to demonstrate learning'
          : language === 'es'
            ? 'Alternativas para demostrar lo aprendido'
            : 'Alternatives per a demostrar el que s’ha aprés',
      templateVirtualClassroomReview:
        language === 'en'
          ? 'Review a virtual classroom'
          : language === 'es'
            ? 'Revisar un aula virtual'
            : 'Revisar una aula virtual',
      templateAiLiteracyActivity:
        language === 'en'
          ? 'Critical AI literacy activity'
          : language === 'es'
            ? 'Actividad de uso crítico de la IA'
            : 'Activitat d’ús crític de la IA',
      groupErrorInputHint:
        language === 'en'
          ? 'Describe observed errors or aggregate results without personal data.'
          : language === 'es'
            ? 'Describe los errores observados o resultados agregados, sin datos personales.'
            : 'Descriu els errors observats o els resultats agregats, sense dades personals.',
      unitReflectionInputHint:
        language === 'en'
          ? 'Describe what happened, what worked and any difficulties, without personal data.'
          : language === 'es'
            ? 'Describe qué ocurrió, qué funcionó y qué dificultades hubo, sin datos personales.'
            : 'Descriu què ha passat, què ha funcionat i les dificultats, sense dades personals.',
      testVersions:
        language === 'en'
          ? 'Create equivalent A/B versions'
          : language === 'es'
            ? 'Crear versiones A/B equivalentes'
            : 'Crear versions A/B equivalents',
      templateWordSearch:
        language === 'en'
          ? 'Word search'
          : language === 'es'
            ? 'Sopa de letras'
            : language === 'ca'
              ? 'Sopa de lletres'
              : 'Sopa de lletres',
      templateCrossword:
        language === 'en'
          ? 'Crossword'
          : language === 'es'
            ? 'Crucigrama'
            : language === 'ca'
              ? 'Mots encreuats'
              : 'Mots encreuats',
      templateTrueFalse:
        language === 'en'
          ? 'True or false'
          : language === 'es'
            ? 'Verdadero o falso'
            : language === 'ca'
              ? 'Cert o fals'
              : 'Vertader o fals',
      templateFillGaps:
        language === 'en'
          ? 'Fill in the gaps'
          : language === 'es'
            ? 'Completar huecos'
            : language === 'ca'
              ? 'Omplir buits'
              : 'Omplir buits',
      templateMatching:
        language === 'en'
          ? 'Matching pairs'
          : language === 'es'
            ? 'Emparejar'
            : language === 'ca'
              ? 'Aparellar'
              : 'Aparellar',
      templateOrdering:
        language === 'en'
          ? 'Order a sequence'
          : language === 'es'
            ? 'Ordenar una secuencia'
            : language === 'ca'
              ? 'Ordenar una seqüència'
              : 'Ordenar una seqüència',
      templateClassifying:
        language === 'en'
          ? 'Sort into groups'
          : language === 'es'
            ? 'Clasificar en grupos'
            : language === 'ca'
              ? 'Classificar en grups'
              : 'Classificar en grups',
      templateListeningComprehension:
        language === 'en'
          ? 'Listen and answer'
          : language === 'es'
            ? 'Escuchar y responder'
            : language === 'ca'
              ? 'Escoltar i respondre'
              : 'Escoltar i respondre',
      templateCalculationWorksheet:
        language === 'en'
          ? 'Calculation worksheet'
          : language === 'es'
            ? 'Ficha de cálculo'
            : language === 'ca'
              ? 'Fitxa de càlcul'
              : 'Fitxa de càlcul',
      templateExerciseBattery:
        language === 'en'
          ? 'Exercise set'
          : language === 'es'
            ? 'Batería de ejercicios'
            : language === 'ca'
              ? 'Bateria d’exercicis'
              : 'Bateria d’exercicis',
      itemCount:
        language === 'en'
          ? 'Number of items'
          : language === 'es'
            ? 'Número de elementos'
            : language === 'ca'
              ? 'Nombre d’elements'
              : 'Nombre d’elements',
      calcOperations:
        language === 'en'
          ? 'Operations'
          : language === 'es'
            ? 'Operaciones'
            : language === 'ca'
              ? 'Operacions'
              : 'Operacions',
      'placeholderSourceText-listening-comprehension':
        language === 'en'
          ? 'Paste the audio transcript or a detailed description of what can be heard...'
          : language === 'es'
            ? 'Pega la transcripción del audio o una descripción detallada de lo que se oye...'
            : language === 'ca'
              ? 'Enganxa la transcripció de l’àudio o una descripció detallada del que se sent...'
              : 'Pega la transcripció de l’àudio o una descripció detallada del que se sent...',
      templateDocumentary:
        language === 'en'
          ? 'Investigation-board documentary (video)'
          : language === 'es'
            ? 'Documental de investigación (vídeo)'
            : language === 'ca'
              ? 'Documental d’investigació (vídeo)'
              : 'Documental d’investigació (vídeo)',
      docCreator:
        language === 'en'
          ? 'Who makes it'
          : language === 'es'
            ? 'Quién lo hace'
            : language === 'ca'
              ? 'Qui el fa'
              : 'Qui el fa',
      docFormat:
        language === 'en'
          ? 'Screen format'
          : language === 'es'
            ? 'Formato de pantalla'
            : language === 'ca'
              ? 'Format de pantalla'
              : 'Format de pantalla',
      docMapStyle:
        language === 'en'
          ? 'Map style'
          : language === 'es'
            ? 'Estilo del mapa'
            : language === 'ca'
              ? 'Estil del mapa'
              : 'Estil del mapa',
      docMusic: language === 'en' ? 'Music' : language === 'es' ? 'Música' : language === 'ca' ? 'Música' : 'Música',
      'placeholderTopic-documentary':
        language === 'en'
          ? 'E.g. The Silk Road, the Valencia flood of 1957, the first trip to the Moon...'
          : language === 'es'
            ? 'Ej. La Ruta de la Seda, la riada de Valencia de 1957, el primer viaje a la Luna...'
            : language === 'ca'
              ? 'Ex. La Ruta de la Seda, la riuada de València del 1957, el primer viatge a la Lluna...'
              : 'Ex. La Ruta de la Seda, la riuada de València de 1957, el primer viatge a la Lluna...',
      'placeholderSourceText-documentary':
        language === 'en'
          ? 'Paste notes, a text or reliable sources to base it on (optional; otherwise the AI researches and cites its sources)...'
          : language === 'es'
            ? 'Pega apuntes, un texto o fuentes fiables en que basarlo (opcional; si no, la IA investiga y cita sus fuentes)...'
            : language === 'ca'
              ? 'Enganxa apunts, un text o fonts fiables en què basar-lo (opcional; si no, la IA investiga i cita les fonts)...'
              : 'Enganxa apunts, un text o fonts fiables en què basar-lo (opcional; si no, la IA investiga i cita les fonts)...',
      templateCaseStudy:
        language === 'en'
          ? 'Case study'
          : language === 'es'
            ? 'Caso práctico o supuesto profesional'
            : 'Cas pràctic o supòsit professional',
      templateLabGuide:
        language === 'en'
          ? 'Lab or workshop practical guide'
          : language === 'es'
            ? 'Guion de práctica de laboratorio o taller'
            : 'Guió de pràctica de laboratori o taller',
      templateClassPresentation:
        language === 'en'
          ? 'Classroom presentation'
          : language === 'es'
            ? 'Presentación para clase'
            : 'Presentació per a classe',
      templateEscapeRoom:
        language === 'en'
          ? 'Educational escape room'
          : language === 'es'
            ? 'Escape room o breakout educativo'
            : 'Escape room o breakout educatiu',
      templateReadingComprehension:
        language === 'en'
          ? 'Graded reading comprehension'
          : language === 'es'
            ? 'Lectura comprensiva graduada'
            : 'Lectura comprensiva graduada',
      templateEthicalDilemma:
        language === 'en'
          ? 'Ethical dilemmas for discussion'
          : language === 'es'
            ? 'Dilemas éticos para debatir'
            : 'Dilemes ètics per a debatre',
      templateStudyPlan:
        language === 'en'
          ? 'Weekly study plan'
          : language === 'es'
            ? 'Plan de estudio semanal'
            : 'Pla d’estudi setmanal',
      templateHistoricalInterview:
        language === 'en'
          ? 'Interview a historical figure'
          : language === 'es'
            ? 'Entrevista a un personaje histórico'
            : 'Entrevista a un personatge històric',
      templateCodingActivity:
        language === 'en'
          ? 'Robotics and coding activity sheet'
          : language === 'es'
            ? 'Ficha de actividad de robótica y programación'
            : 'Fitxa d’activitat de robòtica i programació',
      codingTool:
        language === 'en' ? 'Tool or material' : language === 'es' ? 'Herramienta o material' : 'Eina o material',
      studentRole: language === 'en' ? 'Student role' : language === 'es' ? 'Rol del alumnado' : 'Rol de l’alumnat',
      activityIdea:
        language === 'en' ? 'Starting format' : language === 'es' ? 'Formato de partida' : 'Format de partida',
      templateCodeCoach:
        language === 'en'
          ? 'Code review tutor'
          : language === 'es'
            ? 'Tutor para revisar código'
            : 'Tutor per revisar codi',
      templateProfileAdaptation:
        language === 'en'
          ? 'Adaptation for a specific learner profile'
          : language === 'es'
            ? 'Adaptación para un perfil concreto'
            : 'Adaptació per a un perfil concret',
      templateSchoolDocument:
        language === 'en'
          ? 'School documents (minutes, reports and plans)'
          : language === 'es'
            ? 'Documentos del centro (actas, informes y memorias)'
            : 'Documents del centre (actes, informes i memòries)',
      profile:
        language === 'en' ? 'Learner profile' : language === 'es' ? 'Perfil del alumnado' : 'Perfil de l’alumnat',
      strengths:
        language === 'en'
          ? 'Strengths, interests and supports that already work'
          : language === 'es'
            ? 'Fortalezas, intereses y apoyos que ya funcionan'
            : 'Fortaleses, interessos i suports que ja funcionen',
      documentType: language === 'en' ? 'Document type' : language === 'es' ? 'Tipo de documento' : 'Tipus de document',
      facts:
        language === 'en'
          ? 'Facts, notes and agreed points'
          : language === 'es'
            ? 'Datos, notas y acuerdos de partida'
            : 'Dades, notes i acords de partida',
      placeholderStrengths:
        language === 'en'
          ? 'E.g. interested in experiments, works better with visual examples, responds well to short instructions (optional)'
          : language === 'es'
            ? 'Ex. le interesan los experimentos, trabaja mejor con ejemplos visuales, responde bien a instrucciones cortas (opcional)'
            : 'Ex. li interessen els experiments, treballa millor amb exemples visuals, respon bé a instruccions curtes (opcional)',
      placeholderFacts:
        language === 'en'
          ? 'Dates, attendees, figures, agreements or notes you already have. Mark gaps with [ ]...'
          : language === 'es'
            ? 'Fechas, asistentes, cifras, acuerdos o notas de las que ya dispones. Marca los huecos con [ ]...'
            : 'Dates, assistents, xifres, acords o notes de què ja disposes. Marca els buits amb [ ]...',
      'placeholderTask-profile-adaptation':
        language === 'en'
          ? 'Describe the task or activity you want to adapt (statement, steps and how it is assessed)...'
          : language === 'es'
            ? 'Describe la tarea o actividad que quieres adaptar (enunciado, pasos y cómo se evalúa)...'
            : 'Descriu la tasca o activitat que vols adaptar (enunciat, passos i com s’avalua)...',
    })
  }
}
