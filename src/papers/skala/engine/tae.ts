// Ehlert et al., Fig. 6 (p. 9). Signed TAE errors relative to W1-F12,
// in kcal/mol. These are the fitted QZ parameters, not individual records.
export const QZ_FITS = [
  { method: 'B97M-V', mu: -9.7, sigma: 6.3 },
  { method: 'ωB97M-V', mu: -2.8, sigma: 4.4 },
  { method: 'ωB97X(2)', mu: 1.5, sigma: 2.8 },
] as const

type ErrorFit = { mu: number; sigma: number }

export function density(error: number, { mu, sigma }: ErrorFit): number {
  const z = (error - mu) / sigma
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI))
}

/** Composite Simpson integration on the selected symmetric error interval. */
export function fractionInBand(fit: ErrorFit, tolerance: number): number {
  if (!Number.isFinite(tolerance) || tolerance < 0 || tolerance > 10) {
    throw new RangeError('Expected a tolerance between 0 and 10 kcal/mol')
  }
  const intervals = 128
  const h = 2 * tolerance / intervals
  let sum = density(-tolerance, fit) + density(tolerance, fit)
  for (let i = 1; i < intervals; i++) {
    sum += (i % 2 === 0 ? 2 : 4) * density(-tolerance + i * h, fit)
  }
  return sum * h / 3
}

// Luise et al., Extended Data Fig. 8a (p. 25), Skala-1.1 row.
export const W4 = { count: 200, multi: 17, singleMAE: 0.92, multiMAE: 4.61 } as const

/** Change the mixture, holding the two published subgroup means fixed. */
export function reweightW4(multi: number) {
  if (!Number.isInteger(multi) || multi < 0 || multi > W4.count) {
    throw new RangeError('Expected a whole count between 0 and 200')
  }
  const single = W4.count - multi
  const multiError = multi * W4.multiMAE
  const totalError = single * W4.singleMAE + multiError
  return { single, mae: totalError / W4.count, multiShare: multiError / totalError }
}
