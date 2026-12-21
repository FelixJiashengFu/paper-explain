import { KAILKHURA_FIG5_DATA, type KailkhuraPropertyData } from '../data/giftersData'

export type GiftersKey = 'G' | 'I' | 'F' | 'T' | 'E' | 'R' | 'S'

export interface GiftersEvaluation {
  total: number
  missingKeys: GiftersKey[]
  beatsMedian: boolean
  meetsMedian: boolean
  deltaVsMedian: number
  strictFairnessReady: boolean
  fullReproducibilityReady: boolean
}

const ALL_KEYS: readonly GiftersKey[] = ['G', 'I', 'F', 'T', 'E', 'R', 'S']

export function evaluateGiftersProfile(
  scores: Record<GiftersKey, boolean>,
  strictSubgroup: boolean,
  softwareQa: boolean,
  corpusMedian = 5,
): GiftersEvaluation {
  const missingKeys: GiftersKey[] = []
  let total = 0
  for (const k of ALL_KEYS) {
    if (scores[k]) {
      total += 1
    } else {
      missingKeys.push(k)
    }
  }
  return {
    total,
    missingKeys,
    beatsMedian: total > corpusMedian,
    meetsMedian: total >= corpusMedian,
    deltaVsMedian: total - corpusMedian,
    strictFairnessReady: scores.F && strictSubgroup,
    fullReproducibilityReady: scores.T && softwareQa,
  }
}

/** Deterministic PRNG (Mulberry32) so UQ simulation renders smoothly and deterministically in tests & UI. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gaussianRandom(rng: () => number): number {
  const u1 = Math.max(1e-12, rng())
  const u2 = rng()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

/** Error function approximation (Abramowitz & Stegun 7.1.26, max error < 1.5e-7). */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1
  const ax = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * ax)
  const poly =
    (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
    t
  return sign * (1 - poly * Math.exp(-ax * ax))
}

/** Standard normal inverse CDF approximation (Acklam's rational approximation). */
export function normalInvCdf(p: number): number {
  const clamped = Math.min(1 - 1e-12, Math.max(1e-12, p))
  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
  ]
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ]
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ]
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ]
  const pLow = 0.02425
  const pHigh = 1 - pLow
  if (clamped < pLow) {
    const q = Math.sqrt(-2 * Math.log(clamped))
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    )
  }
  if (clamped <= pHigh) {
    const q = clamped - 0.5
    const r = q * q
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    )
  }
  const q = Math.sqrt(-2 * Math.log(1 - clamped))
  return (
    -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  )
}

export interface UqSimParams {
  bias: number // eV shift in predictive mean (accuracy)
  scale: number // σ_reported / σ_true (<1 overconfident, >1 underconfident)
  heteroscedasticity: number // 0..1 controls dispersion of σ across samples
  baseSigma: number // baseline true uncertainty (eV), controls sharpness & tightness
  nSamples?: number
  seed?: number
}

export interface UqSamplePoint {
  index: number
  x: number
  yTrue: number
  yPred: number
  sigmaPred: number
  zScore: number
}

export interface CalibrationPoint {
  expected: number
  observed: number
}

export interface UqSimResult {
  samples: UqSamplePoint[]
  rmse: number
  mae: number
  sharpness: number // RMS predicted sigma (smaller is sharper)
  dispersion: number // Coefficient of variation Cv(σ)
  miscalibrationArea: number // mean |observed - expected|
  coverage90: number
  meanNll: number
  meanAbsZ: number
  calibrationCurve: CalibrationPoint[]
  tightnessLevels: { level: number; width: number }[]
  quartiles: [number, number, number, number, number]
  diagnosis: 'high-trust' | 'overconfident' | 'underconfident' | 'biased'
}

