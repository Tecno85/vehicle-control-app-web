import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  datosParaEnviar,
  erroresDelServidor,
  exigeMotivo,
  primerCampoConError,
  validar,
  validarCampo,
  siguienteDiaSinIngreso,
  valoresIniciales,
  type ReglasIngreso,
  type ValoresIngreso,
} from './ingreso-formulario.ts'

const taxi: ReglasIngreso = { tipo: 'TAXI', cuotaReferencia: 70000 }
const indrive: ReglasIngreso = { tipo: 'INDRIVE', cuotaReferencia: null }
const valores = (cambios: Partial<ValoresIngreso> = {}): ValoresIngreso => ({
  fecha: '2026-12-07',
  valor: '70.000',
  motivo: '',
  nota: '',
  ...cambios,
})

// Hoy, en Bogotá, es el 7 de diciembre de 2026.
beforeEach(() => vi.useFakeTimers({ now: new Date('2026-12-07T15:00:00Z') }))
afterEach(() => vi.useRealTimers())

describe('fecha del ingreso', () => {
  it('acepta hoy y un día atrasado', () => {
    expect(validarCampo('fecha', valores(), taxi)).toBeUndefined()
    expect(validarCampo('fecha', valores({ fecha: '2026-11-30' }), taxi)).toBeUndefined()
  })

  it('rechaza una fecha mal escrita o que no existe, como core-service', () => {
    expect(validarCampo('fecha', valores({ fecha: '7/12/2026' }), taxi)).toBe('Escribe una fecha válida.')
    expect(validarCampo('fecha', valores({ fecha: '2026-02-30' }), taxi)).toBe('Escribe una fecha válida.')
  })

  it('rechaza mañana, con la fecha de Bogotá', () => {
    expect(validarCampo('fecha', valores({ fecha: '2026-12-08' }), taxi)).toBe('La fecha no puede ser posterior a hoy.')
  })
})

describe('valor del ingreso', () => {
  it('acepta cero y el valor con puntos o con el signo de pesos', () => {
    for (const valor of ['0', '70000', '70.000', '$ 70.000']) {
      expect(validarCampo('valor', valores({ valor }), indrive)).toBeUndefined()
    }
  })

  it('explica cada valor que no sirve', () => {
    expect(validarCampo('valor', valores({ valor: '' }), indrive)).toBe('Escribe el valor recibido. Puede ser 0.')
    expect(validarCampo('valor', valores({ valor: '-5.000' }), indrive)).toBe('El valor no puede ser negativo.')
    expect(validarCampo('valor', valores({ valor: '70000,5' }), indrive)).toBe('Escribe el valor recibido en pesos, sin decimales.')
    expect(validarCampo('valor', valores({ valor: '2147483648' }), indrive)).toBe('El valor es demasiado alto.')
  })

  it('rechaza los puntos que no van de mil en mil, que cambiarían la cifra sin avisar', () => {
    for (const valor of ['70.5', '6.0000', '1.20.000', '.70000', '70000.']) {
      expect(validarCampo('valor', valores({ valor }), indrive)).toBe('Escribe la cifra en pesos, como 70.000.')
    }
    expect(validarCampo('valor', valores({ valor: '1.200.000' }), indrive)).toBeUndefined()
    // Un valor así tampoco cuenta como distinto de la cuota mientras no se corrija.
    expect(exigeMotivo(valores({ valor: '7.0000' }), taxi)).toBe(false)
  })
})

describe('motivo del taxi', () => {
  it('se exige si el valor es distinto de la cuota, también si es cero', () => {
    const mensaje = 'Escribe el motivo porque el valor recibido es distinto de la cuota.'
    expect(validarCampo('motivo', valores({ valor: '50.000' }), taxi)).toBe(mensaje)
    expect(validarCampo('motivo', valores({ valor: '0', motivo: '   ' }), taxi)).toBe(mensaje)
    expect(validarCampo('motivo', valores({ valor: '0', motivo: 'No trabajó' }), taxi)).toBeUndefined()
  })

  it('no se exige si el valor es la cuota', () => {
    expect(validarCampo('motivo', valores(), taxi)).toBeUndefined()
  })

  it('tiene hasta 500 caracteres, como la nota', () => {
    expect(validarCampo('motivo', valores({ motivo: 'a'.repeat(501) }), taxi)).toBe('El motivo tiene hasta 500 caracteres.')
    expect(validarCampo('nota', valores({ nota: 'a'.repeat(501) }), taxi)).toBe('La nota tiene hasta 500 caracteres.')
    expect(validarCampo('nota', valores({ nota: `  ${'a'.repeat(500)}  ` }), taxi)).toBeUndefined()
  })
})

