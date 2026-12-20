import { describe, expect, it } from 'vitest'
import { events, pipelines } from '../data/events'
import { classify, tally } from './catalog'

describe('GWTC-6.0 · O4c tables 1–3', () => {
  it('reproduces the high-purity and marginal subsets, excluding the veto', () => {
    expect(new Set(events.map((row) => row[0])).size).toBe(101)
    expect(tally('any', 0.5, 1)).toEqual({ high: 67, other: 33, veto: 1, below: 0 })
    expect(events.slice(68).every((row) => classify(row, 'any', 0.5, 1) === 'other')).toBe(true)
  })
  it('recovers all individual pipeline totals before the veto in Section 2.1.3', () => {
    expect(pipelines.map((p) => events.length - tally(p, 0.5, 1).below)).toEqual([45, 83, 67, 74])
  })
  it('requires the same pipeline to pass both cuts and respects strict FAR', () => {
    const row = events.find((row) => row[0] === 'GW250304_014131')!
    expect(classify(row, 'any', 0.95, 1)).toBe('other')
    expect(classify(row, 'any', 0.94, 0.4)).toBe('other')
    expect(classify(row, 'any', 0.94, 0.41)).toBe('high')
    expect(classify(events[1], 'GstLAL', 0.99, 0.01)).toBe('high')
    expect(() => tally('any', 0.4, 1)).toThrow(RangeError)
  })
})
