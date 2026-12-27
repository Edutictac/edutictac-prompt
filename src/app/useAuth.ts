import { useEffect, useState } from 'react'
import { accountChangedEvent, authMe, type AuthUser } from '../api'

// Estado de cuenta compartido por la cabecera, la biblioteca y el chip central.
// La sesión de la biblioteca remota y la identidad central se resuelven juntas.
export function useAuth() {
  // `workspace` solo cambia al dejar una cuenta: entonces se descarta lo que había
  // en pantalla. Pasar de no saber la cuenta, o de no tenerla, a entrar en una
  // conserva lo que se estaba escribiendo.
  const [{ user, workspace }, setAccount] = useState<{ user: AuthUser | null; workspace: number }>({
    user: null,
    workspace: 0,
  })
  const [central, setCentral] = useState(false)

  useEffect(() => {
    let active = true
    let latest = 0
    const refresh = () => {
      const request = ++latest
      void authMe()
        .then((state) => {
          if (!active || request !== latest) return
          // La misma cuenta conserva el objeto: si no, se volvería a sincronizar.
          setAccount((current) =>
            current.user?.sub === state.user?.sub
              ? current
              : { user: state.user, workspace: current.workspace + (current.user ? 1 : 0) },
          )
          setCentral(state.central === true)
        })
        .catch(() => {
          // Sin red no se sabe nada nuevo: se mantiene la cuenta que ya había.
        })
    }
    refresh()
    // Otra pestaña puede cerrar la sesión o entrar con otra cuenta.
    const events = ['focus', 'edutictac:sessionchange', accountChangedEvent]
    for (const name of events) window.addEventListener(name, refresh)
    return () => {
      active = false
      for (const name of events) window.removeEventListener(name, refresh)
    }
  }, [])

  return { user, central, workspace }
}
