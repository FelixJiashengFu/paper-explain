/**
 * Pure-TS numerical core for the LigninPAGE walkthrough.
 *
 * Every function here reproduces a formula or a reported statistic from
 * Camposano et al., "LigninPAGE: Population-Aware Generative Modeling of Lignin
 * Ensembles for Atomistic Simulations" (ChemRxiv 15008225/v2).
 * Nothing in this file is fitted; values come from the manuscript tables.
 */

export type LinkageId = 'bO4' | 'b5' | 'bb' | 'b1' | 'aO4' | '55' | '4O5'
export type MonomerId = 'H' | 'G' | 'S'

export interface MolecularWeightStats {
  n: number
  mn: number
  mw: number
  pdi: number
}

/** Eq. (1)–(3): Mn, Mw and PDI of a batch B of N molecules. */
export function molecularWeightStats(weights: readonly number[]): MolecularWeightStats {
  const n = weights.length
  if (n === 0) return { n: 0, mn: 0, mw: 0, pdi: 0 }
  let sum = 0
  let sumSq = 0
  for (const w of weights) {
    sum += w
    sumSq += w * w
  }
  const mn = sum / n
  const mw = sumSq / sum
  return { n, mn, mw, pdi: mn > 0 ? mw / mn : 0 }
}

export interface CompositionCounts {
  H: number
  G: number
  S: number
}

export function compositionFractions(counts: CompositionCounts): CompositionCounts {
  const total = counts.H + counts.G + counts.S
  if (total <= 0) return { H: 0, G: 0, S: 0 }
  return { H: counts.H / total, G: counts.G / total, S: counts.S / total }
}

/**
 * Directional contribution for a categorical descriptor k (monomer composition or
 * linkage distribution): c_{i,k}(B) = f_{i,k} · (t_k − p_k(B)).
 * `feature` is the molecule's normalized feature vector, `target` the target
 * distribution and `batch` the distribution measured in the current batch.
 */
export function directionalContribution(
  feature: readonly number[],
  target: readonly number[],
  batch: readonly number[],
): number {
  let acc = 0
  for (let k = 0; k < target.length; k++) {
    acc += (feature[k] ?? 0) * ((target[k] ?? 0) - (batch[k] ?? 0))
  }
  return acc
}

/**
 * Eq. (4): bounded molecule-specific score s_{i,k} = clip(1/2 + c_{i,k}(B)/(2 τ_k), 0, 1).
 * 0.5 is neutral, >0.5 aligns with the required correction, <0.5 opposes it.
 */
export function boundedDescriptorScore(c: number, tau: number): number {
  if (tau <= 0) return 0.5
  return Math.min(1, Math.max(0, 0.5 + c / (2 * tau)))
}

/**
 * Branching directional contribution:
 * c_{i,b}(B) = sgn(b̄ − b_t)(b_i − b̄).
 * Positive when the molecule sits on the side of the batch mean that moves the
 * batch mean toward the target.
 */
export function branchingContribution(bi: number, batchMean: number, target: number): number {
  const dir = Math.sign(batchMean - target)
  return dir * (bi - batchMean)
}

/**
 * Fixed population proportions for the three molecular-weight groups used by the
 * Miscanthus-conditioned run (paper Methods p. 22): lightest 51.3 %, heaviest 20 %,
 * the remainder intermediate.
 */
export const MW_GROUPS = {
  lightFraction: 0.513,
  heavyFraction: 0.2,
  miscanthus: { light: 389, intermediate: 1240, heavy: 3425 },
} as const

/**
 * Molecular-weight directional contribution for a molecule in group g:
 * c_{i,M}(B) = sgn(T_g − m̄_g)(m_i − m̄_g).
 */
export function mwContribution(mi: number, groupMean: number, reference: number): number {
  return Math.sign(reference - groupMean) * (mi - groupMean)
}

export interface GroupAssignment {
  /** index of the molecule in the input array */
  index: number
  group: 'light' | 'intermediate' | 'heavy'
  reference: number
  groupMean: number
  contribution: number
}

/**
 * Rank a batch by molecular weight and assign each molecule to the light /
 * intermediate / heavy group in fixed proportions, then score it against its
 * group's reference value. Group membership therefore shifts as the population evolves.
 */
