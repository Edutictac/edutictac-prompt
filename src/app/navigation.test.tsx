// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { db } from '../db'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('edutictac-language', 'es')
  history.replaceState(null, '', '/')
  window.scrollTo = vi.fn()
  Element.prototype.scrollIntoView = vi.fn()
  vi.spyOn(window, 'confirm').mockReturnValue(true)
})

afterEach(async () => {
  cleanup()
  await Promise.all([db.prompts.clear(), db.categories.clear()])
  vi.restoreAllMocks()
})

it('confirma antes de volver al catálogo y conserva el borrador si se cancela', async () => {
  const user = userEvent.setup()
  history.replaceState(null, '', '/#template/lesson')
  const confirm = vi.mocked(window.confirm)
  render(<App />)
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  await user.type(screen.getByPlaceholderText('Ex. Los ecosistemas de nuestro entorno'), 'Mi borrador')
  confirm.mockReturnValueOnce(false)
  await user.click(screen.getByRole('button', { name: /Elige una herramienta/ }))
  expect(confirm).toHaveBeenCalledWith(expect.stringContaining('puedes perder'))
  expect(screen.getByDisplayValue('Mi borrador')).toBeTruthy()
  await user.click(screen.getByRole('button', { name: /Elige una herramienta/ }))
  expect(screen.getByRole('heading', { name: /Crea mejores prompts/ })).toBeTruthy()
})

it('permite cancelar Atrás del navegador sin perder ni duplicar el historial', async () => {
  const user = userEvent.setup()
  const confirm = vi.mocked(window.confirm)
  render(<App />)
  await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  await user.type(screen.getByPlaceholderText('Ex. Los ecosistemas de nuestro entorno'), 'Mi borrador')
  confirm.mockReturnValueOnce(false)
  history.back()
  await waitFor(() => expect(confirm).toHaveBeenCalledTimes(1))
  await waitFor(() => expect(location.hash).toContain('#template/'))
  expect(screen.getByDisplayValue('Mi borrador')).toBeTruthy()
  history.back()
  await waitFor(() => expect(screen.getByRole('heading', { name: /Crea mejores prompts/ })).toBeTruthy())
  history.forward()
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  expect(screen.getByDisplayValue('Mi borrador')).toBeTruthy()
})

it('protege el borrador al salir de la página y deja retroceder entre pasos sin avisar', async () => {
  const user = userEvent.setup()
  history.replaceState(null, '', '/#template/worksheet')
  render(<App />)
  await user.selectOptions(await screen.findByRole('combobox', { name: 'Nivel educativo' }), 'ESO')
  await user.click(screen.getByRole('button', { name: 'Siguiente' }))
  await user.click(screen.getByRole('button', { name: 'Anterior' }))
  expect(window.confirm).not.toHaveBeenCalled()
  expect((screen.getByRole('combobox', { name: 'Nivel educativo' }) as HTMLSelectElement).value).toBe('ESO')
  const event = new Event('beforeunload', { cancelable: true })
  window.dispatchEvent(event)
  expect(event.defaultPrevented).toBe(true)
})

it('recorre herramientas y biblioteca con Atrás y Adelante sin perder el borrador', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  const topic = screen.getByPlaceholderText('Ex. Los ecosistemas de nuestro entorno')
  await user.type(topic, 'Mi borrador')
  await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
  expect(screen.getByRole('heading', { name: 'Mi biblioteca', level: 1 })).toBeTruthy()

  history.back()
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  await waitFor(() => expect(screen.getByDisplayValue('Mi borrador')).toBeTruthy())
  history.back()
  await waitFor(() => expect(screen.getByRole('heading', { name: /Crea mejores prompts/ })).toBeTruthy())
  history.forward()
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  await waitFor(() => expect(screen.getByDisplayValue('Mi borrador')).toBeTruthy())
  history.forward()
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Mi biblioteca', level: 1 })).toBeTruthy())
})

it('permite continuar una actividad en evidencias y volver al borrador', async () => {
  const user = userEvent.setup()
  history.replaceState(null, '', '/#template/lesson')
  render(<App />)
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  await user.type(screen.getByPlaceholderText('Ex. Los ecosistemas de nuestro entorno'), 'El agua')
  await user.click(screen.getByRole('button', { name: 'Generar prompt' }))
  await user.click(await screen.findByRole('button', { name: 'Preparar evidencias' }))
  expect(await screen.findByRole('heading', { name: 'Evidencias de una actividad', level: 1 })).toBeTruthy()
  await user.click(screen.getByRole('button', { name: 'Avanzado' }))
  expect(screen.getByDisplayValue('El agua')).toBeTruthy()
  history.back()
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Sesión de clase', level: 1 })).toBeTruthy())
})

it('abre configuración, guarda el formato y permite volver al borrador', async () => {
  const user = userEvent.setup()
  history.replaceState(null, '', '/#template/lesson')
  render(<App />)
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  await user.type(screen.getByPlaceholderText('Ex. Los ecosistemas de nuestro entorno'), 'Mi sesión')
  expect(screen.queryByLabelText('Formato predeterminado')).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Configuración' }))
  expect(await screen.findByRole('heading', { name: 'Configuración', level: 1 })).toBeTruthy()
  await user.selectOptions(screen.getByLabelText('Formato predeterminado'), 'DOCX')
  expect(localStorage.getItem('edutictac-default-output-format')).toBe('DOCX')
  history.back()
  await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
  expect(screen.getByDisplayValue('Mi sesión')).toBeTruthy()
})
