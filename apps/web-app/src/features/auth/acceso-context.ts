import { createContext, useContext } from 'react'
import type { Titular } from '../../types/sesion.ts'

// comprobando: al abrir la página, mientras se intenta renovar con la cookie.
// sesion-vencida: la sesión terminó mientras se usaba la app, sin pulsar «Cerrar
// sesión»; al volver a ingresar, regresa a la página donde estaba.
// sin-conexion: no se pudo comprobar la sesión, o el servidor no respondió al cargar una página,
// después de insistir. La cookie puede seguir vigente: la página de ingreso ofrece reintentar; si
// no hubo respuesta, sin las casillas del correo y la contraseña.
// El aviso cuando la sesión vence mientras se usa la app.
export const SESION_TERMINADA = 'Tu sesión terminó. Vuelve a ingresar.'

export type EstadoAcceso = 'comprobando' | 'con-sesion' | 'sin-sesion' | 'sesion-vencida' | 'sin-conexion'

export interface Acceso {
  estado: EstadoAcceso
  titular: Titular | null
  // Mensaje para la página de ingreso después de cerrar la sesión, de que venza o de una falla al comprobarla.
  aviso: string | null
  // La comprobación de la sesión se está demorando: el servidor puede estar despertando.
  tardando: boolean
  ingresar: (correo: string, contrasena: string) => Promise<void>
  // Falla si core-service no confirma el cierre: la cookie de renovación sigue
  // vigente, así que la sesión no se da por cerrada.
  cerrarSesion: () => Promise<void>
  // Vuelve a comprobar la sesión después de «sin-conexion».
  reintentar: () => void
  // Una página no pudo cargar porque el servidor no respondió: lleva a la
  // página de ingreso, que recuerda a dónde volver (decisión de Ivan del
  // 30/11/2026, a partir de una indicación del instructor).
  perderConexion: () => void
  // Hace una petición con el token de acceso. Si core-service responde 401
  // SESION_REQUERIDA, renueva una vez y la repite; si no se puede renovar,
  // termina la sesión.
  conSesion: <T>(peticion: (token: string) => Promise<T>) => Promise<T>
}

export const AccesoContext = createContext<Acceso | null>(null)

export function useAcceso(): Acceso {
  const acceso = useContext(AccesoContext)
  if (!acceso) throw new Error('useAcceso necesita un AccesoProvider.')
  return acceso
}
