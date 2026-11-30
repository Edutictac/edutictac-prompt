import { useEffect, useRef, useState } from 'react'
import { detectLanguage } from '../locales'
import { notifyPreferenceChange } from './preferenceEvents'
import type { Language } from '../types'

// Puentes con el chip de cuenta central. Se declaran al cargar el módulo para
// que el elemento personalizado pueda leerlos antes de que React monte la app.
let currentPromptLanguage: Language = 'es'
let applyPromptLanguage: ((value: Language) => void) | null = null
if (typeof window !== 'undefined' && !window.edutictacLanguage) {
  window.edutictacLanguage = {
    languages: ['ca', 'va', 'es', 'en'],
    get: () => (currentPromptLanguage === 'ca-valencia' ? 'va' : currentPromptLanguage),
    set: (value: string) => {
      const mapped = value === 'va' ? 'ca-valencia' : value
      if (mapped !== 'es' && mapped !== 'ca' && mapped !== 'ca-valencia' && mapped !== 'en') return
      currentPromptLanguage = mapped as Language
      applyPromptLanguage?.(mapped as Language)
    },
  }
}
let currentPromptTheme: 'auto' | 'light' | 'dark' = 'auto'
let applyPromptTheme: ((value: 'auto' | 'light' | 'dark') => void) | null = null
if (typeof window !== 'undefined' && !window.edutictacTheme) {
  window.edutictacTheme = {
    read: () => currentPromptTheme,
    remember: (value: string) => {
      const mapped = value === 'light' || value === 'dark' ? value : 'auto'
      currentPromptTheme = mapped
      applyPromptTheme?.(mapped)
    },
  }
}

export type ThemeMode = 'system' | 'light' | 'dark'

// Valores que llegan de la cuenta: se aplican sin contarlos como cambio del usuario.
let remoteLanguage: Language | null = null
let remoteTheme: ThemeMode | null = null
export const isLanguage = (value: string): value is Language =>
  value === 'es' || value === 'ca' || value === 'ca-valencia' || value === 'en'
export const isThemeMode = (value: string): value is ThemeMode =>
  value === 'system' || value === 'light' || value === 'dark'
export function readStoredTheme(): ThemeMode {
  try {
    const value = localStorage.getItem('edutictac-theme') || ''
    return value === 'light' || value === 'dark' ? value : 'system'
  } catch {
    return 'system'
  }
}
export const readCurrentLanguage = (): Language => (applyPromptLanguage ? currentPromptLanguage : detectLanguage())
export function applyRemoteLanguage(value: Language) {
  try {
    localStorage.setItem('edutictac-language', value)
  } catch {
    /* preferencia opcional */
  }
  if (!applyPromptLanguage || value === currentPromptLanguage) return
  remoteLanguage = value
  applyPromptLanguage(value)
}
export function applyRemoteTheme(value: ThemeMode) {
  try {
    if (value === 'system') localStorage.removeItem('edutictac-theme')
    else localStorage.setItem('edutictac-theme', value)
  } catch {
    /* preferencia opcional */
  }
  const current: ThemeMode = currentPromptTheme === 'auto' ? 'system' : currentPromptTheme
  if (!applyPromptTheme || value === current) return
  remoteTheme = value
  applyPromptTheme(value === 'system' ? 'auto' : value)
}

export function usePreferences() {
  const [lang, setLang] = useState<Language>(() => detectLanguage())
  const [themeMode, setThemeMode] = useState<ThemeMode>(readStoredTheme)
  const lastLang = useRef(lang)
  const lastTheme = useRef(themeMode)
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  )

  currentPromptLanguage = lang
  applyPromptLanguage = setLang
  currentPromptTheme = themeMode === 'system' ? 'auto' : themeMode
  applyPromptTheme = (value) => setThemeMode(value === 'auto' ? 'system' : value)

  useEffect(() => {
    try {
      localStorage.setItem('edutictac-language', lang)
    } catch {
      /* La preferencia de idioma es opcional; la aplicación sigue funcionando. */
    }
    document.documentElement.lang = lang === 'ca-valencia' ? 'ca-ES-valencia' : lang
    window.dispatchEvent(
      new CustomEvent('edutictac:langchange', { detail: { lang: lang === 'ca-valencia' ? 'va' : lang } }),
    )
    if (lastLang.current === lang) return
    lastLang.current = lang
    if (remoteLanguage === lang) remoteLanguage = null
    else notifyPreferenceChange('language', lang)
  }, [lang])

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!media) return
    const update = () => setSystemDark(media.matches)
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  useEffect(() => {
    const value = themeMode === 'system' ? (systemDark ? 'dark' : 'light') : themeMode
    document.documentElement.dataset.theme = value
    try {
      if (themeMode === 'system') localStorage.removeItem('edutictac-theme')
      else localStorage.setItem('edutictac-theme', themeMode)
    } catch {
      /* La preferencia de tema es opcional; la aplicación sigue funcionando. */
    }
    window.dispatchEvent(
      new CustomEvent('edutictac:themechange', { detail: { preference: themeMode === 'system' ? 'auto' : themeMode } }),
    )
  }, [themeMode, systemDark])

  useEffect(() => {
    if (lastTheme.current === themeMode) return
    lastTheme.current = themeMode
    if (remoteTheme === themeMode) remoteTheme = null
    else notifyPreferenceChange('theme', themeMode)
  }, [themeMode])

  const darkMode = themeMode === 'dark' || (themeMode === 'system' && systemDark)
  return { lang, setLang, themeMode, setThemeMode, darkMode }
}
