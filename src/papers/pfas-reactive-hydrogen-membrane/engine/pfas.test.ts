import { describe, expect, it } from 'vitest'
import {
  ATOMIC_MASS,
  H2_MOLAR_MASS,
  bondBreakWavelengthNm,
  firstOrderRateForRemoval,
  fluorineMassFraction,
  halfLifeDays,
  hfStoichiometry,
  molarMass,
  palladiumCostUsdPerM2,
  photonEnergyEv,
  remainingFraction,
} from './pfas'

// Representative literature bond energies (kJ/mol), illustrative for the page.
const BONDS = { CF: 485, CH: 413, CC: 347, CCl: 328, HH: 436 } as const
const PFOA = { C: 8, H: 1, F: 15, O: 2 } as const
const PFOS = { C: 8, H: 1, F: 17, O: 3, S: 1 } as const

describe('PFAS · breaking C–F with photons', () => {
  it('needs about 5.03 eV, or 246.6 nm, to break a 485 kJ/mol C–F bond', () => {
    expect(photonEnergyEv(485)).toBeCloseTo(5.027, 3)
    expect(bondBreakWavelengthNm(485)).toBeCloseTo(246.65, 2)
    expect(bondBreakWavelengthNm(485)).toBeCloseTo(247, 0)
    expect(bondBreakWavelengthNm(485) * photonEnergyEv(485)).toBeCloseTo(1239.84, 8)
  })
  it('places the other common bonds at their expected UV wavelengths', () => {
    expect(bondBreakWavelengthNm(BONDS.CH)).toBeCloseTo(289.65, 2)
    expect(bondBreakWavelengthNm(BONDS.CC)).toBeCloseTo(344.74, 2)
    expect(bondBreakWavelengthNm(BONDS.CCl)).toBeCloseTo(364.71, 2)
    expect(bondBreakWavelengthNm(BONDS.HH)).toBeCloseTo(274.37, 2)
    // Stronger bonds need shorter wavelengths.
    const order = ['CCl', 'CC', 'CH', 'HH', 'CF'] as const
    for (let i = 1; i < order.length; i++) {
      expect(bondBreakWavelengthNm(BONDS[order[i]])).toBeLessThan(bondBreakWavelengthNm(BONDS[order[i - 1]]))
    }
  })
  it('rejects unphysical bond energies', () => {
    expect(() => bondBreakWavelengthNm(0)).toThrow(RangeError)
    expect(() => bondBreakWavelengthNm(-485)).toThrow(RangeError)
    expect(() => photonEnergyEv(Number.NaN)).toThrow(RangeError)
  })
})

describe('PFAS · molar mass and fluorine content', () => {
  it('reproduces PFOA and PFOS molar masses and fluorine mass fractions', () => {
    expect(ATOMIC_MASS.F).toBe(18.998)
    expect(molarMass(PFOA)).toBeCloseTo(414.06, 2)
    expect(molarMass(PFOS)).toBeCloseTo(500.12, 2)
    expect(fluorineMassFraction(PFOA)).toBeCloseTo(0.688, 3)
    expect(fluorineMassFraction(PFOS)).toBeCloseTo(0.646, 3)
    expect(15 * ATOMIC_MASS.F).toBeCloseTo(284.97, 2)
  })
  it('scales linearly with atom counts and rejects bad formulas', () => {
    expect(molarMass({ C: 2, F: 2 })).toBeCloseTo(2 * 12.011 + 2 * 18.998, 10)
    expect(fluorineMassFraction({ C: 1 })).toBe(0)
    expect(() => molarMass({})).toThrow(RangeError)
    expect(() => molarMass({ C: -1 })).toThrow(RangeError)
    expect(() => molarMass({ C: 0 })).toThrow(RangeError)
    expect(() => molarMass({ Cl: 1 } as unknown as { C?: number })).toThrow(RangeError)
    expect(() => molarMass({ C: Number.NaN })).toThrow(RangeError)
  })
})

