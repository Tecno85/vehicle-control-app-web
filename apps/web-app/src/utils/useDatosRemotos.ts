import { useCallback, useEffect, useState } from 'react'
import { comoApiError, esSinRespuesta, type ApiError } from '../api/api-client.ts'
import { useAcceso } from '../features/auth/acceso-context.ts'
import { esperarServidor } from './esperar-servidor.ts'
import { hayEnvioEnCurso } from './useBorrador.ts'

export type EstadoDatos = 'cargando' | 'listo' | 'error'

export interface DatosRemotos<T> {
  estado: EstadoDatos
  // Mientras se recargan, siguen los datos anteriores: así la página no
  // desaparece ni pierde el foco en cada recarga.
  datos: T | null
  error: ApiError | null
  // La carga se está demorando: el servidor puede estar despertando.
  tardando: boolean
  recargar: () => void
}

interface Respuesta<T> {
  cargar: (token: string) => Promise<T>
  version: number
  datos: T | null
  error: ApiError | null
}

// Datos que vienen de core-service, separados del estado de los formularios. Lo usan todos los
// dominios.
// `cargar` debe ser estable (una función del módulo o un useCallback): si
// cambia, por ejemplo con otro id, se vuelve a cargar desde cero.
export function useDatosRemotos<T>(cargar: (token: string) => Promise<T>): DatosRemotos<T> {
  const { conSesion, perderConexion } = useAcceso()
  const [version, setVersion] = useState(0)
  const [respuesta, setRespuesta] = useState<Respuesta<T> | null>(null)
  // La carga que se está demorando, para no confundirla con una nueva.
  const [demorada, setDemorada] = useState<Pick<Respuesta<T>, 'cargar' | 'version'> | null>(null)

  useEffect(() => {
    let vigente = true
    esperarServidor(() => conSesion(cargar), {
      alTardar: () => {
        if (vigente) setDemorada({ cargar, version })
      },
      sigueVigente: () => vigente,
    }).then(
      (datos) => {
        if (vigente) setRespuesta({ cargar, version, datos, error: null })
      },
      (error: unknown) => {
        if (!vigente) return
        setRespuesta({ cargar, version, datos: null, error: comoApiError(error) })
        // Si el servidor no responde después de insistir, la app pasa a la página de ingreso. Solo al
        // cargar: si falla al guardar, el formulario se queda con lo escrito.
        // Si hay un guardado en curso, la página sigue, y la lista ofrece «Reintentar».
        if (esSinRespuesta(error) && !hayEnvioEnCurso()) perderConexion()
      },
    )
    return () => {
      vigente = false
    }
  }, [conSesion, perderConexion, cargar, version])

  const recargar = useCallback(() => setVersion((anterior) => anterior + 1), [])

  // Cada respuesta guarda con qué `cargar` y qué versión se pidió; así se sabe
  // si es la actual sin cambiar el estado dentro del efecto.
  const propia = respuesta?.cargar === cargar ? respuesta : null
  const alDia = propia?.version === version
  return {
    estado: !alDia ? 'cargando' : propia.error ? 'error' : 'listo',
    datos: propia?.datos ?? null,
    error: alDia ? propia.error : null,
    tardando: !alDia && demorada?.cargar === cargar && demorada.version === version,
    recargar,
  }
}
