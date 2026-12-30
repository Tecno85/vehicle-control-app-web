import type { ReactNode } from 'react'
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutlineOutlined'
import ErrorOutline from '@mui/icons-material/ErrorOutlineOutlined'
import Schedule from '@mui/icons-material/Schedule'
import Box from '@mui/material/Box'
import type { EstadoDocumento } from '../../types/documento.ts'

interface EstadoConIconoProps {
  // null: el vehículo no tiene ese documento.
  estado: EstadoDocumento | null
  children: ReactNode
}

// El estado de un documento en una frase, con un ícono que cambia de forma
// según el estado: el color no es lo único que distingue lo vencido. Lo vencido
// va en rojo y un poco más grueso, sin negrita, que en modo oscuro resaltaba demasiado
// (sesión 36); «Sin registrar» va en gris, sin ícono ni tono de alarma.
// El amarillo de ruta no se usa: nunca es texto.
export function EstadoConIcono({ estado, children }: EstadoConIconoProps) {
  const Icono = estado === 'VENCIDO' ? ErrorOutline : estado === 'POR_VENCER' ? Schedule : estado ? CheckCircleOutline : null
  const color = estado === 'VENCIDO' ? 'error.main' : estado ? 'text.primary' : 'text.secondary'
  return (
    <Box
      component="span"
      sx={{ display: 'inline-flex', alignItems: 'flex-start', gap: 0.75, color, fontWeight: estado === 'VENCIDO' ? 500 : 400 }}
    >
      {Icono && <Icono aria-hidden sx={{ fontSize: '1.25rem', mt: '1px', flexShrink: 0 }} />}
      <span>{children}</span>
    </Box>
  )
}
