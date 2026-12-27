import type { TipoVehiculo } from './vehiculo.ts'

// Espejo del contrato de gastos y categorías de core-service (evidencia de
// sesión 15, apartado 3): si el contrato cambia allá, se cambia aquí.

export interface Categoria {
  id: number
  nombre: string
  // Una categoría desactivada no se elige en gastos nuevos, pero se conserva en los anteriores.
  activo: boolean
  // La del ahorro para la prima. No llega con los gastos ni desde un core-service anterior.
  es_ahorro_prima?: boolean
}

export interface Gasto {
  id: number
  vehiculo_id: number
  categoria_id: number
  fecha: string
  valor: number
  descripcion: string
  // El ingreso que creó este gasto como ahorro para la prima, o null si se registró a mano.
  ingreso_id: number | null
  // Con el nombre actual: si la categoría se renombra, el gasto muestra el nombre nuevo.
  categoria: Categoria
}

// Un gasto con la placa y el estado de su vehículo, para la página de edición.
export interface GastoConVehiculo extends Gasto {
  vehiculo: { id: number; placa: string; tipo: TipoVehiculo; activo: boolean }
}

// Lo que se envía al registrar o editar un gasto. El vehículo va en la dirección.
export interface DatosGasto {
  fecha: string
  valor: number
  descripcion: string
  categoria_id: number
}
