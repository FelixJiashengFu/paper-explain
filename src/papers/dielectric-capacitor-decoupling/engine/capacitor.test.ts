import { describe, expect, it } from 'vitest'
import {
  ENERGY_FACTOR,
  dischargedFraction,
  efficiency,
  energyDensity,
  fieldForDensity,
  figureOfMerit,
  lossDensity,
  temperatureWindow,
  timeForFraction,
} from './capacitor'

describe('BLAP capacitor · energy density and field', () => {
  it('puts eps_r = 100 at 6.4 MV/cm within 1% of the reported 181.3 J/cm3', () => {
    expect(ENERGY_FACTOR).toBeCloseTo(0.04427, 5)
    expect(energyDensity(100, 6.4)).toBeCloseTo(181.3, 0)
    expect(Math.abs(energyDensity(100, 6.4) - 181.3) / 181.3).toBeLessThan(0.01)
  })
  it('inverts the field and round-trips', () => {
    expect(fieldForDensity(100, 181.3)).toBeCloseTo(6.4, 2)
    expect(fieldForDensity(100, energyDensity(100, 6.4))).toBeCloseTo(6.4, 10)
    expect(energyDensity(100, fieldForDensity(100, 181.3))).toBeCloseTo(181.3, 8)
    expect(fieldForDensity(300, 181.3)).toBeLessThan(fieldForDensity(100, 181.3))
    expect(fieldForDensity(20, 181.3)).toBeGreaterThan(fieldForDensity(100, 181.3))
  })
  it('rises monotonically with permittivity and field, with U proportional to E^2', () => {
    expect(energyDensity(100, 6)).toBeLessThan(energyDensity(100, 6.4))
    expect(energyDensity(100, 6.4)).toBeLessThan(energyDensity(120, 6.4))
    expect(energyDensity(100, 2 * 6.4)).toBeCloseTo(4 * energyDensity(100, 6.4), 8)
  })
  it('rejects unphysical inputs', () => {
    expect(() => energyDensity(0, 6.4)).toThrow(RangeError)
    expect(() => energyDensity(100, -1)).toThrow(RangeError)
    expect(() => fieldForDensity(-10, 181.3)).toThrow(RangeError)
    expect(() => fieldForDensity(100, -5)).toThrow(RangeError)
    expect(() => fieldForDensity(100, Number.NaN)).toThrow(RangeError)
  })
})

describe('BLAP capacitor · efficiency, loss and figure of merit', () => {
  it('reproduces the reported figure of merit 2060 from 181.3 J/cm3 and 91.2%', () => {
    expect(figureOfMerit(181.3, 0.912)).toBeCloseTo(2060.2, 1)
    expect(Math.round(figureOfMerit(181.3, 0.912))).toBe(2060)
  })
  it('gives about 17.5 J/cm3 of loss and recovers 91.2% efficiency', () => {
    expect(lossDensity(181.3, 0.912)).toBeCloseTo(17.5, 1)
    expect(lossDensity(181.3, 0.912)).toBeCloseTo(17.49, 2)
    expect(efficiency(181.3, lossDensity(181.3, 0.912))).toBeCloseTo(0.912, 6)
    expect(lossDensity(181.3, 1)).toBe(0)
    expect(efficiency(181.3, 0)).toBe(1)
  })
  it('increases FOM monotonically with efficiency and decreases loss with efficiency', () => {
    expect(figureOfMerit(181.3, 0.95)).toBeGreaterThan(figureOfMerit(181.3, 0.912))
    expect(figureOfMerit(181.3, 0.8)).toBeLessThan(figureOfMerit(181.3, 0.9))
    expect(figureOfMerit(181.3, 0)).toBe(181.3)
    expect(lossDensity(181.3, 0.95)).toBeLessThan(lossDensity(181.3, 0.912))
    expect(lossDensity(181.3, 0.8)).toBeGreaterThan(lossDensity(181.3, 0.9))
  })
  it('rejects unphysical efficiencies and non-positive energies', () => {
    expect(() => figureOfMerit(181.3, 1)).toThrow(RangeError)
    expect(() => figureOfMerit(181.3, 1.01)).toThrow(RangeError)
    expect(() => figureOfMerit(181.3, -0.01)).toThrow(RangeError)
    expect(() => figureOfMerit(0, 0.9)).toThrow(RangeError)
    expect(() => lossDensity(181.3, 0)).toThrow(RangeError)
    expect(() => lossDensity(181.3, 1.2)).toThrow(RangeError)
    expect(() => efficiency(0, 10)).toThrow(RangeError)
    expect(() => efficiency(181.3, -1)).toThrow(RangeError)
  })
})

describe('BLAP capacitor · RC discharge and temperature window', () => {
  it('releases 1 - exp(-2) of the energy after one time constant', () => {
    expect(dischargedFraction(1, 0)).toBe(0)
    expect(dischargedFraction(1, 1)).toBeCloseTo(1 - Math.exp(-2), 10)
    expect(dischargedFraction(1, 1)).toBeCloseTo(0.8647, 4)
    expect(dischargedFraction(2, 1)).toBeCloseTo(dischargedFraction(1, 0.5), 10)
  })
  it('reaches 90% at t = RC ln(10) / 2 and increases monotonically', () => {
    const t90 = timeForFraction(1, 0.9)
    expect(t90).toBeCloseTo((Math.log(10) / 2), 10)
    expect(t90).toBeCloseTo(1.1513, 4)
    expect(dischargedFraction(1, t90)).toBeCloseTo(0.9, 10)
    expect(dischargedFraction(2.5, timeForFraction(2.5, 0.5))).toBeCloseTo(0.5, 10)
    expect(timeForFraction(1, 0)).toBe(0)
    let previous = dischargedFraction(1, 0)
    for (let i = 1; i <= 50; i++) {
      const next = dischargedFraction(1, i / 5)
      expect(next).toBeGreaterThan(previous)
      previous = next
    }
  })
  it('reports a 400 K window between 173 K and 573 K', () => {
    expect(temperatureWindow()).toBe(400)
  })
  it('rejects unphysical times and fractions', () => {
    expect(() => dischargedFraction(0, 1)).toThrow(RangeError)
    expect(() => dischargedFraction(-1, 1)).toThrow(RangeError)
    expect(() => dischargedFraction(1, -0.1)).toThrow(RangeError)
    expect(() => timeForFraction(1, 1)).toThrow(RangeError)
    expect(() => timeForFraction(1, -0.1)).toThrow(RangeError)
    expect(() => timeForFraction(0, 0.5)).toThrow(RangeError)
  })
})
