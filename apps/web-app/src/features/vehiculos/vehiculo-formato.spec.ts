import { describe, expect, it } from 'vitest'
import { muestraIngresos } from './vehiculo-formato.ts'

const registros = (ingresos: number) => ({ ingresos, gastos: 3, documentos: 0 })

describe('muestraIngresos', () => {
  it('el taxi y el particular con inDrive los muestran aunque estén en 0', () => {
    expect(muestraIngresos({ tipo: 'TAXI', habilitado_indrive: false, registros: registros(0) })).toBe(true)
    expect(muestraIngresos({ tipo: 'PARTICULAR', habilitado_indrive: true, registros: registros(0) })).toBe(true)
  })

  it('el particular sin inDrive solo los muestra si tiene ingresos guardados', () => {
    expect(muestraIngresos({ tipo: 'PARTICULAR', habilitado_indrive: false, registros: registros(0) })).toBe(false)
    expect(muestraIngresos({ tipo: 'PARTICULAR', habilitado_indrive: false, registros: registros(1) })).toBe(true)
  })
})
