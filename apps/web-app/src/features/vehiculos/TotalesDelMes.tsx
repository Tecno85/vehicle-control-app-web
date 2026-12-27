import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Cifra } from '../../components/Cifra.tsx'
import type { TotalesMes } from '../../types/vehiculo.ts'
import { nombreMes } from '../../utils/fechas.ts'

// Lo que el vehículo recibió y gastó en el mes, y la diferencia (el neto), con
// los montos alineados a la derecha. Lo calcula core-service al consultar.
// Con mesVacio, avisa que ese mes aún no tiene ingresos ni gastos y los totales
// son los del mes anterior. Con soloGastos, muestra únicamente lo gastado, del
// tamaño del neto: es el dato principal de un vehículo que no recibe ingresos.
// Los rótulos de la tarjeta «Registros» («Todos los meses» y «Totales de…»): en mayúscula, como los
// demás rótulos, pero de 13 px y no de 11, para que no se vean más pequeños que las filas que presentan.
// A 320 y a 600 px, «Totales de septiembre de 2026» ocupa dos líneas (maqueta de los espacios, 18/12/2026).
export const ROTULO_REGISTROS = { display: 'block', color: 'text.secondary', fontSize: '0.8125rem', lineHeight: '1.25rem' } as const

interface TotalesDelMesProps {
  totales: TotalesMes
  mesVacio?: string
  soloGastos?: boolean
}

export function TotalesDelMes({ totales, mesVacio, soloGastos = false }: TotalesDelMesProps) {
  return (
    <Box>
      {mesVacio && (
        <Typography sx={{ mb: 2 }}>
          Aún no hay {soloGastos ? 'gastos' : 'ingresos ni gastos'} en {nombreMes(mesVacio, false, false)}.
        </Typography>
      )}
      <Typography component="h3" variant="overline" sx={{ ...ROTULO_REGISTROS, mb: 1 }}>
        {soloGastos ? nombreMes(totales.mes) : `Totales de ${nombreMes(totales.mes)}`}
      </Typography>
      <Box component="dl" sx={{ m: 0 }}>
        {soloGastos ? (
          <FilaTotal nombre="Total de gastos" destacado>
            <Cifra valor={totales.gastos} />
          </FilaTotal>
        ) : (
          <>
            <FilaTotal nombre="Ingresos">
              <Cifra valor={totales.ingresos} />
            </FilaTotal>
            <FilaTotal nombre="Gastos">
              <Cifra valor={totales.gastos} />
            </FilaTotal>
            <FilaTotal nombre="Neto" destacado>
              <Cifra valor={totales.neto} />
            </FilaTotal>
          </>
        )}
      </Box>
      {!soloGastos && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          El neto son los ingresos menos los gastos.
        </Typography>
      )}
    </Box>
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
