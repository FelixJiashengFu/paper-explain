// Zhou et al., Nature Chemistry (2026). Energies are in cm^-1.
function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

export const brightness = (epsilon: number, quantumYield: number) => epsilon * quantumYield
export const gapFromWavelength = (nm: number) => 1e7 / nm

/**
 * Natural log of Eq. (2) without the constant C^2 sqrt(2 pi) / hbar.
 * Only differences between two calls have a meaning.
 */
export function logNonRadiative(gap: number, mode: number, huangRhys: number) {
  positive(gap, mode, huangRhys)
  return -0.5 * Math.log(mode * gap) - (gap / mode) * (Math.log((2 * gap) / (huangRhys * mode)) - 1)
}

/** k_nr relative to a reference dye that shares the same coupling term C. */
export function relativeRate(
  dye: { gap: number; mode: number; huangRhys: number },
  reference: { gap: number; mode: number; huangRhys: number },
) {
  return Math.exp(
    logNonRadiative(dye.gap, dye.mode, dye.huangRhys) -
      logNonRadiative(reference.gap, reference.mode, reference.huangRhys),
  )
}

/**
 * Eq. (1) before and after k_r grows a-fold and k_nr shrinks b-fold.
 * Only the product R = a b enters: the gain is R / (1 + (R - 1) phi).
 */
export function yieldGain(phi: number, ratio: number) {
  positive(ratio)
  if (!Number.isFinite(phi) || phi < 0 || phi > 1) throw new RangeError('Expected a yield from 0 to 1')
  const gain = ratio / (1 + (ratio - 1) * phi)
  return { gain, phi: gain * phi }
}

/** The change in k_r / k_nr implied by two measured quantum yields. */
export function impliedRatio(before: number, after: number) {
  positive(before, after, 1 - before, 1 - after)
  return after / (1 - after) / (before / (1 - before))
}
