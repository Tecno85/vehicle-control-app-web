import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { SectionCard } from '../../components/SectionCard.tsx'
import type { DocumentosActuales, TipoDocumento } from '../../types/documento.ts'
import { EstadoConIcono } from './EstadoConIcono.tsx'
import { NOMBRE_TIPO, textoEstadoActual } from './documento-formato.ts'

const TIPOS: TipoDocumento[] = ['SOAT', 'TECNOMECANICA']

// La zona de documentos del detalle (pantallas 11 y 12 de la evidencia de
// sesión 3): cómo están el SOAT y la tecnomecánica más recientes. Los anteriores
// y los botones para registrar o editar están en la página de documentos.
export function TarjetaDocumentos({ documentos }: { documentos: DocumentosActuales }) {
  return (
    <SectionCard title="Documentos">
      <Box component="dl" sx={{ m: 0 }}>
        {TIPOS.map((tipo) => {
          const documento = documentos[tipo]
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
                <Typography component="p" sx={{ mt: 0.25 }}>
                  <EstadoConIcono estado={documento?.estado ?? null}>{textoEstadoActual(documento)}</EstadoConIcono>
                </Typography>
              </Box>
            </Box>
          )
        })}
      </Box>
    </SectionCard>
  )
}
