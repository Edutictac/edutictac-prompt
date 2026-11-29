// @vitest-environment jsdom
import { useState } from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HomeView } from './HomeView'
import { translations } from '../locales'
import { getTemplateName } from '../prompts/form/labels'

// La portada muestra solo las tres primeras novedades; las pruebas fijan las
// dos que comprueban para no depender del orden de cada versión.
vi.mock('../news', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../news')>()
  return {
    ...actual,
    news: [
      {
        templateId: 'three-levels',
        text: {
          es: 'Adapta una actividad con los apoyos',
          'ca-valencia': 'Adapta una activitat',
          ca: 'Adapta una activitat',
          en: 'Adapt an activity',
        },
      },
      {
        view: 'library',
        text: {
          es: 'Filtra tu biblioteca',
          'ca-valencia': 'Filtra la biblioteca',
          ca: 'Filtra la biblioteca',
          en: 'Filter your library',
        },
      },
    ],
  }
})

function Harness() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const t = translations.es
  return (
    <HomeView
      t={t}
      lang="es"
      search={search}
      setSearch={setSearch}
      category={category}
      setCategory={setCategory}
      onChoose={vi.fn()}
      onLibrary={vi.fn()}
      onAgents={vi.fn()}
      onCreate={vi.fn()}
      templateName={(id) => getTemplateName(id, t)}
      categoryLabel={(id) => t[id] || id}
    />
  )
}

afterEach(cleanup)

describe('buscador visible del catálogo', () => {
  it('muestra un buscador grande y oculta las novedades al buscar', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    const input = screen.getByRole('searchbox', { name: 'Buscar herramienta...' })
    expect(input.getAttribute('placeholder')).toBe('Busca por nombre, categoría o necesidad')
    expect(screen.getByText('Lo último en EduTicTac Prompt')).toBeTruthy()
    await user.type(input, 'examen')
    expect(screen.queryByText('Lo último en EduTicTac Prompt')).toBeNull()
    expect(screen.getByText('Prueba escrita')).toBeTruthy()
    expect(screen.queryByText('Proyecto ABP')).toBeNull()
  })

  it('muestra el recuento y permite limpiar', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    const input = screen.getByRole('searchbox', { name: 'Buscar herramienta...' })
    await user.type(input, 'zzzz')
    expect(screen.getByRole('status').textContent).toContain('No hay herramientas que coincidan')
    await user.click(screen.getByRole('button', { name: 'Limpiar' }))
    expect((input as HTMLInputElement).value).toBe('')
    expect(screen.getByText('Lo último en EduTicTac Prompt')).toBeTruthy()
  })
})

describe('herramientas recientes en la portada', () => {
  it('las muestra y abre la herramienta al pulsarla', async () => {
    const user = userEvent.setup()
    const onChoose = vi.fn()
    const t = translations.es
    render(
      <HomeView
        t={t}
        lang="es"
        search=""
        setSearch={vi.fn()}
        category="all"
        setCategory={vi.fn()}
        onChoose={onChoose}
        recentTools={['worksheet']}
        onLibrary={vi.fn()}
        onAgents={vi.fn()}
        onCreate={vi.fn()}
        templateName={(id) => getTemplateName(id, t)}
        categoryLabel={(id) => t[id] || id}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Tus herramientas recientes' })).toBeTruthy()
    const recent = screen.getByRole('heading', { name: 'Tus herramientas recientes' }).closest('section')!
    await user.click(within(recent).getByRole('button', { name: /Ficha de trabajo imprimible/ }))
    expect(onChoose).toHaveBeenCalledWith('worksheet')
  })

  it('no muestra la sección si no hay recientes', () => {
    render(<Harness />)
    expect(screen.queryByText('Tus herramientas recientes')).toBeNull()
  })
})

it('la novedad de adaptación abre la herramienta', async () => {
  const onChoose = vi.fn()
  const t = translations.es
  render(
    <HomeView
      t={t}
      lang="es"
      search=""
      setSearch={vi.fn()}
      category="all"
      setCategory={vi.fn()}
      onChoose={onChoose}
      onCreate={vi.fn()}
      onLibrary={vi.fn()}
      onAgents={vi.fn()}
      templateName={(id) => getTemplateName(id, t)}
      categoryLabel={(id) => t[id] || id}
    />,
  )
  await userEvent.click(screen.getByRole('button', { name: /Adapta una actividad con los apoyos/ }))
  expect(onChoose).toHaveBeenCalledWith('three-levels')
})

it('la novedad de biblioteca abre la biblioteca', async () => {
  const onLibrary = vi.fn()
  const t = translations.es
  render(
    <HomeView
      t={t}
      lang="es"
      search=""
      setSearch={vi.fn()}
      category="all"
      setCategory={vi.fn()}
      onChoose={vi.fn()}
      onCreate={vi.fn()}
      onAgents={vi.fn()}
      onLibrary={onLibrary}
      templateName={(id) => getTemplateName(id, t)}
      categoryLabel={(id) => t[id] || id}
    />,
  )
  await userEvent.click(screen.getByRole('button', { name: /Filtra tu biblioteca/ }))
  expect(onLibrary).toHaveBeenCalledOnce()
})
