import { ARGON_TABLE_1, UNIT_CONVERSIONS, type ArgonTableRow } from '../data/dftData'

// ---------------------------------------------------------------------------
// 1. Footnote 6: Exponential Wall (Many-Body Mesh Complexity)
// ---------------------------------------------------------------------------

export interface MeshComplexityResult {
  electrons: number
  meshPerAxis: number
  psiLog10: number
  densityLog10: number
  orbitalsLog10: number
  ratioPsiToDensityLog10: number
  ratioPsiToOrbitalsLog10: number
  psiFormatted: string
  densityFormatted: string
  orbitalsFormatted: string
  ratioPsiToDensityFormatted: string
  ratioPsiToOrbitalsFormatted: string
}

export function formatPowerOfTen(log10Val: number): string {
  if (!Number.isFinite(log10Val)) return '—'
  const exp = Math.floor(log10Val)
  const mantissa = Math.pow(10, log10Val - exp)
  if (exp >= -3 && exp <= 5) {
    return Math.round(Math.pow(10, log10Val)).toLocaleString('en-US')
  }
  return `${mantissa.toFixed(2)} × 10^${exp}`
}

export function computeMeshComplexity(electrons: number, meshPerAxis: number): MeshComplexityResult {
  const N = Math.max(1, Math.round(electrons))
  const M = Math.max(2, Math.round(meshPerAxis))
  const logM = Math.log10(M)
  const psiLog10 = 3 * N * logM
  const densityLog10 = 3 * logM
  const orbitalsLog10 = Math.log10(N) + 3 * logM
  const ratioPsiToDensityLog10 = psiLog10 - densityLog10
  const ratioPsiToOrbitalsLog10 = psiLog10 - orbitalsLog10

  return {
    electrons: N,
    meshPerAxis: M,
    psiLog10,
    densityLog10,
    orbitalsLog10,
    ratioPsiToDensityLog10,
    ratioPsiToOrbitalsLog10,
    psiFormatted: formatPowerOfTen(psiLog10),
    densityFormatted: formatPowerOfTen(densityLog10),
    orbitalsFormatted: formatPowerOfTen(orbitalsLog10),
    ratioPsiToDensityFormatted: formatPowerOfTen(ratioPsiToDensityLog10),
    ratioPsiToOrbitalsFormatted: formatPowerOfTen(ratioPsiToOrbitalsLog10),
  }
}

// ---------------------------------------------------------------------------
// 2. Eq. (19) & Sec. 4.3: Kato Cusp Theorem & STO vs GTO Basis Functions
// ---------------------------------------------------------------------------

export interface KatoCuspSample {
  r: number
  nSto: number
  nGto: number
  nSto3g: number
  zKatoSto: number
  zKatoGto: number
  zKatoSto3g: number
}

// Standard STO-3G 1s primitive exponents and contraction coefficients (Hehre et al. 1969)
const STO3G_EXPONENTS = [3.42525091, 0.62391373, 0.1688554] as const
const STO3G_COEFFS = [0.15432897, 0.53532814, 0.44463454] as const

function sto3gNormalization(Z: number): number {
  let overlapSum = 0
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) {
      const ai = Z * Z * STO3G_EXPONENTS[i]
      const aj = Z * Z * STO3G_EXPONENTS[j]
      const s = Math.pow((2 * Math.sqrt(ai * aj)) / (ai + aj), 1.5)
      overlapSum += STO3G_COEFFS[i] * STO3G_COEFFS[j] * s
    }
  }
  return 1 / Math.sqrt(overlapSum)
}

