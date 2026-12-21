import { describe, expect, it } from 'vitest'
import {
  exactTfiGroundState,
  hilbertDimension,
  rbmParamCount,
  trainExactTfiRbm,
} from './nqsEngine'

describe('Carleo & Troyer (2017) NQS / RBM exact checks', () => {
  it('computes Hilbert-space exponential dimensions matching the summary table', () => {
    expect(hilbertDimension(10)).toBe(1024)
    expect(hilbertDimension(20)).toBe(1_048_576)
    expect(hilbertDimension(50)).toBeCloseTo(1.1258999e15, -10)
    expect(hilbertDimension(100)).toBeCloseTo(1.2676506e30, -25)
  })

  it('counts translation-invariant vs unconstrained RBM parameters accurately', () => {
    expect(rbmParamCount(6, 2, true)).toBe(1 + 2 + 12)
    expect(rbmParamCount(6, 2, false)).toBe(6 + 12 + 72)
    expect(rbmParamCount(80, 4, true)).toBe(1 + 4 + 320)
  })

  it('matches analytic 1D TFI PBC ground-state energy at critical point h=1', () => {
    // Jordan-Wigner exact energy for even N PBC at h=1: E0 = -2 * sum_{k} sin(pi*(2k+1)/(2N))
    // Equivalently for N=4: -2 * (cos(pi/8) + cos(3pi/8)) * 2? Using exact JW formula:
    // For PBC even parity sector (ground state), k = +/- pi/N, +/- 3pi/N, ...
    const exactJw = (N: number, h: number) => {
      let e = 0
      for (let m = 0; m < N; m += 1) {
        const k = ((2 * m + 1) * Math.PI) / N
        e -= Math.sqrt(1 + h * h + 2 * h * Math.cos(k))
      }
      return e
    }
    expect(exactTfiGroundState(4, 1.0).energy).toBeCloseTo(exactJw(4, 1.0), 8)
    expect(exactTfiGroundState(6, 1.0).energy).toBeCloseTo(exactJw(6, 1.0), 8)
    expect(exactTfiGroundState(6, 0.5).energy).toBeCloseTo(exactJw(6, 0.5), 8)
  })

  it('trains translation-invariant RBM with SR to high precision at critical point h=1', () => {
    const res = trainExactTfiRbm({
      nSpins: 6,
      h: 1.0,
      alpha: 2,
      optimizer: 'sr',
      steps: 80,
      seed: 42,
    })
    expect(res.finalEnergy).toBeGreaterThanOrEqual(res.exactEnergy - 1e-9)
    expect(res.finalRelError).toBeLessThan(1e-3)
    expect(res.filters).toHaveLength(2)
    expect(res.filters[0]).toHaveLength(6)
  })
})
