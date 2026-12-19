import { useEffect, useRef, type Dispatch, type SetStateAction } from 'react'
import { fechaHoy } from './fechas.ts'

// La fecha que propone el formulario de un registro nuevo se calcula al abrirlo. Si la página queda
// abierta de un día para otro, al volver a ella propone la de hoy; si no, el registro quedaría con la
// de ayer (hallazgo M-03 de la revisión del 19/12/2026). `activo` es false al editar un registro y
// cuando la persona ya cambió la fecha: esa no se toca. Solo se revisa al volver a la página, para
// que no cambie a la vista de quien está escribiendo a medianoche.
export function useFechaAlDia<V extends { fecha: string }>(activo: boolean, setValores: Dispatch<SetStateAction<V>>) {
  const propuesta = useRef<string | null>(null)

  useEffect(() => {
    propuesta.current ??= fechaHoy()
    if (!activo) return
    function revisar() {
      const antes = propuesta.current
      const hoy = fechaHoy()
      if (document.visibilityState !== 'visible' || hoy === antes) return
      propuesta.current = hoy
      setValores((valores) => (valores.fecha === antes ? { ...valores, fecha: hoy } : valores))
    }
    document.addEventListener('visibilitychange', revisar)
    // En el computador la ventana puede seguir a la vista toda la noche: al volver, recibe el foco.
    window.addEventListener('focus', revisar)
    return () => {
      document.removeEventListener('visibilitychange', revisar)
      window.removeEventListener('focus', revisar)
    }
  }, [activo, setValores])
}
