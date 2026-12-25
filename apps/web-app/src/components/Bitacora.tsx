import { useId, useState, type ReactNode } from 'react'
import ExpandMore from '@mui/icons-material/ExpandMore'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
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
// Compacto, para las filas cortas de los ingresos y los gastos.
export function Asiento({ children, apagado = false, alerta = false, compacto = false }: { children: ReactNode; apagado?: boolean; alerta?: boolean; compacto?: boolean }) {
  const arriba = compacto ? 12 : 20
  return (
    <Box
      component="li"
      sx={(theme) => ({
        position: 'relative',
        py: compacto ? 1.25 : 2.25,
        pl: 4.5,
        borderBottom: 1,
        borderColor: 'divider',
        '&:last-of-type': { borderBottom: 0 },
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: arriba,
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
            top: arriba,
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

interface AsientoPlegableProps {
  fecha: string
  valor: string
  // Lo que siempre se ve debajo de la fecha y el valor.
  children: ReactNode
  // Los botones que aparecen al abrir la fila; sin ellos, la fila no se abre.
  acciones?: ReactNode
}

// Un ingreso o un gasto en una fila corta: un mes completo ocupaba unas ocho pantallas del celular,
// en parte porque cada fila repetía «Editar» y «Eliminar». Al tocar la fila aparecen sus botones (L1 y
// L2, opción A, de la maqueta del 25/12/2026, sesión 32). El botón es la línea de la fecha y el valor,
// pero responde en toda la fila.
export function AsientoPlegable({ fecha, valor, children, acciones }: AsientoPlegableProps) {
  const [abierto, setAbierto] = useState(false)
  const idAcciones = useId()
  // Si no caben en una línea (una cifra muy larga o la fecha completa), el valor baja.
  const cabeza = (
    <Box
      component="span"
      sx={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', columnGap: 2 }}
    >
      <Typography component="span" sx={{ fontWeight: 700, fontSize: '1.125rem', lineHeight: '1.5rem' }}>
        {fecha}
      </Typography>{' '}
      <Typography component="span" sx={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: '1.5rem', whiteSpace: 'nowrap' }}>
        {valor}
      </Typography>
    </Box>
  )
  return (
    <Asiento compacto>
      {acciones ? (
        <ButtonBase
          disableRipple
          aria-expanded={abierto}
          aria-controls={abierto ? idAcciones : undefined}
          onClick={() => setAbierto((anterior) => !anterior)}
          sx={{
            // Sin posición propia, para que ::after cubra toda la fila y no solo esta línea.
            position: 'static',
            display: 'flex',
            width: '100%',
            gap: 1,
            font: 'inherit',
            textAlign: 'left',
            borderRadius: 1,
            '&::after': { content: '""', position: 'absolute', inset: 0 },
          }}
        >
          {cabeza}
          <ExpandMore
            aria-hidden
            sx={{
              color: 'text.secondary',
              transform: abierto ? 'rotate(180deg)' : 'none',
              '@media (prefers-reduced-motion: no-preference)': { transition: 'transform 150ms ease-out' },
            }}
          />
        </ButtonBase>
      ) : (
        cabeza
      )}
      {/* El margen deja libre la columna de la flecha. */}
      <Box sx={{ pr: acciones ? 4 : 0 }}>{children}</Box>
      {/* Por encima de la zona que abre la fila. El margen negativo alinea el ícono con el texto. */}
      {abierto && (
        <Stack id={idAcciones} direction="row" sx={{ position: 'relative', zIndex: 1, width: 'fit-content', gap: 1, mt: 0.5, ml: -1.5, flexWrap: 'wrap' }}>
          {acciones}
        </Stack>
      )}
    </Asiento>
  )
}
