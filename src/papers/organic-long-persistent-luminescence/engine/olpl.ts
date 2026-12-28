// Orders-of-magnitude models used on the organic long-persistent luminescence (OLPL) page.
// Trap depths in eV, k_B in eV/K, rates in s⁻¹.
export const K_B_EV = 8.617333262e-5
export const DEFAULT_ATTEMPT_HZ = 1e12
export const DARK_THRESHOLD_MCD = 0.32

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

/** First-order detrapping rate k_t = ν exp(-E_t / k_B T), in s⁻¹. */
export function detrappingRate(trapDepthEv: number, temperatureK = 300, attemptHz = 1e12) {
  if (!Number.isFinite(trapDepthEv) || trapDepthEv < 0) throw new RangeError('Expected a non-negative trap depth')
  positive(temperatureK, attemptHz)
  return attemptHz * Math.exp(-trapDepthEv / (K_B_EV * temperatureK))
}

/** Mean time a charge spends in a trap, τ = 1 / k_t, in seconds. */
export function trapLifetimeSeconds(trapDepthEv: number, temperatureK = 300, attemptHz = 1e12) {
  return 1 / detrappingRate(trapDepthEv, temperatureK, attemptHz)
}

/** First-order afterglow brightness I(t) = I0 exp(-t / τ), in mcd/m². */
export function afterglowBrightness(tSeconds: number, tauSeconds: number, initialMcd: number) {
  if (!Number.isFinite(tSeconds) || tSeconds < 0) throw new RangeError('Expected a non-negative time')
  positive(tauSeconds, initialMcd)
  return initialMcd * Math.exp(-tSeconds / tauSeconds)
}

/**
 * Time for the afterglow to fall from I0 to a detection threshold:
 * t = τ ln(I0 / threshold), returned in hours.
 */
export function persistenceHours(tauSeconds: number, initialMcd: number, thresholdMcd = 0.32) {
  positive(tauSeconds, initialMcd, thresholdMcd)
  if (initialMcd <= thresholdMcd) throw new RangeError('Expected an initial brightness above the threshold')
  return (tauSeconds * Math.log(initialMcd / thresholdMcd)) / 3600
}

/**
 * Reverse intersystem crossing rate k_RISC = A exp(-ΔE_ST / k_B T), in s⁻¹.
 * Used here as the thermal-activation step behind TADF-assisted emission.
 */
export function riscRate(deltaESTEv: number, temperatureK = 300, preFactorHz = 1e8) {
  if (!Number.isFinite(deltaESTEv) || deltaESTEv < 0) throw new RangeError('Expected a non-negative ΔE_ST')
  positive(temperatureK, preFactorHz)
  return preFactorHz * Math.exp(-deltaESTEv / (K_B_EV * temperatureK))
}

/** Overall quantum yield Φ = Φ_gen × Φ_storage × Φ_emit. */
export function quantumYield(gen: number, storage: number, emit: number) {
  for (const value of [gen, storage, emit]) {
    if (!Number.isFinite(value) || value < 0 || value > 1) throw new RangeError('Expected yields from 0 to 1')
  }
  return gen * storage * emit
}
