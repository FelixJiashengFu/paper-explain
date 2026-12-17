/**
 * Pure TypeScript analytical & numerical verification engine for EG-XC
 * (arXiv:2410.07972v3, ICLR 2025, "Learning Equivariant Non-Local Electron Density Functionals").
 *
 * Implements:
 * - Eqs. (10)-(14): Soft density partitioning alpha_i(r), GemNet polynomial envelope u(r/c),
 *   oscillatory sin/cos radial filters Gamma_k(r), and 3D quadrature reduction H^(0)^l_{ik}.
 * - Eqs. (5)-(7), (15)-(22): Real spherical harmonics Y^l (l = 0,1,2), algebraic SO(3)-equivariant
 *   message passing (EquiLin, ActEquiLin, EquiConv tensor contractions), non-local feature
 *   density g_NL(r), reweighted meta-GGA, and global invariant graph readout.
 * - Appendices B-E & Eq. (23), Eq. (41): Differentiable 2x2 minimal-basis H2 KS-SCF solver
 *   with symmetric orthogonalization X = S^(-1/2), Pulay DIIS extrapolation (Eqs. 48-50),
 *   precycle density initialization mixing, and Fock matrix derivative checks dE_XC/dP != 0.
 * - Appendix M-N & Tables 1-9 / Fig. 3 / Fig. 7: Complexity & benchmark checksum analyzers.
 */

import {
  FIG7_CUMULENE_NS,
  FIG7_RUNTIME_SERIES,
  MD17_TABLE,
  QM9_COLUMNS,
  QM9_HEATMAP_ROWS,
  THREE_BPA_ABS_TABLE,
  THREE_BPA_REL_TABLE,
} from '../data/egxcData'

export type Vec3 = [number, number, number]

export const EGXC_ARCH_PARAMS = {
  d: 32,
  lMax: 2,
  T: 3,
  numRadialFilters: 32,
  batchSize: 1,
  iLoss: 3,
  ema: 0.995,
  scfIterations: 15,
  precycleIterations: 15,
} as const

/** Paper states 1 kcal/mol ≈ 1.6 mEh (p. 8 & p. 9); exact factor is 1000 / 627.509474 = 1.5936015 mEh. */
export const CHEMICAL_ACCURACY_MEH_PAPER = 1.6
export const KCAL_TO_MEH = 1000 / 627.509474

// ============================================================================
// 1. Soft Density Partitioning & Sinusoidal Radial Envelope (Eqs. 10-14)
// ============================================================================

export function norm3(v: Vec3): number {
  return Math.hypot(v[0], v[1], v[2])
}

