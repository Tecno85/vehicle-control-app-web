import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import { imagenBienvenida } from '../../assets/marca/imagenes.ts'
import { ColorModeToggle } from './ColorModeToggle.tsx'

// Estructura del ingreso y de la comprobación de sesión, con el estilo «Bitácora de ruta»: arriba
// el nombre y los carros, que se apoyan en una vía oscura con la línea amarilla discontinua, y
// montada sobre la vía, la tarjeta como un tiquete. Las medidas son las de la maqueta, en el
// celular y desde 600 px.
export function PantallaBienvenida({ children }: { children: ReactNode }) {
  return (
    <>
      <Box
        component="header"
        sx={{ position: 'relative', textAlign: 'center', pt: { xs: 3.5, sm: 5 }, px: { xs: 2.5, sm: 3 } }}
      >
        <Box sx={{ position: 'absolute', top: { xs: 12, sm: 20 }, right: { xs: 12, sm: 24 } }}>
          <ColorModeToggle />
        </Box>
        <Typography
          component="p"
          sx={{ fontSize: { xs: '1.5rem', sm: '1.875rem' }, lineHeight: { xs: '1.875rem', sm: '2.25rem' }, fontWeight: 700 }}
        >
          Control Vehicular
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5, mx: 'auto', maxWidth: '28em', typography: { xs: 'body2', sm: 'body1' } }}>
          Organiza la información de tus vehículos en un solo lugar.
        </Typography>
        {/* Decorativo: el nombre de la app está escrito arriba. Es lo más grande de la pantalla al
            abrirla, por eso se pide primero. Con position: relative queda por encima de la vía. */}
        <Box
          component="img"
          {...imagenBienvenida}
          alt=""
          fetchPriority="high"
          sx={{
            position: 'relative',
            zIndex: 1,
            display: 'block',
            width: { xs: 220, sm: 300 },
            height: 'auto',
            mx: 'auto',
            mt: { xs: 2, sm: 2.5 },
            mb: { xs: '-22px', sm: '-30px' },
            filter: 'drop-shadow(0 10px 6px rgba(0, 0, 0, 0.25))',
          }}
        />
      </Box>
      {/* La vía: solo decoración. */}
      <Box
        aria-hidden
        sx={(theme) => ({
          position: 'relative',
          height: { xs: 56, sm: 72 },
          bgcolor: (theme.vars || theme).palette.road,
          '&::after': {
            content: '""',
            position: 'absolute',
            insetInline: 0,
            top: '50%',
            height: 4,
            mt: '2px',
            backgroundImage: `repeating-linear-gradient(90deg, ${(theme.vars || theme).palette.primary.main} 0 40px, transparent 40px 68px)`,
          },
        })}
      />
      {/* Con position: relative, la tarjeta queda por encima de la vía. */}
      <Box component="main" sx={{ position: 'relative', zIndex: 2, mt: '-20px', px: { xs: 2, sm: 3 }, pb: { xs: 4, sm: 6 } }}>
        <Card sx={{ maxWidth: 440, mx: 'auto', pt: { xs: 2.5, sm: 3.5 }, px: { xs: 2.5, sm: 4 }, pb: { xs: 3, sm: 4 } }}>
          {children}
        </Card>
      </Box>
    </>
  )
}

// El corte del tiquete: una línea discontinua de borde a borde de la tarjeta, con una muesca del
// color del papel en cada lado. Es decorativo.
export function CorteTiquete() {
  return (
    <Box
      aria-hidden
      sx={(theme) => ({
        position: 'relative',
        borderTop: '2px dashed',
        borderColor: 'divider',
        mt: { xs: 2, sm: 2.5 },
        mb: { xs: 2.5, sm: 3 },
        mx: { xs: -2.5, sm: -4 },
        '&::before, &::after': {
          content: '""',
          position: 'absolute',
          top: -12,
          width: 22,
          height: 22,
          borderRadius: '50%',
          bgcolor: (theme.vars || theme).palette.background.default,
        },
        '&::before': { left: -12 },
        '&::after': { right: -12 },
      })}
    />
  )
}
