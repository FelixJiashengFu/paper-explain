/**
 * Fractional-spin ensemble arithmetic for Cohen, Mori-Sánchez & Yang,
 * "Fractional spins and static correlation error in density functional theory",
 * J. Chem. Phys. 129, 121104 (2008) / arXiv:0805.1724v1.
 *
 * Every function here is pure and deterministic so that the interactive labs
 * and the Vitest suite exercise exactly the same code paths.
 */

export interface FractionalSpinState {
  /** Total spin quantum number S of the degenerate ground multiplet. */
  S: number
  /** Net z-component of spin carried by the fractional-spin ensemble, -S <= gamma <= S. */
  gamma: number
  /** Normalised coordinate x = gamma / (2S), the x-axis of Fig. 2 (and gamma itself for S = 1/2). */
  x: number
  /** Ensemble weight of the |S, +S> pure state: 1/2 + gamma/(2S). */
  wPlus: number
  /** Ensemble weight of the |S, -S> pure state: 1/2 - gamma/(2S). */
  wMinus: number
  /** alpha occupation of each of the 2S degenerate HOMOs: 1/2 + gamma/(2S). */
  nAlpha: number
  /** beta occupation of each of the 2S degenerate HOMOs: 1/2 - gamma/(2S). */
  nBeta: number
  /** Number of degenerate frontier orbitals carrying the fractional occupation: 2S. */
  homoCouples: number
  /** Total alpha electrons in the fractional 2S shell: S + gamma. */
  shellAlpha: number
  /** Total beta electrons in the fractional 2S shell: S - gamma. */
  shellBeta: number
  /** Net spin-z of the fractional shell: 2 gamma. */
  netSpinZ: number
  /** True when S > 0 and |gamma| <= S. */
  valid: boolean
}

/** Eq. (2) for S = 1/2 and Eq. (6) for general S, plus the Eq. (4) fractional occupations. */
export function fractionalSpinState(S: number, gamma: number): FractionalSpinState {
  const valid =
    Number.isFinite(S) && S > 0 && Number.isFinite(gamma) && Math.abs(gamma) <= S + 1e-12
  const x = gamma / (2 * S)
  const wPlus = 0.5 + x
  const wMinus = 0.5 - x
  const nAlpha = 0.5 + x
  const nBeta = 0.5 - x
  const homoCouples = Math.round(2 * S)
  const shellAlpha = homoCouples * nAlpha
  const shellBeta = homoCouples * nBeta
  return {
    S,
    gamma,
    x,
    wPlus,
    wMinus,
    nAlpha,
    nBeta,
    homoCouples,
    shellAlpha,
    shellBeta,
    netSpinZ: shellAlpha - shellBeta,
    valid,
  }
}

/**
 * Eq. (3)/(7) exact constancy condition: the exact functional returns the same
 * energy for every ensemble member. For an approximate functional, the spread
 * max(E) - min(E) along the fractional-spin curve is its constancy violation.
 */
export function constancyDeviation(values: readonly number[]): number {
  if (values.length < 2) return 0
  let min = Infinity
  let max = -Infinity
  for (const v of values) {
    if (v < min) min = v
    if (v > max) max = v
  }
  return max - min
}

/** Eq. (8): SCE = E_v[rho_fs(S, 0)] - E_v[rho(S, S)]. */
export function staticCorrelationError(energyFractional: number, energyPure: number): number {
  return energyFractional - energyPure
}

/** Eq. (11) with the B-atom mixing of p. 4: rho_fs = (delta/2)(rho1 + rho2) + (1 - delta) rho3. */
export function boronWeights(delta: number): [number, number, number] {
  const d = Math.min(1, Math.max(0, delta))
  return [d / 2, d / 2, 1 - d]
}

/**
 * Spherical fraction min(w_i)/max(w_i) of the three p-orbital weights.
 * 1 at delta = 2/3 (all weights 1/3, spherical B atom); 0 at delta = 0 or 1.
 */
export function boronSphericalFraction(delta: number): number {
  const w = boronWeights(delta)
  const max = Math.max(...w)
  if (max <= 0) return 0
  return Math.min(...w) / max
}

/** True when the three weights are equal, i.e. delta = 2/3 within tolerance. */
export function isSphericalBoron(delta: number, tol = 1e-9): boolean {
  return Math.abs(delta - 2 / 3) <= tol
}

export interface EnsembleCheck {
  /** Trial ensemble energy Tr(Gamma~ H) = sum_i C_i E_i. */
  energy: number
  /** Ground-state energy E0 = min_i E_i. */
  e0: number
  /** energy - e0 >= 0; zero only if every state with C_i > 0 is a ground state. */
  gap: number
  /** True when the variational bound is saturated. */
  isGround: boolean
  /** True when 0 <= C_i <= 1 and sum_i C_i = 1. */
  weightsValid: boolean
  /** Total weight sitting on excited states (E_i > e0). */
  excitedWeight: number
}

/**
 * Appendix A, Eqs. (A3)-(A6): a trial ensemble density matrix
 * Gamma~ = sum_i C_i Gamma~_i over pure states with energies E_i can never
 * fall below E0, whatever the mixing coefficients {C_i} are.
 */
