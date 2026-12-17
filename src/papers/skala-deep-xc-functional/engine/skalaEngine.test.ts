import { describe, expect, it } from 'vitest'
import {
  FUNCTIONAL_SUMMARIES,
  GMTKN55_SUBSETS,
  HOLDOUT_DATASETS,
  SCF_RETRY_TABLE,
  TRAINING_DATASETS,
} from '../data/skalaData'
import {
  LDA_EXCHANGE_PREFACTOR,
  RADIAL_SCALES_BOHR,
  SKALA_PARAM_BREAKDOWN,
  computeBaselineStats,
  computeCoordinateScalingCheck,
  computeRelUpdate,
  cosineLrSchedule,
  integrateRadialBasis3D,
  logTransformFeatures,
  nearCoreDamping,
  powerLawRelativeCost,
  radialBasisPeak,
  radialBasisPhi,
  realSphericalHarmonics,
  rotateVec3,
  rotationMatrixZYZ,
  scaledSigmoid,
  spinSymmetrizedFeature,
  verifyTheorem1SO3Invariance,
  weightedReactionLoss,
  xcEnergyIntegrand,
} from './skalaEngine'

function legendreP(l: number, mu: number): number {
  if (l === 0) return 1
  if (l === 1) return mu
  if (l === 2) return 0.5 * (3 * mu * mu - 1)
  return 0.5 * (5 * mu * mu * mu - 3 * mu)
}

