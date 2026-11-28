import type { ReactNode } from 'react'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'

interface SectionCardProps {
  title: string
  children: ReactNode
}

// Tarjeta con su título de sección, como «Datos del vehículo» y «Registros».
export function SectionCard({ title, children }: SectionCardProps) {
  return (
    <Card component="section" sx={{ p: { xs: 2, sm: 2.5 } }}>
      <Typography component="h2" variant="h3" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Card>
  )
}
