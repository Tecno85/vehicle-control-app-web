import { Link, Navigate, Outlet, useLocation } from 'react-router'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { AtraparError, TEXTO_ERROR, TITULO_ERROR } from '../../components/AtraparError.tsx'
import { AppShell } from '../../components/layout/AppShell.tsx'
import { useAcceso } from './acceso-context.ts'
import { BotonCerrarSesion } from './BotonCerrarSesion.tsx'
import { CargandoSesion } from './CargandoSesion.tsx'

// La web-app solo protege la navegación: quien impone el acceso es core-service,
// que revisa el token en cada petición.
export function RutaProtegida() {
  const { estado } = useAcceso()
  const { pathname, search } = useLocation()
  if (estado === 'comprobando') return <CargandoSesion />
  if (estado === 'sin-sesion') return <Navigate to="/ingresar" replace />
  // Sin respuesta del servidor o si la sesión venció, la dirección pasa a /ingresar y recuerda a dónde volver.
  if (estado === 'sin-conexion' || estado === 'sesion-vencida') {
    const volver = new URLSearchParams({ volver: pathname + search })
    return <Navigate to={`/ingresar?${volver}`} replace />
  }
  // Si una página falla al dibujarse, el aviso queda dentro de la app, con el encabezado y
  // «Cerrar sesión»; al ir a otra página se vuelve a intentar (opción A de la maqueta, decisión
  // de Ivan del 7/12/2026).
  return (
    <AtraparError key={pathname} aviso={<AvisoDeError enLaFlota={pathname === '/vehiculos'} />}>
      <Outlet />
    </AtraparError>
  )
}

function AvisoDeError({ enLaFlota }: { enLaFlota: boolean }) {
  return (
    <AppShell acciones={<BotonCerrarSesion />}>
      <title>Algo falló · Control Vehicular</title>
      <Card sx={{ p: { xs: 2, sm: 3 }, maxWidth: 560 }}>
        <Typography variant="h3" component="h1" sx={{ mb: 1 }}>
          {TITULO_ERROR}
        </Typography>
        <Typography sx={{ mb: 2.5 }}>
          {TEXTO_ERROR}
          {!enLaFlota && ' Si vuelve a pasar, regresa a «Mis vehículos».'}
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} useFlexGap sx={{ gap: 1.5 }}>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Recargar la página
          </Button>
          {!enLaFlota && (
            <Button component={Link} to="/vehiculos" variant="outlined">
              Ir a Mis vehículos
            </Button>
          )}
        </Stack>
      </Card>
    </AppShell>
  )
}
