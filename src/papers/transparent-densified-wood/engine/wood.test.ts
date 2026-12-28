import { describe, expect, it } from 'vitest'
import {
  dsFromGain,
  porosity,
  specificStrength,
  succinylationMassGain,
  transmittance,
} from './wood'

describe('transparent wood · succinylation stoichiometry', () => {
  it('adds 61.7% mass per anhydroglucose unit at DS = 1', () => {
    expect(succinylationMassGain(1)).toBeCloseTo(0.617, 3)
    expect(succinylationMassGain(0)).toBe(0)
    expect(succinylationMassGain(3)).toBeCloseTo(1.852, 3)
  })
  it('inverts the mass gain and increases monotonically with DS', () => {
    expect(dsFromGain(succinylationMassGain(1.4))).toBeCloseTo(1.4, 10)
    expect(dsFromGain(0.617)).toBeCloseTo(1, 2)
    expect(dsFromGain(0)).toBe(0)
    let previous = succinylationMassGain(0)
    for (let ds = 0.1; ds <= 3.0001; ds += 0.1) {
      const next = succinylationMassGain(ds)
      expect(next).toBeGreaterThan(previous)
      previous = next
    }
  })
})

describe('transparent wood · porosity and specific strength', () => {
  it('turns balsa and a nearly dense film into porosity', () => {
    expect(porosity(0.16)).toBeCloseTo(0.893, 3)
    expect(porosity(1.45)).toBeCloseTo(0.0333, 4)
    expect(porosity(1.5)).toBe(0)
  })
  it('decreases porosity monotonically as density rises', () => {
    let previous = porosity(0.1)
    for (let i = 1; i <= 28; i++) {
      const rho = 0.1 + (1.4 * i) / 28
      const next = porosity(rho)
      expect(next).toBeLessThan(previous)
      previous = next
    }
  })
  it('reproduces the illustrative comparison values', () => {
    // Aluminium 310 MPa / 2.7; nylon 80 / 1.14; polypropylene 35 / 0.9; film example 220 / 1.45.
    expect(specificStrength(310, 2.7)).toBeCloseTo(114.8, 1)
    expect(specificStrength(80, 1.14)).toBeCloseTo(70.2, 1)
    expect(specificStrength(35, 0.9)).toBeCloseTo(38.9, 1)
    expect(specificStrength(220, 1.45)).toBeCloseTo(151.7, 1)
    expect(specificStrength(220, 1.45)).toBeGreaterThan(specificStrength(310, 2.7))
    expect(specificStrength(310, 2.7)).toBeGreaterThan(specificStrength(80, 1.14))
    expect(specificStrength(80, 1.14)).toBeGreaterThan(specificStrength(35, 0.9))
  })
  it('rises with strength and falls with density', () => {
    expect(specificStrength(300, 1.2)).toBeGreaterThan(specificStrength(200, 1.2))
    expect(specificStrength(300, 1.4)).toBeLessThan(specificStrength(300, 1.1))
  })
})

describe('transparent wood · Beer–Lambert transmittance', () => {
  it('decays exponentially with thickness and scattering', () => {
    expect(transmittance(0.2, 0)).toBe(1)
    expect(transmittance(0, 50)).toBe(1)
    expect(transmittance(0.2, 5)).toBeCloseTo(Math.exp(-1), 10)
    expect(transmittance(0.2, 10)).toBeCloseTo(transmittance(0.2, 5) ** 2, 10)
    expect(transmittance(0.4, 5)).toBeCloseTo(transmittance(0.2, 10), 10)
  })
  it('falls monotonically with thickness', () => {
    let previous = transmittance(0.05, 0)
    for (let d = 5; d <= 200; d += 5) {
      const next = transmittance(0.05, d)
      expect(next).toBeLessThan(previous)
      previous = next
    }
  })
})

describe('transparent wood · invalid inputs', () => {
  it('rejects negative, zero or non-finite values where they are unphysical', () => {
    expect(() => succinylationMassGain(-0.1)).toThrow(RangeError)
    expect(() => succinylationMassGain(Number.NaN)).toThrow(RangeError)
    expect(() => dsFromGain(-1)).toThrow(RangeError)
    expect(() => porosity(0)).toThrow(RangeError)
    expect(() => porosity(1.6)).toThrow(RangeError)
    expect(() => porosity(1, 0)).toThrow(RangeError)
    expect(() => porosity(Number.POSITIVE_INFINITY)).toThrow(RangeError)
    expect(() => specificStrength(0, 1.2)).toThrow(RangeError)
    expect(() => specificStrength(200, 0)).toThrow(RangeError)
    expect(() => specificStrength(200, -1)).toThrow(RangeError)
    expect(() => transmittance(-0.1, 10)).toThrow(RangeError)
    expect(() => transmittance(0.1, -1)).toThrow(RangeError)
  })
})
