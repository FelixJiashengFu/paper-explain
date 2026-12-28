// Su et al., Nature 659, 979 (2026). All lengths in nm unless a name says otherwise.
// The copper mean free path (39 nm), specularity (0.5), edge-channel width (1.5 nm)
// and edge/core conductivity ratio (8) are illustrative assumptions used on the page,
// not fitted values reported by the paper.

function positive(...values: number[]) {
  if (!values.every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive finite values')
}

/**
 * Fuchs–Sondheimer thick-wire approximation for a copper line:
 * rho / rho_bulk = 1 + (3/4)(1 - p) * lambda / w.
 */
export function copperResistivityRatio(widthNm: number, lambdaNm = 39, p = 0.5) {
  positive(widthNm, lambdaNm)
  if (!Number.isFinite(p) || p < 0 || p > 1) throw new RangeError('Expected a specularity p between 0 and 1')
  return 1 + 0.75 * (1 - p) * (lambdaNm / widthNm)
}

/**
 * Core–edge parallel-channel model for an NbP nanoribbon:
 * rho / rho_bulk = w / (w + 2 * xi * r), with xi the effective edge width and
 * r = sigma_edge / sigma_core.
 */
export function nbpResistivityRatio(widthNm: number, edgeWidthNm = 1.5, conductivityRatio = 8) {
  positive(widthNm, edgeWidthNm, conductivityRatio)
  return widthNm / (widthNm + 2 * edgeWidthNm * conductivityRatio)
}

/** Share of conductance carried by the two edges: 2 xi r / (w + 2 xi r). */
export function edgeConductionShare(widthNm: number, edgeWidthNm = 1.5, conductivityRatio = 8) {
  positive(widthNm, edgeWidthNm, conductivityRatio)
  const edges = 2 * edgeWidthNm * conductivityRatio
  return edges / (widthNm + edges)
}

/** Rectangular cross-section area w * t, in nm^2. */
export function crossSectionAreaNm2(widthNm: number, thicknessNm: number) {
  positive(widthNm, thicknessNm)
  return widthNm * thicknessNm
}

/** Surface-to-volume ratio of a long rectangular ribbon: 2(1/w + 1/t), in nm^-1. */
export function surfaceToVolume(widthNm: number, thicknessNm: number) {
  positive(widthNm, thicknessNm)
  return 2 * (1 / widthNm + 1 / thicknessNm)
}
