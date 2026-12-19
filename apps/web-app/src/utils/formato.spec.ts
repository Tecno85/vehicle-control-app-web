import { describe, expect, it } from 'vitest'
import { conPuntosDeMiles } from './formato.ts'

describe('conPuntosDeMiles', () => {
  it('pone los puntos de miles a una cifra escrita sin ellos', () => {
    expect(conPuntosDeMiles('35000')).toBe('35.000')
    expect(conPuntosDeMiles('1200000')).toBe('1.200.000')
    expect(conPuntosDeMiles('$ 70000')).toBe('70.000')
    expect(conPuntosDeMiles('0')).toBe('0')
  })

  it('deja igual lo que ya está bien o todavía no es una cifra válida', () => {
    expect(conPuntosDeMiles('35.000')).toBe('35.000')
    expect(conPuntosDeMiles('')).toBe('')
    expect(conPuntosDeMiles('35.00')).toBe('35.00')
    expect(conPuntosDeMiles('35a')).toBe('35a')
    expect(conPuntosDeMiles('99999999999')).toBe('99999999999')
  })
})
