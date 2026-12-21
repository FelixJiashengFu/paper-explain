import { describe, expect, it } from 'vitest'
import { TABLE_IV_ENERGIES } from '../data/superfluidData'
import {
  DELTA_BCS_UNITARITY,
  DELTA_GORKOV_UNITARITY,
  log10Binomial,
  oddEvenPairingGap,
  poschlTeller,
  ufgScales,
  verifyCauchyBinet,
} from './superfluidEngine'

describe('Lou et al. (PRX 14, 021030, 2024) exact checks', () => {
  it('reproduces Pöschl–Teller unitarity scales k_F r_e = 0.32 and 0.17', () => {
    const s1 = ufgScales(1.0, 12)
    expect(s1.effectiveRange).toBeCloseTo(1 / 6, 8)
    expect(s1.kFre).toBeCloseTo(0.32, 2)

    const rsAtKf1 = Math.pow((9 * Math.PI) / 4, 1 / 3)
    const s2 = ufgScales(rsAtKf1, 12)
    expect(s2.kF).toBeCloseTo(1.0, 8)
    expect(s2.kFre).toBeCloseTo(0.17, 2)
    expect(poschlTeller(0, 12, 1)).toBe(-288)
  })

  it('reproduces unitarity BCS & Gorkov pairing gap limits and Table IV staggering', () => {
    expect(DELTA_BCS_UNITARITY).toBeCloseTo(1.804, 3)
    expect(DELTA_GORKOV_UNITARITY).toBeCloseTo(0.815, 3)

    for (const row of TABLE_IV_ENERGIES) {
      const gap = oddEvenPairingGap(row.e36, row.e37, row.e38)
      // Reported Table IV values are rounded to 3 decimals (e.g. 0.1205 -> 0.121)
      expect(Math.abs(gap - row.gapReported)).toBeLessThanOrEqual(0.001)
    }
  })

  it('verifies Cauchy–Binet equivalence det(A B^T) == sum det(A_J) det(B_J)', () => {
    for (const [p, M] of [
      [2, 2],
      [2, 5],
      [3, 6],
    ] as const) {
      const res = verifyCauchyBinet(p, M)
      expect(res.absDiff).toBeLessThan(1e-10)
      if (p === M) expect(res.termCount).toBe(1)
    }
    // Footnote 55: C(200, 20) ≈ 1.61 × 10^27
    expect(log10Binomial(200, 20)).toBeCloseTo(Math.log10(1.61e27), 2)
  })
})
