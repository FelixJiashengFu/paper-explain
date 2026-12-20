import { sites } from '../data/sites'
export function estimate(pulse: 3 | 4, years = 29) {
  const rows = sites
    .filter((s) => s.pulse === pulse)
    .map((s) => ({ ...s, age: s.bp + s.g * years, error: s.sd * years }))
  const mean = rows.reduce((sum, s) => sum + s.age, 0) / rows.length
  const spread = Math.sqrt(rows.reduce((sum, s) => sum + (s.age - mean) ** 2, 0) / (rows.length - 1))
  return { mean, spread, rows }
}
