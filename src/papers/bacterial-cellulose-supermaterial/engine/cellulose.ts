// Saadi et al., Nature Communications 16, 5825 (2025).
// Alignment-efficiency, Hermans orientation and hotspot scaling helpers.

function positive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + ' must be a positive finite number')
}

function unitInterval(value: number, name: string) {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new RangeError(name + ' must lie in [0, 1]')
  }
}

/** Relative strength gain (improved - baseline) / baseline. (436, 553) -> 0.268, nearly 27%. */
export function strengthGain(baselineMPa: number, improvedMPa: number) {
  positive(baselineMPa, 'baselineMPa')
  positive(improvedMPa, 'improvedMPa')
  return (improvedMPa - baselineMPa) / baselineMPa
}

/**
 * Krenchel in-plane orientation efficiency eta = <cos^4 theta>.
 * Perfect alignment gives 1; in-plane random fibrils give 3/8 = 0.375.
 */
export function krenchelEfficiency(meanCos4: number) {
  unitInterval(meanCos4, 'meanCos4')
  return meanCos4
}

/** Effective strength of a partly aligned sheet: eta * sigma_aligned. */
export function strengthFromEfficiency(alignedMPa: number, eta: number) {
  positive(alignedMPa, 'alignedMPa')
  unitInterval(eta, 'eta')
  return alignedMPa * eta
}

/**
 * Hermans orientation factor f = (3 <cos^2 theta> - 1) / 2.
 * f = 0 for three-dimensional random, f = 1 for perfect alignment, f = -0.5 at <cos^2> = 0.
 */
export function hermansOrder(meanCos2: number) {
  unitInterval(meanCos2, 'meanCos2')
  return (3 * meanCos2 - 1) / 2
}

/**
 * Hotspot temperature rise relative to the control when the effective conductivity is
 * multiplied by `ratio`. For the same heat flux q = k grad(T), dT scales as 1/k,
 * so the returned fraction is 1 / ratio (one third at 3x).
 */
export function hotspotReduction(ratio: number) {
  positive(ratio, 'ratio')
  return 1 / ratio
}
