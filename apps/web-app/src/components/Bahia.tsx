import Box from '@mui/material/Box'
import { imagenesVehiculo } from '../assets/marca/imagenes.ts'
import type { Vehiculo } from '../types/vehiculo.ts'

interface BahiaProps {
  vehiculo: Pick<Vehiculo, 'tipo' | 'activo'>
  // En la ficha del detalle es un recuadro; en las tarjetas de la flota ocupa todo el ancho de arriba.
  ficha?: boolean
}

// El carro del tipo en su espacio de parqueo, con las dos líneas a los lados. Si el vehículo está
// desactivado, el carro se ve en gris. Es decorativo: el tipo y el estado están escritos al lado.
export function Bahia({ vehiculo, ficha = false }: BahiaProps) {
  return (
    <Box
      aria-hidden
      sx={(theme) => ({
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        overflow: 'hidden',
        bgcolor: (theme.vars || theme).palette.bay,
        ...(ficha
          ? { width: { xs: '100%', sm: 200 }, height: 120, flexShrink: 0, borderRadius: '10px', border: 1, borderColor: 'divider' }
          : { height: 112, borderBottom: 1, borderColor: 'divider' }),
        '&::before, &::after': {
          content: '""',
          position: 'absolute',
          top: 18,
          bottom: 0,
          width: 2,
          bgcolor: (theme.vars || theme).palette.inputBorder,
          opacity: 0.35,
        },
        '&::before': { left: '22%' },
        '&::after': { right: '22%' },
      })}
    >
      <Box
        component="img"
        {...imagenesVehiculo[vehiculo.tipo]}
        alt=""
        sx={{
          position: 'relative',
          width: 138,
          height: 'auto',
          mb: 1.5,
          filter: `${vehiculo.activo ? '' : 'grayscale(1) '}drop-shadow(0 7px 4px rgba(0, 0, 0, 0.22))`,
          opacity: vehiculo.activo ? 1 : 0.7,
        }}
      />
    </Box>
  )
}