export function sub3(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

export function dot3(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

export function cross3(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
}

/**
 * Eq. (11): Gaussian soft partitioning weight alpha_i(r) = exp(-||r - R_i||^2 / lambda^2).
 */
export function gaussianPartitionAlpha(r: Vec3, nucleusPos: Vec3, lambda: number): number {
  const safeLambda = Math.max(0.15, lambda)
  const diff = sub3(r, nucleusPos)
  const rSq = diff[0] * diff[0] + diff[1] * diff[1] + diff[2] * diff[2]
  return Math.exp(-rSq / (safeLambda * safeLambda))
}

/**
 * Eq. (10): Soft-partitioned electron densities rho_i(r) = rho(r) * alpha_i(r) / sum_j alpha_j(r).
 * Enforces exact partition-of-unity sum_i rho_i(r) = rho(r) to prevent double counting near overlapping nuclei.
 */
export function softPartitionDensities(
  r: Vec3,
  nuclei: readonly Vec3[],
  totalRho: number,
  lambda: number,
): { alphas: number[]; normalizedWeights: number[]; rhoParts: number[] } {
  const alphas = nuclei.map((Ri) => gaussianPartitionAlpha(r, Ri, lambda))
  const sumAlpha = alphas.reduce((acc, a) => acc + a, 0)
  const normalizedWeights =
    sumAlpha > 1e-30
      ? alphas.map((a) => a / sumAlpha)
      : nuclei.map((_, idx) => (idx === 0 ? 1 : 0))
  const rhoParts = normalizedWeights.map((w) => totalRho * w)
  return { alphas, normalizedWeights, rhoParts }
}

/**
 * C^2-smooth polynomial cutoff envelope u(x) cited from Gasteiger et al. (2022, GemNet / DimeNet):
 * u_p(x) = 1 - ((p+1)(p+2)/2) x^p + p(p+2) x^(p+1) - (p(p+1)/2) x^(p+2) for 0 <= x < 1, else 0.
 * Note: the EG-XC paper cites u(r/c) without specifying p; p = 6 is the standard default.
 */
export function gemnetPolynomialEnvelope(x: number, p = 6): number {
  if (x <= 0) return 1
  if (x >= 1) return 0
  const xp = Math.pow(x, p)
  const c0 = ((p + 1) * (p + 2)) / 2
  const c1 = p * (p + 2)
  const c2 = (p * (p + 1)) / 2
  return 1 - c0 * xp + c1 * xp * x - c2 * xp * x * x
}

/**
 * Eq. (14): EG-XC radial frequency filter Gamma_k(r) with cutoff c:
 *   k even -> sin(r * pi * k / (2c)) * u(r / c)
 *   k odd  -> cos(r * pi * (k+1) / (2c)) * u(r / c)
 */
export function radialFilterGamma(r: number, k: number, cutoffC: number, envelopePower = 6): number {
  const safeC = Math.max(0.25, cutoffC)
  if (r < 0 || r >= safeC) return 0
  const env = gemnetPolynomialEnvelope(r / safeC, envelopePower)
  const arg = k % 2 === 0 ? (r * Math.PI * k) / (2 * safeC) : (r * Math.PI * (k + 1)) / (2 * safeC)
  return (k % 2 === 0 ? Math.sin(arg) : Math.cos(arg)) * env
}

// ============================================================================
// 2. Real Spherical Harmonics & SO(3) Equivariant Algebra (Eqs. 5-7, 13, 15-22)
// ============================================================================

/**
 * Real orthonormal spherical harmonics Y^l(r_hat) for l = 0, 1, 2 (matching Table 4's l_max = 2).
 *
 * Ordering guarantees algebraic isomorphism with Euclidean vectors (l=1) and
 * symmetric traceless 3x3 tensors (l=2), satisfying sum_m |Y^l_m|^2 = (2l + 1) / (4 * pi).
 */
export function realSphericalHarmonicsL012(dir: Vec3): {
  l0: [number]
  l1: [number, number, number]
  l2: [number, number, number, number, number]
} {
  const len = norm3(dir)
  const [x, y, z] = len > 1e-15 ? [dir[0] / len, dir[1] / len, dir[2] / len] : [0, 0, 1]

  const c0 = Math.sqrt(1 / (4 * Math.PI))
  const c1 = Math.sqrt(3 / (4 * Math.PI))
  const c2 = Math.sqrt(15 / (4 * Math.PI))

  const l0: [number] = [c0]
  // Note: keeping Cartesian (x, y, z) ordering for l=1 makes Q * Y^1(r) === Y^1(Q * r) identically!
  const l1: [number, number, number] = [c1 * x, c1 * y, c1 * z]
  // Traceless symmetric orthonormal basis E_1..E_5 projected onto u u^T - (1/3) I:
  // (xy, yz, (2z^2 - x^2 - y^2)/(2*sqrt(3)), xz, (x^2 - y^2)/2)
  const l2: [number, number, number, number, number] = [
    c2 * x * y,
    c2 * y * z,
    c2 * ((2 * z * z - x * x - y * y) / (2 * Math.sqrt(3))),
    c2 * x * z,
    c2 * ((x * x - y * y) / 2),
  ]

  return { l0, l1, l2 }
}

/** Z-Y-Z Euler proper rotation matrix Q in SO(3), det(Q) = +1. */
export function eulerRotationMatrix(alphaDeg: number, betaDeg: number, gammaDeg: number): [Vec3, Vec3, Vec3] {
  const a = (alphaDeg * Math.PI) / 180
  const b = (betaDeg * Math.PI) / 180
  const g = (gammaDeg * Math.PI) / 180
  const ca = Math.cos(a),
    sa = Math.sin(a)
  const cb = Math.cos(b),
    sb = Math.sin(b)
  const cg = Math.cos(g),
    sg = Math.sin(g)

  return [
    [ca * cb * cg - sa * sg, -ca * cb * sg - sa * cg, ca * sb],
    [sa * cb * cg + ca * sg, -sa * cb * sg + ca * cg, sa * sb],
    [-sb * cg, sb * sg, cb],
  ]
}

export function rotateVec3(Q: readonly [Vec3, Vec3, Vec3], v: Vec3): Vec3 {
  return [dot3(Q[0], v), dot3(Q[1], v), dot3(Q[2], v)]
}

/** Convert 5-dim l=2 real coefficients (with norm scale matching E_1..E_5) into a 3x3 symmetric traceless matrix. */
function l2ToSymTraceless(h: readonly number[]): [Vec3, Vec3, Vec3] {
  const s = Math.SQRT1_2
  const k = 1 / Math.sqrt(6)
  // Components: h[0]=xy, h[1]=yz, h[2]=(2z^2-x^2-y^2)/sqrt(6), h[3]=xz, h[4]=(x^2-y^2)/sqrt(2)
  const m00 = -k * h[2] + s * h[4]
  const m11 = -k * h[2] - s * h[4]
  const m22 = 2 * k * h[2]
  const m01 = s * h[0]
  const m12 = s * h[1]
  const m02 = s * h[3]
  return [
    [m00, m01, m02],
    [m01, m11, m12],
    [m02, m12, m22],
  ]
}

function symTracelessToL2(M: readonly [Vec3, Vec3, Vec3]): [number, number, number, number, number] {
  const s = Math.SQRT2
  const k = 1 / Math.sqrt(6)
  return [
    s * M[0][1],
    s * M[1][2],
    k * (2 * M[2][2] - M[0][0] - M[1][1]),
    s * M[0][2],
    (M[0][0] - M[1][1]) / s,
  ]
}

export interface IrrepChannelState {
  l0: number[] // length C
  l1: Vec3[] // length C
  l2: [number, number, number, number, number][] // length C
}

export function silu(x: number): number {
  if (x >= 0) return x / (1 + Math.exp(-x))
  const ex = Math.exp(x)
  return (x * ex) / (1 + ex)
}

/** Deterministic pseudo-weight matrix W in [-0.5, 0.5] seeded by layer/irrep indices for reproducible tests. */
function detWeight(a: number, b: number, c = 0): number {
  const x = Math.sin(12.9898 * (a + 1) + 78.233 * (b + 1) + 37.719 * (c + 1)) * 43758.5453
  return (x - Math.floor(x) - 0.5) * 0.9
}

/**
 * Generate a real 3D quadrature shell grid + model electron density rho(r) around a heteronuclear-like
 * 2-atom configuration R1, R2 along the x-axis with asymmetric dipole polarization.
 */
export function buildDimerDensityCloud(
  bondLength = 2.4,
  asymmetry = 0.35,
): {
  nuclei: [Vec3, Vec3]
  gridPoints: Vec3[]
  quadWeights: number[]
  densities: number[]
  gradNorms: number[]
  taus: number[]
} {
  const half = bondLength / 2
  const nuclei: [Vec3, Vec3] = [
    [-half, 0, 0],
    [half, 0, 0],
  ]

  const invSqrt3 = 1 / Math.sqrt(3)
  const dirs: Vec3[] = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
    [invSqrt3, invSqrt3, invSqrt3],
    [-invSqrt3, invSqrt3, invSqrt3],
    [invSqrt3, -invSqrt3, invSqrt3],
    [-invSqrt3, -invSqrt3, invSqrt3],
  ]
  const radialShells = [0.45, 0.95, 1.65]
  const radialW = [0.22, 0.48, 0.3]

  const gridPoints: Vec3[] = []
  const quadWeights: number[] = []
  const densities: number[] = []
  const gradNorms: number[] = []
  const taus: number[] = []

  const cA = 1 + asymmetry
  const cB = 1 - asymmetry
  const expScale = 0.85

  nuclei.forEach((center, nucIdx) => {
    radialShells.forEach((rad, sIdx) => {
      dirs.forEach((d) => {
        const pt: Vec3 = [center[0] + rad * d[0], center[1] + rad * d[1], center[2] + rad * d[2]]
        const rA = sub3(pt, nuclei[0])
        const rB = sub3(pt, nuclei[1])
        const dA2 = dot3(rA, rA)
        const dB2 = dot3(rB, rB)
        const gA = cA * Math.exp(-expScale * dA2)
        const gB = cB * Math.exp(-expScale * dB2)
        const rho = 0.42 * (gA + gB) + 1e-4

        // Analytical gradient of gA + gB for mGGA inputs
        const gradVec: Vec3 = [
          -2 * expScale * 0.42 * (gA * rA[0] + gB * rB[0]),
          -2 * expScale * 0.42 * (gA * rA[1] + gB * rB[1]),
          -2 * expScale * 0.42 * (gA * rA[2] + gB * rB[2]),
        ]
        const gradNorm = norm3(gradVec)
        // Weizsacker kinetic energy density contribution proxy: |nabla rho|^2 / (8 rho) + Thomas-Fermi term
        const tau = (gradNorm * gradNorm) / (8 * rho) + 0.3 * Math.pow(rho, 5 / 3)

        // Simple partition weight accounting for shell Jacobian 4*pi*r^2
        const w = (radialW[sIdx] * (4 * Math.PI * rad * rad)) / dirs.length / (nucIdx === 0 ? 1 : 1)

        gridPoints.push(pt)
        quadWeights.push(w)
        densities.push(rho)
        gradNorms.push(gradNorm)
        taus.push(tau)
      })
    })
  })

  return { nuclei, gridPoints, quadWeights, densities, gradNorms, taus }
}

/**
 * Eq. (13): Nuclei-centered equivariant density convolution H^(0)^l_{ik} for l in {0, 1, 2}.
 */
export function computeNucleiEmbeddingsH0(
  nuclei: readonly Vec3[],
  gridPoints: readonly Vec3[],
  quadWeights: readonly number[],
  densities: readonly number[],
  lambda: number,
  cutoffC: number,
  numChannels = 4,
  normalizePartition = true,
): IrrepChannelState[] {
  const states: IrrepChannelState[] = nuclei.map(() => ({
    l0: new Array<number>(numChannels).fill(0),
    l1: Array.from({ length: numChannels }, (): Vec3 => [0, 0, 0]),
    l2: Array.from({ length: numChannels }, (): [number, number, number, number, number] => [0, 0, 0, 0, 0]),
  }))

  for (let j = 0; j < gridPoints.length; j++) {
    const rj = gridPoints[j]
    const wRho = quadWeights[j] * densities[j]
    const { alphas, normalizedWeights } = softPartitionDensities(rj, nuclei, 1, lambda)

    for (let i = 0; i < nuclei.length; i++) {
      const partWeight = normalizePartition ? normalizedWeights[i] : alphas[i]
      const diff = sub3(rj, nuclei[i])
      const dist = norm3(diff)
      if (dist <= 1e-12 || dist >= cutoffC) continue

      const y = realSphericalHarmonicsL012(diff)
      for (let k = 0; k < numChannels; k++) {
        // Use filter indices k+1 so k=0 in 1-based oscillatory set never collapses identically to sin(0) = 0
        const gamma = radialFilterGamma(dist, k + 1, cutoffC)
        const coeff = wRho * partWeight * gamma

        states[i].l0[k] += coeff * y.l0[0]
        states[i].l1[k][0] += coeff * y.l1[0]
        states[i].l1[k][1] += coeff * y.l1[1]
        states[i].l1[k][2] += coeff * y.l1[2]
        for (let m = 0; m < 5; m++) {
          states[i].l2[k][m] += coeff * y.l2[m]
        }
      }
    }
  }

  return states
}

/** Eq. (16): EquiLin mixes features of the same irrep order l across channels. */
function equiLin(x: IrrepChannelState, seedBase: number): IrrepChannelState {
  const C = x.l0.length
  const out: IrrepChannelState = {
    l0: new Array<number>(C).fill(0),
    l1: Array.from({ length: C }, (): Vec3 => [0, 0, 0]),
    l2: Array.from({ length: C }, (): [number, number, number, number, number] => [0, 0, 0, 0, 0]),
  }
  for (let k = 0; k < C; k++) {
    for (let kp = 0; kp < C; kp++) {
      const w0 = detWeight(seedBase, k, kp)
      const w1 = detWeight(seedBase + 100, k, kp)
      const w2 = detWeight(seedBase + 200, k, kp)
      out.l0[k] += w0 * x.l0[kp]
      out.l1[k][0] += w1 * x.l1[kp][0]
      out.l1[k][1] += w1 * x.l1[kp][1]
      out.l1[k][2] += w1 * x.l1[kp][2]
      for (let m = 0; m < 5; m++) {
        out.l2[k][m] += w2 * x.l2[kp][m]
      }
    }
  }
  return out
}

/** Eqs. (17)-(18): EquiMLP with C^infinity SiLU gating of l > 0 irreps by W^l X^0. */
function equiMlp(x: IrrepChannelState, seedBase: number): IrrepChannelState {
  const C = x.l0.length
  const lin = equiLin(x, seedBase)
  const act: IrrepChannelState = {
    l0: new Array<number>(C).fill(0),
    l1: Array.from({ length: C }, (): Vec3 => [0, 0, 0]),
    l2: Array.from({ length: C }, (): [number, number, number, number, number] => [0, 0, 0, 0, 0]),
  }
  for (let k = 0; k < C; k++) {
    let z0 = 0
    let z1 = 0
    let z2 = 0
    for (let kp = 0; kp < C; kp++) {
      z0 += detWeight(seedBase + 300, k, kp) * x.l0[kp]
      z1 += detWeight(seedBase + 400, k, kp) * x.l0[kp]
      z2 += detWeight(seedBase + 500, k, kp) * x.l0[kp]
    }
    act.l0[k] = silu(z0)
    const g1 = silu(z1)
    const g2 = silu(z2)
    act.l1[k] = [lin.l1[k][0] * g1, lin.l1[k][1] * g1, lin.l1[k][2] * g1]
    act.l2[k] = [
      lin.l2[k][0] * g2,
      lin.l2[k][1] * g2,
      lin.l2[k][2] * g2,
      lin.l2[k][3] * g2,
      lin.l2[k][4] * g2,
    ]
  }
  return equiLin(act, seedBase + 600)
}

/**
 * Eqs. (15) & (19): One SO(3)-equivariant NequIP-style message passing layer over nuclei point cloud.
 * Couplings included cleanly with algebraic SO(3) covariance:
 *   0 x 0 -> 0, 1 x 1 -> 0, 2 x 2 -> 0
 *   0 x 1 -> 1, 1 x 0 -> 1, 1 x 1 -> 1 (cross), 2 x 1 -> 1 (matrix-vec)
 *   0 x 2 -> 2, 2 x 0 -> 2, 1 x 1 -> 2 (traceless sym outer)
 */
export function runEquivariantMessageStep(
  prevH: readonly IrrepChannelState[],
  nuclei: readonly Vec3[],
  cutoffC: number,
  layerIdx: number,
): IrrepChannelState[] {
  const C = prevH[0].l0.length
  const seed = (layerIdx + 1) * 1000
  const msgSrc = prevH.map((h) => equiMlp(h, seed))

  return nuclei.map((Rt, tIdx) => {
    const conv: IrrepChannelState = {
      l0: new Array<number>(C).fill(0),
      l1: Array.from({ length: C }, (): Vec3 => [0, 0, 0]),
      l2: Array.from({ length: C }, (): [number, number, number, number, number] => [0, 0, 0, 0, 0]),
    }

    for (let sIdx = 0; sIdx < nuclei.length; sIdx++) {
      if (sIdx === tIdx) continue
      const diff = sub3(nuclei[sIdx], Rt)
      const dist = norm3(diff)
      if (dist <= 1e-12) continue

      const yEdge = realSphericalHarmonicsL012(diff)
      const src = msgSrc[sIdx]

      for (let k = 0; k < C; k++) {
        // MLP over radial basis Gamma(|Rs - Rt|)
        const radW00 = silu(radialFilterGamma(dist, k + 1, cutoffC) + 0.25)
        const radW11 = silu(radialFilterGamma(dist, k + 2, cutoffC) + 0.2)
        const radW01 = silu(radialFilterGamma(dist, k + 1, cutoffC) * 0.8 + 0.15)
        const radW21 = silu(radialFilterGamma(dist, k + 2, cutoffC) * 0.7 + 0.15)
        const radW12 = silu(radialFilterGamma(dist, k + 3, cutoffC) * 0.9 + 0.12)

        // l0: (0x0->0) + (1x1->0) + (2x2->0)
        const dot11 = dot3(src.l1[k], yEdge.l1)
        let dot22 = 0
        for (let m = 0; m < 5; m++) dot22 += src.l2[k][m] * yEdge.l2[m]
        conv.l0[k] += radW00 * src.l0[k] * yEdge.l0[0] + radW11 * (dot11 + 0.5 * dot22)

        // l1: (1x0->1) + (0x1->1) + (1x1->1 cross) + (2x1->1 mat-vec)
        const cross11 = cross3(src.l1[k], yEdge.l1)
        const mSrc = l2ToSymTraceless(src.l2[k])
        const matVec21: Vec3 = [
          dot3(mSrc[0], yEdge.l1),
          dot3(mSrc[1], yEdge.l1),
          dot3(mSrc[2], yEdge.l1),
        ]
        for (let axis = 0; axis < 3; axis++) {
          conv.l1[k][axis] +=
            radW01 * (src.l1[k][axis] * yEdge.l0[0] + src.l0[k] * yEdge.l1[axis]) +
            radW11 * 0.35 * cross11[axis] +
            radW21 * 0.45 * matVec21[axis]
        }

        // l2: (2x0->2) + (0x2->2) + (1x1->2 sym traceless outer)
        const a = src.l1[k]
        const b = yEdge.l1
        const tr = dot3(a, b) / 3
        const outer11 = symTracelessToL2([
          [a[0] * b[0] - tr, 0.5 * (a[0] * b[1] + a[1] * b[0]), 0.5 * (a[0] * b[2] + a[2] * b[0])],
          [0.5 * (a[0] * b[1] + a[1] * b[0]), a[1] * b[1] - tr, 0.5 * (a[1] * b[2] + a[2] * b[1])],
          [0.5 * (a[0] * b[2] + a[2] * b[0]), 0.5 * (a[1] * b[2] + a[2] * b[1]), a[2] * b[2] - tr],
        ])
        for (let m = 0; m < 5; m++) {
          conv.l2[k][m] +=
            radW00 * (src.l2[k][m] * yEdge.l0[0] + src.l0[k] * yEdge.l2[m]) +
            radW12 * 0.4 * outer11[m] +
            radW21 * 0.1 * yEdge.l2[m] * src.l0[k]
        }
      }
    }

    const lin1 = equiLin(prevH[tIdx], seed + 700)
    const linSkip = equiLin(prevH[tIdx], seed + 800)
    const sumForMlp: IrrepChannelState = {
      l0: lin1.l0.map((v, k) => v + conv.l0[k]),
      l1: lin1.l1.map((v, k): Vec3 => [v[0] + conv.l1[k][0], v[1] + conv.l1[k][1], v[2] + conv.l1[k][2]]),
      l2: lin1.l2.map((v, k) =>
        [v[0] + conv.l2[k][0], v[1] + conv.l2[k][1], v[2] + conv.l2[k][2], v[3] + conv.l2[k][3], v[4] + conv.l2[k][4]] as [
          number,
          number,
          number,
          number,
          number,
        ],
      ),
    }
    const mlpOut = equiMlp(sumForMlp, seed + 900)

    return {
      l0: mlpOut.l0.map((v, k) => v + linSkip.l0[k]),
      l1: mlpOut.l1.map((v, k): Vec3 => [v[0] + linSkip.l1[k][0], v[1] + linSkip.l1[k][1], v[2] + linSkip.l1[k][2]]),
      l2: mlpOut.l2.map(
        (v, k) =>
          [
            v[0] + linSkip.l2[k][0],
            v[1] + linSkip.l2[k][1],
            v[2] + linSkip.l2[k][2],
            v[3] + linSkip.l2[k][3],
            v[4] + linSkip.l2[k][4],
          ] as [number, number, number, number, number],
      ),
    }
  })
}

/**
 * Eq. (20): Compute non-local feature density g_NL(r) at spatial point r from H^(0..T).
 * Combines angular inner product Y^l(r - R_i)^T H_{ik}^(t)l with radial modulation Gamma(|r - R_i|)^T w(H_i^(t)0).
 */
export function computeNonLocalFeatureDensity(
  r: Vec3,
  nuclei: readonly Vec3[],
  historyH: readonly IrrepChannelState[][],
  lambda: number,
  cutoffC: number,
): number[] {
  const numChannels = historyH[0][0].l0.length
  const gNL = new Array<number>(numChannels).fill(0)

  for (let i = 0; i < nuclei.length; i++) {
    const alpha = gaussianPartitionAlpha(r, nuclei[i], lambda)
    const diff = sub3(r, nuclei[i])
    const dist = norm3(diff)
    if (dist <= 1e-12 || dist >= cutoffC || alpha < 1e-12) continue

    const y = realSphericalHarmonicsL012(diff)
    const gammas = Array.from({ length: numChannels }, (_, k) => radialFilterGamma(dist, k + 1, cutoffC))

    for (let t = 0; t < historyH.length; t++) {
      const hNode = historyH[t][i]
      // Smooth scalar weight function w_k^(t)l(H_i^(t)0)
      const h0Norm = hNode.l0.reduce((acc, v) => acc + v * v, 0)
      const radialMod = gammas.reduce((acc, g, idx) => acc + g * Math.tanh(0.4 * hNode.l0[idx] + 0.1 * h0Norm), 0)

      for (let k = 0; k < numChannels; k++) {
        const ang0 = y.l0[0] * hNode.l0[k]
        const ang1 = dot3(y.l1, hNode.l1[k])
        let ang2 = 0
        for (let m = 0; m < 5; m++) ang2 += y.l2[m] * hNode.l2[k][m]
        const angularSum = ang0 + ang1 + ang2
        gNL[k] += alpha * angularSum * (1 + 0.35 * radialMod)
      }
    }
  }

  return gNL
}

/**
 * Compute Dirac Slater + simple gradient mGGA energy density proxy (hartree per unit electron).
 */
export function baseMetaGgaDensity(rho: number, gradNorm: number, tau: number): number {
  const safeRho = Math.max(1e-12, rho)
  const epsSlater = -(3 / 4) * Math.cbrt((3 / Math.PI) * safeRho)
  const sSq = (gradNorm * gradNorm) / (4 * Math.pow(3 * Math.PI * Math.PI, 2 / 3) * Math.pow(safeRho, 8 / 3))
  const alpha = Math.max(0, (tau - (gradNorm * gradNorm) / (8 * safeRho)) / (0.3 * Math.pow(3 * Math.PI * Math.PI, 2 / 3) * Math.pow(safeRho, 5 / 3) + 1e-10))
  const fx = 1 + 0.12 * Math.tanh(sSq) - 0.04 * Math.tanh(alpha - 1)
  return epsSlater * fx
}

/**
 * Full Eqs. (8), (20)-(22) readout + live SO(3) equivariance & invariance verification.
 */
export interface So3VerificationResult {
  eTotal: number
  eGridPart: number
  eGraphPart: number
  eTotalRotated: number
  energyInvarianceDiff: number
  h0NormDiffMax: number
  h1VectorDiffMax: number
  hTDipoleDiffMax: number
  gNLInvarianceDiff: number
  h0NodeNorms: { nuc0L0: number; nuc0L1: number; nuc0L2: number }
  eAblationCompare: {
    full: number
    noGnn: number
    noGraphReadout: number
    noMgGA: number
  }
}

export function verifyEgxcSo3AndReadouts(params: {
  bondLength: number
  asymmetry: number
  lambda: number
  cutoffC: number
  alphaDeg: number
  betaDeg: number
  gammaDeg: number
  gnnLayers?: number
}): So3VerificationResult {
  const T = params.gnnLayers ?? 2
  const cloud = buildDimerDensityCloud(params.bondLength, params.asymmetry)
  const Q = eulerRotationMatrix(params.alphaDeg, params.betaDeg, params.gammaDeg)

  const rotNuclei = cloud.nuclei.map((n) => rotateVec3(Q, n))
  const rotGrid = cloud.gridPoints.map((pt) => rotateVec3(Q, pt))

  const evalPipeline = (nuclei: readonly Vec3[], grid: readonly Vec3[], useGnn: boolean) => {
    const H0 = computeNucleiEmbeddingsH0(nuclei, grid, cloud.quadWeights, cloud.densities, params.lambda, params.cutoffC, 4, true)
    const history: IrrepChannelState[][] = [H0]
    let curr = H0
    for (let t = 0; t < T; t++) {
      curr = useGnn
        ? runEquivariantMessageStep(curr, nuclei, params.cutoffC, t)
        : curr.map((h) => equiMlp(h, (t + 1) * 500))
      history.push(curr)
    }

    let eGrid = 0
    let eGridNoMgGA = 0
    const gNlFirst = computeNonLocalFeatureDensity(grid[0], nuclei, history, params.lambda, params.cutoffC)

    for (let j = 0; j < grid.length; j++) {
      const rho = cloud.densities[j]
      const gNL = computeNonLocalFeatureDensity(grid[j], nuclei, history, params.lambda, params.cutoffC)
      const gNorm = gNL.reduce((acc, v) => acc + v * v, 0)
      const gammaNL = 1 + 0.14 * Math.tanh(0.25 * gNorm - 0.1 * Math.log(rho + 1e-4))
      const epsMgga = baseMetaGgaDensity(rho, cloud.gradNorms[j], cloud.taus[j])
      eGrid += cloud.quadWeights[j] * rho * gammaNL * epsMgga
      eGridNoMgGA += cloud.quadWeights[j] * rho * (gammaNL - 1) * -0.15
    }

    let eGraph = 0
    for (let t = 0; t < history.length; t++) {
      for (let i = 0; i < nuclei.length; i++) {
        const inv = history[t][i].l0
        const s = inv.reduce((acc, v, idx) => acc + silu(v) * (0.04 + 0.01 * idx), 0)
        eGraph += -0.025 * Math.tanh(s)
      }
    }

    return { H0, history, curr, gNlFirst, eGrid, eGraph, eTotal: eGrid + eGraph, eGridNoMgGA }
  }

  const base = evalPipeline(cloud.nuclei, cloud.gridPoints, true)
  const rot = evalPipeline(rotNuclei, rotGrid, true)
  const noGnn = evalPipeline(cloud.nuclei, cloud.gridPoints, false)

  // Verify H0 norms and vector covariance
  let h0NormDiffMax = 0
  let h1VectorDiffMax = 0
  for (let i = 0; i < cloud.nuclei.length; i++) {
    const n0 = base.H0[i].l0.reduce((s, v) => s + v * v, 0)
    const r0 = rot.H0[i].l0.reduce((s, v) => s + v * v, 0)
    h0NormDiffMax = Math.max(h0NormDiffMax, Math.abs(Math.sqrt(n0) - Math.sqrt(r0)))

    for (let k = 0; k < base.H0[i].l1.length; k++) {
      const qv = rotateVec3(Q, base.H0[i].l1[k])
      const rv = rot.H0[i].l1[k]
      h1VectorDiffMax = Math.max(h1VectorDiffMax, norm3(sub3(qv, rv)))
    }
  }

  let hTDipoleDiffMax = 0
  for (let i = 0; i < cloud.nuclei.length; i++) {
    for (let k = 0; k < base.curr[i].l1.length; k++) {
      const qv = rotateVec3(Q, base.curr[i].l1[k])
      const rv = rot.curr[i].l1[k]
      hTDipoleDiffMax = Math.max(hTDipoleDiffMax, norm3(sub3(qv, rv)))
    }
  }

  let gNLInvarianceDiff = 0
  for (let k = 0; k < base.gNlFirst.length; k++) {
    gNLInvarianceDiff = Math.max(gNLInvarianceDiff, Math.abs(base.gNlFirst[k] - rot.gNlFirst[k]))
  }

  const l0Norm = Math.sqrt(base.H0[0].l0.reduce((s, v) => s + v * v, 0))
  const l1Norm = Math.sqrt(base.H0[0].l1.reduce((s, v) => s + dot3(v, v), 0))
  const l2Norm = Math.sqrt(base.H0[0].l2.reduce((s, arr) => s + arr.reduce((a, b) => a + b * b, 0), 0))

  return {
    eTotal: base.eTotal,
    eGridPart: base.eGrid,
    eGraphPart: base.eGraph,
    eTotalRotated: rot.eTotal,
    energyInvarianceDiff: Math.abs(base.eTotal - rot.eTotal),
    h0NormDiffMax,
    h1VectorDiffMax,
    hTDipoleDiffMax,
    gNLInvarianceDiff,
    h0NodeNorms: { nuc0L0: l0Norm, nuc0L1: l1Norm, nuc0L2: l2Norm },
    eAblationCompare: {
      full: base.eTotal,
      noGnn: noGnn.eTotal,
      noGraphReadout: base.eGrid,
      noMgGA: base.eGridNoMgGA + base.eGraph,
    },
  }
}

// ============================================================================
// 3. Differentiable Minimal-Basis 2x2 H2 KS-SCF + Pulay DIIS (Appendices B-E)
// ============================================================================

type Mat2 = [[number, number], [number, number]]

function mat2Mul(A: Mat2, B: Mat2): Mat2 {
  return [
    [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
    [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
  ]
}

function mat2Trace(A: Mat2): number {
  return A[0][0] + A[1][1]
}

function mat2FrobNorm(A: Mat2): number {
  return Math.hypot(A[0][0], A[0][1], A[1][0], A[1][1])
}

/** Exact closed-form eigendecomposition of real symmetric 2x2 matrix A = V diag(lam) V^T (lam0 <= lam1). */
export function eighSym2x2(A: Mat2): { values: [number, number]; vectors: Mat2 } {
  const a = A[0][0]
  const b = 0.5 * (A[0][1] + A[1][0])
  const d = A[1][1]
  const avg = 0.5 * (a + d)
  const diff = 0.5 * (a - d)
  const r = Math.hypot(diff, b)
  const lam0 = avg - r
  const lam1 = avg + r

  let c = 1
  let s = 0
  if (r > 1e-14) {
    // theta: diagonalizes A into diag(lam0, lam1) with c^2 + s^2 = 1
    if (diff >= 0) {
      s = Math.sqrt(0.5 * (1 + diff / r))
      c = b / (2 * r * s)
      // Ensure [c, -s] corresponds to lam0
      const e0 = a * c * c - 2 * b * c * s + d * s * s
      if (Math.abs(e0 - lam0) > Math.abs(e0 - lam1)) {
        const tmp = c
        c = s
        s = -tmp
      }
    } else {
      c = Math.sqrt(0.5 * (1 - diff / r))
      s = -b / (2 * r * c)
      const e0 = a * c * c + 2 * b * c * s + d * s * s
      if (Math.abs(e0 - lam0) > Math.abs(e0 - lam1)) {
        const tmp = c
        c = -s
        s = tmp
      }
      s = -s
    }
  }
  // Double-check orientation directly via Rayleigh quotient
  const v0: [number, number] = [c, -s]
  const v1: [number, number] = [s, c]
  const ray0 = v0[0] * (a * v0[0] + b * v0[1]) + v0[1] * (b * v0[0] + d * v0[1])
  if (ray0 > lam0 + 1e-8) {
    return {
      values: [lam0, lam1],
      vectors: [
        [v1[0], v0[0]],
        [v1[1], v0[1]],
      ],
    }
  }
  return {
    values: [lam0, lam1],
    vectors: [
      [v0[0], v1[0]],
      [v0[1], v1[1]],
    ],
  }
}

/** Simple linear solver Ax = b for small DIIS matrix using partial pivoting Gaussian elimination. */
function solveLinearSystem(A: number[][], b: number[]): number[] | null {
  const n = b.length
  const M = A.map((row, idx) => [...row, b[idx]])
  for (let i = 0; i < n; i++) {
    let pivot = i
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(M[r][i]) > Math.abs(M[pivot][i])) pivot = r
    }
    if (Math.abs(M[pivot][i]) < 1e-12) return null
    ;[M[i], M[pivot]] = [M[pivot], M[i]]
    const diag = M[i][i]
    for (let c = i; c <= n; c++) M[i][c] /= diag
    for (let r = 0; r < n; r++) {
      if (r === i) continue
      const f = M[r][i]
      for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c]
    }
  }
  return M.map((row) => row[n])
}