export function evaluateKatoCuspAt(Z: number, r: number): KatoCuspSample {
  const zEff = Math.max(1, Z)
  const rad = Math.max(0, r)

  // Exact normalized 1s STO: n(r) = (Z^3 / pi) exp(-2 Z r), a0 = 1
  const nSto = ((zEff * zEff * zEff) / Math.PI) * Math.exp(-2 * zEff * rad)
  const zKatoSto = zEff

  // Variationally optimal single Gaussian 1s: alpha = 8 Z^2 / (9 pi)
  const alphaOpt = (8 * zEff * zEff) / (9 * Math.PI)
  const nGto = Math.pow((2 * alphaOpt) / Math.PI, 1.5) * Math.exp(-2 * alphaOpt * rad * rad)
  const zKatoGto = 2 * alphaOpt * rad

  // Contracted STO-3G 1s orbital
  const norm = sto3gNormalization(zEff)
  let phi = 0
  let dPhi = 0
  for (let k = 0; k < 3; k += 1) {
    const ak = zEff * zEff * STO3G_EXPONENTS[k]
    const prim = norm * STO3G_COEFFS[k] * Math.pow((2 * ak) / Math.PI, 0.75) * Math.exp(-ak * rad * rad)
    phi += prim
    dPhi += -2 * ak * rad * prim
  }
  const nSto3g = phi * phi
  const zKatoSto3g = phi !== 0 && rad > 0 ? -dPhi / phi : 0

  return {
    r: rad,
    nSto,
    nGto,
    nSto3g,
    zKatoSto,
    zKatoGto,
    zKatoSto3g,
  }
}

export function evaluateKatoCuspCurve(Z: number, rGrid: readonly number[]): KatoCuspSample[] {
  return rGrid.map((r) => evaluateKatoCuspAt(Z, r))
}

// ---------------------------------------------------------------------------
// 3. Homogeneous Electron Gas (HEG), PZ81 QMC Fit & Exact Constraints
// ---------------------------------------------------------------------------

const THREE_PI2_23 = Math.pow(3 * Math.PI * Math.PI, 2 / 3)
const THREE_OVER_PI_13 = Math.pow(3 / Math.PI, 1 / 3)

export function hegKineticDensity(n: number): number {
  const nn = Math.max(0, n)
  return 0.3 * THREE_PI2_23 * Math.pow(nn, 5 / 3)
}

export function hegExchangeDensity(n: number): number {
  const nn = Math.max(0, n)
  return -0.75 * THREE_OVER_PI_13 * Math.pow(nn, 4 / 3)
}

export function hegExchangePotential(n: number): number {
  const nn = Math.max(0, n)
  return -THREE_OVER_PI_13 * Math.pow(nn, 1 / 3)
}

export function pz81CorrelationPerElectron(rs: number, polarized: boolean): number {
  const r = Math.max(1e-6, rs)
  if (r >= 1) {
    const gamma = polarized ? -0.0843 : -0.1423
    const b1 = polarized ? 1.3981 : 1.0529
    const b2 = polarized ? 0.2611 : 0.3334
    return gamma / (1 + b1 * Math.sqrt(r) + b2 * r)
  }
  const A = polarized ? 0.01555 : 0.0311
  const B = polarized ? -0.0269 : -0.048
  const C = polarized ? 0.0007 : 0.002
  const D = polarized ? -0.0048 : -0.0116
  const lnRs = Math.log(r)
  return A * lnRs + B + C * r * lnRs + D * r
}

export function pz81CorrelationPotential(rs: number, polarized: boolean): number {
  const r = Math.max(1e-6, rs)
  if (r >= 1) {
    const b1 = polarized ? 1.3981 : 1.0529
    const b2 = polarized ? 0.2611 : 0.3334
    const sqrtR = Math.sqrt(r)
    const ec = pz81CorrelationPerElectron(r, polarized)
    return (ec * (1 + (7 / 6) * b1 * sqrtR + (4 / 3) * b2 * r)) / (1 + b1 * sqrtR + b2 * r)
  }
  const A = polarized ? 0.01555 : 0.0311
  const B = polarized ? -0.0269 : -0.048
  const C = polarized ? 0.0007 : 0.002
  const D = polarized ? -0.0048 : -0.0116
  const lnRs = Math.log(r)
  return A * lnRs + (B - A / 3) + (2 / 3) * C * r * lnRs + ((2 * D - C) / 3) * r
}

