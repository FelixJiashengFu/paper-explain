/**
 * Pure TypeScript analytical & numerical simulation engine for:
 * Akashi, Sogal & Burke (arXiv:2503.01709v1, 2025):
 * "Can machines learn density functionals? Past, present, and future of ML in DFT"
 *
 * Implements:
 * - Eqs. (20)-(26): UEG Wigner-Seitz radius, Dirac exchange, spin scaling, PBE enhancement & B3PW91 mixing
 * - Eqs. (31), (36): Variational DC-DFT decomposition (functional-driven vs density-driven error) & HF-DFT / Delta-ML
 * - Eq. (35): 3D uniform coordinate scaling n_gamma(r) = gamma^3 n(gamma r) & size-consistency scaling trap
 * - Sec. 4.4: Fractional electron-number piecewise linearity vs convex (DFA) / concave (HF) deviations
 * - Eqs. (8)-(14), (33)-(34): Real 1D soft-Coulomb Kohn-Sham finite-difference SCF & KS regularizer stability
 * - Verbatim Table 1 & Table 2 summary calculators
 */

export const HARTREE_TO_KCAL = 627.509474
export const PBE_BETA = 0.066725 // Eq. (24) text, p. 10
export const PBE_KAPPA = 0.804

/* -------------------------------------------------------------------------- */
/* 1. Classical Density Functional Foundations (Eqs. 20-26)                   */
/* -------------------------------------------------------------------------- */

/**
 * Sec. 3.2 (p. 9): Wigner-Seitz radius r_s(n) = (3 / (4 pi n))^(1/3).
 */
export function wignerSeitzRadius(n: number): number {
  const safeN = Math.max(1e-18, n)
  return Math.cbrt(3 / (4 * Math.PI * safeN))
}

/**
 * Eq. (22) (p. 9): Dirac / Bloch exchange energy per electron in the uniform electron gas:
 * eps_x^unif(n) = -(3/4) (3/pi)^(1/3) n^(1/3).
 */
export function diracExchangePerElectron(n: number): number {
  const safeN = Math.max(0, n)
  if (safeN === 0) return 0
  return -0.75 * Math.cbrt(3 / Math.PI) * Math.cbrt(safeN)
}

/**
 * Eq. (25) text (p. 10): Exact spin-scaling factor for exchange (Oliver & Perdew [31]):
 * f_spin(zeta) = 0.5 * ((1 + zeta)^(4/3) + (1 - zeta)^(4/3)).
 * Equals 1 at zeta = 0 (unpolarized) and 2^(1/3) at |zeta| = 1 (fully polarized).
 */
export function spinScalingExchangeFactor(zeta: number): number {
  const clamped = Math.max(-1, Math.min(1, zeta))
  return 0.5 * (Math.pow(1 + clamped, 4 / 3) + Math.pow(1 - clamped, 4 / 3))
}

/**
 * Eq. (25) (p. 10): PBE exchange enhancement factor F_x(s) = 1 + kappa - kappa / (1 + mu s^2 / kappa),
 * where mu = beta * pi^2 / 3 recovers linear-response cancellation with Eq. (24) beta = 0.066725.
 */
export function pbeEnhancementFactor(
  s: number,
  kappa = PBE_KAPPA,
  beta = PBE_BETA,
): number {
  const mu = (beta * Math.PI * Math.PI) / 3
  const s2 = s * s
  return 1 + kappa - kappa / (1 + (mu * s2) / kappa)
}

/**
 * Eq. (24) (p. 10): Small-t gradient expansion H ~ beta t^2 with beta = 0.066725.
 */
export function pbeCorrelationSmallT(t: number, beta = PBE_BETA): number {
  return beta * t * t
}

/**
 * Eq. (26) (p. 11): Becke 3-parameter hybrid functional mixing (B3PW91 form):
 * E_xc^B3 = E_xc^LSDA + a0 (E_x - E_x^LSDA) + ax (E_x^B88 - E_x^LSDA) + ac (E_c^PW91 - E_c^LSDA).
 */
