import { groups } from '../data/choices'

export function choice(n: number, prob: number) {
  const rebate = n === 0 ? 0 : (2 * (4 - n) * prob) / 100
  // Marginal values start at $15 and decrease by $0.50. Each unit costs $13.
  return { rebate, offset: 50 * (4 - n), net: 2 * n - 0.25 * n * (n - 1) + rebate }
}
export function summarize(group: (typeof groups)[number]) {
  const means = group.rounds.map((freq) => {
    const total = freq.reduce((s, c) => s + c, 0)
    const avg = (f: (n: number) => number) => freq.reduce((s, c, n) => s + c * f(n), 0) / total
    return { total, units: avg((n) => n), rebate: avg((n) => choice(n, group.prob).rebate) }
  })
  const units = means.reduce((s, x) => s + x.units, 0) / means.length
  return {
    means,
    n: means[0].total,
    units,
    rebate: means.reduce((s, x) => s + x.rebate, 0) / means.length,
    offset: 50 * (4 - units),
  }
}

export const waves = [1, 2].map((w) => {
  const arms = groups.filter((g) => g.wave === w).map((g) => ({ ...summarize(g), prob: g.prob }))
  const half = arms.find((a) => a.prob === 50)!,
    full = arms.find((a) => a.prob === 100)!
  const weight = (half.n * full.n) / (half.n + full.n)
  return {
    arms,
    weight,
    delta: half.units - full.units,
    saving: 1 - half.rebate / full.rebate,
    perTonne: ((full.rebate - half.rebate) * 2204.6) / (full.offset - half.offset),
  }
})
// Balanced four-round panel. Residualizing the treatment by wave yields these OLS weights.
export const adjusted =
  waves.reduce((s, w) => s + w.weight * w.delta, 0) / waves.reduce((s, w) => s + w.weight, 0)