export interface SpinScalingResult {
  xi: number
  exchangeFactor: number
  vbhInterpolation: number
}

export function evaluateSpinScaling(xi: number): SpinScalingResult {
  const clamped = Math.max(-1, Math.min(1, xi))
  const exchangeFactor = 0.5 * (Math.pow(1 + clamped, 4 / 3) + Math.pow(1 - clamped, 4 / 3))
  const vbhInterpolation = (exchangeFactor - 1) / (Math.pow(2, 1 / 3) - 1)
  return {
    xi: clamped,
    exchangeFactor,
    vbhInterpolation,
  }
}

export interface HegPointResult {
  rs: number
  xi: number
  density: number
  tsHom: number
  exHom: number
  ecHom: number
  excHom: number
  vxLda: number
  vcLda: number
  vxcLda: number
  liebOxfordLocalRatio: number
  liebOxfordSatisfied: boolean
}

export function evaluateHegPoint(rs: number, xi = 0): HegPointResult {
  const r = Math.max(0.05, rs)
  const density = 3 / (4 * Math.PI * r * r * r)
  const spin = evaluateSpinScaling(xi)
  const tsHom = hegKineticDensity(density)
  const exHom = hegExchangeDensity(density) * spin.exchangeFactor
  const epsCU = pz81CorrelationPerElectron(r, false)
  const epsCP = pz81CorrelationPerElectron(r, true)
  const epsC = epsCU + spin.vbhInterpolation * (epsCP - epsCU)
  const ecHom = density * epsC
  const excHom = exHom + ecHom

  const vxLda = hegExchangePotential(density) * spin.exchangeFactor
  const vcU = pz81CorrelationPotential(r, false)
  const vcP = pz81CorrelationPotential(r, true)
  const vcLda = vcU + spin.vbhInterpolation * (vcP - vcU)
  const vxcLda = vxLda + vcLda

  const denom = Math.pow(density, 4 / 3)
  const liebOxfordLocalRatio = denom > 0 ? Math.abs(excHom) / denom : 0

  return {
    rs: r,
    xi: spin.xi,
    density,
    tsHom,
    exHom,
    ecHom,
    excHom,
    vxLda,
    vcLda,
    vxcLda,
    liebOxfordLocalRatio,
    liebOxfordSatisfied: liebOxfordLocalRatio <= 1.68,
  }
}

// ---------------------------------------------------------------------------
// 4. Coordinate Scaling Eqs. (59)-(61) & Lieb-Oxford Bound Eq. (64)
// ---------------------------------------------------------------------------

export interface CoordinateScalingResult {
  lambda: number
  zeta: number
  electrons: number
  tsTfUnscaled: number
  tsTfScaled: number
  twUnscaled: number
  twScaled: number
  uhUnscaled: number
  uhScaled: number
  exUnscaled: number
  exScaled: number
  lambdaTimesEx: number
  ecUnscaled: number
  ecScaled: number
  lambdaTimesEc: number
  excScaled: number
  liebOxfordLowerBound: number
  liebOxfordSatisfied: boolean
  ecScalingRelationHolds: boolean
}

