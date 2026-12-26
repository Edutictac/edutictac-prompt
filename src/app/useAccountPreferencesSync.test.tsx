// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { getPreferences, putPreferences } from '../api'
import { valencianProfiles } from '../curriculum'
import { aiTargets, explicitAiTarget, setPreferredAiTarget, setVisibleAiButtons, visibleAiButtons } from '../followUps'
import {
  readDefaultCurriculum,
  readDefaultFormat,
  writeDefaultCurriculum,
  writeDefaultFormat,
} from '../prompts/form/defaultFormat'
import { getPreferenceSyncStatus, useAccountPreferencesSync } from './useAccountPreferencesSync'
import { usePreferences } from './usePreferences'

vi.mock('../api', () => ({ getPreferences: vi.fn(), putPreferences: vi.fn(), requireAccount: vi.fn() }))
const empty = { defaultOutputFormat: null, defaultCurriculum: null, preferredAi: null, language: null, theme: null }
const profile = valencianProfiles[0].id
const ai = aiTargets[1].id

beforeEach(() => {
  localStorage.clear()
  vi.resetAllMocks()
  vi.mocked(putPreferences).mockImplementation(async (values) => values)
  window.matchMedia = vi
    .fn()
    .mockReturnValue({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })
})
afterEach(() => cleanup())

function renderSync(sub: string) {
  return renderHook(() => {
    const preferences = usePreferences()
    useAccountPreferencesSync(sub)
    return preferences
  })
}

describe('account preferences', () => {
  it('applies every account preference on a new device', async () => {
    vi.mocked(getPreferences).mockResolvedValue({
      defaultOutputFormat: 'DOCX',
      defaultCurriculum: profile,
      preferredAi: ai,
      visibleAiButtons: '["Gemini"]',
      language: 'ca-valencia',
      theme: 'dark',
    })
    const { result } = renderSync('alice')
    await waitFor(() => expect(getPreferenceSyncStatus()).toBe('synced'))
    expect(readDefaultFormat()).toBe('DOCX')
    expect(readDefaultCurriculum()).toBe(profile)
    expect(explicitAiTarget()).toBe(ai)
    expect(visibleAiButtons()).toEqual(['Gemini'])
    expect(result.current.lang).toBe('ca-valencia')
    expect(result.current.themeMode).toBe('dark')
    expect(putPreferences).not.toHaveBeenCalled()
  })

  it('saves later changes made in the browser', async () => {
    vi.mocked(getPreferences).mockResolvedValue(empty)
    const { result } = renderSync('alice')
    await waitFor(() => expect(getPreferenceSyncStatus()).toBe('synced'))
    writeDefaultFormat('PDF')
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ defaultOutputFormat: 'PDF' }))
    writeDefaultCurriculum(profile)
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ defaultCurriculum: profile }))
    setPreferredAiTarget(ai)
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ preferredAi: ai }))
    setVisibleAiButtons('[]')
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ visibleAiButtons: '[]' }))
    act(() => result.current.setLang('en'))
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ language: 'en' }))
    act(() => result.current.setThemeMode('light'))
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ theme: 'light' }))
  })

  it('uploads this browser settings to an empty account', async () => {
    localStorage.setItem('edutictac-language', 'ca')
    writeDefaultFormat('DOCX')
    vi.mocked(getPreferences).mockResolvedValue(empty)
    renderSync('alice')
    await waitFor(() => expect(putPreferences).toHaveBeenCalledWith({ defaultOutputFormat: 'DOCX', language: 'ca' }))
  })

  it('does not copy a different account preference into an empty account', async () => {
    localStorage.setItem('edutictac-default-format-owner', 'alice')
    writeDefaultFormat('DOCX')
    setPreferredAiTarget(ai)
    setVisibleAiButtons('["Gemini"]')
    vi.mocked(getPreferences).mockResolvedValue({ defaultOutputFormat: null })
    renderSync('bob')
    await waitFor(() => expect(readDefaultFormat()).toBe(''))
    expect(explicitAiTarget()).toBe('')
    expect(visibleAiButtons()).toEqual(['Copilot', 'ChatGPT', 'Claude', 'Gemini', 'Canva'])
    expect(putPreferences).not.toHaveBeenCalled()
  })

  it('works with a server that only knows the output format', async () => {
    vi.mocked(getPreferences).mockResolvedValue({ defaultOutputFormat: 'PDF' })
    renderSync('alice')
    await waitFor(() => expect(readDefaultFormat()).toBe('PDF'))
  })

  it('retries a failed update when connection returns', async () => {
    vi.mocked(getPreferences).mockResolvedValue({ ...empty, defaultOutputFormat: '', language: 'en' })
    vi.mocked(putPreferences)
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({ defaultOutputFormat: 'DOCX' })
    renderSync('alice')
    await waitFor(() => expect(getPreferenceSyncStatus()).toBe('synced'))
    writeDefaultFormat('DOCX')
    await waitFor(() => expect(getPreferenceSyncStatus()).toBe('error'))
    expect(localStorage.getItem('edutictac-preferences-pending:alice')).toContain('DOCX')
    window.dispatchEvent(new Event('online'))
    await waitFor(() => expect(getPreferenceSyncStatus()).toBe('synced'))
    expect(putPreferences).toHaveBeenCalledTimes(2)
    expect(localStorage.getItem('edutictac-preferences-pending:alice')).toBeNull()
  })
})
