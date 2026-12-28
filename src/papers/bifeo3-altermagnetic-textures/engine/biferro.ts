// Fratian et al., Nature Materials (2026). Toy models for ultrathin multiferroic BiFeO3.
// Lattice constants and the dead-layer parametrisation are illustrative assumptions.

const EPS0 = 8.8541878128e-12 // F/m

function finite(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v))) throw new RangeError('Expected finite numbers')
}

function positive(...values: number[]) {
  finite(...values)
  if (!values.every((v) => v > 0)) throw new RangeError('Expected positive values')
}

/**
 * Phenomenological dead-layer model for a plain substrate:
 * P / P0 = clamp(tanh((d - dc) / lambda), 0, 1).
 * Below the critical thickness the polarization collapses to zero.
 */
export function deadLayerPolarization(thicknessA: number, criticalA = 20, lambdaA = 8) {
  finite(thicknessA, criticalA, lambdaA)
  if (thicknessA < 0) throw new RangeError('Thickness must be non-negative')
  positive(criticalA, lambdaA)
  const raw = Math.tanh((thicknessA - criticalA) / lambdaA)
  return Math.min(1, Math.max(0, raw))
}

/** Engineered stack (DyScO3 + metal layer): polarization survives down to `minA`. */
export function engineeredPolarization(thicknessA: number, minA = 3) {
  finite(thicknessA, minA)
  if (thicknessA < 0) throw new RangeError('Thickness must be non-negative')
  positive(minA)
  return thicknessA >= minA ? 1 : 0
}

/** Pseudocubic mismatch strain (a_sub - a_bulk) / a_bulk. Negative = compressive. */
export function pseudocubicStrain(aSubA = 3.94, aBulkA = 3.965) {
  positive(aSubA, aBulkA)
  return (aSubA - aBulkA) / aBulkA
}

/** Number of pseudocubic unit cells across a film of thickness d. */
export function unitCells(thicknessA: number, aA = 3.965) {
  positive(thicknessA, aA)
  return thicknessA / aA
}

/** Voltage across a film: 1 MV/cm = 1e8 V/m and d[nm] = d * 1e-9 m, so V = 0.1 * E * d. */
export function switchingVoltage(fieldMVcm: number, thicknessNm: number) {
  positive(fieldMVcm, thicknessNm)
  return 0.1 * fieldMVcm * thicknessNm
}

/** Parallel-plate capacitance in F; area in nm^2 and thickness in nm. */
export function bitCapacitanceF(areaNm2: number, thicknessNm: number, epsr: number) {
  positive(areaNm2, thicknessNm, epsr)
  return (EPS0 * epsr * (areaNm2 * 1e-18)) / (thicknessNm * 1e-9)
}

/** Energy to charge a capacitor: E = 1/2 C V^2, in J. */
export function switchingEnergyJ(capF: number, voltage: number) {
  positive(capF, voltage)
  return 0.5 * capF * voltage * voltage
}