function integrateHydrogenicDensityFunctionals(
  electrons: number,
  zeta: number,
  polarized: boolean,
): { tsTf: number; ex: number; ec: number; n43Integral: number } {
  const N = electrons
  const prefactor = (N * Math.pow(zeta, 3)) / Math.PI
  // Use dimensionless radial coordinate x = zeta * r = u / (1 - u) so quadrature
  // nodes scale identically with zeta*lambda (machine-precision coordinate scaling).
  const steps = 240
  const du = 1 / steps
  let tsTf = 0
  let ex = 0
  let ec = 0
  let n43Integral = 0

  for (let i = 0; i < steps; i += 1) {
    const u = (i + 0.5) * du
    const oneMinusU = 1 - u
    const x = u / oneMinusU
    const jacobian = (4 * Math.PI * x * x) / (Math.pow(zeta, 3) * oneMinusU * oneMinusU)
    const arg = 2 * x
    if (arg > 80) continue
    const n = prefactor * Math.exp(-arg)
    if (n <= 1e-30) continue

    const rs = Math.pow(3 / (4 * Math.PI * n), 1 / 3)
    const epsC = pz81CorrelationPerElectron(rs, polarized)

    tsTf += du * jacobian * hegKineticDensity(n)
    const exPoint = polarized
      ? hegExchangeDensity(n) * Math.pow(2, 1 / 3)
      : hegExchangeDensity(n)
    ex += du * jacobian * exPoint
    ec += du * jacobian * (n * epsC)
    n43Integral += du * jacobian * Math.pow(n, 4 / 3)
  }

  return { tsTf, ex, ec, n43Integral }
}

export function evaluateCoordinateScaling(
  lambda: number,
  zeta = 1,
  electrons = 2,
): CoordinateScalingResult {
  const lam = Math.max(0.2, lambda)
  const z = Math.max(0.2, zeta)
  const N = Math.max(1, electrons)

  const base = integrateHydrogenicDensityFunctionals(N, z, false)
  const scaled = integrateHydrogenicDensityFunctionals(N, z * lam, false)

  const twUnscaled = 0.5 * N * z * z
  const twScaled = lam * lam * twUnscaled
  const uhUnscaled = (5 / 16) * N * N * z
  const uhScaled = lam * uhUnscaled

  const lambdaTimesEx = lam * base.ex
  const lambdaTimesEc = lam * base.ec
  const excScaled = scaled.ex + scaled.ec
  const liebOxfordLowerBound = -1.68 * scaled.n43Integral

  let ecScalingRelationHolds = true
  if (lam > 1.0001) {
    ecScalingRelationHolds = scaled.ec > lambdaTimesEc
  } else if (lam < 0.9999) {
    ecScalingRelationHolds = scaled.ec < lambdaTimesEc
  }

  return {
    lambda: lam,
    zeta: z,
    electrons: N,
    tsTfUnscaled: base.tsTf,
    tsTfScaled: scaled.tsTf,
    twUnscaled,
    twScaled,
    uhUnscaled,
    uhScaled,
    exUnscaled: base.ex,
    exScaled: scaled.ex,
    lambdaTimesEx,
    ecUnscaled: base.ec,
    ecScaled: scaled.ec,
    lambdaTimesEc,
    excScaled,
    liebOxfordLowerBound,
    liebOxfordSatisfied: scaled.ex >= excScaled && excScaled >= liebOxfordLowerBound,
    ecScalingRelationHolds,
  }
}

// ---------------------------------------------------------------------------
// 5. One-Electron Limit Eqs. (62)-(63) & Eq. (90) PZ-SIC Audit
// ---------------------------------------------------------------------------

export interface OneElectronSieResult {
  zeta: number
  uHartreeExact: number
  exExact: number
  ecExact: number
  exLdaSpinPolarized: number
  ecLdaSpinPolarized: number
  excLdaSpinPolarized: number
  residualSieLsda: number
  excPzSicCorrected: number
  residualSiePzSicCorrected: number
  excPrintedTypoEq90: number
  residualSiePrintedTypoEq90: number
}

