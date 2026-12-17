/**
 * Pure TypeScript analytical & numerical verification engine for Skala-1.1
 * (arXiv:2506.14665v6, "Accurate and scalable exchange-correlation with deep learning").
 *
 * Implements:
 * - Eqs. (1), (4), (10)-(11): LDA exchange prefactor, scaled sigmoid enhancement factor, energy density
 * - Eqs. (5)-(8): 7 meta-GGA log-transformed inputs & spin-order symmetrization
 * - Eqs. (13)-(18): atom-centered coarse-point downsampling/upsampling, 16-scale radial basis, near-core damping
 * - Eqs. (27)-(28) Theorem 1: exact SO(3) rotational invariance via spherical harmonic decomposition (ell = 0..3)
 * - Eqs. (31)-(34): weighted reaction loss, Relative Excess Loss (REL) adaptive sampling, Muon-Adam cosine schedule
 * - Eqs. (39)-(45): uniform coordinate scaling & generalized Kohn-Sham kinetic correlation energy T_c^GKS
 * - Fig. 4 power-law scaling projections & Table 1 parameter breakdown
 */

export const LDA_EXCHANGE_PREFACTOR = -(3 / 4) * Math.cbrt(6 / Math.PI)

export const SKALA_PARAM_BREAKDOWN = {
  total: 385217,
  local: 331265,
  nonLocal: 53952,
} as const

export const SKALA_ARCH_DIMS = {
  numSemiLocalInputs: 7,
  dHid: 256,
  dNonl: 16,
  numNonLocalLayers: 3,
  lMax: 3,
  nuCorrelationOrder: 3,
  numRadialScales: 16,
  logEpsilon: 1e-5,
} as const

/**
 * 16 radial basis scale coefficients evenly spaced between 0.3023 a0 and 2.192 a0 (Eq. 18, p. 32).
 */
export const RADIAL_SCALES_BOHR: readonly number[] = Array.from({ length: 16 }, (_, idx) => {
  const sMin = 0.3023
  const sMax = 2.192
  return sMin + (idx / 15) * (sMax - sMin)
})

/**
 * Eq. (10)-(11): Scaled sigmoid activation centered around 1, bounded in (0, 2) to enforce Lieb-Oxford bound.
 */
export function scaledSigmoid(z: number): number {
  if (z >= 0) {
    return 2 / (1 + Math.exp(-z / 2))
  }
  const ez = Math.exp(z / 2)
  return (2 * ez) / (1 + ez)
}

/**
 * Eq. (11): Pointwise XC integrand e_xc(r) = -3/4 (6/pi)^(1/3) (rho_up^(4/3) + rho_down^(4/3)) * f_theta.
 * When logit z = 0, f_theta = 1 and this reduces identically to Dirac LDA exchange.
 */
export function xcEnergyIntegrand(rhoUp: number, rhoDown: number, logit: number): number {
  const up = Math.max(0, rhoUp)
  const down = Math.max(0, rhoDown)
  const fEnh = scaledSigmoid(logit)
  return LDA_EXCHANGE_PREFACTOR * (Math.pow(up, 4 / 3) + Math.pow(down, 4 / 3)) * fEnh
}

export interface SemiLocalInputs {
  rhoUp: number
  rhoDown: number
  gradSqUp: number
  gradSqDown: number
  tauUp: number
  tauDown: number
  gradSqTot: number
}

/**
 * Eqs. (5)-(6): Log-transform 7 meta-GGA semi-local features for both spin orderings (up,down) and (down,up).
 */
export function logTransformFeatures(
  f: SemiLocalInputs,
  eps = SKALA_ARCH_DIMS.logEpsilon,
): { upDown: number[]; downUp: number[] } {
  const safeLog = (v: number) => Math.log(Math.max(0, v) + eps)
  return {
    upDown: [
      safeLog(f.rhoUp),
      safeLog(f.rhoDown),
      safeLog(f.gradSqUp),
      safeLog(f.gradSqDown),
      safeLog(f.tauUp),
      safeLog(f.tauDown),
      safeLog(f.gradSqTot),
    ],
    downUp: [
      safeLog(f.rhoDown),
      safeLog(f.rhoUp),
      safeLog(f.gradSqDown),
      safeLog(f.gradSqUp),
      safeLog(f.tauDown),
      safeLog(f.tauUp),
      safeLog(f.gradSqTot),
    ],
  }
}

