// Zhu et al., Nature (2026). Synthetic radii of gyration in nm. No protein is modeled here.
const GAS = 0.0019872043 // kcal mol^-1 K^-1

/** Eqs. (5) and (6): softmax over the experts, keep the top k and renormalize. */
export function route(scores: readonly number[], k: number) {
  if (!Number.isInteger(k) || k < 1 || k > scores.length) throw new RangeError('Expected 1 ≤ k ≤ number of experts')
  const top = Math.max(...scores)
  const raw = scores.map((v) => Math.exp(v - top))
  const sum = raw.reduce((a, b) => a + b, 0)
  const softmax = raw.map((v) => v / sum)
  const kept = new Set(softmax.map((p, i) => [p, i]).sort((a, b) => b[0] - a[0]).slice(0, k).map(([, i]) => i))
  const mass = softmax.reduce((a, p, i) => a + (kept.has(i) ? p : 0), 0)
  return { softmax, weights: softmax.map((p, i) => (kept.has(i) ? p / mass : 0)), mass }
}

/** Evenly spaced quantiles of a normal distribution, so the example has no random noise. */
function normalQuantiles(mean: number, sd: number, n: number) {
  const cdf = (x: number) => {
    const t = 1 / (1 + 0.2316419 * Math.abs(x))
    const poly = t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
    const tail = (Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)) * poly
    return x >= 0 ? 1 - tail : tail
  }
  return Array.from({ length: n }, (_, i) => {
    const target = (i + 0.5) / n
    let low = -6
    let high = 6
    for (let k = 0; k < 40; k++) {
      const mid = (low + high) / 2
      if (cdf(mid) < target) low = mid
      else high = mid
    }
    return mean + (sd * (low + high)) / 2
  })
}

/** A compact and an extended population. extended is a percentage. */
export function syntheticEnsemble(extended: number, size = 400) {
  if (!Number.isFinite(extended) || extended < 0 || extended > 100) throw new RangeError('Expected 0–100 percent')
  const n = Math.round((size * extended) / 100)
  return [...normalQuantiles(2.2, 0.18, size - n), ...normalQuantiles(3.6, 0.35, n)]
}

export const mean = (values: number[], weights?: number[]) =>
  weights
    ? values.reduce((s, v, i) => s + v * weights[i], 0)
    : values.reduce((s, v) => s + v, 0) / values.length

/**
 * Smallest change in relative entropy that gives the requested average:
 * w_i is proportional to exp(-lambda x_i). Returns null if no weights can do it.
 */
export function reweight(values: number[], target: number) {
  if (!values.length || !Number.isFinite(target)) throw new RangeError('Expected an ensemble and a finite target')
  if (target <= Math.min(...values) || target >= Math.max(...values)) return null
  const solve = (lambda: number) => {
    const exponents = values.map((v) => -lambda * (v - target))
    const top = Math.max(...exponents)
    const raw = exponents.map((e) => Math.exp(e - top))
    const sum = raw.reduce((s, w) => s + w, 0)
    return raw.map((w) => w / sum)
  }
  let low = -400
  let high = 400
  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2
    if (mean(values, solve(mid)) > target) low = mid
    else high = mid
  }
  const weights = solve((low + high) / 2)
  // Kish effective sample size.
  const effective = 1 / weights.reduce((s, w) => s + w * w, 0)
  return { weights, lambda: (low + high) / 2, effective, fraction: effective / values.length }
}

/** Probability density over fixed bins, for plotting. */
export function density(values: number[], weights: number[] | undefined, min: number, max: number, bins: number) {
  const width = (max - min) / bins
  const counts = Array<number>(bins).fill(0)
  values.forEach((v, i) => {
    const bin = Math.floor((v - min) / width)
    if (bin >= 0 && bin < bins) counts[bin] += (weights?.[i] ?? 1 / values.length) / width
  })
  return counts.map((c, i): [number, number] => [Number((min + (i + 0.5) * width).toFixed(4)), c])
}

/** Eq. (9) turned around: population of a state, and the chance that n independent samples contain it. */
export function rareState(freeEnergy: number, samples: number, temperature = 300) {
  const population = Math.exp(-freeEnergy / (GAS * temperature))
  return { population, expected: population * samples, seen: 1 - (1 - population) ** samples }
}

/** Wilson score interval at 95%. */
export function wilson(successes: number, trials: number) {
  if (!(trials > 0) || successes < 0 || successes > trials) throw new RangeError('Expected 0 ≤ successes ≤ trials')
  const z = 1.959964
  const p = successes / trials
  const scale = 1 + (z * z) / trials
  const center = (p + (z * z) / (2 * trials)) / scale
  const half = (z / scale) * Math.sqrt((p * (1 - p)) / trials + (z * z) / (4 * trials * trials))
  return { rate: p, low: center - half, high: center + half }
}
