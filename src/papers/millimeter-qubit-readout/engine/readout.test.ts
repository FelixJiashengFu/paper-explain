import { describe, expect, it } from 'vitest'
import { decayNs, readOne, settings } from './readout'

describe('Dixit et al. Fig. 4 and Eq. S4', () => {
  it.each(settings)('recovers the $reportedNs ns ring-down time', ({ photons, reportedNs }) => {
    expect(Math.round(decayNs(photons))).toBe(reportedNs)
  })
  it('distinguishes posterior and assignment fidelity for skewed priors', () => {
    expect(readOne(0.5, settings[2]).posterior).toBeCloseTo(0.992)
    expect(readOne(0.01, settings[2]).posterior).toBeCloseTo(0.00992 / (0.00992 + 0.00792))
    expect(readOne(0.5, settings[0]).posterior).toBeCloseTo(0.537 / 1.002)
  })
  it('handles limiting priors and rejects nonphysical values', () => {
    expect(readOne(0, settings[0]).posterior).toBe(0)
    expect(readOne(1, settings[1]).posterior).toBe(1)
    expect(() => readOne(2, settings[1])).toThrow(RangeError)
    expect(() => decayNs(0)).toThrow(RangeError)
    expect(decayNs(1.06e-3)).toBe(0)
  })
})
