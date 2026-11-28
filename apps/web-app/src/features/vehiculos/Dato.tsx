import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// Un par nombre y valor dentro de una lista <dl>. El nombre va como rótulo en mayúscula, en el
// gris de texto secundario: el amarillo no se lee como texto.
export function Dato({ nombre, children }: { nombre: string; children: ReactNode }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography component="dt" variant="overline" sx={{ display: 'block', color: 'text.secondary' }}>
        {nombre}
      </Typography>
      <Typography component="dd" sx={{ m: 0, fontWeight: 600, overflowWrap: 'anywhere' }}>
        {children}
      </Typography>
    </Box>
  )
}
