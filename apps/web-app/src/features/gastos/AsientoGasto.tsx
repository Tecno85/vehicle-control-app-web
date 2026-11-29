import type { ReactNode } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Asiento } from '../../components/Bitacora.tsx'
import type { Gasto } from '../../types/gasto.ts'
import { formatearFechaConDia } from '../../utils/fechas.ts'
import { formatearPesos } from '../vehiculos/vehiculo-formato.ts'

interface AsientoGastoProps {
  gasto: Gasto
  // Con el año, cuando la lista muestra todos los meses.
  conAno: boolean
  // Los botones del asiento; la guía visual lo muestra sin ellos.
  children?: ReactNode
}

// Un gasto en la bitácora: la fecha, el monto, la categoría y la descripción.
export function AsientoGasto({ gasto, conAno, children }: AsientoGastoProps) {
  return (
    <Asiento>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'baseline', gap: 2 }}>
        <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', lineHeight: '1.5rem' }}>
          {formatearFechaConDia(gasto.fecha, conAno)}
        </Typography>
        <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', lineHeight: '1.5rem', whiteSpace: 'nowrap' }}>
          {formatearPesos(gasto.valor)}
        </Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
        {gasto.categoria.nombre}
        {!gasto.categoria.activo && ' (desactivada)'}
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
        {gasto.descripcion}
      </Typography>
      {children}
    </Asiento>
  )
}
