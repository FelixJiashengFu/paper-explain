import { describe, expect, it } from 'vitest'
import { abcd, visibleMicrobarns } from './abcd'

describe('ATLAS instanton search', () => {
  it('closes when X and Y are independent and is symmetric in B,C', () => {
    expect(abcd(800, 300, 2000, 0)).toEqual({ prediction: 120, background: 120, weight: 1, excess: 0 })
    expect(abcd(300, 800, 2000, 0.2)).toEqual(abcd(800, 300, 2000, 0.2))
  })
  it('uses the paper’s predicted/actual convention for the non-closure weight', () => {
    for (const delta of [-0.2, 0.2]) {
      const model = abcd(800, 300, 2000, delta)
      expect(model.background * model.weight).toBeCloseTo(model.prediction)
      expect(model.excess).toBeCloseTo(120 * delta)
    }
    expect(() => abcd(1, 1, 0, 0)).toThrow(RangeError)
  })
  it('recovers the reported visible cross section and uncertainty at publication precision', () => {
    expect(visibleMicrobarns(3900, 1.6).toFixed(1)).toBe('2.4')
    expect(visibleMicrobarns(1100, 1.6).toFixed(1)).toBe('0.7')
  })
})
