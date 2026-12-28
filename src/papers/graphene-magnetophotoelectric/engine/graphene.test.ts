import { describe, expect, it } from 'vitest'
import {
  blackbodyBelowGapFraction,
  cyclotronRadiusUm,
  orbitDiameterUm,
  orbitFrequencyGHz,
  orbitPeriodPs,
  photonWavelengthNm,
  siliconCutoffWavelengthNm,
} from './graphene'

describe('Graphene magnetophotoelectric · Dirac cyclotron orbits', () => {
  it('recovers the 1 µm orbit at E = 0.1 eV and B = 0.1 T', () => {
    expect(cyclotronRadiusUm(0.1, 0.1)).toBeCloseTo(1.0, 10)
    expect(orbitDiameterUm(0.1, 0.1)).toBeCloseTo(2.0, 10)
    expect(orbitPeriodPs(0.1, 0.1)).toBeCloseTo(6.2832, 3)
    expect(orbitFrequencyGHz(0.1, 0.1)).toBeCloseTo(159.2, 0)
  })
  it('scales as 1/B in radius and as E/B in orbit size', () => {
    expect(cyclotronRadiusUm(0.1, 0.2)).toBeCloseTo(0.5, 12)
    expect(cyclotronRadiusUm(0.2, 0.1)).toBeCloseTo(2.0, 12)
    expect(orbitDiameterUm(0.5, 0.1)).toBeCloseTo(10.0, 12)
    for (const b of [0.02, 0.05, 0.1, 0.5, 1]) {
      expect(cyclotronRadiusUm(0.2, b)).toBeGreaterThan(cyclotronRadiusUm(0.2, b + 0.01))
    }
  })
  it('rejects unphysical inputs', () => {
    expect(() => cyclotronRadiusUm(0, 0.1)).toThrow(RangeError)
    expect(() => cyclotronRadiusUm(0.1, 0)).toThrow(RangeError)
    expect(() => cyclotronRadiusUm(0.1, 0.1, -1e6)).toThrow(RangeError)
    expect(() => orbitDiameterUm(-0.1, 0.1)).toThrow(RangeError)
    expect(() => orbitPeriodPs(0.1, -1)).toThrow(RangeError)
    expect(() => orbitFrequencyGHz(0.1, 0.1, 0)).toThrow(RangeError)
  })
})

describe('Graphene magnetophotoelectric · silicon cutoff and blackbody share', () => {
  it('maps the 1.12 eV silicon gap to a 1107 nm cutoff', () => {
    expect(siliconCutoffWavelengthNm()).toBeCloseTo(1107, 1)
    expect(siliconCutoffWavelengthNm(1.12)).toBeCloseTo(1107, 1)
    expect(siliconCutoffWavelengthNm(2.0)).toBeCloseTo(619.92, 2)
    expect(photonWavelengthNm(0.1)).toBeCloseTo(12398.4, 1)
  })
  it('gives about 0.23 of 5778 K blackbody power below the 1.12 eV gap', () => {
    // The task brief quoted ~0.25; the exact integral of x^3/(e^x - 1) over
    // 0..x_g at x_g = 2.2494 is 0.23107, so we assert the computed value.
    const fraction = blackbodyBelowGapFraction(1.12, 5778)
    expect(fraction).toBeCloseTo(0.231, 3)
    expect(fraction).toBeGreaterThan(0.22)
    expect(fraction).toBeLessThan(0.26)
  })
  it('rises monotonically with bandgap and saturates near one', () => {
    expect(blackbodyBelowGapFraction(0.5, 5778)).toBeLessThan(blackbodyBelowGapFraction(1.0, 5778))
    expect(blackbodyBelowGapFraction(1.0, 5778)).toBeLessThan(blackbodyBelowGapFraction(1.12, 5778))
    expect(blackbodyBelowGapFraction(1.12, 5778)).toBeLessThan(blackbodyBelowGapFraction(2.0, 5778))
    expect(blackbodyBelowGapFraction(10, 5778)).toBeGreaterThan(0.99)
  })
  it('rejects unphysical inputs', () => {
    expect(() => siliconCutoffWavelengthNm(0)).toThrow(RangeError)
    expect(() => siliconCutoffWavelengthNm(-1.12)).toThrow(RangeError)
    expect(() => photonWavelengthNm(0)).toThrow(RangeError)
    expect(() => blackbodyBelowGapFraction(1.12, 0)).toThrow(RangeError)
    expect(() => blackbodyBelowGapFraction(0, 5778)).toThrow(RangeError)
  })
})
