import { describe, expect, it } from 'vitest'
import {
  copperResistivityRatio,
  crossSectionAreaNm2,
  edgeConductionShare,
  nbpResistivityRatio,
  surfaceToVolume,
} from './nanoribbon'

describe('NbP nanoribbon · Fuchs–Sondheimer copper', () => {
  it('recovers the printed ratios at 200 nm and 6 nm', () => {
    expect(copperResistivityRatio(200)).toBeCloseTo(1.073, 3)
    expect(copperResistivityRatio(6)).toBeCloseTo(3.44, 2)
  })
  it('rises monotonically as the wire narrows', () => {
    for (const w of [5, 10, 20, 50, 100]) {
      expect(copperResistivityRatio(w)).toBeGreaterThan(copperResistivityRatio(w + 1))
    }
  })
  it('rejects unphysical inputs', () => {
    expect(() => copperResistivityRatio(0)).toThrow(RangeError)
    expect(() => copperResistivityRatio(-6)).toThrow(RangeError)
    expect(() => copperResistivityRatio(10, -1)).toThrow(RangeError)
    expect(() => copperResistivityRatio(10, 39, 1.5)).toThrow(RangeError)
    expect(() => copperResistivityRatio(10, 39, -0.1)).toThrow(RangeError)
  })
})

describe('NbP nanoribbon · core–edge two-channel model', () => {
  it('matches the printed ratios and edge share at 6 nm', () => {
    expect(nbpResistivityRatio(6)).toBeCloseTo(0.2, 10)
    expect(nbpResistivityRatio(200)).toBeCloseTo(0.893, 3)
    expect(edgeConductionShare(6, 1.5, 8)).toBeCloseTo(0.8, 10)
  })
  it('falls monotonically with width and complements the edge share', () => {
    for (const w of [5, 10, 20, 50, 100, 200]) {
      expect(nbpResistivityRatio(w)).toBeLessThan(nbpResistivityRatio(w + 1))
      expect(nbpResistivityRatio(w) + edgeConductionShare(w, 1.5, 8)).toBeCloseTo(1, 12)
    }
    expect(edgeConductionShare(200)).toBeCloseTo(0.107, 3)
  })
  it('rejects unphysical inputs', () => {
    expect(() => nbpResistivityRatio(-6)).toThrow(RangeError)
    expect(() => nbpResistivityRatio(0)).toThrow(RangeError)
    expect(() => nbpResistivityRatio(6, 0)).toThrow(RangeError)
    expect(() => nbpResistivityRatio(6, 1.5, 0)).toThrow(RangeError)
    expect(() => edgeConductionShare(0, 1.5, 8)).toThrow(RangeError)
    expect(() => edgeConductionShare(6, -1, 8)).toThrow(RangeError)
    expect(() => crossSectionAreaNm2(6, 0)).toThrow(RangeError)
    expect(() => surfaceToVolume(6, -1)).toThrow(RangeError)
  })
  it('computes geometry helpers for a 6 nm × 1.5 nm ribbon', () => {
    expect(crossSectionAreaNm2(6, 1.5)).toBeCloseTo(9, 12)
    expect(crossSectionAreaNm2(5, 1.5)).toBeCloseTo(7.5, 12)
    expect(surfaceToVolume(6, 1.5)).toBeCloseTo(2 * (1 / 6 + 1 / 1.5), 12)
  })
})
