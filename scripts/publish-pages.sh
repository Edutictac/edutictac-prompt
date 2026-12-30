#!/usr/bin/env bash
set -euo pipefail

# Publica la misma compilación en las dos direcciones:
#  1. https://prompts.edutictac.es/, por rsync a PROMPT_WEB_TARGET (usuario@servidor:ruta,
#     con PROMPT_WEB_SSH si ssh necesita opciones).
#  2. https://pages.edutictac.es/Edutictac/edutictac-prompt/, la dirección anterior, en la
#     rama pages. Allí la aplicación muestra el aviso de la mudanza.
#
# Para no publicar trabajo a medias (varias sesiones pueden compartir este
# directorio), solo se publica exactamente lo que hay en edutictac/master:
# se exige un árbol limpio, se compila en una copia aparte del commit y antes
# se pasan lint, formato y pruebas. PUBLISH_SKIP_CHECKS=1 omite las pruebas
# (solo para emergencias).
project_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
build_dir="$(mktemp -d)"
pages_dir="$(mktemp -d)"
cleanup() {
  cd "$project_dir"
  git worktree remove --force "$build_dir" >/dev/null 2>&1 || rm -rf "$build_dir"
  git worktree remove --force "$pages_dir" >/dev/null 2>&1 || rm -rf "$pages_dir"
}
trap cleanup EXIT

fail() {
  echo "✗ $*" >&2
  exit 1
}

cd "$project_dir"
[[ -n "${PROMPT_WEB_TARGET:-}" ]] || fail "Falta PROMPT_WEB_TARGET: el destino rsync de prompts.edutictac.es."

if [[ -n "$(git status --porcelain --untracked-files=normal)" ]]; then
  git status --short >&2
  fail "Hay cambios sin commitear (¿otra sesión trabajando?). Haz commit o espera antes de publicar."
fi

git fetch -q edutictac master pages
head_sha="$(git rev-parse HEAD)"
remote_sha="$(git rev-parse edutictac/master)"
if [[ "$head_sha" != "$remote_sha" ]]; then
  fail "HEAD ($(git rev-parse --short HEAD)) no coincide con edutictac/master ($(git rev-parse --short edutictac/master)). Sube o actualiza master antes de publicar."
fi

version="$(node -p "require('./package.json').version")"
news_version="$(sed -n "s/^export const newsVersion = '\(.*\)'$/\1/p" src/news.ts)"
if [[ "$news_version" != "$version" ]]; then
  echo "⚠ Las novedades de la portada anuncian v${news_version} y se publica v${version}: revisa src/news.ts si hay cambios visibles." >&2
fi

echo "→ Compilando v${version} ($(git rev-parse --short HEAD)) en una copia limpia…"
rmdir "$build_dir"
git worktree add -q --detach "$build_dir" HEAD
ln -s "$project_dir/node_modules" "$build_dir/node_modules"
cd "$build_dir"
if [[ "${PUBLISH_SKIP_CHECKS:-0}" != "1" ]]; then
  npm run -s lint
  npm run -s format:check
  npx vitest run --reporter=dot
fi
VITE_PROMPT_MOVED=1 npm run build
[[ -f dist/sw.js ]] && grep -q "edutictac-prompt-v${version}" dist/sw.js || fail "dist/sw.js no contiene la versión ${version}."

# Primero los recursos y al final la página y el service worker, para que nadie reciba
# una página que pide ficheros que aún no están. No se borran los de versiones anteriores.
rsync -rt --chmod=D755,F644 -e "${PROMPT_WEB_SSH:-ssh}" --exclude=/index.html --exclude=/sw.js dist/ "${PROMPT_WEB_TARGET%/}/"
rsync -t --chmod=F644 -e "${PROMPT_WEB_SSH:-ssh}" dist/index.html dist/sw.js "${PROMPT_WEB_TARGET%/}/"
curl -fsS --max-time 20 https://prompts.edutictac.es/sw.js | grep -q "edutictac-prompt-v${version}" ||
  fail "https://prompts.edutictac.es/ no sirve la v${version}. No se ha tocado la dirección anterior."

cd "$project_dir"
rmdir "$pages_dir"
git worktree add -q --detach "$pages_dir" edutictac/pages
cd "$pages_dir"
git rm -rfq . >/dev/null 2>&1 || true
cp -R "$build_dir/dist/." .
touch .nojekyll
git add .
git -c user.name="EduTicTac Pages" -c user.email="pages@edutictac.es" commit -q -m "Publish EduTicTac Prompt v${version} (${head_sha:0:7})"
expected_pages="$(git rev-parse edutictac/pages)"
git push "--force-with-lease=refs/heads/pages:$expected_pages" edutictac HEAD:refs/heads/pages

echo "Publicado v${version} en https://prompts.edutictac.es/ y, con el aviso, en la dirección anterior"
