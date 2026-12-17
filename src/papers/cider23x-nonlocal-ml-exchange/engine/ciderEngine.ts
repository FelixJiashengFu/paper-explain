/**
 * Pure TypeScript analytical & numerical verification engine for CIDER23X
 * (arXiv:2303.00682v4, "Nonlocal Machine-Learned Exchange Functional for Molecules and Solids").
 *
 * Implements:
 * - Eqs. (1), (5), (6), (7): Spin-scaling relation, Dirac LDA exchange density, uniform scaling E_x[n_lambda] = lambda E_x[n]
 * - Eqs. (9), (11)-(12): Reduced density gradient s, von Weizsacker & UEG kinetic energies (tau_W, tau_0), iso-orbital alpha
 * - Eqs. (18)-(23) & (A9)-(A12): S1/S2 exponent schemes, NL-GGA/NL-MGGA quadratic-scaling exponents, 3D Gaussian convolution G_i(r1)
 * - Eqs. (44)-(60): Bounded feature vector transformations (gamma = 0.243) and additive squared-exponential GP kernels
 * - Eqs. (61)-(65): Even-tempered auxiliary Gaussian basis q_alpha = q0 * lambda^alpha and overlap projection S_a^{-1} s(a)
 * - Eqs. (A6)-(A8), (101)-(105): Sub-database noise weighting and PBE0(alpha)/CIDER & PW6B95/CIDER surrogate hybrid mixing
 */

export const BECKE_GAMMA = 0.243
export const DIRAC_LDA_PREFACTOR = -(3 / 4) * Math.cbrt(3 / Math.PI)
export const LIEB_OXFORD_UNPOLARIZED_LOCAL_BOUND = 1.804
export const LIEB_OXFORD_UNIVERSAL_BOUND = 2.273

export type CiderModelType = 'SL-GGA' | 'NL-GGA' | 'SL-MGGA' | 'NL-MGGA'
export type ExponentScheme = 'S1' | 'S2'

export interface FeatureExponentConstants {
  scheme: ExponentScheme
  A: number
  D: number
  B0: number
  B1: number
  B2: number
  B3: number
  C0: number
  C1: number
  C2: number
  C3: number
}

/**
 * Eqs. (A9)-(A12): Compute the 8 feature exponent constants {B0..B3, C0..C3}
 * from scheme S1 or S2 and control hyperparameters (A, D).
 */
export function computeFeatureExponentConstants(
  scheme: ExponentScheme,
  A: number,
  D: number,
): FeatureExponentConstants {
  const factor = (6 / (5 * Math.PI)) * Math.pow(6 * Math.PI * Math.PI, 2 / 3)
  let B2: number
  let C2: number
  if (scheme === 'S1') {
    B2 = A
    C2 = (A / 32) * factor
  } else {
    B2 = (A / 16) * factor
    C2 = B2
  }
  const B1 = 0.5 * B2
  const B3 = 2 * B2
  const B0 = (D / A) * B2
  const C1 = 0.5 * C2
  const C3 = 2 * C2
  const C0 = (D / A) * C2
  return { scheme, A, D, B0, B1, B2, B3, C0, C1, C2, C3 }
}

export const NL_MGGA_DTR_CONSTANTS = computeFeatureExponentConstants('S1', 1, 1)
export const NL_GGA_CONSTANTS = computeFeatureExponentConstants('S1', 1, 0.5)

/**
 * Eq. (5): Dirac uniform electron gas exchange energy density e_x^{LDA}(n).
 */
export function diracLdaExchangeDensity(n: number): number {
  const rho = Math.max(0, n)
  return DIRAC_LDA_PREFACTOR * Math.pow(rho, 4 / 3)
}

/**
 * Eq. (1): Exact spin-scaling relation E_x[n_up, n_down] = 0.5*E_x[2 n_up] + 0.5*E_x[2 n_down].
 */
export function spinScaledExchangeEnergy(
  nUp: number,
  nDown: number,
  evalUnpolarizedDensityEx: (nSpinScaled: number) => number,
): number {
  return 0.5 * evalUnpolarizedDensityEx(2 * Math.max(0, nUp)) + 0.5 * evalUnpolarizedDensityEx(2 * Math.max(0, nDown))
}

