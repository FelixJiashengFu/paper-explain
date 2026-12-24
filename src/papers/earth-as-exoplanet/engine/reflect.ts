// Simon et al., Nature 660, 1007 (2026). Phase angle is Sun–Earth–observer, in degrees.
const rad = (deg: number) => (deg * Math.PI) / 180
const EARTH_RADIUS_KM = 6371

function inRange(value: number, min: number, max: number) {
  if (!Number.isFinite(value) || value < min || value > max)
    throw new RangeError('Expected a value from ' + min + ' to ' + max)
}

/** Phase curve of an ideal diffuse sphere, equal to 1 at full phase. */
export function lambert(phase: number) {
  inRange(phase, 0, 180)
  const a = rad(phase)
  return (Math.sin(a) + (Math.PI - a) * Math.cos(a)) / Math.PI
}

/**
 * Henyey–Greenstein function of phase angle, scaled to 1 at full phase.
 * With this sign choice a negative g makes the disk fade as phase increases,
 * as the paper's reflectance does. The paper does not print its formula.
 */
export function henyeyGreenstein(phase: number, g: number) {
  inRange(phase, 0, 180)
  inRange(g, -0.95, 0.95)
  const denominator = (p: number) => 1 + g * g + 2 * g * Math.cos(rad(p))
  return (denominator(0) / denominator(phase)) ** 1.5
}

/** Unpolarized reflection from a flat dielectric surface. */
export function fresnel(incidence: number, index = 1.33) {
  inRange(incidence, 0, 90)
  const c = Math.cos(rad(incidence))
  const t = Math.sqrt(1 - (Math.sin(rad(incidence)) / index) ** 2)
  const s = ((c - index * t) / (c + index * t)) ** 2
  const p = ((index * c - t) / (index * c + t)) ** 2
  return (s + p) / 2
}

/** Vertical Rayleigh optical depth of Earth's atmosphere (Hansen & Travis 1974), wavelength in µm. */
export function rayleighDepth(um: number) {
  inRange(um, 0.2, 20)
  return 0.008569 * um ** -4 * (1 + 0.0113 * um ** -2 + 0.00013 * um ** -4)
}

/** Mirror-like ocean reflection seen through clear, plane-parallel air. */
export function glint(phase: number, um: number) {
  inRange(phase, 0, 170)
  const incidence = phase / 2
  const transmission = Math.exp((-2 * rayleighDepth(um)) / Math.cos(rad(incidence)))
  const mirror = fresnel(incidence)
  return { incidence, mirror, transmission, signal: mirror * transmission }
}

/** Earth inside the 4-mrad spectrometer spot, with the range in millions of km. */
export function spot(rangeMkm: number, fieldMrad = 4) {
  if (!Number.isFinite(rangeMkm) || rangeMkm <= 0.01) throw new RangeError('Expected a distant observer')
  const diameter = 2 * Math.asin(EARTH_RADIUS_KM / (rangeMkm * 1e6)) * 1e3
  return {
    diameter,
    fill: Math.min(1, (diameter / fieldMrad) ** 2),
    overfilled: diameter > fieldMrad,
    polyCamPixels: diameter / 0.0135,
    mapCamPixels: diameter / 0.068,
  }
}
