import type { ReactNode } from 'react'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Asiento } from '../../components/Bitacora.tsx'
import { StatusChip } from '../../components/StatusChip.tsx'
import type { Documento } from '../../types/documento.ts'
import { NOMBRE_ESTADO, NOMBRE_TIPO, textoEstadoEnLista } from './documento-formato.ts'
import { EstadoConIcono } from './EstadoConIcono.tsx'

interface AsientoDocumentoProps {
  documento: Documento
  // Los botones del asiento.
  children?: ReactNode
}

// Un documento en la bitácora: el tipo, el nombre y su estado con el mismo ícono y la misma frase
// del detalle del vehículo, para que lo vencido se vea igual en todas partes (revisión visual de la
// sesión 27). Uno renovado ya es historial: lleva la etiqueta y el marcador apagados.
export function AsientoDocumento({ documento, children }: AsientoDocumentoProps) {
  const renovado = documento.estado === 'RENOVADO'
  return (
    <Asiento apagado={renovado} alerta={documento.estado === 'VENCIDO' || documento.estado === 'POR_VENCER'}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
        <Typography sx={{ fontWeight: 700, fontSize: '1.125rem', lineHeight: '1.5rem' }}>
          {NOMBRE_TIPO[documento.tipo]}
        </Typography>
        {renovado && <StatusChip label={NOMBRE_ESTADO.RENOVADO} apagado />}
      </Stack>
      <Typography variant="body2" sx={{ mt: 0.5, overflowWrap: 'anywhere' }}>
        {documento.nombre}
      </Typography>
      {renovado ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {textoEstadoEnLista(documento)}
        </Typography>
      ) : (
        <Typography component="div" sx={{ mt: 0.5 }}>
          <EstadoConIcono estado={documento.estado}>{textoEstadoEnLista(documento)}</EstadoConIcono>
        </Typography>
      )}
      {children}
    </Asiento>
  )
}
