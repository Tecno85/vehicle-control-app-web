import type {
  CambiosVehiculo,
  DatosVehiculo,
  Flota,
  Registros,
  TotalesMes,
  Vehiculo,
  VehiculoConRegistros,
  DatosIngreso,
  Ingreso,
  IngresoCreado,
  IngresoConVehiculo,
} from '../types/vehiculo.ts'
import { esObjeto, formatoInesperado, requestJson } from './api-client.ts'
import { esDocumento } from './documentos.api.ts'

// Todas las rutas exigen sesión: cada función recibe el token de acceso, y las
// páginas las llaman a través de conSesion.

const esTextoONulo = (valor: unknown) => typeof valor === 'string' || valor === null

function esVehiculo(data: unknown): data is Vehiculo {
  return (
    esObjeto(data) &&
    Number.isInteger(data.id) &&
    typeof data.placa === 'string' &&
    typeof data.marca === 'string' &&
    typeof data.modelo === 'string' &&
    (data.tipo === 'TAXI' || data.tipo === 'PARTICULAR') &&
    typeof data.habilitado_indrive === 'boolean' &&
    esTextoONulo(data.conductor) &&
    (Number.isInteger(data.cuota_diaria) || data.cuota_diaria === null) &&
    typeof data.activo === 'boolean'
  )
}

function esRegistros(data: unknown): data is Registros {
  return (
    esObjeto(data) &&
    Number.isInteger(data.ingresos) &&
    Number.isInteger(data.gastos) &&
    Number.isInteger(data.documentos)
  )
}

function esTotales(data: unknown): data is TotalesMes {
  return (
    esObjeto(data) &&
    typeof data.mes === 'string' &&
    /^\d{4}-\d{2}$/.test(data.mes) &&
    Number.isInteger(data.ingresos) &&
    Number.isInteger(data.gastos) &&
    Number.isInteger(data.neto) &&
    (data.registros === undefined ||
      (esObjeto(data.registros) &&
        Number.isInteger(data.registros.ingresos) &&
        Number.isInteger(data.registros.gastos)))
  )
}

function esAhorroDelSemestre(data: unknown): data is Record<string, unknown> {
  return esObjeto(data) && typeof data.semestre === 'string' && /^\d{4}-[12]$/.test(data.semestre) &&
    Number.isInteger(data.valor) && Number.isInteger(data.dias)
}

function esAhorroPrima(data: unknown): boolean {
  return (data ?? null) === null || (esAhorroDelSemestre(data) && esAhorroDelSemestre(data.anterior))
}

// El SOAT y la tecnomecánica actuales del detalle: un documento o null cada uno.
function esDocumentosActuales(data: unknown): boolean {
  return (
    esObjeto(data) &&
    (data.SOAT === null || esDocumento(data.SOAT)) &&
    (data.TECNOMECANICA === null || esDocumento(data.TECNOMECANICA))
  )
}

function esVencimiento(data: unknown): boolean {
  const vehiculo = esObjeto(data) ? data.vehiculo : null
  return esDocumento(data) && esObjeto(vehiculo) && Number.isInteger(vehiculo.id) && typeof vehiculo.placa === 'string'
}

function esFlota(data: unknown): data is Flota {
  if (!esObjeto(data) || !Array.isArray(data.vehiculos) || !esObjeto(data.conteos)) return false
  const { conteos } = data
  return (
    data.vehiculos.every(esVehiculo) &&
    Array.isArray(data.vencimientos) &&
    data.vencimientos.every(esVencimiento) &&
    Number.isInteger(conteos.vehiculos) &&
    Number.isInteger(conteos.taxis) &&
    Number.isInteger(conteos.particulares)
  )
}

function comoVehiculo(data: unknown): Vehiculo {
  if (!esVehiculo(data)) throw formatoInesperado()
  return data
}

export async function listarVehiculos(token: string): Promise<Flota> {
  const data = await requestJson('/vehiculos', { token })
  if (!esFlota(data)) throw formatoInesperado()
  return data
}

// Sin mes, los totales son del mes actual; con mes (AAAA-MM), los de ese mes.
export async function obtenerVehiculo(id: string, token: string, mes?: string): Promise<VehiculoConRegistros> {
  const consulta = mes ? `?mes=${mes}` : ''
  const data = await requestJson(`/vehiculos/${encodeURIComponent(id)}${consulta}`, { token })
  const detalle = data as Partial<VehiculoConRegistros>
  if (
    !esVehiculo(data) ||
    !esRegistros(detalle.registros) ||
    !esTotales(detalle.totales) ||
    !esAhorroPrima(detalle.ahorro_prima) ||
    !esDocumentosActuales(detalle.documentos)
  ) {
    throw formatoInesperado()
  }
  return data as VehiculoConRegistros
}

