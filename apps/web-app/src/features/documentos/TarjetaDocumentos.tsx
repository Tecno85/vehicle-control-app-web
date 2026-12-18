import type { ReactNode } from 'react'
import AddOutlined from '@mui/icons-material/AddOutlined'
import AutorenewOutlined from '@mui/icons-material/AutorenewOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { SectionCard } from '../../components/SectionCard.tsx'
import type { Documento, DocumentosActuales, TipoDocumento } from '../../types/documento.ts'
import { EstadoConIcono } from './EstadoConIcono.tsx'
import { NOMBRE_TIPO, textoEstadoActual } from './documento-formato.ts'

// Lo que lleva la navegación a la página de documentos al pulsar «Renovar» o «Registrar».
export interface EstadoRenovar {
  tipo: TipoDocumento
}

const TIPOS: TipoDocumento[] = ['SOAT', 'TECNOMECANICA']

// Lo que pide hacer cada tipo en un vehículo activo: renovar el vencido o por vencer, o registrar
// el que falta. Lleva a la página de documentos con el tipo ya elegido (revisión de la sesión 27).
function accionDe(documento: Documento | null): { texto: string; icono: ReactNode } | null {
  if (!documento) return { texto: 'Registrar', icono: <AddOutlined /> }
  if (documento.estado === 'VENCIDO' || documento.estado === 'POR_VENCER') return { texto: 'Renovar', icono: <AutorenewOutlined /> }
  return null
}

// La zona de documentos del detalle (pantallas 11 y 12 de la evidencia de
// sesión 3): cómo están el SOAT y la tecnomecánica más recientes. Los anteriores
// y editar están en la página de documentos.
interface TarjetaDocumentosProps {
  documentos: DocumentosActuales
  vehiculoId: number
  // Un vehículo desactivado no recibe documentos nuevos: no ofrece renovar ni registrar.
  activo: boolean
}

export function TarjetaDocumentos({ documentos, vehiculoId, activo }: TarjetaDocumentosProps) {
  return (
    <SectionCard title="Documentos">
      <Box component="dl" sx={{ m: 0 }}>
        {TIPOS.map((tipo) => {
          const documento = documentos[tipo]
          const accion = activo ? accionDe(documento) : null
          return (
            <Box
              key={tipo}
              sx={{ py: 1.5, borderTop: 1, borderColor: 'divider', '&:first-of-type': { pt: 0, borderTop: 0 }, '&:last-of-type': { pb: 0 } }}
            >
              <Typography component="dt" sx={{ fontWeight: 700 }}>
                {NOMBRE_TIPO[tipo]}
              </Typography>
              <Box component="dd" sx={{ m: 0, mt: 0.25 }}>
                {documento && (
                  <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
                    {documento.nombre}
                  </Typography>
                )}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 1, mt: 0.25 }}>
                  <Typography component="p">
                    <EstadoConIcono estado={documento?.estado ?? null}>{textoEstadoActual(documento)}</EstadoConIcono>
                  </Typography>
                  {accion && (
                    <Button
                      component={Link}
                      to={`/vehiculos/${vehiculoId}/documentos`}
                      state={{ tipo } satisfies EstadoRenovar}
                      size="small"
                      startIcon={accion.icono}
                      aria-label={`${accion.texto} ${tipo === 'SOAT' ? 'el SOAT' : 'la tecnomecánica'}`}
                      sx={{ ml: 'auto', mr: -1.5 }}
                    >
                      {accion.texto}
                    </Button>
                  )}
                </Box>
              </Box>
            </Box>
          )
        })}
      </Box>
    </SectionCard>
  )
}
