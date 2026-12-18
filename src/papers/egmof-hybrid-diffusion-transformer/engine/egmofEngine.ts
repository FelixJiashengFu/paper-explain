import {
  DESCRIPTOR_GROUPS,
  FIG3_BENCHMARKS,
  FIG7_TRAJECTORY,
  VOCAB_BREAKDOWN,
} from '../data/egmofData'

export const TOTAL_DESCRIPTORS = DESCRIPTOR_GROUPS.filter((g) => g.id !== 'pad').reduce(
  (acc, g) => acc + g.count,
  0,
)
export const PADDED_INPUT_DIM = DESCRIPTOR_GROUPS.reduce((acc, g) => acc + g.count, 0)
export const TOTAL_VOCAB_SIZE = VOCAB_BREAKDOWN.reduce((acc, g) => acc + g.count, 0)

export interface DdpmSchedulePoint {
  t: number
  beta: number
  alpha: number
  alphaBar: number
  signalScale: number // sqrt(alphaBar)
  noiseScale: number // sqrt(1 - alphaBar)
  snr: number
}

/**
 * Linear variance schedule matching standard DDPM (Ho et al., 2020) cited by Methods p.22-23
 * with T = 1000 timesteps. Note: exact beta_1 / beta_T endpoints are not printed in the paper.
 */
export function buildDdpmSchedule(
  totalSteps = 1000,
  betaStart = 1e-4,
  betaEnd = 0.02,
): DdpmSchedulePoint[] {
  const points: DdpmSchedulePoint[] = [
    {
      t: 0,
      beta: 0,
      alpha: 1,
      alphaBar: 1,
      signalScale: 1,
      noiseScale: 0,
      snr: Number.POSITIVE_INFINITY,
    },
  ]
  let alphaBar = 1
  for (let t = 1; t <= totalSteps; t += 1) {
    const frac = totalSteps > 1 ? (t - 1) / (totalSteps - 1) : 0
    const beta = betaStart + frac * (betaEnd - betaStart)
    const alpha = 1 - beta
    alphaBar *= alpha
    const signalScale = Math.sqrt(alphaBar)
    const noiseScale = Math.sqrt(Math.max(0, 1 - alphaBar))
    const snr = alphaBar / Math.max(1e-12, 1 - alphaBar)
    points.push({ t, beta, alpha, alphaBar, signalScale, noiseScale, snr })
  }
  return points
}

export interface TokenValidationResult {
  isValid: boolean
  topology: string | null
  cnCount: number | null
  lrCount: number
  selfiesTokens: string[]
  ceLoss: number
  comboLoss: number
  errors: string[]
}

/**
 * Validates a structured Desc2MOF building-block sequence:
 *   [TOPOLOGY] [CN#] <N# | E# | SELFIES...> [SEP]
 * Checks [Lr] placeholder count == CN# and computes L_CE + L_combo (Methods p.24).
 */
export function validateMofTokenSequence(
  sequence: string,
  targetProb: number,
  invalidMass: number,
): TokenValidationResult {
  const tokens = sequence
    .trim()
    .split(/\s+/)
    .filter((tok) => tok.length > 0)
  const errors: string[] = []

  const topology = tokens.length > 0 && !tokens[0].startsWith('[') ? tokens[0] : null
  if (!topology) {
    errors.push('Missing leading topology token (e.g., pcu, acs).')
  }

  const cnToken = tokens.find((tok) => /^\[CN\d+\]$/.test(tok)) ?? null
  const cnCount = cnToken ? Number.parseInt(cnToken.slice(3, -1), 10) : null
  if (cnCount === null) {
    errors.push('Missing coordination number token [CN#].')
  }

  const selfiesTokens = tokens.filter((tok) => /^\[.+\]$/.test(tok) && !/^\[CN\d+\]$/.test(tok) && tok !== '[SEP]' && tok !== '[SOS]' && tok !== '[EOS]' && tok !== '[PAD]')
  const lrCount = selfiesTokens.filter((tok) => tok === '[Lr]').length
  const hasNamedMetalBlock = tokens.some((tok) => /^[NE]\d+$/.test(tok))

  if (!hasNamedMetalBlock && cnCount !== null && lrCount !== cnCount) {
    errors.push(`SELFIES [Lr] count (${lrCount}) does not match ${cnToken} (${cnCount}).`)
  }
  if (!tokens.includes('[SEP]')) {
    errors.push('Missing [SEP] delimiter token.')
  }

  const clampedProb = Math.min(0.999999, Math.max(1e-6, targetProb))
  const clampedInvalid = Math.min(1, Math.max(0, invalidMass))
  const ceLoss = -Math.log(clampedProb)
  const comboLoss = clampedInvalid

  return {
    isValid: errors.length === 0,
    topology,
    cnCount,
    lrCount,
    selfiesTokens,
    ceLoss,
    comboLoss,
    errors,
  }
}

