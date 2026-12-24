import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../../api/api-client.ts'
import { avisoSinComprobar, conRenovacion, destinoDe, esOtraCuenta, esSesionRequerida, exigirMismaCuenta, SIN_CONEXION } from './acceso-reglas.ts'

const sesionRequerida = () => new ApiError('Necesitas ingresar…', 401, 'SESION_REQUERIDA')
const sesionVencida = () => new ApiError('Tu sesión terminó…', 401, 'SESION_VENCIDA')

describe('a dónde volver después de ingresar', () => {
  it('vuelve a la página de la app donde estaba, con su consulta', () => {
    expect(destinoDe('/vehiculos/1')).toBe('/vehiculos/1')
    expect(destinoDe('/vehiculos/1/gastos?mes=2026-11')).toBe('/vehiculos/1/gastos?mes=2026-11')
  })

  it('sin destino, o con uno que no empieza en «/», va al inicio', () => {
    expect(destinoDe(null)).toBe('/')
    expect(destinoDe('')).toBe('/')
    expect(destinoDe('vehiculos')).toBe('/')
    expect(destinoDe('https://otro.sitio/vehiculos')).toBe('/')
  })

  it('nunca lleva a otro sitio, aunque la dirección esté disfrazada', () => {
    // El navegador lee las tres como «//otro.sitio».
    expect(destinoDe('//otro.sitio')).toBe('/')
    expect(destinoDe('/\\otro.sitio/vehiculos')).toBe('/')
    expect(destinoDe('/\t/otro.sitio')).toBe('/')
    // URL quita los segmentos con puntos y deja las dos barras al principio.
    expect(destinoDe('/.//otro.sitio')).toBe('/')
    expect(destinoDe('/x/..//otro.sitio/vehiculos')).toBe('/')
    expect(destinoDe('/%2e//otro.sitio')).toBe('/')
  })

  it('no vuelve a la misma página de ingreso', () => {
    expect(destinoDe('/ingresar')).toBe('/')
    expect(destinoDe('/ingresar?volver=/vehiculos')).toBe('/')
  })
})

describe('por qué no se pudo comprobar la sesión', () => {
  it('solo habla de conexión si el servidor no respondió', () => {
    expect(avisoSinComprobar(new ApiError('No se pudo conectar con el servidor.'))).toBe(SIN_CONEXION)
    // El 503 del alojamiento, sin el cuerpo de core-service.
    expect(avisoSinComprobar(new ApiError('Sin cuerpo', 503))).toBe(SIN_CONEXION)
  })

  it('con el límite de solicitudes, pide esperar un minuto', () => {
    expect(avisoSinComprobar(new ApiError('Límite', 429, 'DEMASIADOS_INTENTOS'))).toContain('Espera un minuto')
  })

  it('si core-service respondió con otro error, dice que no pudo consultar', () => {
    expect(avisoSinComprobar(new ApiError('Hasura', 503, 'SERVICIO_NO_DISPONIBLE'))).toContain('No pudimos consultar tus datos')
    expect(avisoSinComprobar(new ApiError('Interno', 500, 'ERROR_INTERNO'))).toContain('No pudimos consultar tus datos')
  })
})

