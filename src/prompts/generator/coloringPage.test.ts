import { describe, expect, it } from 'vitest'
import { coloringPagePrompt } from './coloringPage'

describe('làmina per a pintar', () => {
  it('inclou la configuració i les indicacions facilitades', () => {
    const result = coloringPagePrompt(
      {
        topic: 'un hort',
        audience: '5 anys',
        coloringDetail: 'Detallado',
        coloringOrientation: 'Horizontal',
        themeElements: 'regadores',
        refinement: 'cel buit',
        constraints: 'sense marc',
      },
      'ca-valencia',
    )
    for (const text of [
      'un hort',
      'A4',
      'horitzontal',
      'zones menudes',
      '5 anys',
      'regadores',
      'cel buit',
      'sense marc',
      'Sense colors',
      'No inclogues text',
    ])
      expect(result).toContain(text)
  })
  it.each(['es', 'ca-valencia', 'ca', 'en'] as const)('genera una làmina A4 en %s', (language) => {
    const result = coloringPagePrompt({}, language)
    expect(result).toContain('A4')
    expect(result).not.toContain('undefined')
  })
})