/**
 * Uniform electron gas kinetic energy density tau_0(n) = (3/10) (3*pi^2)^(2/3) n^(5/3).
 */
export function computeTau0(n: number): number {
  const rho = Math.max(1e-30, n)
  return (3 / 10) * Math.pow(3 * Math.PI * Math.PI, 2 / 3) * Math.pow(rho, 5 / 3)
}

/**
 * Single-orbital von Weizsacker kinetic energy density tau_W = |grad n|^2 / (8 n).
 */
export function computeTauW(n: number, gradNorm: number): number {
  const rho = Math.max(1e-30, n)
  return (gradNorm * gradNorm) / (8 * rho)
}

/**
 * Eq. (9): Scale-invariant reduced density gradient s = |grad n| / (2 (3 pi^2)^(1/3) n^(4/3)).
 */
export function computeReducedGradientS(n: number, gradNorm: number): number {
  const rho = Math.max(1e-30, n)
  return Math.max(0, gradNorm) / (2 * Math.cbrt(3 * Math.PI * Math.PI) * Math.pow(rho, 4 / 3))
}

/**
 * Eq. (11): Scale-invariant iso-orbital indicator alpha = (tau - tau_W) / tau_0.
 */
export function computeIsoOrbitalAlpha(n: number, gradNorm: number, tau: number): number {
  const tau0 = computeTau0(n)
  const tauW = computeTauW(n, gradNorm)
  return Math.max(0, (tau - tauW) / tau0)
}

/**
 * Eqs. (20)-(21): Orbital-independent position-dependent kernel exponent for NL-GGA.
 */
export function exponentNLGGA(n: number, gradNorm: number, B: number, C: number): number {
  const rho = Math.max(1e-30, n)
  const tauWOverTau0 = computeTauW(rho, gradNorm) / computeTau0(rho)
  return Math.PI * Math.pow(rho / 2, 2 / 3) * (B + C * tauWOverTau0)
}

/**
 * Eqs. (22)-(23): Orbital-dependent kinetic-energy kernel exponent for NL-MGGA.
 */
export function exponentNLMGGA(n: number, tau: number, B: number, C: number): number {
  const rho = Math.max(1e-30, n)
  const tauRatioMinus1 = tau / computeTau0(rho) - 1
  return Math.PI * Math.pow(rho / 2, 2 / 3) * (B + C * tauRatioMinus1)
}

/**
 * Eq. (19): Dual-exponent squared-exponential interaction kernel Phi(a, b, r) = exp(-(a + b) r^2).
 */
export function ciderKernelPhi(a: number, b: number, r12: number): number {
  return Math.exp(-(a + b) * r12 * r12)
}

/**
 * UEG test for Eq. (18): evaluates G_i for constant density n0, tau = tau0, |grad n| = 0.
 * Returns both the UEG-consistent normalization (B_i + B_0)^(3/2) giving G_i = 2 identically
 * (required for x_{i+2} = G_i/(2+G_i) - 1/2 = 0 on p. 6) and the verbatim printed prefactor
 * ((B_i + B_0)/2)^(3/2) from Eq. (18) (giving 1/sqrt(2), an algebraic 2^(3/2) discrepancy).
 */
export function evaluateUegNonlocalFeature(
  B0: number,
  Bi: number,
  n0 = 0.25,
): {
  aUeg: number
  bUeg: number
  rawIntegral: number
  gConsistentUEG: number
  gVerbatimPrinted: number
} {
  const aUeg = Math.PI * Math.pow(n0 / 2, 2 / 3) * B0
  const bUeg = Math.PI * Math.pow(n0 / 2, 2 / 3) * Bi
  // Exact 3D Gaussian integral: \int d^3r exp(-(a+b) r^2) n0 = n0 * (pi / (a+b))^(3/2)
  const rawIntegral = n0 * Math.pow(Math.PI / (aUeg + bUeg), 1.5)
  const gConsistentUEG = Math.pow(Bi + B0, 1.5) * rawIntegral
  const gVerbatimPrinted = Math.pow((Bi + B0) / 2, 1.5) * rawIntegral
  return { aUeg, bUeg, rawIntegral, gConsistentUEG, gVerbatimPrinted }
}

