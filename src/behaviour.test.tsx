// @vitest-environment jsdom
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { db } from './db'
import { makePrompt, seedFixtures } from './test/fixtures'

const readBlob = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsText(blob)
  })

beforeEach(() => {
  history.replaceState(null, '', '/')
  localStorage.clear()
  localStorage.setItem('edutictac-language', 'es')
  window.scrollTo = vi.fn()
  Element.prototype.scrollIntoView = vi.fn()
})

afterEach(async () => {
  cleanup()
  await Promise.all([
    db.prompts.clear(),
    db.categories.clear(),
    db.skills.clear(),
    db.skillRevisions.clear(),
    db.agents.clear(),
    db.agentRevisions.clear(),
  ])
  vi.restoreAllMocks()
})

describe('recorridos de la biblioteca', () => {
  it('separa la edición y el historial del navegador al cerrar sesión', async () => {
    let sub: string | null = 'a'
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      if (String(url).endsWith('/auth/me')) return Response.json({ user: sub ? { sub } : null })
      return Response.json({ prompts: [] })
    })
    await db.prompts.put(makePrompt({ ownerId: sub, syncStatus: 'synced', remoteId: 'p' }))
    history.replaceState(null, '', '/#library')
    render(<App />)
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Editar' }))
    await screen.findByRole('button', { name: 'Actualizar' })
    const previous = history.state
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    expect(screen.getByDisplayValue('Los ecosistemas')).toBeTruthy()
    sub = null
    fireEvent.focus(window)
    await waitFor(() => expect(screen.queryByRole('button', { name: 'Cerrar sesión' })).toBeNull())
    expect(previous).not.toHaveProperty('draft')
    expect(screen.queryByDisplayValue('Los ecosistemas')).toBeNull()
    history.replaceState(previous, '', location.href)
    fireEvent.popState(window, { state: previous })
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    expect(screen.queryByDisplayValue('Los ecosistemas')).toBeNull()
  })

  it('conserva lo escrito mientras se resuelve la primera consulta de la sesión', async () => {
    let answer: () => void = () => {}
    const pending = new Promise<void>((resolve) => (answer = resolve))
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      if (!String(url).endsWith('/auth/me')) return Response.json({ prompts: [] })
      await pending
      return Response.json({ user: { sub: 'a' } })
    })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    await user.type(screen.getByRole('textbox', { name: /^Tema/ }), 'Los volcanes')
    answer()
    await screen.findByRole('button', { name: 'Cerrar sesión' })
    expect(screen.getByDisplayValue('Los volcanes')).toBeTruthy()
  })

  it('conserva el agente que se está diseñando al resolver la primera consulta', async () => {
    let answer: () => void = () => {}
    const pending = new Promise<void>((resolve) => (answer = resolve))
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      if (!String(url).endsWith('/auth/me')) return Response.json({ prompts: [] })
      await pending
      return Response.json({ user: { sub: 'a' } })
    })
    history.replaceState(null, '', '/#agents')
    const user = userEvent.setup()
    render(<App />)
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    await user.type(screen.getByRole('combobox', { name: /Materia, ámbito/ }), 'Música')
    answer()
    await screen.findByRole('button', { name: 'Cerrar sesión' })
    expect(screen.getByDisplayValue('Música')).toBeTruthy()
  })

  it('conserva lo escrito sin red al recuperar la sesión y lo descarta al cambiar de cuenta', async () => {
    let sub: string | null = null
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      if (!sub) throw new TypeError('offline')
      return Response.json(String(url).endsWith('/auth/me') ? { user: { sub } } : { prompts: [] })
    })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    await user.type(screen.getByRole('textbox', { name: /^Tema/ }), 'Los volcanes')
    sub = 'a'
    fireEvent.focus(window)
    await screen.findByRole('button', { name: 'Cerrar sesión' })
    expect(screen.getByDisplayValue('Los volcanes')).toBeTruthy()

    sub = 'b'
    fireEvent.focus(window)
    await waitFor(() => expect(screen.queryByDisplayValue('Los volcanes')).toBeNull())
  })

  it('guarda, reabre y actualiza un prompt sin duplicarlo', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    await user.type(screen.getByRole('textbox', { name: /^Tema/ }), 'Los ecosistemas')
    await user.click(screen.getByRole('button', { name: 'Generar prompt' }))
    const saveButton = await screen.findByRole('button', { name: 'Guardar' })
    await waitFor(() => expect((saveButton as HTMLButtonElement).disabled).toBe(false))
    await user.click(saveButton)
    await user.type(screen.getByRole('textbox', { name: 'Título' }), 'Prompt ecosistemas')
    await user.click(screen.getByRole('button', { name: 'Guardar prompt' }))
    await screen.findByText('Prompt guardado en tu biblioteca.')
    expect(await db.prompts.count()).toBe(1)

    await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
    await screen.findByRole('heading', { name: 'Prompt ecosistemas' })
    await user.click(screen.getByRole('button', { name: 'Editar' }))
    await user.click(screen.getByRole('button', { name: 'Avanzado' }))
    expect((screen.getByRole('textbox', { name: /^Tema/ }) as HTMLInputElement).value).toBe('Los ecosistemas')

    await user.click(screen.getByRole('button', { name: 'Actualizar' }))
    await screen.findByText('Prompt actualizado en tu biblioteca.')
    expect(await db.prompts.count()).toBe(1)

    await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
    expect(await screen.findAllByRole('heading', { name: 'Prompt ecosistemas' })).toHaveLength(1)
  })

  it('abre un prompt antiguo sin valores de formulario', async () => {
    const user = userEvent.setup()
    await seedFixtures(db)
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
    await screen.findByRole('heading', { name: 'Prompt antiguo' })
    const cards = screen.getAllByRole('article')
    const oldCard = cards.find((card) => card.textContent?.includes('Prompt antiguo'))!
    await user.click(Array.from(oldCard.querySelectorAll('button')).find((button) => button.textContent === 'Editar')!)
    expect(await screen.findByRole('heading', { name: 'Constructor libre', level: 1 })).toBeTruthy()
  })

  it('guarda, reabre y actualiza un prompt creado en Paso a paso', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
    await user.click(screen.getByRole('button', { name: 'Paso a paso' }))
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    await user.type(screen.getByRole('textbox', { name: /^Tema/ }), 'La fotosíntesis')
    for (let step = 0; step < 10; step += 1) {
      const next = screen.queryByRole('button', { name: 'Siguiente' })
      if (!next) break
      await user.click(next)
    }
    await user.click(screen.getByRole('button', { name: 'Generar prompt' }))
    const saveButton = await screen.findByRole('button', { name: 'Guardar' })
    await waitFor(() => expect((saveButton as HTMLButtonElement).disabled).toBe(false))
    await user.click(saveButton)
    await user.type(screen.getByRole('textbox', { name: 'Título' }), 'Prompt guiado')
    await user.click(screen.getByRole('button', { name: 'Guardar prompt' }))
    await screen.findByText('Prompt guardado en tu biblioteca.')

    await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
    await screen.findByRole('heading', { name: 'Prompt guiado' })
    await user.click(screen.getByRole('button', { name: 'Editar' }))
    await user.click(screen.getByRole('button', { name: 'Avanzado' }))
    expect((screen.getByRole('textbox', { name: /^Tema/ }) as HTMLInputElement).value).toBe('La fotosíntesis')
    await user.click(screen.getByRole('button', { name: 'Actualizar' }))
    await screen.findByText('Prompt actualizado en tu biblioteca.')
    expect(await db.prompts.count()).toBe(1)
  })

  it('conserva los valores al cambiar entre Paso a paso y Avanzado', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /Situación de aprendizaje/ }))
    await user.click(await screen.findByRole('button', { name: 'Avanzado' }))
    await user.type(screen.getByRole('textbox', { name: /^Tema/ }), 'El ciclo del agua')
    expect((screen.getByRole('textbox', { name: /^Tema/ }) as HTMLInputElement).value).toBe('El ciclo del agua')

    await user.click(screen.getByRole('button', { name: 'Paso a paso' }))
    await user.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect((screen.getByRole('textbox', { name: /^Tema/ }) as HTMLInputElement).value).toBe('El ciclo del agua')

    await user.click(screen.getByRole('button', { name: 'Avanzado' }))
    expect((screen.getByRole('textbox', { name: /^Tema/ }) as HTMLInputElement).value).toBe('El ciclo del agua')
  })

  it('exporta la biblioteca e importa sin dejar escrituras parciales', async () => {
    const user = userEvent.setup()
    await seedFixtures(db)
    let exported: Blob | undefined
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn((blob: Blob) => {
        exported = blob
        return 'blob:test'
      }),
    })
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() })
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
    await screen.findByRole('heading', { name: 'Prompt de prueba' })
    await user.click(screen.getByRole('button', { name: 'Exportar JSON' }))
    await waitFor(() => expect(exported).toBeTruthy())
    const data = JSON.parse(await readBlob(exported!)) as {
      format: string
      version: number
      prompts: { id: string; title: string }[]
    }
    expect(data.format).toBe('edutictac-prompts')
    expect(data.version).toBe(1)
    expect(data.prompts).toHaveLength(2)

    const imported = {
      ...data,
      prompts: [...data.prompts, { ...data.prompts[0], id: 'imported-1', title: 'Prompt importado' }],
    }
    const input = screen.getByLabelText('Importar') as HTMLInputElement
    await user.upload(input, new File([JSON.stringify(imported)], 'biblioteca.json', { type: 'application/json' }))
    await screen.findByText('Importación completada.')
    expect(await db.prompts.count()).toBe(3)
    expect(screen.getByRole('heading', { name: 'Prompt importado' })).toBeTruthy()

    await user.upload(input, new File(['{"format":"otro"}'], 'invalido.json', { type: 'application/json' }))
    await screen.findByText('Archivo no válido')
    expect(await db.prompts.count()).toBe(3)
  })
})

