import { useId } from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import { TODOS_LOS_MESES, nombreMes } from '../utils/fechas.ts'

interface FiltroMesProps {
  mes: string
  // Las opciones, sin «Todos los meses», que siempre va primero.
  meses: string[]
  onCambiar: (mes: string) => void
}

// El filtro «Mes» de una lista de registros, dentro de <search>: así el lector de pantalla lo
// anuncia como una búsqueda. Es una lista nativa, que el celular abre con su propio selector.
export function FiltroMes({ mes, meses, onCambiar }: FiltroMesProps) {
  const id = useId()
  return (
    <Box component="search" sx={{ width: { xs: '100%', sm: 240 }, flexShrink: 0 }}>
      <TextField
        select
        id={id}
        label="Mes"
        value={mes}
        onChange={(e) => onCambiar(e.target.value)}
        fullWidth
        slotProps={{ select: { native: true } }}
      >
        <option value={TODOS_LOS_MESES}>Todos los meses</option>
        {meses.map((opcion) => (
          <option key={opcion} value={opcion}>
            {nombreMes(opcion, true)}
          </option>
        ))}
      </TextField>
    </Box>
  )
}
