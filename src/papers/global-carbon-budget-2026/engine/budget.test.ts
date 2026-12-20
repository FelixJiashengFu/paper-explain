import { expect, it } from 'vitest'
import { balance, baseline } from './budget'

it('recovers the independent estimates of Table 7 for 2025', () => {
  const data = balance(baseline['2025'])
  expect(data.emissions).toBeCloseTo(11.7)
  expect(data.allocated).toBeCloseTo(11.2)
  expect(data.imbalance).toBeCloseTo(0.5)
  expect(data.co2Mass).toBeCloseTo(42.8688)
  expect(data.growthPpm).toBeCloseTo(2.07)
})
it('reproduces the residual 2026 land sink and the rounded atmospheric growth projection', () => {
  const data = balance(baseline['2026'])
  expect(data.emissions).toBeCloseTo(11.8)
  expect(data.uptake).toBeCloseTo(4.1)
  expect(data.imbalance).toBe(0)
  expect(data.growthPpm.toFixed(1)).toBe('2.2')
})
it('shows a smaller residual land sink for faster atmospheric accumulation in 2026', () => {
  const changed = balance({ ...baseline['2026'], atmosphere: 5.6 })
  expect(changed.uptake).toBeCloseTo(3.1)
  expect(changed.imbalance).toBe(0)
})
it('retains signed mismatches and respects an explicit zero land sink', () => {
  expect(balance({ ...baseline['2025'], atmosphere: 5.4 }).imbalance).toBeCloseTo(-0.5)
  expect(balance({ ...baseline['2025'], land: 0 }).uptake).toBe(0)
})
