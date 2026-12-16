import { describe, expect, it } from 'vitest'
import {
  catalystRatios,
  deltaEFromAOS,
  effectiveChargeSubstituent,
  formationEnthalpyPreferenceN,
  illustrativeSteps,
  manganeseAOS,
  maxStepFromOverpotential,
  overpotentialFromSteps,
  tafelReading,
  vacanciesPerFormulaUnit,
  vacanciesPerSubstituent,
  volumeContractionPercent,
} from './mno2Engine'
import {
  DFT_AEM_OVERPOTENTIALS,
  DFT_LOM_OVERPOTENTIALS,
  FIGURE2_PDS_ARROWS_EV,
  TABLE1_CATALYSTS,
  TABLE3_FORMATION,
  TABLE4_AOS,
} from '../data/mno2Data'

describe('Eq. (2) Mn AOS = 8.95 − 1.13·ΔE3s reproduces Table 4', () => {
  it('matches every reported AOS (paper truncates Eq. (2) to 2 dp)', () => {
    // e.g. pristine: 8.95 − 1.13×4.47 = 3.8989 → reported 3.89 (truncation,
    // not rounding). Assert the truncated value equals Table 4 exactly.
    for (const row of TABLE4_AOS) {
      const trunc2 = Math.floor(manganeseAOS(row.deltaE3s) * 100) / 100
      expect(trunc2).toBeCloseTo(row.aos, 9)
      expect(Math.abs(manganeseAOS(row.deltaE3s) - row.aos)).toBeLessThan(0.01)
    }
  })

  it('inverts back to ΔE3s within the 2-dp truncation of AOS (<0.01 eV)', () => {
    for (const row of TABLE4_AOS) {
      expect(Math.abs(deltaEFromAOS(row.aos) - row.deltaE3s)).toBeLessThan(0.01)
    }
  })

  it('captures the two stated trends: Ni monotonic down, Co minimum at 15%', () => {
    const aos = (id: string) => TABLE4_AOS.find((r) => r.id === id)!.aos
    expect(aos('pristine')).toBeGreaterThan(aos('Ni0.10'))
    expect(aos('Ni0.10')).toBeGreaterThan(aos('Ni0.15'))
    expect(aos('Ni0.15')).toBeGreaterThan(aos('Ni0.20'))
    expect(aos('Co0.15')).toBeLessThan(aos('Co0.10'))
    expect(aos('Co0.15')).toBeLessThan(aos('Co0.20'))
    expect(aos('Co0.15')).toBeCloseTo(3.07, 2)
  })
})

describe('CHE overpotential η = max ΔGᵢ − 1.23 eV', () => {
  it('gives zero for the ideal 4 × 1.23 eV ladder', () => {
    const r = overpotentialFromSteps([1.23, 1.23, 1.23, 1.23])
    expect(r.etaMv).toBeCloseTo(0, 9)
    expect(r.sumEv).toBeCloseTo(4.92, 9)
  })

  it('identifies the potential-determining step', () => {
    const r = overpotentialFromSteps([0.8, 1.5, 2.06, 0.56])
    expect(r.pdsIndex).toBe(2)
    expect(r.etaMv).toBeCloseTo(830, 9)
  })

  it('round-trips every reported DFT overpotential through its Fig. 2 arrow', () => {
    // η + 1.23 eV must reproduce the PDS arrow labels printed in Fig. 2
    // to within the figure's 2-dp rounding (worst case 5 meV: LOM NN-Ni
    // 345 mV → 1.575 eV vs the printed 1.58 eV).
    for (const [key, eta] of Object.entries(DFT_AEM_OVERPOTENTIALS)) {
      const arrow = FIGURE2_PDS_ARROWS_EV[`AEM:${key}`]
      expect(arrow).toBeDefined()
      expect(Math.abs(maxStepFromOverpotential(eta) - arrow)).toBeLessThanOrEqual(0.006)
    }
    for (const [key, eta] of Object.entries(DFT_LOM_OVERPOTENTIALS)) {
      const arrow = FIGURE2_PDS_ARROWS_EV[`LOM:${key}`]
      expect(arrow).toBeDefined()
      expect(Math.abs(maxStepFromOverpotential(eta) - arrow)).toBeLessThanOrEqual(0.006)
    }
  })

  it('illustrative ladder keeps the reported η and the 4.92 eV total', () => {
    const steps = illustrativeSteps(833, 4, 3)
    const r = overpotentialFromSteps(steps)
    expect(r.etaMv).toBeCloseTo(833, 9)
    expect(r.pdsIndex).toBe(3)
    expect(r.sumEv).toBeCloseTo(4.92, 9)
  })
})

