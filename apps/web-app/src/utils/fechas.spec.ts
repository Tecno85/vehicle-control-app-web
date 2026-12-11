import { describe, expect, it } from 'vitest'
import { saludoSegunHora } from './fechas.ts'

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