export function becke3ParameterHybrid(params: {
  eLsdaXc: number
  eExactX: number
  eLsdaX: number
  eB88X: number
  ePw91C: number
  eLsdaC: number
  a0?: number
  ax?: number
  ac?: number
}): number {
  const {
    eLsdaXc,
    eExactX,
    eLsdaX,
    eB88X,
    ePw91C,
    eLsdaC,
    a0 = 0.2,
    ax = 0.72,
    ac = 0.81,
  } = params
  return (
    eLsdaXc +
    a0 * (eExactX - eLsdaX) +
    ax * (eB88X - eLsdaX) +
    ac * (ePw91C - eLsdaC)
  )
}

/* -------------------------------------------------------------------------- */
/* 2. DC-DFT Variational Error Decomposition (Eqs. 31, 36 & Table 2)          */
/* -------------------------------------------------------------------------- */

export interface DcDftInput {
  /** Effective nuclear charge Z (smaller Z produces diffuse density-sensitive regimes like anions/radicals). */
  nuclearChargeZ: number
  /** Self-interaction / delocalization bias delta_SIE in [-0.2, 0.45]; >0 weakens exchange cancellation and expands density. */
  delocalizationBias: number
  /** Functional correlation/amplitude bias delta_F in [-0.08, 0.08] Ha. */
  functionalBiasHa: number
  /** Reference correlation amplitude c0 (Ha). Default 0.0467 Ha (~He correlation scale). */
  corrAmplitudeHa?: number
}

export interface DcDftResult {
  zetaExact: number
  zetaApprox: number
  zetaHf: number
  /** E[n] in Hartree */
  eExactHa: number
  /** E_tilde[n_tilde] in Hartree */
  eApproxScfHa: number
  /** E_tilde[n] in Hartree */
  eApproxOnExactHa: number
  /** E_tilde[n_HF] in Hartree (non-self-consistent HF-DFT) */
  eHfDftHa: number
  /** Functional-driven error: E_tilde[n] - E[n] (Ha & kcal/mol) */
  functionalDrivenHa: number
  functionalDrivenKcal: number
  /** Density-driven error: E_tilde[n_tilde] - E_tilde[n] <= 0 by variational minimum (Ha & kcal/mol) */
  densityDrivenHa: number
  densityDrivenKcal: number
  /** Total error: E_tilde[n_tilde] - E[n] = functionalDriven + densityDriven */
  totalErrorHa: number
  totalErrorKcal: number
  /** HF-DFT error: E_tilde[n_HF] - E[n] */
  hfDftErrorHa: number
  hfDftErrorKcal: number
  /** Density discrepancy integral int |n_tilde(r) - n(r)| d^3r in [0, 4] */
  densityL1Error: number
  /** Dominant error regime */
  dominantRegime: 'density-driven' | 'functional-driven' | 'balanced'
  /** Sampled E(zeta) and E_tilde(zeta) curves for visualization */
  curve: Array<{ zeta: number; eExactHa: number; eApproxHa: number }>
}

/**
 * Radial 1s-like 2-electron variational model:
 * n_zeta(r) = 2 (zeta^3 / pi) exp(-2 zeta r), int n_zeta d^3r = 2.
 * Exact terms: Ts = zeta^2, V_ion = -2 Z zeta, E_H = (5/4) zeta, E_x = -(5/8) zeta.
 * Exact correlation: E_c(zeta) = -c0 * zeta / (zeta + 0.45) (strictly convex total E(zeta), scales -> const as zeta -> inf).
 * Approximate model functional modifies exchange screening by (1 - delocalizationBias) and correlation by functionalBiasHa.
 */
function exactTrialEnergy(zeta: number, z: number, c0: number): number {
  const ts = zeta * zeta
  const vIon = -2 * z * zeta
  const ehPlusEx = (5 / 8) * zeta
  const ec = -(c0 * zeta) / (zeta + 0.45)
  return ts + vIon + ehPlusEx + ec
}

