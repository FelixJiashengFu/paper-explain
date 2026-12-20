import { describe, expect, it } from 'vitest'
import { estimate } from './model'
describe('Supplementary Table 9', () => {
  it('matches dates to the precision of printed inputs', () => {
    for (const r of [...estimate(3).rows, ...estimate(4).rows])
      expect(Number(r.age.toFixed(r.pulse === 3 ? 2 : 1))).toBe(r.published)
  })
  it('recovers both four-site means and sample standard deviations', () => {
    expect([estimate(3), estimate(4)].map((x) => [Math.round(x.mean), Math.round(x.spread)])).toEqual([
      [19175, 214],
      [14207, 203],
    ])
  })
  it('keeps the specimen fixed as generation time changes', () => {
    const a = estimate(4, 30).rows[0],
      b = estimate(4, 29).rows[0]
    expect(a.age - b.age).toBeCloseTo(b.g)
    expect(a.bp).toBe(b.bp)
  })
})
