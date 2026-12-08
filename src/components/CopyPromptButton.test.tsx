// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { translations } from '../locales'
import { CopyPromptButton, setCopyNoticeEnabled } from './CopyPromptButton'

afterEach(() => {
  cleanup()
  localStorage.clear()
})
it('mostra les instruccions només quan es copia i permet recuperar-les', async () => {
  const user = userEvent.setup()
  const copy = vi.fn().mockResolvedValue(true)
  const status = vi.fn()
  render(<CopyPromptButton t={translations.es} prompt="Hola" copyPrompt={copy} onStatus={status} />)
  await user.click(screen.getByRole('button', { name: translations.es.copy }))
  expect(screen.getByRole('dialog', { name: 'Prompt copiado' })).toBeTruthy()
  expect(copy).toHaveBeenCalledWith('Hola')
  await user.click(screen.getByRole('checkbox', { name: /No volver a mostrar/ }))
  await user.click(screen.getByRole('button', { name: 'Entendido' }))
  await user.click(screen.getByRole('button', { name: translations.es.copy }))
  expect(screen.queryByRole('dialog')).toBeNull()
  setCopyNoticeEnabled(true)
  await user.click(screen.getByRole('button', { name: translations.es.copy }))
  expect(screen.getByRole('dialog')).toBeTruthy()
})
it('no afirma que s’ha copiat si falla el porta-retalls', async () => {
  const user = userEvent.setup()
  const status = vi.fn()
  render(
    <CopyPromptButton
      t={translations.es}
      prompt="Hola"
      copyPrompt={vi.fn().mockResolvedValue(false)}
      onStatus={status}
    />,
  )
  await user.click(screen.getByRole('button', { name: translations.es.copy }))
  expect(status).toHaveBeenCalledWith(translations.es.copyFailed)
  expect(screen.queryByRole('dialog')).toBeNull()
})
