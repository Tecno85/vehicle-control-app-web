import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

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
// Windows fuerza sus propios colores. Uno apagado (un documento renovado, que ya es historial)
// lleva el marcador hueco, con borde discontinuo gris, como su etiqueta; el relleno del color de la
// tarjeta tapa la línea de ruta que pasa por detrás.
export function Asiento({ children, apagado = false }: { children: ReactNode; apagado?: boolean }) {
  return (
    <Box
      component="li"
      sx={(theme) => ({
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
          border: '2px solid',
          ...(apagado
            ? { bgcolor: (theme.vars || theme).palette.background.paper, borderStyle: 'dashed', borderColor: 'text.secondary' }
            : { bgcolor: 'primary.main', borderColor: 'text.primary' }),
        },
      })}
    >
      {children}
    </Box>
  )
}

// La fecha y el valor de un asiento. En el celular, el valor va debajo de la fecha: lado a lado,
// la fecha se partía en dos líneas casi siempre y el valor más alto se salía a 320 px (maqueta 7
// de la sesión 27, opción B). Desde 600 px van en la misma línea.
export function CabezaAsiento({ fecha, valor }: { fecha: string; valor: string }) {
  return (
    <Stack
      sx={{
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'baseline' },
        columnGap: 2,
        rowGap: 0.25,
      }}
    >
      <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', lineHeight: '1.5rem' }}>{fecha}</Typography>
      <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: '1.5rem', whiteSpace: 'nowrap' }}>{valor}</Typography>
    </Stack>
  )
}
