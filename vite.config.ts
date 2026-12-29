/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import packageJson from './package.json' with { type: 'json' }

export default defineConfig({
  // EduTicTac Pages sirve el repositorio bajo /<owner>/<repo>/.
  // Las rutas relativas también funcionan en el despliegue Docker de /.
  base: './',
  // Las pruebas de interfaz (jsdom + userEvent) superan los 5 s por defecto
  // cuando la máquina está cargada; 20 s evita fallos falsos.
  test: { testTimeout: 20000, setupFiles: ['./src/test/setup.ts'] },
  plugins: [react(), VitePWA({ registerType: 'prompt', includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png'], workbox: {
    globPatterns: ['**/*.{js,css,html,woff2}'],
    cacheId: `edutictac-prompt-v${packageJson.version}`,
      cleanupOutdatedCaches: true,
    clientsClaim: true,
    // En prompts.edutictac.es la API comparte dirección con la aplicación: el
    // inicio y el cierre de sesión deben llegar al servidor.
    navigateFallbackDenylist: [/\/api\//]
  }, manifest: {
    name: 'EduTicTac Prompt', short_name: 'EduTicTac Prompt', description: 'Crea y organiza prompts educativos', theme_color: '#123c69', background_color: '#f6f8fb', display: 'standalone', start_url: './', scope: './', icons: [{ src: './pwa-192.svg', sizes: '192x192', type: 'image/svg+xml' }, { src: './pwa-512.svg', sizes: '512x512', type: 'image/svg+xml' }, { src: './pwa-192.png', sizes: '192x192', type: 'image/png' }, { src: './pwa-512.png', sizes: '512x512', type: 'image/png' }, { src: './pwa-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
  } })]
})
