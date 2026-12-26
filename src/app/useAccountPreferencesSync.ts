import { useEffect } from 'react'
import { getPreferences, putPreferences, requireAccount } from '../api'
import { valencianProfiles } from '../curriculum'
import {
  aiTargets,
  explicitAiTarget,
  setPreferredAiTarget,
  readAiButtonsValue,
  setVisibleAiButtons,
  validAiButtons,
} from '../followUps'
import {
  availableDefaultFormats,
  readDefaultCurriculum,
  readDefaultFormat,
  writeDefaultCurriculum,
  writeDefaultFormat,
} from '../prompts/form/defaultFormat'
import { preferenceChangeEvent, preferenceNames, type PreferenceName, type PreferenceValues } from './preferenceEvents'
import {
  applyRemoteLanguage,
  applyRemoteTheme,
  isLanguage,
  isThemeMode,
  readCurrentLanguage,
  readStoredTheme,
} from './usePreferences'

// Preferencias de Configuración que viajan con la cuenta de EduTicTac.
// - `personal`: si el navegador lo usó antes otra cuenta, se vuelve al valor por
//   defecto en lugar de copiar su preferencia a una cuenta vacía.
// - `empty`: valor por defecto, que no hace falta subir a una cuenta vacía.
type Preference = {
  read: () => string
  apply: (value: string) => void
  valid: (value: string) => boolean
  personal: boolean
  empty: string | null
}
const preferences: Record<PreferenceName, Preference> = {
  defaultOutputFormat: {
    read: readDefaultFormat,
    apply: (value) => writeDefaultFormat(value, 'remote'),
    valid: (value) => value === '' || availableDefaultFormats.includes(value),
    personal: true,
    empty: '',
  },
  defaultCurriculum: {
    read: readDefaultCurriculum,
    apply: (value) => {
      if (value !== readDefaultCurriculum()) writeDefaultCurriculum(value, 'remote')
    },
    valid: (value) => value === '' || valencianProfiles.some((profile) => profile.id === value),
    personal: true,
    empty: '',
  },
  preferredAi: {
    read: explicitAiTarget,
    apply: (value) => setPreferredAiTarget(value, 'remote'),
    valid: (value) => value === '' || aiTargets.some((target) => target.id === value),
    personal: true,
    empty: '',
  },
  visibleAiButtons: {
    read: readAiButtonsValue,
    apply: (value) => setVisibleAiButtons(value, 'remote'),
    valid: validAiButtons,
    personal: true,
    empty: '',
  },
  language: {
    read: readCurrentLanguage,
    apply: (value) => {
      if (isLanguage(value)) applyRemoteLanguage(value)
    },
    valid: isLanguage,
    personal: false,
    empty: null,
  },
  theme: {
    read: readStoredTheme,
    apply: (value) => {
      if (isThemeMode(value)) applyRemoteTheme(value)
    },
    valid: isThemeMode,
    personal: false,
    empty: 'system',
  },
}

const ownerKey = 'edutictac-preferences-owner'
const legacyOwnerKey = 'edutictac-default-format-owner'
const pendingKey = (sub: string) => `edutictac-preferences-pending:${sub}`
const legacyPendingKey = (sub: string) => `edutictac-default-format-pending:${sub}`

type SyncStatus = 'local' | 'syncing' | 'synced' | 'error'
let status: SyncStatus = 'local'
export const preferenceSyncEvent = 'prompt:preferences-sync'
export const getPreferenceSyncStatus = () => status
const setStatus = (value: SyncStatus) => {
  status = value
  window.dispatchEvent(new Event(preferenceSyncEvent))
}

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key: string, value: string | null) => {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* almacenamiento opcional */
  }
}
const isName = (value: string): value is PreferenceName => (preferenceNames as readonly string[]).includes(value)

function readPending(sub: string): PreferenceValues {
  const result: PreferenceValues = {}
  try {
    const parsed: unknown = JSON.parse(read(pendingKey(sub)) || '{}')
    if (parsed && typeof parsed === 'object') {
      for (const [name, value] of Object.entries(parsed)) {
        if (isName(name) && typeof value === 'string' && preferences[name].valid(value)) result[name] = value
      }
    }
  } catch {
    /* cola dañada: se descarta */
  }
  // Cola de la versión anterior, que solo sincronizaba el formato.
  const legacy = read(legacyPendingKey(sub))
  if (legacy !== null && result.defaultOutputFormat === undefined && preferences.defaultOutputFormat.valid(legacy)) {
    result.defaultOutputFormat = legacy
  }
  return result
}
function writePending(sub: string, pending: PreferenceValues) {
  write(legacyPendingKey(sub), null)
  write(pendingKey(sub), Object.keys(pending).length ? JSON.stringify(pending) : null)
}

export function useAccountPreferencesSync(sub?: string) {
  useEffect(() => {
    if (!sub) {
      setStatus('local')
      return
    }
    let active = true
    let running = false
    let loaded = false
    let queued: PreferenceValues = readPending(sub)
    const changedBeforeLoad = new Set<PreferenceName>()

    const flush = async () => {
      if (!active || running || !loaded || !Object.keys(queued).length) return
      running = true
      setStatus('syncing')
      while (active && Object.keys(queued).length) {
        const sent = { ...queued }
        try {
          await requireAccount(sub)
          await putPreferences(sent)
          if (!active) break
          const rest: PreferenceValues = {}
          for (const name of preferenceNames) {
            const value = queued[name]
            if (value !== undefined && value !== sent[name]) rest[name] = value
          }
          queued = rest
          writePending(sub, queued)
          if (!Object.keys(queued).length) setStatus('synced')
        } catch {
          if (active) setStatus('error')
          break
        }
      }
      running = false
    }

    const onChange = (event: Event) => {
      const { name, value } = (event as CustomEvent<{ name: PreferenceName; value: string }>).detail
      if (!isName(name)) return
      if (!loaded) changedBeforeLoad.add(name)
      queued = { ...queued, [name]: value }
      write(ownerKey, sub)
      writePending(sub, queued)
      void flush()
    }

    const load = async () => {
      setStatus('syncing')
      try {
        await requireAccount(sub)
        const remote = await getPreferences()
        if (!active) return
        const owner = read(ownerKey) ?? read(legacyOwnerKey)
        const foreign = owner !== null && owner !== sub
        for (const name of preferenceNames) {
          const preference = preferences[name]
          if (changedBeforeLoad.has(name)) continue
          const pending = queued[name]
          const value = remote[name]
          if (pending !== undefined) preference.apply(pending)
          else if (typeof value === 'string' && preference.valid(value)) preference.apply(value)
          else if (foreign) {
            if (preference.personal && preference.empty !== null) preference.apply(preference.empty)
          } else {
            const local = preference.read()
            if (local !== preference.empty) queued = { ...queued, [name]: local }
          }
        }
        write(ownerKey, sub)
        write(legacyOwnerKey, null)
        writePending(sub, queued)
        loaded = true
        if (Object.keys(queued).length) void flush()
        else setStatus('synced')
      } catch {
        if (active) setStatus('error')
      }
    }

    const onOnline = () => {
      if (!loaded) void load()
      else void flush()
    }

    window.addEventListener(preferenceChangeEvent, onChange)
    window.addEventListener('online', onOnline)
    void load()
    return () => {
      active = false
      window.removeEventListener(preferenceChangeEvent, onChange)
      window.removeEventListener('online', onOnline)
    }
  }, [sub])
}
