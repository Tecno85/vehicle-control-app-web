import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { contar, formatearPesos } from '../features/vehiculos/vehiculo-formato.ts'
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
}

// El resumen del mes de una lista de registros, en una sola región de estado: al cambiar de mes,
// el lector de pantalla lee la frase completa («Noviembre de 2026: 2 ingresos · $ 100.000»). A la
// vista, el total va en grande en su propia línea; el separador «·» solo lo oye el lector.
export function ResumenDelMes({ etiquetaMes, cantidad, singular, plural, total, vacio }: ResumenDelMesProps) {
  return (
    <Typography role="status" component="div" color="text.secondary" sx={{ position: 'relative', mt: 0.5 }}>
      {cantidad === 0 ? (
        vacio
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
              fontSize: { xs: '1.875rem', sm: '2.25rem' },
              lineHeight: { xs: '2.25rem', sm: '2.75rem' },
              whiteSpace: 'nowrap',
            }}
          >
            {formatearPesos(total)}
          </Box>
        </>
      )}
    </Typography>
  )
}
