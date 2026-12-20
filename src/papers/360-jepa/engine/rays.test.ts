import { describe, expect, it } from 'vitest'
import { transport, projectCircle, alignmentGain } from './rays'

describe('360°-JEPA · spherical transport', () => {
  it('keeps the center and area under identity, wrapping longitude at the seam', () => {
    const center = transport(0, 0, 0)
    expect(center.u).toBeCloseTo(0.5)
    expect(center.v).toBeCloseTo(0.5)
    expect(center.area).toBeCloseTo(1)
    expect(transport(180, 60, 0).u).toBeCloseTo(0)
    expect(transport(-180, 60, 0).weight).toBeCloseTo(0.5)
  })
  it('maps an equatorial feature to 60 degrees and doubles its raster area', () => {
    const point = transport(0, 0, 60)
    expect(point.lat).toBeCloseTo(60)
    expect(point.area).toBeCloseTo(2)
    expect(point.v).toBeCloseTo(1 / 6)
  })
  it('round-trips an oblique ray and its local area', () => {
    const forward = transport(137, -30, 52)
    const back = transport(forward.lon!, forward.lat, -52)
    expect(back.lon).toBeCloseTo(137)
    expect(back.lat).toBeCloseTo(-30)
    expect(forward.area! * back.area!).toBeCloseTo(1)
  })
  it('breaks the plotted path at a seam and handles undefined polar longitude', () => {
    expect(transport(0, 30, 60).lon).toBeNull()
    expect(transport(0, 30, 60).area).toBeNull()
    expect(projectCircle(40, 70).split('M').length).toBeGreaterThan(2)
    expect(projectCircle(30, 60)).not.toMatch(/NaN|Infinity/)
  })
  it('isolates the two frame contrasts within Table 3', () => {
    expect(alignmentGain('P').rotated).toBeCloseTo(1.21)
    expect(alignmentGain('C').rotated).toBeCloseTo(1.19)
    expect(alignmentGain('C').depth).toBeCloseTo(0.57)
  })
})
