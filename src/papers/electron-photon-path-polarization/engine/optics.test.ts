import { describe, expect, it } from 'vitest'
import { analyze, compareFits, intensity, partialTranspose, spectrum } from './optics'
import { fringes, meanState, posterior } from '../data/measurements'

describe('Henke et al. · FIGS. 3 and 4', () => {
  it('recovers the visibility extrema and phase shifts from all six fitted channels', () => {
    const stats = fringes.map((f) => compareFits(f.fit))
    expect(fringes.map((f) => f.points.length)).toEqual([201, 251, 101])
    const vs = stats.flatMap((s) => [s.first, s.second])
    expect(Math.min(...vs)).toBeCloseTo(0.145, 3)
    expect(Math.max(...vs)).toBeCloseTo(0.687, 3)
    expect(stats.map((s) => Math.round(s.fraction * 1000))).toEqual([162, 175, 244])
    expect(100 * stats[2].fraction).toBeCloseTo(24.45, 2)
    for (const f of fringes)
      for (const fit of f.fit) expect(intensity(fit, 0)).toBeCloseTo(intensity(fit, Math.PI * 2), 10)
  })
  it('preserves the trace and inverts the photon-index transposition', () => {
    expect(partialTranspose(partialTranspose(meanState))).toEqual(meanState)
    expect(partialTranspose(meanState)[1][2]).toEqual(meanState[0][3])
    expect(spectrum(meanState).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10)
    expect(spectrum(meanState)[0]).toBeCloseTo(0.00409656, 7)
  })
  it('matches the complex Hermitian spectrum independently calculated for the deposited mean state', () => {
    const state = analyze('mean', 0)
    expect(state.fidelity).toBeCloseTo(0.543203493, 8)
    const expected = [-0.05799006, 0.10964096, 0.33246843, 0.61588066]
    state.eigen.forEach((v, i) => expect(v).toBeCloseTo(expected[i], 7))
    expect(state.entangled).toBe(true)
    expect(meanState[0][3][0]).toBeCloseTo(0.18624347, 7)
  })
  it('separates the two witnesses when white noise is added', () => {
    const state = analyze('mean', 0.17)
    expect(state.entangled).toBe(true)
    expect(state.witness).toBe(false)
    expect(analyze('mean', 0.2).entangled).toBe(false)
  })
  it('distinguishes a coherent Bell state from a separable mixture with identical populations', () => {
    expect(analyze('bell', 0).eigen).toEqual([-0.5, 0.5, 0.5, 0.5])
    expect(analyze('mixture', 0).eigen).toEqual([0, 0, 0.5, 0.5])
    expect(analyze('bell', 2 / 3).entangled).toBe(false)
    expect(analyze('mean', 1).eigen).toEqual([0.25, 0.25, 0.25, 0.25])
    expect(() => analyze('bell', -0.01)).toThrow(RangeError)
  })
  it('keeps the post-burn-in samples distinct from a test on the posterior mean matrix', () => {
    expect(posterior.counts.reduce((a, b) => a + b, 0)).toBe(900000)
    expect(-posterior.mean / posterior.sd).toBeGreaterThan(7)
    expect(posterior.mean).toBeLessThan(analyze('mean', 0).eigen[0])
  })
})
