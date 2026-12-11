import type { ReactNode } from 'react'
import Typography from '@mui/material/Typography'
import { Asiento, CabezaAsiento } from '../../components/Bitacora.tsx'
import type { Gasto } from '../../types/gasto.ts'
import { formatearFechaConDia } from '../../utils/fechas.ts'
import { formatearPesos } from '../../utils/formato.ts'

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
      <CabezaAsiento fecha={formatearFechaConDia(gasto.fecha, conAno)} valor={formatearPesos(gasto.valor)} />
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
