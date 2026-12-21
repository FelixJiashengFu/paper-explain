import { describe, expect, it } from 'vitest'
import { apparentKie, competition, isotope, odds, paths, s1 } from './selectivity'

describe('Le et al., Fig. 4a', () => {
  it('recovers the reported kinetic isotope effect and both S1 branching fractions', () => {
    expect(apparentKie).toBeCloseTo(5.71, 2)
    expect(isotope(apparentKie, 'preferred').preferred).toBeCloseTo(85, 8)
    expect(isotope(5.71, 'preferred').preferred).toBeCloseTo(85, 1)
    expect(isotope(apparentKie, 'neither').preferred).toBeCloseTo(97, 8)
  })
  it('slows only the labelled branch', () => {
    expect(isotope(1, 'preferred')).toEqual(isotope(1, 'other'))
    expect(isotope(5.71, 'other').preferred).toBeGreaterThan(s1.normal)
    expect(isotope(s1.calculatedKie, 'preferred').ratio).toBeCloseTo((97 / 3) / 5.15, 8)
  })
  it('rejects nonphysical rates and singular input odds', () => {
    expect(() => isotope(0, 'other')).toThrow(RangeError)
    expect(() => odds(100)).toThrow(RangeError)
    expect(() => odds(-1)).toThrow(RangeError)
  })
})

describe('Four-path estimate from Fig. 4d,e', () => {
  it('sums the two paths per product and retains the gap to experiment', () => {
    const result = competition(4, 0)
    expect(result.energies).toEqual([0, 0.6, 1.2, 1.7])
    expect(paths[1].product).toBe(paths[0].product)
    expect(result.preferred).toBeCloseTo(89.37783, 4)
    expect(result.shares.reduce((a, b) => a + b)).toBeCloseTo(100, 10)
    expect(result.preferred).toBeLessThan(94)
  })
  it('predicts equality at the effective barrier gap and reversed ordering beyond it', () => {
    for (const t of [0, 4, 25, 40]) {
      const { crossover } = competition(t, 0)
      expect(competition(t, crossover).preferred).toBeCloseTo(50, 8)
      expect(competition(t, crossover + 0.2).preferred).toBeLessThan(50)
    }
  })
  it('handles thermal limits and rejects impossible temperatures', () => {
    expect(competition(-273.14, 0).preferred).toBeCloseTo(100)
    expect(competition(1e9, 0).preferred).toBeCloseTo(50)
    expect(() => competition(-273.15, 0)).toThrow(RangeError)
    expect(() => competition(4, NaN)).toThrow(RangeError)
  })
})
