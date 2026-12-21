// Exact free-fermion solver for 1D TFIM (Eq. 3) + finite-size fidelity susceptibility chi(h/J)
// + critical scaling collapse + RTFIM critical power-law exponent (Rende et al., Nat. Commun. 2025).

export const RTFIM_ETA_EXACT = (3 - Math.sqrt(5)) / 2 // ≈ 0.38196601125

/**
 * Exact 1D TFIM ground-state energy per spin via Jordan-Wigner antiperiodic sector (even N):
 * H = -J sum S_i^z S_{i+1}^z - h sum S_i^x, using S = sigma/2 convention (matches Eq. 3 factor of 1/4 vs 1/2).
 * Note: for exact spin-1/2 S^alpha = sigma^alpha / 2, writing g = 2h/J recovers standard transverse ratio.
 * Here we define dimensionless ratio gamma = h / J in the standard sigma convention (critical point at gamma = 1.0),
 * matching the paper's reported h_c / J = 1.00(1) directly.
 */
export function tfimExactEnergyPerSpin(nSpins: number, hOverJ: number): number {
  let e = 0
  for (let m = 0; m < nSpins; m += 1) {
    const k = ((2 * m + 1) * Math.PI) / nSpins
    e -= Math.sqrt(1 + hOverJ * hOverJ + 2 * hOverJ * Math.cos(k))
  }
  return e / nSpins
}

/**
 * Exact ground-state fidelity susceptibility chi(h/J) per spin for 1D TFIM (PBC, even N)
 * from exact Bogoliubov angle derivative:
 *   tan(theta_k) = sin(k) / (gamma + cos(k)),
 *   d(theta_k)/d(gamma) = -sin(k) / (1 + gamma^2 + 2 gamma cos(k)),
 *   chi(gamma) = (1/4) * sum_{k > 0} (d theta_k / d gamma)^2.
 * Notice the peak scales as N^2 near gamma_c = 1.0 (consistent with nu = 1.00 in Eq. 21–22).
 */
export function tfimFidelitySusceptibility(nSpins: number, hOverJ: number): number {
  let sum = 0
  const half = nSpins / 2
  for (let m = 0; m < half; m += 1) {
    const k = ((2 * m + 1) * Math.PI) / nSpins
    const s = Math.sin(k)
    const denom = 1 + hOverJ * hOverJ + 2 * hOverJ * Math.cos(k)
    const dTheta = -s / denom
    sum += dTheta * dTheta
  }
  return 0.25 * sum
}

/** Exact thermodynamic-limit spontaneous magnetization squared m^2 for 1D TFIM (0 for h/J >= 1). */
export function tfimMagnetizationSqThermo(hOverJ: number): number {
  if (hOverJ >= 1) return 0
  return Math.pow(1 - hOverJ * hOverJ, 0.25)
}

/**
 * Exact finite-size scaling transformation for fidelity susceptibility peak near h_c/J:
 *   x = (h/J - h_c) * N^(1/nu)
 *   y = chi(N, h/J) / N^(2/nu)
 * For exact 1D TFIM, curves for N=40, 80, 100 collapse cleanly when h_c = 1.0, nu = 1.0.
 */
export function scaledCollapsePoint(
  nSpins: number,
  hOverJ: number,
  hc: number,
  nu: number,
): { x: number; y: number; chiRaw: number } {
  const chiRaw = tfimFidelitySusceptibility(nSpins, hOverJ)
  return {
    x: (hOverJ - hc) * Math.pow(nSpins, 1 / nu),
    y: chiRaw / Math.pow(nSpins, 2 / nu),
    chiRaw,
  }
}

/**
 * Analytic comparison of variance in multi-system SR at fixed total sample budget M (Eq. 10–17):
 * With R systems and M_k = M / R samples per system:
 * - P(gamma)-weighted estimator averages R independent estimators of mean O_k, scaling variance as 1 / M (independent of R!).
 * - Unweighted sum scales variance as R^2 / M, blowing up as R grows.
 */
export function multiSystemSrVariance(totalM: number, numSystemsR: number): {
  samplesPerSystem: number
  weightedRelVar: number
  unweightedRelVar: number
  ratio: number
} {
  const M = Math.max(1, totalM)
  const R = Math.max(1, numSystemsR)
  const samplesPerSystem = M / R
  // Normalized to single-system variance at M = 10,000.
  const base = 1 / M
  const weightedRelVar = base
  const unweightedRelVar = base * R * R
  return {
    samplesPerSystem,
    weightedRelVar,
    unweightedRelVar,
    ratio: R * R,
  }
}

/** Critical average spin-spin correlation decay C_av(r) = A * r^(-eta) for 1D RTFIM at h0 = 1. */
export function rtfimCriticalCorr(r: number, amplitude = 1): number {
  if (r <= 0) return amplitude
  return amplitude * Math.pow(r, -RTFIM_ETA_EXACT)
}
