import { describe, expect, it } from 'vitest'
import { representation, reduction, omissions } from './model'
describe('Participation vs burden', () => {
  it('recovers the two-region example and its complement', () => {
    expect(representation(41, 98.4).ratio).toBeCloseTo(0.416667, 5)
    expect(representation(59, 1.6).ratio).toBeCloseTo(36.875)
    expect(representation(20, 20)).toEqual({ ratio: 1, gap: 0, log: 0 })
  })
  it('avoids nonfinite log ratios', () => {
    expect(representation(0, 10).log).toBeNull()
    expect(representation(1, 0).ratio).toBeNull()
  })
  it('reproduces Gini sensitivity to exclusions', () => {
    expect(omissions.map((r) => reduction(r.before, r.after).toFixed(1))).toEqual(['1.9', '19.1'])
  })
})
