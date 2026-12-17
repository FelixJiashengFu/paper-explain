import { describe, it, expect } from 'vitest'
import { fragments, I, A } from './fragments'

describe('Noninteracting copies, Eqs. (9) and (10)', () => {
  it('keeps integer endpoints fixed for a single monomer', () => {
    for (const c of [-1, 0, 1]) {
      const { energy } = fragments(1, c, 'minimum')
      expect(energy(-1)).toBe(I)
      expect(energy(1)).toBe(-A)
      expect(energy(0)).toBeCloseTo(0)
    }
  })
  it('favors equal sharing for convex fragments on both charge branches', () => {
    const unit = fragments(1, 1, 'minimum')
    const bulk = fragments(4, 1, 'minimum')
    for (const q of [-1, -0.3, 0.3, 1]) {
      expect(bulk.energy(q)).toBeCloseTo(4 * unit.energy(q / 4))
      expect(bulk.energy(q)).toBeLessThan(unit.energy(q))
    }
    expect(bulk.integerGap).toBe(4.5)
  })
  it('reverses the inequality for concave monomers unless symmetry is imposed', () => {
    const free = fragments(4, -1, 'minimum')
    const forced = fragments(4, -1, 'uniform')
    expect(free.k).toBe(1)
    expect(free.energy(1)).toBeLessThan(forced.energy(1))
    expect(free.integerGap).toBe(6)
    expect(forced.integerGap).toBe(7.5)
  })
  it('has no allocation preference at zero curvature', () => {
    for (const q of [-0.8, 0, 0.75, 1])
      expect(fragments(9, 0, 'uniform').energy(q)).toBe(fragments(9, 0, 'localized').energy(q))
  })
  it('distinguishes intrinsic linearity from the wrong bulk limit', () => {
    const huge = fragments(1e9, 1, 'minimum')
    expect(huge.curvature).toBeCloseTo(0, 7)
    expect(huge.integerGap).toBeCloseTo(4, 7)
    expect(huge.derivativeGap).toBe(4)
  })
  it('recovers the derivative gap numerically and the Eq. (6) difference', () => {
    const h = 1e-6
    for (const c of [-1.3, 0, 0.7]) {
      const f = fragments(5, c, 'uniform')
      expect((f.energy(h) + f.energy(-h)) / h).toBeCloseTo(f.derivativeGap, 5)
      expect(f.integerGap - f.derivativeGap).toBeCloseTo(f.curvature)
    }
  })
  it('excludes nonphysical fragment counts', () => {
    expect(() => fragments(0, 1, 'uniform')).toThrow()
    expect(() => fragments(1.5, 1, 'uniform')).toThrow()
  })
})
