import { useEffect, useRef } from 'react'

// CloseWatcher aún no está en los tipos de TypeScript: es la API con la que el navegador avisa que la
// persona pidió cerrar (el gesto o el botón «atrás» de Android, o Esc).
interface VigiaDeCierre {
  onclose: (() => void) | null
  destroy: () => void
}
declare const CloseWatcher: { new (): VigiaDeCierre } | undefined

// Con un diálogo abierto, el gesto «atrás» de Android lo cierra en lugar de sacar a la persona de la
// página (revisión de las skills de la sesión 27). No agrega entradas al historial, así que no choca
// con la navegación ni con el aviso de éxito. Donde el navegador no tiene CloseWatcher, todo queda
// como antes. Con Esc, Material UI y el vigía pueden pedir el cierre a la vez: cerrar dos veces no
// cambia nada.
export function useCerrarConAtras(abierto: boolean, cerrar: () => void) {
  const alCerrar = useRef(cerrar)
  useEffect(() => {
    alCerrar.current = cerrar
  })
  useEffect(() => {
    if (!abierto || typeof CloseWatcher === 'undefined') return
    const vigia = new CloseWatcher()
    vigia.onclose = () => alCerrar.current()
    return () => vigia.destroy()
  }, [abierto])
}
