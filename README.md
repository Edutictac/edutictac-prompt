# EduTicTac Prompt

PWA local-first para ayudar al profesorado a construir, editar y reutilizar prompts educativos. Funciona sin cuenta, sin IA obligatoria y sin conexión permanente.

## Funcionalidades

React + TypeScript + Vite, PWA instalable, IndexedDB con Dexie, formularios guiados, plantillas separadas de los componentes, cuatro idiomas independientes, biblioteca con búsqueda, favoritos, etiquetas, duplicado, borrado, exportación JSON/Markdown e importación versionada. Con cuenta Authentik, la biblioteca se puede sincronizar entre dispositivos; sin cuenta sigue funcionando completamente offline.

La comparació d’IA permet obrir un mateix prompt en diverses ferramentes, amb selecció guardada al navegador i indicació quan cal apegar el text manualment. Revisa les respostes i comprova les dades.

## Desarrollo

```bash
npm install
npm run dev
npm test
npm run lint
npm run format
npm run build
```

`npm run format:check` comprueba el formato sin modificar archivos. Para Docker: `npm run build && docker compose up --build`. El contenedor escucha en el puerto 8092 del host y está preparado para reverse proxy.

## Arquitectura

- `src/app/`: hooks de preferencias, cuenta, chip central y aviso de la PWA.
- `src/components/`: cabecera, pie, portada y catálogo, biblioteca, ayuda y diálogo de guardado.
- `src/prompts/`: repositorio local, transferencia, sincronización y estado de la biblioteca.
- `src/prompts/form/`: formulario, borrador compartido por los dos modos (Paso a paso y Avanzado), controles y selectores curriculares.
- `src/prompts/generator/`: entrada pública, diccionarios, roles, tareas y formatos del generador.
- `src/agents/` y `src/skills/`: agentes y Skills con sus repositorios e historiales por propietario.
- `src/templates.ts`, `src/db.ts`, `src/locales.ts` y `src/types.ts`: plantillas, IndexedDB, traducciones y contratos.

El JSON de exportación es propio (`format: edutictac-prompts`, `version: 1`) y no expone el esquema interno de IndexedDB. La sincronización usa la API privada `edutictac-prompt-api`; Authentik valida la identidad y la API nunca acepta el propietario enviado por el navegador.

