import { describe, expect, it } from 'vitest'
import {
  WHH_COEFFICIENT,
  coherenceLength,
  glField,
  glSlope,
  loopFromPeriod,
  periodFromDiameter,
  ucfMeanFreePath,
  whhReduced,
  whhSlope,
  zeroResistance,
} from './hydride'

describe('La–Sc–H · upper critical field', () => {
  it('recovers both printed coherence lengths from the extrapolated fields', () => {
    expect(coherenceLength(179)).toBeCloseTo(1.36, 2)
    expect(coherenceLength(237)).toBeCloseTo(1.18, 2)
  })
  it('solves the dirty-limit WHH equation with its known zero-temperature coefficient', () => {
    expect(WHH_COEFFICIENT).toBeCloseTo(0.693, 3)
    expect(whhReduced(0)).toBe(1)
    expect(whhReduced(1)).toBe(0)
    expect(whhReduced(0.01)).toBeCloseTo(1, 2)
    // Near Tc the reduced field rises linearly with slope 1 / coefficient.
    expect(whhReduced(0.999) / 0.001).toBeCloseTo(1 / WHH_COEFFICIENT, 1)
    for (let t = 0.05; t < 1; t += 0.05) expect(whhReduced(t)).toBeGreaterThan(whhReduced(t + 0.01))
  })
  it('shows nearly equal initial slopes behind two different zero-temperature fields', () => {
    expect(glSlope(264, 179)).toBeCloseTo(1.356, 3)
    expect(whhSlope(264, 237)).toBeCloseTo(1.296, 2)
    expect(glField(264, 264, 179)).toBe(0)
    expect(glField(0, 264, 179)).toBe(179)
  })
})

describe('La–Sc–H · flux periods and resistance statistics', () => {
  it('maps the 0.12 T period to a loop far smaller than the 2 µm hole', () => {
    expect(loopFromPeriod(0.12).diameterNm).toBeCloseTo(148.1, 1)
    expect(periodFromDiameter(2e-6) * 1e3).toBeCloseTo(0.658, 3)
    expect(periodFromDiameter(loopFromPeriod(0.12).diameterNm * 1e-9)).toBeCloseTo(0.12, 10)
  })
  it('finds the mean resistance consistent with zero', () => {
    const r = zeroResistance(-0.0128, 40.2, 27274) // µΩ
    expect(r.standardError).toBeCloseTo(0.2434, 4)
    expect(r.z).toBeCloseTo(-0.053, 3)
    expect(r.bound95).toBeCloseTo(0.49, 2)
  })
  it('reproduces the unrealistic mean free path used to exclude conductance fluctuations', () => {
    expect(ucfMeanFreePath(260, 1e-6, 5e5) * 1e6).toBeCloseTo(204, 0)
  })
  it('rejects unphysical inputs', () => {
    expect(() => coherenceLength(0)).toThrow(RangeError)
    expect(() => loopFromPeriod(-1)).toThrow(RangeError)
    expect(() => whhReduced(-0.1)).toThrow(RangeError)
  })
})