export function evaluateOneElectronSie(zeta = 1): OneElectronSieResult {
  const z = Math.max(0.25, zeta)
  const uHartreeExact = (5 / 16) * z
  const exExact = -uHartreeExact
  const ecExact = 0

  const lsda = integrateHydrogenicDensityFunctionals(1, z, true)
  const excLdaSpinPolarized = lsda.ex + lsda.ec
  const residualSieLsda = uHartreeExact + excLdaSpinPolarized

  // Corrected PZ-SIC: E_xc - (E_H + E_xc) = -E_H
  const excPzSicCorrected = excLdaSpinPolarized - (uHartreeExact + excLdaSpinPolarized)
  const residualSiePzSicCorrected = uHartreeExact + excPzSicCorrected

  // Printed typo in Capelle Eq. (90): E_xc - (E_H - E_xc) = 2 E_xc - E_H
  const excPrintedTypoEq90 = excLdaSpinPolarized - (uHartreeExact - excLdaSpinPolarized)
  const residualSiePrintedTypoEq90 = uHartreeExact + excPrintedTypoEq90

  return {
    zeta: z,
    uHartreeExact,
    exExact,
    ecExact,
    exLdaSpinPolarized: lsda.ex,
    ecLdaSpinPolarized: lsda.ec,
    excLdaSpinPolarized,
    residualSieLsda,
    excPzSicCorrected,
    residualSiePzSicCorrected,
    excPrintedTypoEq90,
    residualSiePrintedTypoEq90,
  }
}

// ---------------------------------------------------------------------------
// 6. Pedagogical 1D Real-Space Kohn-Sham SCF Solver (Eqs. 55, 70-75)
// ---------------------------------------------------------------------------

export type PotentialType = 'soft-coulomb' | 'harmonic'

export interface KsScfInput {
  electrons: number
  interactionGamma: number
  xcScale: number
  mixingBeta: number
  potentialType: PotentialType
  maxIter?: number
  tol?: number
}

export interface ScfTraceStep {
  iter: number
  densityDiff: number
  energyEq55: number
  energyEq73: number
}

export interface KsScfResult {
  converged: boolean
  iterations: number
  xGrid: number[]
  dx: number
  vExt: number[]
  vHartree: number[]
  vXc: number[]
  vEff: number[]
  density: number[]
  orbitals: number[][]
  eigenvalues: number[]
  occupations: number[]
  ts: number
  vExtEnergy: number
  uHartree: number
  excEnergy: number
  sumEigenvalues: number
  vXcDensityIntegral: number
  energyEq55: number
  energyEq73: number
  doubleCountingDiscrepancy: number
  totalElectrons: number
  trace: ScfTraceStep[]
}

/**
 * Symmetric tridiagonal QL implicit-shift eigensolver (tql2).
 * Returns sorted ascending eigenvalues and orthonormal column eigenvectors.
 */
function solveSymmetricTridiagonal(
  diagIn: readonly number[],
  offDiagIn: readonly number[],
): { eigenvalues: number[]; eigenvectors: number[][] } {
  const n = diagIn.length
  const d = diagIn.slice()
  const e = new Array<number>(n).fill(0)
  for (let i = 1; i < n; i += 1) {
    e[i - 1] = offDiagIn[i - 1]
  }
  const z: number[][] = Array.from({ length: n }, (_, i) => {
    const row = new Array<number>(n).fill(0)
    row[i] = 1
    return row
  })

  for (let l = 0; l < n; l += 1) {
    let iter = 0
    while (iter < 80) {
      let m = l
      while (m < n - 1) {
        const dd = Math.abs(d[m]) + Math.abs(d[m + 1])
        if (Math.abs(e[m]) <= 1e-14 * dd) break
        m += 1
      }
      if (m === l) break
      iter += 1

      let g = (d[l + 1] - d[l]) / (2 * e[l])
      let r = Math.hypot(g, 1)
      g = d[m] - d[l] + e[l] / (g + (g >= 0 ? r : -r))
      let s = 1
      let c = 1
      let p = 0

      for (let i = m - 1; i >= l; i -= 1) {
        let f = s * e[i]
        const b = c * e[i]
        r = Math.hypot(f, g)
        e[i + 1] = r
        if (r === 0) {
          d[i + 1] -= p
          e[m] = 0
          break
        }
        s = f / r
        c = g / r
        g = d[i + 1] - p
        r = (d[i] - g) * s + 2 * c * b
        p = s * r
        d[i + 1] = g + p
        g = c * r - b

        for (let k = 0; k < n; k += 1) {
          f = z[k][i + 1]
          z[k][i + 1] = s * z[k][i] + c * f
          z[k][i] = c * z[k][i] - s * f
        }
      }

      if (r === 0 && iter > 0) continue
      d[l] -= p
      e[l] = g
      e[m] = 0
    }
  }

  // Sort eigenvalues ascending and permute eigenvectors
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => d[a] - d[b])
  const eigenvalues = order.map((idx) => d[idx])
  const eigenvectors = order.map((col) => Array.from({ length: n }, (_, row) => z[row][col]))

  return { eigenvalues, eigenvectors }
}