export interface AnalyticDensitySpec {
  /** Gaussian orbital decay exponent zeta (a0^-2) */
  zeta: number
  /** Separation R (a0) between the two centers at (0, 0, -R/2) and (0, 0, +R/2); R=0 is atomic limit */
  separationBohr: number
  /** Uniform coordinate scaling factor lambda > 0: n_lambda(r) = lambda^3 n(lambda r) */
  lambda: number
  /** Orbital regime: 1e single-orbital (tau = tau_W, alpha = 0) or mixed-shell (tau = tau_W + c * tau_0) */
  tauPerturbationFactor?: number
}

export interface DensityPointSample {
  n: number
  gradNorm: number
  tau: number
  s: number
  alpha: number
  tauWOverTau0: number
}

/**
 * Evaluate exact density n(r), |grad n(r)|, and kinetic energy density tau(r) for a normalized
 * two-center 1-electron (or perturbed) Gaussian orbital density psi(r) = N (e^{-zeta|r-R1|^2} + e^{-zeta|r-R2|^2}),
 * under uniform coordinate scaling n_lambda(r) = lambda^3 n(lambda r).
 */
export function evaluateTwoCenterDensity(
  x: number,
  y: number,
  z: number,
  spec: AnalyticDensitySpec,
): DensityPointSample {
  const { zeta, separationBohr, lambda, tauPerturbationFactor = 0 } = spec
  const lam = Math.max(1e-4, lambda)
  const rx = lam * x
  const ry = lam * y
  const rz = lam * z
  const halfR = 0.5 * Math.max(0, separationBohr)

  const dz1 = rz - halfR
  const dz2 = rz + halfR
  const r1Sq = rx * rx + ry * ry + dz1 * dz1
  const r2Sq = rx * rx + ry * ry + dz2 * dz2

  // Exact normalization constant so \int |psi(r)|^2 d^3r = 1
  const overlap = Math.exp(-0.5 * zeta * separationBohr * separationBohr)
  const singleInt = Math.pow(Math.PI / (2 * zeta), 1.5)
  const normSq = 1 / (2 * singleInt * (1 + overlap))
  const norm = Math.sqrt(normSq)

  const g1 = Math.exp(-zeta * r1Sq)
  const g2 = Math.exp(-zeta * r2Sq)
  const psi = norm * (g1 + g2)

  // Gradient of unscaled psi wrt unscaled coordinates (rx, ry, rz)
  const dPsiDx = norm * (-2 * zeta * rx) * (g1 + g2)
  const dPsiDy = norm * (-2 * zeta * ry) * (g1 + g2)
  const dPsiDz = norm * (-2 * zeta) * (dz1 * g1 + dz2 * g2)

  const nUnscaled = psi * psi
  const gradNUnscaledX = 2 * psi * dPsiDx
  const gradNUnscaledY = 2 * psi * dPsiDy
  const gradNUnscaledZ = 2 * psi * dPsiDz
  const gradNormUnscaled = Math.hypot(gradNUnscaledX, gradNUnscaledY, gradNUnscaledZ)

  // For single orbital: tau_W = 0.5 * |grad psi|^2 = |grad n|^2 / (8 n)
  const tauWUnscaled = 0.5 * (dPsiDx * dPsiDx + dPsiDy * dPsiDy + dPsiDz * dPsiDz)
  const tau0Unscaled = computeTau0(nUnscaled)
  const tauUnscaled = tauWUnscaled + tauPerturbationFactor * tau0Unscaled

  // Apply uniform scaling n_lambda(r) = lambda^3 n(lambda r), grad -> lambda^4, tau -> lambda^5
  const n = Math.pow(lam, 3) * nUnscaled
  const gradNorm = Math.pow(lam, 4) * gradNormUnscaled
  const tau = Math.pow(lam, 5) * tauUnscaled

  return {
    n,
    gradNorm,
    tau,
    s: computeReducedGradientS(n, gradNorm),
    alpha: computeIsoOrbitalAlpha(n, gradNorm, tau),
    tauWOverTau0: computeTauW(n, gradNorm) / computeTau0(n),
  }
}