export interface DescriptorVector {
  vf: number
  sa: number
  density: number
  di: number
  mcChi: number
  mcZ: number
  dMcChi: number
}

export type DescriptorKey = keyof DescriptorVector

export interface BeamCandidate {
  id: string
  tokens: string
  predictedProperty: number
  desc: DescriptorVector
  isValidSyntax: boolean
}

export const DESCRIPTOR_KEYS: readonly DescriptorKey[] = [
  'vf',
  'sa',
  'density',
  'di',
  'mcChi',
  'mcZ',
  'dMcChi',
]

/**
 * Exact normalized weighted MSE (Methods p.25):
 *   WMSE(x, x_hat) = sum_d w_d (x_d - x_hat_d)^2 / sum_d w_d
 */
export function computeWmse(
  target: DescriptorVector,
  predicted: DescriptorVector,
  weights: DescriptorVector,
): number {
  let num = 0
  let den = 0
  for (const key of DESCRIPTOR_KEYS) {
    const w = Math.max(0, weights[key])
    const diff = target[key] - predicted[key]
    num += w * diff * diff
    den += w
  }
  if (den <= 0) return 0
  return num / den
}

export function computeUnweightedMse(
  target: DescriptorVector,
  predicted: DescriptorVector,
): number {
  const unitWeights: DescriptorVector = {
    vf: 1,
    sa: 1,
    density: 1,
    di: 1,
    mcChi: 1,
    mcZ: 1,
    dMcChi: 1,
  }
  return computeWmse(target, predicted, unitWeights)
}

export type DecodingMode = 'unguided' | 'unweighted' | 'weighted'

export interface RankedBeamResult {
  candidate: BeamCandidate
  unweightedMse: number
  wmse: number
  activeScore: number
  passesThreshold: boolean
}

export const WMSE_THRESHOLD = 0.5

export function rankBeamCandidates(
  candidates: readonly BeamCandidate[],
  target: DescriptorVector,
  weights: DescriptorVector,
  mode: DecodingMode,
  threshold = WMSE_THRESHOLD,
): RankedBeamResult[] {
  const scored = candidates.map((candidate) => {
    const unweightedMse = computeUnweightedMse(target, candidate.desc)
    const wmse = computeWmse(target, candidate.desc, weights)
    const activeScore = mode === 'unweighted' ? unweightedMse : mode === 'weighted' ? wmse : 0
    return {
      candidate,
      unweightedMse,
      wmse,
      activeScore,
      passesThreshold: (mode === 'unweighted' ? unweightedMse : wmse) < threshold,
    }
  })

  if (mode === 'unguided') {
    return scored
  }
  return [...scored].sort((a, b) => a.activeScore - b.activeScore)
}

/**
 * Preset illustrative normalized descriptor vectors grounded in Figure 5 trends:
 * - High H2 uptake (30 g/L): lower VF (~0.28), high SA, mc-chi nearly invariant.
 * - High Bandgap (3.25 eV): low VF, lower mc-chi-0-all (~2.2).
 */
