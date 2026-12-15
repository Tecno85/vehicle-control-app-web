import type { TipoVehiculo, Vehiculo } from '../../types/vehiculo.ts'

export function nombreTipo(tipo: TipoVehiculo): string {
  return tipo === 'TAXI' ? 'Taxi' : 'Particular'
}

// El taxi registra su cuota diaria y el particular, el total de inDrive si está habilitado.
export function recibeIngresos(vehiculo: Pick<Vehiculo, 'tipo' | 'habilitado_indrive'>): boolean {
  return vehiculo.tipo === 'TAXI' || vehiculo.habilitado_indrive
}
