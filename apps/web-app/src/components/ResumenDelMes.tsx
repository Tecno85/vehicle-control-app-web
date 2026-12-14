import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { formatearFecha, mesDe, nombreMes } from '../utils/fechas.ts'
import { contar, formatearPesos } from '../utils/formato.ts'
import { visualmenteOculto } from './visualmente-oculto.ts'

interface ResumenDelMesProps {
  etiquetaMes: string
  cantidad: number
  // Cómo se nombra cada registro: «ingreso» e «ingresos», «gasto» y «gastos».
  singular: string
  plural: string
  total: number
  // La frase cuando el mes no tiene registros.
  vacio: string
  // Las fechas de todos los registros del vehículo, de cualquier mes.
  fechas: string[]
  // Lleva la lista a otro mes («2026-11»).
  onVerMes: (mes: string) => void
}

// El resumen del mes de una lista de registros, en una sola región de estado: al cambiar de mes,
// el lector de pantalla lee la frase completa («Noviembre de 2026: 2 ingresos · $ 100.000»). A la
// vista, el total va en grande en su propia línea; el separador «·» solo lo oye el lector. Mide
// 24 px, como la placa del título, para guardar proporción con el resto (decisión de Ivan del
// 6/12/2026).
export function ResumenDelMes({ etiquetaMes, cantidad, singular, plural, total, vacio, fechas, onVerMes }: ResumenDelMesProps) {
  // Un mes vacío no debe parecer un vehículo sin registros: el 1.º de cada mes todo saldría en cero.
  // Si hay registros en otros meses, dice cuántos y ofrece ir al mes del más reciente (revisión
  // visual de la sesión 27).
  const masReciente = cantidad === 0 && fechas.length > 0 ? fechas.reduce((a, b) => (b > a ? b : a)) : null
  const otrosMeses = new Set(fechas.map(mesDe)).size === 1 ? 'otro mes' : 'otros meses'
  return (
    <>
      <Typography role="status" component="div" color="text.secondary" sx={{ position: 'relative', mt: 0.5 }}>
        {cantidad === 0 ? (
          <>
            {vacio}
            {masReciente && (
              <Box component="span" sx={{ display: 'block', mt: 1.5, typography: 'body2' }}>
                {' '}Hay {contar(fechas.length, singular, plural)} en {otrosMeses}. El más reciente es del{' '}
                {formatearFecha(masReciente)}.
              </Box>
            )}
          </>
        ) : (
          <>
            {etiquetaMes}: {contar(cantidad, singular, plural)}
            <Box component="span" sx={visualmenteOculto}>
              {' · '}
            </Box>
            <Box
              component="span"
              sx={{
                display: 'block',
                color: 'text.primary',
                fontWeight: 700,
                fontSize: '1.5rem',
                lineHeight: '2rem',
                whiteSpace: 'nowrap',
              }}
            >
              {formatearPesos(total)}
            </Box>
          </>
        )}
      </Typography>
      {masReciente && (
        <Button variant="outlined" onClick={() => onVerMes(mesDe(masReciente))} sx={{ mt: 1.5 }}>
          Ver {nombreMes(mesDe(masReciente))}
        </Button>
      )}
    </>
  )
}
