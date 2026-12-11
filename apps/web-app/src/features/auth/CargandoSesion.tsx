import { Cargando } from '../../components/EstadoDeCarga.tsx'
import { PantallaBienvenida } from '../../components/layout/PantallaBienvenida.tsx'

// Se ve un instante al abrir la página, mientras se comprueba si hay sesión. Si el servidor no
// responde, la página de ingreso muestra el aviso con «Reintentar».
export function CargandoSesion() {
  return (
    <PantallaBienvenida>
      <Cargando texto="Comprobando tu sesión…" centrado />
    </PantallaBienvenida>
  )
}
