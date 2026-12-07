import { useCallback } from 'react'
import { obtenerVehiculo } from '../../api/vehiculos.api.ts'
import type { VehiculoConRegistros } from '../../types/vehiculo.ts'
import { useDatosRemotos, type DatosRemotos } from '../../utils/useDatosRemotos.ts'

// Un vehículo de la cuenta con sus conteos de registros, para el detalle y la edición.
export function useVehiculo(id: string): DatosRemotos<VehiculoConRegistros> {
  const cargar = useCallback((token: string) => obtenerVehiculo(id, token), [id])
  return useDatosRemotos(cargar)
}
