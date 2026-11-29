import type { ReactNode } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Asiento } from '../../components/Bitacora.tsx'
import { StatusChip } from '../../components/StatusChip.tsx'
import type { Documento } from '../../types/documento.ts'
import { NOMBRE_ESTADO, NOMBRE_TIPO, textoVencimiento } from './documento-formato.ts'

interface AsientoDocumentoProps {
  documento: Documento
  // Los botones del asiento.
  children?: ReactNode
}

// Un documento en la bitácora: el tipo y su estado, el nombre y el vencimiento.
// Uno renovado lleva la etiqueta apagada, porque ya es historial.
export function AsientoDocumento({ documento, children }: AsientoDocumentoProps) {
  return (
    <Asiento>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
        <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', lineHeight: '1.5rem' }}>
          {NOMBRE_TIPO[documento.tipo]}
        </Typography>
        <StatusChip label={NOMBRE_ESTADO[documento.estado]} apagado={documento.estado === 'RENOVADO'} />
      </Stack>
      <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
        {documento.nombre}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {textoVencimiento(documento)}
      </Typography>
      {children}
    </Asiento>
  )
}
