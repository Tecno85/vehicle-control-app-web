import type { ReactNode } from 'react'
import Box from '@mui/material/Box'

// La lista como bitácora: una línea de ruta discontinua a la izquierda y un marcador amarillo con
// borde de tinta en cada asiento. La línea y los marcadores son decorativos: el amarillo sobre el
// papel no llega a 3:1 y no informa nada que no esté escrito.
export function Bitacora({ children }: { children: ReactNode }) {
  return (
    <Box
      component="ul"
      sx={(theme) => ({
        position: 'relative',
        listStyle: 'none',
        p: 0,
        m: 0,
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 8.5,
          top: 26,
          bottom: 26,
          width: 3,
          backgroundImage: `repeating-linear-gradient(180deg, ${(theme.vars || theme).palette.primary.main} 0 14px, transparent 14px 24px)`,
        },
      })}
    >
      {children}
    </Box>
  )
}

// Un asiento de la bitácora. El marcador usa borde y no sombra, para que se vea también cuando
// Windows fuerza sus propios colores.
export function Asiento({ children }: { children: ReactNode }) {
  return (
    <Box
      component="li"
      sx={{
        position: 'relative',
        py: 2.25,
        pl: 4.5,
        borderBottom: 1,
        borderColor: 'divider',
        '&:last-of-type': { borderBottom: 0 },
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: 20,
          width: 20,
          height: 20,
          borderRadius: '50%',
          bgcolor: 'primary.main',
          border: '2px solid',
          borderColor: 'text.primary',
        },
      }}
    >
      {children}
    </Box>
  )
}
