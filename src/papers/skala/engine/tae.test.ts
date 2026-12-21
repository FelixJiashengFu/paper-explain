import { describe, expect, it } from 'vitest'
import { fractionInBand, QZ_FITS, reweightW4, W4 } from './tae'

describe('TAE25 · error distributions (Fig. 6)', () => {
  it('integrates the three QZ fits to the independent normal CDF values at ±1 kcal/mol', () => {
    const checks = [0.0389318528, 0.1473426329, 0.2431702750]
    QZ_FITS.forEach((fit, i) => {
      expect(fractionInBand(fit, 1)).toBeCloseTo(checks[i], 9)
    })
  })

  it('gives one standard deviation of coverage after centering each fit', () => {
    for (const fit of QZ_FITS) {
      expect(fractionInBand({ ...fit, mu: 0 }, fit.sigma)).toBeCloseTo(0.68268949, 7)
      expect(fractionInBand(fit, 0)).toBe(0)
      expect(fractionInBand(fit, 10)).toBeLessThan(1)
      expect(fractionInBand(fit, 10)).toBeGreaterThan(fractionInBand(fit, 1))
    }
    expect(() => fractionInBand(QZ_FITS[0], -1)).toThrow(RangeError)
  })
})

describe('Skala · W4-17 (Extended Data Fig. 8a)', () => {
  it('recovers the published 1.23 kcal/mol with 183 single- and 17 multireference cases', () => {
    const mix = reweightW4(W4.multi)
    expect(mix.single).toBe(183)
    expect(mix.mae.toFixed(2)).toBe('1.23')
    expect(mix.multiShare).toBeCloseTo(17 * 4.61 / (17 * 4.61 + 183 * 0.92), 10)
  })

  it('preserves the endpoint MAEs and crosses 1 between four and five multireference cases', () => {
    expect(reweightW4(0).mae).toBeCloseTo(0.92)
    expect(reweightW4(200).mae).toBeCloseTo(4.61)
    expect(reweightW4(4).mae).toBeLessThan(1)
    expect(reweightW4(5).mae).toBeGreaterThan(1)
    for (const n of [201, -1, 2.5, NaN]) expect(() => reweightW4(n)).toThrow(RangeError)
  })
})
