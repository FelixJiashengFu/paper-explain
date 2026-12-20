import { describe, expect, it } from 'vitest'
import { band, center, events, shelves, zone } from './model'
describe('Antarctic ocean cavities', () => {
  it('reconstructs thresholds and spreads with the reported rounding', () => {
    expect(center).toBe(1.55)
    expect(shelves.map((s) => [band(s).mid.toFixed(1), band(s).half.toFixed(1)])).toEqual([
      ['4.1', '1.3'],
      ['5.5', '1.3'],
    ])
  })
  it('preserves mixed boundaries', () => {
    expect([3.7, 3.8, 4.6, 4.7].map((x) => zone(shelves[0], x))).toEqual(['below', 'mixed', 'mixed', 'above'])
  })
  it('requires sustained cooling rather than the first dip', () => {
    expect(events([-2, -1.9])).toEqual({ start: null, recovery: null })
    expect(events([-2, -1.8, -2, -1.9, -2])).toEqual({ start: 1, recovery: 4 })
    expect(events([-1.8, -2, -1.7]).recovery).toBeNull()
  })
})
