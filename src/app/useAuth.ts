import { useEffect, useState } from 'react'
import { accountChangedEvent, authMe, type AuthUser } from '../api'

// Estado de cuenta compartido por la cabecera, la biblioteca y el chip central.
// La sesión de la biblioteca remota y la identidad central se resuelven juntas.
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [checking, setChecking] = useState(true)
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
          setUser((current) => (current?.sub === state.user?.sub ? current : state.user))
          setCentral(state.central === true)
          setChecking(false)
        })
        .catch(() => {
          if (active && request === latest) setChecking(false)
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

  return { user, central, checking }
}
