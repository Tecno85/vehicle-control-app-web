import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { obtenerVehiculo } from './vehiculos.api.ts'

const detalle = {
  id: 1,
  placa: 'XYZ789',
  marca: 'Marca',
  modelo: 'Taxi',
  tipo: 'TAXI',
  habilitado_indrive: false,
  conductor: null,
  cuota_diaria: 65000,
  activo: true,
  registros: { ingresos: 0, gastos: 0, documentos: 0 },
  totales: { mes: '2026-12', ingresos: 0, gastos: 0, neto: 0, registros: { ingresos: 0, gastos: 0 } },
  documentos: { SOAT: null, TECNOMECANICA: null },
}

function responder(cuerpo: unknown) {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify(cuerpo), { status: 200 })))
}

beforeEach(() => vi.stubEnv('VITE_API_URL', 'http://localhost:3000/api'))
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('obtenerVehiculo', () => {
  it('acepta los totales con el conteo del mes', async () => {
    responder(detalle)
    await expect(obtenerVehiculo('1', 'token')).resolves.toMatchObject({ totales: { registros: { ingresos: 0, gastos: 0 } } })
  })

  it('acepta los totales sin el conteo, como los da un core-service anterior', async () => {
    const { registros: _sinConteo, ...totales } = detalle.totales
    responder({ ...detalle, totales })
    await expect(obtenerVehiculo('1', 'token')).resolves.toMatchObject({ totales: { mes: '2026-12' } })
  })

  it('rechaza un conteo mal formado', async () => {
    responder({ ...detalle, totales: { ...detalle.totales, registros: { ingresos: 'uno', gastos: 0 } } })
    await expect(obtenerVehiculo('1', 'token')).rejects.toThrow()
  })
})