export interface ScfStepTrace {
  iter: number
  energy: number
  diisResidualNorm: number
  fockNonLocalNorm: number
  bondDensity: number // off-diagonal P_01 measuring covalent bonding accumulation
}

export interface DiffScfRunResult {
  convergedEnergy: number
  lossOverLastSteps: number
  nuclearRepulsion: number
  electronicEnergy: number
  nonLocalFockNorm: number
  densityChangeVsLocal: number
  dEnergyDThetaFD: number
  trace: ScfStepTrace[]
}

/**
 * Genuine minimal-basis closed-shell 2-electron SCF solver for polarized H_2-like dimer (R in bohr):
 * Integrates core H + two-electron Coulomb J + quadrature LDA + EG-XC non-local term,
 * supporting Pulay DIIS (Eqs. 48-50), precycle mixing Eq. (41), and Eq. (23) multi-step loss.
 */
export function runDifferentiableScfToy(params: {
  bondR: number
  thetaNL: number
  targetEnergy?: number
  useDiis?: boolean
  alphaPrecycleMix?: number // Eq. (41): -1 = P_standard, +1 = P_precycle
  maxIters?: number
  iLoss?: number
  embedType?: 'density' | 'nuclear-charge' // contrast EG-XC rho-embedding vs FF Z_i-embedding
}): DiffScfRunResult {
  const R = Math.max(0.7, Math.min(4.0, params.bondR))
  const useDiis = params.useDiis ?? true
  const maxIters = params.maxIters ?? EGXC_ARCH_PARAMS.scfIterations
  const iLoss = params.iLoss ?? EGXC_ARCH_PARAMS.iLoss
  const alphaMix = params.alphaPrecycleMix ?? 1.0
  const embedType = params.embedType ?? 'density'

  const evalForTheta = (thetaVal: number) => {
    const zeta = 1.24
    const s01 = (1 + zeta * R + (zeta * zeta * R * R) / 3) * Math.exp(-zeta * R)
    const S: Mat2 = [
      [1, s01],
      [s01, 1],
    ]
    const sEig = eighSym2x2(S)
    const lamInvSqrt: [number, number] = [1 / Math.sqrt(sEig.values[0]), 1 / Math.sqrt(sEig.values[1])]
    const V = sEig.vectors
    const X: Mat2 = [
      [V[0][0] * lamInvSqrt[0] * V[0][0] + V[0][1] * lamInvSqrt[1] * V[0][1], V[0][0] * lamInvSqrt[0] * V[1][0] + V[0][1] * lamInvSqrt[1] * V[1][1]],
      [V[1][0] * lamInvSqrt[0] * V[0][0] + V[1][1] * lamInvSqrt[1] * V[0][1], V[1][0] * lamInvSqrt[0] * V[1][0] + V[1][1] * lamInvSqrt[1] * V[1][1]],
    ]

    // Asymmetric slight site perturbation (modeling local environment difference)
    const h00 = -1.12 - 0.85 / Math.sqrt(R * R + 0.6)
    const h11 = h00 - 0.08 // slight asymmetry so orbital density relaxes non-trivially!
    const h01 = -1.1 * s01 * (1 + 0.35 * Math.exp(-0.5 * R))
    const Hcore: Mat2 = [
      [h00, h01],
      [h01, h11],
    ]

    // Two-electron J contraction surrogate (consistent with symmetric density matrix P)
    const jOnSite = 0.72
    const jCross = 0.65 / Math.sqrt(R * R + 0.8)
    const jExchMix = 0.32 * s01

    // Real 1D quadrature grid along the bond axis z in [-3.5, 3.5] evaluating rho(z) = chi(z)^T P chi(z)
    const zGrid: number[] = []
    const wGrid: number[] = []
    const nPts = 21
    const zMin = -R / 2 - 2.2
    const zMax = R / 2 + 2.2
    const dz = (zMax - zMin) / (nPts - 1)
    for (let p = 0; p < nPts; p++) {
      zGrid.push(zMin + p * dz)
      wGrid.push(p === 0 || p === nPts - 1 ? 0.5 * dz : dz)
    }

    const chiAtZ = (z: number): [number, number] => {
      const n0 = Math.sqrt(zeta / Math.PI)
      const g0 = n0 * Math.exp(-zeta * Math.abs(z + R / 2))
      const g1 = n0 * Math.exp(-zeta * Math.abs(z - R / 2))
      return [g0, g1]
    }

    // Eq. (41): Interpolate between localized standard initial guess and core-guess precycle
    const mixW = (1 + alphaMix) / 2
    const P_std: Mat2 = [
      [1 / (1 + s01 * 0.1), 0.05],
      [0.05, 1 / (1 + s01 * 0.1)],
    ]
    const coreEig = eighSym2x2(mat2Mul(X, mat2Mul(Hcore, X)))
    const cCore0: [number, number] = [
      X[0][0] * coreEig.vectors[0][0] + X[0][1] * coreEig.vectors[1][0],
      X[1][0] * coreEig.vectors[0][0] + X[1][1] * coreEig.vectors[1][0],
    ]
    const P_pre: Mat2 = [
      [2 * cCore0[0] * cCore0[0], 2 * cCore0[0] * cCore0[1]],
      [2 * cCore0[1] * cCore0[0], 2 * cCore0[1] * cCore0[1]],
    ]
    let P: Mat2 = [
      [mixW * P_pre[0][0] + (1 - mixW) * P_std[0][0], mixW * P_pre[0][1] + (1 - mixW) * P_std[0][1]],
      [mixW * P_pre[1][0] + (1 - mixW) * P_std[1][0], mixW * P_pre[1][1] + (1 - mixW) * P_std[1][1]],
    ]

    const fockHist: Mat2[] = []
    const errHist: Mat2[] = []
    const trace: ScfStepTrace[] = []
    const eNuc = 1 / R

    for (let it = 1; it <= maxIters; it++) {
      // Quadrature evaluation of E_XC and exact analytical derivative dE_XC/dP (Eq. 36-37)
      const dXc_dP: Mat2 = [
        [0, 0],
        [0, 0],
      ]
      const dNL_dP: Mat2 = [
        [0, 0],
        [0, 0],
      ]

      const Jmat: Mat2 = [
        [P[0][0] * jOnSite + P[1][1] * jCross, P[0][1] * jExchMix],
        [P[1][0] * jExchMix, P[1][1] * jOnSite + P[0][0] * jCross],
      ]

      // Exact two-pass quadrature for E_XC[P] and analytical chain-rule gradient dE_XC/dP (Eqs. 36-37)
      const rhoArr = new Array<number>(zGrid.length)
      const probeArr = new Array<number>(zGrid.length)
      let gBondDensity = 0
      for (let q = 0; q < zGrid.length; q++) {
        const chi = chiAtZ(zGrid[q])
        const rhoQ = Math.max(
          1e-10,
          P[0][0] * chi[0] * chi[0] + 2 * P[0][1] * chi[0] * chi[1] + P[1][1] * chi[1] * chi[1],
        )
        const probe = Math.exp(-((zGrid[q] * zGrid[q]) / 1.2))
        rhoArr[q] = rhoQ
        probeArr[q] = probe
        gBondDensity += wGrid[q] * rhoQ * probe
      }

      const tanhG = Math.tanh(0.8 * gBondDensity)
      const sech2G = 1 - tanhG * tanhG
      const cx = -0.68
      let eXc = 0
      let dExc_dg = 0
      for (let q = 0; q < zGrid.length; q++) {
        const baseE = cx * Math.pow(rhoArr[q], 4 / 3)
        const nlGate = embedType === 'density' ? 1 + thetaVal * tanhG * probeArr[q] : 1
        eXc += wGrid[q] * baseE * nlGate
        if (embedType === 'density') {
          dExc_dg += wGrid[q] * baseE * thetaVal * sech2G * 0.8 * probeArr[q]
        }
      }

      for (let q = 0; q < zGrid.length; q++) {
        const chi = chiAtZ(zGrid[q])
        const w = wGrid[q]
        const dBase_dRho = (4 / 3) * cx * Math.pow(rhoArr[q], 1 / 3)
        const nlGate = embedType === 'density' ? 1 + thetaVal * tanhG * probeArr[q] : 1
        const dLocal = w * dBase_dRho * nlGate
        const dNLOnly = embedType === 'density' ? w * dBase_dRho * (nlGate - 1) + dExc_dg * w * probeArr[q] : 0
        const dTot_dRho = dLocal + (embedType === 'density' ? dExc_dg * w * probeArr[q] : 0)

        for (let mu = 0; mu < 2; mu++) {
          for (let nu = 0; nu < 2; nu++) {
            dXc_dP[mu][nu] += dTot_dRho * chi[mu] * chi[nu]
            dNL_dP[mu][nu] += dNLOnly * chi[mu] * chi[nu]
          }
        }
      }

      // If Z-only embedding, add coordinate-only shift directly (dE_Z / dP === 0)
      if (embedType === 'nuclear-charge') {
        eXc += -0.05 * thetaVal * Math.exp(-0.4 * R)
      }

      const Fraw: Mat2 = [
        [Hcore[0][0] + Jmat[0][0] + dXc_dP[0][0], Hcore[0][1] + Jmat[0][1] + dXc_dP[0][1]],
        [Hcore[1][0] + Jmat[1][0] + dXc_dP[1][0], Hcore[1][1] + Jmat[1][1] + dXc_dP[1][1]],
      ]

      // Eq. (48): DIIS commutator error matrix e_k = X^T (F P S - S P F) X
      const FPS = mat2Mul(Fraw, mat2Mul(P, S))
      const SPF = mat2Mul(S, mat2Mul(P, Fraw))
      const comm: Mat2 = [
        [FPS[0][0] - SPF[0][0], FPS[0][1] - SPF[0][1]],
        [FPS[1][0] - SPF[1][0], FPS[1][1] - SPF[1][1]],
      ]
      const ek = mat2Mul(X, mat2Mul(comm, X))
      const residual = mat2FrobNorm(ek)

      const eElec =
        mat2Trace(mat2Mul(P, Hcore)) + 0.5 * mat2Trace(mat2Mul(P, Jmat)) + eXc
      const totalE = eElec + eNuc

      trace.push({
        iter: it,
        energy: totalE,
        diisResidualNorm: residual,
        fockNonLocalNorm: mat2FrobNorm(dNL_dP),
        bondDensity: P[0][1],
      })

      fockHist.push(Fraw)
      errHist.push(ek)
      // In a 2x2 real symmetric AO space, the skew-symmetric commutator e_k is rank-1 (1 DOF),
      // so keeping m <= 2 vectors avoids an exactly singular B Gram matrix in DIIS (Eq. 50).
      if (fockHist.length > 2) {
        fockHist.shift()
        errHist.shift()
      }

      // Eq. (49)-(50): DIIS extrapolation when enabled and >=2 vectors stored
      let Fsolve = Fraw
      if (useDiis && fockHist.length >= 2) {
        const m = fockHist.length
        const B: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(m + 1).fill(0))
        const rhs = new Array<number>(m + 1).fill(0)
        for (let a = 0; a < m; a++) {
          for (let b = 0; b < m; b++) {
            B[a][b] =
              errHist[a][0][0] * errHist[b][0][0] +
              errHist[a][0][1] * errHist[b][0][1] +
              errHist[a][1][0] * errHist[b][1][0] +
              errHist[a][1][1] * errHist[b][1][1]
          }
          B[a][m] = -1
          B[m][a] = -1
        }
        B[m][m] = 0
        rhs[m] = -1
        const sol = solveLinearSystem(B, rhs)
        if (sol && Math.abs(sol[0]) + Math.abs(sol[1]) < 12) {
          const Fdiis: Mat2 = [
            [0, 0],
            [0, 0],
          ]
          for (let a = 0; a < m; a++) {
            Fdiis[0][0] += sol[a] * fockHist[a][0][0]
            Fdiis[0][1] += sol[a] * fockHist[a][0][1]
            Fdiis[1][0] += sol[a] * fockHist[a][1][0]
            Fdiis[1][1] += sol[a] * fockHist[a][1][1]
          }
          Fsolve = Fdiis
        }
      }

      // Eq. (40): Ordinary eigenvalue problem F_tilde = X^T F X
      const Ftilde = mat2Mul(X, mat2Mul(Fsolve, X))
      const fEig = eighSym2x2(Ftilde)
      const c0: [number, number] = [
        X[0][0] * fEig.vectors[0][0] + X[0][1] * fEig.vectors[1][0],
        X[1][0] * fEig.vectors[0][0] + X[1][1] * fEig.vectors[1][0],
      ]
      const Pnext: Mat2 = [
        [2 * c0[0] * c0[0], 2 * c0[0] * c0[1]],
        [2 * c0[1] * c0[0], 2 * c0[1] * c0[1]],
      ]

      // Gentle damping when DIIS is off so damped vs DIIS rate contrast is physically faithful
      const damp = useDiis ? 1.0 : 0.45
      P = [
        [damp * Pnext[0][0] + (1 - damp) * P[0][0], damp * Pnext[0][1] + (1 - damp) * P[0][1]],
        [damp * Pnext[1][0] + (1 - damp) * P[1][0], damp * Pnext[1][1] + (1 - damp) * P[1][1]],
      ]
    }

    return { P, trace, eNuc }
  }

  const res = evalForTheta(params.thetaNL)
  const epsFD = 1e-4
  const resPlus = evalForTheta(params.thetaNL + epsFD)
  const resMinus = evalForTheta(params.thetaNL - epsFD)
  const baseThetaZero = evalForTheta(0)

  const lastE = res.trace[res.trace.length - 1].energy
  const ePlus = resPlus.trace[resPlus.trace.length - 1].energy
  const eMinus = resMinus.trace[resMinus.trace.length - 1].energy
  const dEnergyDThetaFD = (ePlus - eMinus) / (2 * epsFD)

  const target = params.targetEnergy ?? lastE
  const tail = res.trace.slice(Math.max(0, res.trace.length - iLoss))
  const lossOverLastSteps = tail.reduce((acc, s) => acc + Math.pow(target - s.energy, 2), 0)

  return {
    convergedEnergy: lastE,
    lossOverLastSteps,
    nuclearRepulsion: res.eNuc,
    electronicEnergy: lastE - res.eNuc,
    nonLocalFockNorm: res.trace[res.trace.length - 1].fockNonLocalNorm,
    densityChangeVsLocal: Math.abs(
      res.P[0][1] - baseThetaZero.P[0][1],
    ) + Math.abs(res.P[0][0] - baseThetaZero.P[0][0]),
    dEnergyDThetaFD,
    trace: res.trace,
  }
}

