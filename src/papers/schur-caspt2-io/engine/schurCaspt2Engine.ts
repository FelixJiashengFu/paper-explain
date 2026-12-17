import {
  STORAGE_BENCHMARK_DATA,
  TABLE2_BENCHMARKS,
  TABLE3_FEP_PHASES,
} from '../data/schurCaspt2Data'

export interface CaseHScalingParams {
  nInactive: number
  nActive: number
  nSecondary: number
  exactTotalAmplitudes?: number
  batches?: number
}

export interface CaseHScalingStats {
  nInactive: number
  nActive: number
  nSecondary: number
  hPlus: number
  hMinus: number
  hTotal: number
  gPlus: number
  gMinus: number
  eTotal: number
  dApprox: number
  otherApprox: number
  totalAmplitudes: number
  isExactTotal: boolean
  caseHFraction: number
  caseHPercent: number
  oneCopyGB: number
  twoCopiesGB: number
  batches: number
  chunkScratchGB: number
  perIterFactorEst: number
}

/**
 * Computes exact C1 excitation counts for Case H (BJAI±) and Case G (BJAT±),
 * alongside unpruned estimates for the remaining active-index classes A–F.
 * Note: Table 1 removes linear dependencies inside active-index spaces (A–G),
 * whereas Case H has no active indices and no linear dependencies.
 */
export function computeCaseHStats(params: CaseHScalingParams): CaseHScalingStats {
  const ni = Math.max(2, Math.round(params.nInactive))
  const na = Math.max(1, Math.round(params.nActive))
  const ns = Math.max(2, Math.round(params.nSecondary))
  const batches = Math.max(1, Math.round(params.batches ?? 1))

  const pairISym = (ni * (ni + 1)) / 2
  const pairIAsym = (ni * (ni - 1)) / 2
  const pairSSym = (ns * (ns + 1)) / 2
  const pairSAsym = (ns * (ns - 1)) / 2
  const pairASym = (na * (na + 1)) / 2
  const pairAAsym = (na * (na - 1)) / 2

  const hPlus = pairISym * pairSSym
  const hMinus = pairIAsym * pairSAsym
  const hTotal = hPlus + hMinus

  const gPlus = ni * na * pairSSym
  const gMinus = ni * na * pairSAsym
  const eTotal = ni * ni * na * ns
  const dApprox = 2 * ni * na * na * ns
  const fApprox = pairASym * pairSSym + pairAAsym * pairSAsym
  const cApprox = na * na * na * ns
  const bApprox = pairISym * pairASym + pairIAsym * pairAAsym
  const aApprox = ni * na * na * na

  const otherApprox = gPlus + gMinus + eTotal + dApprox + fApprox + cApprox + bApprox + aApprox
  const isExactTotal = typeof params.exactTotalAmplitudes === 'number'
  const totalAmplitudes = params.exactTotalAmplitudes ?? hTotal + otherApprox
  const caseHFraction = totalAmplitudes > 0 ? hTotal / totalAmplitudes : 0

  const oneCopyGB = (hTotal * 8) / 1e9
  const twoCopiesGB = (hTotal * 16) / 1e9
  const chunkScratchGB = oneCopyGB / batches
  const perIterFactorEst = 1 / Math.max(1e-6, 1 - caseHFraction)

  return {
    nInactive: ni,
    nActive: na,
    nSecondary: ns,
    hPlus,
    hMinus,
    hTotal,
    gPlus,
    gMinus,
    eTotal,
    dApprox,
    otherApprox,
    totalAmplitudes,
    isExactTotal,
    caseHFraction,
    caseHPercent: caseHFraction * 100,
    oneCopyGB,
    twoCopiesGB,
    batches,
    chunkScratchGB,
    perIterFactorEst,
  }
}

export interface LigandScalingPoint {
  nInactive: number
  nSecondary: number
  caseHPercent: number
  oneCopyGB: number
  twoCopiesGB: number
}

