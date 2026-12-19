import { describe, expect, it } from 'vitest'
import { datosParaEnviar, erroresDelServidor, nombrePropuesto, validar, validarCampo, valoresIniciales, type ValoresDocumento } from './documento-formulario.ts'

const valores = (cambios: Partial<ValoresDocumento> = {}): ValoresDocumento => ({
  tipo: 'SOAT',
  nombre: 'SOAT 2027',
  vencimiento: '2027-03-15',
  ...cambios,
})

describe('documento', () => {
  it('un documento completo no tiene errores, aunque ya haya vencido', () => {
    expect(validar(valores())).toEqual({})
    expect(validar(valores({ vencimiento: '2020-01-01' }))).toEqual({})
  })

  it('pide el tipo y el nombre, hasta 80 caracteres', () => {
    expect(validarCampo('tipo', valores({ tipo: '' }))).toBe('Elige SOAT o tecnomecánica.')
    expect(validarCampo('nombre', valores({ nombre: ' ' }))).toBe('Escribe el nombre del documento.')
    expect(validarCampo('nombre', valores({ nombre: 'a'.repeat(81) }))).toBe('El nombre tiene hasta 80 caracteres.')
  })

  it('el vencimiento es una fecha que existe', () => {
    expect(validarCampo('vencimiento', valores({ vencimiento: '' }))).toBe('Escribe una fecha válida.')
    expect(validarCampo('vencimiento', valores({ vencimiento: '2027-02-29' }))).toBe('Escribe una fecha válida.')
    expect(validarCampo('vencimiento', valores({ vencimiento: '2028-02-29' }))).toBeUndefined()
  })

  it('envía el nombre sin espacios de más', () => {
    expect(datosParaEnviar(valores({ nombre: ' SOAT ' }))).toEqual({ tipo: 'SOAT', nombre: 'SOAT', vencimiento: '2027-03-15' })
  })

  it('los mensajes de core-service van debajo de su campo', () => {
    expect(erroresDelServidor({ vencimiento: 'x', archivo: 'y' })).toEqual({ errores: { vencimiento: 'x' }, sinCampo: true })
  })
})

describe('valoresIniciales', () => {
  it('un documento nuevo empieza vacío, o con el tipo del que se renueva', () => {
    expect(valoresIniciales()).toEqual({ tipo: '', nombre: '', vencimiento: '' })
    expect(valoresIniciales(undefined, 'TECNOMECANICA')).toEqual({ tipo: 'TECNOMECANICA', nombre: '', vencimiento: '' })
  })
})

describe('nombrePropuesto', () => {
  it('une el tipo y el año del vencimiento', () => {
    expect(nombrePropuesto({ tipo: 'SOAT', vencimiento: '2027-12-19' })).toBe('SOAT 2027')
    expect(nombrePropuesto({ tipo: 'TECNOMECANICA', vencimiento: '2026-05-01' })).toBe('Tecnomecánica 2026')
  })

  it('queda vacío si falta el tipo o la fecha no es válida', () => {
    expect(nombrePropuesto({ tipo: '', vencimiento: '2027-12-19' })).toBe('')
    expect(nombrePropuesto({ tipo: 'SOAT', vencimiento: '' })).toBe('')
    expect(nombrePropuesto({ tipo: 'SOAT', vencimiento: '2027-02-30' })).toBe('')
  })
})