export function simulateUqMetrics(params: UqSimParams): UqSimResult {
  const n = params.nSamples ?? 160
  const rng = mulberry32(params.seed ?? 20261218)
  const samples: UqSamplePoint[] = []

  const sigmas: number[] = []
  let sqErrSum = 0
  let absErrSum = 0
  let nllSum = 0
  let absZSum = 0

  for (let i = 0; i < n; i += 1) {
    const x = i / Math.max(1, n - 1)
    const sigmaTrue = Math.max(
      0.03,
      params.baseSigma * (1 - 0.55 * params.heteroscedasticity + 1.45 * params.heteroscedasticity * x),
    )
    const yTrue = Math.sin(x * Math.PI * 1.6) * 0.65
    const noise = gaussianRandom(rng) * sigmaTrue
    const yPred = yTrue + params.bias + noise
    const sigmaPred = Math.max(0.015, sigmaTrue * params.scale)
    const err = yTrue - yPred
    const z = err / sigmaPred

    sqErrSum += err * err
    absErrSum += Math.abs(err)
    nllSum += 0.5 * Math.log(2 * Math.PI * sigmaPred * sigmaPred) + (err * err) / (2 * sigmaPred * sigmaPred)
    absZSum += Math.abs(z)
    sigmas.push(sigmaPred)

    samples.push({ index: i, x, yTrue, yPred, sigmaPred, zScore: z })
  }

  const rmse = Math.sqrt(sqErrSum / n)
  const mae = absErrSum / n
  const meanSigma = sigmas.reduce((a, b) => a + b, 0) / n
  const sigmaVar = sigmas.reduce((a, s) => a + (s - meanSigma) ** 2, 0) / n
  const sharpness = Math.sqrt(sigmas.reduce((a, s) => a + s * s, 0) / n)
  const dispersion = meanSigma > 0 ? Math.sqrt(sigmaVar) / meanSigma : 0

  const sortedSigma = [...sigmas].sort((a, b) => a - b)
  const qAt = (frac: number) => sortedSigma[Math.min(n - 1, Math.floor(frac * (n - 1)))]
  const quartiles: [number, number, number, number, number] = [
    qAt(0),
    qAt(0.25),
    qAt(0.5),
    qAt(0.75),
    qAt(1),
  ]

  const expectedLevels = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
  const absZs = samples.map((s) => Math.abs(s.zScore))
  const calibrationCurve: CalibrationPoint[] = expectedLevels.map((exp) => {
    if (exp === 0) return { expected: 0, observed: 0 }
    if (exp === 1) return { expected: 1, observed: 1 }
    const zThresh = normalInvCdf(0.5 + exp / 2)
    const inside = absZs.filter((az) => az <= zThresh).length
    return { expected: exp, observed: inside / n }
  })

  const miscalibrationArea =
    calibrationCurve.reduce((acc, pt) => acc + Math.abs(pt.observed - pt.expected), 0) /
    calibrationCurve.length

  const z90 = normalInvCdf(0.95)
  const coverage90 = absZs.filter((az) => az <= z90).length / n

  // Fig. 2 tightness intervals (verified from p. 4 image): 10%, 30%, 50%, 90%
  const tightnessLevels = [0.1, 0.3, 0.5, 0.9].map((level) => ({
    level,
    width: 2 * normalInvCdf(0.5 + level / 2) * meanSigma,
  }))

  let diagnosis: UqSimResult['diagnosis'] = 'high-trust'
  if (Math.abs(params.bias) >= params.baseSigma * 0.65) {
    diagnosis = 'biased'
  } else if (coverage90 < 0.8) {
    diagnosis = 'overconfident'
  } else if (coverage90 > 0.96) {
    diagnosis = 'underconfident'
  }

  return {
    samples,
    rmse,
    mae,
    sharpness,
    dispersion,
    miscalibrationArea,
    coverage90,
    meanNll: nllSum / n,
    meanAbsZ: absZSum / n,
    calibrationCurve,
    tightnessLevels,
    quartiles,
    diagnosis,
  }
}

export interface MannWhitneyCheck {
  n1: number
  n2: number
  uObserved: number
  uExpected: number
  sigmaU: number
  zScore: number
  twoSidedPApprox: number
  maxU: number
}

export function verifyMannWhitneyU(n1: number, n2: number, uObserved: number): MannWhitneyCheck {
  const maxU = n1 * n2
  const uExpected = maxU / 2
  const sigmaU = Math.sqrt((n1 * n2 * (n1 + n2 + 1)) / 12)
  const zScore = sigmaU > 0 ? (uObserved - uExpected) / sigmaU : 0
  const twoSidedPApprox = 1 - erf(Math.abs(zScore) / Math.SQRT2)
  return {
    n1,
    n2,
    uObserved,
    uExpected,
    sigmaU,
    zScore,
    twoSidedPApprox,
    maxU,
  }
}

function logGamma(z: number): number {
  const coeffs = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ]
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z)
  let x = 0.99999999999980993
  const t = z - 1
  for (let i = 0; i < coeffs.length; i += 1) {
    x += coeffs[i] / (t + i + 1)
  }
  const w = t + coeffs.length - 0.5
  return 0.5 * Math.log(2 * Math.PI) + (t + 0.5) * Math.log(w) - w + Math.log(x)
}

function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity
  return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1)
}

export interface FisherResult {
  a: number
  b: number
  c: number
  d: number
  oddsRatio: number
  ciLow: number
  ciHigh: number
  twoSidedP: number
  rateBayes: number
  rateNonBayes: number
}