describe('Table 1 derived ratios vs pristine γ/N-NN MnO₂', () => {
  it('Co0.15: Δ η = 80 mV and specific activity ×3.86 (paper: “3.9×”)', () => {
    const co15 = TABLE1_CATALYSTS.find((c) => c.id === 'Co0.15')!
    const r = catalystRatios(co15.etaMv, co15.ecsaCm2, co15.specificActivity)
    expect(r.etaImprovementMv).toBe(80)
    expect(r.specificActivityRatio).toBeCloseTo(12.9 / 3.34, 9)
    expect(r.specificActivityRatio).toBeGreaterThan(3.8)
    expect(r.specificActivityRatio).toBeLessThan(3.95)
    expect(r.ecsaRatio).toBeCloseTo(3000 / 1927, 9)
  })

  it('every substituted catalyst beats pristine on η₁₀ by 50–80 mV', () => {
    for (const c of TABLE1_CATALYSTS.filter((x) => x.id !== 'pristine')) {
      const r = catalystRatios(c.etaMv, c.ecsaCm2, c.specificActivity)
      expect(r.etaImprovementMv).toBeGreaterThanOrEqual(50)
      expect(r.etaImprovementMv).toBeLessThanOrEqual(80)
      expect(r.ecsaRatio).toBeGreaterThanOrEqual(1.2)
      expect(r.ecsaRatio).toBeLessThanOrEqual(1.6)
    }
  })

  it('Ni0.15 improves η by 70 mV with Tafel slope 70 mV/dec', () => {
    const ni15 = TABLE1_CATALYSTS.find((c) => c.id === 'Ni0.15')!
    expect(catalystRatios(ni15.etaMv, ni15.ecsaCm2, ni15.specificActivity).etaImprovementMv).toBe(70)
    expect(tafelReading(ni15.tafelMvPerDec)).toBe('oo_formation')
  })
})

describe('Eq. (1) volume contraction and Table 3 formation enthalpies', () => {
  it('zero for unchanged volume, +2.5% at the reported upper bound', () => {
    expect(volumeContractionPercent(100, 100)).toBe(0)
    expect(volumeContractionPercent(100, 97.5)).toBeCloseTo(2.5, 9)
    expect(volumeContractionPercent(100, 100.1)).toBeCloseTo(-0.1, 9)
  })

  it('N-preference: pristine −0.15, Co0.2 −0.16, Ni0.2 −0.21 eV per unit', () => {
    for (const row of TABLE3_FORMATION) {
      expect(formationEnthalpyPreferenceN(row.dhfN, row.dhfNN)).toBeCloseTo(row.preferenceEv, 9)
    }
  })
})

describe('Defect bookkeeping: M²⁺ on Mn⁴⁺ site', () => {
  it('effective charge −2 needs one oxygen vacancy per substituent', () => {
    expect(effectiveChargeSubstituent(2, 4)).toBe(-2)
    expect(vacanciesPerSubstituent(2, 4)).toBe(1)
    expect(vacanciesPerFormulaUnit(0.15)).toBeCloseTo(0.15, 12)
    expect(vacanciesPerFormulaUnit(0.2)).toBeCloseTo(0.2, 12)
  })
})

describe('Tafel readings follow the paper only inside reported bands', () => {
  it('120 mV/dec → pre-RDS M–OH formation; 63–96 → O–O formation', () => {
    expect(tafelReading(120)).toBe('mid_oh_formation')
    expect(tafelReading(63)).toBe('oo_formation')
    expect(tafelReading(96)).toBe('oo_formation')
    expect(tafelReading(45)).toBe('outside')
    expect(tafelReading(180)).toBe('outside')
  })
})
