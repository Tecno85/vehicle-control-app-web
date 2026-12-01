import { Navigate, Outlet, useLocation } from 'react-router'
import { useAcceso } from './acceso-context.ts'
import { CargandoSesion } from './CargandoSesion.tsx'

// La web-app solo protege la navegación: quien impone el acceso es core-service,
// que revisa el token en cada petición.
export function RutaProtegida() {
  const { estado } = useAcceso()
  const { pathname, search } = useLocation()
  if (estado === 'comprobando') return <CargandoSesion />
  if (estado === 'sin-sesion') return <Navigate to="/ingresar" replace />
  // Sin respuesta del servidor, la dirección pasa a /ingresar y recuerda a dónde volver.
  if (estado === 'sin-conexion') {
    const volver = new URLSearchParams({ volver: pathname + search })
    return <Navigate to={`/ingresar?${volver}`} replace />
  }
  return <Outlet />
}
