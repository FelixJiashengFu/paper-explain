import { describe, expect, it } from 'vitest'
import { compareRoutes } from './polarity'
import { couplings } from '../data/study'

describe('Xie et al. Fig. 2c', () => {
  it('reproduces all measured pairs in order of electrophilicity', () => {
    const { rows, correct, lower, upper } = compareRoutes()
    expect(rows.map(({ radical: r }) => [r.omega, r.pida, r.barton])).toEqual([
      [0.93, 11, 80], [1.09, 15, 75], [1.2, 97, '<5'],
      [1.54, 93, '<5'], [1.64, 54, '<5'], [1.74, 65, '<5'],
    ])
    expect([correct, lower, upper]).toEqual([6, 1.09, 1.2])
    expect(rows.map(({ gap }) => gap)).toEqual(['69', '60', '>92', '>88', '>49', '>60'])
  })

  it('handles both sides of the interval and keeps the observations fixed', () => {
    expect([0.9, 1.09, 1.10, 1.2, 1.21, 1.8].map((t) => compareRoutes(t).correct)).toEqual([4, 5, 6, 6, 5, 2])
    expect(compareRoutes(1.8).rows.map((r) => r.winner)).toEqual(['Barton', 'Barton', 'PIDA', 'PIDA', 'PIDA', 'PIDA'])
    for (const t of [NaN, Infinity, -1]) expect(() => compareRoutes(t)).toThrow(RangeError)
  })

  it('keeps downstream yields separate from salt formation in Fig. 3a–c', () => {
    expect(couplings.map((r) => r.yield)).toEqual([41, 33, 62, 55, 69, 70, 42, 54, 90, 56, 41, 32, 62])
  })
})
