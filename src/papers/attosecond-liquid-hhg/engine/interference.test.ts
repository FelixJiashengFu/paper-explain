import { it, expect, describe } from 'vitest'
import { energyPerOrder, fittedContrast, harmonic, transitSlope } from './interference'

describe('Attosecond spectroscopy · Fig. 3 and Extended Data Fig. 1', () => {
  it('reproduces H17, the reported phase slope conversion and its propagated uncertainty', () => {
    expect(17 * energyPerOrder).toBeCloseTo(11.7, 1)
    expect(Math.round(transitSlope(0.25))).toBe(113)
    expect(Math.round(transitSlope(0.07))).toBe(32)
  })
  it('uses the signed contrast and the fitted coefficients', () => {
    expect(fittedContrast).toBeCloseTo(-0.98, 2)
    const fit = harmonic(fittedContrast)
    expect(fit.minimumAt).toBeCloseTo(0.0181756, 7)
    expect(fit.floor).toBeCloseTo(0.0366941, 7)
    expect(fit.yieldAt(0.01)).toBeCloseTo(1 - 106 * 0.01 + (54 * 0.01) ** 2)
  })
  it('distinguishes destructive, incoherent and constructive equal amplitudes', () => {
    expect(harmonic(-1).yieldAt(1 / 54)).toBeCloseTo(0)
    expect(harmonic(0).yieldAt(1 / 54)).toBeCloseTo(2)
    expect(harmonic(1).yieldAt(1 / 54)).toBeCloseTo(4)
    expect(harmonic(1).minimumAt).toBe(0)
  })
  it('rejects unphysical contrast and negative concentration', () => {
    expect(() => harmonic(1.01)).toThrow(RangeError)
    expect(() => harmonic(0).yieldAt(-0.01)).toThrow(RangeError)
  })
})
