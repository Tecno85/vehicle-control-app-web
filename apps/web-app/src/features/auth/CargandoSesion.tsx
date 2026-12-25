import { Cargando } from '../../components/EstadoDeCarga.tsx'
import { PantallaBienvenida } from '../../components/layout/PantallaBienvenida.tsx'
import { useAcceso } from './acceso-context.ts'

// Se ve un instante al abrir la página, mientras se comprueba si hay sesión. Si el servidor no
// responde, se insiste unos segundos y después la página de ingreso ofrece «Reintentar».
export function CargandoSesion() {
  const { tardando } = useAcceso()
  return (
    <PantallaBienvenida>
      <Cargando texto="Comprobando tu sesión…" tardando={tardando} centrado />
    </PantallaBienvenida>
  )
}
