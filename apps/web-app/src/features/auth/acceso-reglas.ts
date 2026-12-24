import { ApiError, esSinRespuesta } from '../../api/api-client.ts'
import type { SesionIniciada } from '../../types/sesion.ts'

// Reglas del acceso sin React, para probarlas por separado: a dónde volver después de
// ingresar y cuándo se renueva la sesión para repetir una petición.

// Un origen que no existe: sirve solo para que URL lea la dirección como lo hará el navegador.
const ORIGEN_PROPIO = 'https://control-vehicular.invalid'

// Página a la que se vuelve al ingresar o al reintentar: solo rutas de esta app, nunca otro sitio
// ni la misma página de ingreso. URL lee la dirección igual que el navegador, que convierte
// «/\otro.sitio» y «/<tabulador>/otro.sitio» en «//otro.sitio» (hallazgo LOW-1 de la auditoría
// de la sesión 25).
export function destinoDe(volver: string | null): string {
  if (!volver?.startsWith('/') || !URL.canParse(volver, ORIGEN_PROPIO)) return '/'
  const destino = new URL(volver, ORIGEN_PROPIO)
  if (destino.origin !== ORIGEN_PROPIO || destino.pathname.startsWith('/ingresar')) return '/'
  // Al resolver «/.//otro.sitio», URL quita el punto y la ruta queda como «//otro.sitio».
  if (destino.pathname.startsWith('//')) return '/'
  return destino.pathname + destino.search + destino.hash
}

export function esNoAutorizado(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401
}

export const SIN_CONEXION = 'No hay conexión con el servidor. Cuando vuelva, pulsa «Reintentar».'

// Por qué no se pudo comprobar la sesión. Si el servidor respondió con un error, no falta la conexión:
// con el límite de solicitudes hay que esperar un minuto (decisión de Ivan del 23/12/2026).
export function avisoSinComprobar(error: unknown): string {
  if (esSinRespuesta(error)) return SIN_CONEXION
  if (error instanceof ApiError && error.status === 429) {
    return 'Hay demasiadas solicitudes en este momento. Espera un minuto y pulsa «Reintentar».'
  }
  return 'No pudimos consultar tus datos en este momento. Espera un momento y pulsa «Reintentar».'
}

const OTRA_CUENTA = 'OTRA_CUENTA'

// La cookie de renovación es una sola para todo el navegador: si en otra pestaña se ingresó con otra
// cuenta, la renovación trae la de esa cuenta. Seguir guardaría en ella lo que se escribió en esta
// (hallazgo A-01 de la revisión del 19/12/2026). Es un 401 porque la sesión de esta pestaña terminó.
export function exigirMismaCuenta(sesion: SesionIniciada, correoDeLaPestana: string | null): void {
  if (correoDeLaPestana !== null && sesion.titular.correo !== correoDeLaPestana) {
    throw new ApiError('En otra pestaña se ingresó con otra cuenta. Vuelve a ingresar.', 401, OTRA_CUENTA)
  }
}

export function esOtraCuenta(error: unknown): error is ApiError {
  return error instanceof ApiError && error.codigo === OTRA_CUENTA
}

// El 401 del guard de core-service, que rechaza el token antes de hacer nada.
// Solo ese se puede repetir sin riesgo de hacer dos veces la misma acción.
export function esSesionRequerida(error: unknown): boolean {
  return esNoAutorizado(error) && (error as ApiError).codigo === 'SESION_REQUERIDA'
}

// Hace la petición con el token de acceso. El token dura 15 minutos: si core-service responde
// 401 SESION_REQUERIDA, renueva una vez y la repite. Si la renovación o la repetición dan 401,
// la sesión terminó; `alTerminar` recibe ese error para explicar el motivo.
export async function conRenovacion<T>(
  peticion: (token: string) => Promise<T>,
  tokenActual: string | null,
  renovar: () => Promise<string>,
  alTerminar: (error: unknown) => void,
): Promise<T> {
  if (tokenActual) {
    try {
      return await peticion(tokenActual)
    } catch (error) {
      if (!esSesionRequerida(error)) throw error
    }
  }
  try {
    return await peticion(await renovar())
  } catch (error) {
    if (esNoAutorizado(error)) alTerminar(error)
    throw error
  }
}
