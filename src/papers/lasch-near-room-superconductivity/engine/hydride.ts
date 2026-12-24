// Du et al., Nature 660, 1031 (2026). SI units unless a name says otherwise.
export const FLUX_QUANTUM = 2.067833848e-15 // Wb, h / 2e
const HBAR = 1.054571817e-34
const K_B = 1.380649e-23

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

/** xi(0) = sqrt(Phi0 / (2 pi mu0 Hc2)), returned in nm. */
export function coherenceLength(field: number) {
  positive(field)
  return Math.sqrt(FLUX_QUANTUM / (2 * Math.PI * field)) * 1e9
}

/** Quadratic Ginzburg–Landau extrapolation. */
export function glField(temperature: number, tc: number, zeroField: number) {
  positive(tc, zeroField)
  return temperature >= tc ? 0 : zeroField * (1 - (temperature / tc) ** 2)
}

function digamma(x: number) {
  let shift = 0
  while (x < 8) {
    shift -= 1 / x
    x += 1
  }
  const y = 1 / (x * x)
  return shift + Math.log(x) - 1 / (2 * x) - y * (1 / 12 - y * (1 / 120 - y * (1 / 252 - y / 240)))
}

/**
 * Dirty-limit WHH without spin paramagnetism or spin–orbit scattering:
 * ln(1/t) = psi(1/2 + h/2t) - psi(1/2). Returns Hc2(T)/Hc2(0).
 */
export function whhReduced(t: number) {
  if (!Number.isFinite(t) || t < 0) throw new RangeError('Expected a reduced temperature of at least 0')
  if (t >= 1) return 0
  const zero = 2 * Math.exp(digamma(0.5))
  if (t < 0.002) return 1
  let low = 0
  let high = 1
  for (let i = 0; i < 60; i++) {
    const h = (low + high) / 2
    if (digamma(0.5 + h / (2 * t)) - digamma(0.5) < Math.log(1 / t)) low = h
    else high = h
  }
  return (low + high) / 2 / zero
}

/** Hc2(0) = coefficient * Tc * |dHc2/dT| at Tc. The coefficient is close to 0.693. */
export const WHH_COEFFICIENT = (Math.PI ** 2 / 4) * 2 * Math.exp(digamma(0.5))

export const whhSlope = (tc: number, zeroField: number) => zeroField / (WHH_COEFFICIENT * tc)
export const glSlope = (tc: number, zeroField: number) => (2 * zeroField) / tc

/** One flux quantum per period. The diameter describes a circle of equal area. */
export function loopFromPeriod(period: number) {
  positive(period)
  const area = FLUX_QUANTUM / period
  return { area, diameterNm: 2 * Math.sqrt(area / Math.PI) * 1e9 }
}

export function periodFromDiameter(diameter: number) {
  positive(diameter)
  return FLUX_QUANTUM / (Math.PI * (diameter / 2) ** 2)
}

/** Resistance statistics for independent samples, in the same unit as mean and rms. */
export function zeroResistance(mean: number, rms: number, n: number) {
  positive(rms, n)
  const standardError = rms / Math.sqrt(n)
  return { standardError, z: mean / standardError, bound95: Math.abs(mean) + 1.96 * standardError }
}

/** Methods Eq. (1) with D = v_F l / 3, solved for the elastic mean free path in m. */
export function ucfMeanFreePath(temperature: number, device: number, fermiVelocity: number) {
  positive(temperature, device, fermiVelocity)
  return (3 * K_B * temperature * device ** 2) / (HBAR * fermiVelocity)
}
