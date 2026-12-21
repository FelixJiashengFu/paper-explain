import { methods, subsets, wtmad } from '../data/benchmarks'

// Eq. 18, evaluated relative to the maximum of the SAME radial function.
// The normalization removes the 1/s³ prefactor. This is a shape, not a density.
export function radialShape(r: number, scale: number) {
  if (!Number.isFinite(r) || r < 0 || !Number.isFinite(scale) || scale <= 0) throw new RangeError('Invalid radius or scale')
  const u = 0.5 * (r / scale) ** 2
  return u > 750 ? 0 : u * Math.exp(1 - u)
}

export function channelScale(channel: number) {
  if (!Number.isInteger(channel) || channel < 1 || channel > 16) throw new RangeError('Expected channel 1–16')
  return 0.3023 + (channel - 1) * (2.192 - 0.3023) / 15
}

// A unit perturbation at k passes through one scalar channel to i.
// Eqs. 13, 15 and 17 with angular and learned factors suppressed for teaching.
export const probeRadius = 1.4
export function probe(channel: number, source: number, density: number) {
  if (density < 0 || !Number.isFinite(density)) throw new RangeError('Invalid density')
  const scale = channelScale(channel)
  const down = radialShape(source, scale)
  const up = radialShape(probeRadius, scale)
  const gate = Math.exp(-density)
  return { scale, down, up, gate, response: down * up * gate, peak: Math.SQRT2 * scale }
}

export function benchmark(id: string) {
  const subset = subsets.find(row => row.id === id)
  if (!subset && id !== 'all') throw new RangeError('Unknown GMTKN55 subset')
  const values = subset?.errors ?? wtmad
  const ranking = methods.map((name, i) => ({ name, error: values[i] })).sort((a, b) => a.error - b.error)
  return {
    ranking,
    // Competition ranking. The table presents errors rounded to two decimals.
    rank: 1 + values.filter(value => value < values[3]).length,
    difference: values[7] - values[3],
    worst: ranking[ranking.length - 1].error,
  }
}