function approxTrialEnergy(
  zeta: number,
  z: number,
  c0: number,
  delocalizationBias: number,
  functionalBiasHa: number,
): number {
  const ts = zeta * zeta
  const vIon = -2 * z * zeta
  const ehPlusExExact = (5 / 8) * zeta
  // Models authentic DFA error anatomy: exchange underbinding (+c1 * zeta) partly cancels
  // diffuse delocalization / SIE lowering (-c2 / (zeta + 0.25)) in E_tilde[n], while both
  // push dE_tilde/dzeta positive so n_tilde over-delocalizes (density-driven error at small Z).
  const sieTerm = delocalizationBias * (0.36 * zeta - 0.22 / (zeta + 0.25))
  const ecApprox = -(c0 * zeta) / (zeta + 0.45) + functionalBiasHa * (zeta / (zeta + 0.25))
  return ts + vIon + ehPlusExExact + sieTerm + ecApprox
}

function minimize1DConvex(fn: (x: number) => number, lo = 0.08, hi = 6.0): number {
  const phi = (Math.sqrt(5) - 1) / 2
  let a = lo
  let b = hi
  let c = b - phi * (b - a)
  let d = a + phi * (b - a)
  let fc = fn(c)
  let fd = fn(d)
  for (let i = 0; i < 64; i += 1) {
    if (fc < fd) {
      b = d
      d = c
      fd = fc
      c = b - phi * (b - a)
      fc = fn(c)
    } else {
      a = c
      c = d
      fc = fd
      d = a + phi * (b - a)
      fd = fn(d)
    }
  }
  return 0.5 * (a + b)
}

/**
 * Exact L1 difference between two normalized 2-electron 1s Slater densities:
 * int_0^inf 4 pi r^2 |n_a(r) - n_b(r)| dr.
 */
export function slaterDensityL1Difference(zetaA: number, zetaB: number): number {
  if (Math.abs(zetaA - zetaB) < 1e-12) return 0
  const rMax = 25 / Math.min(zetaA, zetaB)
  const steps = 600
  const dr = rMax / steps
  let sum = 0
  for (let i = 0; i < steps; i += 1) {
    const r = (i + 0.5) * dr
    const na = 2 * ((zetaA * zetaA * zetaA) / Math.PI) * Math.exp(-2 * zetaA * r)
    const nb = 2 * ((zetaB * zetaB * zetaB) / Math.PI) * Math.exp(-2 * zetaB * r)
    sum += 4 * Math.PI * r * r * Math.abs(na - nb) * dr
  }
  return sum
}

export function evaluateDcDftDecomposition(input: DcDftInput): DcDftResult {
  const z = Math.max(0.75, Math.min(4.0, input.nuclearChargeZ))
  const sie = Math.max(-0.2, Math.min(0.45, input.delocalizationBias))
  const fBias = Math.max(-0.08, Math.min(0.08, input.functionalBiasHa))
  const c0 = input.corrAmplitudeHa ?? 0.0467

  const zetaExact = minimize1DConvex((zeta) => exactTrialEnergy(zeta, z, c0))
  const zetaApprox = minimize1DConvex((zeta) => approxTrialEnergy(zeta, z, c0, sie, fBias))
  const zetaHf = Math.max(0.08, z - 5 / 16) // Exact 1s Hartree-Fock variational exponent

  const eExactHa = exactTrialEnergy(zetaExact, z, c0)
  const eApproxScfHa = approxTrialEnergy(zetaApprox, z, c0, sie, fBias)
  const eApproxOnExactHa = approxTrialEnergy(zetaExact, z, c0, sie, fBias)
  const eHfDftHa = approxTrialEnergy(zetaHf, z, c0, sie, fBias)

  const functionalDrivenHa = eApproxOnExactHa - eExactHa
  const densityDrivenHa = eApproxScfHa - eApproxOnExactHa
  const totalErrorHa = eApproxScfHa - eExactHa
  const hfDftErrorHa = eHfDftHa - eExactHa

  const absF = Math.abs(functionalDrivenHa)
  const absD = Math.abs(densityDrivenHa)
  const dominantRegime =
    absD > 1.5 * Math.max(1e-8, absF)
      ? 'density-driven'
      : absF > 1.5 * Math.max(1e-8, absD)
        ? 'functional-driven'
        : 'balanced'

  const zMin = Math.max(0.12, Math.min(zetaExact, zetaApprox) - 0.55)
  const zMax = Math.max(zetaExact, zetaApprox) + 0.65
  const curve = Array.from({ length: 45 }, (_, idx) => {
    const zeta = zMin + (idx / 44) * (zMax - zMin)
    return {
      zeta,
      eExactHa: exactTrialEnergy(zeta, z, c0),
      eApproxHa: approxTrialEnergy(zeta, z, c0, sie, fBias),
    }
  })

  return {
    zetaExact,
    zetaApprox,
    zetaHf,
    eExactHa,
    eApproxScfHa,
    eApproxOnExactHa,
    eHfDftHa,
    functionalDrivenHa,
    functionalDrivenKcal: functionalDrivenHa * HARTREE_TO_KCAL,
    densityDrivenHa,
    densityDrivenKcal: densityDrivenHa * HARTREE_TO_KCAL,
    totalErrorHa,
    totalErrorKcal: totalErrorHa * HARTREE_TO_KCAL,
    hfDftErrorHa,
    hfDftErrorKcal: hfDftErrorHa * HARTREE_TO_KCAL,
    densityL1Error: slaterDensityL1Difference(zetaApprox, zetaExact),
    dominantRegime,
    curve,
  }
}

