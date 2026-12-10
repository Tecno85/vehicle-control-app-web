import { ApiError } from '../../api/api-client.ts'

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
  return destino.pathname + destino.search + destino.hash
}

export function esNoAutorizado(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401
}

// El 401 del guard de core-service, que rechaza el token antes de hacer nada.
// Solo ese se puede repetir sin riesgo de hacer dos veces la misma acción.
export function esSesionRequerida(error: unknown): boolean {
  return esNoAutorizado(error) && (error as ApiError).codigo === 'SESION_REQUERIDA'
}

// Hace la petición con el token de acceso. El token dura 15 minutos: si core-service responde
// 401 SESION_REQUERIDA, renueva una vez y la repite. Si la renovación o la repetición dan 401,
// la sesión terminó.
export async function conRenovacion<T>(
  peticion: (token: string) => Promise<T>,
  tokenActual: string | null,
  renovar: () => Promise<string>,
  alTerminar: () => void,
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
    if (esNoAutorizado(error)) alTerminar()
    throw error
  }
}
