import type { TipoVehiculo, Vehiculo, VehiculoConRegistros } from '../../types/vehiculo.ts'

export function nombreTipo(tipo: TipoVehiculo): string {
  return tipo === 'TAXI' ? 'Taxi' : 'Particular'
}

// El taxi registra su cuota diaria y el particular, el total de inDrive si está habilitado.
export function recibeIngresos(vehiculo: Pick<Vehiculo, 'tipo' | 'habilitado_indrive'>): boolean {
  return vehiculo.tipo === 'TAXI' || vehiculo.habilitado_indrive
}

// En un particular sin inDrive, los ingresos siempre estarían en 0 y el neto repetiría los gastos. Si
// tiene ingresos de cuando estuvo en inDrive, se siguen viendo (decisión de Ivan del 23/12/2026).
export function muestraIngresos(
  vehiculo: Pick<VehiculoConRegistros, 'tipo' | 'habilitado_indrive' | 'registros'>,
): boolean {
  return recibeIngresos(vehiculo) || vehiculo.registros.ingresos > 0
}
