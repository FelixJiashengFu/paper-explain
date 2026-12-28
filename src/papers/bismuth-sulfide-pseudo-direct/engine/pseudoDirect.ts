// Two-level "pseudo-direct" model built for the Bi₂S₃ page.
// Energies are in eV and k_B in eV/K, so no SI conversion is needed.
export const K_B_EV = 8.617333262e-5

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

function nonNegative(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v >= 0)) throw new RangeError('Expected non-negative finite values')
}

/**
 * Boltzmann population ratio of the lower-energy reservoir over the bright state:
 * r = g exp(ΔE / k_B T).
 */
export function reservoirRatio(deltaEv: number, temperatureK: number, degeneracy = 1) {
  nonNegative(deltaEv)
  positive(temperatureK, degeneracy)
  return degeneracy * Math.exp(deltaEv / (K_B_EV * temperatureK))
}

/** Fraction of charges sitting in the reservoir state: f = r / (1 + r). */
export function reservoirFraction(deltaEv: number, temperatureK: number, degeneracy = 1) {
  const r = reservoirRatio(deltaEv, temperatureK, degeneracy)
  return Number.isFinite(r) ? r / (1 + r) : 1
}

/** Weighted loss rate k_eff = k_Bright (1 - f) + k_Reservoir f. */
export function effectiveRate(kBright: number, kReservoir: number, fractionReservoir: number) {
  positive(kBright)
  nonNegative(kReservoir)
  if (!Number.isFinite(fractionReservoir) || fractionReservoir < 0 || fractionReservoir > 1) {
    throw new RangeError('Expected a reservoir fraction from 0 to 1')
  }
  return kBright * (1 - fractionReservoir) + kReservoir * fractionReservoir
}

/**
 * Two-level effective loss rate with the Boltzmann ratio built in:
 * k_eff = (k_Bright + k_Reservoir r) / (1 + r).
 */
export function effectiveRateAt(
  deltaEv: number,
  temperatureK: number,
  kBright: number,
  kReservoir: number,
  degeneracy = 1,
) {
  positive(kBright)
  nonNegative(kReservoir)
  const r = reservoirRatio(deltaEv, temperatureK, degeneracy)
  if (!Number.isFinite(r)) return kReservoir
  return (kBright + kReservoir * r) / (1 + r)
}

/** Effective carrier lifetime τ = 1 / k, in seconds when k is in s⁻¹. */
export function lifetimeFromRate(k: number) {
  positive(k)
  return 1 / k
}

/** Lifetime gain when the loss rate is cut by a fraction x: 1 / (1 - x). */
export function lifetimeGain(lossReductionFraction: number) {
  if (!Number.isFinite(lossReductionFraction) || lossReductionFraction < 0 || lossReductionFraction >= 1) {
    throw new RangeError('Expected a reduction fraction in [0, 1)')
  }
  return 1 / (1 - lossReductionFraction)
}

/** Remaining loss-rate ratio after a cut x: 1 - x. */
export function lossRateFromReduction(lossReductionFraction: number) {
  if (!Number.isFinite(lossReductionFraction) || lossReductionFraction < 0 || lossReductionFraction > 1) {
    throw new RangeError('Expected a reduction fraction from 0 to 1')
  }
  return 1 - lossReductionFraction
}
