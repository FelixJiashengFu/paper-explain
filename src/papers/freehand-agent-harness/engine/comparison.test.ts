import { describe, expect, it } from 'vitest'
import { compare } from './comparison'

describe('Freehand · Tables 2 and 10', () => {
  it('reconstructs the macro comparison and distinguishes the two cost ratios', () => {
    const r = compare('all', 'macro')
    expect(r.rows).toHaveLength(11)
    expect(r.points).toBeCloseTo(5.1, 1)
    expect(r.reduction).toBeCloseTo(45.4, 1)
    expect(r.perRow).toBeCloseTo(42.9, 1)
    expect(r.minutes).toBeCloseTo(-1.2)
  })
  it('weights task counts once, without counting repeated rounds', () => {
    expect(compare('all', 'micro').points).toBeCloseTo(5.4, 1)
    expect(compare('Science', 'micro').minutes).toBeGreaterThan(0)
  })
  it('keeps Carbon restricted to the single published comparison', () => {
    const r = compare('Carbon', 'macro')
    expect(r.rows).toHaveLength(1)
    expect(r.reduction).toBeCloseTo(r.perRow)
    expect(r.points).toBeCloseTo(7.6)
  })
})
