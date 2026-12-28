import { describe, expect, it } from 'vitest'
import {
  bitCapacitanceF,
  deadLayerPolarization,
  engineeredPolarization,
  pseudocubicStrain,
  switchingEnergyJ,
  switchingVoltage,
  unitCells,
} from './biferro'

describe('BiFeO3 · dead layer and engineered stack', () => {
  it('kills the polarization below the critical thickness and recovers it above', () => {
    expect(deadLayerPolarization(5)).toBe(0)
    expect(deadLayerPolarization(20)).toBe(0)
    expect(deadLayerPolarization(0)).toBe(0)
    expect(deadLayerPolarization(40)).toBeCloseTo(Math.tanh(2.5), 12)
    expect(deadLayerPolarization(40)).toBeCloseTo(0.987, 3)
    // Monotonic recovery with thickness.
    for (let d = 20; d < 59; d += 0.5) {
      expect(deadLayerPolarization(d + 0.5)).toBeGreaterThan(deadLayerPolarization(d))
      expect(deadLayerPolarization(d)).toBeLessThanOrEqual(1)
    }
  })

  it('keeps unit polarization in the engineered stack down to a few ångströms', () => {
    expect(engineeredPolarization(5)).toBe(1)
    expect(engineeredPolarization(3)).toBe(1)
    expect(engineeredPolarization(40)).toBe(1)
    expect(engineeredPolarization(2)).toBe(0)
    expect(engineeredPolarization(2)).toBeLessThan(engineeredPolarization(3.5))
  })

  it('rejects unphysical inputs', () => {
    expect(() => deadLayerPolarization(-1)).toThrow(RangeError)
    expect(() => deadLayerPolarization(10, 0)).toThrow(RangeError)
    expect(() => engineeredPolarization(-1)).toThrow(RangeError)
    expect(() => deadLayerPolarization(Number.NaN)).toThrow(RangeError)
  })
})

describe('BiFeO3 · strain and unit cells', () => {
  it('finds about -0.63% compressive strain for a 3.94 Å substrate on 3.965 Å bulk', () => {
    const strain = pseudocubicStrain()
    expect(strain).toBeCloseTo(-0.0063, 4)
    expect(strain).toBeLessThan(0)
    expect(pseudocubicStrain(3.965, 3.965)).toBe(0)
    expect(pseudocubicStrain(4.0, 3.965)).toBeGreaterThan(0)
    expect(pseudocubicStrain(3.94, 3.965)).toBeLessThan(pseudocubicStrain(3.96, 3.965))
    expect(() => pseudocubicStrain(0, 3.965)).toThrow(RangeError)
  })

  it('counts 1.26 pseudocubic unit cells in 5 Å', () => {
    expect(unitCells(5)).toBeCloseTo(1.26, 2)
    expect(unitCells(5 * 3.965)).toBeCloseTo(5, 12)
    expect(unitCells(10)).toBeGreaterThan(unitCells(5))
    expect(() => unitCells(0)).toThrow(RangeError)
  })
})

describe('BiFeO3 · switching voltage, capacitance and bit energy', () => {
  it('gives 0.5 V for 1 MV/cm across 5 nm and scales linearly', () => {
    expect(switchingVoltage(1, 5)).toBeCloseTo(0.5, 12)
    expect(switchingVoltage(2, 5)).toBeCloseTo(1, 12)
    expect(switchingVoltage(1, 10)).toBeGreaterThan(switchingVoltage(1, 5))
    expect(() => switchingVoltage(1, 0)).toThrow(RangeError)
  })

  it('reproduces the 20 x 20 nm^2, 5 nm, eps_r = 50 example within 2%', () => {
    const cap = bitCapacitanceF(400, 5, 50)
    expect(Math.abs(cap / 3.54e-17 - 1)).toBeLessThan(0.02)
    expect(cap).toBeCloseTo(3.5417e-17, 19)
    const voltage = switchingVoltage(1, 5)
    const energy = switchingEnergyJ(cap, voltage)
    expect(Math.abs(energy / 4.4e-18 - 1)).toBeLessThan(0.02)
    expect(energy).toBeCloseTo(4.427e-18, 20)
    // Capacitance falls with thickness; energy grows linearly at fixed field.
    expect(bitCapacitanceF(400, 10, 50)).toBeLessThan(cap)
    expect(bitCapacitanceF(800, 5, 50)).toBeCloseTo(2 * cap, 26)
    const e2 = switchingEnergyJ(bitCapacitanceF(400, 10, 50), switchingVoltage(1, 10))
    expect(e2 / energy).toBeCloseTo(2, 10)
  })

  it('rejects non-positive inputs', () => {
    expect(() => bitCapacitanceF(0, 5, 50)).toThrow(RangeError)
    expect(() => bitCapacitanceF(400, 0, 50)).toThrow(RangeError)
    expect(() => switchingEnergyJ(1e-17, 0)).toThrow(RangeError)
  })
})
