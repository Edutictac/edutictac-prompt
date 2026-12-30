# Adreces d’EduTicTac Prompt

- **https://prompts.edutictac.es/**: l’aplicació i, en `/api/`, la seua API.
- **https://prompt.edutictac.es/**: adreça curta per a l’aula. Redirigix a l’anterior i conserva ruta, consulta i fragment.
- **https://pages.edutictac.es/Edutictac/edutictac-prompt/**: adreça fins a la versió 1.21.1. Continua publicada, amb un avís.

El navegador guarda la biblioteca per adreça. Per això l’antiga no redirigix: mostra el botó «Porta la meua biblioteca», que obri la nova i li passa les dades amb `postMessage` després de comprovar l’origen i la finestra (`src/move/`). La persona confirma la còpia en l’adreça nova, i en l’antiga no s’esborra res.

La configuració de l’adreça curta està en `deploy/nginx/prompt.edutictac.es.conf`, amb certificat propi de Let’s Encrypt (HTTP-01 per webroot). La de l’aplicació està en el repositori de l’API.
