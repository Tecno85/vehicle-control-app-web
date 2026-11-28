import Box from '@mui/material/Box'
import { formatearPesos } from '../features/vehiculos/vehiculo-formato.ts'

// Un valor en pesos: números del mismo ancho, para que los montos queden alineados, y sin
// partirse entre el «$» y el número.
export function Cifra({ valor }: { valor: number }) {
  return (
    <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums lining-nums', fontWeight: 700, whiteSpace: 'nowrap' }}>
      {formatearPesos(valor)}
    </Box>
  )
}