/* -------------------------------------------------------------------------- */
/* 3. Uniform Coordinate Scaling (Eq. 35) & Size-Consistency Check (Sec. 4.4) */
/* -------------------------------------------------------------------------- */

export interface CoordinateScalingResult {
  gamma: number
  dimension: 1 | 2 | 3
  electronCount: number
  tsBase: number
  tsScaled: number
  tsRatio: number
  expectedTsRatio: number
  exBase: number
  exScaled: number
  exRatio: number
  expectedExRatio: number
  /** Bounded PBE-like correlation at scale gamma vs logarithmic LDA divergence */
  ecExactLike: number
  ecLdaDivergent: number
  /** Size-consistency violation caused by global density rescaling on a 2-fragment dimer separated by R */
  dimerBondDistanceR: number
  globalRescaleSizeError: number
}

/**
 * Eq. (35) (p. 25): Under uniform scaling n_gamma(r) = gamma^D n(gamma r):
 * - Particle number N = int d^D r n_gamma(r) is invariant.
 * - Non-interacting kinetic energy scales as T_s[n_gamma] = gamma^2 T_s[n].
 * - Exact exchange scales as E_x[n_gamma] = gamma E_x[n] (Dirac LDA in 3D obeys the same!).
 * - Hollingsworth et al. [118] insight: global coordinate preprocessing breaks size consistency at large R.
 */
