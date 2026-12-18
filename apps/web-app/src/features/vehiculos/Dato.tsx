import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// Un par nombre y valor dentro de una lista <dl>. El nombre va como rótulo en mayúscula, en el
// gris de texto secundario: el amarillo no se lee como texto. Desde el 18/12/2026 el valor va a 6 px
// del rótulo y con interlineado de 20 px, para que un valor partido en dos líneas («Conductor de
// ejemplo» a 360 px) no se vea separado (maqueta de los espacios, decisión de Ivan).
export function Dato({ nombre, children }: { nombre: string; children: ReactNode }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography component="dt" variant="overline" sx={{ display: 'block', color: 'text.secondary', mb: 0.75 }}>
        {nombre}
      </Typography>
      <Typography component="dd" sx={{ m: 0, fontWeight: 600, lineHeight: '1.25rem', overflowWrap: 'anywhere' }}>
        {children}
      </Typography>
    </Box>
  )
}
