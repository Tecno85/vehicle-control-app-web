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
    const Vigia = CloseWatcher
    let vigia: VigiaDeCierre
    // Cada vigía sirve una sola vez. Si el diálogo sigue abierto, porque está guardando o eliminando y
    // no se deja cerrar, se pone otro: así el siguiente «atrás» tampoco saca de la página (revisión de
    // código de la sesión 28). Si se cerró, la limpieza de abajo quita el nuevo.
    const vigilar = () => {
      vigia = new Vigia()
      vigia.onclose = () => {
        alCerrar.current()
        vigilar()
      }
    }
    vigilar()
    return () => vigia.destroy()
  }, [abierto])
}