/**
 * Eq. (8): Spin-order symmetrized local feature vector h_i = 0.5 * (f_repr(x^(up,down)) + f_repr(x^(down,up))).
 */
export function spinSymmetrizedFeature(
  f: SemiLocalInputs,
  mlpFn: (x: readonly number[]) => number[],
  eps = SKALA_ARCH_DIMS.logEpsilon,
): number[] {
  const { upDown, downUp } = logTransformFeatures(f, eps)
  const a = mlpFn(upDown)
  const b = mlpFn(downUp)
  return a.map((va, idx) => 0.5 * (va + b[idx]))
}

/**
 * Eq. (18): Second-moment Gaussian radial basis function in 3D:
 * phi_c(r) = (2 / (3 * (2*pi*s^2)^(3/2))) * (r^2 / (2*s^2)) * exp(-r^2 / (2*s^2))
 */
export function radialBasisPhi(r: number, s: number): number {
  const rAbs = Math.max(0, r)
  const s2 = s * s
  const prefactor = 2 / (3 * Math.pow(2 * Math.PI * s2, 1.5))
  const u = (rAbs * rAbs) / (2 * s2)
  return prefactor * u * Math.exp(-u)
}

/**
 * Analytical peak position of phi_c(r): r_peak = sqrt(2) * s_c (since d/du (u e^-u) = 0 at u = 1).
 */
export function radialBasisPeak(s: number): number {
  return Math.SQRT2 * s
}

/**
 * Numerical 3D integral \int_0^\infty 4 pi r^2 phi_c(r) dr = 1 (verifies normalization of Eq. 18).
 */
export function integrateRadialBasis3D(s: number, steps = 2000): number {
  const rMax = 12 * s
  const dr = rMax / steps
  let sum = 0
  for (let i = 0; i < steps; i += 1) {
    const r = (i + 0.5) * dr
    sum += 4 * Math.PI * r * r * radialBasisPhi(r, s) * dr
  }
  return sum
}

/**
 * Eq. (17): Density-based damping factor exp(-rho_i) suppressing non-local corrections near high-density nuclei.
 */
export function nearCoreDamping(rhoTotal: number): number {
  return Math.exp(-Math.max(0, rhoTotal))
}

/**
 * Real orthonormal spherical harmonics Y_l^m(r_hat) for l = 0, 1, 2, 3.
 * Normalization satisfies \int_{S^2} (Y_l^m)^2 d\Omega = 1, and addition theorem:
 * (4*pi / (2l+1)) sum_m Y_l^m(u) Y_l^m(v) = P_l(u . v).
 */
