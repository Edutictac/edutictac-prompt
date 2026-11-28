// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { afterEach, expect, it } from 'vitest'
import { FieldControl } from './FieldControl'
import { translations } from '../../locales'
import { templates } from '../../templates'
import { CLASSROOM_PURPOSE } from '../generator/criticalAnalysis'

afterEach(cleanup)

function Harness() {
  const [values, setValues] = useState<Record<string, string>>({})
  const field = templates
    .find((item) => item.id === 'critical-analysis')!
    .fields.find((f) => f.id === 'analysisPurpose')!
  return (
    <FieldControl
      field={field}
      t={translations.es}
      language="es"
      values={values}
      setValues={setValues}
      templateId="critical-analysis"
    />
  )
}

it('explica qué produce cada finalidad del análisis crítico', async () => {
  render(<Harness />)
  expect(screen.getByText(translations.es.analysisPurposeHintReview)).toBeTruthy()
  await userEvent.selectOptions(screen.getByRole('combobox'), CLASSROOM_PURPOSE)
  expect(screen.getByText(translations.es.analysisPurposeHintClassroom)).toBeTruthy()
})
