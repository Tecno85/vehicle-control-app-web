import type { ReactNode } from 'react'
import Typography from '@mui/material/Typography'
import { AsientoPlegable } from '../../components/Bitacora.tsx'
import type { Gasto } from '../../types/gasto.ts'
import { fechaEnLista } from '../../utils/fechas.ts'
import { formatearPesos } from '../../utils/formato.ts'

interface AsientoGastoProps {
  gasto: Gasto
  // La lista muestra todos los meses: la fecha va completa.
  todosLosMeses: boolean
  // Los botones que aparecen al abrir la fila.
  acciones?: ReactNode
}

// Un gasto en la bitácora: la fecha, el monto, la categoría y la descripción.
export function AsientoGasto({ gasto, todosLosMeses, acciones }: AsientoGastoProps) {
  return (
    <AsientoPlegable fecha={fechaEnLista(gasto.fecha, todosLosMeses)} valor={formatearPesos(gasto.valor)} acciones={acciones}>
      <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
        {gasto.categoria.nombre}
        {!gasto.categoria.activo && ' (desactivada)'}
      </Typography>
      <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
        {gasto.descripcion}
      </Typography>
    </AsientoPlegable>
  )
}