function buildAufbauOccupations(electrons: number, numOrbitals: number): number[] {
  const occ = new Array<number>(numOrbitals).fill(0)
  let rem = electrons
  for (let i = 0; i < numOrbitals && rem > 0; i += 1) {
    const fill = Math.min(2, rem)
    occ[i] = fill
    rem -= fill
  }
  return occ
}

export function solve1DKohnShamScf(input: KsScfInput): KsScfResult {
  const electrons = Math.max(1, Math.min(6, Math.round(input.electrons)))
  const gamma = Math.max(0, Math.min(1.5, input.interactionGamma))
  const xcScale = Math.max(0, Math.min(1.5, input.xcScale))
  const beta = Math.max(0.05, Math.min(1, input.mixingBeta))
  const maxIter = input.maxIter ?? 200
  const tol = input.tol ?? 1e-9

  const M = 61
  const halfLen = 6
  const dx = (2 * halfLen) / (M - 1)
  const xGrid = Array.from({ length: M }, (_, i) => -halfLen + i * dx)

  const zWell = Math.max(2, electrons)
  const vExt = xGrid.map((x) =>
    input.potentialType === 'soft-coulomb'
      ? -zWell / Math.sqrt(x * x + 1)
      : 0.5 * 0.36 * x * x,
  )

  const kineticDiag = 1 / (dx * dx)
  const kineticOff = new Array<number>(M - 1).fill(-0.5 / (dx * dx))

  let vEff = vExt.slice()
  let density = new Array<number>(M).fill(0)
  let orbitals: number[][] = []
  let eigenvalues: number[] = []
  let occupations: number[] = []
  let ts = 0
  let vHartree = new Array<number>(M).fill(0)
  let vXc = new Array<number>(M).fill(0)
  let uHartree = 0
  let excEnergy = 0
  let vExtEnergy = 0
  let sumEigenvalues = 0
  let vXcDensityIntegral = 0
  let energyEq55 = 0
  let energyEq73 = 0
  let converged = false
  let iterations = 0
  const trace: ScfTraceStep[] = []

  const computeFields = (nVec: readonly number[]) => {
    const vH = new Array<number>(M).fill(0)
    const vx = new Array<number>(M).fill(0)
    let uH = 0
    let exc = 0
    let vxcInt = 0
    const alphaXc = gamma * xcScale

    for (let i = 0; i < M; i += 1) {
      let hSum = 0
      for (let j = 0; j < M; j += 1) {
        const diff = xGrid[i] - xGrid[j]
        hSum += (dx * nVec[j]) / Math.sqrt(diff * diff + 1)
      }
      vH[i] = gamma * hSum
      uH += 0.5 * dx * nVec[i] * vH[i]

      const nPos = Math.max(0, nVec[i])
      const eXcPoint = alphaXc * hegExchangeDensity(nPos)
      const vXcPoint = alphaXc * hegExchangePotential(nPos)
      vx[i] = vXcPoint
      exc += dx * eXcPoint
      vxcInt += dx * nPos * vXcPoint
    }
    return { vH, vx, uH, exc, vxcInt }
  }

  const numSavedOrbitals = Math.min(4, M)

  for (let iter = 1; iter <= maxIter; iter += 1) {
    iterations = iter
    const diag = vEff.map((v) => kineticDiag + v)
    const solved = solveSymmetricTridiagonal(diag, kineticOff)
    eigenvalues = solved.eigenvalues.slice(0, numSavedOrbitals)
    occupations = buildAufbauOccupations(electrons, M)

    const nextDensity = new Array<number>(M).fill(0)
    let nextTs = 0
    let nextSumEig = 0

    for (let k = 0; k < M; k += 1) {
      const f = occupations[k]
      if (f <= 0) break
      const vec = solved.eigenvectors[k]
      nextSumEig += f * solved.eigenvalues[k]

      let tOrb = 0
      for (let i = 0; i < M; i += 1) {
        const left = i > 0 ? vec[i - 1] : 0
        const right = i < M - 1 ? vec[i + 1] : 0
        const tApplied = kineticDiag * vec[i] - 0.5 / (dx * dx) * (left + right)
        tOrb += vec[i] * tApplied
        nextDensity[i] += f * ((vec[i] * vec[i]) / dx)
      }
      nextTs += f * tOrb
    }

    orbitals = solved.eigenvectors
      .slice(0, numSavedOrbitals)
      .map((vec) => vec.map((u) => u / Math.sqrt(dx)))

    let diffL1 = 0
    for (let i = 0; i < M; i += 1) {
      diffL1 += dx * Math.abs(nextDensity[i] - density[i])
    }

    density = nextDensity
    ts = nextTs
    sumEigenvalues = nextSumEig
    vExtEnergy = density.reduce((acc, nVal, i) => acc + dx * nVal * vExt[i], 0)

    const fields = computeFields(density)
    vHartree = fields.vH
    vXc = fields.vx
    uHartree = fields.uH
    excEnergy = fields.exc
    vXcDensityIntegral = fields.vxcInt

    energyEq55 = ts + vExtEnergy + uHartree + excEnergy
    energyEq73 = sumEigenvalues - uHartree - vXcDensityIntegral + excEnergy

    const targetVs = vExt.map((ve, i) => ve + vHartree[i] + vXc[i])
    const potResidual = targetVs.reduce((mx, tv, i) => Math.max(mx, Math.abs(tv - vEff[i])), 0)

    trace.push({
      iter,
      densityDiff: iter === 1 ? 1 : diffL1,
      energyEq55,
      energyEq73,
    })

    if (iter > 1 && diffL1 < tol && potResidual < tol) {
      // Align final vEff cleanly with converged targetVs and evaluate consistent eigenvalues
      vEff = targetVs
      const finalDiag = vEff.map((v) => kineticDiag + v)
      const finalSolved = solveSymmetricTridiagonal(finalDiag, kineticOff)
      eigenvalues = finalSolved.eigenvalues.slice(0, numSavedOrbitals)
      let finalSum = 0
      for (let k = 0; k < M; k += 1) {
        if (occupations[k] <= 0) break
        finalSum += occupations[k] * finalSolved.eigenvalues[k]
      }
      sumEigenvalues = finalSum
      energyEq73 = sumEigenvalues - uHartree - vXcDensityIntegral + excEnergy
      converged = true
      break
    }

    vEff = vEff.map((oldV, i) => (1 - beta) * oldV + beta * targetVs[i])
  }

  const totalElectrons = density.reduce((acc, nVal) => acc + dx * nVal, 0)

  return {
    converged,
    iterations,
    xGrid,
    dx,
    vExt,
    vHartree,
    vXc,
    vEff,
    density,
    orbitals,
    eigenvalues,
    occupations: occupations.slice(0, numSavedOrbitals),
    ts,
    vExtEnergy,
    uHartree,
    excEnergy,
    sumEigenvalues,
    vXcDensityIntegral,
    energyEq55,
    energyEq73,
    doubleCountingDiscrepancy: Math.abs(energyEq55 - energyEq73),
    totalElectrons,
    trace,
  }
}

