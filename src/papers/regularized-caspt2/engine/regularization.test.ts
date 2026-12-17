import { describe, expect, it } from 'vitest'
import { channel, kernel, methods } from './regularization'
import { benchmarks } from '../data/benchmarks'

describe('Diagonal CASPT2 regularization', () => {
  it('moves the pole to −ε for the real shift in Fig. 1', () => {
    expect(kernel('bare', 0, 0.2)).toBeNull()
    expect(kernel('real', 0, 0.2)).toBe(5)
    expect(channel('real', -0.2, 0.2, 0.02)).toBeNull()
    expect(kernel('real', -0.103, 0.1)).toBeCloseTo(-1000 / 3)
  })
  it('recovers all unshifted expressions at ε = 0', () => {
    for (const method of methods) {
      expect(kernel(method, -0.25, 0)).toBe(-4)
      expect(kernel(method, 0, 0)).toBeNull()
    }
  })
  it('resolves the opposite finite one-sided limits for σ¹ in Fig. 2', () => {
    expect(kernel('σ¹', 0, 0.2)).toBeNull()
    for (const s of [-1, 1]) expect(kernel('σ¹', s * 1e-13, 0.2)).toBeCloseTo(5 * s, 10)
  })
  it('matches the small-Δ slopes in SI `1.2 without cancellation', () => {
    for (const method of ['σ²', 'imaginary'] as const) {
      expect(kernel(method, 0, 0.2)).toBe(0)
      expect(kernel(method, 1e-10, 0.2)! / 1e-10).toBeCloseTo(25, 10)
    }
  })
  it('approaches the bare kernel faster for σ² than the imaginary shift in Fig. 3', () => {
    expect(kernel('σ²', 0.4, 0.2)).toBeCloseTo((1 - Math.exp(-4)) / 0.4, 10)
    expect(kernel('σ²', 0.4, 0.2)!).toBeGreaterThan(kernel('imaginary', 0.4, 0.2)!)
  })
  it('reproduces the stationary energy and intermediate normalization', () => {
    const c = channel('bare', 0.1, 0.2, 0.05)!
    expect(c.weight).toBeCloseTo(0.8)
    expect(c.variational).toBeCloseTo(-0.025)
    expect(c.projected).toBeCloseTo(c.variational)
  })
  it('satisfies the real-shift correction from SI Eq. S4', () => {
    const c = channel('real', 0.13, 0.2, 0.02)!
    expect(c.variational).toBeCloseTo(c.projected - 0.2 * c.t ** 2, 12)
  })
  it('keeps both NOISP samples and their different real-shift outliers separate', () => {
    expect(benchmarks.CASPT2D.real[1]).toEqual([3.197, 45.3])
    expect(benchmarks.CASPT2.real[1]).toEqual([1.765, 24.4])
    for (const b of Object.values(benchmarks))
      for (const row of Object.values(b)) for (const [r, m] of row) expect(r).toBeLessThanOrEqual(m)
  })
})
