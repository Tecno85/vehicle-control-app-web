import Box from '@mui/material/Box'
import type { TipoVehiculo } from '../types/vehiculo.ts'
import { PuntoTipo } from './Placa.tsx'

interface StatusChipProps {
  label: string
  // El punto del tipo de vehículo, como en la placa.
  punto?: TipoVehiculo
  // Un estado apagado, como un vehículo desactivado: sin fondo y con borde discontinuo.
  apagado?: boolean
}

// Etiqueta de tipo o de estado. El texto va siempre en tinta o en gris: el color no es lo único
// que distingue una etiqueta de otra.
export function StatusChip({ label, punto, apagado = false }: StatusChipProps) {
  return (
    <Box
      component="span"
      sx={(theme) => ({
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.75,
        borderRadius: 999,
        px: 1.25,
        py: '2px',
        fontSize: '0.8125rem',
        lineHeight: '1.25rem',
        fontWeight: 600,
        ...(apagado
          ? { border: '1px dashed', borderColor: (theme.vars || theme).palette.inputBorder, color: 'text.secondary' }
          : { bgcolor: (theme.vars || theme).palette.chip, color: 'text.primary' }),
      })}
    >
      {punto && <PuntoTipo tipo={punto} tamano={8} />}
      {label}
    </Box>
  )
}
