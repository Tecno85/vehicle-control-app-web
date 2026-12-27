import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { listarGastos } from './gastos.api.ts'
import { crearIngreso, listarIngresos, obtenerVehiculo } from './vehiculos.api.ts'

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

  it('acepta el ahorro para la prima, y rechaza uno mal formado', async () => {
    const ahorro_prima = { semestre: '2026-2', valor: 10000, dias: 2, anterior: { semestre: '2026-1', valor: 0, dias: 0 } }
    responder({ ...detalle, ahorro_prima })
    await expect(obtenerVehiculo('1', 'token')).resolves.toMatchObject({ ahorro_prima })
    responder({ ...detalle, ahorro_prima: { ...ahorro_prima, anterior: null } })
    await expect(obtenerVehiculo('1', 'token')).rejects.toThrow()
  })

  it('rechaza un conteo mal formado', async () => {
    responder({ ...detalle, totales: { ...detalle.totales, registros: { ingresos: 'uno', gastos: 0 } } })
    await expect(obtenerVehiculo('1', 'token')).rejects.toThrow()
  })
})

// Vercel y Railway no publican al mismo tiempo (hallazgo 6 de la revisión de código del 26/12/2026).
describe('con un core-service anterior al ahorro automático', () => {
  const ingreso = { id: 1, vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-12-20', valor: 65000, cuota_referencia: 65000, motivo: null, nota: null }
  const gasto = { id: 1, vehiculo_id: 1, categoria_id: 1, fecha: '2026-12-20', valor: 20000, descripcion: 'Lavado', categoria: { id: 1, nombre: 'Lavado', activo: true } }

  it('lee los ingresos y los gastos sin los campos del ahorro', async () => {
    responder([ingreso])
    await expect(listarIngresos(1, 'token')).resolves.toEqual([{ ...ingreso, ahorro_prima: null }])
    responder([gasto])
    await expect(listarGastos(1, 'token')).resolves.toEqual([{ ...gasto, ingreso_id: null }])
  })

  it('al guardar no dice nada del ahorro', async () => {
    responder(ingreso)
    await expect(crearIngreso(1, { fecha: '2026-12-20', valor: 65000, nota: '' }, 'token')).resolves.toMatchObject({ ahorro_prima: null, ahorro_omitido: null })
  })

  it('rechaza un ahorro mal formado', async () => {
    responder([{ ...ingreso, ahorro_prima: 'cinco mil' }])
    await expect(listarIngresos(1, 'token')).rejects.toThrow()
  })
})
