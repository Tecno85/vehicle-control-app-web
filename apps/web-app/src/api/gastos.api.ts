import type { Categoria, DatosGasto, Gasto, GastoConVehiculo } from '../types/gasto.ts'
import { esObjeto, formatoInesperado, requestJson } from './api-client.ts'

// Gastos de un vehículo y categorías de la cuenta. Como en vehiculos.api.ts,
// cada función recibe el token de acceso y revisa la forma de la respuesta.

function esCategoria(data: unknown): data is Categoria {
  return esObjeto(data) && Number.isInteger(data.id) && typeof data.nombre === 'string' && typeof data.activo === 'boolean' &&
    (typeof data.es_ahorro_prima === 'boolean' || data.es_ahorro_prima === undefined)
}

function comoCategoria(data: unknown): Categoria {
  if (!esCategoria(data)) throw formatoInesperado()
  return data
}

// Sin `ingreso_id`, viene de un core-service anterior (ver comoIngreso en vehiculos.api.ts).
function esGasto(data: unknown): data is Omit<Gasto, 'ingreso_id'> & Partial<Pick<Gasto, 'ingreso_id'>> {
  return esObjeto(data) && Number.isInteger(data.id) && Number.isInteger(data.vehiculo_id) &&
    Number.isInteger(data.categoria_id) && typeof data.fecha === 'string' && Number.isInteger(data.valor) &&
    typeof data.descripcion === 'string' && (Number.isInteger(data.ingreso_id) || (data.ingreso_id ?? null) === null) && esCategoria(data.categoria)
}

function comoGasto(data: unknown): Gasto {
  if (!esGasto(data)) throw formatoInesperado()
  return { ...data, ingreso_id: data.ingreso_id ?? null }
}

export async function listarGastos(vehiculoId: number, token: string): Promise<Gasto[]> {
  const data = await requestJson(`/vehiculos/${vehiculoId}/gastos`, { token })
  if (!Array.isArray(data)) throw formatoInesperado()
  return data.map(comoGasto)
}

export async function crearGasto(vehiculoId: number, datos: DatosGasto, token: string): Promise<Gasto> {
  return comoGasto(await requestJson(`/vehiculos/${vehiculoId}/gastos`, { method: 'POST', body: datos, token }))
}

export async function obtenerGasto(id: string, token: string): Promise<GastoConVehiculo> {
  const data = await requestJson(`/gastos/${encodeURIComponent(id)}`, { token })
  const vehiculo = esObjeto(data) ? data.vehiculo : null
  const conVehiculo =
    esObjeto(vehiculo) &&
    Number.isInteger(vehiculo.id) &&
    typeof vehiculo.placa === 'string' &&
    (vehiculo.tipo === 'TAXI' || vehiculo.tipo === 'PARTICULAR') &&
    typeof vehiculo.activo === 'boolean'
  if (!esGasto(data) || !conVehiculo) throw formatoInesperado()
  return { ...comoGasto(data), vehiculo } as GastoConVehiculo
}

export async function actualizarGasto(id: number, datos: DatosGasto, token: string): Promise<Gasto> {
  return comoGasto(await requestJson(`/gastos/${id}`, { method: 'PATCH', body: datos, token }))
}

// La eliminación es definitiva; core-service responde 204, sin cuerpo.
export async function eliminarGasto(id: number, token: string): Promise<void> {
  await requestJson(`/gastos/${id}`, { method: 'DELETE', token })
}

// Todas las de la cuenta, activas e inactivas, por nombre.
export async function listarCategorias(token: string): Promise<Categoria[]> {
  const data = await requestJson('/categorias', { token })
  if (!Array.isArray(data) || !data.every(esCategoria)) throw formatoInesperado()
  return data
}

export async function crearCategoria(nombre: string, token: string): Promise<Categoria> {
  return comoCategoria(await requestJson('/categorias', { method: 'POST', body: { nombre }, token }))
}

export async function renombrarCategoria(id: number, nombre: string, token: string): Promise<Categoria> {
  return comoCategoria(await requestJson(`/categorias/${id}`, { method: 'PATCH', body: { nombre }, token }))
}

// Desactivar responde 204, sin cuerpo; activar responde la categoría.
export async function desactivarCategoria(id: number, token: string): Promise<void> {
  await requestJson(`/categorias/${id}`, { method: 'PATCH', body: { activo: false }, token })
}

export async function activarCategoria(id: number, token: string): Promise<Categoria> {
  return comoCategoria(await requestJson(`/categorias/${id}`, { method: 'PATCH', body: { activo: true }, token }))
}
