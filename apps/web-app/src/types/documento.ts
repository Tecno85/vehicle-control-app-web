import type { TipoVehiculo } from './vehiculo.ts'

// Espejo del contrato de documentos de core-service (evidencia de sesión 16,
// apartado 3): si el contrato cambia allá, se cambia aquí.

export type TipoDocumento = 'SOAT' | 'TECNOMECANICA'

// Lo calcula core-service al consultar, con la fecha de hoy en Bogotá.
// RENOVADO: el vehículo tiene otro del mismo tipo que vence más tarde.
export type EstadoDocumento = 'VIGENTE' | 'POR_VENCER' | 'VENCIDO' | 'RENOVADO'

export interface Documento {
  id: number
  vehiculo_id: number
  tipo: TipoDocumento
  nombre: string
  vencimiento: string
  estado: EstadoDocumento
  // Los días que faltan para el vencimiento; negativo si ya pasó.
  dias: number
}

// Un documento con la placa y el estado de su vehículo, para la página de edición.
export interface DocumentoConVehiculo extends Documento {
  vehiculo: { id: number; placa: string; tipo: TipoVehiculo; activo: boolean }
}

// El documento más reciente de cada tipo, o null si el vehículo no tiene
// ninguno de ese tipo. Viene en el detalle del vehículo.
export type DocumentosActuales = Record<TipoDocumento, Documento | null>

// Un aviso de los próximos vencimientos de la flota: un documento vencido o que
// vence en 15 días o menos, con la placa de su vehículo.
export interface Vencimiento extends Documento {
  vehiculo: { id: number; placa: string }
}

// Lo que se envía al registrar o editar. El vehículo va en la dirección.
export interface DatosDocumento {
  tipo: TipoDocumento
  nombre: string
  vencimiento: string
}