// ============================================================================
// 4. Appendix M Complexity & Figure 7 Runtime Analyzer + Benchmark Metrics
// ============================================================================

export interface ComplexityEstimate {
  nAtoms: number
  nBas: number
  nAux: number
  nQuad: number
  eriExactOps: number
  eriDensityFitOps: number
  exactExchangeOps: number
  egxcGnnOps: number
  egxcGridOps: number
  densityFitSpeedup: number
}

/** Appendix D & M asymptotic operation counts. */
export function estimateEgxcComplexity(nAtoms: number, basisPerAtom = 12, quadPerAtom = 350): ComplexityEstimate {
  const nBas = nAtoms * basisPerAtom
  const nAux = Math.round(nBas * 2.8)
  const nQuad = nAtoms * quadPerAtom
  const { d, lMax, T } = EGXC_ARCH_PARAMS

  const eriExactOps = Math.pow(nBas, 4)
  const eriDensityFitOps = Math.pow(nBas, 2) * nAux
  const exactExchangeOps = Math.pow(nBas, 3) * nAux
  const egxcGnnOps = Math.pow(nAtoms, 2) * d * Math.pow(lMax, 3) * T + nAtoms * d * d * lMax * T
  const egxcGridOps = nQuad * Math.pow(nBas, 2) + 2 * nQuad * d * lMax

  return {
    nAtoms,
    nBas,
    nAux,
    nQuad,
    eriExactOps,
    eriDensityFitOps,
    exactExchangeOps,
    egxcGnnOps,
    egxcGridOps,
    densityFitSpeedup: eriExactOps / eriDensityFitOps,
  }
}