describe('Skala-1.1 Neural Functional & Physics Engine', () => {
  it('enforces scaled sigmoid bounds (0, 2) and exact LDA limit at logit 0 (Eqs. 1, 10, 11)', () => {
    expect(scaledSigmoid(0)).toBe(1)
    for (const z of [-100, -10, -1, 0, 1, 10, 100]) {
      const f = scaledSigmoid(z)
      expect(f).toBeGreaterThanOrEqual(0)
      expect(f).toBeLessThanOrEqual(2)
    }
    const rhoUp = 0.35
    const rhoDown = 0.15
    const expectedLda = LDA_EXCHANGE_PREFACTOR * (Math.pow(rhoUp, 4 / 3) + Math.pow(rhoDown, 4 / 3))
    expect(xcEnergyIntegrand(rhoUp, rhoDown, 0)).toBeCloseTo(expectedLda, 12)
  })

  it('satisfies exact spin-order permutation invariance (Eqs. 6, 8)', () => {
    const toyMlp = (x: readonly number[]) => [
      Math.tanh(0.7 * x[0] - 0.4 * x[1] + 0.3 * x[2] - 0.1 * x[4] + 0.2 * x[6]),
      Math.sin(0.5 * x[1] + 0.8 * x[3] - 0.6 * x[5] + 0.1 * x[6]),
    ]
    const f1 = {
      rhoUp: 0.42,
      rhoDown: 0.13,
      gradSqUp: 0.08,
      gradSqDown: 0.02,
      tauUp: 0.19,
      tauDown: 0.04,
      gradSqTot: 0.17,
    }
    const fSwapped = {
      rhoUp: f1.rhoDown,
      rhoDown: f1.rhoUp,
      gradSqUp: f1.gradSqDown,
      gradSqDown: f1.gradSqUp,
      tauUp: f1.tauDown,
      tauDown: f1.tauUp,
      gradSqTot: f1.gradSqTot,
    }

    const h1 = spinSymmetrizedFeature(f1, toyMlp)
    const h2 = spinSymmetrizedFeature(fSwapped, toyMlp)
    expect(h1[0]).toBeCloseTo(h2[0], 14)
    expect(h1[1]).toBeCloseTo(h2[1], 14)

    const logs = logTransformFeatures(f1)
    expect(logs.upDown[6]).toBe(logs.downUp[6])
  })

  it('verifies Eq. (18) radial basis peak at sqrt(2)*s_c and 3D integral = 1 across all 16 scales', () => {
    expect(RADIAL_SCALES_BOHR).toHaveLength(16)
    expect(RADIAL_SCALES_BOHR[0]).toBeCloseTo(0.3023, 6)
    expect(RADIAL_SCALES_BOHR[15]).toBeCloseTo(2.192, 6)

    for (const s of RADIAL_SCALES_BOHR) {
      expect(radialBasisPhi(0, s)).toBe(0)
      const rPeak = radialBasisPeak(s)
      expect(radialBasisPhi(rPeak, s)).toBeGreaterThan(radialBasisPhi(rPeak * 0.9, s))
      expect(radialBasisPhi(rPeak, s)).toBeGreaterThan(radialBasisPhi(rPeak * 1.1, s))
      expect(integrateRadialBasis3D(s, 2400)).toBeCloseTo(1.0, 4)
    }

    expect(nearCoreDamping(0)).toBe(1)
    expect(nearCoreDamping(5)).toBeCloseTo(Math.exp(-5), 12)
  })

  it('verifies real spherical harmonics addition theorem for l = 0, 1, 2, 3', () => {
    const u = [0.6, -0.4, 0.7] as const
    const v = [-0.25, 0.8, 0.54] as const
    const uNorm = Math.hypot(...u)
    const vNorm = Math.hypot(...v)
    const mu = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (uNorm * vNorm)

    const yu = realSphericalHarmonics(...u)
    const yv = realSphericalHarmonics(...v)

    for (let l = 0; l <= 3; l += 1) {
      let sum = 0
      for (let m = 0; m < 2 * l + 1; m += 1) {
        sum += yu[l][m] * yv[l][m]
      }
      const lhs = ((4 * Math.PI) / (2 * l + 1)) * sum
      expect(lhs).toBeCloseTo(legendreP(l, mu), 12)
    }
  })

  it('verifies Theorem 1 exact SO(3) rotational invariance across arbitrary Euler angles', () => {
    const Q = rotationMatrixZYZ(47, 113, -68)
    const det =
      Q[0][0] * (Q[1][1] * Q[2][2] - Q[1][2] * Q[2][1]) -
      Q[0][1] * (Q[1][0] * Q[2][2] - Q[1][2] * Q[2][0]) +
      Q[0][2] * (Q[1][0] * Q[2][1] - Q[1][1] * Q[2][0])
    expect(det).toBeCloseTo(1.0, 12)

    const vrot = rotateVec3(Q, [1.2, -0.7, 0.5])
    expect(Math.hypot(...vrot)).toBeCloseTo(Math.hypot(1.2, -0.7, 0.5), 12)

    for (const [a, b, g] of [
      [35, 70, 125],
      [142, 48, 290],
      [275, 160, 15],
    ]) {
      const res = verifyTheorem1SO3Invariance(a, b, g, 50000)
      expect(res.maxAbsDiff).toBeLessThan(1e-12)
      expect(res.speedupFactor).toBe(25000)
    }
  })

  it('checks uniform coordinate scaling electron conservation and emergent Tc positivity (Eqs. 39-45)', () => {
    const lda1 = computeCoordinateScalingCheck(0.7, 'lda-exact')
    const lda2 = computeCoordinateScalingCheck(1.8, 'lda-exact')
    expect(lda1.electronCount).toBeCloseTo(1.0, 4)
    expect(lda2.electronCount).toBeCloseTo(1.0, 4)
    expect(Math.abs(lda1.tcGks)).toBeLessThan(1e-10)
    expect(lda1.excOverGamma).toBeCloseTo(lda2.excOverGamma, 10)

    const fullTrained = computeCoordinateScalingCheck(1.0, 'full-trained')
    expect(fullTrained.tcGks).toBeGreaterThan(0)
    expect(fullTrained.satisfiesPositivity).toBe(true)

    const taeOnly = computeCoordinateScalingCheck(1.0, 'tae25-only')
    expect(taeOnly.tcGks).toBeLessThan(0)
    expect(taeOnly.satisfiesPositivity).toBe(false)
  })

  it('verifies Eq. (31) weighted reaction loss, Eqs. (32)-(33) REL adaptive sampling, and Eq. (34) LR schedule', () => {
    expect(weightedReactionLoss(0.01, 0)).toBeCloseTo(1, 10)
    expect(weightedReactionLoss(0.05, 0.05)).toBe(0)

    const stats = computeBaselineStats([6.69, 6.77, 10.23, 4.42, 3.76, 5.12, 4.34])
    expect(stats.tMin).toBeCloseTo(3.76, 6)
    expect(stats.median).toBeCloseTo(5.12, 6)
    expect(stats.nSpread).toBeCloseTo(1.36, 6)

    const datasets = [
      { name: 'Satisfied', baselineMaes: [10, 6, 4] },
      { name: 'Median', baselineMaes: [10, 6, 4] },
      { name: 'Weak', baselineMaes: [10, 6, 4] },
    ]
    const update = computeRelUpdate(datasets, [3.2, 6.0, 8.0], [1 / 3, 1 / 3, 1 / 3], 0.025)
    expect(update.rows[0].rel).toBe(0)
    expect(update.rows[1].rel).toBeCloseTo(1.0, 12)
    expect(update.rows[2].rel).toBeCloseTo(2.0, 12)
    expect(update.totalRel).toBeCloseTo(3.0, 12)
    expect(update.rows.reduce((s, r) => s + r.nextProb, 0)).toBeCloseTo(1.0, 12)
    expect(update.rows[0].nextProb).toBeLessThan(update.rows[0].prevProb)
    expect(update.rows[2].nextProb).toBeGreaterThan(update.rows[2].prevProb)

    expect(cosineLrSchedule(0, 0.0007)).toBe(0)
    expect(cosineLrSchedule(50000, 0.0007)).toBeCloseTo(0.0007, 12)
    expect(cosineLrSchedule(525000, 0.0007)).toBeCloseTo(0.00035, 12)
    expect(cosineLrSchedule(1000000, 0.0007)).toBeCloseTo(0, 12)
  })

  it('matches verbatim parameter counts, Extended Data Fig. 6 dataset sums, Table 1 GMTKN55 counts, and Table 3 SCF sums', () => {
    expect(SKALA_PARAM_BREAKDOWN.local + SKALA_PARAM_BREAKDOWN.nonLocal).toBe(
      SKALA_PARAM_BREAKDOWN.total,
    )

    expect(TRAINING_DATASETS).toHaveLength(24)
    const fullTotal = TRAINING_DATASETS.reduce((acc, r) => acc + r.full, 0)
    const trainTotal = TRAINING_DATASETS.reduce((acc, r) => acc + r.training, 0)
    expect(fullTotal).toBe(475165)
    expect(trainTotal).toBe(409424)
    expect((trainTotal / fullTotal) * 100).toBeCloseTo(86.2, 1)

    expect(HOLDOUT_DATASETS).toHaveLength(9)

    expect(GMTKN55_SUBSETS).toHaveLength(55)
    const byCat = GMTKN55_SUBSETS.reduce<Record<string, number>>((acc, r) => {
      acc[r.category] = (acc[r.category] ?? 0) + 1
      return acc
    }, {})
    expect(byCat).toEqual({
      basic: 18,
      reaction: 9,
      barrier: 7,
      'inter-nci': 12,
      'intra-nci': 9,
    })

    let skalaGoldCount = 0
    for (const row of GMTKN55_SUBSETS) {
      const vals = [
        row.revPBE,
        row.r2SCAN,
        row.B97M_V,
        row.Skala_1_1,
        row.B3LYP,
        row.M06_2X,
        row.wB97X_V,
        row.wB97M_V,
      ]
      const minVal = Math.min(...vals)
      if (row.Skala_1_1 === minVal) skalaGoldCount += 1
    }
    expect(skalaGoldCount).toBe(32)
    expect(FUNCTIONAL_SUMMARIES.find((f) => f.key === 'Skala_1_1')?.wtmad2).toBe(2.8)
    expect(FUNCTIONAL_SUMMARIES.find((f) => f.key === 'wB97M_V')?.wtmad2).toBe(3.23)

    for (const row of SCF_RETRY_TABLE) {
      const totalPct =
        row.firstScf +
        row.dampDiis +
        row.shift01 +
        row.shift03 +
        row.shift05 +
        row.newton +
        row.manual
      expect(totalPct).toBeCloseTo(100, 1)
    }

    const scaled = powerLawRelativeCost(8448, 907, 1.0, 1.42)
    expect(scaled).toBeGreaterThan(20)
  })
})
