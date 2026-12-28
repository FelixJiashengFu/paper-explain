import { describe, expect, it } from 'vitest'
import {
  asymmetryError,
  chiralAsymmetry,
  dWaveSplitting,
  magnonBranches,
  netMagnetization,
} from './altermagnet'

describe('MnTe · three kinds of magnetism', () => {
  it('computes the net magnetization of a spin arrangement', () => {
    expect(netMagnetization([1, 1, 1])).toBe(1)
    expect(netMagnetization([1, -1, 1, -1])).toBe(0)
    expect(netMagnetization([1, -1, -1])).toBeCloseTo(-1 / 3, 12)
    expect(() => netMagnetization([])).toThrow(RangeError)
    expect(() => netMagnetization([1, Number.NaN])).toThrow(RangeError)
  })

  it('gives a d_xy-wave splitting that vanishes on the axes and flips sign', () => {
    const delta0 = 0.2
    const k0 = 1
    // Along the kx axis and along the ky axis the splitting vanishes.
    expect(dWaveSplitting(k0, 0, delta0, k0)).toBe(0)
    expect(dWaveSplitting(0, k0, delta0, k0)).toBe(0)
    // Along the diagonal it reaches delta0 / 2.
    expect(dWaveSplitting(k0 / Math.SQRT2, k0 / Math.SQRT2, delta0, k0)).toBeCloseTo(delta0 / 2, 12)
    expect(dWaveSplitting(-k0 / Math.SQRT2, -k0 / Math.SQRT2, delta0, k0)).toBeCloseTo(delta0 / 2, 12)
    // (kx, ky) and (kx, -ky) have opposite signs.
    expect(dWaveSplitting(0.3, 0.7, delta0, k0)).toBeCloseTo(-dWaveSplitting(0.3, -0.7, delta0, k0), 12)
    expect(dWaveSplitting(0.3, 0.7, delta0, k0)).toBeGreaterThan(0)
    expect(dWaveSplitting(-0.3, 0.7, delta0, k0)).toBeLessThan(0)
    // A 90 degree rotation also flips the sign.
    expect(dWaveSplitting(-0.7, 0.3, delta0, k0)).toBeCloseTo(-dWaveSplitting(0.3, 0.7, delta0, k0), 12)
    expect(() => dWaveSplitting(1, 1, delta0, 0)).toThrow(RangeError)
    expect(() => dWaveSplitting(1, 1, -delta0, k0)).toThrow(RangeError)
  })
})

describe('MnTe · chiral X-ray asymmetry', () => {
  it('is zero for equal intensities and returns the contrast for a small imbalance', () => {
    expect(chiralAsymmetry(1, 1)).toBe(0)
    expect(chiralAsymmetry(1.02, 0.98)).toBeCloseTo(0.02, 12)
    expect(chiralAsymmetry(0.98, 1.02)).toBeCloseTo(-0.02, 12)
    expect(() => chiralAsymmetry(0, 1)).toThrow(RangeError)
    expect(() => chiralAsymmetry(1, -1)).toThrow(RangeError)
  })

  it('shrinks the standard error as 1 / sqrt(N)', () => {
    expect(asymmetryError(0.02, 4)).toBeCloseTo(0.01, 12)
    expect(asymmetryError(0.02, 100)).toBeCloseTo(0.002, 12)
    for (let n = 1; n < 1000; n += 37) {
      expect(asymmetryError(0.02, n * 2)).toBeLessThan(asymmetryError(0.02, n))
    }
    expect(() => asymmetryError(0.02, 0)).toThrow(RangeError)
    expect(() => asymmetryError(-0.1, 10)).toThrow(RangeError)
  })
})

describe('MnTe · chiral magnon branches', () => {
  const params = { omega0: 2, D: 1.2, c: 0.5 }

  it('is degenerate at k = 0 and splits linearly in |k|', () => {
    const atZero = magnonBranches(0, params)
    expect(atZero.omegaPlus).toBe(params.omega0)
    expect(atZero.omegaMinus).toBe(params.omega0)
    expect(atZero.split).toBe(0)

    for (const k of [0.2, 0.5, 1, 1.5]) {
      const b = magnonBranches(k, params)
      expect(b.split).toBeCloseTo(2 * params.c * k, 12)
      expect(b.omegaPlus - b.omegaMinus).toBeCloseTo(b.split, 12)
      expect(b.omegaPlus).toBeCloseTo(params.omega0 + params.D * k * k + params.c * k, 12)
      expect(b.omegaMinus).toBeCloseTo(params.omega0 + params.D * k * k - params.c * k, 12)
    }

    // The splitting grows monotonically with |k| and the upper branch with k.
    expect(magnonBranches(0.5, params).split).toBeLessThan(magnonBranches(1, params).split)
    expect(magnonBranches(1, params).omegaPlus).toBeLessThan(magnonBranches(1.5, params).omegaPlus)
    expect(() => magnonBranches(-1, params)).toThrow(RangeError)
    expect(() => magnonBranches(1, { ...params, c: -0.1 })).toThrow(RangeError)
  })
})
