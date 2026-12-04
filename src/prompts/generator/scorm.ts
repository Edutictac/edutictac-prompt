import type { Language } from '../../types'

export const scormRequirements: Record<Language, string[]> = {
  es: [
    'Crea un manifiesto SCORM 1.2 válido con imsmanifest.xml en la raíz del ZIP, una organización y un recurso SCO que apunte al archivo de inicio y declare todos los archivos necesarios. Incluye los esquemas requeridos por el manifiesto.',
    'Usa la API SCORM 1.2 del LMS: busca API en las ventanas padre y opener con un límite de intentos; comprueba el resultado de LMSInitialize, LMSSetValue, LMSCommit y LMSFinish y sus errores. Inicializa una sola vez y finaliza la sesión correctamente.',
    'Al evaluar, registra cmi.core.score.raw entre 0 y 100, cmi.core.score.min y cmi.core.score.max, y actualiza cmi.core.lesson_status a passed o failed según un criterio de superación explícito. Guarda los cambios con LMSCommit y evita sobrescribir un resultado previo al iniciar.',
    'Guarda y recupera el progreso necesario con cmi.suspend_data dentro del límite de SCORM 1.2. Explica qué se conserva al volver a entrar y cómo se gestionan los nuevos intentos.',
    'Si no hay API del LMS, permite probar la actividad localmente sin errores y muestra que no se guardarán los resultados en el calificador.',
    'Incluye todos los recursos en el paquete sin dependencias de red. Haz la actividad adaptable a móvil y manejable con teclado, con etiquetas y retroalimentación accesibles.',
    'Entrega cada archivo completo con su nombre y ruta, instrucciones para comprimir el contenido sin carpeta contenedora y una lista de comprobación en Moodle/Aules: importación, ejecución como estudiante, nota, estado y reanudación. No afirmes que se ha probado si no se ha hecho.',
  ],
  'ca-valencia': [
    'Crea un manifest SCORM 1.2 vàlid amb imsmanifest.xml a l’arrel del ZIP, una organització i un recurs SCO que apunte al fitxer inicial i declare tots els fitxers necessaris. Inclou els esquemes requerits pel manifest.',
    'Usa l’API SCORM 1.2 de l’LMS: busca API en les finestres pare i opener amb un límit d’intents; comprova el resultat de LMSInitialize, LMSSetValue, LMSCommit i LMSFinish i els seus errors. Inicialitza una sola vegada i finalitza la sessió correctament.',
    'En avaluar, registra cmi.core.score.raw entre 0 i 100, cmi.core.score.min i cmi.core.score.max, i actualitza cmi.core.lesson_status a passed o failed segons un criteri de superació explícit. Guarda els canvis amb LMSCommit i evita sobreescriure un resultat previ en iniciar.',
    'Guarda i recupera el progrés necessari amb cmi.suspend_data dins del límit de SCORM 1.2. Explica què es conserva en tornar a entrar i com es gestionen els nous intents.',
    'Si no hi ha API de l’LMS, permet provar l’activitat localment sense errors i mostra que els resultats no es guardaran en el qualificador.',
    'Inclou tots els recursos en el paquet sense dependències de xarxa. Fes l’activitat adaptable al mòbil i manejable amb teclat, amb etiquetes i retroacció accessibles.',
    'Entrega cada fitxer complet amb el nom i la ruta, instruccions per a comprimir el contingut sense carpeta contenidora i una llista de comprovació en Moodle/Aules: importació, execució com a estudiant, nota, estat i represa. No afirmes que s’ha provat si no s’ha fet.',
  ],
  ca: [
    'Crea un manifest SCORM 1.2 vàlid amb imsmanifest.xml a l’arrel del ZIP, una organització i un recurs SCO que apunti al fitxer inicial i declari tots els fitxers necessaris. Inclou els esquemes requerits pel manifest.',
    'Fes servir l’API SCORM 1.2 de l’LMS: busca API a les finestres pare i opener amb un límit d’intents; comprova el resultat de LMSInitialize, LMSSetValue, LMSCommit i LMSFinish i els seus errors. Inicialitza una sola vegada i finalitza la sessió correctament.',
    'En avaluar, registra cmi.core.score.raw entre 0 i 100, cmi.core.score.min i cmi.core.score.max, i actualitza cmi.core.lesson_status a passed o failed segons un criteri de superació explícit. Desa els canvis amb LMSCommit i evita sobreescriure un resultat previ en iniciar.',
    'Desa i recupera el progrés necessari amb cmi.suspend_data dins del límit de SCORM 1.2. Explica què es conserva en tornar a entrar i com es gestionen els nous intents.',
    'Si no hi ha API de l’LMS, permet provar l’activitat localment sense errors i mostra que els resultats no es desaran al qualificador.',
    'Inclou tots els recursos al paquet sense dependències de xarxa. Fes l’activitat adaptable al mòbil i manejable amb teclat, amb etiquetes i retroacció accessibles.',
    'Lliura cada fitxer complet amb el nom i la ruta, instruccions per comprimir el contingut sense carpeta contenidora i una llista de comprovació a Moodle/Aules: importació, execució com a estudiant, nota, estat i represa. No afirmis que s’ha provat si no s’ha fet.',
  ],
  en: [
    'Create a valid SCORM 1.2 manifest with imsmanifest.xml at the ZIP root, an organization and a SCO resource pointing to the launch file and declaring every required file. Include the schemas required by the manifest.',
    'Use the LMS SCORM 1.2 API: search parent and opener windows for API with a bounded search; check the results and errors of LMSInitialize, LMSSetValue, LMSCommit and LMSFinish. Initialize only once and terminate the session properly.',
    'On assessment, set cmi.core.score.raw between 0 and 100, cmi.core.score.min and cmi.core.score.max, and set cmi.core.lesson_status to passed or failed using an explicit passing criterion. Save changes with LMSCommit and avoid overwriting a previous result on startup.',
    'Save and restore necessary progress using cmi.suspend_data within the SCORM 1.2 limit. Explain what is restored on return and how new attempts are handled.',
    'If the LMS API is unavailable, allow local testing without errors and indicate that results will not be saved to the gradebook.',
    'Include all resources in the package without network dependencies. Make the activity mobile-friendly and keyboard-operable, with accessible labels and feedback.',
    'Provide every complete file with its name and path, instructions to zip the contents without a containing folder, and a Moodle/Aules checklist covering import, student launch, grade, status and resumption. Do not claim testing was performed unless it was.',
  ],
}
