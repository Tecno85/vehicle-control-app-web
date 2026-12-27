import { useCallback, useState } from 'react'
import { comoApiError } from '../../api/api-client.ts'
import { obtenerVehiculo } from '../../api/vehiculos.api.ts'
import type { FichaVehiculo, TotalesMes, VehiculoConRegistros } from '../../types/vehiculo.ts'
import { mesAnterior } from '../../utils/fechas.ts'
import { useAcceso } from '../auth/acceso-context.ts'
import { useDatosRemotos, type DatosRemotos } from '../../utils/useDatosRemotos.ts'

// Un vehículo de la cuenta con sus conteos de registros, para el detalle y la edición.
export function useVehiculo(id: string): DatosRemotos<VehiculoConRegistros> {
  const cargar = useCallback((token: string) => obtenerVehiculo(id, token), [id])
  return useDatosRemotos(cargar)
}

// Sin el conteo (core-service anterior) no se sabe si el mes está vacío: se toma como que no.
const sinRegistros = ({ registros }: TotalesMes) => registros !== undefined && registros.ingresos + registros.gastos === 0

// La ficha: al empezar el mes, los totales en $0 no dicen nada, así que también
// pide los del mes anterior (lo aprobó Katerin en la sesión 27). Solo si el
// vehículo tiene ingresos o gastos; si el mes anterior también está vacío, no se usan.
export function useFichaVehiculo(id: string): DatosRemotos<FichaVehiculo> {
  const cargar = useCallback(
    async (token: string): Promise<FichaVehiculo> => {
      const vehiculo = await obtenerVehiculo(id, token)
      const { ingresos, gastos } = vehiculo.registros
      if (!sinRegistros(vehiculo.totales) || ingresos + gastos === 0) return { ...vehiculo, totalesAnteriores: null }
      // Es un dato de apoyo: si esta segunda consulta falla, la ficha se muestra igual, con los
      // totales del mes actual (revisión de código de la sesión 28).
      try {
        const { totales } = await obtenerVehiculo(id, token, mesAnterior(vehiculo.totales.mes))
        return { ...vehiculo, totalesAnteriores: sinRegistros(totales) ? null : totales }
      } catch {
        return { ...vehiculo, totalesAnteriores: null }
      }
    },
    [id],
  )
  return useDatosRemotos(cargar)
}

export interface TotalesPorMes {
  mes: string
  // null mientras llegan los de ese mes, o si no se pudieron consultar.
  totales: TotalesMes | null
  error: string | null
  // Si la persona ya cambió de mes, para que el lector de pantalla diga los totales nuevos.
  cambiado: boolean
  irA: (mes: string) => void
}

// El mes que se ve en los totales de la ficha. Empieza en el actual, o en el anterior si el actual está
// vacío; los demás se piden al llegar a ellos (M1-B de la maqueta del 27/12/2026, sesión 33).
export function useTotalesPorMes(vehiculo: FichaVehiculo): TotalesPorMes {
  const { conSesion } = useAcceso()
  const [elegido, setElegido] = useState<string | null>(null)
  const [traidos, setTraidos] = useState<Record<string, TotalesMes>>({})
  const [errores, setErrores] = useState<Record<string, string | null>>({})

  const inicial = vehiculo.totalesAnteriores ?? vehiculo.totales
  const totalesDe = (mes: string) => [vehiculo.totales, inicial].find((x) => x.mes === mes) ?? traidos[mes] ?? null
  const mes = elegido ?? inicial.mes

  async function irA(nuevo: string) {
    setElegido(nuevo)
    if (totalesDe(nuevo)) return
    setErrores((anteriores) => ({ ...anteriores, [nuevo]: null }))
    try {
      const { totales } = await conSesion((token) => obtenerVehiculo(String(vehiculo.id), token, nuevo))
      setTraidos((anteriores) => ({ ...anteriores, [nuevo]: totales }))
    } catch (e) {
      setErrores((anteriores) => ({ ...anteriores, [nuevo]: comoApiError(e).message }))
    }
  }

  return { mes, totales: totalesDe(mes), error: errores[mes] ?? null, cambiado: elegido !== null, irA: (nuevo) => void irA(nuevo) }
}
