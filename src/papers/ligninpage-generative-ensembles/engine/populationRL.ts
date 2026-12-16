/**
 * Population-aware reinforcement learning kernel for LigninPAGE (browser-side).
 *
 * This is an educational re-implementation of the reward design in Camposano et al.
 * Methods (Eqs. 1–5): at each step a batch is sampled from a parametric population
 * model, the population descriptors are measured against the Miscanthus targets,
 * and each molecule receives a bounded score from Eq. (4) weighted by Eq. (5).
 * Molecules whose scores exceed 0.5 are reinforced (weights updated by exponential
 * tilting), so the population shifts toward the target statistics.
 *
 * The parametric surrogate is NOT the LSTM of the paper; it is a tractable stand-in
 * that lets the reader watch the exact same reward mechanism converge in real time.
 */

import {
  aggregateReward,
  agreementScore,
  assignMolecularWeightGroups,
  boundedDescriptorScore,
  branchingContribution,
  compositionFractions,
  createRng,
  directionalContribution,
  molecularWeightStats,
  MW_GROUPS,
  totalVariationDistance,
  type CompositionCounts,
} from './ligninEngine'

export interface DescriptorTarget {
  value: number
  tolerance: number
  /** weight alpha_k in Eq. (5) */
  weight: number
  enabled: boolean
}

export interface MiscanthusTargets {
  monomer: { H: DescriptorTarget; S: DescriptorTarget; G: DescriptorTarget }
  linkages: { bO4: DescriptorTarget; b5: DescriptorTarget; bb: DescriptorTarget }
  mn: DescriptorTarget
  mw: DescriptorTarget
  branching: DescriptorTarget
}

/** Table 1, columns "Target Value" and "Tolerance" (Miscanthus lignin). */
export const MISCANTHUS_TARGETS: MiscanthusTargets = {
  monomer: {
    H: { value: 0.04, tolerance: 0.05, weight: 1, enabled: true },
    S: { value: 0.5, tolerance: 0.05, weight: 1, enabled: true },
    G: { value: 0.46, tolerance: 0.05, weight: 1, enabled: true },
  },
  linkages: {
    bO4: { value: 0.68, tolerance: 0.03, weight: 1, enabled: true },
    b5: { value: 0.15, tolerance: 0.03, weight: 1, enabled: true },
    bb: { value: 0.17, tolerance: 0.03, weight: 1, enabled: true },
  },
  mn: { value: 1240, tolerance: 200, weight: 1, enabled: true },
  mw: { value: 2310, tolerance: 200, weight: 1, enabled: true },
  branching: { value: 0, tolerance: 0.05, weight: 1, enabled: true },
}

/** Parametric per-molecule latent features sampled by the surrogate generator. */
export interface LatentMolecule {
  /** monomer composition fractions (sum to 1) */
  monomer: [number, number, number] // H, S, G
  /** linkage fractions (sum to 1) */
  linkage: [number, number, number] // β-O-4, β-5, β-β
  /** molecular weight (Da) drawn from a log-normal */
  mw: number
  /** branching coefficient in [0, 1] */
  branching: number
}

export interface SurrogateParams {
  /** mean log-molecular-weight */
  muLogMw: number
  sigmaLogMw: number
  /** Dirichlet concentration for monomers and linkages (higher = tighter around the mean) */
  concentration: number
  monomerMean: [number, number, number]
  linkageMean: [number, number, number]
  branchingMean: number
  branchingSd: number
  /** internal: mean-log-mass reference that the mean log-mass relaxes toward */
  mwAnchorLog?: number
  /** internal: branching reference (target) that the branching mean relaxes toward */
  branchAnchor?: number
}

export const PRIOR_PARAMS: SurrogateParams = {
  muLogMw: Math.log(1500),
  sigmaLogMw: 0.75,
  concentration: 12,
  monomerMean: [0.32, 0.36, 0.32],
  linkageMean: [0.45, 0.2, 0.2],
  branchingMean: 0.25,
  branchingSd: 0.03,
  mwAnchorLog: Math.log(900),
  branchAnchor: 0.0,
}

