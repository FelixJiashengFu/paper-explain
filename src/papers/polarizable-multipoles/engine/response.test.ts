import { describe, it, expect } from 'vitest'
import { response, benchmark } from './response'
import { forces, systems, variants } from '../data/forces'

describe('Polarizable multipoles · Eqs. 19–21', () => {
  it('minimizes the full energy including the cost of inducing a dipole', () => {
    const r = response(0.7, 1.5)
    expect(r.dipole).toBeCloseTo(1.05)
    expect(r.energy(r.dipole)).toBeCloseTo(-0.3675)
    expect(r.minimum).toBeCloseTo(r.energy(r.dipole))
    expect(r.energy(r.dipole + 0.3) - r.minimum).toBeCloseTo(0.03)
  })
  it('reverses the dipole under field reversal and keeps the energy even', () => {
    expect(response(-0.8, 2).dipole).toBe(-response(0.8, 2).dipole)
    expect(response(-0.8, 2).minimum).toBe(response(0.8, 2).minimum)
    expect(response(0, 2).dipole).toBe(0)
    expect(() => response(1, 0)).toThrow(RangeError)
  })
})
describe('Figure 1 · Supplementary Table 1', () => {
  it('covers all variants on all four systems for each architecture', () => {
    expect(Object.keys(forces)).toHaveLength(4)
    for (const cases of Object.values(forces)) {
      expect(cases).toHaveLength(systems.length)
      for (const rows of cases) expect(rows).toHaveLength(variants.length)
    }
  })
  it('matches the rounded reductions for water, perovskite and supported gold', () => {
    expect(benchmark('MACE', 0).rows[7].reduction).toBeCloseTo(69.53, 2)
    expect(Math.round(benchmark('MACE', 1).rows[7].reduction)).toBe(34)
    expect(Math.round(benchmark('Allegro', 3).rows[7].reduction)).toBe(94)
  })
  it('identifies a counterexample to monotonic improvement', () => {
    const r = benchmark('CACE', 3)
    expect(variants[r.best]).toBe('-uiq')
    expect(r.rows[2].mean).toBeGreaterThan(r.rows[1].mean)
  })
})