export async function crearVehiculo(datos: DatosVehiculo, token: string): Promise<Vehiculo> {
  return comoVehiculo(await requestJson('/vehiculos', { method: 'POST', body: datos, token }))
}

export async function actualizarVehiculo(
  id: number,
  cambios: CambiosVehiculo,
  token: string,
): Promise<Vehiculo> {
  return comoVehiculo(await requestJson(`/vehiculos/${id}`, { method: 'PATCH', body: cambios, token }))
}

// Para un vehículo con registros: se conservan y deja de contar en la flota.
export async function desactivarVehiculo(id: number, token: string): Promise<Vehiculo> {
  return comoVehiculo(
    await requestJson(`/vehiculos/${id}`, { method: 'PATCH', body: { activo: false }, token }),
  )
}

// Vuelve a contar en la flota y a recibir registros, por ejemplo al salir del taller.
export async function activarVehiculo(id: number, token: string): Promise<Vehiculo> {
  return comoVehiculo(
    await requestJson(`/vehiculos/${id}`, { method: 'PATCH', body: { activo: true }, token }),
  )
}

// Solo para un vehículo sin registros; core-service responde 204, sin cuerpo.
export async function eliminarVehiculo(id: number, token: string): Promise<void> {
  await requestJson(`/vehiculos/${id}`, { method: 'DELETE', token })
}

// Un core-service anterior no manda los campos del ahorro: Vercel y Railway no publican al mismo tiempo, y
// también faltan si se vuelve a una versión anterior. Sin ellos, las listas siguen y no se nombra el ahorro.
function comoIngreso(data: unknown): Ingreso {
  if (!esIngreso(data)) throw formatoInesperado()
  return { ...data, ahorro_prima: data.ahorro_prima ?? null }
}

function esIngreso(data: unknown): data is Omit<Ingreso, 'ahorro_prima'> & Partial<Pick<Ingreso, 'ahorro_prima'>> {
  return esObjeto(data) && Number.isInteger(data.id) && Number.isInteger(data.vehiculo_id) &&
    (data.tipo === 'TAXI' || data.tipo === 'INDRIVE') && typeof data.fecha === 'string' &&
    Number.isInteger(data.valor) && (Number.isInteger(data.cuota_referencia) || data.cuota_referencia === null) &&
    (typeof data.motivo === 'string' || data.motivo === null) && (typeof data.nota === 'string' || data.nota === null) &&
    (Number.isInteger(data.ahorro_prima) || (data.ahorro_prima ?? null) === null)
}

export async function listarIngresos(id: number, token: string): Promise<Ingreso[]> {
  const data = await requestJson(`/vehiculos/${id}/ingresos`, { token })
  if (!Array.isArray(data)) throw formatoInesperado()
  return data.map(comoIngreso)
}

export async function crearIngreso(id: number, datos: DatosIngreso, token: string): Promise<IngresoCreado> {
  const data = await requestJson(`/vehiculos/${id}/ingresos`, { method: 'POST', body: datos, token })
  const omitido = esObjeto(data) ? data.ahorro_omitido : null
  return {
    ...comoIngreso(data),
    ahorro_omitido: omitido === 'CATEGORIA_DESACTIVADA' || omitido === 'YA_REGISTRADO' ? omitido : null,
  }
}

export async function obtenerIngreso(id: string, token: string): Promise<IngresoConVehiculo> {
  const data = await requestJson(`/ingresos/${encodeURIComponent(id)}`, { token })
  const vehiculo = esObjeto(data) ? data.vehiculo : null
  const conVehiculo =
    esObjeto(vehiculo) &&
    Number.isInteger(vehiculo.id) &&
    typeof vehiculo.placa === 'string' &&
    (vehiculo.tipo === 'TAXI' || vehiculo.tipo === 'PARTICULAR') &&
    typeof vehiculo.activo === 'boolean'
  if (!esIngreso(data) || !conVehiculo) throw formatoInesperado()
  return { ...comoIngreso(data), vehiculo } as IngresoConVehiculo
}

export async function actualizarIngreso(id: number, datos: DatosIngreso, token: string): Promise<Ingreso> {
  return comoIngreso(await requestJson(`/ingresos/${id}`, { method: 'PATCH', body: datos, token }))
}

// La eliminación es definitiva; core-service responde 204, sin cuerpo.
export async function eliminarIngreso(id: number, token: string): Promise<void> {
  await requestJson(`/ingresos/${id}`, { method: 'DELETE', token })
}
