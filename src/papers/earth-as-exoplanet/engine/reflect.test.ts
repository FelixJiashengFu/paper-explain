import { describe, expect, it } from 'vitest'
import { fresnel, glint, henyeyGreenstein, lambert, rayleighDepth, spot } from './reflect'

describe('Earth as an exoplanet · phase curves', () => {
  it('normalizes both curves at full phase and matches the analytic half-phase values', () => {
    expect(lambert(0)).toBeCloseTo(1)
    expect(lambert(90)).toBeCloseTo(1 / Math.PI)
    expect(lambert(180)).toBeCloseTo(0)
    expect(henyeyGreenstein(0, -0.3)).toBe(1)
    expect(henyeyGreenstein(90, -0.3)).toBeCloseTo((0.49 / 1.09) ** 1.5)
    expect(henyeyGreenstein(70, 0)).toBe(1)
  })
  it('fades more slowly than a Lambertian sphere at the observed high phase angles', () => {
    expect(henyeyGreenstein(115, -0.3)).toBeCloseTo(0.22, 2)
    expect(lambert(115)).toBeCloseTo(0.136, 3)
    const ratio = [95, 106, 115].map((a) => henyeyGreenstein(a, -0.3) / lambert(a))
    expect(ratio[0]).toBeGreaterThan(1)
    expect(ratio[2]).toBeGreaterThan(ratio[1])
    expect(ratio[1]).toBeGreaterThan(ratio[0])
  })
  it('raises the high-phase tail when g changes from -0.33 to -0.30', () => {
    expect(henyeyGreenstein(115, -0.3) / henyeyGreenstein(115, -0.33)).toBeCloseTo(1.2, 1)
  })
})

describe('Earth as an exoplanet · glint and field of view', () => {
  it('uses the textbook Fresnel limits', () => {
    expect(fresnel(0)).toBeCloseTo((0.33 / 2.33) ** 2)
    expect(fresnel(90)).toBeCloseTo(1)
    expect(fresnel(75)).toBeGreaterThan(4 * fresnel(45))
  })
  it('lets infrared glint through air that dims visible glint', () => {
    expect(rayleighDepth(0.55)).toBeCloseTo(0.0973, 3)
    const [blue, infrared] = [glint(115, 0.5), glint(115, 1.6)]
    expect(blue.incidence).toBe(57.5)
    expect(blue.mirror).toBe(infrared.mirror)
    expect(infrared.transmission).toBeGreaterThan(0.99)
    expect(infrared.signal / blue.signal).toBeCloseTo(1.7, 1)
  })
  it('underfills the spot at 17 million km and overfills it near 3 million km', () => {
    expect(spot(17).fill).toBeCloseTo(0.035, 3)
    expect(spot(17).overfilled).toBe(false)
    expect(spot(3).diameter).toBeCloseTo(4.25, 2)
    expect(spot(3).overfilled).toBe(true)
    expect(spot(3).fill).toBe(1)
  })
  it('rejects angles and distances outside the model', () => {
    expect(() => lambert(181)).toThrow(RangeError)
    expect(() => glint(175, 1)).toThrow(RangeError)
    expect(() => spot(0)).toThrow(RangeError)
  })
})