export function generateLigandScalingSeries(
  nActive: number,
  secToInactRatio: number,
  inactiveCounts: readonly number[],
): LigandScalingPoint[] {
  return inactiveCounts.map((ni) => {
    const ns = Math.max(10, Math.round(ni * secToInactRatio))
    const stats = computeCaseHStats({ nInactive: ni, nActive, nSecondary: ns })
    return {
      nInactive: ni,
      nSecondary: ns,
      caseHPercent: stats.caseHPercent,
      oneCopyGB: stats.oneCopyGB,
      twoCopiesGB: stats.twoCopiesGB,
    }
  })
}

export type LevelShiftMode = 'none' | 'real' | 'imaginary' | 'sigma-p'

export interface Caspt2SolverConfig {
  nR: number
  nH: number
  couplingStrength: number
  minDenominator: number
  shiftMode: LevelShiftMode
  shiftValue: number
  tol?: number
  maxIter?: number
  seed?: number
}

export interface SolverTrajectory {
  iterations: number
  residualNorms: number[]
  e2History: number[]
  e2Final: number
  converged: boolean
}

export interface Caspt2ComparisonResult {
  config: Caspt2SolverConfig
  isFullSPD: boolean
  isSchurSPD: boolean
  standard: SolverTrajectory
  schur: SolverTrajectory
  xMaxDiff: number
  e2Diff: number
  postBackSubResidualHNorm: number
  postBackSubResidualFullNorm: number
  schurFinalResidualNorm: number
  residualIdentityDiff: number
  variationalE2Full: number
  variationalE2HDirect: number
  variationalE2Diff: number
  scalarProducts: {
    bDotX: number
    xDotX: number
    xDotDx: number
    xDotD0x: number
  }
  gradientResponse: {
    gHNorm: number
    standardIters: number
    schurIters: number
    lambdaMaxDiff: number
  }
  vectorTrafficRatio: number
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function dot(a: Float64Array, b: Float64Array): number {
  let sum = 0
  for (let i = 0; i < a.length; i += 1) {
    sum += a[i] * b[i]
  }
  return sum
}

function norm2(a: Float64Array): number {
  return Math.sqrt(dot(a, a))
}

function maxAbsDiff(a: Float64Array, b: Float64Array): number {
  let m = 0
  for (let i = 0; i < a.length; i += 1) {
    const d = Math.abs(a[i] - b[i])
    if (d > m) m = d
  }
  return m
}

function applyShiftToDiagonal(
  d0: Float64Array,
  mode: LevelShiftMode,
  shiftValue: number,
): Float64Array {
  const out = new Float64Array(d0.length)
  const s = Math.max(0, shiftValue)
  for (let i = 0; i < d0.length; i += 1) {
    const d = d0[i]
    if (mode === 'none' || s === 0) {
      out[i] = d
    } else if (mode === 'real') {
      out[i] = d + s
    } else if (mode === 'imaginary') {
      out[i] = d + (s * s) / d
    } else {
      // Regularized sigma^p (Battaglia et al. 2022, p = 2)
      const ratio = d / s
      const exponent = -(ratio * ratio)
      const denom = -Math.expm1(exponent)
      out[i] = denom < 1e-10 ? (s * s) / d : d / denom
    }
  }
  return out
}

function isSymmetricPositiveDefinite(matrix: Float64Array[], size: number): boolean {
  const l = Array.from({ length: size }, () => new Float64Array(size))
  for (let i = 0; i < size; i += 1) {
    for (let j = 0; j <= i; j += 1) {
      let sum = matrix[i][j]
      for (let k = 0; k < j; k += 1) {
        sum -= l[i][k] * l[j][k]
      }
      if (i === j) {
        if (!(sum > 1e-12) || !Number.isFinite(sum)) return false
        l[i][j] = Math.sqrt(sum)
      } else {
        l[i][j] = sum / l[j][j]
      }
    }
  }
  return true
}

function solvePcg(
  size: number,
  matVec: (p: Float64Array) => Float64Array,
  precondInvDiag: Float64Array,
  rhs: Float64Array,
  bForEnergy: Float64Array,
  tol: number,
  maxIter: number,
): { x: Float64Array; trajectory: SolverTrajectory } {
  const x = new Float64Array(size)
  const r = new Float64Array(rhs)
  const z = new Float64Array(size)
  for (let i = 0; i < size; i += 1) z[i] = r[i] * precondInvDiag[i]
  const p = new Float64Array(z)

  let rz = dot(r, z)
  const initialNorm = norm2(r)
  const residualNorms: number[] = [initialNorm]
  const e2History: number[] = [0]

  if (initialNorm <= tol) {
    return {
      x,
      trajectory: {
        iterations: 0,
        residualNorms,
        e2History,
        e2Final: 0,
        converged: true,
      },
    }
  }

  let converged = false
  let iter = 0
  while (iter < maxIter) {
    const ap = matVec(p)
    const pap = dot(p, ap)
    if (Math.abs(pap) < 1e-30) break

    const alpha = rz / pap
    for (let i = 0; i < size; i += 1) {
      x[i] += alpha * p[i]
      r[i] -= alpha * ap[i]
    }
    iter += 1
    const rNorm = norm2(r)
    residualNorms.push(rNorm)
    e2History.push(-dot(bForEnergy, x))

    if (rNorm <= tol) {
      converged = true
      break
    }

    for (let i = 0; i < size; i += 1) z[i] = r[i] * precondInvDiag[i]
    const rzNext = dot(r, z)
    if (Math.abs(rz) < 1e-30) break
    const beta = rzNext / rz
    for (let i = 0; i < size; i += 1) p[i] = z[i] + beta * p[i]
    rz = rzNext
  }

  return {
    x,
    trajectory: {
      iterations: iter,
      residualNorms,
      e2History,
      e2Final: -dot(bForEnergy, x),
      converged,
    },
  }
}

/**
 * Constructs a block-structured CASPT2 linear system A x = b (Eqs. 2–6)
 * and solves both the full system with Standard PCG and the matrix-free
 * Schur-complement system with back substitution, Eq. (6) variational energy,
 * and analytic gradient response equation A lambda = g.
 */
export function runCaspt2Comparison(config: Caspt2SolverConfig): Caspt2ComparisonResult {
  const nR = Math.max(8, Math.min(48, Math.round(config.nR)))
  const nH = Math.max(12, Math.min(180, Math.round(config.nH)))
  const tol = config.tol ?? 1e-11
  const maxIter = config.maxIter ?? Math.max(80, (nR + nH) * 2)
  const rng = mulberry32(config.seed ?? 20261217)

  const d0R = new Float64Array(nR)
  for (let i = 0; i < nR; i += 1) {
    d0R[i] = 0.52 + (2.3 * i) / Math.max(1, nR - 1) + 0.12 * rng()
  }

  const d0H = new Float64Array(nH)
  const minDen = Math.max(0.02, config.minDenominator)
  for (let j = 0; j < nH; j += 1) {
    d0H[j] = j === 0 ? minDen : minDen + 0.18 + (3.8 * j) / Math.max(1, nH - 1) + 0.15 * rng()
  }

  // Symmetric zero-diagonal coupling C_RR within R (cases A–G)
  const cRR = Array.from({ length: nR }, () => new Float64Array(nR))
  const rrScale = (0.35 * config.couplingStrength) / Math.sqrt(nR)
  for (let i = 0; i < nR; i += 1) {
    for (let j = i + 1; j < nR; j += 1) {
      if ((i + j) % 2 === 0 || rng() < 0.45) {
        const val = (rng() * 2 - 1) * rrScale
        cRR[i][j] = val
        cRR[j][i] = val
      }
    }
  }

  // Sparse coupling A_HR: first 25% of R (representing A, B, C, F) have zero direct Fock coupling to H;
  // remaining 75% (representing D, E, G) couple to Case H.
  const uncoupledCount = Math.max(1, Math.floor(nR * 0.25))
  const coupledCount = Math.max(1, nR - uncoupledCount)
  const aHR = Array.from({ length: nH }, () => new Float64Array(nR))
  const hrScale = (0.55 * config.couplingStrength) / Math.sqrt(nH * coupledCount)
  for (let h = 0; h < nH; h += 1) {
    for (let r = uncoupledCount; r < nR; r += 1) {
      const val = (rng() * 2 - 1) * hrScale
      aHR[h][r] = val
    }
  }

  const bR = new Float64Array(nR)
  for (let i = 0; i < nR; i += 1) bR[i] = (rng() * 2 - 1) * 0.8 + 0.25
  const bH = new Float64Array(nH)
  for (let j = 0; j < nH; j += 1) bH[j] = (rng() * 2 - 1) * 0.9 + 0.15

  const dR = applyShiftToDiagonal(d0R, config.shiftMode, config.shiftValue)
  const dH = applyShiftToDiagonal(d0H, config.shiftMode, config.shiftValue)

  const invDR = new Float64Array(nR)
  for (let i = 0; i < nR; i += 1) invDR[i] = 1 / dR[i]
  const invDH = new Float64Array(nH)
  for (let j = 0; j < nH; j += 1) invDH[j] = 1 / dH[j]

  // Build explicit full matrix & explicit Schur matrix ONLY for SPD theorem verification
  const nTotal = nR + nH
  const fullA = Array.from({ length: nTotal }, () => new Float64Array(nTotal))
  for (let i = 0; i < nR; i += 1) {
    fullA[i][i] = dR[i]
    for (let j = 0; j < nR; j += 1) {
      if (i !== j) fullA[i][j] = cRR[i][j]
    }
    for (let h = 0; h < nH; h += 1) {
      fullA[i][nR + h] = aHR[h][i]
      fullA[nR + h][i] = aHR[h][i]
    }
  }
  for (let h = 0; h < nH; h += 1) {
    fullA[nR + h][nR + h] = dH[h]
  }
  const isFullSPD = isSymmetricPositiveDefinite(fullA, nTotal)

  const explicitS = Array.from({ length: nR }, () => new Float64Array(nR))
  for (let i = 0; i < nR; i += 1) {
    for (let j = 0; j < nR; j += 1) {
      let sVal = i === j ? dR[i] : cRR[i][j]
      for (let h = 0; h < nH; h += 1) {
        sVal -= aHR[h][i] * invDH[h] * aHR[h][j]
      }
      explicitS[i][j] = sVal
    }
  }
  const isSchurSPD = isSymmetricPositiveDefinite(explicitS, nR)

  // Standard Full-System Operator A p
  const bFull = new Float64Array(nTotal)
  bFull.set(bR, 0)
  bFull.set(bH, nR)

  const invDFull = new Float64Array(nTotal)
  invDFull.set(invDR, 0)
  invDFull.set(invDH, nR)

  const applyFullA = (p: Float64Array): Float64Array => {
    const out = new Float64Array(nTotal)
    for (let i = 0; i < nR; i += 1) {
      let acc = dR[i] * p[i]
      for (let j = 0; j < nR; j += 1) {
        if (i !== j) acc += cRR[i][j] * p[j]
      }
      out[i] = acc
    }
    for (let h = 0; h < nH; h += 1) {
      let sumHR = 0
      for (let i = uncoupledCount; i < nR; i += 1) {
        sumHR += aHR[h][i] * p[i]
      }
      out[nR + h] = sumHR + dH[h] * p[nR + h]
      const ph = p[nR + h]
      for (let i = uncoupledCount; i < nR; i += 1) {
        out[i] += aHR[h][i] * ph
      }
    }
    return out
  }

  const stdSolve = solvePcg(nTotal, applyFullA, invDFull, bFull, bFull, tol, maxIter)

  // Matrix-Free Schur Operator S p (3-sweep Section 2.4 implementation)
  const applyMatrixFreeSchur = (pR: Float64Array): Float64Array => {
    // Sweep 1: diagonal D_R p + C_RR p
    const outR = new Float64Array(nR)
    for (let i = 0; i < nR; i += 1) {
      let acc = dR[i] * pR[i]
      for (let j = 0; j < nR; j += 1) {
        if (i !== j) acc += cRR[i][j] * pR[j]
      }
      outR[i] = acc
    }
    // Sweep 2: upward pass -> scratch = A_HR p_R (kept in memory)
    const scratchH = new Float64Array(nH)
    for (let h = 0; h < nH; h += 1) {
      let sum = 0
      for (let i = uncoupledCount; i < nR; i += 1) {
        sum += aHR[h][i] * pR[i]
      }
      scratchH[h] = sum
    }
    // Sweep 3: downward pass -> subtract A_RH * (D_H^-1 * scratch)
    for (let h = 0; h < nH; h += 1) {
      const scaled = -invDH[h] * scratchH[h]
      for (let i = uncoupledCount; i < nR; i += 1) {
        outR[i] += aHR[h][i] * scaled
      }
    }
    return outR
  }

  // Reduced RHS: btilde_R = b_R - A_RH * D_H^-1 * b_H (Eq. 4)
  const bReduced = new Float64Array(bR)
  for (let h = 0; h < nH; h += 1) {
    const scaled = invDH[h] * bH[h]
    for (let i = uncoupledCount; i < nR; i += 1) {
      bReduced[i] -= aHR[h][i] * scaled
    }
  }

  const schurSolve = solvePcg(nR, applyMatrixFreeSchur, invDR, bReduced, bReduced, tol, maxIter)

  // Recover full Case H vector via single back substitution (Eq. 5):
  // x_H = D_H^-1 (b_H - A_HR x_R)
  const xR = schurSolve.x
  const xH = new Float64Array(nH)
  for (let h = 0; h < nH; h += 1) {
    let ahrX = 0
    for (let i = uncoupledCount; i < nR; i += 1) {
      ahrX += aHR[h][i] * xR[i]
    }
    xH[h] = invDH[h] * (bH[h] - ahrX)
  }

  const xSchurFull = new Float64Array(nTotal)
  xSchurFull.set(xR, 0)
  xSchurFull.set(xH, nR)

  // Full second-order energy with recovered x_H: E2 = -b_R·x_R - b_H·x_H
  const bDotX = dot(bH, xH)
  const schurTotalE2 = -(dot(bR, xR) + bDotX)
  const schurE2History = schurSolve.trajectory.e2History.map((val, idx) =>
    idx === schurSolve.trajectory.e2History.length - 1 ? schurTotalE2 : val,
  )

  // Property 2 check: full residual after back substitution
  const axFull = applyFullA(xSchurFull)
  const rPostFull = new Float64Array(nTotal)
  for (let i = 0; i < nTotal; i += 1) rPostFull[i] = bFull[i] - axFull[i]
  const rPostH = rPostFull.subarray(nR)
  const postBackSubResidualHNorm = norm2(rPostH)
  const postBackSubResidualFullNorm = norm2(rPostFull)
  const schurFinalResidualNorm =
    schurSolve.trajectory.residualNorms[schurSolve.trajectory.residualNorms.length - 1]
  const residualIdentityDiff = Math.abs(postBackSubResidualFullNorm - schurFinalResidualNorm)

  // Eq. (6) storage-free variational E2 verification:
  // Full Hylleraas functional: E2_var = x^T A0 x - 2 b^T x
  const applyUnshiftedFullA = (xVec: Float64Array): Float64Array => {
    const out = new Float64Array(nTotal)
    for (let i = 0; i < nR; i += 1) {
      let acc = d0R[i] * xVec[i]
      for (let j = 0; j < nR; j += 1) {
        if (i !== j) acc += cRR[i][j] * xVec[j]
      }
      out[i] = acc
    }
    for (let h = 0; h < nH; h += 1) {
      let sumHR = 0
      for (let i = uncoupledCount; i < nR; i += 1) {
        sumHR += aHR[h][i] * xVec[i]
      }
      out[nR + h] = sumHR + d0H[h] * xVec[nR + h]
      const xh = xVec[nR + h]
      for (let i = uncoupledCount; i < nR; i += 1) {
        out[i] += aHR[h][i] * xh
      }
    }
    return out
  }

  const a0x = applyUnshiftedFullA(xSchurFull)
  const variationalE2Full = dot(xSchurFull, a0x) - 2 * dot(bFull, xSchurFull)

  // Only the four Case-H scalar products from Section 2.3 + Eq. (6)
  const xDotX = dot(xH, xH)
  let xDotDx = 0
  let xDotD0x = 0
  for (let h = 0; h < nH; h += 1) {
    xDotDx += xH[h] * dH[h] * xH[h]
    xDotD0x += xH[h] * d0H[h] * xH[h]
  }

  let rPartVar = 0
  for (let i = 0; i < nR; i += 1) {
    let row = d0R[i] * xR[i]
    for (let j = 0; j < nR; j += 1) {
      if (i !== j) row += cRR[i][j] * xR[j]
    }
    rPartVar += xR[i] * row - 2 * bR[i] * xR[i]
  }
  const variationalE2HDirect = rPartVar + xDotD0x - 2 * xDotDx
  const variationalE2Diff = Math.abs(variationalE2Full - variationalE2HDirect)

  // Analytic gradient response equation: A lambda = g
  // With level shift, g_H = 2 (D0_H - D_H) x_H; vanishes without shift!
  const gR = new Float64Array(nR)
  for (let i = 0; i < nR; i += 1) {
    gR[i] = 2 * (d0R[i] - dR[i]) * xR[i] + 0.35 * bR[i]
  }
  const gH = new Float64Array(nH)
  for (let h = 0; h < nH; h += 1) {
    gH[h] = 2 * (d0H[h] - dH[h]) * xH[h]
  }
  const gFull = new Float64Array(nTotal)
  gFull.set(gR, 0)
  gFull.set(gH, nR)

  const gradStd = solvePcg(nTotal, applyFullA, invDFull, gFull, gFull, tol, maxIter)

  const gReduced = new Float64Array(gR)
  for (let h = 0; h < nH; h += 1) {
    const scaled = invDH[h] * gH[h]
    for (let i = uncoupledCount; i < nR; i += 1) {
      gReduced[i] -= aHR[h][i] * scaled
    }
  }
  const gradSchur = solvePcg(nR, applyMatrixFreeSchur, invDR, gReduced, gReduced, tol, maxIter)
  const lambdaH = new Float64Array(nH)
  for (let h = 0; h < nH; h += 1) {
    let ahrL = 0
    for (let i = uncoupledCount; i < nR; i += 1) {
      ahrL += aHR[h][i] * gradSchur.x[i]
    }
    lambdaH[h] = invDH[h] * (gH[h] - ahrL)
  }
  const lambdaSchurFull = new Float64Array(nTotal)
  lambdaSchurFull.set(gradSchur.x, 0)
  lambdaSchurFull.set(lambdaH, nR)

  // PCG vector-operation memory traffic ratio:
  // Full PCG moves (nR + nH) across vector ops; Schur moves only nR in vector ops.
  const stdTraffic = stdSolve.trajectory.iterations * nTotal
  const schurTraffic = Math.max(1, schurSolve.trajectory.iterations) * nR
  const vectorTrafficRatio = stdTraffic / schurTraffic

  return {
    config: { ...config, nR, nH, tol, maxIter },
    isFullSPD,
    isSchurSPD,
    standard: stdSolve.trajectory,
    schur: {
      ...schurSolve.trajectory,
      e2History: schurE2History,
      e2Final: schurTotalE2,
    },
    xMaxDiff: maxAbsDiff(stdSolve.x, xSchurFull),
    e2Diff: Math.abs(stdSolve.trajectory.e2Final - schurTotalE2),
    postBackSubResidualHNorm,
    postBackSubResidualFullNorm,
    schurFinalResidualNorm,
    residualIdentityDiff,
    variationalE2Full,
    variationalE2HDirect,
    variationalE2Diff,
    scalarProducts: {
      bDotX,
      xDotX,
      xDotDx,
      xDotD0x,
    },
    gradientResponse: {
      gHNorm: norm2(gH),
      standardIters: gradStd.trajectory.iterations,
      schurIters: gradSchur.trajectory.iterations,
      lambdaMaxDiff: maxAbsDiff(gradStd.x, lambdaSchurFull),
    },
    vectorTrafficRatio,
  }
}

export interface BenchmarkDerivedMetrics {
  ferroceneE2Diff: number
  fepE2Diff: number
  fepPerIterStandardGB: number
  fepPerIterSchurGB: number
  fepPerIterRatio: number
  fepOutsideIterReadSchurGB: number
  fepOutsideIterReadHDirectGB: number
  fepNvmeSpeedupSchurPct: number
  fepNvmeSpeedupHDirectPct: number
  fepHddSpeedupSchur: number
  fepHddSpeedupHDirect: number
  table3PhaseSums: {
    standardRead: number
    standardWrite: number
    schurRead: number
    schurWrite: number
    hdirectRead: number
    hdirectWrite: number
  }
}

export function computeBenchmarkDerivedMetrics(): BenchmarkDerivedMetrics {
  const ferroStd = TABLE2_BENCHMARKS.find((r) => r.id === 'ferrocene-standard')!
  const ferroSchur = TABLE2_BENCHMARKS.find((r) => r.id === 'ferrocene-schur')!
  const fepStd = TABLE2_BENCHMARKS.find((r) => r.id === 'fep-standard')!
  const fepSchur = TABLE2_BENCHMARKS.find((r) => r.id === 'fep-schur')!
  const fepHdirect = TABLE2_BENCHMARKS.find((r) => r.id === 'fep-hdirect')!

  const iterRow = TABLE3_FEP_PHASES.find((p) => p.isIterationPhase)!
  const fepPerIterStandardGB = (iterRow.standard.read + iterRow.standard.write) / fepStd.iterations
  const fepPerIterSchurGB =
    ((iterRow.schur.read ?? 0) + (iterRow.schur.write ?? 0)) / fepSchur.iterations

  const table3PhaseSums = TABLE3_FEP_PHASES.reduce(
    (acc, row) => ({
      standardRead: acc.standardRead + row.standard.read,
      standardWrite: acc.standardWrite + row.standard.write,
      schurRead: acc.schurRead + (row.schur.read ?? 0),
      schurWrite: acc.schurWrite + (row.schur.write ?? 0),
      hdirectRead: acc.hdirectRead + (row.hdirect.read ?? 0),
      hdirectWrite: acc.hdirectWrite + (row.hdirect.write ?? 0),
    }),
    {
      standardRead: 0,
      standardWrite: 0,
      schurRead: 0,
      schurWrite: 0,
      hdirectRead: 0,
      hdirectWrite: 0,
    },
  )

  const hddStd = STORAGE_BENCHMARK_DATA.fepEnergyComparison[0]
  const hddSchur = STORAGE_BENCHMARK_DATA.fepEnergyComparison[1]
  const hddHdir = STORAGE_BENCHMARK_DATA.fepEnergyComparison[2]

  return {
    ferroceneE2Diff: Math.abs(ferroStd.e2Eh - ferroSchur.e2Eh),
    fepE2Diff: Math.abs(fepStd.e2Eh - fepSchur.e2Eh),
    fepPerIterStandardGB,
    fepPerIterSchurGB,
    fepPerIterRatio: fepPerIterStandardGB / fepPerIterSchurGB,
    fepOutsideIterReadSchurGB: fepSchur.readGB - (iterRow.schur.read ?? 0),
    fepOutsideIterReadHDirectGB: fepHdirect.readGB - (iterRow.hdirect.read ?? 0),
    fepNvmeSpeedupSchurPct: ((fepStd.timeSec - fepSchur.timeSec) / fepStd.timeSec) * 100,
    fepNvmeSpeedupHDirectPct: ((fepStd.timeSec - fepHdirect.timeSec) / fepStd.timeSec) * 100,
    fepHddSpeedupSchur: hddStd.hddMin / hddSchur.hddMin,
    fepHddSpeedupHDirect: hddStd.hddMin / hddHdir.hddMin,
    table3PhaseSums,
  }
}