/**
 * Gauss-Legendre nodes and weights on [-1, 1] via Newton-Raphson on P_n(x).
 */
export function gaussLegendreNodesWeights(order: number): { nodes: number[]; weights: number[] } {
  const nodes = new Array<number>(order)
  const weights = new Array<number>(order)
  const m = Math.floor((order + 1) / 2)
  for (let i = 0; i < m; i += 1) {
    let x = Math.cos((Math.PI * (i + 0.75)) / (order + 0.5))
    let p1 = 1
    let pp = 0
    for (let iter = 0; iter < 30; iter += 1) {
      p1 = 1
      let p2 = 0
      for (let j = 1; j <= order; j += 1) {
        const p3 = p2
        p2 = p1
        p1 = ((2 * j - 1) * x * p2 - (j - 1) * p3) / j
      }
      pp = (order * (x * p1 - p2)) / (x * x - 1)
      const dx = p1 / pp
      x -= dx
      if (Math.abs(dx) < 1e-14) break
    }
    const w = 2 / ((1 - x * x) * pp * pp)
    nodes[i] = -x
    nodes[order - 1 - i] = x
    weights[i] = w
    weights[order - 1 - i] = w
  }
  return { nodes, weights }
}

const GL16 = gaussLegendreNodesWeights(16)
const GL12 = gaussLegendreNodesWeights(12)

/**
 * Integrate Eq. (18) numerically in 3D spherical coordinates centered at probe r1 = (x1, 0, z1)
 * for an azimuthally symmetric two-center density along the z-axis.
 * Uses the UEG-consistent normalization (B_i + B_0)^(3/2) by default so G_i -> 2 in the UEG limit.
 */
export function computeNonlocalFeatures3D(
  x1: number,
  z1: number,
  spec: AnalyticDensitySpec,
  constants: FeatureExponentConstants,
  useNLMGGAExponents = true,
  useUegConsistentPrefactor = true,
): {
  probe: DensityPointSample
  aProbe: number
  bValues: [number, number, number]
  G: [number, number, number]
  features: [number, number, number, number, number]
} {
  const probe = evaluateTwoCenterDensity(x1, 0, z1, spec)
  const bConst = [constants.B1, constants.B2, constants.B3] as const
  const cConst = [constants.C1, constants.C2, constants.C3] as const

  const evalExponent = (pt: DensityPointSample, B: number, C: number) =>
    useNLMGGAExponents ? exponentNLMGGA(pt.n, pt.tau, B, C) : exponentNLGGA(pt.n, pt.gradNorm, B, C)

  const aProbe = evalExponent(probe, constants.B0, constants.C0)
  const bValues: [number, number, number] = [
    evalExponent(probe, bConst[0], cConst[0]),
    evalExponent(probe, bConst[1], cConst[1]),
    evalExponent(probe, bConst[2], cConst[2]),
  ]

  // Characteristic integration radius scales inversely with sqrt(min exponent) and 1/lambda
  const rMax = Math.max(4.0 / Math.max(0.2, spec.lambda), 6.0 / Math.sqrt(Math.max(0.05, Math.min(...bValues))))

  const integrals = [0, 0, 0]
  // 3D integral in spherical coordinates (r', cos theta', phi') around r1
  for (let ir = 0; ir < GL16.nodes.length; ir += 1) {
    // Map [-1, 1] -> [0, rMax] with quadratic stretching near r'=0 where Gaussian peaks
    const u = 0.5 * (GL16.nodes[ir] + 1)
    const rPrime = rMax * u * u
    const drDu = 2 * rMax * u * 0.5
    const wr = GL16.weights[ir] * drDu * rPrime * rPrime

    for (let it = 0; it < GL12.nodes.length; it += 1) {
      const cosT = GL12.nodes[it]
      const sinT = Math.sqrt(Math.max(0, 1 - cosT * cosT))
      const wt = GL12.weights[it]

      for (let ip = 0; ip < GL12.nodes.length; ip += 1) {
        const phi = Math.PI * (GL12.nodes[ip] + 1)
        const wp = Math.PI * GL12.weights[ip]

        const x2 = x1 + rPrime * sinT * Math.cos(phi)
        const y2 = rPrime * sinT * Math.sin(phi)
        const z2 = z1 + rPrime * cosT

        const pt2 = evaluateTwoCenterDensity(x2, y2, z2, spec)
        if (pt2.n < 1e-22) continue

        const a2 = evalExponent(pt2, constants.B0, constants.C0)
        const weight3D = wr * wt * wp * pt2.n

        for (let k = 0; k < 3; k += 1) {
          integrals[k] += weight3D * ciderKernelPhi(a2, bValues[k], rPrime)
        }
      }
    }
  }

  const prefactorFactor = useUegConsistentPrefactor ? 1 : Math.pow(0.5, 1.5)
  const G: [number, number, number] = [
    prefactorFactor * Math.pow(bConst[0] + constants.B0, 1.5) * integrals[0],
    prefactorFactor * Math.pow(bConst[1] + constants.B0, 1.5) * integrals[1],
    prefactorFactor * Math.pow(bConst[2] + constants.B0, 1.5) * integrals[2],
  ]

  const features = transformFeatureVector('NL-MGGA', probe.s, probe.alpha, G) as [number, number, number, number, number]
  return { probe, aProbe, bValues, G, features }
}