/** Exact Figure 7 comparison at any cumulene index N in {2, 4, ..., 36}. */
export function getCumuleneRuntimeSummary(chainN: number): {
  nCarbons: number
  nElectrons: number
  runtimes: Record<string, number>
  overheadVsDickPct: number
  b3lypSlowdownPct: number
  wb97xSlowdownPct: number
} {
  let bestIdx = 0
  let bestDist = Infinity
  FIG7_CUMULENE_NS.forEach((nVal, idx) => {
    const dist = Math.abs(nVal - chainN)
    if (dist < bestDist) {
      bestDist = dist
      bestIdx = idx
    }
  })

  const nCarbons = FIG7_CUMULENE_NS[bestIdx]
  // Cumulene C_N H_4 has 6*N + 4 electrons
  const nElectrons = 6 * nCarbons + 4
  const runtimes: Record<string, number> = {}
  FIG7_RUNTIME_SERIES.forEach((s) => {
    runtimes[s.key] = s.timesSec[bestIdx]
  })

  const egxc = runtimes['EG-XC']
  const dick = runtimes['Dick2021']
  const b3lyp = runtimes['B3LYP']
  const wb97x = runtimes['wB97X']

  return {
    nCarbons,
    nElectrons,
    runtimes,
    overheadVsDickPct: ((egxc - dick) / dick) * 100,
    b3lypSlowdownPct: ((b3lyp - egxc) / egxc) * 100,
    wb97xSlowdownPct: ((wb97x - egxc) / egxc) * 100,
  }
}

