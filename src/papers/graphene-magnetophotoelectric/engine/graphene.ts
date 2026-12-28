// Josiek et al., Phys. Rev. Applied 26, 024061 (2026). Theory proposal.
// v_F = 1e6 m/s is an illustrative graphene Fermi velocity used on the page.
const K_B_EV_PER_K = 8.617333262e-5
export const HC_EV_NM = 1239.84

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

/**
 * Semiclassical cyclotron radius of a massless Dirac fermion:
 * r_c = E / (e v_F B), returned in µm with E in eV, B in T and v_F in m/s.
 * Numerically r_c[µm] = E[eV] / ((v_F / 1e6) * B[T]).
 */
export function cyclotronRadiusUm(energyEv: number, bTesla: number, vF = 1e6) {
  positive(energyEv, bTesla, vF)
  return energyEv / ((vF / 1e6) * bTesla)
}

/** Orbit diameter 2 r_c, in µm. */
export function orbitDiameterUm(energyEv: number, bTesla: number, vF = 1e6) {
  positive(energyEv, bTesla, vF)
  return 2 * cyclotronRadiusUm(energyEv, bTesla, vF)
}

/** Orbit period T = 2 pi r_c / v_F, in ps. */
export function orbitPeriodPs(energyEv: number, bTesla: number, vF = 1e6) {
  positive(energyEv, bTesla, vF)
  const radiusM = cyclotronRadiusUm(energyEv, bTesla, vF) * 1e-6
  return ((2 * Math.PI * radiusM) / vF) * 1e12
}

/** Cyclotron frequency 1 / T, in GHz. */
export function orbitFrequencyGHz(energyEv: number, bTesla: number, vF = 1e6) {
  positive(energyEv, bTesla, vF)
  return 1000 / orbitPeriodPs(energyEv, bTesla, vF)
}

/** Photon wavelength lambda = hc / E, in nm. */
export function photonWavelengthNm(energyEv: number) {
  positive(energyEv)
  return HC_EV_NM / energyEv
}

/** Bandgap cutoff wavelength of silicon, lambda_g = 1239.84 / E_g, in nm. */
export function siliconCutoffWavelengthNm(egEv = 1.12) {
  positive(egEv)
  return HC_EV_NM / egEv
}

function planckEnergy(x: number) {
  return x <= 0 ? 0 : x ** 3 / Math.expm1(x)
}

/**
 * Fraction of blackbody power below the bandgap:
 * int_0^{x_g} x^3 / (e^x - 1) dx / (pi^4 / 15), with x_g = E_g / (k_B T).
 * Composite Simpson rule with 4000 panels.
 */
export function blackbodyBelowGapFraction(egEv: number, temperatureK = 5778) {
  positive(egEv, temperatureK)
  const xg = egEv / (K_B_EV_PER_K * temperatureK)
  const n = 4000
  const h = xg / n
  let sum = planckEnergy(0) + planckEnergy(xg)
  for (let i = 1; i < n; i += 1) {
    sum += (i % 2 === 0 ? 2 : 4) * planckEnergy(i * h)
  }
  const integral = (sum * h) / 3
  return integral / (Math.PI ** 4 / 15)
}
