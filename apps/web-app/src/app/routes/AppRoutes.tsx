import { useEffect, useState, ViewTransition } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { PaginaIngreso } from '../../features/auth/PaginaIngreso.tsx'
import { RutaProtegida } from '../../features/auth/RutaProtegida.tsx'
import {
  PaginaEditarVehiculo,
  PaginaNuevoVehiculo,
} from '../../features/vehiculos/PaginaFormularioVehiculo.tsx'
import { PaginaFlota } from '../../features/vehiculos/PaginaFlota.tsx'
import { PaginaVehiculo } from '../../features/vehiculos/PaginaVehiculo.tsx'
import { PaginaEditarIngreso } from '../../features/ingresos/PaginaEditarIngreso.tsx'
import { PaginaIngresos } from '../../features/ingresos/PaginaIngresos.tsx'
import { PaginaCategorias } from '../../features/gastos/PaginaCategorias.tsx'
import { PaginaEditarGasto } from '../../features/gastos/PaginaEditarGasto.tsx'
import { PaginaGastos } from '../../features/gastos/PaginaGastos.tsx'
import { PaginaDocumentos } from '../../features/documentos/PaginaDocumentos.tsx'
import { PaginaEditarDocumento } from '../../features/documentos/PaginaEditarDocumento.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { AvisoNoEncontrado } from '../../components/EstadoDeCarga.tsx'
import { BotonCerrarSesion } from '../../features/auth/BotonCerrarSesion.tsx'

// /ingresar es pública; las páginas dentro de RutaProtegida exigen sesión.
// Las rutas de vehículos son las que propuso la evidencia de sesión 3. La flota
// es el inicio: / lleva a /vehiculos. Otra dirección muestra «No encontramos esa página.»: antes
// llevaba a la flota sin decir nada (UX21 de la auditoría de UX/UI de la sesión 28).
// El router cambia de página dentro de una transición de React; `ViewTransition` la vuelve un
// fundido corto (opción A de la maqueta 8 de la sesión 27). Su duración está en el tema. Dentro de una
// página, como al guardar o al cambiar de mes, el router también usa transiciones: ahí va sin fundido,
// porque lo que se escribía mientras tanto se borraba (sesión 29).
export function AppRoutes() {
  const { pathname } = useLocation()
  // La página que ya se ve: solo es distinta de `pathname` mientras se cambia de una a otra.
  const [mostrada, setMostrada] = useState(pathname)
  useEffect(() => setMostrada(pathname), [pathname])

  return (
    <ViewTransition default={pathname === mostrada ? 'none' : 'fundido'}>
      <Routes>
        <Route path="/ingresar" element={<PaginaIngreso />} />
        <Route element={<RutaProtegida />}>
          <Route path="/vehiculos" element={<PaginaFlota />} />
          <Route path="/vehiculos/nuevo" element={<PaginaNuevoVehiculo />} />
          <Route path="/vehiculos/:id" element={<PaginaVehiculo />} />
          <Route path="/vehiculos/:id/ingresos" element={<PaginaIngresos />} />
          <Route path="/vehiculos/:id/gastos" element={<PaginaGastos />} />
          <Route path="/vehiculos/:id/documentos" element={<PaginaDocumentos />} />
          <Route path="/vehiculos/:id/editar" element={<PaginaEditarVehiculo />} />
          <Route path="/ingresos/:id/editar" element={<PaginaEditarIngreso />} />
          <Route path="/gastos/categorias" element={<PaginaCategorias />} />
          <Route path="/gastos/:id/editar" element={<PaginaEditarGasto />} />
          <Route path="/documentos/:id/editar" element={<PaginaEditarDocumento />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Route>
        <Route path="/" element={<AlInicio />} />
      </Routes>
    </ViewTransition>
  )
}

function PaginaNoEncontrada() {
  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>Página no encontrada · Control Vehicular</title>
      <AvisoNoEncontrado
        titulo="No encontramos esa página."
        detalle="Revisa que la dirección esté completa o vuelve a tus vehículos."
        principal
      />
    </AppShell>
  )
}

// «/» lleva a la flota con el mismo estado de la navegación: al ingresar, la página de ingreso lo usa
// para que la flota no mueva el foco a su título (UX1).
function AlInicio() {
  const { state } = useLocation()
  return <Navigate to="/vehiculos" replace state={state} />
}