/** Compute exact MD17 mean MAE across the 5 molecules and compare EG-XC vs Dick (2021). */
export function computeMd17Summary(): {
  meanByMethod: Record<'ff_schnet' | 'ff_painn' | 'ff_nequip' | 'delta_schnet' | 'delta_painn' | 'delta_nequip' | 'dft_dick' | 'dft_egxc', number>
  egxcWinsCount: number
  egxcMeanRatioToDick: number
} {
  const keys = [
    'ff_schnet',
    'ff_painn',
    'ff_nequip',
    'delta_schnet',
    'delta_painn',
    'delta_nequip',
    'dft_dick',
    'dft_egxc',
  ] as const

  const meanByMethod = {} as Record<(typeof keys)[number], number>
  keys.forEach((k) => {
    meanByMethod[k] = MD17_TABLE.reduce((acc, r) => acc + r[k], 0) / MD17_TABLE.length
  })

  let egxcWinsCount = 0
  MD17_TABLE.forEach((r) => {
    const minVal = Math.min(...keys.map((k) => r[k]))
    if (r.dft_egxc <= minVal + 1e-12) egxcWinsCount++
  })

  return {
    meanByMethod,
    egxcWinsCount,
    egxcMeanRatioToDick: meanByMethod.dft_dick / meanByMethod.dft_egxc,
  }
}

