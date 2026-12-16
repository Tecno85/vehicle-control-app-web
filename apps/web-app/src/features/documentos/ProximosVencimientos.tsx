import { useId } from 'react'
import ButtonBase from '@mui/material/ButtonBase'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { IndicadorEnlace } from '../../components/IndicadorEnlace.tsx'
import { Placa } from '../../components/Placa.tsx'
import type { Vencimiento } from '../../types/documento.ts'
import type { TipoVehiculo } from '../../types/vehiculo.ts'
import { EstadoConIcono } from './EstadoConIcono.tsx'
import { NOMBRE_TIPO, textoPlazo } from './documento-formato.ts'

interface ProximosVencimientosProps {
  vencimientos: Vencimiento[]
  // El tipo de cada vehículo, por su id, para el punto de la placa.
  tipos: Record<number, TipoVehiculo>
}

// Los próximos vencimientos de «Mis vehículos» (pantalla 08 de la evidencia de
// sesión 3): los documentos vencidos y los que vencen en 15 días o menos, en el
// orden en que los manda core-service, el más atrasado primero. Cada aviso lleva
// a los documentos de su vehículo, donde se registra el nuevo. El título dice «por renovar»
// porque la lista también trae los vencidos, y el texto vacío habla solo de lo registrado,
// porque un SOAT que nunca se registró no sale aquí (decisión de Ivan del 8/12/2026).
export function ProximosVencimientos({ vencimientos, tipos }: ProximosVencimientosProps) {
  const idTitulo = useId()
  return (
    <Card component="section" aria-labelledby={idTitulo} sx={{ p: { xs: 2, sm: 2.5 } }}>
      <Typography component="h2" variant="h3" id={idTitulo}>
        Documentos por renovar
      </Typography>
      {vencimientos.length === 0 ? (
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Ninguno de los documentos que registraste vence en los próximos 15 días.
        </Typography>
      ) : (
        // role="list": Safari quita el significado de lista a un <ul> sin viñetas.
        <Box component="ul" role="list" sx={{ listStyle: 'none', p: 0, m: 0, mt: 1 }}>
          {vencimientos.map((vencimiento) => (
            <Box component="li" key={vencimiento.id} sx={{ borderTop: 1, borderColor: 'divider', '&:first-of-type': { borderTop: 0 } }}>
              <ButtonBase
                component={Link}
                to={`/vehiculos/${vencimiento.vehiculo.id}/documentos`}
                sx={{
                  width: '100%',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  columnGap: 1.5,
                  rowGap: 0.75,
                  py: 1.25,
                  px: 1,
                  borderRadius: 1,
                  textAlign: 'left',
                  // Solo con mouse: en el celular, el fondo se quedaba marcado después de tocar.
                  '@media (hover: hover)': { '&:hover': { bgcolor: 'action.hover' } },
                }}
              >
                <Placa placa={vencimiento.vehiculo.placa} tipo={tipos[vencimiento.vehiculo.id] ?? 'PARTICULAR'} />
                <Typography component="span" sx={{ fontWeight: 700 }}>
                  {NOMBRE_TIPO[vencimiento.tipo]}
                </Typography>
                <EstadoConIcono estado={vencimiento.estado}>{textoPlazo(vencimiento.dias)}</EstadoConIcono>
                {/* Desde 600 px, una línea punteada lleva del texto a la flecha, que queda lejos en
                    pantallas anchas (opción A de la maqueta de la sesión 27). En el celular la flecha
                    ya va junto al texto. */}
                <Box
                  component="span"
                  aria-hidden
                  sx={{
                    display: { xs: 'none', sm: 'block' },
                    flex: 1,
                    minWidth: 24,
                    mx: 0.5,
                    borderBottom: '2px dotted',
                    borderColor: 'divider',
                  }}
                />
                <IndicadorEnlace />
              </ButtonBase>
            </Box>
          ))}
        </Box>
      )}
    </Card>
  )
}
