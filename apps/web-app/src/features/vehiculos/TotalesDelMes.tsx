import type { ReactNode } from 'react'
import ChevronLeft from '@mui/icons-material/ChevronLeft'
import ChevronRight from '@mui/icons-material/ChevronRight'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { Cifra } from '../../components/Cifra.tsx'
import { visualmenteOculto } from '../../components/visualmente-oculto.ts'
import type { TotalesMes } from '../../types/vehiculo.ts'
import { mesAnterior, mesSiguiente, nombreMes, nombreMesCorto } from '../../utils/fechas.ts'
import { formatearPesos } from '../../utils/formato.ts'

// Los rótulos de las tarjetas «Registros» («Todos los meses») y «Ahorro para la prima»: en mayúscula, como los
// demás rótulos, pero de 13 px y no de 11, para que no se vean más pequeños que las filas que presentan
// (maqueta de los espacios, 18/12/2026).
export const ROTULO_REGISTROS = { display: 'block', color: 'text.secondary', fontSize: '0.8125rem', lineHeight: '1.25rem' } as const

interface TotalesDelMesProps {
  mes: string
  // null mientras llegan los de ese mes.
  totales: TotalesMes | null
  error?: string | null
  mesVacio?: string
  soloGastos?: boolean
  // Con mesActual e irA salen las flechas para cambiar de mes, sin pasar del actual.
  mesActual?: string
  irA?: (mes: string) => void
  // Si la persona ya cambió de mes: el lector de pantalla dice los totales al llegar.
  cambiado?: boolean
}

// Lo que el vehículo recibió y gastó en el mes, y la diferencia (el neto), con
// los montos alineados a la derecha. Lo calcula core-service al consultar.
// Con mesVacio, avisa que el mes actual aún no tiene ingresos ni gastos: al abrir la ficha, los totales
// son los del anterior. Con soloGastos, muestra únicamente lo gastado, del
// tamaño del neto: es el dato principal de un vehículo que no recibe ingresos.
export function TotalesDelMes({ mes, totales, error, mesVacio, soloGastos = false, mesActual, irA, cambiado = false }: TotalesDelMesProps) {
  // Mientras llegan, las cifras del mes que se deja no deben verse bajo el nombre del nuevo.
  const cifra = (valor: number | undefined) => (
    <Box component="span" sx={totales ? undefined : { visibility: 'hidden' }}>
      <Cifra valor={valor ?? 0} />
    </Box>
  )
  return (
    <Box sx={{ position: 'relative', containerType: 'inline-size' }}>
      {mesVacio && (
        <Typography sx={{ mb: 2 }}>
          Aún no hay {soloGastos ? 'gastos' : 'ingresos ni gastos'} en {nombreMes(mesVacio, false, false)}.
        </Typography>
      )}
      <Box sx={{ display: 'flex', alignItems: 'center', ...(irA ? { mt: -1.25, mb: 0.25 } : { mb: 1 }) }}>
        {irA && (
          <FlechaMes nombre="Mes anterior" lado="izquierda" onClick={() => irA(mesAnterior(mes))}>
            <ChevronLeft />
          </FlechaMes>
        )}
        {/* Del tamaño de «Ingresos» y «Gastos», en una sola línea y sin «de» para que quepa entre las
            flechas (decisión de Ivan del 27/12/2026). Solo baja a 14 px en la tarjeta más angosta, la de
            dos columnas a 600 px. */}
        <Typography
          component="h3"
          color="textSecondary"
          sx={{ fontWeight: 600, whiteSpace: 'nowrap', [MUY_ANGOSTA]: { fontSize: '0.875rem' } }}
        >
          {soloGastos ? nombreMesCorto(mes, true) : `Totales ${nombreMesCorto(mes)}`}
        </Typography>
        {irA && (
          <FlechaMes nombre="Mes siguiente" lado="derecha" apagada={mes === mesActual} onClick={() => irA(mesSiguiente(mes))}>
            <ChevronRight />
          </FlechaMes>
        )}
      </Box>
      {error ? (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => irA?.(mes)}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      ) : (
        <>
          <Box component="dl" aria-busy={!totales} sx={{ m: 0 }}>
            {soloGastos ? (
              <FilaTotal nombre="Total de gastos" destacado>
                {cifra(totales?.gastos)}
              </FilaTotal>
            ) : (
              <>
                <FilaTotal nombre="Ingresos">{cifra(totales?.ingresos)}</FilaTotal>
                <FilaTotal nombre="Gastos">{cifra(totales?.gastos)}</FilaTotal>
                <FilaTotal nombre="Neto" destacado>
                  {cifra(totales?.neto)}
                </FilaTotal>
              </>
            )}
          </Box>
          {!soloGastos && (
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
              El neto son los ingresos menos los gastos.
            </Typography>
          )}
        </>
      )}
      {irA && (
        <Box role="status" sx={visualmenteOculto}>
          {cambiado && totales && resumen(totales, soloGastos)}
        </Box>
      )}
    </Box>
  )
}

