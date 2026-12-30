import type { ReactNode } from 'react'
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutlineOutlined'
import ErrorOutline from '@mui/icons-material/ErrorOutlineOutlined'
import Schedule from '@mui/icons-material/Schedule'
import Box from '@mui/material/Box'
import type { Documento } from '../../types/documento.ts'
import { colorEstado } from './documento-formato.ts'

interface EstadoConIconoProps {
  // null: el vehículo no tiene ese documento.
  documento: Pick<Documento, 'estado' | 'dias'> | null
  children: ReactNode
}

// El estado de un documento en una frase, con un ícono que cambia de forma
// según el estado: el color no es lo único que distingue un estado de otro.
// Lo vencido va en rojo y un poco más grueso, sin negrita, que en modo oscuro resaltaba demasiado
// (sesión 36); «Sin registrar» va en gris, sin ícono ni tono de alarma.
// El amarillo de ruta no se usa: nunca es texto.
export function EstadoConIcono({ documento, children }: EstadoConIconoProps) {
  const estado = documento?.estado
  const Icono = estado === 'VENCIDO' ? ErrorOutline : estado === 'POR_VENCER' ? Schedule : estado ? CheckCircleOutline : null
  return (
    <Box
      component="span"
      sx={{ display: 'inline-flex', alignItems: 'flex-start', gap: 0.75, color: colorEstado(documento), fontWeight: estado === 'VENCIDO' ? 500 : 400 }}
    >
      {Icono && <Icono aria-hidden sx={{ fontSize: '1.25rem', mt: '1px', flexShrink: 0 }} />}
      <span>{children}</span>
    </Box>
  )
}
