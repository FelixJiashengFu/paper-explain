// Li et al., PNAS 123, e2612140123 (2026).
// The elastic constants (diamond tip E = 1140 GPa, nu = 0.07; Mo E = 329 GPa, nu = 0.31),
// the activation energies and the Hall–Petch constants below are illustrative or
// literature-typical values used on the page, not measurements reported in the news facts.

const K_B_EV_PER_K = 8.617333262e-5

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

/** T(°F) = T(°C) * 9/5 + 32. */
export function celsiusToFahrenheit(celsius: number) {
  if (!Number.isFinite(celsius) || celsius < -273.15) {
    throw new RangeError('Expected a finite temperature in Celsius at or above absolute zero')
  }
  return (celsius * 9) / 5 + 32
}

/** Reduced elastic modulus E* = 1 / [(1 - nu_t^2)/E_t + (1 - nu_s^2)/E_s], in GPa. */
export function reducedModulusGPa(eTipGPa = 1140, nuTip = 0.07, eSampleGPa = 329, nuSample = 0.31) {
  positive(eTipGPa, eSampleGPa)
  if (
    !Number.isFinite(nuTip) ||
    !Number.isFinite(nuSample) ||
    Math.abs(nuTip) >= 0.5 ||
    Math.abs(nuSample) >= 0.5
  ) {
    throw new RangeError('Expected Poisson ratios strictly between -0.5 and 0.5')
  }
  return 1 / ((1 - nuTip ** 2) / eTipGPa + (1 - nuSample ** 2) / eSampleGPa)
}

/**
 * Elastic Hertz contact of a sphere on a flat half-space:
 * a = (3 F R / (4 E*))^(1/3), p_mean = F / (pi a^2), p_max = 1.5 p_mean.
 * Load in µN, tip radius in nm; radius in nm and pressures in GPa.
 */
export function hertzContact(
  loadMicroN: number,
  radiusNm: number,
  eTipGPa = 1140,
  nuTip = 0.07,
  eSampleGPa = 329,
  nuSample = 0.31,
) {
  positive(loadMicroN, radiusNm)
  const eStar = reducedModulusGPa(eTipGPa, nuTip, eSampleGPa, nuSample)
  const loadN = loadMicroN * 1e-6
  const radiusM = radiusNm * 1e-9
  const eStarPa = eStar * 1e9
  const a = Math.cbrt((3 * loadN * radiusM) / (4 * eStarPa))
  const meanPressureGPa = loadN / (Math.PI * a ** 2) / 1e9
  return {
    contactRadiusNm: a * 1e9,
    meanPressureGPa,
    maxPressureGPa: 1.5 * meanPressureGPa,
  }
}

/**
 * Ratio of a thermally activated rate at highK to its value at lowK:
 * exp[(Q / k_B) * (1/lowK - 1/highK)]. Energies in eV, temperatures in K.
 */
export function arrheniusAcceleration(lowK = 300, highK = 1273, qEv = 2.0) {
  positive(lowK, highK, qEv)
  if (highK <= lowK) throw new RangeError('Expected highK to exceed lowK')
  return Math.exp((qEv / K_B_EV_PER_K) * (1 / lowK - 1 / highK))
}

/** Hall–Petch strength sigma_y = sigma0 + k / sqrt(d), with grainNm converted to metres. */
export function hallPetch(grainNm: number, sigma0MPa = 100, kMPaSqrtM = 0.35) {
  positive(grainNm)
  if (
    !Number.isFinite(sigma0MPa) ||
    sigma0MPa < 0 ||
    !Number.isFinite(kMPaSqrtM) ||
    kMPaSqrtM < 0
  ) {
    throw new RangeError('Expected non-negative finite Hall–Petch constants')
  }
  return sigma0MPa + kMPaSqrtM / Math.sqrt(grainNm * 1e-9)
}
