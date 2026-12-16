import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

interface EmptyStateProps {
  title: string
  description: string
  // Una acción opcional debajo del texto, como «Ir a Mis vehículos».
  children?: ReactNode
}

// Mensaje para una sección sin datos, en un recuadro del color de la «bahía».
export function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <Box sx={(theme) => ({ bgcolor: (theme.vars || theme).palette.bay, borderRadius: '10px', p: 2 })}>
      <Typography component="p" variant="subtitle2" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {description}
      </Typography>
      {children}
    </Box>
  )
}