describe('petición con sesión', () => {
  it('con un token vigente, hace la petición una vez y no renueva', async () => {
    const peticion = vi.fn(async (token: string) => `datos con ${token}`)
    const renovar = vi.fn(async () => 'nuevo')
    const alTerminar = vi.fn()

    await expect(conRenovacion(peticion, 'vigente', renovar, alTerminar)).resolves.toBe('datos con vigente')
    expect(peticion).toHaveBeenCalledTimes(1)
    expect(renovar).not.toHaveBeenCalled()
    expect(alTerminar).not.toHaveBeenCalled()
  })

  it('sin token en memoria, como al recargar, renueva primero', async () => {
    const peticion = vi.fn(async (token: string) => `datos con ${token}`)
    await expect(conRenovacion(peticion, null, async () => 'nuevo', vi.fn())).resolves.toBe('datos con nuevo')
    expect(peticion).toHaveBeenCalledTimes(1)
  })

  it('con 401 SESION_REQUERIDA, renueva una vez y repite la petición', async () => {
    const peticion = vi.fn(async (token: string) => {
      if (token === 'vencido') throw sesionRequerida()
      return 'datos'
    })
    const renovar = vi.fn(async () => 'nuevo')

    await expect(conRenovacion(peticion, 'vencido', renovar, vi.fn())).resolves.toBe('datos')
    expect(renovar).toHaveBeenCalledTimes(1)
    expect(peticion.mock.calls).toEqual([['vencido'], ['nuevo']])
  })

  it('no repite una petición rechazada por otro motivo: podría hacer dos veces la misma acción', async () => {
    const conflicto = new ApiError('Ya existe un ingreso…', 409, 'INGRESO_DUPLICADO')
    const otro401 = new ApiError('No autorizado', 401, 'OTRO_CODIGO')
    const sinRespuesta = new ApiError('No se pudo conectar con el servidor.')
    for (const error of [conflicto, otro401, sinRespuesta]) {
      const peticion = vi.fn(async () => {
        throw error
      })
      const renovar = vi.fn(async () => 'nuevo')
      await expect(conRenovacion(peticion, 'vigente', renovar, vi.fn())).rejects.toBe(error)
      expect(peticion).toHaveBeenCalledTimes(1)
      expect(renovar).not.toHaveBeenCalled()
    }
  })

  it('si la renovación da 401, la sesión terminó', async () => {
    const alTerminar = vi.fn()
    const renovar = vi.fn(async () => {
      throw sesionVencida()
    })
    await expect(conRenovacion(vi.fn(), null, renovar, alTerminar)).rejects.toMatchObject({ codigo: 'SESION_VENCIDA' })
    expect(alTerminar).toHaveBeenCalledTimes(1)
  })

  it('si la renovación trae otra cuenta, no repite la petición y la sesión termina', async () => {
    const peticion = vi.fn(async () => {
      throw sesionRequerida()
    })
    const alTerminar = vi.fn()
    const renovar = async () => {
      const sesion = { tokenAcceso: 'de-la-segunda', titular: { nombre: 'Segunda', correo: 'segunda@ejemplo.test' } }
      exigirMismaCuenta(sesion, 'titular@ejemplo.test')
      return sesion.tokenAcceso
    }

    await expect(conRenovacion(peticion, 'vencido', renovar, alTerminar)).rejects.toSatisfy(esOtraCuenta)
    expect(peticion.mock.calls).toEqual([['vencido']])
    expect(alTerminar).toHaveBeenCalledWith(expect.objectContaining({ codigo: 'OTRA_CUENTA' }))
  })

  it('la misma cuenta, o una pestaña que todavía no tiene cuenta, puede renovar', () => {
    const sesion = { tokenAcceso: 't', titular: { nombre: 'Titular', correo: 'titular@ejemplo.test' } }
    expect(() => exigirMismaCuenta(sesion, 'titular@ejemplo.test')).not.toThrow()
    expect(() => exigirMismaCuenta(sesion, null)).not.toThrow()
  })

  it('si la renovación falla sin respuesta, la sesión no se da por terminada', async () => {
    const alTerminar = vi.fn()
    const renovar = vi.fn(async () => {
      throw new ApiError('El servidor no respondió a tiempo.')
    })
    await expect(conRenovacion(vi.fn(), null, renovar, alTerminar)).rejects.toBeInstanceOf(ApiError)
    expect(alTerminar).not.toHaveBeenCalled()
  })

  it('solo el 401 con SESION_REQUERIDA cuenta como token vencido', () => {
    expect(esSesionRequerida(sesionRequerida())).toBe(true)
    expect(esSesionRequerida(sesionVencida())).toBe(false)
    expect(esSesionRequerida(new Error('otro'))).toBe(false)
  })
})