export function evaluateUniformScaling(
  gamma: number,
  dimerBondDistanceR = 6.0,
  alpha0 = 1.2,
  electrons = 2,
): CoordinateScalingResult {
  const g = Math.max(0.25, Math.min(4.0, gamma))
  const rSep = Math.max(0.5, Math.min(12.0, dimerBondDistanceR))

  // Evaluate 3D Gaussian density n(r) = N (alpha/pi)^(3/2) exp(-alpha r^2) on radial quadrature
  const steps = 1200
  const rMaxBase = 10 / Math.sqrt(alpha0)
  const rMaxScaled = rMaxBase / g
  const drBase = rMaxBase / steps
  const drScaled = rMaxScaled / steps

  const normBase = electrons * Math.pow(alpha0 / Math.PI, 1.5)
  const cDirac = -0.75 * Math.cbrt(3 / Math.PI)

  let nIntScaled = 0
  let tsBase = 0
  let tsScaled = 0
  let exBase = 0
  let exScaled = 0

  for (let i = 0; i < steps; i += 1) {
    const rb = (i + 0.5) * drBase
    const nb = normBase * Math.exp(-alpha0 * rb * rb)
    // For single-orbital Gaussian density, exact Ts = int (|grad n|^2 / (8 n)) d^3r
    const gradNb = -2 * alpha0 * rb * nb
    if (nb > 1e-30) {
      tsBase += 4 * Math.PI * rb * rb * ((gradNb * gradNb) / (8 * nb)) * drBase
      exBase += 4 * Math.PI * rb * rb * (cDirac * Math.pow(nb, 4 / 3)) * drBase
    }

    const rs = (i + 0.5) * drScaled
    const rUnscaled = g * rs
    const ns = g * g * g * normBase * Math.exp(-alpha0 * rUnscaled * rUnscaled)
    const gradNs = g * g * g * g * (-2 * alpha0 * rUnscaled) * normBase * Math.exp(-alpha0 * rUnscaled * rUnscaled)
    nIntScaled += 4 * Math.PI * rs * rs * ns * drScaled
    if (ns > 1e-30) {
      tsScaled += 4 * Math.PI * rs * rs * ((gradNs * gradNs) / (8 * ns)) * drScaled
      exScaled += 4 * Math.PI * rs * rs * (cDirac * Math.pow(ns, 4 / 3)) * drScaled
    }
  }

  // Correlation scaling contrast: exact scales to a constant (-0.0467 Ha) as gamma -> inf; LDA diverges ~ -c * ln(gamma)
  const ecExactLike = -(0.0467 * g) / (g + 0.55)
  const ecLdaDivergent = -0.0467 * (1 + 0.72 * Math.log(1 + g))

  // Size-consistency trap (Hollingsworth et al. [118], Sec. 4.4 p. 26):
  // Rescaling a 2-fragment density using global second moment <r^2> = <r^2>_monomer + (R/2)^2
  // yields a scale factor lambda_eff(R) = sqrt(<r^2>_monomer / (<r^2>_monomer + (R/2)^2)) < 1,
  // distorting each monomer's apparent energy by |E_monomer| * |1 - lambda_eff(R)| unless compensated.
  const r2Monomer = 1.5 / alpha0
  const lambdaEff = Math.sqrt(r2Monomer / (r2Monomer + 0.25 * rSep * rSep))
  const globalRescaleSizeError = Math.abs(exBase) * Math.abs(1 - lambdaEff)

  return {
    gamma: g,
    dimension: 3,
    electronCount: nIntScaled,
    tsBase,
    tsScaled,
    tsRatio: tsScaled / tsBase,
    expectedTsRatio: g * g,
    exBase,
    exScaled,
    exRatio: exScaled / exBase,
    expectedExRatio: g,
    ecExactLike,
    ecLdaDivergent,
    dimerBondDistanceR: rSep,
    globalRescaleSizeError,
  }
}

/* -------------------------------------------------------------------------- */
/* 4. Fractional Particle Number Linearity (Sec. 4.4, pp. 25-26)              */
/* -------------------------------------------------------------------------- */

export interface FractionalCurvePoint {
  deltaN: number
  eExact: number
  eSemilocalConvex: number
  eHartreeFockConcave: number
  eMlRegularized: number
}

export interface FractionalNResult {
  ionizationPotentialEv: number
  electronAffinityEv: number
  derivativeDiscontinuityEv: number
  maxSemilocalErrorEv: number
  maxMlErrorEv: number
  selectedN: number
  selectedDeviationMlEv: number
  points: FractionalCurvePoint[]
}

/**
 * Sec. 4.4 (pp. 25-26): Ground-state energy E(N) is piecewise linear between integers N0-1, N0, N0+1.
 * Semilocal approximations curve convexly (delocalization error); HF curves concavely (localization error).
 * DM21-style fractional training penalizes curvature proportionally to penaltyWeight in [0, 1].
 */