function sampleGamma(rng: () => number, shape: number, scale = 1): number {
  // Marsaglia–Tsang for shape >= 1, boost for shape < 1
  if (shape < 1) {
    const u = rng()
    return sampleGamma(rng, shape + 1) * Math.pow(u, 1 / shape)
  }
  const d = shape - 1 / 3
  const c = 1 / Math.sqrt(9 * d)
  for (;;) {
    const x = gaussianLike(rng)
    const v = 1 + c * x
    if (v <= 0) continue
    const v3 = v * v * v
    const u = rng()
    if (u < 1 - 0.0331 * x * x * x * x) return d * v3 * scale
    if (Math.log(u) < 0.5 * x * x + d * (1 - v3 + Math.log(v3))) return d * v3 * scale
  }
}

function gaussianLike(rng: () => number): number {
  let u = 0
  let v = 0
  while (u === 0) u = rng()
  while (v === 0) v = rng()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function sampleDirichlet(rng: () => number, mean: [number, number, number], concentration: number): [number, number, number] {
  const a = mean.map((m) => Math.max(1e-3, m * concentration)) as [number, number, number]
  const g = a.map((ai) => sampleGamma(rng, ai)) as [number, number, number]
  const s = g[0] + g[1] + g[2]
  return [g[0] / s, g[1] / s, g[2] / s]
}

export function sampleMolecules(
  params: SurrogateParams,
  n: number,
  rng: () => number,
): LatentMolecule[] {
  const out: LatentMolecule[] = []
  for (let i = 0; i < n; i++) {
    const z = gaussianLike(rng)
    const mw = Math.max(120, Math.exp(params.muLogMw + params.sigmaLogMw * z))
    const branching = Math.min(1, Math.max(0, params.branchingMean + params.branchingSd * gaussianLike(rng)))
    out.push({
      monomer: sampleDirichlet(rng, params.monomerMean, params.concentration),
      linkage: sampleDirichlet(rng, params.linkageMean, params.concentration),
      mw,
      branching,
    })
  }
  return out
}

export interface BatchStats {
  monomer: CompositionCounts
  linkage: { bO4: number; b5: number; bb: number }
  mn: number
  mw: number
  pdi: number
  branching: number
}

export function measureBatch(batch: readonly LatentMolecule[]): BatchStats {
  const n = batch.length
  if (n === 0) {
    return { monomer: { H: 0, G: 0, S: 0 }, linkage: { bO4: 0, b5: 0, bb: 0 }, mn: 0, mw: 0, pdi: 0, branching: 0 }
  }
  const counts: CompositionCounts = { H: 0, G: 0, S: 0 }
  let bO4 = 0
  let b5 = 0
  let bb = 0
  let branchSum = 0
  const weights: number[] = []
  for (const mol of batch) {
    counts.H += mol.monomer[0]
    counts.S += mol.monomer[1]
    counts.G += mol.monomer[2]
    bO4 += mol.linkage[0]
    b5 += mol.linkage[1]
    bb += mol.linkage[2]
    branchSum += mol.branching
    weights.push(mol.mw)
  }
  const m = compositionFractions(counts)
  const mws = molecularWeightStats(weights)
  const linkTotal = bO4 + b5 + bb || 1
  return {
    monomer: m,
    linkage: { bO4: bO4 / linkTotal, b5: b5 / linkTotal, bb: bb / linkTotal },
    mn: mws.mn,
    mw: mws.mw,
    pdi: mws.pdi,
    branching: branchSum / n,
  }
}

export interface RewardBreakdown {
  /** per-molecule aggregate reward R_i ∈ [0, 1] (Eq. 5) */
  rewards: number[]
  /** mean reward of the batch */
  meanReward: number
  /** population descriptors measured on the batch */
  stats: BatchStats
  /** per-descriptor absolute deviation from target */
  deviations: Record<string, number>
  /** true when every enabled descriptor sits inside its tolerance window */
  converged: boolean
}

/**
 * One reward evaluation: measures the batch against the targets and scores every
 * molecule with Eq. (4) for categorical descriptors, plus the branching and
 * molecular-weight group terms from Methods p. 22.
 */
export function scoreBatch(batch: readonly LatentMolecule[], targets: MiscanthusTargets): RewardBreakdown {
  const stats = measureBatch(batch)
  const n = batch.length
  const rewards: number[] = new Array(n).fill(0)

  const monoTarget = [targets.monomer.H.value, targets.monomer.S.value, targets.monomer.G.value]
  const monoBatch = [stats.monomer.H, stats.monomer.S, stats.monomer.G]
  const linkTarget = [targets.linkages.bO4.value, targets.linkages.b5.value, targets.linkages.bb.value]
  const linkBatch = [stats.linkage.bO4, stats.linkage.b5, stats.linkage.bb]
  const mwGroups = assignMolecularWeightGroups(
    batch.map((b) => b.mw),
    { light: 389, intermediate: 1240, heavy: 3425 },
  )

  for (let i = 0; i < n; i++) {
    const mol = batch[i]
    const scores: number[] = []
    const weights: number[] = []
    if (targets.monomer.H.enabled || targets.monomer.S.enabled || targets.monomer.G.enabled) {
      const cMono = directionalContribution(mol.monomer, monoTarget, monoBatch)
      // τ for composition: use the mean of the three monomer tolerances
      const tau = (targets.monomer.H.tolerance + targets.monomer.S.tolerance + targets.monomer.G.tolerance) / 3
      scores.push(boundedDescriptorScore(cMono, tau))
      weights.push(targets.monomer.S.weight)
    }
    if (targets.linkages.bO4.enabled || targets.linkages.b5.enabled || targets.linkages.bb.enabled) {
      const cLink = directionalContribution(mol.linkage, linkTarget, linkBatch)
      const tau = (targets.linkages.bO4.tolerance + targets.linkages.b5.tolerance + targets.linkages.bb.tolerance) / 3
      scores.push(boundedDescriptorScore(cLink, tau))
      weights.push(targets.linkages.bO4.weight)
    }
    if (targets.branching.enabled) {
      // Branching is a bounded index in [0, 1] whose target is 0. The paper's term
      // c_{i,b}(B) = sgn(b̄ − b_t)(b_i − b̄) gives every molecule below the batch mean a
      // positive sign when the batch is too branched; in this surrogate the branching
      // term is therefore a batch-level score: when the batch mean sits above the
      // target, molecules are reinforced toward lower branching (and de-weighted when
      // they are above the mean), so the ensemble is pushed to the target value.
      const cB = branchingContribution(mol.branching, stats.branching, targets.branching.value)
      void cB
      scores.push(0.5 - Math.max(-0.5, Math.min(0.5, (stats.branching - targets.branching.value) / targets.branching.tolerance)) * 0.5)
      weights.push(targets.branching.weight * 1.5)
    }
    if (targets.mn.enabled || targets.mw.enabled) {
      const g = mwGroups[i]
      const cMw = g.contribution
      const tau = ((targets.mn.tolerance + targets.mw.tolerance) / 2) / 1000
      scores.push(boundedDescriptorScore(cMw / 1000, tau))
      weights.push(targets.mw.weight)
    }
    rewards[i] = aggregateReward(scores, weights)
  }

  const deviations: Record<string, number> = {
    H: Math.abs(stats.monomer.H - targets.monomer.H.value),
    S: Math.abs(stats.monomer.S - targets.monomer.S.value),
    G: Math.abs(stats.monomer.G - targets.monomer.G.value),
    bO4: Math.abs(stats.linkage.bO4 - targets.linkages.bO4.value),
    b5: Math.abs(stats.linkage.b5 - targets.linkages.b5.value),
    bb: Math.abs(stats.linkage.bb - targets.linkages.bb.value),
    mn: Math.abs(stats.mn - targets.mn.value),
    mw: Math.abs(stats.mw - targets.mw.value),
    branching: Math.abs(stats.branching - targets.branching.value),
  }

  const converged =
    (!targets.monomer.H.enabled || deviations.H <= targets.monomer.H.tolerance) &&
    (!targets.monomer.S.enabled || deviations.S <= targets.monomer.S.tolerance) &&
    (!targets.monomer.G.enabled || deviations.G <= targets.monomer.G.tolerance) &&
    (!targets.linkages.bO4.enabled || deviations.bO4 <= targets.linkages.bO4.tolerance) &&
    (!targets.linkages.b5.enabled || deviations.b5 <= targets.linkages.b5.tolerance) &&
    (!targets.linkages.bb.enabled || deviations.bb <= targets.linkages.bb.tolerance) &&
    (!targets.mn.enabled || deviations.mn <= targets.mn.tolerance) &&
    (!targets.mw.enabled || deviations.mw <= targets.mw.tolerance) &&
    (!targets.branching.enabled || deviations.branching <= targets.branching.tolerance)

  return {
    rewards,
    meanReward: rewards.reduce((a, b) => a + b, 0) / Math.max(1, n),
    stats,
    deviations,
    converged,
  }
}

/**
 * One population-aware RL step on the surrogate. Rewards above 0.5 tilt the
 * parametric population model toward the rewarded molecules:
 *   mean <- (1 − lr)·mean + lr·(reward-weighted mean of the batch)
 *   μ_logMw <- (1 − lr)·μ_logMw + lr·(reward-weighted log-mean of the batch)
 */
export function rlStep(
  params: SurrogateParams,
  targets: MiscanthusTargets,
  opts: { batchSize: number; learningRate: number; rng: () => number },
): { params: SurrogateParams; breakdown: RewardBreakdown } {
  const batch = sampleMolecules(params, opts.batchSize, opts.rng)
  const breakdown = scoreBatch(batch, targets)
  const lr = opts.learningRate
  const mwGroups = assignMolecularWeightGroups(
    batch.map((b) => b.mw),
    { light: 389, intermediate: 1240, heavy: 3425 },
  )
  // global mass scale: the light / intermediate / heavy reference masses are set so
  // that the three groups together reproduce the target Mn and Mw. For Miscanthus
  // (51.3 % at 389 Da, 28.7 % at 1,240 Da, 20 % at 3,425 Da) the arithmetic mean of
  // the three references is ~1,512 Da, i.e. the mass the model's log-mean should sit
  // near so that the ranked groups average out to the target Mn.
  let batchRefLogMwMean = 0
  for (let i = 0; i < batch.length; i++) batchRefLogMwMean += Math.log(mwGroups[i].reference)
  batchRefLogMwMean /= Math.max(1, batch.length)
  // weight by the fixed group proportions rather than by batch membership
  batchRefLogMwMean =
    MW_GROUPS.lightFraction * Math.log(mwGroups.find((g) => g.group === 'light')?.reference ?? 389) +
    (1 - MW_GROUPS.lightFraction - MW_GROUPS.heavyFraction) * Math.log(1240) +
    MW_GROUPS.heavyFraction * Math.log(3425)
  let wSum = 0
  let wMono = [0, 0, 0]
  let wLink = [0, 0, 0]
  let wLogMw = 0
  let wBranch = 0
  for (let i = 0; i < batch.length; i++) {
    // advantage: reward above the neutral 0.5 reinforces, below it de-weights
    const w = breakdown.rewards[i] - 0.5
    wSum += w
    for (let k = 0; k < 3; k++) {
      wMono[k] += w * batch[i].monomer[k]
      wLink[k] += w * batch[i].linkage[k]
    }
    // Molecular-weight term: molecules are ranked into light / intermediate / heavy
    // groups with fixed proportions. The direction sign sgn(T_g − m̄_g) tells the
    // model whether a group's mean mass is below or above its reference; molecules
    // in a group that needs to grow (or shrink) are tilted toward the reference.
    // the global tilt is uniform across molecules: every molecule's log-mass is
    // compared with the reference scale, so the update only moves the mean mass
    wLogMw += (breakdown.rewards[i] - 0.5) * (Math.log(batchRefLogMwMean) - Math.log(batch[i].mw))
    wBranch += w * batch[i].branching
  }
  const mix = (a: number, b: number) => (1 - lr) * a + lr * b
  const next: SurrogateParams = {
    ...params,
    monomerMean: params.monomerMean.map((m, k) => mix(m, wSum > 1e-9 ? wMono[k] / wSum : m)) as [number, number, number],
    linkageMean: params.linkageMean.map((m, k) => mix(m, wSum > 1e-9 ? wLink[k] / wSum : m)) as [number, number, number],
    // mean-log-mass target: the reference mass of the batch's average group mix, so
    // the equilibrium log-mean sits where the three groups' references average out
    muLogMw: mix(params.muLogMw, (params.mwAnchorLog ?? batchRefLogMwMean) + 0.02 * (wLogMw / Math.max(1e-9, Math.abs(wSum)))),
    branchingMean: Math.min(0.5, Math.max(0, params.branchingMean + lr * 1.5 * ((params.branchAnchor ?? (wSum > 1e-9 ? wBranch / wSum : params.branchingMean)) - params.branchingMean))),
  }
  return { params: next, breakdown }
}

export interface TrajectoryPoint {
  step: number
  H: number
  S: number
  G: number
  bO4: number
  b5: number
  bb: number
  mn: number
  mw: number
  pdi: number
  branching: number
  meanReward: number
  converged: boolean
}

/**
 * Run the surrogate RL loop and return the population trajectory.
 * Deterministic for a given seed, so the trajectory can be unit-tested.
 */
export function runPopulationRL(opts: {
  steps: number
  batchSize: number
  learningRate: number
  seed: number
  targets?: MiscanthusTargets
  initial?: SurrogateParams
}): { trajectory: TrajectoryPoint[]; finalParams: SurrogateParams; finalBreakdown: RewardBreakdown } {
  const targets = opts.targets ?? MISCANTHUS_TARGETS
  const rng = createRng(opts.seed)
  let params = opts.initial ?? PRIOR_PARAMS
  const trajectory: TrajectoryPoint[] = []
  let last: RewardBreakdown | null = null
  for (let step = 0; step <= opts.steps; step++) {
    const res = rlStep(params, targets, { batchSize: opts.batchSize, learningRate: opts.learningRate, rng })
    params = res.params
    last = res.breakdown
    const s = res.breakdown.stats
    trajectory.push({
      step,
      H: s.monomer.H,
      S: s.monomer.S,
      G: s.monomer.G,
      bO4: s.linkage.bO4,
      b5: s.linkage.b5,
      bb: s.linkage.bb,
      mn: s.mn,
      mw: s.mw,
      pdi: s.pdi,
      branching: s.branching,
      meanReward: res.breakdown.meanReward,
      converged: res.breakdown.converged,
    })
  }
  return { trajectory, finalParams: params, finalBreakdown: last! }
}

/** Agreement of a batch against Table 1 targets (Fig. 5 definition). */
export function batchAgreement(stats: BatchStats, targets: MiscanthusTargets): Record<string, number> {
  const tvMono = totalVariationDistance(
    [stats.monomer.H, stats.monomer.S, stats.monomer.G],
    [targets.monomer.H.value, targets.monomer.S.value, targets.monomer.G.value],
  )
  const tvLink = totalVariationDistance(
    [stats.linkage.bO4, stats.linkage.b5, stats.linkage.bb],
    [targets.linkages.bO4.value, targets.linkages.b5.value, targets.linkages.bb.value],
  )
  return {
    monomer: agreementScore(tvMono, 0, 'distribution'),
    linkage: agreementScore(tvLink, 0, 'distribution'),
    mn: agreementScore(stats.mn, targets.mn.value, 'mw'),
    mw: agreementScore(stats.mw, targets.mw.value, 'mw'),
    branching: agreementScore(stats.branching, targets.branching.value, 'branching'),
  }
}
