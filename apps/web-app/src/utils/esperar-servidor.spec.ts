import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/api-client.ts'
import { AVISO_DEMORA_MS, ESPERA_MAXIMA_MS, PAUSA_MS, esperarServidor } from './esperar-servidor.ts'

const dormido = () => new ApiError('Sin cuerpo', 502)

describe('esperar a que el servidor despierte', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('si responde pronto, consulta una vez y no avisa', async () => {
    const consultar = vi.fn(async () => 'datos')
    const alTardar = vi.fn()
    await expect(esperarServidor(consultar, { alTardar })).resolves.toBe('datos')
    await vi.advanceTimersByTimeAsync(ESPERA_MAXIMA_MS)
    expect(consultar).toHaveBeenCalledTimes(1)
    expect(alTardar).not.toHaveBeenCalled()
  })

  it('si está dormido, insiste hasta que responde y avisa de la demora', async () => {
    const consultar = vi.fn<() => Promise<string>>()
      .mockRejectedValueOnce(dormido())
      .mockRejectedValueOnce(dormido())
      .mockResolvedValue('datos')
    const alTardar = vi.fn()
    const espera = esperarServidor(consultar, { alTardar })
    await vi.advanceTimersByTimeAsync(AVISO_DEMORA_MS)
    expect(alTardar).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(PAUSA_MS)
    await expect(espera).resolves.toBe('datos')
    expect(consultar).toHaveBeenCalledTimes(3)
  })

  it('si no despierta, se rinde con el último error', async () => {
    const consultar = vi.fn(async () => { throw dormido() })
    const espera = expect(esperarServidor(consultar, { alTardar: vi.fn() })).rejects.toMatchObject({ status: 502 })
    await vi.advanceTimersByTimeAsync(ESPERA_MAXIMA_MS)
    await espera
    const intentos = consultar.mock.calls.length
    await vi.advanceTimersByTimeAsync(ESPERA_MAXIMA_MS)
    expect(consultar).toHaveBeenCalledTimes(intentos)
  })

  it.each([
    ['core-service respondió con un error', new ApiError('Hasura', 503, 'SERVICIO_NO_DISPONIBLE')],
    ['la sesión terminó', new ApiError('Sesión', 401, 'SESION_VENCIDA')],
  ])('si %s, no insiste', async (_caso, error) => {
    const consultar = vi.fn(async () => { throw error })
    await expect(esperarServidor(consultar, { alTardar: vi.fn() })).rejects.toBe(error)
    expect(consultar).toHaveBeenCalledTimes(1)
  })

  it('sin internet, no insiste', async () => {
    vi.stubGlobal('navigator', { onLine: false })
    const consultar = vi.fn(async () => { throw new ApiError('Sin conexión') })
    await expect(esperarServidor(consultar, { alTardar: vi.fn() })).rejects.toThrow('Sin conexión')
    expect(consultar).toHaveBeenCalledTimes(1)
  })

  it('si la página ya no está, deja de insistir', async () => {
    let vigente = true
    const consultar = vi.fn(async () => { throw dormido() })
    const espera = expect(esperarServidor(consultar, { alTardar: vi.fn(), sigueVigente: () => vigente })).rejects.toMatchObject({ status: 502 })
    vigente = false
    await vi.advanceTimersByTimeAsync(PAUSA_MS)
    await espera
    expect(consultar).toHaveBeenCalledTimes(1)
  })
})