export function assignMolecularWeightGroups(
  weights: readonly number[],
  refs: { light: number; intermediate: number; heavy: number } = MW_GROUPS.miscanthus,
): GroupAssignment[] {
  const n = weights.length
  if (n === 0) return []
  const order = weights.map((w, i) => ({ w, i })).sort((a, b) => a.w - b.w)
  const nLight = Math.round(n * MW_GROUPS.lightFraction)
  const nHeavy = Math.round(n * MW_GROUPS.heavyFraction)
  const labels: Array<'light' | 'intermediate' | 'heavy'> = new Array(n)
  for (let r = 0; r < n; r++) {
    const idx = order[r].i
    labels[idx] = r < nLight ? 'light' : r >= n - nHeavy ? 'heavy' : 'intermediate'
  }
  const sums: Record<string, number> = { light: 0, intermediate: 0, heavy: 0 }
  const counts: Record<string, number> = { light: 0, intermediate: 0, heavy: 0 }
  for (let i = 0; i < n; i++) {
    sums[labels[i]] += weights[i]
    counts[labels[i]] += 1
  }
  const means = {
    light: counts.light ? sums.light / counts.light : 0,
    intermediate: counts.intermediate ? sums.intermediate / counts.intermediate : 0,
    heavy: counts.heavy ? sums.heavy / counts.heavy : 0,
  }
  const out: GroupAssignment[] = []
  for (let i = 0; i < n; i++) {
    const g = labels[i]
    out.push({
      index: i,
      group: g,
      reference: refs[g],
      groupMean: means[g],
      contribution: mwContribution(weights[i], means[g], refs[g]),
    })
  }
  return out
}

/** Eq. (5): weighted average of active descriptor scores, R_i ∈ [0, 1]. */
export function aggregateReward(scores: readonly number[], weights: readonly number[]): number {
  let num = 0
  let den = 0
  for (let k = 0; k < scores.length; k++) {
    const a = weights[k] ?? 0
    num += a * scores[k]
    den += a
  }
  return den > 0 ? num / den : 0
}

/**
 * Agreement score used for Fig. 5: 100 · clip(1 − d(μ, v), 0, 1).
 * - molecular weight: d = |μ − v| / v (relative absolute error)
 * - branching: d = |μ − v| (absolute difference of branching fractions)
 * - monomer / linkage composition: d = ½ Σ |μ_k − v_k| (total variation distance)
 */
export function agreementScore(
  computed: number,
  target: number,
  kind: 'mw' | 'branching' | 'distribution',
): number {
  let d: number
  if (kind === 'mw') d = Math.abs(computed - target) / target
  else if (kind === 'branching') d = Math.abs(computed - target)
  else d = Math.abs(computed - target) / 2
  return 100 * Math.min(1, Math.max(0, 1 - d))
}

/** Total variation distance for a categorical distribution pair. */
export function totalVariationDistance(a: readonly number[], b: readonly number[]): number {
  const n = Math.max(a.length, b.length)
  let acc = 0
  for (let k = 0; k < n; k++) acc += Math.abs((a[k] ?? 0) - (b[k] ?? 0))
  return acc / 2
}

/** Count-Tanimoto similarity S_C(A,B) = Σ min(a_k,b_k) / Σ max(a_k,b_k). */
export function countTanimoto(a: readonly number[], b: readonly number[]): number {
  const n = Math.max(a.length, b.length)
  let num = 0
  let den = 0
  for (let k = 0; k < n; k++) {
    const ak = a[k] ?? 0
    const bk = b[k] ?? 0
    num += Math.min(ak, bk)
    den += Math.max(ak, bk)
  }
  return den > 0 ? num / den : 1
}

export function countTanimotoDistance(a: readonly number[], b: readonly number[]): number {
  return 1 - countTanimoto(a, b)
}

/** Deterministic 32-bit PRNG (mulberry32) so the lab's Monte Carlo runs are reproducible. */
export function createRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function gaussian(rng: () => number, mean: number, sd: number): number {
  let u = 0
  let v = 0
  while (u === 0) u = rng()
  while (v === 0) v = rng()
  return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

/** Rank-based subset selection helper: returns indices of the `k` highest scores. */
export function topKIndices(scores: readonly number[], k: number): number[] {
  return scores
    .map((s, i) => ({ s, i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, Math.max(0, k))
    .map((x) => x.i)
}
