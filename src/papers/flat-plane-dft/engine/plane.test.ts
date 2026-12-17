import { describe, it, expect } from 'vitest'
import { gap, gaps, hydrogen } from './plane'

describe('Hydrogen ensemble, Eq. (6)', () => {
  it('gives E(H)/2 on each infinitely separated H₂⁺ site, Eq. (5)', () => {
    expect(hydrogen(0.5, 0.5)).toMatchObject({ alpha: 0.25, beta: 0.25, energy: -0.25 })
  })
  it('is degenerate along the entire one-electron ridge', () => {
    for (let i = 0; i <= 20; i++) expect(hydrogen(1, i / 20).energy).toBe(-0.5)
  })
  it('respects the spin bounds for a partially occupied second electron', () => {
    expect(hydrogen(1.75, 1)).toMatchObject({ alpha: 1, beta: 0.75, pair: 0.75, single: 0.25 })
  })
  it('preserves normalization, n and spin symmetry on both facets', () => {
    for (const n of [0, 0.2, 0.8, 1, 1.2, 1.9, 2]) {
      const point = hydrogen(n, 0.3)
      expect(point.empty + point.single + point.pair).toBeCloseTo(1)
      expect(point.alpha + point.beta).toBeCloseTo(n)
      expect(point.alpha).toBeCloseTo(hydrogen(n, 0.7).beta)
      expect(point.energy).toBe(hydrogen(n, 0.7).energy)
    }
  })
  it('has a continuous energy with a 0.472 Eh derivative jump', () => {
    const h = 1e-5
    const e = (n: number) => hydrogen(n, 0.5).energy
    expect((e(1 + h) - 2 * e(1) + e(1 - h)) / h).toBeCloseTo(0.472, 9)
  })
  it('reproduces all Table I gaps from the individual slopes', () => {
    expect(gaps.map((m) => Number(gap(m.pure).toFixed(3)))).toEqual([0.25, 0.546, 0.425, 0.576, 0.472])
    expect(gaps.map((m) => Number(gap(m.mixed).toFixed(3)))).toEqual([0, 0, 0, 0.576, 0.472])
  })
  it('rejects impossible occupations', () => {
    expect(() => hydrogen(2.1, 0.5)).toThrow(RangeError)
    expect(() => hydrogen(1, -0.2)).toThrow(RangeError)
  })
})