// ---------------------------------------------------------------------------
// 7. Fig. 2 & Eqs. (65)-(67): Derivative Discontinuity & Fundamental Gap
// ---------------------------------------------------------------------------

export interface BandGapInput {
  ionizationEnergy: number
  ksAffinity: number
  deltaXc: number
}

export interface BandGapResult {
  ionizationEnergy: number
  ksAffinity: number
  deltaXc: number
  electronAffinity: number
  homoN: number
  lumoN: number
  homoNPlus1: number
  deltaKs: number
  fundamentalGap: number
  gapUnderestimatePct: number
}

export function evaluateBandGapAnatomy(input: BandGapInput): BandGapResult {
  const I = Math.max(0.1, input.ionizationEnergy)
  const aKs = Math.max(0, Math.min(I, input.ksAffinity))
  const dXc = Math.max(0, input.deltaXc)

  const deltaKs = I - aKs
  const fundamentalGap = deltaKs + dXc
  const electronAffinity = aKs - dXc
  const homoN = -I
  const lumoN = -aKs
  const homoNPlus1 = -electronAffinity
  const gapUnderestimatePct = fundamentalGap > 1e-9 ? (dXc / fundamentalGap) * 100 : 0

  return {
    ionizationEnergy: I,
    ksAffinity: aKs,
    deltaXc: dXc,
    electronAffinity,
    homoN,
    lumoN,
    homoNPlus1,
    deltaKs,
    fundamentalGap,
    gapUnderestimatePct,
  }
}

