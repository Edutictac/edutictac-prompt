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
  await user.click(screen.getByText('Enviar a varias IA y comparar'))
  await user.click(screen.getByRole('checkbox', { name: /ChatGPT/ }))
  await user.click(screen.getByRole('checkbox', { name: /Gemini/ }))
  await user.click(screen.getByRole('button', { name: 'Abrir el prompt en las IA seleccionadas' }))
  expect(open).toHaveBeenCalledTimes(2)
  expect(copy).toHaveBeenCalledWith('Una prueba')
  await waitFor(() => expect(status).toHaveBeenCalledWith(expect.stringMatching(/bloqueado:.*ChatGPT.*Gemini/)))
  view.unmount()
  render(<AiButtons t={translations.es} prompt="Una prueba" copyPrompt={copy} onStatus={status} />)
  expect(screen.getByRole('checkbox', { name: /ChatGPT/, hidden: true })).toBeTruthy()
  expect((screen.getByRole('checkbox', { name: /Gemini/, hidden: true }) as HTMLInputElement).checked).toBe(true)
})

it('separa els serveis per tipus de transferència i usa el porta-retalls per a textos llargs', async () => {
  const user = userEvent.setup()
  const view = render(<AiButtons t={translations.es} prompt="Hola" copyPrompt={vi.fn()} onStatus={vi.fn()} />)
  await user.click(screen.getByText('Enviar a varias IA y comparar'))
  expect(screen.getByRole('group', { name: 'Texto preparado' }).textContent).toContain('Qwen')
  expect(screen.getByRole('group', { name: 'Hay que pegar el texto' }).textContent).toContain('DeepSeek')
  view.rerender(<AiButtons t={translations.es} prompt={'x'.repeat(6001)} copyPrompt={vi.fn()} onStatus={vi.fn()} />)
  expect(screen.queryByRole('group', { name: 'Texto preparado' })).toBeNull()
  expect(screen.getByRole('group', { name: 'Hay que pegar el texto' }).textContent).toContain('Qwen')
})

it('mostra només els quatre accessos principals i conserva la resta en la comparació', async () => {
  const user = userEvent.setup()
  render(<AiButtons t={translations.es} prompt="Hola" copyPrompt={vi.fn()} onStatus={vi.fn()} />)
  for (const name of ['Copilot ↗', 'ChatGPT ↗', 'Claude ↗', 'Canva ↗']) {
    expect(screen.getByRole('button', { name })).toBeTruthy()
  }
  expect(screen.queryByRole('button', { name: 'Perplexity ↗' })).toBeNull()
  expect(screen.queryByRole('button', { name: 'Gemini ↗' })).toBeNull()
  await user.click(screen.getByText('Enviar a varias IA y comparar'))
  expect(screen.getByRole('checkbox', { name: 'Perplexity' })).toBeTruthy()
  expect(screen.getByRole('checkbox', { name: 'Gemini' })).toBeTruthy()
})

it('avisa abans d’obrir Copilot i permet no tornar a mostrar l’avís', async () => {
  const user = userEvent.setup()
  const open = vi.spyOn(window, 'open').mockReturnValue(null)
  const copy = vi.fn().mockResolvedValue(true)
  render(<AiButtons t={translations.es} prompt="Hola" copyPrompt={copy} onStatus={vi.fn()} />)
  await user.click(screen.getByRole('button', { name: 'Copilot ↗' }))
  expect(screen.getByRole('dialog', { name: 'Pega el prompt en Copilot' })).toBeTruthy()
  expect(open).not.toHaveBeenCalled()
  await user.click(screen.getByRole('checkbox', { name: /No volver a mostrar/ }))
  await user.click(screen.getByRole('button', { name: 'Continuar y abrir' }))
  expect(open).toHaveBeenCalledTimes(1)
  expect(copy).toHaveBeenCalledWith('Hola')
  await user.click(screen.getByRole('button', { name: 'Copilot ↗' }))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(open).toHaveBeenCalledTimes(2)
})

it('manté el gest directe en confirmar una comparació amb Copilot', async () => {
  const user = userEvent.setup()
  const open = vi.spyOn(window, 'open').mockReturnValue(null)
  render(
    <AiButtons t={translations.es} prompt="Hola" copyPrompt={vi.fn().mockResolvedValue(true)} onStatus={vi.fn()} />,
  )
  await user.click(screen.getByText('Enviar a varias IA y comparar'))
  await user.click(screen.getByRole('checkbox', { name: 'Copilot' }))
  await user.click(screen.getByRole('button', { name: 'Abrir el prompt en las IA seleccionadas' }))
  expect(open).not.toHaveBeenCalled()
  await user.click(screen.getByRole('button', { name: 'Continuar y abrir' }))
  expect(open).toHaveBeenCalledTimes(1)
})
