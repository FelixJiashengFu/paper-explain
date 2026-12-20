import { describe, it, expect } from 'vitest'
import { devices, peakWatts, equivalentRange } from './solar'

describe('Tandem vehicle photovoltaics', () => {
  it('checks module power within the rounding interval of the reported efficiency', () => {
    expect(peakWatts(devices[2])).toBeCloseTo(133.28054, 5)
    expect((100 * 133.26) / (1000 * devices[2].area)).toBeCloseTo(28.01, 2)
  })
  it('converts the on-vehicle mean to distance per square metre', () => {
    const r = equivalentRange('mean', 'SUV', 19, 0.04)
    expect(r.distance).toBeCloseTo(2.82)
    expect(r.distance / devices[2].area).toBeCloseTo(5.93, 2)
  })
  it('matches the 273-day whole-SUV simulation without double-counting conversion losses', () => {
    expect(equivalentRange('whole', 'SUV', 19, 0).nominal).toBeCloseTo(17.9, 1)
  })
  it('applies the symmetric Note S4 correction and clips the range at zero', () => {
    expect(equivalentRange('peak', 'PC', 9, 0.02).factor).toBeCloseTo(0.8)
    expect(equivalentRange('peak', 'PC', 29, 0.02).factor).toBeCloseTo(0.8)
    expect(equivalentRange('mean', 'HDV', -10, 0.04).distance).toBe(0)
    expect(() => equivalentRange('mean', 'HDV', 20, -0.04)).toThrow(RangeError)
  })
})
