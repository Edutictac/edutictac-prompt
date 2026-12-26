// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CentreBank, ShareCentreDialog, type CentreState } from './CentreBank'
import { translations } from '../locales'
import { makePrompt } from '../test/fixtures'
import * as api from '../api'

vi.mock('../api', async (original) => ({
  ...(await original<typeof import('../api')>()),
  lookupCentre: vi.fn(),
  joinCentre: vi.fn(),
  getCentrePrompts: vi.fn(),
  shareWithCentre: vi.fn(),
  unshareFromCentre: vi.fn(),
  leaveCentre: vi.fn(),
  requireAccount: vi.fn(async () => undefined),
}))

const t = translations['ca-valencia']
const montgo = { code: '03009993', name: 'CEIP Montgó', locality: 'Dénia' }
const state = (patch: Partial<CentreState> = {}): CentreState => ({
  sub: 'docent-a',
  available: true,
  centre: null,
  loaded: true,
  reload: vi.fn(async () => {}),
  setCentre: vi.fn(),
  ...patch,
})
const shared = {
  id: 'e1',
  sourceId: 'p1',
  title: 'Rúbrica de fraccions',
  prompt: 'Fes una rúbrica',
  language: 'ca-valencia' as const,
  tags: ['avaluació'],
  authorName: '',
  sharedAt: '2026-12-14T10:00:00Z',
  mine: true,
}

beforeEach(() => vi.clearAllMocks())
afterEach(cleanup)

describe('banc del centre', () => {
  it('valida el codi, mostra el centre i s’hi unix en confirmar', async () => {
    vi.mocked(api.lookupCentre).mockResolvedValue(montgo)
    vi.mocked(api.joinCentre).mockResolvedValue({ centre: montgo })
    const centreState = state()
    render(<CentreBank t={t} state={centreState} copyPrompt={vi.fn()} copyToLibrary={vi.fn()} />)
    const input = screen.getByLabelText(t.centreCode)
    await userEvent.type(input, '99123456')
    await userEvent.click(screen.getByRole('button', { name: t.centreSearch }))
    expect(screen.getByRole('alert').textContent).toBe(t.centreCodeInvalid)
    await userEvent.clear(input)
    await userEvent.type(input, '03009993')
    await userEvent.click(screen.getByRole('button', { name: t.centreSearch }))
    expect(await screen.findByText('CEIP Montgó')).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: t.centreConfirm }))
    expect(api.joinCentre).toHaveBeenCalledWith('03009993')
    expect(centreState.setCentre).toHaveBeenCalledWith(montgo)
  })

  it('llista el banc, copia a la biblioteca i retira els propis', async () => {
    vi.mocked(api.getCentrePrompts).mockResolvedValue({ centre: montgo, prompts: [shared] })
    vi.mocked(api.unshareFromCentre).mockResolvedValue(undefined)
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const copyToLibrary = vi.fn(async () => {})
    render(<CentreBank t={t} state={state({ centre: montgo })} copyPrompt={vi.fn()} copyToLibrary={copyToLibrary} />)
    expect(await screen.findByText('Rúbrica de fraccions')).toBeTruthy()
    expect(screen.getByText(new RegExp(t.centreAnonymousAuthor))).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: t.centreCopyToLibrary }))
    expect(copyToLibrary).toHaveBeenCalledWith(shared)
    await userEvent.click(screen.getByRole('button', { name: t.centreUnshare }))
    expect(api.unshareFromCentre).toHaveBeenCalledWith('e1')
    expect(await screen.findByText(t.centreBankEmpty)).toBeTruthy()
  })

  it('no abandona el centre si ha canviat el compte', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    vi.mocked(api.getCentrePrompts).mockResolvedValue({ centre: montgo, prompts: [shared] })
    vi.mocked(api.leaveCentre).mockResolvedValue(undefined)
    render(<CentreBank t={t} state={state({ centre: montgo })} copyPrompt={vi.fn()} copyToLibrary={vi.fn()} />)
    await screen.findByText(shared.title)
    vi.mocked(api.requireAccount).mockRejectedValueOnce(new Error('account changed'))
    await userEvent.click(screen.getByRole('button', { name: t.centreLeave }))
    expect(api.leaveCentre).not.toHaveBeenCalled()
    expect((await screen.findByRole('alert')).textContent).toBe(t.centreError)
  })

  it('avisa de les dades personals i permet compartir sense nom', async () => {
    vi.mocked(api.shareWithCentre).mockResolvedValue(shared)
    const onClose = vi.fn()
    const prompt = makePrompt({ id: 'p1', title: 'Rúbrica', ownerId: 'docent-a' })
    render(<ShareCentreDialog t={t} prompt={prompt} centre={montgo} onClose={onClose} />)
    expect(screen.getByText(t.centreShareWarning)).toBeTruthy()
    await userEvent.click(screen.getByLabelText(t.centreShareAnonymous))
    await userEvent.click(screen.getByRole('button', { name: t.centreShareConfirm }))
    expect(api.shareWithCentre).toHaveBeenCalledWith(prompt, true)
    await vi.waitFor(() => expect(onClose).toHaveBeenCalledWith(true))
  })

  it('no compartix res si el navegador ja té la sessió d’un altre compte', async () => {
    vi.mocked(api.shareWithCentre).mockClear()
    vi.mocked(api.requireAccount).mockRejectedValueOnce(new Error('account changed'))
    const prompt = makePrompt({ id: 'p1', title: 'Rúbrica', ownerId: 'docent-a' })
    render(<ShareCentreDialog t={t} prompt={prompt} centre={montgo} onClose={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: t.centreShareConfirm }))
    expect((await screen.findByRole('alert')).textContent).toBe(t.centreError)
    expect(api.requireAccount).toHaveBeenLastCalledWith('docent-a')
    expect(api.shareWithCentre).not.toHaveBeenCalled()
  })
})