export function evaluateFractionalLinearity(params: {
  /** Ionization potential I = E(N0 - 1) - E(N0) in eV */
  ionizationPotentialEv?: number
  /** Electron affinity A = E(N0) - E(N0 + 1) in eV */
  electronAffinityEv?: number
  /** Convex delocalization amplitude in eV for semilocal DFA at half-integer */
  semilocalConvexityEv?: number
  /** Concave localization amplitude in eV for Hartree-Fock at half-integer */
  hfConcavityEv?: number
  /** ML fractional-linearity training weight in [0, 1] */
  mlPenaltyWeight?: number
  /** Probe fractional offset deltaN in [-1, 1] around N0 */
  probeDeltaN?: number
}): FractionalNResult {
  const ip = params.ionizationPotentialEv ?? 13.6
  const ea = params.electronAffinityEv ?? 0.75
  const cSemi = params.semilocalConvexityEv ?? 2.4
  const cHf = params.hfConcavityEv ?? 1.8
  const penalty = Math.max(0, Math.min(1, params.mlPenaltyWeight ?? 0.92))
  const probe = Math.max(-1, Math.min(1, params.probeDeltaN ?? -0.5))

  const exactEnergy = (dn: number) => (dn < 0 ? -ip * dn : -ea * dn)
  const quadFrac = (dn: number) => {
    const f = dn < 0 ? dn + 1 : dn
    return f * (1 - f)
  }

  const points: FractionalCurvePoint[] = Array.from({ length: 41 }, (_, idx) => {
    const dn = -1 + (idx / 40) * 2
    const eEx = exactEnergy(dn)
    const bump = quadFrac(dn)
    const eSemi = eEx - 4 * cSemi * bump
    const eHf = eEx + 4 * cHf * bump
    const eMl = eEx - (1 - penalty) * 4 * cSemi * bump
    return {
      deltaN: dn,
      eExact: eEx,
      eSemilocalConvex: eSemi,
      eHartreeFockConcave: eHf,
      eMlRegularized: eMl,
    }
  })

  const probeBump = quadFrac(probe)
  const selectedDeviationMlEv = -(1 - penalty) * 4 * cSemi * probeBump

  return {
    ionizationPotentialEv: ip,
    electronAffinityEv: ea,
    derivativeDiscontinuityEv: ip - ea,
    maxSemilocalErrorEv: cSemi,
    maxMlErrorEv: (1 - penalty) * cSemi,
    selectedN: probe,
    selectedDeviationMlEv,
    points,
  }
}

/* -------------------------------------------------------------------------- */
/* 5. Real 1D Kohn-Sham SCF Solver & KS Regularizer Simulator (Sec. 4.3)      */
/* -------------------------------------------------------------------------- */

export interface KsScfInput {
  /** Grid size (odd integer, e.g. 25) on [-4, 4] Bohr */
  gridPoints?: number
  /** Nuclear Gaussian well depth Z_eff */
  wellDepth?: number
  /** Amplitude of unregularized ML functional-derivative jitter in Ha */
  derivativeNoiseAmp: number
  /** KS regularizer suppression factor in [0, 1] (Li et al. [106], Eq. 33-34) */
  ksRegularizerStrength: number
  /** Density linear mixing factor alpha in [0.15, 0.7] */
  mixingAlpha?: number
  /** Number of SCF iterations */
  maxIterations?: number
}

export interface KsIterationTrace {
  step: number
  energyHa: number
  densityResidualL1: number
}

export interface KsScfResult {
  converged: boolean
  finalResidualL1: number
  finalEnergyHa: number
  lowestEigenvalueHa: number
  electronNorm: number
  gridX: number[]
  finalDensity: number[]
  referenceDensity: number[]
  vEffFinal: number[]
  trace: KsIterationTrace[]
}

/**
 * Cyclic symmetric Jacobi eigensolver returning lowest eigenvalue and normalized eigenvector.
 */
