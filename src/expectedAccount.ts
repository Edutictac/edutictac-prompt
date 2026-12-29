// Cuenta a la que va dirigida la petición. Solo vale mientras `asAccount` la
// prepara: las funciones de esta API llaman a `fetch` sin esperar a nada antes.
let expectedAccount: string | undefined
export function asAccount<Result>(sub: string | undefined, request: () => Promise<Result>): Promise<Result> {
  expectedAccount = sub
  try {
    return request()
  } finally {
    expectedAccount = undefined
  }
}

export const currentExpectedAccount = () => expectedAccount
