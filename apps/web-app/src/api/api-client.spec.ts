import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError, esSinRespuesta, formatoInesperado, requestJson } from './api-client.ts'

// Una respuesta de fetch con su estado y su cuerpo.
function responder(status: number, cuerpo?: unknown) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(cuerpo === undefined ? null : JSON.stringify(cuerpo), { status })),
  )
}

async function errorDe(peticion: Promise<unknown>): Promise<ApiError> {
  const error = await peticion.then(
    () => null,
    (e: unknown) => e,
  )
  if (!(error instanceof ApiError)) throw new Error('Se esperaba un ApiError.')
  return error
}

beforeEach(() => vi.stubEnv('VITE_API_URL', 'http://localhost:3000/api'))
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('errores de core-service', () => {
  it('conserva el estado, el código, el mensaje y los mensajes por campo', async () => {
    responder(400, {
      codigo: 'DATOS_INVALIDOS',
      mensaje: 'Revisa los datos marcados.',
      campos: { placa: 'Escribe la placa.', otro: 5 },
    })
    const error = await errorDe(requestJson('/vehiculos', { method: 'POST', body: {} }))
    expect(error).toMatchObject({ status: 400, codigo: 'DATOS_INVALIDOS', message: 'Revisa los datos marcados.' })
    // Solo los mensajes de texto.
    expect(error.campos).toEqual({ placa: 'Escribe la placa.' })
  })

  it('sin el cuerpo de core-service, da un mensaje general, sin el estado', async () => {
    responder(500)
    const error = await errorDe(requestJson('/vehiculos'))
    expect(error.message).toBe('El servidor tuvo un problema y no respondió. Vuelve a intentarlo en un momento.')
    expect(error.codigo).toBeUndefined()
  })
})

describe('el servidor no respondió', () => {
  it('sin conexión o con tiempo agotado: no hay estado', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new TypeError('Failed to fetch')
      }),
    )
    const sinConexion = await errorDe(requestJson('/vehiculos'))
    expect(sinConexion.message).toBe('No se pudo conectar con el servidor. Vuelve a intentarlo.')
    expect(esSinRespuesta(sinConexion)).toBe(true)

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new DOMException('Tiempo agotado', 'TimeoutError')
      }),
    )
    const sinTiempo = await errorDe(requestJson('/vehiculos'))
    expect(sinTiempo.message).toBe('El servidor no respondió a tiempo. Vuelve a intentarlo.')
    expect(esSinRespuesta(sinTiempo)).toBe(true)
  })

  it('el 502, 503 o 504 del alojamiento, sin el cuerpo de core-service, cuenta como sin respuesta', async () => {
    for (const status of [502, 503, 504]) {
      responder(status)
      expect(esSinRespuesta(await errorDe(requestJson('/vehiculos')))).toBe(true)
    }
  })

  it('el 503 de core-service cuando Hasura falla sí es una respuesta: la página muestra el error', async () => {
    responder(503, { codigo: 'SERVICIO_NO_DISPONIBLE', mensaje: 'No pudimos consultar tus datos en este momento.' })
    expect(esSinRespuesta(await errorDe(requestJson('/vehiculos')))).toBe(false)
  })

  it('un 401 o un error que no es de la API no cuentan como sin respuesta', () => {
    expect(esSinRespuesta(new ApiError('Tu sesión terminó.', 401, 'SESION_VENCIDA'))).toBe(false)
    expect(esSinRespuesta(new Error('otro'))).toBe(false)
    // Una respuesta con otra forma sí llegó: no es falta de conexión.
    expect(esSinRespuesta(formatoInesperado())).toBe(false)
  })
})

describe('cookies', () => {
  it('solo las rutas de /sesion envían la cookie de renovación', async () => {
    responder(200, {})
    await requestJson('/sesion/renovar', { method: 'POST' })
    await requestJson('/vehiculos', { token: 'abc' })
    const llamadas = vi.mocked(fetch).mock.calls
    expect(llamadas[0][1]?.credentials).toBe('include')
    expect(llamadas[1][1]?.credentials).toBe('omit')
    expect(llamadas[1][1]?.headers).toEqual({ Authorization: 'Bearer abc' })
  })
})
