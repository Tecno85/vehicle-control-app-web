import Box from '@mui/material/Box'
import { formatearPesos } from '../features/vehiculos/vehiculo-formato.ts'
import { visualmenteOculto } from './visualmente-oculto.ts'

// Un valor en pesos: números del mismo ancho, para que los montos queden alineados, y sin
// partirse entre el «$» y el número.
export function Cifra({ valor }: { valor: number }) {
  return (
    <Box
      component="span"
      sx={{ position: 'relative', fontVariantNumeric: 'tabular-nums lining-nums', fontWeight: 700, whiteSpace: 'nowrap' }}
    >
      {valor < 0 ? <Negativo valor={valor} /> : formatearPesos(valor)}
    </Box>
  )
}

// Un valor negativo, como un neto del mes con más gastos que ingresos: el signo menos va
// escrito, no solo en color. Se ve «−$ 95.000», con el signo menos tipográfico, más visible
// que el guion; el lector de pantalla oye «menos $ 95.000».
function Negativo({ valor }: { valor: number }) {
  return (
    <>
      <span aria-hidden="true">−</span>
      <Box component="span" sx={visualmenteOculto}>
        menos{' '}
      </Box>
      {formatearPesos(-valor)}
    </>
  )
}
