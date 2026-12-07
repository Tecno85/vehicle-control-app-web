import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { BrowserRouter } from 'react-router'
import { AppRoutes } from './app/routes/AppRoutes.tsx'
import { AtraparError, TEXTO_ERROR, TITULO_ERROR } from './components/AtraparError.tsx'
import { PantallaBienvenida } from './components/layout/PantallaBienvenida.tsx'
import { AccesoProvider } from './features/auth/AccesoProvider.tsx'

// El respaldo, por si falla algo fuera de las páginas con sesión, como la de ingreso o el
// encabezado del aviso de RutaProtegida: el aviso va en la pantalla de bienvenida (opción B de
// la maqueta, decisión de Ivan del 7/12/2026).
function App() {
  return (
    <AtraparError aviso={<AvisoDeError />}>
      <BrowserRouter>
        <AccesoProvider>
          <AppRoutes />
        </AccesoProvider>
      </BrowserRouter>
    </AtraparError>
  )
}

function AvisoDeError() {
  return (
    <PantallaBienvenida>
      <title>Algo falló · Control Vehicular</title>
      <Typography variant="h2" component="h1" sx={{ textWrap: 'balance', mb: 2.5, typography: { xs: 'h4', sm: 'h2' } }}>
        {TITULO_ERROR}
      </Typography>
      <Typography sx={{ mb: 2.5 }}>{TEXTO_ERROR}</Typography>
      <Button variant="contained" size="large" fullWidth onClick={() => window.location.reload()}>
        Recargar la página
      </Button>
    </PantallaBienvenida>
  )
}

export default App