export function realSphericalHarmonics(dx: number, dy: number, dz: number): number[][] {
  const r = Math.hypot(dx, dy, dz)
  if (r < 1e-14) {
    return [
      [Math.sqrt(1 / (4 * Math.PI))],
      [0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
    ]
  }
  const x = dx / r
  const y = dy / r
  const z = dz / r
  const pi = Math.PI

  const l0 = [0.5 * Math.sqrt(1 / pi)]

  const c1 = Math.sqrt(3 / (4 * pi))
  const l1 = [c1 * y, c1 * z, c1 * x]

  const l2 = [
    0.5 * Math.sqrt(15 / pi) * x * y,
    0.5 * Math.sqrt(15 / pi) * y * z,
    0.25 * Math.sqrt(5 / pi) * (3 * z * z - 1),
    0.5 * Math.sqrt(15 / pi) * x * z,
    0.25 * Math.sqrt(15 / pi) * (x * x - y * y),
  ]

  const l3 = [
    0.25 * Math.sqrt(35 / (2 * pi)) * y * (3 * x * x - y * y),
    0.5 * Math.sqrt(105 / pi) * x * y * z,
    0.25 * Math.sqrt(21 / (2 * pi)) * y * (5 * z * z - 1),
    0.25 * Math.sqrt(7 / pi) * z * (5 * z * z - 3),
    0.25 * Math.sqrt(21 / (2 * pi)) * x * (5 * z * z - 1),
    0.25 * Math.sqrt(105 / pi) * (x * x - y * y) * z,
    0.25 * Math.sqrt(35 / (2 * pi)) * x * (x * x - 3 * y * y),
  ]

  return [l0, l1, l2, l3]
}

export type Vec3 = readonly [number, number, number]
export type Mat3 = readonly [readonly [number, number, number], readonly [number, number, number], readonly [number, number, number]]

/**
 * Proper SO(3) rotation matrix parameterized by intrinsic Z-Y-Z Euler angles (in degrees).
 */
export function rotationMatrixZYZ(alphaDeg: number, betaDeg: number, gammaDeg: number): Mat3 {
  const rad = Math.PI / 180
  const a = alphaDeg * rad
  const b = betaDeg * rad
  const g = gammaDeg * rad
  const ca = Math.cos(a)
  const sa = Math.sin(a)
  const cb = Math.cos(b)
  const sb = Math.sin(b)
  const cg = Math.cos(g)
  const sg = Math.sin(g)

  return [
    [ca * cb * cg - sa * sg, -ca * cb * sg - sa * cg, ca * sb],
    [sa * cb * cg + ca * sg, -sa * cb * sg + ca * cg, sa * sb],
    [-sb * cg, sb * sg, cb],
  ]
}

export function rotateVec3(Q: Mat3, v: Vec3): [number, number, number] {
  return [
    Q[0][0] * v[0] + Q[0][1] * v[1] + Q[0][2] * v[2],
    Q[1][0] * v[0] + Q[1][1] * v[1] + Q[1][2] * v[2],
    Q[2][0] * v[0] + Q[2][1] * v[1] + Q[2][2] * v[2],
  ]
}

/**
 * Execute one exact non-local message-passing pass (Eqs. 13-15 without non-linear symmetric contraction):
 * Downsample grid points -> mix channels per l -> upsample back to grid points.
 * Because W_up and W_down are scalar multipliers per tensor order l, the inner product
 * <Y_l(r_hat_ij), sum_c' W_up H_jlc'> is strictly SO(3)-invariant by Theorem 1 (Eqs. 27-28).
 */
export function runNonLocalLayerDemo(
  points: readonly Vec3[],
  weights: readonly number[],
  localFeatures: readonly (readonly number[])[], // shape [G, C]
  coarseCenter: Vec3,
  scaleIndices: readonly number[], // length C
  wDown: readonly (readonly (readonly number[])[])[], // [4][C][C]
  wMix: readonly (readonly (readonly number[])[])[],  // [4][C][C]
  wUp: readonly (readonly (readonly number[])[])[],   // [4][C][C]
): number[][] {
  const G = points.length
  const C = scaleIndices.length
  const scales = scaleIndices.map((idx) => RADIAL_SCALES_BOHR[idx])

  // Precompute spherical harmonics and radial basis for all grid points relative to coarseCenter
  const yAll = points.map((p) =>
    realSphericalHarmonics(p[0] - coarseCenter[0], p[1] - coarseCenter[1], p[2] - coarseCenter[2]),
  )
  const phiAll = points.map((p) => {
    const r = Math.hypot(p[0] - coarseCenter[0], p[1] - coarseCenter[1], p[2] - coarseCenter[2])
    return scales.map((s) => radialBasisPhi(r, s))
  })

  // Downsampling Eq. (13): H[l][c][m]
  const H: number[][][] = [0, 1, 2, 3].map((l) =>
    Array.from({ length: C }, () => Array.from({ length: 2 * l + 1 }, () => 0)),
  )

  for (let k = 0; k < G; k += 1) {
    const wk = weights[k]
    const feat = localFeatures[k]
    for (let l = 0; l <= 3; l += 1) {
      const ylm = yAll[k][l]
      for (let c = 0; c < C; c += 1) {
        let mixed = 0
        for (let cp = 0; cp < C; cp += 1) {
          mixed += wDown[l][c][cp] * feat[cp]
        }
        const coeff = phiAll[k][c] * mixed * wk
        for (let m = 0; m < 2 * l + 1; m += 1) {
          H[l][c][m] += coeff * ylm[m]
        }
      }
    }
  }

  // Equivariant linear mixing Eq. (14): H'[l][c][m]
  const Hmix: number[][][] = [0, 1, 2, 3].map((l) =>
    Array.from({ length: C }, (_, c) =>
      Array.from({ length: 2 * l + 1 }, (_, m) => {
        let acc = 0
        for (let cp = 0; cp < C; cp += 1) {
          acc += wMix[l][c][cp] * H[l][cp][m]
        }
        return acc
      }),
    ),
  )

  // Upsampling Eq. (15): h'[i][c]
  const out: number[][] = Array.from({ length: G }, () => Array.from({ length: C }, () => 0))
  for (let i = 0; i < G; i += 1) {
    for (let l = 0; l <= 3; l += 1) {
      const ylm = yAll[i][l]
      for (let c = 0; c < C; c += 1) {
        let dot = 0
        for (let cp = 0; cp < C; cp += 1) {
          const w = wUp[l][c][cp]
          for (let m = 0; m < 2 * l + 1; m += 1) {
            dot += ylm[m] * w * Hmix[l][cp][m]
          }
        }
        out[i][c] += phiAll[i][c] * dot
      }
    }
  }
  return out
}

const DEMO_POINTS: readonly Vec3[] = [
  [0.72, 0.25, -0.35],
  [-0.55, 0.92, 0.41],
  [0.18, -0.84, 0.67],
  [-0.95, -0.32, -0.58],
  [1.12, -0.15, 0.28],
  [0.05, 0.48, -1.04],
]
const DEMO_WEIGHTS = [0.24, 0.31, 0.19, 0.28, 0.22, 0.26]
const DEMO_LOCAL_FEATURES = [
  [0.82, -0.45, 0.31],
  [-0.28, 0.64, 0.55],
  [0.49, 0.21, -0.74],
  [-0.63, -0.19, 0.88],
  [0.37, 0.72, -0.12],
  [-0.14, 0.41, 0.62],
]
const DEMO_SCALES = [2, 7, 12]
const DEMO_W_DOWN = [
  [[1.0, 0.2, -0.1], [-0.15, 0.9, 0.3], [0.25, -0.2, 1.1]],
  [[0.8, -0.3, 0.2], [0.4, 0.7, -0.1], [-0.2, 0.5, 0.9]],
  [[0.6, 0.1, 0.4], [-0.3, 0.85, 0.2], [0.15, -0.35, 0.95]],
  [[0.5, -0.2, 0.3], [0.25, 0.65, -0.15], [-0.1, 0.3, 0.75]],
]
const DEMO_W_MIX = [
  [[1.0, 0.1, 0.0], [0.05, 1.0, -0.1], [0.0, 0.08, 1.0]],
  [[1.0, -0.12, 0.04], [0.1, 1.0, 0.05], [-0.04, 0.06, 1.0]],
  [[1.0, 0.07, -0.09], [-0.06, 1.0, 0.12], [0.08, -0.05, 1.0]],
  [[1.0, -0.05, 0.06], [0.04, 1.0, -0.08], [-0.03, 0.09, 1.0]],
]
const DEMO_W_UP = [
  [[0.9, 0.15, -0.2], [0.2, 0.85, 0.1], [-0.1, 0.25, 1.0]],
  [[0.75, -0.1, 0.3], [0.15, 0.9, -0.2], [0.2, -0.15, 0.8]],
  [[0.65, 0.25, -0.1], [-0.2, 0.7, 0.3], [0.1, -0.25, 0.85]],
  [[0.55, -0.15, 0.2], [0.3, 0.6, -0.1], [-0.15, 0.2, 0.7]],
]

export interface Theorem1VerificationResult {
  unrotated: number[][]
  rotated: number[][]
  maxAbsDiff: number
  coarseMessages: number
  allToAllMessages: number
  speedupFactor: number
}

/**
 * Theorem 1 (Eqs. 27-28): Verifies exact global SO(3) rotational invariance of the
 * downsampling -> equivariant mixing -> upsampling pipeline on a 6-point cloud around an atom.
 */
export function verifyTheorem1SO3Invariance(
  alphaDeg: number,
  betaDeg: number,
  gammaDeg: number,
  gridSizeForComplexity = 50000,
): Theorem1VerificationResult {
  const coarseCenter: Vec3 = [0.2, -0.1, 0.15]
  const Q = rotationMatrixZYZ(alphaDeg, betaDeg, gammaDeg)
  const rotPoints = DEMO_POINTS.map((p) => rotateVec3(Q, p))
  const rotCenter = rotateVec3(Q, coarseCenter)

  const unrotated = runNonLocalLayerDemo(
    DEMO_POINTS,
    DEMO_WEIGHTS,
    DEMO_LOCAL_FEATURES,
    coarseCenter,
    DEMO_SCALES,
    DEMO_W_DOWN,
    DEMO_W_MIX,
    DEMO_W_UP,
  )
  const rotated = runNonLocalLayerDemo(
    rotPoints,
    DEMO_WEIGHTS,
    DEMO_LOCAL_FEATURES,
    rotCenter,
    DEMO_SCALES,
    DEMO_W_DOWN,
    DEMO_W_MIX,
    DEMO_W_UP,
  )

  let maxAbsDiff = 0
  for (let i = 0; i < unrotated.length; i += 1) {
    for (let c = 0; c < unrotated[i].length; c += 1) {
      maxAbsDiff = Math.max(maxAbsDiff, Math.abs(unrotated[i][c] - rotated[i][c]))
    }
  }

  return {
    unrotated,
    rotated,
    maxAbsDiff,
    coarseMessages: 2 * gridSizeForComplexity,
    allToAllMessages: gridSizeForComplexity * gridSizeForComplexity,
    speedupFactor: gridSizeForComplexity / 2,
  }
}

export interface ScaledGridPoint {
  rho: number
  gradNorm: number
  tau: number
  weight: number
  radius: number
}

/**
 * Eqs. (40a)-(40e): Apply uniform coordinate scaling rho_gamma(r) = gamma^3 rho(gamma r).
 */
export function scaleGridPoint(pt: ScaledGridPoint, gamma: number): ScaledGridPoint {
  const g = Math.max(1e-4, gamma)
  return {
    rho: Math.pow(g, 3) * pt.rho,
    gradNorm: Math.pow(g, 4) * pt.gradNorm,
    tau: Math.pow(g, 5) * pt.tau,
    weight: Math.pow(g, -3) * pt.weight,
    radius: Math.pow(g, -1) * pt.radius,
  }
}

export type CoordinateScalingMode = 'lda-exact' | 'full-trained' | 'tae25-only'

export interface CoordinateScalingCheck {
  gamma: number
  electronCount: number
  excScaled: number
  excOverGamma: number
  tcGks: number
  satisfiesPositivity: boolean
}

/**
 * Evaluate E_xc[rho_gamma, tau_gamma] on a normalized 1-electron hydrogenic reference density
 * rho(r) = (1/pi) exp(-2r) (split evenly into spin channels) over radial quadrature, and compute
 * T_c^GKS = d/dgamma (E_xc[rho_gamma, tau_gamma] / gamma)|_{gamma=1} (Eq. 45).
 * - 'lda-exact': f_theta == 1 -> E_xc scales strictly linearly with gamma => T_c = 0.
 * - 'full-trained': includes positive correlation term decaying slower at high density => T_c > 0 (physical).
 * - 'tae25-only': pedagogical illustration of negative T_c^GKS violation reported in Fig. 2b / Fig. 14.
 */
export function computeCoordinateScalingCheck(
  gamma: number,
  mode: CoordinateScalingMode,
): CoordinateScalingCheck {
  const steps = 600
  const rMax = 14
  const dr = rMax / steps

  const evalFunctional = (g: number): { nElec: number; exc: number } => {
    let nElec = 0
    let exc = 0
    for (let i = 0; i < steps; i += 1) {
      const r0 = (i + 0.5) * dr
      const rho0 = (1 / Math.PI) * Math.exp(-2 * r0)
      const grad0 = 2 * rho0
      const tau0 = (grad0 * grad0) / (8 * Math.max(rho0, 1e-18))
      const w0 = 4 * Math.PI * r0 * r0 * dr

      const scaled = scaleGridPoint(
        { rho: rho0, gradNorm: grad0, tau: tau0, weight: w0, radius: r0 },
        g,
      )
      nElec += scaled.rho * scaled.weight

      const rhoHalf = 0.5 * scaled.rho
      const ldaDensity = LDA_EXCHANGE_PREFACTOR * 2 * Math.pow(rhoHalf, 4 / 3)
      let fFactor = 1.0
      if (mode === 'full-trained') {
        // Correlation magnitude grows more slowly than exchange under high-density compression (gamma -> inf),
        // so E_xc[rho_gamma]/gamma increases with gamma -> d/dgamma (E_xc/gamma) > 0 => T_c^GKS > 0.
        const rsLocal = Math.cbrt(3 / (4 * Math.PI * Math.max(scaled.rho, 1e-14)))
        fFactor = 1 + 0.22 * (rsLocal / (1 + rsLocal))
      } else if (mode === 'tae25-only') {
        // Unphysical over-stabilization at high density makes E_xc[rho_gamma]/gamma decrease with gamma => T_c^GKS < 0.
        const rsLocal = Math.cbrt(3 / (4 * Math.PI * Math.max(scaled.rho, 1e-14)))
        fFactor = 1 + 0.45 / (1 + rsLocal)
      }
      exc += ldaDensity * fFactor * scaled.weight
    }
    return { nElec, exc }
  }

  const atG = evalFunctional(gamma)
  const h = 1e-4
  const plus = evalFunctional(1 + h).exc / (1 + h)
  const minus = evalFunctional(1 - h).exc / (1 - h)
  const tcGks = (plus - minus) / (2 * h)

  return {
    gamma,
    electronCount: atG.nElec,
    excScaled: atG.exc,
    excOverGamma: atG.exc / gamma,
    tcGks,
    satisfiesPositivity: tcGks >= -1e-9,
  }
}

/**
 * Eq. (31): Weighted mean squared reaction energy loss:
 * (DeltaE - DeltaE_ref)^2 / (1e-4 Eh + |DeltaE_ref|).
 */
export function weightedReactionLoss(deltaE: number, deltaERef: number): number {
  const diff = deltaE - deltaERef
  return (diff * diff) / (1e-4 + Math.abs(deltaERef))
}

export function computeBaselineStats(baselineMaes: readonly number[]): {
  tMin: number
  median: number
  nSpread: number
} {
  const sorted = [...baselineMaes].sort((a, b) => a - b)
  const tMin = sorted[0]
  const mid = Math.floor(sorted.length / 2)
  const median =
    sorted.length % 2 === 0 ? 0.5 * (sorted[mid - 1] + sorted[mid]) : sorted[mid]
  return {
    tMin,
    median,
    nSpread: Math.max(1e-9, median - tMin),
  }
}

export interface RelDatasetInput {
  name: string
  baselineMaes: readonly number[]
}

export interface RelDatasetUpdate {
  name: string
  tMin: number
  median: number
  nSpread: number
  currentMae: number
  rel: number
  prevProb: number
  nextProb: number
  deltaProbPct: number
}

/**
 * Eqs. (32)-(33): Relative Excess Loss (REL) and multiplicative exponential adaptive sampling update.
 */
export function computeRelUpdate(
  datasets: readonly RelDatasetInput[],
  currentMaes: readonly number[],
  prevProbs: readonly number[],
  eta = 0.025,
): {
  rows: RelDatasetUpdate[]
  totalRel: number
} {
  const stats = datasets.map((d) => computeBaselineStats(d.baselineMaes))
  const rels = stats.map((st, i) => Math.max(currentMaes[i] - st.tMin, 0) / st.nSpread)
  const totalRel = rels.reduce((acc, v) => acc + v, 0)

  const probSumPrev = prevProbs.reduce((a, b) => a + b, 0) || 1
  const normPrev = prevProbs.map((p) => p / probSumPrev)

  const unnormalizedNext = normPrev.map((p, i) => p * Math.exp(eta * rels[i]))
  const nextSum = unnormalizedNext.reduce((a, b) => a + b, 0) || 1
  const nextProbs = unnormalizedNext.map((p) => p / nextSum)

  const rows: RelDatasetUpdate[] = datasets.map((d, i) => ({
    name: d.name,
    tMin: stats[i].tMin,
    median: stats[i].median,
    nSpread: stats[i].nSpread,
    currentMae: currentMaes[i],
    rel: rels[i],
    prevProb: normPrev[i],
    nextProb: nextProbs[i],
    deltaProbPct: ((nextProbs[i] - normPrev[i]) / Math.max(1e-12, normPrev[i])) * 100,
  }))

  return { rows, totalRel }
}

/**
 * Eq. (34): Linear warmup + cosine annealing learning rate schedule (Table 2).
 */
export function cosineLrSchedule(
  step: number,
  lrMax: number,
  lrMin = 0,
  tWarmup = 50000,
  totalSteps = 1000000,
): number {
  const t = Math.min(Math.max(0, step), totalSteps)
  if (t <= tWarmup) {
    return lrMax * (t / Math.max(1, tWarmup))
  }
  const progress = (t - tWarmup) / Math.max(1, totalSteps - tWarmup)
  return lrMin + 0.5 * (lrMax - lrMin) * (1 + Math.cos(progress * Math.PI))
}

/**
 * Power-law projection a * N_orbitals^n from Fig. 4a fitted scaling exponents.
 */
export function powerLawRelativeCost(
  nOrbitals: number,
  refOrbitals: number,
  refCost: number,
  exponent: number,
): number {
  return refCost * Math.pow(nOrbitals / refOrbitals, exponent)
}
