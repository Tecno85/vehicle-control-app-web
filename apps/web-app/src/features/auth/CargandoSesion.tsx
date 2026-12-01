import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Typography from '@mui/material/Typography'
import { PantallaBienvenida } from '../../components/layout/PantallaBienvenida.tsx'

// Se ve un instante al abrir la página, mientras se comprueba si hay sesión. Si el servidor no
// responde, la página de ingreso muestra el aviso con «Reintentar».
export function CargandoSesion() {
  return (
    <PantallaBienvenida>
      <Box role="status" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, py: 2 }}>
        <CircularProgress size={28} aria-hidden />
        <Typography>Comprobando tu sesión…</Typography>
      </Box>
    </PantallaBienvenida>
  )
}