describe('el formulario completo', () => {
  it('inDrive no tiene motivo: no se revisa ni se envía', () => {
    expect(validar(valores({ valor: '45.000' }), indrive)).toEqual({})
    expect(datosParaEnviar(valores({ valor: '45.000', motivo: 'viejo' }), indrive)).toEqual({ fecha: '2026-12-07', valor: 45000, nota: '' })
  })

  it('el taxi envía el motivo y la nota sin espacios de más', () => {
    expect(datosParaEnviar(valores({ valor: '$ 50.000', motivo: ' Llovió ', nota: ' ok ' }), taxi)).toEqual({
      fecha: '2026-12-07',
      valor: 50000,
      motivo: 'Llovió',
      nota: 'ok',
    })
  })

  it('el foco va al primer campo con error, en el orden de la pantalla', () => {
    const errores = validar(valores({ fecha: '', valor: '50.000' }), taxi)
    expect(Object.keys(errores)).toEqual(['fecha', 'motivo'])
    expect(primerCampoConError(errores)).toBe('fecha')
  })

  it('los mensajes de core-service van debajo de su campo, si está en pantalla', () => {
    expect(erroresDelServidor({ valor: 'El valor es demasiado alto.' }, taxi)).toEqual({
      errores: { valor: 'El valor es demasiado alto.' },
      sinCampo: false,
    })
    expect(erroresDelServidor({ motivo: 'x' }, indrive)).toEqual({ errores: {}, sinCampo: true })
    expect(erroresDelServidor(undefined, taxi)).toEqual({ errores: {}, sinCampo: false })
  })
})

describe('valoresIniciales', () => {
  it('un ingreso nuevo del taxi empieza con la cuota escrita', () => {
    expect(valoresIniciales(undefined, 65000).valor).toBe('65.000')
  })

  it('un ingreso nuevo sin cuota (inDrive) empieza vacío', () => {
    expect(valoresIniciales(undefined, null).valor).toBe('')
  })

  it('al editar se conserva el valor guardado, no la cuota', () => {
    const ingreso = { id: 1, vehiculo_id: 1, tipo: 'TAXI', fecha: '2026-11-25', valor: 40000, cuota_referencia: 60000, motivo: 'Pico y placa', nota: null, ahorro_prima: null } as const
    expect(valoresIniciales(ingreso, 65000).valor).toBe('40.000')
  })
})

describe('siguienteDiaSinIngreso', () => {
  const hoy = '2026-12-20'

  it('propone el día siguiente al guardado, si no tiene ingreso', () => {
    expect(siguienteDiaSinIngreso('2026-12-14', ['2026-12-14', '2026-12-18'], hoy)).toBe('2026-12-15')
  })

  it('salta los días que ya tienen ingreso, también al cambiar de mes', () => {
    expect(siguienteDiaSinIngreso('2026-12-16', ['2026-12-16', '2026-12-17', '2026-12-18'], hoy)).toBe('2026-12-19')
    expect(siguienteDiaSinIngreso('2026-11-30', ['2026-11-30'], hoy)).toBe('2026-12-01')
  })

  it('sin días libres antes de hoy, o al guardar el de hoy, deja que se proponga hoy', () => {
    expect(siguienteDiaSinIngreso('2026-12-17', ['2026-12-17', '2026-12-18', '2026-12-19'], hoy)).toBeNull()
    expect(siguienteDiaSinIngreso('2026-12-19', ['2026-12-19'], hoy)).toBeNull()
    expect(siguienteDiaSinIngreso(hoy, [hoy], hoy)).toBeNull()
  })
})