describe('paquete de sesión', () => {
  it('marca prompts en la biblioteca y prepara una página con su QR', async () => {
    const user = userEvent.setup()
    await seedFixtures(db)
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Mi biblioteca' }))
    await screen.findByRole('heading', { name: 'Prompt de prueba' })
    const prepare = screen.getByRole('button', { name: /Preparar la sesión \(0\)/ })
    expect((prepare as HTMLButtonElement).disabled).toBe(true)
    const card = screen.getByRole('heading', { name: 'Prompt de prueba' }).closest('article')!
    await user.click(within(card as HTMLElement).getByRole('checkbox', { name: /En la sesión/ }))
    await user.click(screen.getByRole('button', { name: /Preparar la sesión \(1\)/ }))
    expect(await screen.findByRole('heading', { name: 'Herramientas de la sesión', level: 1 })).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Código QR: Prompt de prueba' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Abrir la herramienta' }).getAttribute('href')).toContain(
      '#template/learning-situation',
    )
    await user.click(screen.getByRole('button', { name: /Proyectar QR/ }))
    expect(screen.getByRole('dialog', { name: 'Prompt de prueba' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Cerrar' }))
    await user.click(screen.getByRole('button', { name: '← Mi biblioteca' }))
    expect(await screen.findByRole('heading', { name: 'Mi biblioteca', level: 1 })).toBeTruthy()
  })
})