/** Decompose 3BPA constant energy offset error vs PES shape error: Offset = AbsMAE - RelMAE. */
export function computeThreeBpaOffsetAnalysis(): ReadonlyArray<{
  testSet: string
  relEgxc: number
  absEgxc: number
  offsetGapEgxc: number
  relNextBest: number
  egxcReductionPct: number
}> {
  return THREE_BPA_REL_TABLE.map((relRow, idx) => {
    const absRow = THREE_BPA_ABS_TABLE[idx]
    const baselines = [
      relRow.ff_schnet,
      relRow.ff_painn,
      relRow.ff_nequip,
      relRow.delta_schnet,
      relRow.delta_painn,
      relRow.delta_nequip,
      relRow.dft_dick,
    ]
    const relNextBest = Math.min(...baselines)
    return {
      testSet: relRow.testSet,
      relEgxc: relRow.dft_egxc,
      absEgxc: absRow.dft_egxc,
      offsetGapEgxc: +(absRow.dft_egxc - relRow.dft_egxc).toFixed(2),
      relNextBest,
      egxcReductionPct: ((relNextBest - relRow.dft_egxc) / relNextBest) * 100,
    }
  })
}

/** Compute QM9 size-extrapolation statistics verifying the paper's 5x data-efficiency claim. */
export function computeQm9ExtrapolationStats(): {
  numColumns: number
  qm9_6_egxcOn9: number
  qm9_7_bestBaselineOn9: number
  qm9_7_egxcOn9: number
  egxcImprovementAtQm9_7On9Pct: number
  egxcBeatingDickRatioAtQm9_6_on9: number
} {
  const qm9_6_9Idx = QM9_COLUMNS.findIndex((c) => c.trainMaxHeavy === 6 && c.testHeavy === 9)
  const qm9_7_9Idx = QM9_COLUMNS.findIndex((c) => c.trainMaxHeavy === 7 && c.testHeavy === 9)
  const egxcRow = QM9_HEATMAP_ROWS.find((r) => r.method === 'EG-XC')!
  const dickRow = QM9_HEATMAP_ROWS.find((r) => r.method === 'Dick')!
  const baselines = QM9_HEATMAP_ROWS.filter((r) => r.method !== 'EG-XC')
  const qm9_7_bestBaselineOn9 = Math.min(...baselines.map((b) => b.values[qm9_7_9Idx]))

  return {
    numColumns: QM9_COLUMNS.length,
    qm9_6_egxcOn9: egxcRow.values[qm9_6_9Idx],
    qm9_7_bestBaselineOn9,
    qm9_7_egxcOn9: egxcRow.values[qm9_7_9Idx],
    egxcImprovementAtQm9_7On9Pct:
      ((qm9_7_bestBaselineOn9 - egxcRow.values[qm9_7_9Idx]) / qm9_7_bestBaselineOn9) * 100,
    egxcBeatingDickRatioAtQm9_6_on9: dickRow.values[qm9_6_9Idx] / egxcRow.values[qm9_6_9Idx],
  }
}
