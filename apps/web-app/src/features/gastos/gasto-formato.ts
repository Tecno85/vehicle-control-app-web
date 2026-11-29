import type { Gasto } from '../../types/gasto.ts'
import { formatearFecha } from '../../utils/fechas.ts'

// Cómo se nombra un gasto en los botones y en el diálogo. Puede haber varios
// gastos el mismo día, así que el nombre lleva también la descripción:
// «el gasto «Tanqueada» del 20 de noviembre de 2026».
export function nombreDelGasto(gasto: Pick<Gasto, 'descripcion' | 'fecha'>): string {
  return `el gasto «${gasto.descripcion}» del ${formatearFecha(gasto.fecha)}`
}