function jacobiLowestEigenpair(mat: number[][], dx: number, maxSweeps = 25): {
  eigenvalue: number
  eigenvector: number[]
} {
  const n = mat.length
  const a = mat.map((row) => [...row])
  const v: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  )

  for (let sweep = 0; sweep < maxSweeps; sweep += 1) {
    let maxOff = 0
    for (let p = 0; p < n - 1; p += 1) {
      for (let q = p + 1; q < n; q += 1) {
        const apq = a[p][q]
        const absApq = Math.abs(apq)
        if (absApq > maxOff) maxOff = absApq
        if (absApq < 1e-13) continue

        const app = a[p][p]
        const aqq = a[q][q]
        const tau = (aqq - app) / (2 * apq)
        const t =
          tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau))
        const c = 1 / Math.sqrt(1 + t * t)
        const s = t * c

        a[p][p] = app - t * apq
        a[q][q] = aqq + t * apq
        a[p][q] = 0
        a[q][p] = 0

        for (let r = 0; r < n; r += 1) {
          if (r !== p && r !== q) {
            const arp = a[r][p]
            const arq = a[r][q]
            a[r][p] = c * arp - s * arq
            a[p][r] = a[r][p]
            a[r][q] = s * arp + c * arq
            a[q][r] = a[r][q]
          }
        }
        for (let r = 0; r < n; r += 1) {
          const vrp = v[r][p]
          const vrq = v[r][q]
          v[r][p] = c * vrp - s * vrq
          v[r][q] = s * vrp + c * vrq
        }
      }
    }
    if (maxOff < 1e-11) break
  }

  let bestIdx = 0
  for (let i = 1; i < n; i += 1) {
    if (a[i][i] < a[bestIdx][bestIdx]) {
      bestIdx = i
    }
  }
  const rawVec = v.map((row) => row[bestIdx])
  const norm = Math.sqrt(rawVec.reduce((acc, val) => acc + val * val * dx, 0))
  return {
    eigenvalue: a[bestIdx][bestIdx],
    eigenvector: rawVec.map((val) => val / Math.max(1e-15, norm)),
  }
}

function runSingleKsTrajectory(
  gridX: number[],
  dx: number,
  wellDepth: number,
  noiseAmp: number,
  ksReg: number,
  alpha: number,
  maxIter: number,
): {
  finalDensity: number[]
  vEffFinal: number[]
  lowestEigenvalueHa: number
  finalEnergyHa: number
  trace: KsIterationTrace[]
} {
  const nPts = gridX.length
  const vIon = gridX.map((x) => -wellDepth / Math.sqrt(x * x + 1.0))
  // Initial normalized Gaussian guess for 2 electrons
  const rawInit = gridX.map((x) => Math.exp(-(x * x) / 1.6))
  const initInt = rawInit.reduce((s, val) => s + val * dx, 0)
  let density = rawInit.map((val) => (2 * val) / initInt)

  const invDx2 = 1 / (dx * dx)
  const softA2 = 1.0
  // KS regularizer (Li et al. [106], Fig. 3) penalizes unconverged trajectory noise, smoothing delta E_ML / delta n
  const effectiveNoise = noiseAmp * Math.pow(1 - ksReg, 1.5)

  const trace: KsIterationTrace[] = []
  let lastEigen = 0
  let lastVEff = [...vIon]
  let lastEnergy = 0

  for (let iter = 1; iter <= maxIter; iter += 1) {
    // Soft-Coulomb Hartree potential V_H(x) and simple 1D exchange potential
    const vH = new Array<number>(nPts).fill(0)
    const vXc = new Array<number>(nPts).fill(0)
    let eH = 0
    let eXc = 0
    let intNVxc = 0

    for (let i = 0; i < nPts; i += 1) {
      let vhVal = 0
      for (let j = 0; j < nPts; j += 1) {
        const dist = Math.sqrt((gridX[i] - gridX[j]) * (gridX[i] - gridX[j]) + softA2)
        vhVal += (density[j] * dx) / dist
      }
      vH[i] = vhVal
      eH += 0.5 * density[i] * vhVal * dx

      // 1D exchange-like negative local potential + density-dependent derivative noise (delta E_ML / delta n)
      const baseVxc = -0.35 * Math.pow(Math.max(0, density[i]), 1 / 3)
      // Deterministic high-Lipschitz oscillatory derivative perturbation (models unregularized delta E_ML / delta n)
      const leftN = density[Math.max(0, i - 1)]
      const rightN = density[Math.min(nPts - 1, i + 1)]
      const dNdx = (rightN - leftN) / (2 * dx)
      const jitter =
        effectiveNoise *
        Math.sin(6.5 * gridX[i] + 9.0 * dNdx + 4.5 * density[i]) *
        Math.exp(-(gridX[i] * gridX[i]) / 5.5)

      vXc[i] = baseVxc + jitter
      eXc += -0.2625 * Math.pow(Math.max(0, density[i]), 4 / 3) * dx
      intNVxc += density[i] * vXc[i] * dx
    }

    const vEff = gridX.map((_, i) => vIon[i] + vH[i] + vXc[i])
    const ham = Array.from({ length: nPts }, (_, i) =>
      Array.from({ length: nPts }, (__, j) => {
        if (i === j) return invDx2 + vEff[i]
        if (Math.abs(i - j) === 1) return -0.5 * invDx2
        return 0
      }),
    )

    const { eigenvalue, eigenvector } = jacobiLowestEigenpair(ham, dx)
    const nOut = eigenvector.map((psi) => 2 * psi * psi)
    const residualL1 = nOut.reduce((acc, val, idx) => acc + Math.abs(val - density[idx]) * dx, 0)

    // Eq. (14) Kohn-Sham total energy for 2 spin-paired electrons in lowest orbital: 2 * eps_0 - E_H + E_xc - int n V_xc
    const eGs = 2 * eigenvalue - eH + eXc - intNVxc

    trace.push({
      step: iter,
      energyHa: eGs,
      densityResidualL1: residualL1,
    })

    lastEigen = eigenvalue
    lastVEff = vEff
    lastEnergy = eGs

    density = density.map((val, idx) => (1 - alpha) * val + alpha * nOut[idx])
  }

  return {
    finalDensity: density,
    vEffFinal: lastVEff,
    lowestEigenvalueHa: lastEigen,
    finalEnergyHa: lastEnergy,
    trace,
  }
}