export interface GuidancePreset {
  id: 'h2_30' | 'bandgap_325'
  target: DescriptorVector
  weights: DescriptorVector
  targetLabel: string
  candidates: BeamCandidate[]
}

export const GUIDANCE_PRESETS: Record<'h2_30' | 'bandgap_325', GuidancePreset> = {
  h2_30: {
    id: 'h2_30',
    targetLabel: '30.0 g/L',
    // Normalized z-score-like scale so threshold WMSE < 0.5 behaves cleanly
    target: { vf: -0.9, sa: 1.1, density: 0.7, di: -0.5, mcChi: 0.0, mcZ: 0.1, dMcChi: 0.0 },
    weights: { vf: 0.7, sa: 0.08, density: 0.07, di: 0.06, mcChi: 0.03, mcZ: 0.03, dMcChi: 0.03 },
    candidates: [
      {
        id: 'B1',
        tokens: 'pcu [CN6] N179 [SEP] [CN2] [Lr] [C] [=C] [C] [Lr] [SEP]',
        predictedProperty: 18.4,
        desc: { vf: 0.8, sa: 0.6, density: -0.2, di: 0.2, mcChi: 0.0, mcZ: 0.1, dMcChi: 0.0 },
        isValidSyntax: true,
      },
      {
        id: 'B2',
        tokens: 'acs [CN6] N121 [SEP] [CN2] [Lr] [C] [C] [=C] [Lr] [SEP]',
        predictedProperty: 24.2,
        desc: { vf: 0.05, sa: 0.9, density: 0.4, di: -0.3, mcChi: 0.05, mcZ: 0.1, dMcChi: -0.05 },
        isValidSyntax: true,
      },
      {
        id: 'B3',
        tokens: 'bcu [CN8] N44 [SEP] [CN2] [Lr] [C] [Ring1] [=C] [Lr] [SEP]',
        predictedProperty: 29.8,
        desc: { vf: -0.78, sa: 1.02, density: 0.55, di: -0.42, mcChi: 1.1, mcZ: 1.0, dMcChi: 0.9 },
        isValidSyntax: true,
      },
      {
        id: 'B4',
        tokens: 'fcu [CN12] N312 [SEP] [CN2] [Lr] [C] [O] [C] [Lr] [SEP]',
        predictedProperty: 27.1,
        desc: { vf: -0.45, sa: 0.95, density: 0.65, di: -0.48, mcChi: 0.05, mcZ: 0.05, dMcChi: 0.05 },
        isValidSyntax: true,
      },
      {
        id: 'B5',
        tokens: 'sod [CN4] N88 [SEP] [CN2] [Lr] [C] [=O] [Lr] [SEP]',
        predictedProperty: 14.9,
        desc: { vf: 0.95, sa: -0.1, density: -0.8, di: 0.7, mcChi: 0.1, mcZ: 0.0, dMcChi: 0.1 },
        isValidSyntax: true,
      },
    ],
  },
  bandgap_325: {
    id: 'bandgap_325',
    targetLabel: '3.25 eV',
    target: { vf: -1.1, sa: -0.6, density: 0.9, di: -0.8, mcChi: -1.0, mcZ: -0.9, dMcChi: -0.7 },
    weights: { vf: 0.04, sa: 0.03, density: 0.03, di: 0.03, mcChi: 0.45, mcZ: 0.24, dMcChi: 0.18 },
    candidates: [
      {
        id: 'B1',
        tokens: 'pcu [CN6] N205 [SEP] [CN2] [Lr] [C] [=C] [C] [Lr] [SEP]',
        predictedProperty: 1.92,
        desc: { vf: -1.0, sa: -0.55, density: 0.85, di: -0.75, mcChi: 0.45, mcZ: 0.55, dMcChi: 0.4 },
        isValidSyntax: true,
      },
      {
        id: 'B2',
        tokens: 'dia [CN4] N19 [SEP] [CN2] [Lr] [C] [N] [C] [Lr] [SEP]',
        predictedProperty: 3.18,
        desc: { vf: -0.35, sa: 0.25, density: 0.2, di: -0.2, mcChi: -0.92, mcZ: -0.8, dMcChi: -0.62 },
        isValidSyntax: true,
      },
      {
        id: 'B3',
        tokens: 'sql [CN4] N61 [SEP] [CN2] [Lr] [C] [O] [C] [Lr] [SEP]',
        predictedProperty: 2.35,
        desc: { vf: -0.95, sa: -0.4, density: 0.78, di: -0.65, mcChi: -0.2, mcZ: -0.15, dMcChi: -0.15 },
        isValidSyntax: true,
      },
      {
        id: 'B4',
        tokens: 'bcu [CN8] N90 [SEP] [CN2] [Lr] [C] [C] [O] [Lr] [SEP]',
        predictedProperty: 1.41,
        desc: { vf: -1.05, sa: -0.5, density: 0.82, di: -0.7, mcChi: 0.85, mcZ: 0.65, dMcChi: 0.55 },
        isValidSyntax: true,
      },
      {
        id: 'B5',
        tokens: 'pts [CN4] N12 [SEP] [CN2] [Lr] [C] [Ring1] [Lr] [SEP]',
        predictedProperty: 2.86,
        desc: { vf: -0.65, sa: 0.1, density: 0.35, di: -0.35, mcChi: -0.65, mcZ: -0.58, dMcChi: -0.5 },
        isValidSyntax: true,
      },
    ],
  },
}

