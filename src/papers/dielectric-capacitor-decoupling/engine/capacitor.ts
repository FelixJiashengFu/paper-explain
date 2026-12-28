// Gong et al., Nature Energy (2026). BLAP film dielectric energy-storage relations.
// The field/permittivity inversion assumes an ideal linear dielectric (illustrative model).

/** Vacuum permittivity, F/m. */
export const EPS0 = 8.8541878128e-12
/** 1 MV/cm = 1e8 V/m. */
export const MVCM_TO_VM = 1e8
/**
 * Converts eps_r * E[MV/cm]^2 into J/cm3 for a linear dielectric:
 * 0.5 * EPS0 * MVCM_TO_VM^2 * 1e-6 = 0.044270939064.
 */
export const ENERGY_FACTOR = 0.5 * EPS0 * MVCM_TO_VM ** 2 * 1e-6

function positive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + ' must be a positive finite number')
}

function nonNegative(value: number, name: string) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(name + ' must be a non-negative finite number')
}

/**
 * Linear-dielectric energy density U = 0.5 * eps0 * eps_r * E^2.
 * eps_r is dimensionless and E is in MV/cm; returns J/cm3 (0.0442709 * eps_r * E^2).
 */
export function energyDensity(epsr: number, eMVcm: number) {
  positive(epsr, 'epsr')
  nonNegative(eMVcm, 'eMVcm')
  return ENERGY_FACTOR * epsr * eMVcm ** 2
}

/** Inverse of energyDensity: field in MV/cm needed for uJcm3 at relative permittivity epsr. */
export function fieldForDensity(epsr: number, uJcm3: number) {
  positive(epsr, 'epsr')
  nonNegative(uJcm3, 'uJcm3')
  return Math.sqrt(uJcm3 / (ENERGY_FACTOR * epsr))
}

/** Energy efficiency eta = U_rec / (U_rec + U_loss). */
export function efficiency(uRec: number, uLoss: number) {
  positive(uRec, 'uRec')
  nonNegative(uLoss, 'uLoss')
  return uRec / (uRec + uLoss)
}

/** Figure of merit FOM = U_rec / (1 - eta). (181.3, 0.912) -> 2060.2. */
export function figureOfMerit(uRec: number, eff: number) {
  positive(uRec, 'uRec')
  if (!Number.isFinite(eff) || eff < 0 || eff >= 1) throw new RangeError('eff must lie in [0, 1)')
  return uRec / (1 - eff)
}

/** Hysteresis loss density U_loss = U_rec * (1/eta - 1). (181.3, 0.912) -> 17.5 J/cm3. */
export function lossDensity(uRec: number, eff: number) {
  positive(uRec, 'uRec')
  if (!Number.isFinite(eff) || eff <= 0 || eff > 1) throw new RangeError('eff must lie in (0, 1]')
  return uRec * (1 / eff - 1)
}

/**
 * Fraction of stored energy released by an ideal RC discharge after time t:
 * V(t) = V0 exp(-t/RC) so E(t)/E0 = exp(-2t/RC), released fraction = 1 - exp(-2t/rc).
 * rcUs and tUs must share the same time unit.
 */
export function dischargedFraction(rcUs: number, tUs: number) {
  positive(rcUs, 'rcUs')
  nonNegative(tUs, 'tUs')
  return 1 - Math.exp((-2 * tUs) / rcUs)
}

/** Time (same unit as rcUs) needed to release `fraction` of the stored energy. */
export function timeForFraction(rcUs: number, fraction: number) {
  positive(rcUs, 'rcUs')
  if (!Number.isFinite(fraction) || fraction < 0 || fraction >= 1) {
    throw new RangeError('fraction must lie in [0, 1)')
  }
  if (fraction === 0) return 0
  return (-rcUs / 2) * Math.log(1 - fraction)
}

/** Reported operating-temperature window: 573 K - 173 K = 400 K. */
export function temperatureWindow() {
  return 573 - 173
}