export function runKsRegularizerSimulation(input: KsScfInput): KsScfResult {
  const nPts = input.gridPoints ?? 21
  const L = 4.0
  const dx = (2 * L) / (nPts - 1)
  const gridX = Array.from({ length: nPts }, (_, i) => -L + i * dx)
  const wellDepth = input.wellDepth ?? 2.4
  const noiseAmp = Math.max(0, Math.min(1.5, input.derivativeNoiseAmp))
  const ksReg = Math.max(0, Math.min(1, input.ksRegularizerStrength))
  const alpha = Math.max(0.15, Math.min(0.7, input.mixingAlpha ?? 0.45))
  const maxIter = Math.max(5, Math.min(30, input.maxIterations ?? 16))

  const run = runSingleKsTrajectory(gridX, dx, wellDepth, noiseAmp, ksReg, alpha, maxIter)
  const refRun = runSingleKsTrajectory(gridX, dx, wellDepth, 0, 1, 0.5, 22)

  const electronNorm = run.finalDensity.reduce((acc, val) => acc + val * dx, 0)
  const finalResidualL1 = run.trace[run.trace.length - 1]?.densityResidualL1 ?? 1

  return {
    converged: finalResidualL1 < 1e-2,
    finalResidualL1,
    finalEnergyHa: run.finalEnergyHa,
    lowestEigenvalueHa: run.lowestEigenvalueHa,
    electronNorm,
    gridX,
    finalDensity: run.finalDensity,
    referenceDensity: refRun.finalDensity,
    vEffFinal: run.vEffFinal,
    trace: run.trace,
  }
}

/* -------------------------------------------------------------------------- */
/* 6. Verbatim Table Checksums & Comparisons (Tables 1 & 2)                   */
/* -------------------------------------------------------------------------- */

export function computePcNnImprovements(
  molScanMae: number,
  molPcNnMae: number,
  solidScanMae: number,
  solidPcNnMae: number,
) {
  return {
    moleculeImprovementPct: ((molScanMae - molPcNnMae) / molScanMae) * 100,
    solidImprovementPct: ((solidScanMae - solidPcNnMae) / solidScanMae) * 100,
  }
}
