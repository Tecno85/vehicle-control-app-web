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

const SIGNO_ALERTA = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="6.6" y="2.6" width="2.8" height="7" rx="1.4"/><circle cx="8" cy="12.6" r="1.5"/></svg>',
)

// Un asiento de la bitácora. El marcador usa borde y no sombra, para que se vea también cuando
// Windows fuerza sus propios colores. Uno apagado (un documento renovado, que ya es historial)
// lleva el marcador hueco, con borde discontinuo gris, como su etiqueta; el relleno del color de la
// tarjeta tapa la línea de ruta que pasa por detrás. Uno con alerta (un documento vencido o por
// vencer) lleva un signo de alerta dibujado en tinta oscura dentro del marcador, para que no se
// distinga solo por el texto (F5 de la maqueta de los últimos ajustes, decisión de Ivan del
// 18/12/2026). Es decorativo: el estado va escrito en el asiento.
export function Asiento({ children, apagado = false, alerta = false }: { children: ReactNode; apagado?: boolean; alerta?: boolean }) {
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
        ...(alerta && {
          '&::after': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 20,
            width: 20,
            height: 20,
            // La tinta oscura que va encima del amarillo, recortada con la forma del signo.
            bgcolor: 'primary.contrastText',
            mask: `url("data:image/svg+xml,${SIGNO_ALERTA}") center / 14px no-repeat`,
          },
        }),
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
