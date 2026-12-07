import { describe, expect, it } from 'vitest'
import { ApiError } from '../../api/api-client.ts'
import { mensajeDelNombre, ordenarCategorias, validarNombreCategoria } from './categoria-formulario.ts'

describe('nombre de la categoría', () => {
  it('es obligatorio y tiene hasta 40 caracteres', () => {
    expect(validarNombreCategoria('  ')).toBe('Escribe el nombre de la categoría.')
    expect(validarNombreCategoria('a'.repeat(41))).toBe('El nombre tiene hasta 40 caracteres.')
    expect(validarNombreCategoria(` ${'a'.repeat(40)} `)).toBeUndefined()
  })

  it('muestra el mensaje del nombre que manda core-service, o el general', () => {
    expect(mensajeDelNombre(new ApiError('Revisa los datos.', 409, 'X', { nombre: 'Ya tienes esa categoría.' }))).toBe('Ya tienes esa categoría.')
    expect(mensajeDelNombre(new ApiError('Sin conexión.'))).toBe('Sin conexión.')
    expect(mensajeDelNombre(new Error('otro'))).toBe('Ocurrió un error inesperado. Vuelve a intentarlo.')
  })
})

describe('orden de las categorías', () => {
  it('por nombre, sin distinguir mayúsculas ni tildes, como core-service', () => {
    const nombres = ['Repuestos', 'ahorro prima conductor', 'Árbol', 'Combustible'].map((nombre, id) => ({ id, nombre, activo: true }))
    expect(ordenarCategorias(nombres).map((c) => c.nombre)).toEqual(['ahorro prima conductor', 'Árbol', 'Combustible', 'Repuestos'])
  })
})
