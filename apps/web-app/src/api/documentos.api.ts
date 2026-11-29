import type { DatosDocumento, Documento, DocumentoConVehiculo } from '../types/documento.ts'
import { esObjeto, formatoInesperado, requestJson } from './api-client.ts'

// Documentos de un vehículo. Como en gastos.api.ts, cada función recibe el
// token de acceso y revisa la forma de la respuesta.

const ESTADOS = ['VIGENTE', 'POR_VENCER', 'VENCIDO', 'RENOVADO']

export function esDocumento(data: unknown): data is Documento {
  return esObjeto(data) && Number.isInteger(data.id) && Number.isInteger(data.vehiculo_id) &&
    (data.tipo === 'SOAT' || data.tipo === 'TECNOMECANICA') && typeof data.nombre === 'string' &&
    typeof data.vencimiento === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.vencimiento) &&
    ESTADOS.includes(data.estado as string) && Number.isInteger(data.dias)
}

function comoDocumento(data: unknown): Documento {
  if (!esDocumento(data)) throw formatoInesperado()
  return data
}

export async function listarDocumentos(vehiculoId: number, token: string): Promise<Documento[]> {
  const data = await requestJson(`/vehiculos/${vehiculoId}/documentos`, { token })
  if (!Array.isArray(data) || !data.every(esDocumento)) throw formatoInesperado()
  return data
}

export async function crearDocumento(vehiculoId: number, datos: DatosDocumento, token: string): Promise<Documento> {
  return comoDocumento(await requestJson(`/vehiculos/${vehiculoId}/documentos`, { method: 'POST', body: datos, token }))
}

export async function obtenerDocumento(id: string, token: string): Promise<DocumentoConVehiculo> {
  const data = await requestJson(`/documentos/${encodeURIComponent(id)}`, { token })
  const vehiculo = esObjeto(data) ? data.vehiculo : null
  const conVehiculo =
    esObjeto(vehiculo) &&
    Number.isInteger(vehiculo.id) &&
    typeof vehiculo.placa === 'string' &&
    (vehiculo.tipo === 'TAXI' || vehiculo.tipo === 'PARTICULAR') &&
    typeof vehiculo.activo === 'boolean'
  if (!esDocumento(data) || !conVehiculo) throw formatoInesperado()
  return data as DocumentoConVehiculo
}

export async function actualizarDocumento(id: number, datos: DatosDocumento, token: string): Promise<Documento> {
  return comoDocumento(await requestJson(`/documentos/${id}`, { method: 'PATCH', body: datos, token }))
}

// La eliminación es definitiva; core-service responde 204, sin cuerpo.
export async function eliminarDocumento(id: number, token: string): Promise<void> {
  await requestJson(`/documentos/${id}`, { method: 'DELETE', token })
}
