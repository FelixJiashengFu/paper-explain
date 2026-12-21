// Pure-math verifiers for Lou et al. (PRX 14, 021030, 2024):
// 1. Pöschl–Teller potential & unitary Fermi gas scales (Eqs. 1, 32–33)
// 2. Exact BCS & Gorkov pairing gap limits (Eqs. 34–36)
// 3. Exact Cauchy–Binet determinant expansion & binomial scaling C(M, p) (Eqs. 20–30, Fn. 55)

export const DELTA_BCS_UNITARITY = 8 / (Math.E * Math.E) / 0.6 // = (8/e^2) / (3/5) ≈ 1.80439 E_FG
export const DELTA_GORKOV_UNITARITY = DELTA_BCS_UNITARITY / Math.pow(4 * Math.E, 1 / 3) // ≈ 0.81529 E_FG

export function poschlTeller(r: number, mu: number, v0 = 1): number {
  const c = Math.cosh(mu * r)
  return (-2 * v0 * mu * mu) / (c * c)
}

export function ufgScales(rs: number, mu: number): {
  kF: number
  eFG: number
  effectiveRange: number
  kFre: number
} {
  const kF = Math.pow((9 * Math.PI) / 4, 1 / 3) / rs
  const eFG = 0.3 * kF * kF // (3/5) * (kF^2 / 2) in Hartree atomic units
  const effectiveRange = 2 / mu
  const kFre = kF * effectiveRange
  return { kF, eFG, effectiveRange, kFre }
}

/** Odd-even staggering pairing gap (Eq. 34) at odd N (e.g. N=37 => N-1=36, N+1=38): E(37) - 0.5*(E(36)+E(38)). */
export function oddEvenPairingGap(eEvenLow: number, eOdd: number, eEvenHigh: number): number {
  return eOdd - 0.5 * (eEvenLow + eEvenHigh)
}

/** Exact log10 of binomial coefficient C(M, p) without overflow. */
export function log10Binomial(M: number, p: number): number {
  if (p < 0 || p > M) return -Infinity
  const k = Math.min(p, M - p)
  let logSum = 0
  for (let i = 1; i <= k; i += 1) {
    logSum += Math.log10(M - k + i) - Math.log10(i)
  }
  return logSum
}

export function formatBinomial(M: number, p: number): string {
  const log10Val = log10Binomial(M, p)
  if (log10Val < 9) return Math.round(Math.pow(10, log10Val)).toLocaleString('en-US')
  const exp = Math.floor(log10Val)
  const mant = Math.pow(10, log10Val - exp)
  return `${mant.toFixed(2)} × 10^${exp}`
}

function detSmall(mat: number[][]): number {
  const n = mat.length
  if (n === 1) return mat[0][0]
  if (n === 2) return mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0]
  // Recursive Laplace expansion (n <= 4 here)
  let sum = 0
  for (let col = 0; col < n; col += 1) {
    const sub = mat.slice(1).map((row) => [...row.slice(0, col), ...row.slice(col + 1)])
    sum += (col % 2 === 0 ? 1 : -1) * mat[0][col] * detSmall(sub)
  }
  return sum
}

/**
 * Exact Cauchy–Binet verification for Eq. (28)–(30):
 * Given A (p x M) and B (p x M), verifies det(A B^T) == sum_{|J|=p} det(A_J) det(B_J).
 */
export function verifyCauchyBinet(p: number, M: number): {
  detGeminal: number
  cauchyBinetSum: number
  termCount: number
  absDiff: number
  collapsedToSingleSlater: boolean
} {
  // Deterministic well-conditioned orbital matrices A = phi^up, B = phi^down
  const A: number[][] = Array.from({ length: p }, (_, i) =>
    Array.from({ length: M }, (_, m) => Math.sin(0.73 * (i + 1) * (m + 1) + 0.4 * m) + 0.15 * (i === m ? 1 : 0)),
  )
  const B: number[][] = Array.from({ length: p }, (_, i) =>
    Array.from({ length: M }, (_, m) => Math.cos(0.59 * (i + 1) * (m + 2) - 0.3 * i) + 0.2 * (i === m ? 1 : 0)),
  )

  // Geminal matrix G = A B^T (p x p)
  const G: number[][] = Array.from({ length: p }, (_, i) =>
    Array.from({ length: p }, (_, j) => {
      let s = 0
      for (let m = 0; m < M; m += 1) s += A[i][m] * B[j][m]
      return s
    }),
  )
  const detGeminal = detSmall(G)

  // Sum over all p-subsets J of {0..M-1}
  let cauchyBinetSum = 0
  let termCount = 0
  const chosen: number[] = []
  const dfs = (start: number) => {
    if (chosen.length === p) {
      const subA = A.map((row) => chosen.map((c) => row[c]))
      const subB = B.map((row) => chosen.map((c) => row[c]))
      cauchyBinetSum += detSmall(subA) * detSmall(subB)
      termCount += 1
      return
    }
    for (let m = start; m <= M - (p - chosen.length); m += 1) {
      chosen.push(m)
      dfs(m + 1)
      chosen.pop()
    }
  }
  dfs(0)

  return {
    detGeminal,
    cauchyBinetSum,
    termCount,
    absDiff: Math.abs(detGeminal - cauchyBinetSum),
    collapsedToSingleSlater: M === p,
  }
}
