import { describe, expect, it } from 'vitest'
import { choice, waves, adjusted } from './model'
describe('Rebate experiment', () => {
  it('applies eligibility even for certain payments', () => {
    expect(choice(0, 100)).toEqual({ rebate: 0, offset: 200, net: 0 })
    expect(choice(4, 100)).toEqual({ rebate: 0, offset: 0, net: 5 })
    expect(choice(2, 50).net).toBe(choice(3, 50).net)
  })
  it('covers all decisions and matches source means', () => {
    expect(waves.flatMap((w) => w.arms.flatMap((g) => g.means)).reduce((a, b) => a + b.total, 0)).toBe(8444)
    expect(waves[0].arms[0].means[0].units).toBeCloseTo(1.3944954, 6)
    expect(waves[1].arms[1].units).toBeCloseTo(1.368, 3)
  })
  it('matches SI A and pooled estimate', () => {
    expect(waves[1].saving * 100).toBeCloseTo(53.4, 1)
    expect(waves[1].perTonne).toBeCloseTo(334, 0)
    expect(adjusted).toBeCloseTo(0.244, 3)
  })
})
