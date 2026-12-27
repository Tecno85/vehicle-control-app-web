import { describe, expect, it } from 'vitest'
import { fechaEnLista, mesAnterior, mesSiguiente, nombreMes, nombreMesCorto, nombreSemestre, saludoSegunHora } from './fechas.ts'

// Bogotá está en UTC-5 todo el año: las 5:00 a. m. allá son las 10:00 en UTC.
const enBogota = (hora: string) => new Date(`2026-12-11T${hora}:00-05:00`)

describe('saludoSegunHora', () => {
  it('da los buenos días de 5:00 a. m. a 11:59 a. m.', () => {
    expect(saludoSegunHora(enBogota('05:00'))).toBe('Buenos días')
    expect(saludoSegunHora(enBogota('11:59'))).toBe('Buenos días')
  })

  it('da las buenas tardes de 12:00 m. a 6:59 p. m.', () => {
    expect(saludoSegunHora(enBogota('12:00'))).toBe('Buenas tardes')
    expect(saludoSegunHora(enBogota('18:59'))).toBe('Buenas tardes')
  })

  it('da las buenas noches de 7:00 p. m. a 4:59 a. m.', () => {
    expect(saludoSegunHora(enBogota('19:00'))).toBe('Buenas noches')
    expect(saludoSegunHora(enBogota('00:00'))).toBe('Buenas noches')
    expect(saludoSegunHora(enBogota('04:59'))).toBe('Buenas noches')
  })
})

describe('mesAnterior', () => {
  it('resta un mes, también al cambiar de año', () => {
    expect(mesAnterior('2026-12')).toBe('2026-11')
    expect(mesAnterior('2027-01')).toBe('2026-12')
  })
})

describe('mesSiguiente', () => {
  it('suma un mes, también al cambiar de año', () => {
    expect(mesSiguiente('2026-11')).toBe('2026-12')
    expect(mesSiguiente('2026-12')).toBe('2027-01')
  })
})

describe('nombreMesCorto', () => {
  it('da el mes y el año sin «de»', () => {
    expect(nombreMesCorto('2027-01')).toBe('enero 2027')
    expect(nombreMesCorto('2026-09', true)).toBe('Septiembre 2026')
  })
})

describe('nombreMes', () => {
  it('da el mes con el año, o solo el mes', () => {
    expect(nombreMes('2026-12')).toBe('diciembre de 2026')
    expect(nombreMes('2026-12', false, false)).toBe('diciembre')
  })
})

describe('nombreSemestre', () => {
  it('da los meses y el año', () => {
    expect(nombreSemestre('2026-2')).toBe('Julio a diciembre de 2026')
    expect(nombreSemestre('2027-1')).toBe('Enero a junio de 2027')
  })
})

describe('fechaEnLista', () => {
  it('con un mes en el filtro, dice solo el día', () => {
    expect(fechaEnLista('2026-11-04', false)).toBe('Miércoles 4')
    expect(fechaEnLista('2026-11-28', false)).toBe('Sábado 28')
  })

  it('con todos los meses, va completa con el año', () => {
    expect(fechaEnLista('2026-11-04', true)).toMatch(/^Miércoles, 4 de noviembre de 2026$/)
  })
})
