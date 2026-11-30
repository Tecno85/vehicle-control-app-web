import type { TipoVehiculo } from '../../types/vehiculo.ts'

export function nombreTipo(tipo: TipoVehiculo): string {
  return tipo === 'TAXI' ? 'Taxi' : 'Particular'
}
