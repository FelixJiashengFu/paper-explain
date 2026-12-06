export interface Vec3 {
  x: number
  y: number
  z: number
}

export interface BoxEvaluationResult {
  distanceAngstrom: number
  minClearance: number
  status: 'aligned' | 'mismatch' | 'silent-failure' | 'blind-centered'
  simulatedScoreKcal: number
  simulatedJobFlag: 'SUCCESS' | 'ALIGNED_DOCK'
  effectiveBoxCenter: Vec3
}

/** Fig. 3 reported reference ligand centroid (Angstrom) */
export const FIG3_LIGAND_CENTROID: Vec3 = { x: 55.94, y: 5.29, z: -10.61 }
/** Estimated receptor geometric center near ligand binding site for blind fallback fix */
export const RECEPTOR_GEOMETRIC_CENTER: Vec3 = { x: 52.0, y: 8.0, z: -8.0 }

export function euclideanDistance3D(a: Vec3, b: Vec3): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2)
}

export function evaluateBoxPlacement(
  boxCenter: Vec3,
  boxRadius: number,
  ligandCentroid: Vec3,
  autoCenterFix: boolean,
  hasReferenceLigand: boolean,
): BoxEvaluationResult {
  const effectiveBoxCenter =
    !hasReferenceLigand && autoCenterFix ? RECEPTOR_GEOMETRIC_CENTER : boxCenter
  const distanceAngstrom = euclideanDistance3D(effectiveBoxCenter, ligandCentroid)
  const minClearance = distanceAngstrom - boxRadius

  if (!hasReferenceLigand && autoCenterFix) {
    return {
      distanceAngstrom,
      minClearance,
      status: 'blind-centered',
      simulatedScoreKcal: -6.42,
      simulatedJobFlag: 'ALIGNED_DOCK',
      effectiveBoxCenter,
    }
  }

  if (distanceAngstrom >= 35) {
    return {
      distanceAngstrom,
      minClearance,
      status: 'silent-failure',
      simulatedScoreKcal: 0.0,
      simulatedJobFlag: 'SUCCESS',
      effectiveBoxCenter,
    }
  }

  if (distanceAngstrom > boxRadius) {
    return {
      distanceAngstrom,
      minClearance,
      status: 'mismatch',
      simulatedScoreKcal: -1.85,
      simulatedJobFlag: 'SUCCESS',
      effectiveBoxCenter,
    }
  }

  return {
    distanceAngstrom,
    minClearance,
    status: 'aligned',
    simulatedScoreKcal: -8.79,
    simulatedJobFlag: 'ALIGNED_DOCK',
    effectiveBoxCenter,
  }
}

function logFactorial(n: number): number {
  let sum = 0
  for (let i = 2; i <= n; i++) sum += Math.log(i)
  return sum
}

function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity
  return logFactorial(n) - logFactorial(k) - logFactorial(n - k)
}

/**
 * Exact two-sided Fisher's exact test for a 2x2 contingency table:
 *   [a, b]
 *   [c, d]
 */
export function computeFisherExactTwoSided(a: number, b: number, c: number, d: number): number {
  const r1 = a + b
  const c1 = a + c
  const c2 = b + d
  const n = r1 + c + d
  const denom = logChoose(n, r1)

  const prob = (x: number) => Math.exp(logChoose(c1, x) + logChoose(c2, r1 - x) - denom)
  const pObs = prob(a)
  const minX = Math.max(0, r1 - c2)
  const maxX = Math.min(r1, c1)

  let pTwo = 0
  for (let x = minX; x <= maxX; x++) {
    const px = prob(x)
    if (px <= pObs + 1e-12) pTwo += px
  }
  return Math.min(1, pTwo)
}

export interface LigandBudgetResult {
  rawStereoCount: number
  cappedStereoCount: number
  cappedTautomerCount: number
  totalGeneratedVariants: number
}

export function evaluateLigandPrepBudget(
  detectedTautomers: number,
  undefinedStereocenters: number,
  maxTautomers = 5,
  maxStereoisomers = 8,
): LigandBudgetResult {
  const rawStereoCount = Math.pow(2, Math.max(0, undefinedStereocenters))
  const cappedStereoCount = Math.min(maxStereoisomers, rawStereoCount)
  const cappedTautomerCount = Math.min(maxTautomers, Math.max(1, detectedTautomers))
  return {
    rawStereoCount,
    cappedStereoCount,
    cappedTautomerCount,
    totalGeneratedVariants: cappedTautomerCount * cappedStereoCount,
  }
}
