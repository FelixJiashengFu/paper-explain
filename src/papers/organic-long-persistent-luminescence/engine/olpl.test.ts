import { describe, expect, it } from 'vitest'
import {
  DARK_THRESHOLD_MCD,
  K_B_EV,
  afterglowBrightness,
  detrappingRate,
  persistenceHours,
  quantumYield,
  riscRate,
  trapLifetimeSeconds,
} from './olpl'

describe('OLPL · trap depth and detrapping', () => {
  it('gives about 0.036 s⁻¹ and 27.5 s for a 0.8 eV trap at 300 K', () => {
    expect(K_B_EV).toBeCloseTo(8.617333262e-5, 15)
    expect(detrappingRate(0.8, 300)).toBeCloseTo(0.0364, 3)
    expect(detrappingRate(0.8)).toBeCloseTo(0.0364, 3)
    expect(trapLifetimeSeconds(0.8, 300)).toBeCloseTo(27.5, 1)
    expect(trapLifetimeSeconds(0.8, 300, 1e12)).toBe(trapLifetimeSeconds(0.8))
  })
  it('gives about 6.30e4 s (17.5 h) for a 1.0 eV trap at 300 K', () => {
    const tau = trapLifetimeSeconds(1.0, 300)
    expect(tau / 1e4).toBeCloseTo(6.3, 1)
    expect(tau / 3600).toBeCloseTo(17.5, 1)
    expect(detrappingRate(1.0, 300)).toBeCloseTo(1.587e-5, 7)
  })
  it('grows the trap lifetime exponentially with depth and shortens it on heating', () => {
    const step = Math.exp(0.1 / (K_B_EV * 300))
    expect(trapLifetimeSeconds(1.0, 300) / trapLifetimeSeconds(0.9, 300)).toBeCloseTo(step, 2)
    expect(trapLifetimeSeconds(0.9, 300) / trapLifetimeSeconds(0.8, 300)).toBeCloseTo(step, 0)
    expect(trapLifetimeSeconds(0.8, 300)).toBeLessThan(trapLifetimeSeconds(0.8, 200))
    const depths = [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
    const lifetimes = depths.map((e) => trapLifetimeSeconds(e, 300))
    for (let i = 1; i < lifetimes.length; i++) expect(lifetimes[i]).toBeGreaterThan(lifetimes[i - 1])
  })
})

describe('OLPL · visible afterglow duration', () => {
  it('turns τ = 1 h and I0 = 1000 mcd/m² into about 8.05 h above 0.32 mcd/m²', () => {
    expect(DARK_THRESHOLD_MCD).toBe(0.32)
    expect(persistenceHours(3600, 1000, 0.32)).toBeCloseTo(8.05, 2)
    expect(persistenceHours(3600, 1000)).toBeCloseTo(8.05, 2)
    expect(persistenceHours(7200, 1000)).toBeCloseTo(2 * persistenceHours(3600, 1000), 10)
    expect(persistenceHours(3600, 5000)).toBeGreaterThan(persistenceHours(3600, 1000))
  })
  it('matches the exponential decay at the threshold crossing', () => {
    expect(afterglowBrightness(3600, 3600, 1000)).toBeCloseTo(1000 / Math.E, 6)
    const crossing = persistenceHours(3600, 1000) * 3600
    expect(afterglowBrightness(crossing, 3600, 1000)).toBeCloseTo(0.32, 8)
    expect(afterglowBrightness(0, 3600, 1000)).toBe(1000)
  })
  it('rejects unphysical inputs', () => {
    expect(() => detrappingRate(-0.1, 300)).toThrow(RangeError)
    expect(() => detrappingRate(0.8, 0)).toThrow(RangeError)
    expect(() => detrappingRate(0.8, 300, 0)).toThrow(RangeError)
    expect(() => persistenceHours(0, 1000)).toThrow(RangeError)
    expect(() => persistenceHours(3600, 0.32)).toThrow(RangeError)
    expect(() => persistenceHours(3600, 0.1)).toThrow(RangeError)
    expect(() => afterglowBrightness(-1, 3600, 1000)).toThrow(RangeError)
    expect(() => afterglowBrightness(1, 0, 1000)).toThrow(RangeError)
  })
})

describe('OLPL · RISC and three-step quantum yield', () => {
  it('gives about 1.45e7 s⁻¹ for ΔE_ST = 0.05 eV at 300 K', () => {
    expect(riscRate(0.05, 300) / 1e7).toBeCloseTo(1.446, 3)
    expect(riscRate(0.1, 300) / 1e6).toBeCloseTo(2.09, 2)
  })
  it('falls exponentially as ΔE_ST grows', () => {
    const gaps = [0.01, 0.05, 0.1, 0.15, 0.2, 0.3]
    const rates = gaps.map((d) => riscRate(d, 300))
    for (let i = 1; i < rates.length; i++) expect(rates[i]).toBeLessThan(rates[i - 1])
    expect(riscRate(0.05, 300) / riscRate(0.1, 300)).toBeCloseTo(Math.exp(0.05 / (K_B_EV * 300)), 2)
    expect(riscRate(0.05, 300) / riscRate(0.05, 200)).toBeGreaterThan(1)
  })
  it('multiplies the three yield factors', () => {
    expect(quantumYield(0.9, 0.8, 0.9)).toBeCloseTo(0.648, 10)
    expect(quantumYield(1, 1, 1)).toBe(1)
    expect(quantumYield(0, 0.8, 0.9)).toBe(0)
    expect(() => quantumYield(1.1, 0.8, 0.9)).toThrow(RangeError)
    expect(() => quantumYield(0.9, -0.1, 0.9)).toThrow(RangeError)
    expect(() => riscRate(-0.01, 300)).toThrow(RangeError)
    expect(() => riscRate(0.05, 0)).toThrow(RangeError)
  })
})