function resumen({ mes, ingresos, gastos, neto }: TotalesMes, soloGastos: boolean): string {
  const nombre = nombreMes(mes, true)
  return soloGastos
    ? `${nombre}: total de gastos, ${formatearPesos(gastos)}.`
    : `${nombre}: ingresos, ${formatearPesos(ingresos)}; gastos, ${formatearPesos(gastos)}; neto, ${formatearPesos(neto)}.`
}

// Con las flechas de 44 px, «Totales septiembre 2026», el más largo, no cabe a 320 px.
const ANGOSTA = '@container (max-width: 285px)'
const MUY_ANGOSTA = '@container (max-width: 247px)'

interface FlechaMesProps {
  nombre: string
  lado: 'izquierda' | 'derecha'
  apagada?: boolean
  onClick: () => void
  children: ReactNode
}

// Apagada con aria-disabled y no con disabled, que le quitaría el foco al llegar al mes actual. El
// margen negativo alinea el dibujo de la flecha con «Ingresos» y «Gastos».
function FlechaMes({ nombre, lado, apagada = false, onClick, children }: FlechaMesProps) {
  return (
    <IconButton
      aria-label={nombre}
      aria-disabled={apagada || undefined}
      disableRipple={apagada}
      onClick={apagada ? undefined : onClick}
      sx={{
        width: 44,
        height: 44,
        flexShrink: 0,
        color: 'text.primary',
        ...(lado === 'izquierda' ? { ml: '-18px' } : { mr: '-10px' }),
        [ANGOSTA]: { width: 36, ...(lado === 'izquierda' ? { ml: '-14px' } : { mr: '-6px' }) },
        ...(apagada && { opacity: 0.35, cursor: 'default', '&:hover': { bgcolor: 'transparent' } }),
      }}
    >
      {children}
    </IconButton>
  )
}

// Cada fila agrupa el nombre y el monto (un <div> dentro de <dl> es válido), para
// que la línea del neto cruce la fila completa.
export function FilaTotal({ nombre, destacado = false, children }: { nombre: string; destacado?: boolean; children: ReactNode }) {
  // El neto va separado por una línea (si es la única fila, no la lleva) y en letra más grande, como el total de una cuenta. Ingresos y
  // gastos van en el tamaño del texto normal (16 px), con 4 px arriba y abajo (18/12/2026).
  const separador = destacado ? { '&:not(:first-of-type)': { borderTop: 1, borderColor: 'divider', pt: 1, mt: 0.5 } } : { py: 0.5 }
  const tamano = destacado ? { fontSize: '1.375rem', lineHeight: '2rem' } : { fontSize: '1rem', lineHeight: '1.5rem' }
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2, ...separador }}>
      <Typography component="dt" sx={{ ...tamano, fontWeight: destacado ? 700 : 400 }}>
        {nombre}
      </Typography>
      <Typography component="dd" sx={{ ...tamano, m: 0, textAlign: 'right' }}>
        {children}
      </Typography>
    </Box>
  )
}
