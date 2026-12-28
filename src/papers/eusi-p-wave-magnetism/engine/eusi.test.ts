import { describe, expect, it } from 'vitest'
import {
  domainRatio,
  evenParityPolarization,
  helixMoments,
  kelvinToFahrenheit,
  meVToKelvin,
  oddParityPolarization,
} from './eusi'

describe('EuSi · helical Eu moments', () => {
  it('closes the chain with zero net magnetization for integer windings', () => {
    for (const count of [6, 12, 24]) {
      for (const turns of [1, 2, 3]) {
        for (const phi0 of [0, 0.7, 2.1]) {
          const { moments, netMagnetization } = helixMoments(count, turns, phi0)
          expect(moments).toHaveLength(count)
          expect(netMagnetization).toBeLessThan(1e-9)
        }
      }
    }
  })

  it('leaves only the geometric-series residual for half-integer windings', () => {
    // A half-integer winding does not close the chain. The exact magnitude is
    // |sin(pi T)| / (N |sin(pi T / N)|), which falls as N grows but is not zero.
    const count = 12
    for (const turns of [0.5, 1.5, 2.5]) {
      const expected = Math.abs(Math.sin(Math.PI * turns)) / (count * Math.abs(Math.sin((Math.PI * turns) / count)))
      expect(helixMoments(count, turns, 0).netMagnetization).toBeCloseTo(expected, 12)
      expect(helixMoments(count, turns, 0).netMagnetization).toBeGreaterThan(0.1)
    }
    // At the same twist per site (0.5 turns per 12 sites) a longer chain winds
    // many more turns and the residual per site falls: 20.5 turns over 480
    // sites leaves about 0.016.
    expect(helixMoments(480, 20.5, 0).netMagnetization).toBeLessThan(0.02)
    expect(helixMoments(48000, 0.5, 0).netMagnetization).toBeCloseTo(2 / Math.PI, 2)
  })

  it('keeps every moment on the unit circle and rejects bad inputs', () => {
    const { moments } = helixMoments(8, 1.5, 0.2)
    for (const [x, y] of moments) expect(Math.hypot(x, y)).toBeCloseTo(1, 12)
    expect(helixMoments(8, 1, 0.9).moments[0][0]).toBeCloseTo(Math.cos(0.9), 12)
    expect(() => helixMoments(0, 1, 0)).toThrow(RangeError)
    expect(() => helixMoments(4.5, 1, 0)).toThrow(RangeError)
  })
})

describe('EuSi · temperature window', () => {
  it('reproduces the release values near -400 and -348 °F', () => {
    expect(kelvinToFahrenheit(33)).toBeCloseTo(-400.27, 2)
    expect(kelvinToFahrenheit(62)).toBeCloseTo(-348.07, 2)
    expect(kelvinToFahrenheit(273.15)).toBeCloseTo(32, 2)
    expect(() => kelvinToFahrenheit(-1)).toThrow(RangeError)
  })
  it('converts the band splitting above 100 meV to a temperature scale', () => {
    expect(meVToKelvin(100)).toBeCloseTo(1160.45, 2)
    expect(meVToKelvin(0)).toBe(0)
    expect(meVToKelvin(10)).toBeLessThan(meVToKelvin(100))
    expect(() => meVToKelvin(-1)).toThrow(RangeError)
  })
  it('compares the 10 µm chiral domain with an 80 µm hair', () => {
    expect(domainRatio()).toBeCloseTo(0.125, 12)
    expect(domainRatio(10, 100)).toBe(0.1)
    expect(() => domainRatio(0, 80)).toThrow(RangeError)
  })
})

describe('EuSi · odd versus even parity', () => {
  it('makes the p-wave polarization odd: P(k) = -P(-k) and P(0) = 0', () => {
    const p0 = 0.6
    const kF = 1.6
    expect(oddParityPolarization(0, p0, kF)).toBe(0)
    for (const k of [0.2, 0.8, 1.6]) {
      expect(oddParityPolarization(k, p0, kF)).toBeCloseTo(-oddParityPolarization(-k, p0, kF), 12)
      expect(oddParityPolarization(k, p0, kF)).toBeCloseTo(p0, 12)
    }
    // Outside the Fermi sea the polarization is zero.
    expect(oddParityPolarization(2, p0, kF)).toBe(0)
    expect(oddParityPolarization(-2, p0, kF)).toBe(0)
    expect(() => oddParityPolarization(0.5, 0.5, 0)).toThrow(RangeError)
    expect(() => oddParityPolarization(0.5, 1.5, kF)).toThrow(RangeError)
  })

  it('makes the d-wave polarization even: P(k) = P(-k)', () => {
    const p0 = 0.6
    const k0 = 2
    for (const k of [0.2, 0.8, 1.3, 2]) {
      expect(evenParityPolarization(k, p0, k0)).toBeCloseTo(evenParityPolarization(-k, p0, k0), 12)
    }
    expect(evenParityPolarization(0, p0, k0)).toBeCloseTo(p0, 12)
    expect(evenParityPolarization(1, p0, k0)).toBeCloseTo(0, 12)
    expect(evenParityPolarization(2, p0, k0)).toBeCloseTo(-p0, 12)
    expect(evenParityPolarization(0.8, p0, k0)).toBeGreaterThan(0)
    expect(evenParityPolarization(1.2, p0, k0)).toBeLessThan(0)
    expect(() => evenParityPolarization(0.5, 0.5, 0)).toThrow(RangeError)
    expect(() => evenParityPolarization(0.5, -0.1, k0)).toThrow(RangeError)
  })
})
