import { describe, expect, it } from 'vitest'
import { full, contrast, inventory } from './model'
describe('Cortical navigation', () => {
  it('checks Supplementary Table 1', () => {
    expect(full).toEqual({ spaces: 38, columns: 28134 })
    expect(inventory([1])).toEqual({ spaces: 2, columns: 16836 })
    expect(inventory([5, 6, 7, 8]).spaces).toBe(24)
    expect(inventory([]).columns).toBe(0)
  })
  it('normalizes at poles and handles absent signal', () => {
    expect(contrast(0.1, 0)).toBe(1)
    expect(contrast(0, 0.1)).toBe(-1)
    expect(contrast(0.07, 0.07)).toBe(0)
    expect(contrast(0, 0)).toBeNull()
    expect(contrast(0.06, 0.02)).toBeCloseTo(0.5)
  })
})
