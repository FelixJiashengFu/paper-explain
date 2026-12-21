// Pure-math quaternary-tree electron-number conservation pruning simulator
// mirroring QiankunNet's backtracking-free BFS/DFS sampling (Shang et al., Nat. Commun. 2025).

export function log10Binom(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity
  const r = Math.min(k, n - k)
  let s = 0
  for (let i = 1; i <= r; i += 1) {
    s += Math.log10(n - r + i) - Math.log10(i)
  }
  return s
}

export function fmtHugeCount(log10Val: number): string {
  if (!Number.isFinite(log10Val)) return '0'
  if (log10Val < 7) return Math.round(Math.pow(10, log10Val)).toLocaleString('en-US')
  const exp = Math.floor(log10Val)
  const mant = Math.pow(10, log10Val - exp)
  return `${mant.toFixed(2)} × 10^${exp}`
}

export interface TreeLevelStats {
  level: number // spatial orbital index 1..nSpatial
  rawNodes: number
  validNodes: number
  prunedNodes: number
  minElecAllowed: number
  maxElecAllowed: number
}

/**
 * Exact dynamic-programming count of valid vs pruned branches in a quaternary tree
 * where each spatial orbital adds 0 ('00'), 1 ('01' or '10', multiplicity 2), or 2 ('11') electrons.
 */
export function analyzeQuaternaryTree(nSpatial: number, nElectrons: number): {
  totalSpinOrbs: number
  rawHilbertLog10: number
  conservingLog10: number
  reductionOrders: number
  levels: TreeLevelStats[]
} {
  const totalSpinOrbs = 2 * nSpatial
  const rawHilbertLog10 = totalSpinOrbs * Math.log10(2)
  const conservingLog10 = log10Binom(totalSpinOrbs, nElectrons)
  const reductionOrders = Math.max(0, rawHilbertLog10 - conservingLog10)

  // Track count of surviving prefixes with exactly e electrons using DP.
  let counts = new Map<number, number>([[0, 1]])
  const levels: TreeLevelStats[] = []

  for (let lvl = 1; lvl <= nSpatial; lvl += 1) {
    const remSpinOrbs = 2 * (nSpatial - lvl)
    const minNeeded = Math.max(0, nElectrons - remSpinOrbs)
    const maxAllowed = Math.min(nElectrons, 2 * lvl)
    const nextCounts = new Map<number, number>()
    let rawExpand = 0
    let validNodes = 0

    for (const [ePrev, prefixCnt] of counts.entries()) {
      rawExpand += prefixCnt * 4
      // Choices: 00 (+0, mult 1), 01/10 (+1, mult 2), 11 (+2, mult 1)
      for (const [delta, mult] of [
        [0, 1],
        [1, 2],
        [2, 1],
      ] as const) {
        const eNew = ePrev + delta
        if (eNew >= minNeeded && eNew <= maxAllowed) {
          nextCounts.set(eNew, (nextCounts.get(eNew) ?? 0) + prefixCnt * mult)
          validNodes += prefixCnt * mult
        }
      }
    }

    levels.push({
      level: lvl,
      rawNodes: rawExpand,
      validNodes,
      prunedNodes: rawExpand - validNodes,
      minElecAllowed: minNeeded,
      maxElecAllowed: maxAllowed,
    })
    counts = nextCounts
  }

  return { totalSpinOrbs, rawHilbertLog10, conservingLog10, reductionOrders, levels }
}

/** Exact comparison between QiankunNet's energy and DMRG benchmark (mHa & kcal/mol). */
export function haDiffToUnits(e1Ha: number, e2Ha: number): { mHa: number; kcalMol: number } {
  const diffHa = e1Ha - e2Ha
  return {
    mHa: diffHa * 1000,
    kcalMol: diffHa * 627.509474,
  }
}

/**
 * Computes spin-conserving (singlet/restricted) vs particle-conserving Hilbert space size
 * for N_e electrons in 2*N_orb spin orbitals:
 *   Spin-conserving (N_alpha = ceil(Ne/2), N_beta = floor(Ne/2)): C(N_orb, N_a) * C(N_orb, N_b).
 */
export function spinConservingLog10(nSpatial: number, nElectrons: number): number {
  const na = Math.ceil(nElectrons / 2)
  const nb = Math.floor(nElectrons / 2)
  return log10Binom(nSpatial, na) + log10Binom(nSpatial, nb)
}