export function ensembleVariationalCheck(
  energies: readonly number[],
  weights: readonly number[],
): EnsembleCheck {
  const n = Math.min(energies.length, weights.length)
  const sum = weights.reduce((acc, w) => acc + w, 0)
  const weightsValid =
    energies.length === weights.length &&
    n > 0 &&
    weights.every((w) => w >= -1e-12 && w <= 1 + 1e-12) &&
    Math.abs(sum - 1) <= 1e-9
  if (n === 0) {
    return { energy: 0, e0: 0, gap: 0, isGround: false, weightsValid: false, excitedWeight: 0 }
  }
  const e0 = Math.min(...energies)
  let energy = 0
  let excitedWeight = 0
  for (let i = 0; i < n; i += 1) {
    energy += weights[i] * energies[i]
    if (energies[i] > e0 + 1e-9) excitedWeight += weights[i]
  }
  const gap = energy - e0
  return {
    energy,
    e0,
    gap: gap < 0 && gap > -1e-9 ? 0 : gap,
    isGround: Math.abs(gap) <= 1e-9,
    weightsValid,
    excitedWeight,
  }
}

/** Piecewise-linear interpolation over a digitised curve; nulls are skipped. */
export function interpolateCurve(
  xs: readonly number[],
  ys: readonly (number | null)[],
  x: number,
): number {
  const pts: Array<{ x: number; y: number }> = []
  for (let i = 0; i < xs.length; i += 1) {
    const y = ys[i]
    if (y !== null && y !== undefined && Number.isFinite(y)) pts.push({ x: xs[i], y })
  }
  if (pts.length === 0) return 0
  if (x <= pts[0].x) return pts[0].y
  const last = pts[pts.length - 1]
  if (x >= last.x) return last.y
  for (let i = 1; i < pts.length; i += 1) {
    const a = pts[i - 1]
    const b = pts[i]
    if (x <= b.x) {
      const t = (x - a.x) / (b.x - a.x)
      return a.y + t * (b.y - a.y)
    }
  }
  return last.y
}

/**
 * Turn a half-curve tabulated on x = 0, dx, ..., 0.5 into the full symmetric
 * curve on -0.5 ... 0.5 using E[gamma] = E[-gamma] (Eqs. 3 and 7).
 */
export function mirrorHalfCurve(half: readonly number[]): {
  xs: number[]
  ys: number[]
} {
  const n = half.length
  if (n === 0) return { xs: [], ys: [] }
  const step = 0.5 / (n - 1)
  const xs: number[] = []
  const ys: number[] = []
  for (let i = n - 1; i >= 1; i -= 1) {
    xs.push(-i * step)
    ys.push(half[i])
  }
  for (let i = 0; i < n; i += 1) {
    xs.push(i * step)
    ys.push(half[i])
  }
  return { xs, ys }
}

/** Peak (midpoint, gamma = 0) value of a half-curve tabulated from 0 to 0.5. */
export function halfCurvePeak(half: readonly (number | null)[]): number {
  const v = half[0]
  return typeof v === 'number' ? v : 0
}

/** Plateau value of a binding curve at the largest tabulated R. */
export function bindingPlateau(curve: readonly (number | null)[]): number {
  for (let i = curve.length - 1; i >= 0; i -= 1) {
    const v = curve[i]
    if (typeof v === 'number') return v
  }
  return 0
}

/** Minimum of a binding curve: well depth and its position. */
export function bindingMinimum(
  Rs: readonly number[],
  curve: readonly (number | null)[],
): { R: number; value: number } {
  let best = { R: Rs[0] ?? 0, value: Infinity }
  for (let i = 0; i < Rs.length; i += 1) {
    const v = curve[i]
    if (typeof v === 'number' && v < best.value) best = { R: Rs[i], value: v }
  }
  return Number.isFinite(best.value) ? best : { R: Rs[0] ?? 0, value: 0 }
}

/**
 * Compare a single-atom fractional-spin peak with the molecular dissociation
 * plateau of the companion panel (paper p. 2: the two "match exactly").
 */
export function dissociationAgreement(atomPeak: number, molPlateau: number): {
  ratio: number
  relDiff: number
} {
  if (molPlateau === 0) return { ratio: 0, relDiff: 0 }
  const ratio = atomPeak / molPlateau
  return { ratio, relDiff: (atomPeak - molPlateau) / molPlateau }
}

/** Nice axis ticks for SVG charts. */
export function niceTicks(min: number, max: number, target = 5): number[] {
  const span = max - min
  if (!(span > 0)) return [min]
  const raw = span / Math.max(1, target)
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const norm = raw / mag
  const step = (norm >= 5 ? 5 : norm >= 2 ? 2 : norm >= 1 ? 1 : 0.5) * mag
  const start = Math.ceil(min / step - 1e-9) * step
  const ticks: number[] = []
  for (let v = start; v <= max + 1e-9; v += step) {
    const tick = Math.round(v / step) * step
    ticks.push(tick === 0 ? 0 : tick)
  }
  return ticks
}

/** Clamp helper shared by sliders and SVG markers. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}
