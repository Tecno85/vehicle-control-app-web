import { useCallback } from 'react'
import { obtenerVehiculo } from '../../api/vehiculos.api.ts'
import type { FichaVehiculo, TotalesMes, VehiculoConRegistros } from '../../types/vehiculo.ts'
import { mesAnterior } from '../../utils/fechas.ts'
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
