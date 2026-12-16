import type { ReactNode } from 'react'
import Typography from '@mui/material/Typography'

// El título de una página con la placa del vehículo («Ingresos de XYZ789», «Editar XYZ789»): si no
// cabe en una línea, la placa baja entera a la siguiente.
export function TituloConPlaca({ id, mb = 0, children }: { id?: string; mb?: number; children: ReactNode }) {
  return (
    <Typography
      variant="h1"
      id={id}
      sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1.75, rowGap: 1, mb }}
    >
      {children}
    </Typography>
  )
}
