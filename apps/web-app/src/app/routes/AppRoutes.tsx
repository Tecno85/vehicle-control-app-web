import { ViewTransition } from 'react'
import { Navigate, Route, Routes } from 'react-router'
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

// /ingresar es pública; las páginas dentro de RutaProtegida exigen sesión.
// Las rutas de vehículos son las que propuso la evidencia de sesión 3. La flota
// es el inicio: / y cualquier otra dirección llevan a /vehiculos.
// El router cambia de página dentro de una transición de React; `ViewTransition` la vuelve un
// fundido corto (opción A de la maqueta 8 de la sesión 27). Su duración está en el tema.
export function AppRoutes() {
  return (
    <ViewTransition default="fundido">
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
        </Route>
        <Route path="*" element={<Navigate to="/vehiculos" replace />} />
      </Routes>
    </ViewTransition>
  )
}
