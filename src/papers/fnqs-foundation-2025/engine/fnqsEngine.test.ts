import { describe, expect, it } from 'vitest'
import { FNQS_OOD_POINTS } from '../data/fnqsData'
import {
  RTFIM_ETA_EXACT,
  multiSystemSrVariance,
  rtfimCriticalCorr,
  scaledCollapsePoint,
  tfimExactEnergyPerSpin,
  tfimFidelitySusceptibility,
  tfimMagnetizationSqThermo,
} from './fnqsEngine'

describe('FNQS (Rende et al., Nat. Commun. 2025) exact checks', () => {
  it('computes exact RTFIM critical exponent eta = (3 - sqrt(5))/2 ≈ 0.382', () => {
    expect(RTFIM_ETA_EXACT).toBeCloseTo(0.38196601125, 8)
    expect(rtfimCriticalCorr(1)).toBe(1)
    expect(rtfimCriticalCorr(10)).toBeCloseTo(Math.pow(10, -RTFIM_ETA_EXACT), 10)
  })

  it('shows 1D TFIM fidelity susceptibility peak scales as N^2 near h_c/J = 1.0', () => {
    const c40 = tfimFidelitySusceptibility(40, 1.0)
    const c80 = tfimFidelitySusceptibility(80, 1.0)
    // Exact finite-size scaling has an O(1/N) factor: (80*79)/(40*39) ≈ 4.0513 -> 4.0 as N->∞
    expect(c80 / c40).toBeCloseTo((80 * 79) / (40 * 39), 3)
    const c200 = tfimFidelitySusceptibility(200, 1.0)
    const c100 = tfimFidelitySusceptibility(100, 1.0)
    expect(c200 / c100).toBeCloseTo(4.0, 1)

    const p40 = scaledCollapsePoint(40, 1.0, 1.0, 1.0)
    const p100 = scaledCollapsePoint(100, 1.0, 1.0, 1.0)
    expect(p40.x).toBe(0)
    expect(p40.y).toBeCloseTo(p100.y, 3)
  })

  it('computes exact TFIM energy and thermodynamic magnetization', () => {
    // Thermodynamic limit at h/J = 1 is -4/pi ≈ -1.27324 per spin
    expect(tfimExactEnergyPerSpin(100, 1.0)).toBeCloseTo(-4 / Math.PI, 3)
    expect(tfimMagnetizationSqThermo(1.2)).toBe(0)
    expect(tfimMagnetizationSqThermo(0.0)).toBe(1)
  })

  it('confirms P(gamma)-weighted SR keeps variance independent of R at fixed budget M', () => {
    const v5 = multiSystemSrVariance(10_000, 5)
    const v2000 = multiSystemSrVariance(10_000, 2000)
    expect(v5.samplesPerSystem).toBe(2000)
    expect(v2000.samplesPerSystem).toBe(5)
    expect(v2000.weightedRelVar).toBeCloseTo(v5.weightedRelVar, 12)
    expect(v2000.unweightedRelVar / v5.unweightedRelVar).toBeCloseTo(160_000, 0)
  })

  it('tracks exact reported OOD error progression along J2L = J2R', () => {
    expect(FNQS_OOD_POINTS.map((p) => p.relErrOrder)).toEqual([1e-5, 1e-4, 1e-2, 1e-1])
  })
})
