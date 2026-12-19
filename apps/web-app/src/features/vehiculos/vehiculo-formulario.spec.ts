import { describe, expect, it } from 'vitest'
import {
  cambiosParaEnviar,
  camposVisibles,
  datosParaEnviar,
  erroresDelServidor,
  limpiarPlaca,
  validar,
  validarCampo,
  valoresIniciales,
  type ValoresVehiculo,
} from './vehiculo-formulario.ts'
import type { Vehiculo } from '../../types/vehiculo.ts'

const taxi = (cambios: Partial<ValoresVehiculo> = {}): ValoresVehiculo => ({
  placa: 'ABC123',
  marca: 'Marca',
  modelo: 'Modelo',
  tipo: 'TAXI',
  conductor: '',
  cuota: '70.000',
  indrive: false,
  ...cambios,
})

describe('placa', () => {
  it('queda sin espacios y en mayúsculas, como en core-service', () => {
    expect(limpiarPlaca(' abc 123 ')).toBe('ABC123')
  })

  it('lleva solo letras y números, hasta 10', () => {
    expect(validarCampo('placa', taxi({ placa: '' }))).toBe('Escribe la placa.')
    expect(validarCampo('placa', taxi({ placa: 'ABC-123' }))).toBe('La placa lleva solo letras y números, hasta 10.')
    expect(validarCampo('placa', taxi({ placa: 'A'.repeat(11) }))).toBe('La placa lleva solo letras y números, hasta 10.')
    expect(validarCampo('placa', taxi({ placa: 'A'.repeat(10) }))).toBeUndefined()
  })
})

describe('campos de cada tipo', () => {
  it('el taxi lleva conductor y cuota; el particular, inDrive', () => {
    expect(camposVisibles('TAXI')).toEqual(['tipo', 'placa', 'marca', 'modelo', 'conductor', 'cuota'])
    expect(camposVisibles('PARTICULAR')).toEqual(['tipo', 'placa', 'marca', 'modelo', 'indrive'])
    expect(camposVisibles('')).toEqual(['tipo', 'placa', 'marca', 'modelo'])
  })

  it('sin tipo elegido, lo pide', () => {
    expect(validar(taxi({ tipo: '' }))).toEqual({ tipo: 'Elige si es taxi o particular.' })
  })

  it('un particular no revisa la cuota que quedó escrita', () => {
    expect(validar(taxi({ tipo: 'PARTICULAR', cuota: 'abc' }))).toEqual({})
  })
})

describe('cuota del taxi', () => {
  it('explica cada cuota que no sirve', () => {
    expect(validarCampo('cuota', taxi({ cuota: '' }))).toBe('Escribe la cuota diaria del taxi.')
    expect(validarCampo('cuota', taxi({ cuota: '-70000' }))).toBe('La cuota no puede ser negativa.')
    expect(validarCampo('cuota', taxi({ cuota: '70000,5' }))).toBe('Escribe la cuota en pesos, sin decimales.')
    expect(validarCampo('cuota', taxi({ cuota: '2147483648' }))).toBe('La cuota es demasiado alta.')
    expect(validarCampo('cuota', taxi({ cuota: '2.147.483.647' }))).toBeUndefined()
    expect(validarCampo('cuota', taxi({ cuota: '7.0000' }))).toBe('Escribe la cifra en pesos, como 70.000.')
  })
})

describe('textos', () => {
  it('marca y modelo son obligatorios, hasta 60; el conductor, hasta 80', () => {
    expect(validarCampo('marca', taxi({ marca: '  ' }))).toBe('Escribe la marca.')
    expect(validarCampo('modelo', taxi({ modelo: 'a'.repeat(61) }))).toBe('El modelo tiene hasta 60 caracteres.')
    expect(validarCampo('conductor', taxi({ conductor: 'a'.repeat(81) }))).toBe('El nombre del conductor tiene hasta 80 caracteres.')
    expect(validarCampo('conductor', taxi())).toBeUndefined()
  })
})

describe('lo que se envía', () => {
  it('el taxi no se habilita para inDrive y su conductor vacío va como null', () => {
    expect(datosParaEnviar(taxi({ indrive: true, marca: ' Marca ' }))).toEqual({
      placa: 'ABC123',
      marca: 'Marca',
      modelo: 'Modelo',
      tipo: 'TAXI',
      habilitado_indrive: false,
      conductor: null,
      cuota_diaria: 70000,
    })
  })

  it('el particular no lleva conductor ni cuota', () => {
    const datos = datosParaEnviar(taxi({ tipo: 'PARTICULAR', conductor: 'Ana', indrive: true }))
    expect(datos).toMatchObject({ tipo: 'PARTICULAR', habilitado_indrive: true, conductor: null, cuota_diaria: null })
  })
})

describe('lo que se envía al editar', () => {
  const cargado: Vehiculo = {
    id: 1, placa: 'XYZ789', marca: 'Marca', modelo: 'Modelo', tipo: 'TAXI',
    habilitado_indrive: false, conductor: 'Ana', cuota_diaria: 60000, activo: true,
  }
  const cambios = (nuevos: Partial<ValoresVehiculo>) => cambiosParaEnviar({ ...valoresIniciales(cargado), ...nuevos }, cargado)

  it('solo lo que cambió: la cuota que no se tocó no va', () => {
    expect(cambios({ conductor: 'Ana María' })).toEqual({ conductor: 'Ana María' })
    expect(cambios({ conductor: '' })).toEqual({ conductor: null })
    expect(cambios({ cuota: '65000' })).toEqual({ cuota_diaria: 65000 })
    expect(cambios({ cuota: '60000' })).toEqual({})
  })

  it('al pasar de taxi a particular, quita la cuota y el conductor', () => {
    expect(cambios({ tipo: 'PARTICULAR' })).toEqual({ tipo: 'PARTICULAR', conductor: null, cuota_diaria: null })
  })
})

describe('mensajes de core-service', () => {
  it('cuota_diaria va debajo de la cuota del taxi', () => {
    expect(erroresDelServidor({ cuota_diaria: 'x' }, 'TAXI')).toEqual({ errores: { cuota: 'x' }, sinCampo: false })
  })

  it('un campo que no está en pantalla pasa al mensaje general', () => {
    expect(erroresDelServidor({ cuota_diaria: 'x' }, 'PARTICULAR')).toEqual({ errores: {}, sinCampo: true })
    expect(erroresDelServidor({ otro: 'x' }, 'TAXI')).toEqual({ errores: {}, sinCampo: true })
  })
})
