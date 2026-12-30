import { describe, expect, it } from 'vitest'
import { colorEstado } from './documento-formato.ts'

describe('colorEstado', () => {
  it.each([
    ['VENCIDO', -1, 'error.main'],
    ['POR_VENCER', 0, 'warning.main'],
    ['POR_VENCER', 7, 'warning.main'],
    ['POR_VENCER', 8, 'text.primary'],
    ['POR_VENCER', 15, 'text.primary'],
    ['VIGENTE', 16, 'success.main'],
    ['RENOVADO', 5, 'text.primary'],
  ] as const)('%s a %i días va en %s', (estado, dias, color) => {
    expect(colorEstado({ estado, dias })).toBe(color)
  })

  it('sin registrar va en gris', () => {
    expect(colorEstado(null)).toBe('text.secondary')
  })
})