/**
 * Eqs. (44)-(55): Bounded feature vector transformations mapping UEG (s=0, alpha=1, Gi=2) to x = 0.
 */
export function transformFeatureVector(
  modelType: CiderModelType,
  s: number,
  alpha: number,
  G: readonly [number, number, number] = [2, 2, 2],
): number[] {
  const gs2 = BECKE_GAMMA * s * s
  const x1 = gs2 / (1 + gs2)
  const xAlpha = 2 / (1 + alpha * alpha) - 1
  const xG = G.map((g) => Math.max(0, g) / (2 + Math.max(0, g)) - 0.5)

  if (modelType === 'SL-GGA') return [x1]
  if (modelType === 'SL-MGGA') return [x1, xAlpha]
  if (modelType === 'NL-GGA') return [x1, xG[0], xG[1], xG[2]]
  return [x1, xAlpha, xG[0], xG[1], xG[2]]
}

/**
 * Eq. (60): 1D squared-exponential kernel k_i(x, x') = exp(-0.5 * ((x - x') / l_i)^2).
 */
export function squaredExp1D(x: number, xPrime: number, lengthScale: number): number {
  const diff = (x - xPrime) / Math.max(1e-8, lengthScale)
  return Math.exp(-0.5 * diff * diff)
}

/**
 * Eqs. (56)-(59): Additive Gaussian process covariance kernel k_{Fx}(x, x')
 * matching the four model architectures (SL-GGA, SL-MGGA, NL-GGA, NL-MGGA).
 */
export function evaluateAdditiveKernel(
  modelType: CiderModelType,
  x: readonly number[],
  xPrime: readonly number[],
  sigmaCov: number,
  lengthScales: readonly number[],
): number {
  const k1 = squaredExp1D(x[0], xPrime[0], lengthScales[0] ?? 0.3)
  if (modelType === 'SL-GGA') {
    return sigmaCov * k1
  }
  if (modelType === 'SL-MGGA') {
    const k2 = squaredExp1D(x[1], xPrime[1], lengthScales[1] ?? 0.4)
    return sigmaCov * k1 * k2
  }
  const d = modelType === 'NL-GGA' ? 4 : 5
  let pairSum = 0
  for (let i = 1; i < d; i += 1) {
    const ki = squaredExp1D(x[i], xPrime[i], lengthScales[i] ?? 0.35)
    for (let j = i + 1; j < d; j += 1) {
      const kj = squaredExp1D(x[j], xPrime[j], lengthScales[j] ?? 0.35)
      pairSum += ki * kj
    }
  }
  return sigmaCov * k1 * pairSum
}

/**
 * Eq. (62): Even-tempered interpolation grid q_alpha = q0 * lambda^alpha up to qMax.
 */