// ---------------------------------------------------------------------------
// 8. Table 1 (p. 48): Argon Z=18 Unit Conversion & Error Analysis
// ---------------------------------------------------------------------------

export type EnergyUnit = 'a.u.' | 'Ry' | 'eV' | 'kcal/mol'

export interface ArgonAnalysisRow extends ArgonTableRow {
  energyConverted: number
  errorHa: number
  errorConverted: number
  absErrorConverted: number
  withinChemicalAccuracy: boolean
}

export function convertHartree(ha: number, unit: EnergyUnit): number {
  switch (unit) {
    case 'a.u.':
      return ha
    case 'Ry':
      return ha * UNIT_CONVERSIONS.HA_TO_RY
    case 'eV':
      return ha * UNIT_CONVERSIONS.HA_TO_EV
    case 'kcal/mol':
      return ha * UNIT_CONVERSIONS.HA_TO_KCAL_MOL
  }
}

export function analyzeArgonTable1(unit: EnergyUnit = 'a.u.'): {
  unit: EnergyUnit
  experimentHa: number
  rows: ArgonAnalysisRow[]
  ldaExchangeVsExactHa: number
  ldaCorrelationCompensationHa: number
} {
  const expRow = ARGON_TABLE_1.find((r) => r.id === 'experiment')!
  const expEnergyHa = -expRow.negEnergyHa
  const hfRow = ARGON_TABLE_1.find((r) => r.id === 'hf')!
  const ldaXRow = ARGON_TABLE_1.find((r) => r.id === 'lda-x')!
  const ldaVwnRow = ARGON_TABLE_1.find((r) => r.id === 'lda-vwn')!

  const rows: ArgonAnalysisRow[] = ARGON_TABLE_1.map((row) => {
    const energyHa = -row.negEnergyHa
    const errorHa = energyHa - expEnergyHa
    const errorConverted = convertHartree(errorHa, unit)
    const absErrorKcal = Math.abs(errorHa * UNIT_CONVERSIONS.HA_TO_KCAL_MOL)

    return {
      ...row,
      energyConverted: convertHartree(energyHa, unit),
      errorHa,
      errorConverted,
      absErrorConverted: Math.abs(errorConverted),
      withinChemicalAccuracy:
        row.id === 'experiment' || absErrorKcal <= UNIT_CONVERSIONS.CHEMICAL_ACCURACY_KCAL_MOL,
    }
  })

  return {
    unit,
    experimentHa: expEnergyHa,
    rows,
    ldaExchangeVsExactHa: -ldaXRow.negEnergyHa - -hfRow.negEnergyHa,
    ldaCorrelationCompensationHa: -ldaVwnRow.negEnergyHa - -ldaXRow.negEnergyHa,
  }
}
