import { useEffect } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { keyframes, useColorScheme } from '@mui/material/styles'
import { CarroEnRuta, Cargando } from '../../components/EstadoDeCarga.tsx'
import { PantallaBienvenida } from '../../components/layout/PantallaBienvenida.tsx'
import { darkColors, lightColors } from '../../theme/colors.ts'
import { ES_ANDROID } from '../../utils/es-android.ts'
import { useAcceso } from './acceso-context.ts'

const COMPROBANDO = 'Comprobando tu sesión…'

// El tamaño del carro quieto que dibuja cada navegador antes de que cargue la app: en Edge es bastante
// más pequeño. Son aproximados, por lo que vio Ivan en su celular (sesión 34).
const TAMANO_INICIAL = /EdgA/.test(navigator.userAgent) ? 1 : 2.05

const aparecer = keyframes`
  from { opacity: 0; }
`

// Se ve un instante al abrir la página, mientras se comprueba si hay sesión. Si el servidor no
// responde, se insiste unos segundos y después la página de ingreso ofrece «Reintentar».
export function CargandoSesion() {
  const { tardando } = useAcceso()
  // Abierta desde el ícono, en su propia ventana.
  if (ES_ANDROID && window.matchMedia('(display-mode: standalone)').matches) return <Apertura tardando={tardando} />
  return (
    <PantallaBienvenida>
      <Cargando texto={COMPROBANDO} tardando={tardando} centrado />
    </PantallaBienvenida>
  )
}

// Al abrir la app desde el ícono, Android muestra primero el carrito quieto sobre la tinta. Esta
// pantalla lo repite en el mismo lugar, lo pone a andar y lo hace crecer, para que las dos se sientan como una sola
// (opción B de la maqueta del 28/12/2026, sesión 34).
function Apertura({ tardando }: { tardando: boolean }) {
  const { mode, systemMode } = useColorScheme()
  const modo = mode === 'system' ? systemMode : mode

  // La barra de arriba del celular también va de tinta. AppTheme la pinta con el papel de cada modo, y su
  // efecto corre antes que este; por eso depende también del modo.
  useEffect(() => {
    const pintar = (color: string) =>
      document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', color))
    pintar(lightColors.ink)
    return () => pintar(modo === 'dark' ? darkColors.paper : lightColors.paper)
  }, [modo])

  return (
    <Box
      component="main"
      sx={{ position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', bgcolor: lightColors.ink, color: darkColors.ink }}
    >
      <title>Control Vehicular</title>
      <CarroEnRuta apertura={TAMANO_INICIAL} />
      <Box
        role="status"
        sx={{
          position: 'absolute',
          insetInline: 24,
          top: 'calc(50% + 88px)',
          textAlign: 'center',
          '@media (prefers-reduced-motion: no-preference)': { animation: `${aparecer} 0.4s 0.2s ease-out backwards` },
        }}
      >
        {tardando ? (
          <>
            <Typography sx={{ fontWeight: 600 }}>El servidor está despertando</Typography>
            <Typography>Puede tardar unos segundos. No tienes que hacer nada.</Typography>
          </>
        ) : (
          <Typography>{COMPROBANDO}</Typography>
        )}
      </Box>
    </Box>
  )
}
