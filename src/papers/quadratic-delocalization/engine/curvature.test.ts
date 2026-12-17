import { describe, it, expect } from 'vitest'
import { grid, fit, series, halfElectron, methods, molecules } from './curvature'

describe('Hait and Head-Gordon SI, water and trans-polyenes', () => {
  it('contains 47 DFAs plus HF on seven 19-point grids', () => {
    expect(methods).toHaveLength(48)
    expect(methods).toContain('HF')
    expect(molecules).toHaveLength(7)
    expect(grid[9]).toBe(0.5)
    expect(grid.at(-1)).toBe(0.95)
  })
  it.each(molecules)('recovers all 48 unconstrained SI fits for %s', (species) => {
    for (const method of methods) {
      const row = series(species, method)
      const result = fit(row.f)
      expect(result.slope).toBeCloseTo(row.slope, 8)
      expect(result.intercept).toBeCloseTo(row.intercept, 8)
      expect(result.r2).toBeCloseTo(row.r2, 8)
      expect(row.ip).toBeGreaterThan(0)
    }
  })
  it('distinguishes opposing PBE and HF errors in water', () => {
    const p = series('H₂O', 'PBE'),
      h = series('H₂O', 'HF')
    expect(halfElectron(p.ip, p.f).measured[9]).toBeCloseTo(-1.40329656, 7)
    expect(halfElectron(h.ip, h.f).measured[9]).toBeCloseTo(0.61481967, 7)
  })
  it('interpolates both endpoints and the midpoint but retains higher-order residuals', () => {
    const r = series('H₂O', 'rCAM-B3LYP')
    const model = halfElectron(r.ip, r.f)
    expect(Math.abs(model.predict(0))).toBe(0)
    expect(model.predict(1)).toBe(0)
    expect(model.residuals[9]).toBeCloseTo(0, 12)
    expect(model.maxError).toBeCloseTo(0.008321383, 8)
  })
  it('recovers a perfectly quadratic model and handles zero variance', () => {
    const model = halfElectron(
      10,
      grid.map((x) => 0.4 * x + 0.6),
    )
    expect(model.maxError).toBeCloseTo(0, 12)
    expect(fit(grid.map(() => 1)).r2).toBeNull()
    expect(() => fit([0.2])).toThrow()
  })
})
