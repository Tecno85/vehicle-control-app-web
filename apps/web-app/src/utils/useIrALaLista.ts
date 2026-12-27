import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { useLocation, useNavigate } from 'react-router'

// Lo que llevan los contadores de la ficha («Gastos ›») a la página de esos registros.
export interface EstadoVerLista {
  verLista: true
}

function pideLista(estado: unknown): boolean {
  return typeof estado === 'object' && estado !== null && (estado as Partial<EstadoVerLista>).verLista === true
}

// Hasta 900 px, el formulario va encima de la lista; desde ahí, al lado.
const UNO_DEBAJO_DEL_OTRO = '(max-width: 899.95px)'

function moverALaLista(titulo: HTMLElement | null) {
  titulo?.closest('section')?.scrollIntoView({ block: 'start' })
}

// Al llegar desde un contador de la ficha, en el celular la página baja hasta la lista: se quiere
// consultar, y el formulario ocupaba toda la primera pantalla (M2-A de la maqueta del 27/12/2026, sesión 33).
export function useIrALaLista(titulo: RefObject<HTMLElement | null>, cargando: boolean) {
  const { pathname, search, state } = useLocation()
  const navigate = useNavigate()
  const pendiente = useRef(pideLista(state))

  // Antes de pintar, para que no se vea pasar el formulario. La lista todavía no llegó y la página
  // puede ser corta: por eso se repite abajo.
  useLayoutEffect(() => {
    if (pendiente.current && window.matchMedia(UNO_DEBAJO_DEL_OTRO).matches) moverALaLista(titulo.current)
  }, [titulo])

  useEffect(() => {
    if (!pendiente.current || cargando) return
    pendiente.current = false
    const activo = document.activeElement
    // Si mientras cargaba la persona empezó a usar la página, no se le mueve.
    const sinUsar = !activo || activo === document.body || activo.tagName === 'H1'
    if (sinUsar && window.matchMedia(UNO_DEBAJO_DEL_OTRO).matches) {
      moverALaLista(titulo.current)
      titulo.current?.focus({ preventScroll: true })
    }
    // Se borra de la navegación para no volver a bajar al recargar o al regresar de editar.
    navigate({ pathname, search }, { replace: true, state: null })
  }, [cargando, navigate, pathname, search, titulo])
}