export function buildEvenTemperedGrid(q0: number, lambda: number, qMax: number): number[] {
  const lam = Math.max(1.05, lambda)
  const out: number[] = []
  let q = Math.max(1e-6, q0)
  while (q <= qMax * 1.0001 && out.length < 48) {
    out.push(q)
    q *= lam
  }
  return out
}

/**
 * Solve linear system A x = b via Gaussian elimination with partial pivoting.
 */
function solveLinearSystem(A: number[][], b: number[]): number[] {
  const n = b.length
  const M = A.map((row, i) => [...row, b[i]])
  for (let col = 0; col < n; col += 1) {
    let pivotRow = col
    let maxVal = Math.abs(M[col][col])
    for (let r = col + 1; r < n; r += 1) {
      const v = Math.abs(M[r][col])
      if (v > maxVal) {
        maxVal = v
        pivotRow = r
      }
    }
    if (pivotRow !== col) {
      const tmp = M[col]
      M[col] = M[pivotRow]
      M[pivotRow] = tmp
    }
    const diag = M[col][col]
    if (Math.abs(diag) < 1e-18) continue
    for (let r = col + 1; r < n; r += 1) {
      const factor = M[r][col] / diag
      for (let c = col; c <= n; c += 1) {
        M[r][c] -= factor * M[col][c]
      }
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let i = n - 1; i >= 0; i -= 1) {
    let sum = M[i][n]
    for (let j = i + 1; j < n; j += 1) {
      sum -= M[i][j] * x[j]
    }
    x[i] = Math.abs(M[i][i]) > 1e-18 ? sum / M[i][i] : 0
  }
  return x
}

/**
 * Eqs. (63)-(65): Project exp(-a r^2) onto the even-tempered Gaussian basis {exp(-q_alpha r^2)}
 * by inverting the 3D Gaussian overlap matrix (S_a)_{alpha,beta} = (pi / (q_alpha + q_beta))^(3/2).
 */
export function projectAuxGaussianBasis(a: number, qGrid: readonly number[]): number[] {
  const m = qGrid.length
  const S: number[][] = Array.from({ length: m }, (_, i) =>
    Array.from({ length: m }, (__, j) => Math.pow(Math.PI / (qGrid[i] + qGrid[j]), 1.5)),
  )
  // Tiny Tikhonov ridge only if matrix is near-singular at very small lambda
  for (let i = 0; i < m; i += 1) {
    S[i][i] += 1e-13 * S[i][i]
  }
  const sVec = qGrid.map((q) => Math.pow(Math.PI / (a + q), 1.5))
  return solveLinearSystem(S, sVec)
}

/**
 * Evaluate Eq. (61) kernel expansion accuracy across distance r in [0, rMax]:
 * Phi(a, b, r) vs sum_{alpha,beta} p_alpha^a(a) p_beta^b(b) exp(-(q_alpha + q_beta) r^2).
 */
export function evaluateAuxiliaryKernelExpansion(
  a: number,
  b: number,
  lambda: number,
  q0 = 0.05,
  qMax = 300,
): {
  qGrid: number[]
  pa: number[]
  pb: number[]
  maxAbsError: number
  rmseError: number
  samples: Array<{ r: number; exact: number; approx: number; error: number }>
} {
  const qGrid = buildEvenTemperedGrid(q0, lambda, qMax)
  const pa = projectAuxGaussianBasis(a, qGrid)
  const pb = projectAuxGaussianBasis(b, qGrid)

  const rScale = 2.8 / Math.sqrt(Math.max(0.05, a + b))
  const nSamples = 32
  const samples: Array<{ r: number; exact: number; approx: number; error: number }> = []
  let maxAbsError = 0
  let sumSq = 0

  for (let k = 0; k <= nSamples; k += 1) {
    const r = (k / nSamples) * rScale
    const r2 = r * r
    const exact = Math.exp(-(a + b) * r2)
    let sumA = 0
    for (let i = 0; i < qGrid.length; i += 1) {
      sumA += pa[i] * Math.exp(-qGrid[i] * r2)
    }
    let sumB = 0
    for (let j = 0; j < qGrid.length; j += 1) {
      sumB += pb[j] * Math.exp(-qGrid[j] * r2)
    }
    const approx = sumA * sumB
    const error = approx - exact
    maxAbsError = Math.max(maxAbsError, Math.abs(error))
    sumSq += error * error
    samples.push({ r, exact, approx, error })
  }

  return {
    qGrid,
    pa,
    pb,
    maxAbsError,
    rmseError: Math.sqrt(sumSq / (nSamples + 1)),
    samples,
  }
}

/**
 * Eqs. (A6)-(A7): Compute sub-database characteristic uncertainty sigma_tilde and regularized
 * GP noise hyperparameter sigma_DB (in Hartree atomic units, sigma_0 = 0.03 Eh).
 */
export function computeDatabaseNoiseWeight(
  madHybridDb: number,
  madHybridW411: number,
  sigma0 = 0.03,
): { sigmaTilde: number; sigmaDb: number; lossWeight: number } {
  const sigmaTilde = Math.max(1e-8, madHybridDb) * (sigma0 / Math.max(1e-8, madHybridW411))
  const invSum = 1 / (sigma0 * sigma0) + 1 / (sigmaTilde * sigmaTilde)
  const sigmaDb = Math.sqrt(2 / invSum)
  const lossWeight = 0.5 * invSum
  return { sigmaTilde, sigmaDb, lossWeight }
}

/**
 * Eqs. (102)-(105): Surrogate hybrid functional energy evaluation.
 * - PBE0(alpha)/CIDER: (1 - alpha) E_x^PBE + alpha E_x^CIDER + E_c^PBE
 * - PW6B95/CIDER: 0.28 E_x^CIDER + E_xc,sl^PW6B95
 */
export function surrogateHybridEnergy(
  mode: 'PBE0' | 'PW6B95',
  alpha: number,
  eBaseX: number,
  eCiderX: number,
  eCorrOrSl: number,
): number {
  if (mode === 'PW6B95') {
    const mix = 0.28
    return mix * eCiderX + eCorrOrSl
  }
  return (1 - alpha) * eBaseX + alpha * eCiderX + eCorrOrSl
}

/**
 * Toy Nystrom sparse GP evaluator (Eqs. 39-43) illustrating delta-learning on top of a baseline F_x
 * with an explicit noiseless UEG constraint F_x(0) = 1.
 */
export function evaluateToySurrogateFx(
  modelType: CiderModelType,
  xStar: readonly number[],
  baselineFx: number,
  sigmaCov = 0.1,
): {
  deltaFx: number
  totalFx: number
  withinLocalLiebOxford: boolean
  withinUniversalLiebOxford: boolean
} {
  // Representative smooth delta-learned control-point expansion anchored at zero UEG deviation
  const xUeg = new Array<number>(xStar.length).fill(0)
  const xRefLow = xStar.map((_, idx) => (idx === 0 ? 0.25 : idx === 1 ? -0.35 : 0.18))
  const xRefHigh = xStar.map((_, idx) => (idx === 0 ? 0.65 : idx === 1 ? 0.45 : -0.22))
  const ls = xStar.map(() => 0.42)

  // Subtract k(x, 0) component via UEG-preserving kernel residual so deltaFx(0) = 0 identically
  const kLow = evaluateAdditiveKernel(modelType, xStar, xRefLow, sigmaCov, ls)
  const kHigh = evaluateAdditiveKernel(modelType, xStar, xRefHigh, sigmaCov, ls)
  const kLow0 = evaluateAdditiveKernel(modelType, xUeg, xRefLow, sigmaCov, ls)
  const kHigh0 = evaluateAdditiveKernel(modelType, xUeg, xRefHigh, sigmaCov, ls)

  const deltaFx = 0.45 * (kLow - kLow0) + 0.65 * (kHigh - kHigh0)
  const totalFx = baselineFx + deltaFx
  return {
    deltaFx,
    totalFx,
    withinLocalLiebOxford: totalFx <= LIEB_OXFORD_UNPOLARIZED_LOCAL_BOUND,
    withinUniversalLiebOxford: totalFx <= LIEB_OXFORD_UNIVERSAL_BOUND,
  }
}
