import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  cerrarSesion as cerrarSesionApi,
  ingresar as ingresarApi,
  renovarSesion,
} from '../../api/sesion.api.ts'
import type { SesionIniciada, Titular } from '../../types/sesion.ts'
import { AccesoContext, SESION_TERMINADA, type Acceso, type EstadoAcceso } from './acceso-context.ts'
import { esperarServidor } from '../../utils/esperar-servidor.ts'
import { avisoSinComprobar, conRenovacion, esNoAutorizado, esOtraCuenta, exigirMismaCuenta, SIN_CONEXION } from './acceso-reglas.ts'

const LLAVE_SESION = 'control-vehicular-sesion'

// Si la misma renovación llega dos veces a core-service, este cierra ese ingreso.
// navigator.locks hace esperar a las demás pestañas mientras una renueva o cierra.
function enOrden<T>(tarea: () => Promise<T>): Promise<T> {
  if (!('locks' in navigator)) return tarea()
  return navigator.locks.request(LLAVE_SESION, () => tarea())
}

export function AccesoProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoAcceso>('comprobando')
  const [titular, setTitular] = useState<Titular | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)
  const [tardando, setTardando] = useState(false)
  // El token de acceso vive solo en memoria, nunca en localStorage ni sessionStorage.
  // Al recargar se pierde, y la cookie de renovación trae uno nuevo.
  const token = useRef<string | null>(null)
  // La cuenta de esta pestaña, para notar si la renovación trae la de otra.
  const correo = useRef<string | null>(null)
  // Una sola renovación a la vez dentro de la pestaña: en desarrollo, StrictMode
  // ejecuta dos veces el efecto de abajo.
  const renovacionEnCurso = useRef<Promise<string> | null>(null)

  const abrir = useCallback((sesion: SesionIniciada) => {
    token.current = sesion.tokenAcceso
    correo.current = sesion.titular.correo
    setTitular(sesion.titular)
    setAviso(null)
    setEstado('con-sesion')
  }, [])

  const terminar = useCallback((mensaje: string | null, nuevoEstado: EstadoAcceso = 'sin-sesion') => {
    token.current = null
    correo.current = null
    setTitular(null)
    setAviso(mensaje)
    setEstado(nuevoEstado)
  }, [])

  const renovar = useCallback((): Promise<string> => {
    renovacionEnCurso.current ??= enOrden(renovarSesion)
      .then((sesion) => {
        exigirMismaCuenta(sesion, correo.current)
        abrir(sesion)
        return sesion.tokenAcceso
      })
      .finally(() => {
        renovacionEnCurso.current = null
      })
    return renovacionEnCurso.current
  }, [abrir])

  // Si la cookie de renovación sigue vigente, la sesión continúa sin pedir la
  // contraseña. Un 401 quiere decir que no hay sesión y lleva a la página de
  // ingreso; cualquier otra falla (sin conexión, tiempo agotado o Hasura
  // caído) no dice nada de la sesión, así que se ofrece reintentar. Si el servidor
  // no responde, antes se insiste unos segundos: puede estar despertando.
  const comprobar = useCallback(() => {
    esperarServidor(renovar, { alTardar: () => setTardando(true) }).catch((error: unknown) => {
      if (esNoAutorizado(error)) terminar(esOtraCuenta(error) ? error.message : null)
      else {
        setAviso(avisoSinComprobar(error))
        setEstado('sin-conexion')
      }
    }).finally(() => setTardando(false))
  }, [renovar, terminar])

  // Al abrir la página.
  useEffect(() => {
    comprobar()
  }, [comprobar])

  const reintentar = useCallback(() => {
    setEstado('comprobando')
    comprobar()
  }, [comprobar])

  const perderConexion = useCallback(() => {
    setAviso(SIN_CONEXION)
    setEstado('sin-conexion')
  }, [])

  const conSesion = useCallback(
    <T,>(peticion: (token: string) => Promise<T>): Promise<T> =>
      conRenovacion(peticion, token.current, renovar, (error) =>
        terminar(esOtraCuenta(error) ? error.message : SESION_TERMINADA, 'sesion-vencida'),
      ),
    [renovar, terminar],
  )

  const ingresar = useCallback(
    async (correoEscrito: string, contrasena: string) => {
      abrir(await ingresarApi(correoEscrito, contrasena))
    },
    [abrir],
  )

  // Si core-service no confirma, el error llega a quien llamó: borrar solo el
  // token de memoria dejaría la cookie vigente, y al recargar la sesión volvería.
  const cerrarSesion = useCallback(async () => {
    await enOrden(cerrarSesionApi)
    terminar('Cerraste tu sesión.')
  }, [terminar])

  const valor = useMemo<Acceso>(
    () => ({ estado, titular, aviso, tardando, ingresar, cerrarSesion, reintentar, perderConexion, conSesion }),
    [estado, titular, aviso, tardando, ingresar, cerrarSesion, reintentar, perderConexion, conSesion],
  )

  return <AccesoContext value={valor}>{children}</AccesoContext>
}
