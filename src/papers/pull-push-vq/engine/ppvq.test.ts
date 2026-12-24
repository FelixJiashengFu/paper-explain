import { describe, expect, it } from 'vitest'
import { alignment, joint, reconstruction, temperatures } from '../data/results'
import { assign, pullPush, reduction } from './ppvq'

const codes = [-2.2, -1, 0.3, 1.1, 2.4]

describe('Pull-push VQ · Proposition 1', () => {
  it('selects the nearest code for every temperature', () => {
    for (const tau of [0.5, 1, 4, 16]) {
      const { p, selected } = assign(0.6, codes, tau)
      expect(selected).toBe(2)
      expect(p.reduce((a, b) => a + b, 0)).toBeCloseTo(1)
    }
  })
  it('matches finite differences of the straight-through surrogate', () => {
    const [z, tau, target, h] = [0.6, 1.3, 2, 1e-6]
    const { updates, selected, encoderGradient } = pullPush(z, codes, tau, target)
    const g = codes[selected] - target
    // The backward pass treats dL/dr_k as fixed and differentiates p_k.
    const fixed = codes.map((c) => g * c)
    const surrogate = (feature: number, book: number[]) =>
      assign(feature, book, tau).p.reduce((sum, p, k) => sum + p * fixed[k], 0) + g * book[selected]
    codes.forEach((_, k) => {
      const shift = (d: number) => codes.map((c, j) => (j === k ? c + d : c))
      const numeric = (surrogate(z, shift(h)) - surrogate(z, shift(-h))) / (2 * h)
      expect(updates[k].gradient).toBeCloseTo(numeric, 6)
    })
    const numeric = (surrogate(z + h, codes) - surrogate(z - h, codes)) / (2 * h)
    expect(encoderGradient).toBeCloseTo(numeric, 6)
  })
  it('pulls helpful codes toward the feature and pushes harmful codes away', () => {
    const { updates } = pullPush(0.6, codes, 1, 2)
    for (const u of updates) {
      const step = -u.pullPush
      if (u.s < 0) expect(step * (0.6 - u.code)).toBeGreaterThan(0)
      if (u.s > 0) expect(step * (0.6 - u.code)).toBeLessThan(0)
    }
    expect(updates.some((u) => !u.selected && u.s < 0)).toBe(true)
  })
  it('starves distant codes when the kernel becomes sharp', () => {
    const far = (tau: number) => Math.abs(pullPush(0.6, codes, tau, 2).updates[4].pullPush)
    expect(far(16)).toBeLessThan(far(1) / 1e6)
  })
  it('stops all updates at zero reconstruction loss', () => {
    const { updates, loss } = pullPush(0.4, codes, 1, 0.3)
    expect(loss).toBe(0)
    for (const u of updates) expect(u.gradient).toBeCloseTo(0)
    expect(() => assign(0, codes, 0)).toThrow(RangeError)
  })
})

describe('Pull-push VQ · reported results', () => {
  it('reproduces the 18–30% stage-1 range without guidance', () => {
    const gains = joint.filter((r) => r.stage === 1).map((r) => reduction(r.free[0], r.free[1]))
    expect(Math.round(Math.min(...gains))).toBe(18)
    expect(Math.round(Math.max(...gains))).toBe(30)
  })
  it('finds smaller gains with guidance in every row', () => {
    for (const r of joint) expect(reduction(r.guided[0], r.guided[1])).toBeLessThan(reduction(r.free[0], r.free[1]))
    expect(reduction(3.66, 3.45)).toBeCloseTo(5.7, 1)
  })
  it('keeps reconstruction gains near 2–3%', () => {
    for (const r of reconstruction) {
      expect(reduction(r.before, r.after)).toBeGreaterThan(2)
      expect(reduction(r.before, r.after)).toBeLessThan(3)
    }
  })
  it('transcribes the ablation and alignment signs', () => {
    expect(temperatures.reduce((a, b) => (b.rfid < a.rfid ? b : a)).tau).toBe(0.5)
    expect(alignment.every((r) => r.codebook > 0 && r.commit < 0)).toBe(true)
  })
})
