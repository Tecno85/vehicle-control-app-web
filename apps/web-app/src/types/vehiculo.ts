import type { DocumentosActuales, Vencimiento } from './documento.ts'

// Espejo del contrato de vehículos de core-service (evidencia de sesión 10,
// apartado 3): si el contrato cambia allá, se cambia aquí.

export type TipoVehiculo = 'TAXI' | 'PARTICULAR'

export interface Vehiculo {
  id: number
  placa: string
  marca: string
  modelo: string
  tipo: TipoVehiculo
  habilitado_indrive: boolean
  conductor: string | null
  cuota_diaria: number | null
  activo: boolean
}

export interface Registros {
  ingresos: number
  gastos: number
  documentos: number
}

// Lo que el vehículo recibió y gastó en un mes («2026-11»). El neto es
// ingresos menos gastos, y puede ser negativo.
export interface TotalesMes {
  mes: string
  ingresos: number
  gastos: number
  neto: number
  // Cuántos ingresos y gastos tiene el mes: uno de $0 cuenta, aunque no sume.
  // Falta si responde un core-service anterior a la sesión 27, por ejemplo
  // mientras se publica: entonces la ficha muestra el mes actual, como antes.
  registros?: { ingresos: number; gastos: number }
}

// Lo ahorrado para la prima del conductor en un semestre: «2026-2» es de julio a diciembre.
export interface AhorroDelSemestre {
  semestre: string
  valor: number
  dias: number
}

export interface AhorroPrima extends AhorroDelSemestre {
  anterior: AhorroDelSemestre
}

export interface VehiculoConRegistros extends Vehiculo {
  registros: Registros
  // Los del mes actual en Colombia.
  totales: TotalesMes
  // null si no es un taxi. No llega desde un core-service anterior: entonces la ficha no lo muestra.
  ahorro_prima?: AhorroPrima | null
  // Desde la sesión 16: el SOAT y la tecnomecánica más recientes.
  documentos: DocumentosActuales
}

// La ficha del vehículo: si el mes actual aún no tiene ingresos ni gastos,
// trae también los totales del mes anterior (null si no hace falta o está vacío).
export interface FichaVehiculo extends VehiculoConRegistros {
  totalesAnteriores: TotalesMes | null
}

export interface Flota {
  vehiculos: Vehiculo[]
  // Cuentan solo los vehículos activos.
  conteos: { vehiculos: number; taxis: number; particulares: number }
  // Desde la sesión 16: los documentos vencidos o que vencen en 15 días, el más atrasado primero.
  vencimientos: Vencimiento[]
}

// Lo que el formulario envía al crear o editar. La cuenta, el id y el estado no
// se envían: core-service los toma de la sesión o de la base.
export type DatosVehiculo = Omit<Vehiculo, 'id' | 'activo'>
// Al editar van solo los campos que cambiaron.
export type CambiosVehiculo = Partial<DatosVehiculo>

export type TipoIngreso = 'TAXI' | 'INDRIVE'
export interface Ingreso {
  id: number
  vehiculo_id: number
  tipo: TipoIngreso
  fecha: string
  valor: number
  cuota_referencia: number | null
  motivo: string | null
  nota: string | null
  // El ahorro para la prima que core-service guardó con el ingreso, o null si no tiene.
  ahorro_prima: number | null
}

// La respuesta al registrar: si el valor alcanzaba para el ahorro y no se creó, dice por qué.
export interface IngresoCreado extends Ingreso {
  ahorro_omitido: 'CATEGORIA_DESACTIVADA' | 'YA_REGISTRADO' | null
}

// Un ingreso con la placa y el estado de su vehículo, para la página de edición.
export interface IngresoConVehiculo extends Ingreso {
  vehiculo: { id: number; placa: string; tipo: TipoVehiculo; activo: boolean }
}

// Lo que se envía al registrar o editar un ingreso. El tipo y la cuota de
// referencia los pone core-service. Un motivo o una nota vacíos se borran.
export interface DatosIngreso {
  fecha: string
  valor: number
  motivo?: string
  nota: string
}
