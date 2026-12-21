import { describe, expect, it } from 'vitest'
import { subsets } from '../data/benchmarks'
import { benchmark, channelScale, probe, radialShape } from './functional'

describe('Nonlocal teaching model · Eqs. 13, 15, 17, 18', () => {
  it('places each radial maximum at √2 s and suppresses the core and far tail', () => {
    expect(channelScale(1)).toBeCloseTo(.3023, 9)
    expect(channelScale(16)).toBeCloseTo(2.192, 9)
    for (let c = 1; c <= 16; c++) {
      const s = channelScale(c)
      expect(radialShape(0, s)).toBe(0)
      expect(radialShape(Math.SQRT2 * s, s)).toBeCloseTo(1, 12)
      expect(radialShape(50 * s, s)).toBe(0)
    }
  })
  it('separates the density gate from the radial projection', () => {
    expect(probe(6, 1, 1).response / probe(6, 1, 0).response).toBeCloseTo(1 / Math.E, 12)
    expect(probe(1, 0, 4).response).toBe(0)
    expect(() => probe(0, 1, 0)).toThrow(RangeError)
    expect(() => probe(1, -1, 0)).toThrow(RangeError)
    expect(() => probe(1, 1, -1)).toThrow(RangeError)
  })
})

describe('Skala-1.1 · Table 1', () => {
  it('reconstructs the 32 first places and category counts from all 440 subset MAEs', () => {
    expect(new Set(subsets.map(row => row.id)).size).toBe(55)
    expect([0, 1, 2, 3, 4].map(g => subsets.filter(row => row.group === g).length)).toEqual([18, 9, 7, 12, 9])
    expect(subsets.filter(row => benchmark(row.id).rank === 1)).toHaveLength(32)
  })
  it('keeps the published weighted total separate and shows counterexamples', () => {
    expect(benchmark('all').ranking[0]).toEqual({ name: 'Skala-1.1', error: 2.8 })
    expect(benchmark('all').difference).toBeCloseTo(.43)
    expect(benchmark('BH76').ranking[0].name).toBe('M06-2X')
    expect(benchmark('SIE4x4').difference).toBeCloseTo(-1.93)
    expect(benchmark('MB16-43').difference).toBeCloseTo(11.95)
    expect(() => benchmark('TAE25')).toThrow(RangeError)
  })
})
