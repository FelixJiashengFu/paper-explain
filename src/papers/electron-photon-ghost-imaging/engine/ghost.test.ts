import { describe, expect, it } from 'vitest'
import { bounds, fitted } from '../data/study'
import { propagatedError, transmission, witness } from './ghost'

describe('MGVT witness', () => {
  it('reproduces the rounded bound from Fig. 4d and its propagated error', () => {
    const result = witness(fitted.x, fitted.k)
    expect(result.product).toBeCloseTo(bounds[0].value, 3)
    expect(result.below).toBe(true)
    expect(result.kLimit).toBeCloseTo(0.859107, 5)
    expect(propagatedError(fitted)).toBeCloseTo(bounds[0].error, 3)
    expect((1 - result.product) / propagatedError(fitted)).toBeGreaterThan(24)
  })

  it('treats equality and a larger product as inconclusive', () => {
    expect(witness(2, 0.5)).toEqual({ product: 1, kLimit: 0.5, below: false })
    expect(witness(2, 0.6).below).toBe(false)
    expect(witness(2, 0.499).below).toBe(true)
  })

  it('rejects nonphysical widths', () => {
    for (const bad of [0, -1, NaN, Infinity]) expect(() => witness(bad, 0.4)).toThrow(RangeError)
  })
})

describe('periodic Gaussian convolution', () => {
  it('keeps slit edges at half transmission and open/closed halves complementary', () => {
    for (const ratio of [0.075, 0.25, 0.75]) {
      expect(transmission(0.25, ratio)).toBeCloseTo(0.5, 12)
      expect(transmission(0.12, ratio) + transmission(0.62, ratio)).toBeCloseTo(1, 12)
      expect(transmission(0, ratio)).toBeCloseTo(transmission(1, ratio), 12)
    }
  })
  it('loses contrast as the fitted width grows', () => {
    expect(transmission(0, 0.075)).toBeGreaterThan(0.999)
    expect(transmission(0, 0.1)).toBeGreaterThan(transmission(0, 0.25))
    expect(transmission(0, 1)).toBeCloseTo(0.5, 7)
  })
})