/**
 * Computes exact single-sample absolute error |target - uptake| for the Fig. 7c/d trajectory.
 */
export function computeTrajectoryErrors(target = 30.0) {
  return FIG7_TRAJECTORY.map((pt) => ({
    ...pt,
    absError: Math.abs(target - pt.uptake),
  }))
}

/**
 * Standard normal CDF approximation (Abramowitz & Stegun 7.1.26) for analytical Hit Rate check:
 *   Hit Rate = P(|y_hat - y| <= k * sigma)
 */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1
  const ax = Math.abs(x)
  const a1 = 0.254829592
  const a2 = -0.284496736
  const a3 = 1.421413741
  const a4 = -1.453152027
  const a5 = 1.061405429
  const p = 0.3275911
  const t = 1 / (1 + p * ax)
  const poly = (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t)
  return sign * (1 - poly * Math.exp(-ax * ax))
}

export function gaussianHitRatePercent(epsSigma: number, errorStdSigma = 0.59): number {
  if (epsSigma <= 0 || errorStdSigma <= 0) return 0
  return 100 * erf(epsSigma / (Math.SQRT2 * errorStdSigma))
}

export function getBenchmarkDeltas(sizeIndex: number) {
  const idx = Math.min(FIG3_BENCHMARKS.EGMOF.length - 1, Math.max(0, sizeIndex))
  const eg = FIG3_BENCHMARKS.EGMOF[idx]
  const ga = FIG3_BENCHMARKS.GA[idx]
  const mf = FIG3_BENCHMARKS.MOFFUSION[idx]
  const md = FIG3_BENCHMARKS.MOFDiff[idx]
  return {
    sizeLabel: eg.sizeLabel,
    n: eg.n,
    egmof: eg,
    ga,
    moffusion: mf,
    mofdiff: md,
    deltaVsGaValidity: eg.validity - ga.validity,
    deltaVsGaHit: eg.hitRate - ga.hitRate,
    deltaVsMofDiffValidity: eg.validity - md.validity,
    deltaVsMofDiffHit: eg.hitRate - md.hitRate,
    deltaVsMoffusionValidity: eg.validity - mf.validity,
    deltaVsMoffusionHit: eg.hitRate - mf.hitRate,
  }
}
