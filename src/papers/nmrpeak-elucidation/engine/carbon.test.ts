import { describe, expect, it } from 'vitest'
import { matchCarbon } from './carbon'

describe('NMRPeak • ¹³C two-stage matching', () => {
  it('finds a perfect assignment regardless of peak order', () => {
    expect(matchCarbon([60, 22, 171], [22, 171, 60]).score).toBeCloseTo(1)
  })
  it('allows a crossing when global exponential similarity beats sorted matching', () => {
    const { pairs } = matchCarbon([10, 20], [19, 30])
    expect(pairs.map((p) => p.a)).toEqual([1, 0])
  })
  it('keeps exactly 20 ppm and penalizes a larger gap in both terms', () => {
    expect(matchCarbon([30], [50]).score).toBeCloseTo(0.8 * Math.exp(-4) + 0.2)
    expect(matchCarbon([30], [50.01]).score).toBeCloseTo(0.1)
  })
  it('discounts a reused exact match and counts only valid first-pass pairs', () => {
    const r = matchCarbon([12], [12, 12])
    expect(r.mean).toBeCloseTo(0.9)
    expect(r.penalty).toBe(0.5)
    expect(r.score).toBeCloseTo(0.82)
    expect(matchCarbon([12, 12], [12]).score).toBeCloseTo(0.82)
  })
  it('rejects undefined or unbounded searches', () => {
    for (const input of [[], [NaN], Array(9).fill(1)])
      expect(() => matchCarbon(input, [20])).toThrow(RangeError)
  })
})
