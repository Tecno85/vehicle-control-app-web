import { Component, type ReactNode } from 'react'

export const TITULO_ERROR = 'Algo falló al mostrar esta página'
export const TEXTO_ERROR = 'Lo que ya guardaste sigue guardado. Recarga la página para intentarlo otra vez.'

interface AtraparErrorProps {
  children: ReactNode
  // Lo que se muestra si una pantalla falla al dibujarse.
  aviso: ReactNode
}

// Sin esto, un error al dibujar una pantalla deja la app en blanco, sin mensaje. React solo
// atrapa esos errores con un componente de clase. Los errores de las peticiones no llegan aquí:
// cada pantalla los muestra con su propio mensaje. Para volver a intentar sin recargar, quien lo
// usa le cambia la key: React lo crea de nuevo, sin el error.
export class AtraparError extends Component<AtraparErrorProps, { fallo: boolean }> {
  state = { fallo: false }

  static getDerivedStateFromError() {
    return { fallo: true }
  }

  render() {
    return this.state.fallo ? this.props.aviso : this.props.children
  }
}
