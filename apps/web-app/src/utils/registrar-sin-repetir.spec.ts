import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../api/api-client.ts'
import { registrarSinRepetir, YA_GUARDADO, type EnvioDudoso } from './registrar-sin-repetir.ts'

interface Datos {
  fecha: string
  valor: number
}
type Guardado = Datos & { id: number }

const LAVADO: Datos = { fecha: '2026-12-18', valor: 20000 }

describe('registrar sin repetir al reintentar', () => {
  let base: Guardado[]
  let dudoso: { current: EnvioDudoso<Datos> | null }
  const listar = vi.fn(async () => [...base])

  // Guarda y responde; con `falla`, guarda (o no) y lanza el error.
  function enviar(datos: Datos, previos: Guardado[] | null, falla?: { error: ApiError; guarda: boolean }) {
    return registrarSinRepetir<Datos, Guardado>(dudoso, {
      datos,
      previos,
      listar,
      crear: async () => {
        const nuevo = { ...datos, id: base.length + 1 }
        if (!falla || falla.guarda) base.push(nuevo)
        if (falla) throw falla.error
        return nuevo
      },
    })
  }
  const sinRespuesta = new ApiError('El servidor no respondió a tiempo.')
  const servicioCaido = new ApiError('No pudimos consultar…', 503, 'SERVICIO_NO_DISPONIBLE')

  beforeEach(() => {
    base = [{ ...LAVADO, id: 1 }]
    dudoso = { current: null }
    listar.mockClear()
  })

  it('sin fallas, guarda sin consultar la lista, también dos registros iguales', async () => {
    await enviar(LAVADO, [...base])
    await enviar(LAVADO, [...base])
    expect(base).toHaveLength(3)
    expect(listar).not.toHaveBeenCalled()
  })

  it.each([sinRespuesta, servicioCaido])('si se guardó y se perdió la respuesta, el reintento no lo repite', async (error) => {
    await expect(enviar(LAVADO, [...base], { error, guarda: true })).rejects.toBe(error)
    await expect(enviar(LAVADO, [...base])).resolves.toMatchObject({ id: 2 })
    expect(base).toHaveLength(2)
    expect(dudoso.current).toBeNull()
  })

  it('si no se guardó, el reintento lo guarda aunque ya hubiera uno igual', async () => {
    await expect(enviar(LAVADO, [...base], { error: sinRespuesta, guarda: false })).rejects.toBe(sinRespuesta)
    await enviar(LAVADO, [...base])
    expect(base).toHaveLength(2)
  })

  it('si se guardó y la persona cambió los datos, avisa una vez y después guarda el otro', async () => {
    const otro = { ...LAVADO, valor: 25000 }
    await expect(enviar(LAVADO, [...base], { error: sinRespuesta, guarda: true })).rejects.toBe(sinRespuesta)
    await expect(enviar(otro, [...base])).rejects.toMatchObject({ codigo: YA_GUARDADO })
    expect(base).toHaveLength(2)
    await enviar(otro, [...base])
    expect(base).toHaveLength(3)
  })

  it('si la lista no se puede consultar, no envía y lo vuelve a comprobar después', async () => {
    await expect(enviar(LAVADO, [...base], { error: sinRespuesta, guarda: true })).rejects.toBe(sinRespuesta)
    listar.mockRejectedValueOnce(sinRespuesta)
    await expect(enviar(LAVADO, [...base])).rejects.toBe(sinRespuesta)
    expect(base).toHaveLength(2)
    await expect(enviar(LAVADO, [...base])).resolves.toMatchObject({ id: 2 })
    expect(base).toHaveLength(2)
  })

  it('un rechazo de core-service no es dudoso: no guardó nada', async () => {
    const rechazo = new ApiError('La fecha no puede ser posterior a hoy.', 422, 'FECHA_FUTURA')
    await expect(enviar(LAVADO, [...base], { error: rechazo, guarda: false })).rejects.toBe(rechazo)
    expect(dudoso.current).toBeNull()
  })
})
