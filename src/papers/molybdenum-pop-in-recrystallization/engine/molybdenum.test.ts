import { describe, expect, it } from 'vitest'
import {
  arrheniusAcceleration,
  celsiusToFahrenheit,
  hallPetch,
  hertzContact,
  reducedModulusGPa,
} from './molybdenum'

describe('Mo pop-in · temperatures and Hertz contact', () => {
  it('converts the two quoted temperatures to Fahrenheit', () => {
    expect(celsiusToFahrenheit(1000)).toBeCloseTo(1832, 10)
    expect(celsiusToFahrenheit(2600)).toBeCloseTo(4712, 10)
  })
  it('uses the quoted reduced modulus and reproduces the 1000 µN, 200 nm contact', () => {
    expect(reducedModulusGPa()).toBeCloseTo(276.2, 1)
    const c = hertzContact(1000, 200)
    expect(c.contactRadiusNm).toBeCloseTo(81.6, 1)
    expect(c.meanPressureGPa).toBeCloseTo(47.8, 1)
    expect(c.maxPressureGPa).toBeCloseTo(71.7, 1)
    expect(c.maxPressureGPa / c.meanPressureGPa).toBeCloseTo(1.5, 12)
  })
  it('varies monotonically with load and tip radius', () => {
    const base = hertzContact(1000, 200)
    expect(hertzContact(2000, 200).maxPressureGPa).toBeGreaterThan(base.maxPressureGPa)
    expect(hertzContact(500, 200).maxPressureGPa).toBeLessThan(base.maxPressureGPa)
    expect(hertzContact(1000, 100).maxPressureGPa).toBeGreaterThan(base.maxPressureGPa)
    expect(hertzContact(1000, 500).maxPressureGPa).toBeLessThan(base.maxPressureGPa)
    for (const load of [10, 100, 500, 1000, 2000]) {
      expect(hertzContact(load, 200).contactRadiusNm).toBeLessThan(hertzContact(load + 100, 200).contactRadiusNm)
    }
    expect(hertzContact(1000, 300).contactRadiusNm).toBeGreaterThan(base.contactRadiusNm)
  })
  it('rejects unphysical inputs', () => {
    expect(() => celsiusToFahrenheit(-300)).toThrow(RangeError)
    expect(() => celsiusToFahrenheit(Number.NaN)).toThrow(RangeError)
    expect(() => hertzContact(0, 200)).toThrow(RangeError)
    expect(() => hertzContact(1000, -1)).toThrow(RangeError)
    expect(() => hertzContact(1000, 200, 1140, 0.5)).toThrow(RangeError)
    expect(() => reducedModulusGPa(0)).toThrow(RangeError)
  })
})

describe('Mo pop-in · Arrhenius acceleration and Hall–Petch', () => {
  it('gives the magnitude gap between 300 K and 1273 K', () => {
    expect(Math.log10(arrheniusAcceleration(300, 1273, 2.0))).toBeCloseTo(25.68, 2)
    expect(Math.log10(arrheniusAcceleration(300, 1273, 1.5))).toBeCloseTo(19.26, 2)
    expect(arrheniusAcceleration(300, 1273, 2.0) / 5e25).toBeCloseTo(1, 1)
    expect(arrheniusAcceleration(300, 1273, 1.5) / 1.8e19).toBeCloseTo(1, 1)
    expect(arrheniusAcceleration(300, 1273, 2.5)).toBeGreaterThan(arrheniusAcceleration(300, 1273, 2.0))
  })
  it('reproduces the Hall–Petch reference strengths', () => {
    expect(hallPetch(1000)).toBeCloseTo(450, 6)
    expect(hallPetch(100)).toBeCloseTo(1206.8, 1)
    expect(hallPetch(20)).toBeCloseTo(2574.9, 1)
    for (const d of [20, 50, 100, 500, 1000, 2000]) {
      expect(hallPetch(d)).toBeGreaterThan(hallPetch(d + 10))
    }
  })
  it('rejects unphysical inputs', () => {
    expect(() => hallPetch(0)).toThrow(RangeError)
    expect(() => hallPetch(-100)).toThrow(RangeError)
    expect(() => hallPetch(100, -1)).toThrow(RangeError)
    expect(() => arrheniusAcceleration(0, 1273)).toThrow(RangeError)
    expect(() => arrheniusAcceleration(1273, 300)).toThrow(RangeError)
    expect(() => arrheniusAcceleration(300, 1273, 0)).toThrow(RangeError)
  })
})
