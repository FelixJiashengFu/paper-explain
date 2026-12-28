import { describe, expect, it } from 'vitest'
import {
  effectiveRate,
  effectiveRateAt,
  lifetimeFromRate,
  lifetimeGain,
  lossRateFromReduction,
  reservoirFraction,
  reservoirRatio,
} from './pseudoDirect'

const K_BRIGHT = 1e8 // illustrative s⁻¹
const K_RESERVOIR = 1e4 // illustrative s⁻¹, lifetime ratio 10⁴

describe('Bi₂S₃ · reservoir population', () => {
  it('reproduces the illustrative 300 K and 100 K reservoir fractions for ΔE = 0.05 eV', () => {
    expect(reservoirFraction(0.05, 300)).toBeCloseTo(0.874, 3)
    expect(reservoirFraction(0.05, 100)).toBeCloseTo(0.997, 3)
    expect(reservoirFraction(0, 300)).toBeCloseTo(0.5, 12)
  })
  it('moves more charge into the reservoir as the sample cools', () => {
    const temperatures = [400, 300, 220, 160, 100, 80]
    const fractions = temperatures.map((t) => reservoirFraction(0.05, t))
    for (let i = 1; i < fractions.length; i++) expect(fractions[i]).toBeGreaterThan(fractions[i - 1])
  })
  it('grows the population ratio exponentially with ΔE / k_B T', () => {
    const ratio = reservoirRatio(0.05, 300)
    expect(ratio).toBeCloseTo(Math.exp(0.05 / (8.617333262e-5 * 300)), 10)
    expect(reservoirRatio(0.05, 300, 2)).toBeCloseTo(2 * ratio, 10)
    expect(reservoirFraction(0.05, 300, 2)).toBeCloseTo((2 * ratio) / (1 + 2 * ratio), 10)
  })
})

describe('Bi₂S₃ · two-level effective loss rate', () => {
  it('slows the effective rate on cooling and approaches the reservoir rate', () => {
    const rates = [400, 300, 200, 100, 80].map((t) => effectiveRateAt(0.05, t, K_BRIGHT, K_RESERVOIR))
    for (let i = 1; i < rates.length; i++) expect(rates[i]).toBeLessThan(rates[i - 1])
    expect(rates[1]).toBeCloseTo(1.264e7, -4)
    expect(effectiveRateAt(0.05, 20, K_BRIGHT, K_RESERVOIR)).toBeCloseTo(K_RESERVOIR, 2)
    expect(rates.every((k) => k > K_RESERVOIR && k < K_BRIGHT)).toBe(true)
  })
  it('decreases monotonically on cooling even when the reservoir does not recombine (k_R = 0)', () => {
    const rates = [80, 100, 200, 300, 400].map((t) => effectiveRateAt(0.05, t, K_BRIGHT, 0))
    for (let i = 1; i < rates.length; i++) expect(rates[i]).toBeGreaterThan(rates[i - 1])
    expect(effectiveRateAt(0.05, 300, K_BRIGHT, 0)).toBeCloseTo(
      K_BRIGHT * (1 - reservoirFraction(0.05, 300)),
      3,
    )
  })
  it('equals the weighted average of the two state rates and inverts to the lifetime', () => {
    const f = reservoirFraction(0.08, 250)
    expect(effectiveRateAt(0.08, 250, K_BRIGHT, K_RESERVOIR)).toBeCloseTo(
      effectiveRate(K_BRIGHT, K_RESERVOIR, f),
      3,
    )
    const k = effectiveRateAt(0.05, 300, K_BRIGHT, K_RESERVOIR)
    expect(lifetimeFromRate(k)).toBeCloseTo(1 / k, 15)
    expect(lifetimeFromRate(1e4)).toBeCloseTo(1e-4, 15)
  })
})

describe('Bi₂S₃ · reported 75% loss-rate reduction', () => {
  it('maps a 75% cut to rate ×0.25 and lifetime ×4', () => {
    expect(lossRateFromReduction(0.75)).toBe(0.25)
    expect(lifetimeGain(0.75)).toBe(4)
    expect(lifetimeGain(0)).toBe(1)
    expect(lifetimeGain(0.5)).toBe(2)
    expect(lossRateFromReduction(0)).toBe(1)
    expect(lifetimeGain(0.75) * lossRateFromReduction(0.75)).toBe(1)
  })
  it('rejects unphysical inputs', () => {
    expect(() => reservoirFraction(-0.01, 300)).toThrow(RangeError)
    expect(() => reservoirFraction(0.05, 0)).toThrow(RangeError)
    expect(() => reservoirFraction(0.05, -10)).toThrow(RangeError)
    expect(() => reservoirFraction(0.05, 300, 0)).toThrow(RangeError)
    expect(() => reservoirRatio(Number.NaN, 300)).toThrow(RangeError)
    expect(() => effectiveRate(0, 1e4, 0.5)).toThrow(RangeError)
    expect(() => effectiveRate(1e8, -1, 0.5)).toThrow(RangeError)
    expect(() => effectiveRate(1e8, 1e4, 1.2)).toThrow(RangeError)
    expect(() => effectiveRateAt(0.05, 0, 1e8, 1e4)).toThrow(RangeError)
    expect(() => lifetimeFromRate(0)).toThrow(RangeError)
    expect(() => lifetimeGain(1)).toThrow(RangeError)
    expect(() => lifetimeGain(-0.1)).toThrow(RangeError)
    expect(() => lossRateFromReduction(1.1)).toThrow(RangeError)
    expect(() => lossRateFromReduction(-0.1)).toThrow(RangeError)
  })
})
