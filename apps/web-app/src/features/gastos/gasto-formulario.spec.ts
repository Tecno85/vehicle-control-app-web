import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Categoria, Gasto } from '../../types/gasto.ts'
import {
  categoriasParaElegir,
  datosParaEnviar,
  erroresDelServidor,
  unirCategorias,
  validar,
  validarCampo,
  type ValoresGasto,
} from './gasto-formulario.ts'

const valores = (cambios: Partial<ValoresGasto> = {}): ValoresGasto => ({
  fecha: '2026-12-07',
  valor: '85.000',
  categoria: '1',
  descripcion: 'Tanqueo',
  ...cambios,
})
const categoria = (id: number, nombre: string, activo = true): Categoria => ({ id, nombre, activo })

// Hoy, en Bogotá, es el 7 de diciembre de 2026.
beforeEach(() => vi.useFakeTimers({ now: new Date('2026-12-07T15:00:00Z') }))
afterEach(() => vi.useRealTimers())

describe('campos del gasto', () => {
  it('un gasto completo no tiene errores', () => {
    expect(validar(valores())).toEqual({})
  })

  it('la fecha existe y no es posterior a hoy', () => {
    expect(validarCampo('fecha', valores({ fecha: '2026-11-31' }))).toBe('Escribe una fecha válida.')
    expect(validarCampo('fecha', valores({ fecha: '2026-12-08' }))).toBe('La fecha no puede ser posterior a hoy.')
  })

  it('el valor es mayor que cero, en pesos y sin decimales', () => {
    expect(validarCampo('valor', valores({ valor: '' }))).toBe('Escribe el valor del gasto.')
    for (const valor of ['0', '000', '-5.000']) {
      expect(validarCampo('valor', valores({ valor }))).toBe('El valor debe ser mayor que cero.')
    }
    expect(validarCampo('valor', valores({ valor: '85000,5' }))).toBe('Escribe el valor en pesos, sin decimales.')
    expect(validarCampo('valor', valores({ valor: '2147483648' }))).toBe('El valor es demasiado alto.')
    for (const valor of ['85.5', '8.5000']) {
      expect(validarCampo('valor', valores({ valor }))).toBe('Escribe la cifra en pesos, como 70.000.')
    }
    expect(validarCampo('valor', valores({ valor: '$ 85.000' }))).toBeUndefined()
  })

  it('pide la categoría y la descripción, hasta 120 caracteres', () => {
    expect(validarCampo('categoria', valores({ categoria: '' }))).toBe('Elige una categoría.')
    expect(validarCampo('descripcion', valores({ descripcion: '  ' }))).toBe('Escribe la descripción del gasto.')
    expect(validarCampo('descripcion', valores({ descripcion: 'a'.repeat(121) }))).toBe('La descripción tiene hasta 120 caracteres.')
  })

  it('envía números y la descripción sin espacios de más', () => {
    expect(datosParaEnviar(valores({ valor: '$ 85.000', descripcion: ' Tanqueo ' }))).toEqual({
      fecha: '2026-12-07',
      valor: 85000,
      categoria_id: 1,
      descripcion: 'Tanqueo',
    })
  })
})

describe('categorías para elegir', () => {
  const lavado = categoria(2, 'Lavado')
  const combustible = categoria(1, 'combustible')
  const repuestos = categoria(3, 'Repuestos', false)

  it('solo las activas, por nombre sin distinguir mayúsculas', () => {
    expect(categoriasParaElegir([lavado, repuestos, combustible])).toEqual([combustible, lavado])
  })

  it('al editar, conserva la categoría desactivada del gasto', () => {
    const gasto = { categoria_id: 3, categoria: repuestos } as Gasto
    expect(categoriasParaElegir([lavado, repuestos, combustible], gasto)).toEqual([combustible, lavado, repuestos])
  })

  it('suma las creadas en el formulario sin repetir', () => {
    const nueva = categoria(4, 'Seguros')
    expect(unirCategorias([lavado, nueva], [nueva, combustible])).toEqual([lavado, nueva, combustible])
  })
})

describe('mensajes de core-service', () => {
  it('categoria_id va debajo de la categoría; lo demás, al mensaje general', () => {
    expect(erroresDelServidor({ categoria_id: 'x' })).toEqual({ errores: { categoria: 'x' }, sinCampo: false })
    expect(erroresDelServidor({ vehiculo: 'x' })).toEqual({ errores: {}, sinCampo: true })
  })
})
