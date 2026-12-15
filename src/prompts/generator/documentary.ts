import type { Language } from '../../types'

// Brief de producción de la plantilla «Documental de investigación». Idea
// original compartida en el chat de Telegram ChatGPT-IA-edu
// (https://t.me/ChatGPTedu/1): un método para documentales sobre un tablero de investigación
// (mapa real, fotos clavadas con efecto Ken Burns, notas tecleadas, sellos,
// hilos rojos y cámara continua), reescrita para que la ejecute cualquier IA
// sin motor local: o bien una página HTML animada, o bien un guion con plan
// de producción para montarlo en un editor de vídeo.

type DocumentaryTexts = {
  research: string
  script: string
  images: string
  html: string
  plan: string
  video: string
  recordAlternative: [string, string]
  project: string
  review: string
}

const texts: Record<Language, DocumentaryTexts> = {
  es: {
    research: `### Fase 1. Investiga y propón
- Si hay texto de partida, úsalo como base y amplíalo solo con fuentes que se puedan citar. Si no lo hay, investiga en fuentes fiables: archivos, museos, enciclopedias, organismos oficiales y medios de referencia. Si no puedes buscar en internet, dilo y trabaja solo con lo que sepas con seguridad, marcando qué debe verificar la persona docente.
- Entrega una ficha breve con: tres títulos con gancho de 8 palabras como máximo para elegir; la idea central en una frase; una cronología de hechos clave con fecha; las personas y los lugares, cada lugar con sus coordenadas reales (latitud y longitud con dos decimales) y su fuente; qué datos están confirmados y cuáles son dudosos; qué dejarás fuera; y la lista de fuentes.
- Lo que no esté confirmado se dice como «se cree» o «según...», o no se dice. Nunca inventes coordenadas, cifras, citas ni nombres.
- Gancho sí, sensacionalismo no. En guerras, crímenes, catástrofes o tragedias, respeta a las víctimas: sin morbo ni detalles gráficos, adecuado a la edad del público.
- Detente y espera a que se elija un título y se valide la ficha.`,
    script: `### Fase 2. Escribe el guion
- Narración escrita para el oído: empieza con la frase más fuerte de la historia, frases cortas, una idea por frase, voz activa y números y fechas escritos en letras para que la locución suene natural. Nunca empieces con «En este vídeo vamos a ver...».
- Ritmo: unas 140 palabras por minuto en horizontal y 155 en vertical. Ajusta el texto a la duración indicada; si se deja a tu criterio, propón 1 minuto en horizontal o 45 segundos en vertical.
- Escenas: en horizontal, una cada 8 a 15 segundos (1 minuto = 5 o 6 escenas); en vertical, una cada 5 a 9 segundos (1 minuto = 7 a 9 escenas). Alterna escenas de imágenes y de mapa. Usa una o dos escenas de mapa con 2 o 3 lugares y de 12 a 16 segundos, para que la cámara vuele sin prisa. Si el tema no tiene lugares (ciencia, tecnología, espacio), prescinde de las escenas de mapa.
- Entrega una tabla con una fila por escena: número; narración exacta; etiqueta (3 palabras como máximo); lugar y fecha; ubicación (latitud y longitud) o lugares de la ruta; imágenes o clips (2 o 3 en horizontal, 1 o 2 en vertical) con su pie; nota tecleada (3 líneas cortas como máximo); sello (2 palabras, opcional); frase destacada (6 palabras como máximo); tesis tachada y respuesta (solo una o dos veces en todo el documental); color de acento (rojo, azul, naranja, verde o violeta, cambiando entre escenas); y duración estimada.
- Añade el título (8 palabras como máximo), el subtítulo (lugar y año) y la frase de cierre (8 palabras como máximo).
- Al final, la narración completa en un solo bloque limpio, idéntica a la suma de las narraciones de las escenas y en el mismo orden, lista para grabarla o generarla.
- Detente y espera a que se apruebe el guion.`,
    images: `### Imágenes, derechos y uso ético
- Para personas reales usa solo fotografías de dominio público o con licencia libre (por ejemplo, de Wikimedia Commons, archivos o museos) e indica autor, fuente y licencia. No generes nunca rostros de personas reales: represéntalas con objetos, lugares, documentos o siluetas.
- Una imagen generada nunca se presenta como documento real: su pie empieza por «Recreación».
- Para cada imagen que haya que generar, da un nombre de archivo y un prompt listo para usar: «fotografía documental realista, luz de cine, grano sutil, sin texto», de 1000 píxeles o más y con la proporción del formato elegido.
- Si se adjuntan fotos o clips de vídeo cortos, úsalos tal cual en las escenas que correspondan.
- No incluyas datos personales del alumnado ni imágenes de menores.`,
    html: `### Fase 3. Construye el documental en HTML
Hazlo solo cuando el guion esté aprobado.
- Una sola página HTML autocontenida, con todo el CSS y el JS dentro, publicada como artefacto. Lienzo de 1920×1080 en horizontal o 1080×1920 en vertical, escalado a la ventana. Si se piden los dos formatos, un selector cambia entre ellos sin tocar el guion. En vertical, deja libres las zonas seguras de las redes: nada importante en el 12 % superior, el 20 % inferior ni el 12 % derecho.
- Un único tablero de investigación gigante para todo el vídeo: corcho o papel envejecido con un mapa real con relieve sombreado, según el estilo indicado. Para el mapa, si el entorno puede cargar recursos externos, usa contornos de Natural Earth (dominio público), por ejemplo el paquete world-atlas desde jsDelivr, con una proyección real y las coordenadas del guion. Si no puede, dibuja un contorno simplificado de la zona y avisa. Sin lugares, deja un fondo neutro de tablero.
- Cada escena clava sus tarjetas en su punto del mapa: fotos tipo polaroid con chincheta, sombra suave y pie mecanografiado, con efecto Ken Burns lento. La cámara viaja de un grupo a otro con zoom y desplazamiento suaves, sin cortes ni diapositivas. Cuando no viaja, deriva despacio. La imagen nunca está quieta más de 1 segundo.
- Rótulos de cada escena: tarjeta grande de lugar y fecha al entrar; etiqueta arriba; nota que se teclea letra a letra y subraya su primera línea; sello rojo que cae con un golpe; frase destacada abajo; y tesis que se tacha a mano antes de escribir la respuesta. En las escenas de mapa, la cámara vuela, rodea cada lugar en rojo y traza la ruta con una línea discontinua.
- Cierre: la cámara se aleja hasta ver todo el tablero, une las pistas con hilos rojos, oscurece el fondo, muestra el título de cierre con una breve interferencia y funde a negro.
- Imágenes: un objeto IMAGENES al principio del script relaciona cada nombre de archivo con su URL, para sustituirlas con facilidad. Mientras no haya imagen, la tarjeta muestra una ilustración esquemática en sepia (objeto, documento o silueta) con el pie «Recreación». Los clips de vídeo se reproducen sin sonido y en bucle dentro de su tarjeta.
- Un MANIFEST en JSON con las escenas (id, inicio y fin) y las frases (t0 y t1) controla la cámara, las animaciones, la voz y los subtítulos. Las animaciones dependen del tiempo y usan semillas fijas, de modo que se puede saltar a cualquier momento.
- Voz: si es la del navegador, usa la Web Speech API con la voz más natural del idioma, frase a frase, sincroniza el MANIFEST con sus eventos y avisa de que suena robótica. Si es grabada o generada aparte, prepara el lugar para incrustar el audio en base64 y ajusta los tiempos. Sin voz, los subtítulos llevan toda la narración a ritmo fijo.
- Música: si se pide, una cama ambiental grave generada con Web Audio, sin archivos externos, que baja de volumen automáticamente (ducking) mientras suena la voz, más efectos breves para el sello y la máquina de escribir. La voz nunca se modifica.
- Subtítulos siempre disponibles, abajo y dentro de la zona segura, frase a frase.
- Pantalla inicial con título, subtítulo y botón «Ver el documental». Controles: reproducir y pausa, línea de tiempo dividida por escenas, subtítulos (C), música (M) y pantalla completa (F). Etiquetas accesibles. Con prefers-reduced-motion, sin temblores ni barridos rápidos y con transiciones por fundido.
- Botón opcional «Grabar vídeo» con canvas.captureStream y MediaRecorder (WebM). Avisa de que la voz del navegador no queda grabada: para un MP4 con voz, conviene grabar la pantalla o usar la salida «Guion y plan de producción».
- Créditos finales con las fuentes y la licencia de cada imagen y del mapa.`,
    plan: `### Fase 3. Prepara el plan de producción
Hazlo solo cuando el guion esté aprobado. Entrega, en este orden:
1. La narración completa en un solo bloque, lista para grabarla o generarla con una voz sintética.
2. Los subtítulos en formato .srt con tiempos estimados según el ritmo de lectura.
3. Un archivo guion.json con esta estructura: titulo, subtitulo, cierre, color del mapa y una lista de escenas con narracion, color, etiqueta, lugar, fecha, sello, frase, ubicacion (lat y lon), fotos (archivo, pie y circulo opcional), nota (titulo y lineas), lugares (nombre, dato, lat y lon) y tesis (tachado y respuesta). Usa solo los campos que tenga cada escena.
4. La lista de imágenes: nombre de archivo, escena, descripción, pie y, según el caso, el prompt listo para generarla o una búsqueda sugerida en Wikimedia Commons con la licencia que hay que comprobar.
5. Un plan de montaje paso a paso para un editor de vídeo gratuito (CapCut, Canva, Clipchamp, OpenShot o Kdenlive): proyecto de 1920×1080 o 1080×1920; fondo de tablero con un mapa real de licencia libre (por ejemplo, Natural Earth u OpenStreetMap con su atribución); efecto Ken Burns en cada foto; zoom y desplazamiento entre puntos del mapa; rótulos, notas y sellos; ruta en rojo en las escenas de mapa; música libre de derechos entre 18 y 24 dB por debajo de la voz mientras se habla; subtítulos; cierre con hilos rojos y fundido a negro; y exportación. En vertical, respeta las zonas seguras: nada importante en el 12 % superior, el 20 % inferior ni el 12 % derecho.
6. Los créditos con las fuentes y la licencia de cada imagen, del mapa y de la música.`,
    video: `### Fase 4. Genera el vídeo
En cuanto entregues el plan, sin esperar otra petición, construye tú el documental a partir del guion aprobado, para que haya un vídeo que se pueda ver y grabar desde el primer momento; el plan sirve después para hacer un montaje más cuidado. Si tu entorno puede generar vídeo directamente (por ejemplo, Veo en Gemini o Sora en ChatGPT), puedes crear además clips breves de recurso para las escenas a partir de los prompts de imagen, siempre con el pie «Recreación» y sin rostros de personas reales. El documental completo se construye igualmente así:`,
    recordAlternative: ['o usar la salida «Guion y plan de producción»', 'o montarlo siguiendo el plan de producción'],
    project: `### Proyecto del alumnado
Como lo crea el alumnado, añade al final una guía breve del proyecto: roles rotativos (investigación, guion, imagen, voz y montaje), pasos con tiempos realistas, una lista de comprobación de fuentes y una rúbrica de cuatro criterios con tres niveles: rigor y fuentes; guion y narración; uso ético de las imágenes y de la IA; y montaje y comunicación. Haz que el alumnado investigue y escriba; la IA solo le ayuda a revisar.`,
    review: `### Fase 4. Revisa antes de entregar
Comprueba y cuenta el resultado de cada punto: cada dato tiene fuente; las coordenadas son reales; la narración coincide con la suma de las escenas; la duración cuadra con el número de palabras; los textos respetan sus límites y no invaden las zonas seguras; ninguna imagen generada se presenta como real ni muestra el rostro de una persona real; el tono es respetuoso con las personas afectadas; y los créditos están completos. Termina con la lista de lo que la persona docente debe verificar.`,
  },
  'ca-valencia': {
    research: `### Fase 1. Investiga i proposa
- Si hi ha text de partida, usa’l com a base i amplia’l només amb fonts que es puguen citar. Si no n’hi ha, investiga en fonts fiables: arxius, museus, enciclopèdies, organismes oficials i mitjans de referència. Si no pots buscar en internet, digues-ho i treballa només amb el que sàpies amb seguretat, marcant què ha de verificar el professorat.
- Entrega una fitxa breu amb: tres títols amb ganxo de 8 paraules com a màxim per a triar; la idea central en una frase; una cronologia de fets clau amb data; les persones i els llocs, cada lloc amb les seues coordenades reals (latitud i longitud amb dos decimals) i la seua font; quines dades estan confirmades i quines són dubtoses; què deixaràs fora; i la llista de fonts.
- El que no estiga confirmat es diu amb «es creu» o «segons...», o no es diu. No inventes mai coordenades, xifres, cites ni noms.
- Ganxo sí, sensacionalisme no. En guerres, crims, catàstrofes o tragèdies, respecta les víctimes: sense morbositat ni detalls gràfics, adequat a l’edat del públic.
- Para’t i espera que es trie un títol i es valide la fitxa.`,
    script: `### Fase 2. Escriu el guió
- Narració escrita per a l’oïda: comença amb la frase més forta de la història, frases curtes, una idea per frase, veu activa i números i dates escrits en lletres perquè la locució sone natural. No comences mai amb «En este vídeo anem a vore...».
- Ritme: unes 140 paraules per minut en horitzontal i 155 en vertical. Ajusta el text a la durada indicada; si es deixa al teu criteri, proposa 1 minut en horitzontal o 45 segons en vertical.
- Escenes: en horitzontal, una cada 8 a 15 segons (1 minut = 5 o 6 escenes); en vertical, una cada 5 a 9 segons (1 minut = 7 a 9 escenes). Alterna escenes d’imatges i de mapa. Usa una o dos escenes de mapa amb 2 o 3 llocs i de 12 a 16 segons, perquè la càmera vole sense pressa. Si el tema no té llocs (ciència, tecnologia, espai), prescindix de les escenes de mapa.
- Entrega una taula amb una fila per escena: número; narració exacta; etiqueta (3 paraules com a màxim); lloc i data; ubicació (latitud i longitud) o llocs de la ruta; imatges o clips (2 o 3 en horitzontal, 1 o 2 en vertical) amb el seu peu; nota teclejada (3 línies curtes com a màxim); segell (2 paraules, opcional); frase destacada (6 paraules com a màxim); tesi ratllada i resposta (només una o dues vegades en tot el documental); color d’accent (roig, blau, taronja, verd o violeta, canviant entre escenes); i durada estimada.
- Afig el títol (8 paraules com a màxim), el subtítol (lloc i any) i la frase de tancament (8 paraules com a màxim).
- Al final, la narració completa en un sol bloc net, idèntica a la suma de les narracions de les escenes i en el mateix ordre, preparada per a gravar-la o generar-la.
- Para’t i espera que s’aprove el guió.`,
    images: `### Imatges, drets i ús ètic
- Per a persones reals usa només fotografies de domini públic o amb llicència lliure (per exemple, de Wikimedia Commons, arxius o museus) i indica autor, font i llicència. No generes mai cares de persones reals: representa-les amb objectes, llocs, documents o siluetes.
- Una imatge generada no es presenta mai com a document real: el seu peu comença per «Recreació».
- Per a cada imatge que calga generar, dona un nom d’arxiu i un prompt preparat per a usar: «fotografia documental realista, llum de cine, gra subtil, sense text», de 1000 píxels o més i amb la proporció del format triat.
- Si s’adjunten fotos o clips de vídeo curts, usa’ls tal com són en les escenes que corresponguen.
- No inclogues dades personals de l’alumnat ni imatges de menors.`,
    html: `### Fase 3. Construïx el documental en HTML
Fes-ho només quan el guió estiga aprovat.
- Una sola pàgina HTML autocontinguda, amb tot el CSS i el JS dins, publicada com a artefacte. Llenç de 1920×1080 en horitzontal o 1080×1920 en vertical, escalat a la finestra. Si es demanen els dos formats, un selector canvia entre ells sense tocar el guió. En vertical, deixa lliures les zones segures de les xarxes: res important en el 12 % superior, el 20 % inferior ni el 12 % dret.
- Un únic tauler d’investigació gegant per a tot el vídeo: suro o paper envellit amb un mapa real amb relleu ombrejat, segons l’estil indicat. Per al mapa, si l’entorn pot carregar recursos externs, usa contorns de Natural Earth (domini públic), per exemple el paquet world-atlas des de jsDelivr, amb una projecció real i les coordenades del guió. Si no pot, dibuixa un contorn simplificat de la zona i avisa. Sense llocs, deixa un fons neutre de tauler.
- Cada escena clava les seues targetes en el seu punt del mapa: fotos tipus polaroid amb xinxeta, ombra suau i peu escrit a màquina, amb efecte Ken Burns lent. La càmera viatja d’un grup a un altre amb zoom i desplaçament suaus, sense talls ni diapositives. Quan no viatja, deriva a poc a poc. La imatge no està mai quieta més d’1 segon.
- Rètols de cada escena: targeta gran de lloc i data en entrar; etiqueta dalt; nota que es tecleja lletra a lletra i que subratlla la primera línia; segell roig que cau amb un colp; frase destacada baix; i tesi que es ratlla a mà abans d’escriure la resposta. En les escenes de mapa, la càmera vola, encercla cada lloc en roig i traça la ruta amb una línia discontínua.
- Tancament: la càmera s’allunya fins a vore tot el tauler, unix les pistes amb fils rojos, enfosquix el fons, mostra el títol de tancament amb una breu interferència i fon a negre.
- Imatges: un objecte IMAGENES al principi del script relaciona cada nom d’arxiu amb la seua URL, per a substituir-les amb facilitat. Mentre no hi haja imatge, la targeta mostra una il·lustració esquemàtica en sèpia (objecte, document o silueta) amb el peu «Recreació». Els clips de vídeo es reproduïxen sense so i en bucle dins de la seua targeta.
- Un MANIFEST en JSON amb les escenes (id, inici i fi) i les frases (t0 i t1) controla la càmera, les animacions, la veu i els subtítols. Les animacions depenen del temps i usen llavors fixes, de manera que es pot saltar a qualsevol moment.
- Veu: si és la del navegador, usa la Web Speech API amb la veu més natural de la llengua, frase a frase, sincronitza el MANIFEST amb els seus esdeveniments i avisa que sona robòtica. Si és gravada o generada a banda, prepara el lloc per a incrustar l’àudio en base64 i ajusta els temps. Sense veu, els subtítols porten tota la narració a ritme fix.
- Música: si es demana, un llit ambiental greu generat amb Web Audio, sense arxius externs, que baixa de volum automàticament (ducking) mentre sona la veu, més efectes breus per al segell i la màquina d’escriure. La veu no es modifica mai.
- Subtítols sempre disponibles, baix i dins de la zona segura, frase a frase.
- Pantalla inicial amb títol, subtítol i botó «Vore el documental». Controls: reproduir i pausa, línia de temps dividida per escenes, subtítols (C), música (M) i pantalla completa (F). Etiquetes accessibles. Amb prefers-reduced-motion, sense tremolors ni escombratges ràpids i amb transicions per fosa.
- Botó opcional «Gravar vídeo» amb canvas.captureStream i MediaRecorder (WebM). Avisa que la veu del navegador no queda gravada: per a un MP4 amb veu, convé gravar la pantalla o usar l’eixida «Guió i pla de producció».
- Crèdits finals amb les fonts i la llicència de cada imatge i del mapa.`,
    plan: `### Fase 3. Prepara el pla de producció
Fes-ho només quan el guió estiga aprovat. Entrega, en este orde:
1. La narració completa en un sol bloc, preparada per a gravar-la o generar-la amb una veu sintètica.
2. Els subtítols en format .srt amb temps estimats segons el ritme de lectura.
3. Un arxiu guion.json amb esta estructura: titulo, subtitulo, cierre, color del mapa i una llista d’escenes amb narracion, color, etiqueta, lugar, fecha, sello, frase, ubicacion (lat i lon), fotos (archivo, pie i circulo opcional), nota (titulo i lineas), lugares (nombre, dato, lat i lon) i tesis (tachado i respuesta). Usa només els camps que tinga cada escena.
4. La llista d’imatges: nom d’arxiu, escena, descripció, peu i, segons el cas, el prompt preparat per a generar-la o una cerca suggerida en Wikimedia Commons amb la llicència que cal comprovar.
5. Un pla de muntatge pas a pas per a un editor de vídeo gratuït (CapCut, Canva, Clipchamp, OpenShot o Kdenlive): projecte de 1920×1080 o 1080×1920; fons de tauler amb un mapa real de llicència lliure (per exemple, Natural Earth o OpenStreetMap amb la seua atribució); efecte Ken Burns en cada foto; zoom i desplaçament entre punts del mapa; rètols, notes i segells; ruta en roig en les escenes de mapa; música lliure de drets entre 18 i 24 dB per davall de la veu mentre es parla; subtítols; tancament amb fils rojos i fosa a negre; i exportació. En vertical, respecta les zones segures: res important en el 12 % superior, el 20 % inferior ni el 12 % dret.
6. Els crèdits amb les fonts i la llicència de cada imatge, del mapa i de la música.`,
    video: `### Fase 4. Genera el vídeo
Tan prompte com entregues el pla, sense esperar una altra petició, construïx tu el documental a partir del guió aprovat, perquè hi haja un vídeo que es puga vore i gravar des del primer moment; el pla servix després per a fer un muntatge més acurat. Si el teu entorn pot generar vídeo directament (per exemple, Veo en Gemini o Sora en ChatGPT), pots crear també clips breus de recurs per a les escenes a partir dels prompts d’imatge, sempre amb el peu «Recreació» i sense cares de persones reals. El documental complet es construïx igualment així:`,
    recordAlternative: ['o usar l’eixida «Guió i pla de producció»', 'o muntar-lo seguint el pla de producció'],
    project: `### Projecte de l’alumnat
Com que el crea l’alumnat, afig al final una guia breu del projecte: rols rotatius (investigació, guió, imatge, veu i muntatge), passos amb temps realistes, una llista de comprovació de fonts i una rúbrica de quatre criteris amb tres nivells: rigor i fonts; guió i narració; ús ètic de les imatges i de la IA; i muntatge i comunicació. Fes que l’alumnat investigue i escriga; la IA només l’ajuda a revisar.`,
    review: `### Fase 4. Revisa abans d’entregar
Comprova i conta el resultat de cada punt: cada dada té font; les coordenades són reals; la narració coincidix amb la suma de les escenes; la durada quadra amb el nombre de paraules; els textos respecten els seus límits i no envaïxen les zones segures; cap imatge generada es presenta com a real ni mostra la cara d’una persona real; el to és respectuós amb les persones afectades; i els crèdits estan complets. Acaba amb la llista del que ha de verificar el professorat.`,
  },
  ca: {
    research: `### Fase 1. Investiga i proposa
- Si hi ha text de partida, fes-lo servir com a base i amplia’l només amb fonts que es puguin citar. Si no n’hi ha, investiga en fonts fiables: arxius, museus, enciclopèdies, organismes oficials i mitjans de referència. Si no pots cercar a internet, digues-ho i treballa només amb el que sàpigues amb seguretat, marcant què ha de verificar el professorat.
- Lliura una fitxa breu amb: tres títols amb ganxo de 8 paraules com a màxim per triar; la idea central en una frase; una cronologia de fets clau amb data; les persones i els llocs, cada lloc amb les seves coordenades reals (latitud i longitud amb dos decimals) i la seva font; quines dades estan confirmades i quines són dubtoses; què deixaràs fora; i la llista de fonts.
- El que no estigui confirmat es diu amb «es creu» o «segons...», o no es diu. No inventis mai coordenades, xifres, cites ni noms.
- Ganxo sí, sensacionalisme no. En guerres, crims, catàstrofes o tragèdies, respecta les víctimes: sense morbositat ni detalls gràfics, adequat a l’edat del públic.
- Atura’t i espera que es triï un títol i es validi la fitxa.`,
    script: `### Fase 2. Escriu el guió
- Narració escrita per a l’oïda: comença amb la frase més forta de la història, frases curtes, una idea per frase, veu activa i números i dates escrits en lletres perquè la locució soni natural. No comencis mai amb «En aquest vídeo veurem...».
- Ritme: unes 140 paraules per minut en horitzontal i 155 en vertical. Ajusta el text a la durada indicada; si es deixa al teu criteri, proposa 1 minut en horitzontal o 45 segons en vertical.
- Escenes: en horitzontal, una cada 8 a 15 segons (1 minut = 5 o 6 escenes); en vertical, una cada 5 a 9 segons (1 minut = 7 a 9 escenes). Alterna escenes d’imatges i de mapa. Fes servir una o dues escenes de mapa amb 2 o 3 llocs i de 12 a 16 segons, perquè la càmera voli sense pressa. Si el tema no té llocs (ciència, tecnologia, espai), prescindeix de les escenes de mapa.
- Lliura una taula amb una fila per escena: número; narració exacta; etiqueta (3 paraules com a màxim); lloc i data; ubicació (latitud i longitud) o llocs de la ruta; imatges o clips (2 o 3 en horitzontal, 1 o 2 en vertical) amb el seu peu; nota picada a màquina (3 línies curtes com a màxim); segell (2 paraules, opcional); frase destacada (6 paraules com a màxim); tesi ratllada i resposta (només una o dues vegades en tot el documental); color d’accent (vermell, blau, taronja, verd o violeta, canviant entre escenes); i durada estimada.
- Afegeix el títol (8 paraules com a màxim), el subtítol (lloc i any) i la frase de tancament (8 paraules com a màxim).
- Al final, la narració completa en un sol bloc net, idèntica a la suma de les narracions de les escenes i en el mateix ordre, a punt per enregistrar-la o generar-la.
- Atura’t i espera que s’aprovi el guió.`,
    images: `### Imatges, drets i ús ètic
- Per a persones reals fes servir només fotografies de domini públic o amb llicència lliure (per exemple, de Wikimedia Commons, arxius o museus) i indica autor, font i llicència. No generis mai cares de persones reals: representa-les amb objectes, llocs, documents o siluetes.
- Una imatge generada no es presenta mai com a document real: el seu peu comença per «Recreació».
- Per a cada imatge que calgui generar, dona un nom de fitxer i un prompt a punt per fer servir: «fotografia documental realista, llum de cinema, gra subtil, sense text», de 1000 píxels o més i amb la proporció del format triat.
- Si s’adjunten fotos o clips de vídeo curts, fes-los servir tal com són en les escenes que corresponguin.
- No incloguis dades personals de l’alumnat ni imatges de menors.`,
    html: `### Fase 3. Construeix el documental en HTML
Fes-ho només quan el guió estigui aprovat.
- Una sola pàgina HTML autocontinguda, amb tot el CSS i el JS a dins, publicada com a artefacte. Llenç de 1920×1080 en horitzontal o 1080×1920 en vertical, escalat a la finestra. Si es demanen els dos formats, un selector canvia entre ells sense tocar el guió. En vertical, deixa lliures les zones segures de les xarxes: res important en el 12 % superior, el 20 % inferior ni el 12 % dret.
- Un únic tauler d’investigació gegant per a tot el vídeo: suro o paper envellit amb un mapa real amb relleu ombrejat, segons l’estil indicat. Per al mapa, si l’entorn pot carregar recursos externs, fes servir contorns de Natural Earth (domini públic), per exemple el paquet world-atlas des de jsDelivr, amb una projecció real i les coordenades del guió. Si no pot, dibuixa un contorn simplificat de la zona i avisa. Sense llocs, deixa un fons neutre de tauler.
- Cada escena clava les seves targetes al seu punt del mapa: fotos tipus polaroid amb xinxeta, ombra suau i peu escrit a màquina, amb efecte Ken Burns lent. La càmera viatja d’un grup a un altre amb zoom i desplaçament suaus, sense talls ni diapositives. Quan no viatja, deriva a poc a poc. La imatge no està mai quieta més d’1 segon.
- Rètols de cada escena: targeta gran de lloc i data en entrar; etiqueta a dalt; nota que es pica lletra a lletra i que subratlla la primera línia; segell vermell que cau amb un cop; frase destacada a baix; i tesi que es ratlla a mà abans d’escriure la resposta. En les escenes de mapa, la càmera vola, encercla cada lloc en vermell i traça la ruta amb una línia discontínua.
- Tancament: la càmera s’allunya fins a veure tot el tauler, uneix les pistes amb fils vermells, enfosqueix el fons, mostra el títol de tancament amb una breu interferència i fon a negre.
- Imatges: un objecte IMAGENES al principi del script relaciona cada nom de fitxer amb la seva URL, per substituir-les fàcilment. Mentre no hi hagi imatge, la targeta mostra una il·lustració esquemàtica en sèpia (objecte, document o silueta) amb el peu «Recreació». Els clips de vídeo es reprodueixen sense so i en bucle dins de la seva targeta.
- Un MANIFEST en JSON amb les escenes (id, inici i fi) i les frases (t0 i t1) controla la càmera, les animacions, la veu i els subtítols. Les animacions depenen del temps i fan servir llavors fixes, de manera que es pot saltar a qualsevol moment.
- Veu: si és la del navegador, fes servir la Web Speech API amb la veu més natural de la llengua, frase a frase, sincronitza el MANIFEST amb els seus esdeveniments i avisa que sona robòtica. Si és enregistrada o generada a part, prepara el lloc per incrustar l’àudio en base64 i ajusta els temps. Sense veu, els subtítols porten tota la narració a ritme fix.
- Música: si es demana, un llit ambiental greu generat amb Web Audio, sense fitxers externs, que baixa de volum automàticament (ducking) mentre sona la veu, més efectes breus per al segell i la màquina d’escriure. La veu no es modifica mai.
- Subtítols sempre disponibles, a baix i dins de la zona segura, frase a frase.
- Pantalla inicial amb títol, subtítol i botó «Veure el documental». Controls: reproduir i pausa, línia de temps dividida per escenes, subtítols (C), música (M) i pantalla completa (F). Etiquetes accessibles. Amb prefers-reduced-motion, sense tremolors ni escombrades ràpides i amb transicions per fosa.
- Botó opcional «Enregistrar vídeo» amb canvas.captureStream i MediaRecorder (WebM). Avisa que la veu del navegador no queda enregistrada: per a un MP4 amb veu, convé enregistrar la pantalla o fer servir la sortida «Guió i pla de producció».
- Crèdits finals amb les fonts i la llicència de cada imatge i del mapa.`,
    plan: `### Fase 3. Prepara el pla de producció
Fes-ho només quan el guió estigui aprovat. Lliura, en aquest ordre:
1. La narració completa en un sol bloc, a punt per enregistrar-la o generar-la amb una veu sintètica.
2. Els subtítols en format .srt amb temps estimats segons el ritme de lectura.
3. Un fitxer guion.json amb aquesta estructura: titulo, subtitulo, cierre, color del mapa i una llista d’escenes amb narracion, color, etiqueta, lugar, fecha, sello, frase, ubicacion (lat i lon), fotos (archivo, pie i circulo opcional), nota (titulo i lineas), lugares (nombre, dato, lat i lon) i tesis (tachado i respuesta). Fes servir només els camps que tingui cada escena.
4. La llista d’imatges: nom de fitxer, escena, descripció, peu i, segons el cas, el prompt a punt per generar-la o una cerca suggerida a Wikimedia Commons amb la llicència que cal comprovar.
5. Un pla de muntatge pas a pas per a un editor de vídeo gratuït (CapCut, Canva, Clipchamp, OpenShot o Kdenlive): projecte de 1920×1080 o 1080×1920; fons de tauler amb un mapa real de llicència lliure (per exemple, Natural Earth o OpenStreetMap amb la seva atribució); efecte Ken Burns a cada foto; zoom i desplaçament entre punts del mapa; rètols, notes i segells; ruta en vermell en les escenes de mapa; música lliure de drets entre 18 i 24 dB per sota de la veu mentre es parla; subtítols; tancament amb fils vermells i fosa a negre; i exportació. En vertical, respecta les zones segures: res important en el 12 % superior, el 20 % inferior ni el 12 % dret.
6. Els crèdits amb les fonts i la llicència de cada imatge, del mapa i de la música.`,
    video: `### Fase 4. Genera el vídeo
Tan aviat com lliuris el pla, sense esperar una altra petició, construeix tu el documental a partir del guió aprovat, perquè hi hagi un vídeo que es pugui veure i enregistrar des del primer moment; el pla serveix després per fer un muntatge més acurat. Si el teu entorn pot generar vídeo directament (per exemple, Veo a Gemini o Sora a ChatGPT), pots crear també clips breus de recurs per a les escenes a partir dels prompts d’imatge, sempre amb el peu «Recreació» i sense cares de persones reals. El documental complet es construeix igualment així:`,
    recordAlternative: ['o fer servir la sortida «Guió i pla de producció»', 'o muntar-lo seguint el pla de producció'],
    project: `### Projecte de l’alumnat
Com que el crea l’alumnat, afegeix al final una guia breu del projecte: rols rotatius (investigació, guió, imatge, veu i muntatge), passos amb temps realistes, una llista de comprovació de fonts i una rúbrica de quatre criteris amb tres nivells: rigor i fonts; guió i narració; ús ètic de les imatges i de la IA; i muntatge i comunicació. Fes que l’alumnat investigui i escrigui; la IA només l’ajuda a revisar.`,
    review: `### Fase 4. Revisa abans de lliurar
Comprova i explica el resultat de cada punt: cada dada té font; les coordenades són reals; la narració coincideix amb la suma de les escenes; la durada quadra amb el nombre de paraules; els textos respecten els seus límits i no envaeixen les zones segures; cap imatge generada es presenta com a real ni mostra la cara d’una persona real; el to és respectuós amb les persones afectades; i els crèdits són complets. Acaba amb la llista del que ha de verificar el professorat.`,
  },
  en: {
    research: `### Phase 1. Research and propose
- If there is a source text, use it as the basis and extend it only with sources that can be cited. If there is none, research reliable sources: archives, museums, encyclopaedias, official bodies and reputable media. If you cannot search the internet, say so and work only with what you know for certain, flagging what the teacher must verify.
- Deliver a short fact sheet with: three hook titles of at most 8 words to choose from; the central idea in one sentence; a timeline of key events with dates; the people and places, each place with its real coordinates (latitude and longitude to two decimals) and its source; which facts are confirmed and which are uncertain; what you will leave out; and the list of sources.
- Anything unconfirmed is said with "it is believed" or "according to...", or not said at all. Never invent coordinates, figures, quotes or names.
- Hooks yes, sensationalism no. With wars, crimes, disasters or tragedies, respect the victims: no morbid or graphic detail, and suitable for the audience's age.
- Stop and wait for a title to be chosen and the fact sheet to be approved.`,
    script: `### Phase 2. Write the script
- Narration written for the ear: start with the strongest line of the story, short sentences, one idea per sentence, active voice, and numbers and dates written out in words so the voice-over sounds natural. Never start with "In this video we are going to see...".
- Pace: about 140 words per minute in landscape and 155 in portrait. Fit the text to the duration given; if it is left to you, suggest 1 minute in landscape or 45 seconds in portrait.
- Scenes: in landscape, one every 8 to 15 seconds (1 minute = 5 or 6 scenes); in portrait, one every 5 to 9 seconds (1 minute = 7 to 9 scenes). Alternate image scenes and map scenes. Use one or two map scenes with 2 or 3 places lasting 12 to 16 seconds, so the camera can fly without rushing. If the topic has no places (science, technology, space), drop the map scenes.
- Deliver a table with one row per scene: number; exact narration; label (at most 3 words); place and date; location (latitude and longitude) or route places; images or clips (2 or 3 in landscape, 1 or 2 in portrait) with captions; typed note (at most 3 short lines); stamp (2 words, optional); highlighted line (at most 6 words); crossed-out claim and answer (only once or twice in the whole documentary); accent colour (red, blue, orange, green or violet, changing between scenes); and estimated duration.
- Add the title (at most 8 words), the subtitle (place and year) and the closing line (at most 8 words).
- At the end, the full narration in one clean block, identical to the sum of the scene narrations and in the same order, ready to be recorded or generated.
- Stop and wait for the script to be approved.`,
    images: `### Images, rights and ethical use
- For real people, use only public-domain or openly licensed photographs (for example from Wikimedia Commons, archives or museums) and give author, source and licence. Never generate the faces of real people: represent them with objects, places, documents or silhouettes.
- A generated image is never presented as a real document: its caption starts with "Reconstruction".
- For each image to be generated, give a file name and a ready-to-use prompt: "realistic documentary photograph, cinematic light, subtle grain, no text", 1000 pixels or larger and in the aspect ratio of the chosen format.
- If photos or short video clips are attached, use them as they are in the matching scenes.
- Do not include students' personal data or images of minors.`,
    html: `### Phase 3. Build the documentary in HTML
Only once the script is approved.
- A single self-contained HTML page, with all CSS and JS inside, published as an artifact. A 1920×1080 canvas in landscape or 1080×1920 in portrait, scaled to the window. If both formats are requested, a selector switches between them without changing the script. In portrait, keep the social-media safe areas clear: nothing important in the top 12 %, the bottom 20 % or the right 12 %.
- A single giant investigation board for the whole video: cork or aged paper with a real shaded-relief map in the chosen style. For the map, if the environment can load external resources, use Natural Earth outlines (public domain), for example the world-atlas package from jsDelivr, with a real projection and the script's coordinates. If it cannot, draw a simplified outline of the area and say so. Without places, use a neutral board background.
- Each scene pins its cards at its point on the map: polaroid-style photos with a pushpin, soft shadow and typewritten caption, with a slow Ken Burns effect. The camera travels from one group to the next with smooth zoom and pan, with no cuts or slides. When it is not travelling, it drifts slowly. The picture is never still for more than 1 second.
- Captions in each scene: a large place-and-date card on entry; label at the top; a note typed letter by letter that underlines its first line; a red stamp that drops with a thud; a highlighted line at the bottom; and a claim crossed out by hand before the answer is written. In map scenes, the camera flies, circles each place in red and draws the route with a dashed line.
- Ending: the camera pulls back to show the whole board, links the clues with red string, darkens the background, shows the closing title with a brief glitch and fades to black.
- Images: an IMAGENES object at the top of the script maps each file name to its URL so they are easy to replace. Until an image is available, the card shows a sepia schematic illustration (object, document or silhouette) captioned "Reconstruction". Video clips play muted and looped inside their card.
- A JSON MANIFEST with scenes (id, start and end) and sentences (t0 and t1) drives the camera, animations, voice and subtitles. Animations depend on time and use fixed seeds, so playback can jump to any moment.
- Voice: if it is the browser voice, use the Web Speech API with the most natural voice for the language, sentence by sentence, sync the MANIFEST with its events and warn that it sounds robotic. If it is recorded or generated separately, prepare a slot to embed the audio in base64 and adjust the timings. Without voice, the subtitles carry the full narration at a fixed pace.
- Music: if requested, a low ambient bed generated with Web Audio, with no external files, that automatically drops in volume (ducking) while the voice speaks, plus short effects for the stamp and the typewriter. The voice is never altered.
- Subtitles always available, at the bottom and inside the safe area, sentence by sentence.
- Start screen with title, subtitle and a "Watch the documentary" button. Controls: play and pause, a timeline divided by scenes, subtitles (C), music (M) and full screen (F). Accessible labels. With prefers-reduced-motion, no shaking or fast sweeps, and fade transitions.
- Optional "Record video" button using canvas.captureStream and MediaRecorder (WebM). Warn that the browser voice is not recorded: for an MP4 with voice, record the screen or use the "Script and production plan" output.
- Closing credits with the sources and licence of each image and of the map.`,
    plan: `### Phase 3. Prepare the production plan
Only once the script is approved. Deliver, in this order:
1. The full narration in one block, ready to record or to generate with a synthetic voice.
2. Subtitles in .srt format with timings estimated from the reading pace.
3. A guion.json file with this structure: titulo, subtitulo, cierre, map color and a list of scenes with narracion, color, etiqueta, lugar, fecha, sello, frase, ubicacion (lat and lon), fotos (archivo, pie and optional circulo), nota (titulo and lineas), lugares (nombre, dato, lat and lon) and tesis (tachado and respuesta). Use only the fields each scene needs.
4. The image list: file name, scene, description, caption and, as appropriate, the ready-to-use generation prompt or a suggested Wikimedia Commons search with the licence to check.
5. A step-by-step editing plan for a free video editor (CapCut, Canva, Clipchamp, OpenShot or Kdenlive): a 1920×1080 or 1080×1920 project; a board background with a real, openly licensed map (for example Natural Earth or OpenStreetMap with its attribution); a Ken Burns effect on each photo; zoom and pan between map points; captions, notes and stamps; a red route in map scenes; royalty-free music 18 to 24 dB below the voice while it speaks; subtitles; an ending with red string and a fade to black; and export. In portrait, respect the safe areas: nothing important in the top 12 %, the bottom 20 % or the right 12 %.
6. Credits with the sources and licence of each image, the map and the music.`,
    video: `### Phase 4. Generate the video
As soon as you deliver the plan, without waiting for another request, build the documentary yourself from the approved script, so there is a video that can be watched and recorded straight away; the plan is then for a more polished edit. If your environment can generate video directly (for example Veo in Gemini or Sora in ChatGPT), you may also create short B-roll clips for the scenes from the image prompts, always captioned "Reconstruction" and without the faces of real people. The full documentary is built in any case as follows:`,
    recordAlternative: ['or use the "Script and production plan" output', 'or edit it following the production plan'],
    project: `### Student project
As students are making it, add a short project guide at the end: rotating roles (research, script, images, voice and editing), steps with realistic timings, a source checklist and a rubric with four criteria and three levels: accuracy and sources; script and narration; ethical use of images and AI; and editing and communication. Have the students research and write; the AI only helps them review.`,
    review: `### Phase 4. Review before delivering
Check and report the result of each point: every fact has a source; the coordinates are real; the narration matches the sum of the scenes; the duration fits the word count; the texts stay within their limits and out of the safe areas; no generated image is presented as real or shows the face of a real person; the tone is respectful to the people affected; and the credits are complete. Finish with the list of what the teacher must verify.`,
  },
}

export const DOCUMENTARY_PLAN_FORMAT = 'Guion y plan de producción'
export const DOCUMENTARY_STUDENT_CREATOR = 'Lo crea el alumnado'

export function documentaryBrief(values: Record<string, string>, language: Language): string {
  const t = texts[language]
  const plan = values.outputFormat === DOCUMENTARY_PLAN_FORMAT
  // Con el plan de producción, la IA también construye el vídeo (fase 4) con
  // las mismas instrucciones que la salida HTML, y la revisión pasa a la fase 5.
  const htmlSteps = t.html.split('\n').slice(2).join('\n')
  const video = `${t.video}\n${htmlSteps.replace(...t.recordAlternative)}`
  return [
    t.research,
    t.script,
    t.images,
    plan ? t.plan : t.html,
    plan ? video : '',
    values.docCreator === DOCUMENTARY_STUDENT_CREATOR ? t.project : '',
    plan ? t.review.replace(/^### (Fase|Phase) 4/, '### $1 5') : t.review,
  ]
    .filter(Boolean)
    .join('\n\n')
}
