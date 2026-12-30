# Publicación

La aplicación se sirve en `https://prompts.edutictac.es/`, con la API en `/api/`. La dirección anterior, `https://pages.edutictac.es/Edutictac/edutictac-prompt/`, sigue publicada desde la rama `pages`: muestra el aviso de la mudanza y permite copiar la biblioteca. No la retires ni la redirijas mientras pueda quedar profesorado con datos guardados allí.

```bash
PROMPT_WEB_TARGET=usuario@servidor:/ruta ./scripts/publish-pages.sh
```

El script publica la misma compilación en las dos direcciones: primero la nueva y, si responde con la versión correcta, la rama `pages`. No modifica la rama `master`.
