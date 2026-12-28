import { describe, expect, it } from 'vitest'
import {
  hermansOrder,
  hotspotReduction,
  krenchelEfficiency,
  strengthFromEfficiency,
  strengthGain,
} from './cellulose'

describe('bacterial cellulose · strength gain', () => {
  it('turns 436 MPa into 553 MPa into a 26.8% gain', () => {
    expect(strengthGain(436, 553)).toBeCloseTo(0.268, 3)
    expect(strengthGain(436, 553) * 100).toBeCloseTo(26.8, 1)
    expect(strengthGain(436, 436)).toBe(0)
  })
  it('grows monotonically with the improved strength', () => {
    expect(strengthGain(436, 600)).toBeGreaterThan(strengthGain(436, 553))
    expect(strengthGain(436, 440)).toBeGreaterThan(0)
  })
  it('rejects non-positive strengths', () => {
    expect(() => strengthGain(0, 553)).toThrow(RangeError)
    expect(() => strengthGain(436, -1)).toThrow(RangeError)
    expect(() => strengthGain(436, Number.NaN)).toThrow(RangeError)
  })
})

describe('bacterial cellulose · Krenchel efficiency', () => {
  it('recovers perfect alignment, in-plane random and their ratio', () => {
    expect(krenchelEfficiency(1)).toBe(1)
    expect(krenchelEfficiency(3 / 8)).toBeCloseTo(0.375, 10)
    expect(krenchelEfficiency(1) / krenchelEfficiency(3 / 8)).toBeCloseTo(2.667, 3)
    expect(strengthFromEfficiency(436, 1)).toBe(436)
    expect(strengthFromEfficiency(436, 3 / 8)).toBeCloseTo(163.5, 1)
    expect(strengthFromEfficiency(436, 0)).toBe(0)
  })
  it('is linear and monotonically increasing in eta', () => {
    for (let i = 0; i < 25; i++) {
      const eta = 0.375 + (0.625 * i) / 25
      const nextEta = 0.375 + (0.625 * (i + 1)) / 25
      expect(strengthFromEfficiency(436, nextEta)).toBeGreaterThan(strengthFromEfficiency(436, eta))
    }
  })
  it('rejects efficiencies outside [0, 1] and non-positive strength', () => {
    expect(() => krenchelEfficiency(1.2)).toThrow(RangeError)
    expect(() => krenchelEfficiency(-0.1)).toThrow(RangeError)
    expect(() => strengthFromEfficiency(436, 1.1)).toThrow(RangeError)
    expect(() => strengthFromEfficiency(436, -0.01)).toThrow(RangeError)
    expect(() => strengthFromEfficiency(0, 0.5)).toThrow(RangeError)
  })
})

describe('bacterial cellulose · Hermans orientation factor', () => {
  it('maps perfect alignment to 1, random 3D to 0 and 0.5 to 0.25', () => {
    expect(hermansOrder(1)).toBe(1)
    expect(hermansOrder(0.5)).toBeCloseTo(0.25, 10)
    expect(hermansOrder(1 / 3)).toBeCloseTo(0, 10)
    expect(hermansOrder(0)).toBe(-0.5)
  })
  it('increases monotonically with <cos^2 theta>', () => {
    let previous = hermansOrder(0)
    for (let i = 1; i <= 20; i++) {
      const next = hermansOrder(i / 20)
      expect(next).toBeGreaterThan(previous)
      previous = next
    }
  })
  it('rejects <cos^2 theta> outside [0, 1]', () => {
    expect(() => hermansOrder(1.01)).toThrow(RangeError)
    expect(() => hermansOrder(-0.01)).toThrow(RangeError)
    expect(() => hermansOrder(Number.NaN)).toThrow(RangeError)
  })
})

describe('bacterial cellulose · heat spreading', () => {
  it('cuts the hotspot rise to one third at three times the conductivity', () => {
    expect(hotspotReduction(3)).toBeCloseTo(1 / 3, 10)
    expect(hotspotReduction(1)).toBe(1)
    expect(hotspotReduction(2)).toBeCloseTo(0.5, 10)
    expect(1 - hotspotReduction(3)).toBeCloseTo(2 / 3, 10)
  })
  it('decreases monotonically with the conductivity ratio', () => {
    let previous = hotspotReduction(1)
    for (let i = 1; i <= 40; i++) {
      const next = hotspotReduction(1 + i / 10)
      expect(next).toBeLessThan(previous)
      previous = next
    }
  })
  it('rejects non-positive ratios', () => {
    expect(() => hotspotReduction(0)).toThrow(RangeError)
    expect(() => hotspotReduction(-2)).toThrow(RangeError)
    expect(() => hotspotReduction(Number.POSITIVE_INFINITY)).toThrow(RangeError)
  })
})