No introduzcas nombres ni datos personales del alumnado. Generar un prompt no llama a una IA ni envía datos a Internet. Licencia: AGPL-3.0-or-later para el código; los prompts generados, CC0 (ver [Licencia](#licencia)).

El plan de refactor gradual y su seguimiento están en [docs/PLAN-REFACTOR.md](docs/PLAN-REFACTOR.md). Las reglas de propiedad y sincronización, en [docs/SINCRONIZACION.md](docs/SINCRONIZACION.md), y la reversión preparada para 0.24.0, en [docs/REVERSION-0.24.0.md](docs/REVERSION-0.24.0.md).

## Estat actual

- Versió publicada de la PWA: **1.8.1** (alternatives d’expressió, aula virtual i ús crític de la IA).
- Accés per a l’aula: [prompt.edutictac.es](https://prompt.edutictac.es/), amb HTTPS i redirecció a la [PWA publicada](https://pages.edutictac.es/Edutictac/edutictac-prompt/). Es conserva l’origen i la biblioteca local; [detalls del domini](docs/DOMINI-PROMPT.md).
- La PWA funciona localment amb IndexedDB i continua disponible sense compte ni connexió.
- Authentik està integrat mitjançant OIDC + PKCE. L’inici de sessió es fa des de `id.edutictac.es`.
- La biblioteca remota és privada per usuari i està disponible en [prompts.edutictac.es](https://prompts.edutictac.es). La sincronització és automàtica en guardar, en iniciar sessió i en recuperar la connexió; el botó **Sincronitzar biblioteca** força la sincronització.
- La biblioteca mostra només els prompts de la cuenta actual. Els prompts anònims queden en el dispositiu i no es pugen; els antics sense propietari es tracten com anònims i no s’adopten automàticament. Detalls a [docs/SINCRONIZACION.md](docs/SINCRONIZACION.md).
- El backend és el repositori [`edutictac-prompt-api`](https://github.com/Edutictac/edutictac-prompt-api), amb còpia en Forgejo. Utilitza SQLite, cookies de sessió signades i el nucli compartit `edutictac-community`.
- El catàleg només mostra categories que tenen ferramentes associades; les categories buides no apareixen.
- El buscador del catàleg és una barra destacada davall la portada: cerca per nom en els quatre idiomes, categoria i sinònims habituals («examen», «mapa mental», «lectura fàcil»), sense distingir accents ni majúscules, i mostra el nombre de resultats.
- La portada mostra l’enllaç curt **prompt.edutictac.es** davall del botó «Crea», pensat per a projectar-lo o escriure’l a l’aula.
- Proves automatitzades: **352** en la PWA i **28** en l’API.
- El formulari ofereix els modes **pas a pas** (per blocs i amb progrés) i **avançat** (tots els camps).
- Configuració permet triar un perfil curricular CV-LOMLOE de partida; les competències, criteris i sabers disponibles es trien en cada prompt. Amb la sessió iniciada, el perfil curricular, el format predeterminat, la IA preferida, l’idioma i el tema es guarden en el compte (`GET/PUT /api/preferences`, escriptura parcial) i s’apliquen en tots els dispositius; sense sessió es queden en el navegador. Les eines recents són sempre locals.
- La categoria d’avaluació inclou rúbriques, escales de valoració, llistes de coteig, observació sistemàtica, portafolis, produccions, proves escrites, productes i exposicions.
- Cada publicació de la PWA actualitza la versió de Workbox del `sw.js` i inclou un avís perquè la persona usuària puga actualitzar l’aplicació.

## Skills (0.15.0)

El apartado **Skills** integra catálogo educativo, editor visual, historial privado,
conversión de prompts, preparación de peticiones y resultados en la biblioteca.
Incluye seis habilidades educativas con ejemplos ES/VA. Exporta Agent Skills para
Codex/OpenCode y un ZIP separado para Agent Builder de Microsoft 365 Copilot
(Frontier preview, sujeto a disponibilidad en la organización).

- [Guía docente](docs/SKILLS-USO.md) · [Guia docent en valencià](docs/SKILLS-US-VA.md)
- [Arquitectura, seguridad y despliegue](docs/SKILLS-TECNICA.md)
- [Inspección y plan de implementación](docs/SKILLS-PLAN.md)

La inferencia directa es opcional: sin un proveedor configurado en la API se usa
copiar/abrir el asistente (incluido Copilot M365) y pegar la respuesta. No se
habilitan herramientas ni scripts. Los paquetes importados requieren revisión.
La sincronización de Skills es explícita e independiente de la sincronización de
prompts. No hay publicación comunitaria automática.

En **0.16.0**, Skills abre **Agentes M365** para preparar agentes reutilizables
que se configuran dentro de Microsoft 365. Incluye copia por campos y una
[práctica para cursos con cuentas edu.gva.es](docs/AGENTES-M365-CURSOS.md).
La disponibilidad real depende de los permisos/licencia de la cuenta educativa.

## Agentes / Agents (0.17.0)

La sección principal se llama **Agentes** en castellano y **Agents** en valenciano.
Diseña comportamientos docentes adaptables a nivel y materia, con modos, criterios,
errores, estructura de respuesta y límites. Mis agentes guarda diseños e historial
locales por cuenta; M365 sigue siendo el lugar donde se crea y utiliza el agente.
Los paquetes Agent Skills quedan en Compatibilidad y conservan su biblioteca.

[Guía docente](docs/AGENTES-USO.md) · [Guia en valencià](docs/AGENTS-US.md).

## Enlace directo a una plantilla (0.28.0)

`#template/<id>` abre directamente el formulario de una herramienta, p. ej. `https://pages.edutictac.es/Edutictac/edutictac-prompt/#template/coding-activity`. Un identificador desconocido deja la portada. Al abrir una herramienta, la dirección se actualiza con ese hash para poder copiarla.

## Licencia

El código de EduTicTac Prompt se distribuye bajo la **GNU Affero General Public License v3.0 o posterior** (AGPL-3.0-or-later). El texto completo está en [`LICENSE`](LICENSE). Es software libre con copyleft fuerte: quien modifique el programa y lo ofrezca como servicio en red debe publicar el código fuente de sus modificaciones.

**Permiso adicional para lo que genera la aplicación** (sección 7 de la AGPL; detalle en [`NOTICE`](NOTICE)): los prompts, agentes, skills y demás textos que la aplicación genera a partir de sus plantillas se ceden al dominio público con [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.es). El profesorado puede usarlos, modificarlos, compartirlos e incluirlos en sus materiales sin restricciones y sin obligación de citar el origen. Este permiso no se extiende al código de la aplicación.

Las ideas de la ficha ilustrada, los pasatiempos y las medidas de accesibilidad se inspiran en el generador de fichas de Sandra Fortanet (CC BY-NC 4.0); no se ha copiado su texto ni su código.

## Compartir un formulari ja omplit (0.36.0)

El botó «Compartix amb estes dades» copia un enllaç `#template/<id>?d=<dades>`. Les dades són els camps omplits que canvien respecte al formulari inicial, en JSON comprimit amb `fflate` i codificat en base64url (`src/shareLink.ts`). El fragment `#` no s’envia al servidor. En obrir l’enllaç es valida que les claus siguen camps de la ferramenta i que els valors siguen text curt; qualsevol error s’ignora i s’obri el formulari buit. Els enllaços antics `#template/<id>` continuen funcionant.

## Publicar

`./scripts/publish-pages.sh` publica exactament `edutictac/master`: requereix l’arbre net i `HEAD` igual a `edutictac/master`, compila en un worktree temporal i passa lint, format i proves abans de pujar la branca `pages`. Actualitza `src/news.ts` quan una versió tinga canvis visibles per al professorat.

## Fórmulas y cálculos en LaTeX editable (0.39.1)

En Contenidos, `#template/editable-latex` prepara un prompt para que la IA use LaTeX al componer las fórmulas dentro del material terminado, sin entregar bloques de código. Permite indicar el editor de destino y cargar un ejemplo de ecuaciones. Para Word/DOCX solicita ecuaciones nativas editables (OMML); para PDF, también un documento editable si la IA puede generarlo. La respuesta debe mostrar las fórmulas renderizadas y aclarar si no puede crear el archivo solicitado.