describe('PFAS · first-order removal over 58 days', () => {
  const k = firstOrderRateForRemoval(0.9, 58)
  it('turns 90% removal in 58 days into k = 0.0397 d⁻¹ and t½ = 17.46 d', () => {
    expect(firstOrderRateForRemoval()).toBeCloseTo(0.0397, 4)
    expect(k).toBeCloseTo(-Math.log(0.1) / 58, 12)
    expect(halfLifeDays(k)).toBeCloseTo(17.46, 2)
    expect(halfLifeDays(k)).toBeCloseTo(17.5, 1)
  })
  it('leaves 10% after 58 days and keeps decaying monotonically', () => {
    expect(remainingFraction(k, 58)).toBeCloseTo(0.1, 10)
    expect(remainingFraction(k, 0)).toBe(1)
    expect(remainingFraction(k, 120)).toBeCloseTo(0.00853, 4)
    const times = [0, 20, 40, 58, 80, 120]
    const left = times.map((t) => remainingFraction(k, t))
    for (let i = 1; i < left.length; i++) expect(left[i]).toBeLessThan(left[i - 1])
    expect(remainingFraction(firstOrderRateForRemoval(0.95, 58), 58)).toBeCloseTo(0.05, 10)
    expect(firstOrderRateForRemoval(0.95, 58)).toBeGreaterThan(k)
  })
  it('rejects unphysical kinetics inputs', () => {
    expect(() => firstOrderRateForRemoval(1, 58)).toThrow(RangeError)
    expect(() => firstOrderRateForRemoval(0, 58)).toThrow(RangeError)
    expect(() => firstOrderRateForRemoval(0.9, 0)).toThrow(RangeError)
    expect(() => halfLifeDays(0)).toThrow(RangeError)
    expect(() => remainingFraction(-0.04, 10)).toThrow(RangeError)
    expect(() => remainingFraction(0.04, -1)).toThrow(RangeError)
  })
})

describe('PFAS · hydrodefluorination stoichiometry and palladium cost', () => {
  it('converts 83% release from 15 F to 12.45 F, 6.225 H2 and ~3.0% H2 by mass', () => {
    const s = hfStoichiometry()
    expect(s.releasedFAtoms).toBeCloseTo(12.45, 10)
    expect(s.h2MolPerMolPfas).toBeCloseTo(6.225, 10)
    expect(H2_MOLAR_MASS).toBe(2.016)
    expect(s.h2MassFraction).toBeCloseTo(0.0303, 4)
    expect(Math.abs(s.h2MassFraction - 0.03)).toBeLessThan(0.002)
    expect(s.releasedFMassFraction).toBeCloseTo(0.571, 3)
    expect(s.h2MolPerMolPfas).toBeCloseTo((s.releasedFAtoms / 2), 12)
  })
  it('scales linearly with defluorination and rejects bad inputs', () => {
    const full = hfStoichiometry(15, 1, 414.06)
    expect(full.releasedFAtoms).toBeCloseTo(15, 10)
    expect(full.h2MolPerMolPfas).toBeCloseTo(7.5, 10)
    expect(hfStoichiometry(15, 0, 414.06).h2MolPerMolPfas).toBe(0)
    expect(hfStoichiometry(15, 0.5, 414.06).releasedFAtoms).toBeCloseTo(7.5, 10)
    expect(() => hfStoichiometry(15, 1.2)).toThrow(RangeError)
    expect(() => hfStoichiometry(15, -0.1)).toThrow(RangeError)
    expect(() => hfStoichiometry(0, 0.83)).toThrow(RangeError)
    expect(() => hfStoichiometry(15, 0.83, 0)).toThrow(RangeError)
  })
  it('prices a palladium loading of 1 g/m² at $50/m²', () => {
    expect(palladiumCostUsdPerM2(1)).toBe(50)
    expect(palladiumCostUsdPerM2(1, 50000)).toBe(50)
    expect(palladiumCostUsdPerM2(0.1)).toBeCloseTo(5, 12)
    expect(palladiumCostUsdPerM2(2.5)).toBeCloseTo(125, 12)
    expect(palladiumCostUsdPerM2(1, 60000)).toBe(60)
    expect(() => palladiumCostUsdPerM2(-1)).toThrow(RangeError)
    expect(() => palladiumCostUsdPerM2(1, 0)).toThrow(RangeError)
  })
})