/** Exact two-sided Fisher test + Woolf logit 95% CI (with 0.5 Haldane correction when any cell is 0). */
export function computeFisher2x2(a: number, b: number, c: number, d: number): FisherResult {
  const ai = Math.max(0, Math.round(a))
  const bi = Math.max(0, Math.round(b))
  const ci = Math.max(0, Math.round(c))
  const di = Math.max(0, Math.round(d))

  const r1 = ai + bi
  const r2 = ci + di
  const c1 = ai + ci
  const n = r1 + r2

  const hasZero = ai === 0 || bi === 0 || ci === 0 || di === 0
  const ao = hasZero ? ai + 0.5 : ai
  const bo = hasZero ? bi + 0.5 : bi
  const co = hasZero ? ci + 0.5 : ci
  const do_ = hasZero ? di + 0.5 : di

  const oddsRatio = (ao * do_) / (bo * co)
  const seLogOr = Math.sqrt(1 / ao + 1 / bo + 1 / co + 1 / do_)
  const ciLow = Math.exp(Math.log(oddsRatio) - 1.959964 * seLogOr)
  const ciHigh = Math.exp(Math.log(oddsRatio) + 1.959964 * seLogOr)

  const logP = (k: number) => logChoose(r1, k) + logChoose(r2, c1 - k) - logChoose(n, c1)
  const pObs = Math.exp(logP(ai))
  const kMin = Math.max(0, c1 - r2)
  const kMax = Math.min(r1, c1)
  let twoSidedP = 0
  for (let k = kMin; k <= kMax; k += 1) {
    const pk = Math.exp(logP(k))
    if (pk <= pObs * (1 + 1e-12)) twoSidedP += pk
  }

  return {
    a: ai,
    b: bi,
    c: ci,
    d: di,
    oddsRatio,
    ciLow,
    ciHigh,
    twoSidedP: Math.min(1, twoSidedP),
    rateBayes: r1 > 0 ? ai / r1 : 0,
    rateNonBayes: r2 > 0 ? ci / r2 : 0,
  }
}

export interface KailkhuraSummary {
  property: KailkhuraPropertyData
  distSum: number
  minorityIndex: number
  minoritySharePct: number
  minorityMaeGbr: number
  minorityMaeProposed: number
  minorityMaeImprovementPct: number
  weightedMaeGbr: number
  weightedMaeProposed: number
  weightedMaeImprovementPct: number
}

export function analyzeKailkhuraProperty(key: KailkhuraPropertyData['key']): KailkhuraSummary {
  const prop = KAILKHURA_FIG5_DATA.find((p) => p.key === key) ?? KAILKHURA_FIG5_DATA[0]
  const distSum = prop.distPrinted[0] + prop.distPrinted[1] + prop.distPrinted[2]

  let minorityIndex = 0
  for (let i = 1; i < 3; i += 1) {
    if (prop.distPrinted[i] < prop.distPrinted[minorityIndex]) minorityIndex = i
  }

  const minoritySharePct = prop.distPrinted[minorityIndex]
  const minorityMaeGbr = prop.gbr.mae[minorityIndex]
  const minorityMaeProposed = prop.proposed.mae[minorityIndex]
  const minorityMaeImprovementPct =
    ((minorityMaeGbr - minorityMaeProposed) / minorityMaeGbr) * 100

  const w = prop.distPrinted.map((pct) => pct / distSum)
  const weightedMaeGbr = w.reduce((acc, wi, i) => acc + wi * prop.gbr.mae[i], 0)
  const weightedMaeProposed = w.reduce((acc, wi, i) => acc + wi * prop.proposed.mae[i], 0)
  const weightedMaeImprovementPct =
    ((weightedMaeGbr - weightedMaeProposed) / weightedMaeGbr) * 100

  return {
    property: prop,
    distSum,
    minorityIndex,
    minoritySharePct,
    minorityMaeGbr,
    minorityMaeProposed,
    minorityMaeImprovementPct,
    weightedMaeGbr,
    weightedMaeProposed,
    weightedMaeImprovementPct,
  }
}

export interface TaylorPoint {
  id: string
  label: string
  r: number // Pearson correlation (0..1)
  sigmaRatio: number // σ_model / σ_ref
  x: number
  y: number
  crmsd: number // Centered normalized RMSD = sqrt(1 + σ^2 - 2σR)
}

export function computeTaylorPoint(
  id: string,
  label: string,
  r: number,
  sigmaRatio: number,
): TaylorPoint {
  const rc = Math.max(-1, Math.min(1, r))
  const sr = Math.max(0.05, sigmaRatio)
  const x = sr * rc
  const y = sr * Math.sqrt(Math.max(0, 1 - rc * rc))
  const crmsd = Math.sqrt(Math.max(0, 1 + sr * sr - 2 * sr * rc))
  return { id, label, r: rc, sigmaRatio: sr, x, y, crmsd }
}

export function computeTaylorSpread(points: readonly TaylorPoint[]): number {
  if (points.length < 2) return 0
  let maxDist = 0
  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      const dx = points[i].x - points[j].x
      const dy = points[i].y - points[j].y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > maxDist) maxDist = dist
    }
  }
  return maxDist
}
