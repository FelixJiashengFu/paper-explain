// Jost et al., Science 394, 541 (2026). Toy formulas for the altermagnetic spin splitting.
// Any amplitude or error budget typed into the page is an illustrative assumption.

function finite(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v))) throw new RangeError('Expected finite numbers')
}

/** Net magnetization: average of the spin components, in the same units as the input. */
export function netMagnetization(spins: number[]) {
  if (spins.length === 0) throw new RangeError('Expected at least one spin')
  finite(...spins)
  return spins.reduce((sum, s) => sum + s, 0) / spins.length
}

/**
 * Illustrative d_xy-wave altermagnetic splitting:
 * Delta(kx, ky) = delta0 * kx * ky / k0^2.
 * Even under k -> -k, odd under a 90 degree rotation (kx, ky) -> (-ky, kx).
 */
export function dWaveSplitting(kx: number, ky: number, delta0: number, k0: number) {
  finite(kx, ky, delta0, k0)
  if (k0 <= 0) throw new RangeError('k0 must be positive')
  if (delta0 < 0) throw new RangeError('delta0 must be non-negative')
  return (delta0 * kx * ky) / (k0 * k0)
}

/** Chiral asymmetry A = (I_L - I_R) / (I_L + I_R) for left- and right-handed circular light. */
export function chiralAsymmetry(iLeft: number, iRight: number) {
  finite(iLeft, iRight)
  if (iLeft <= 0 || iRight <= 0) throw new RangeError('Intensities must be positive')
  return (iLeft - iRight) / (iLeft + iRight)
}

export interface MagnonParams {
  omega0: number
  D: number
  c: number
}

/**
 * Two magnon branches of a chiral altermagnet:
 * omega_pm(k) = omega0 + D k^2 +- c |k|, so the splitting is 2 c |k|.
 */
export function magnonBranches(k: number, { omega0, D, c }: MagnonParams) {
  finite(k, omega0, D, c)
  if (k < 0) throw new RangeError('k is a magnitude and must be non-negative')
  if (omega0 < 0) throw new RangeError('omega0 must be non-negative')
  if (D < 0) throw new RangeError('D must be non-negative')
  if (c < 0) throw new RangeError('c must be non-negative')
  const base = omega0 + D * k * k
  const split = 2 * c * k
  return { omegaPlus: base + c * k, omegaMinus: base - c * k, split }
}

/** Standard error of a mean asymmetry: sigma_A = sigma / sqrt(N). */
export function asymmetryError(sigma: number, n: number) {
  finite(sigma, n)
  if (sigma < 0) throw new RangeError('sigma must be non-negative')
  if (n < 1) throw new RangeError('Need at least one averaged point')
  return sigma / Math.sqrt(n)
}
