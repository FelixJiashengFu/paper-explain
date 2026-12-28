// Cheng et al., Nature 659, 947 (2026). Toy models for p-wave magnetism in EuSi.
// All model amplitudes used on the page are illustrative assumptions.

function finite(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v))) throw new RangeError('Expected finite numbers')
}

export interface HelixResult {
  moments: [number, number][]
  netMagnetization: number
}

/**
 * Uniform spin helix of `count` moments:
 * S_i = [cos(2 pi turns i / count + phi0), sin(2 pi turns i / count + phi0)].
 * The vector sum vanishes whenever `turns` closes the chain (any integer winding
 * that is not a multiple of `count`); a half-integer winding does not close and
 * leaves a residual set by the geometric series.
 */
export function helixMoments(count: number, turns: number, phi0: number): HelixResult {
  if (!Number.isInteger(count) || count < 1) throw new RangeError('count must be a positive integer')
  finite(turns, phi0)
  const moments: [number, number][] = Array.from({ length: count }, (_, i) => {
    const angle = (2 * Math.PI * turns * i) / count + phi0
    return [Math.cos(angle), Math.sin(angle)]
  })
  const sx = moments.reduce((sum, [x]) => sum + x, 0) / count
  const sy = moments.reduce((sum, [, y]) => sum + y, 0) / count
  return { moments, netMagnetization: Math.hypot(sx, sy) }
}

/** T[°F] = T[K] * 9/5 - 459.67. */
export function kelvinToFahrenheit(k: number) {
  finite(k)
  if (k < 0) throw new RangeError('Temperature must be non-negative')
  return (k * 9) / 5 - 459.67
}

/**
 * Odd-parity (p-wave) polarization: P(k) = p0 * sign(k) inside the Fermi sea
 * |k| <= kF, P(0) = 0, and zero outside.
 */
export function oddParityPolarization(k: number, p0: number, kF: number) {
  finite(k, p0, kF)
  if (kF <= 0) throw new RangeError('kF must be positive')
  if (p0 < 0 || p0 > 1) throw new RangeError('p0 must lie in [0, 1]')
  if (k === 0 || Math.abs(k) > kF) return 0
  return p0 * Math.sign(k)
}

/** Even-parity (d-wave) polarization: P(k) = p0 * cos(pi k / k0). */
export function evenParityPolarization(k: number, p0: number, k0: number) {
  finite(k, p0, k0)
  if (k0 <= 0) throw new RangeError('k0 must be positive')
  if (p0 < 0 || p0 > 1) throw new RangeError('p0 must lie in [0, 1]')
  return p0 * Math.cos((Math.PI * k) / k0)
}

/** 1 meV = 11.6045 K (e / k_B). */
export function meVToKelvin(meV: number) {
  finite(meV)
  if (meV < 0) throw new RangeError('Energy must be non-negative')
  return meV * 11.6045
}

/** Chiral domain size relative to a human hair. */
export function domainRatio(domainUm = 10, hairUm = 80) {
  finite(domainUm, hairUm)
  if (domainUm <= 0 || hairUm <= 0) throw new RangeError('Lengths must be positive')
  return domainUm / hairUm
}
