// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { translations } from '../locales'
import { AiButtons } from './AiButtons'

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.restoreAllMocks()
})

it('recuerda la selección y avisa si el navegador bloquea una ventana', async () => {
  const user = userEvent.setup()
  const status = vi.fn()
  const open = vi.spyOn(window, 'open').mockReturnValue(null)
  const copy = vi.fn().mockResolvedValue(true)
  const view = render(<AiButtons t={translations.es} prompt="Una prueba" copyPrompt={copy} onStatus={status} />)
  await user.click(screen.getByText('Comparar en varias IA'))
  await user.click(screen.getByRole('checkbox', { name: /ChatGPT/ }))
  await user.click(screen.getByRole('checkbox', { name: /Gemini/ }))
  await user.click(screen.getByRole('button', { name: 'Abrir las IA seleccionadas' }))
  expect(open).toHaveBeenCalledTimes(2)
  expect(copy).toHaveBeenCalledWith('Una prueba')
  await waitFor(() => expect(status).toHaveBeenCalledWith(expect.stringMatching(/bloqueado:.*ChatGPT.*Gemini/)))
  view.unmount()
  render(<AiButtons t={translations.es} prompt="Una prueba" copyPrompt={copy} onStatus={status} />)
  expect(screen.getByRole('checkbox', { name: /ChatGPT/, hidden: true })).toBeTruthy()
  expect((screen.getByRole('checkbox', { name: /Gemini/, hidden: true }) as HTMLInputElement).checked).toBe(true)
})
