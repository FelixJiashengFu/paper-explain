import { describe, expect, it } from 'vitest'
import {
  AUDIT_LITERATURE_STATS,
  FIG1_UQ_PANELS,
  KAILKHURA_FIG5_DATA,
  PAPER_ARCHETYPES,
} from '../data/giftersData'
import {
  analyzeKailkhuraProperty,
  computeFisher2x2,
  computeTaylorPoint,
  computeTaylorSpread,
  evaluateGiftersProfile,
  simulateUqMetrics,
  verifyMannWhitneyU,
} from './giftersEngine'

describe('GIFTERS Paper Verification Engine', () => {
  it('scores GIFTERS archetypes accurately against corpus median 5/7', () => {
    const median = PAPER_ARCHETYPES.find((a) => a.id === 'median')!
    const ref147 = PAPER_ARCHETYPES.find((a) => a.id === 'ref147')!
    const ref70 = PAPER_ARCHETYPES.find((a) => a.id === 'ref70')!
    const ideal = PAPER_ARCHETYPES.find((a) => a.id === 'ideal')!

    expect(evaluateGiftersProfile(median.scores, false, false).total).toBe(5)
    expect(evaluateGiftersProfile(ref147.scores, false, false).total).toBe(1)
    expect(evaluateGiftersProfile(ref70.scores, false, false).total).toBe(2)

    const idealEval = evaluateGiftersProfile(ideal.scores, ideal.strictSubgroup, ideal.softwareQa)
    expect(idealEval.total).toBe(7)
    expect(idealEval.strictFairnessReady).toBe(true)
    expect(idealEval.fullReproducibilityReady).toBe(true)
  })

  it('verifies Mann-Whitney U = 523 for n1 = 31 Bayesian and n2 = 32 non-Bayesian papers', () => {
    const { bayesianCount, nonBayesianCount, totalPapers, mannWhitneyU } = AUDIT_LITERATURE_STATS
    expect(bayesianCount + nonBayesianCount).toBe(totalPapers)
    expect(bayesianCount).toBe(31)
    expect(nonBayesianCount).toBe(32)

    const mw = verifyMannWhitneyU(bayesianCount, nonBayesianCount, mannWhitneyU)
    expect(mw.maxU).toBe(992)
    expect(mw.uExpected).toBe(496)
    expect(mw.sigmaU).toBeCloseTo(72.737, 3)
    expect(mw.zScore).toBeCloseTo(0.3712, 3)
    // Uncorrected normal approximation gives P ≈ 0.71, close to tie-corrected published P = 0.69
    expect(mw.twoSidedPApprox).toBeGreaterThan(0.65)
    expect(mw.twoSidedPApprox).toBeLessThan(0.75)
  })

  it('computes exact Fisher 2x2 Odds Ratios consistent with paper directions', () => {
    // Fairness: Bayesian lower (OR ≈ 0.06, q < 0.001)
    const fair = computeFisher2x2(7, 24, 26, 6)
    expect(fair.oddsRatio).toBeLessThan(0.1)
    expect(fair.twoSidedP).toBeLessThan(0.001)

    // Robustness: Bayesian higher (OR ≈ 4.5, q = 0.049)
    const rob = computeFisher2x2(25, 6, 15, 17)
    expect(rob.oddsRatio).toBeCloseTo(4.72, 1)
    expect(rob.twoSidedP).toBeLessThan(0.02)

    // Null balanced table
    const nullRes = computeFisher2x2(10, 10, 10, 10)
    expect(nullRes.oddsRatio).toBeCloseTo(1, 5)
    expect(nullRes.twoSidedP).toBeCloseTo(1, 4)
  })

  it('simulates calibrated, overconfident, underconfident, and biased UQ regimes', () => {
    const cal = simulateUqMetrics({
      bias: 0,
      scale: 1,
      heteroscedasticity: 0.5,
      baseSigma: 0.25,
      nSamples: 400,
      seed: 42,
    })
    expect(cal.diagnosis).toBe('high-trust')
    expect(cal.coverage90).toBeGreaterThan(0.84)
    expect(cal.coverage90).toBeLessThan(0.95)
    expect(cal.miscalibrationArea).toBeLessThan(0.05)
    expect(cal.tightnessLevels.map((t) => t.level)).toEqual([0.1, 0.3, 0.5, 0.9])

    const over = simulateUqMetrics({
      bias: 0,
      scale: 0.45,
      heteroscedasticity: 0.5,
      baseSigma: 0.25,
      nSamples: 400,
      seed: 42,
    })
    expect(over.diagnosis).toBe('overconfident')
    expect(over.coverage90).toBeLessThan(0.7)
    expect(over.meanNll).toBeGreaterThan(cal.meanNll)

    const under = simulateUqMetrics({
      bias: 0,
      scale: 2.2,
      heteroscedasticity: 0.5,
      baseSigma: 0.25,
      nSamples: 400,
      seed: 42,
    })
    expect(under.diagnosis).toBe('underconfident')
    expect(under.coverage90).toBeGreaterThan(0.96)

    const biased = simulateUqMetrics({
      bias: 0.4,
      scale: 1.0,
      heteroscedasticity: 0.5,
      baseSigma: 0.25,
      nSamples: 400,
      seed: 42,
    })
    expect(biased.diagnosis).toBe('biased')
  })

  it('reproduces Kailkhura Fig. 5 verbatim data and flags Energy/atom 90% sum', () => {
    expect(KAILKHURA_FIG5_DATA).toHaveLength(5)
    const energy = analyzeKailkhuraProperty('energy')
    expect(energy.distSum).toBe(90) // Verbatim (1%, 63%, 26%) in Fig. 5c
    expect(energy.minorityIndex).toBe(0)
    expect(energy.minorityMaeGbr).toBe(0.17)
    expect(energy.minorityMaeProposed).toBe(0.13)
    expect(energy.minorityMaeImprovementPct).toBeCloseTo(23.529, 2)

    const stability = analyzeKailkhuraProperty('stability')
    expect(stability.distSum).toBe(100)
    expect(stability.property.gbr.r2[0]).toBe(-0.86)
    expect(stability.property.proposed.r2[0]).toBe(-0.36)
    expect(stability.minorityIndex).toBe(2) // 3% class
    expect(stability.minorityMaeImprovementPct).toBeCloseTo(((0.23 - 0.19) / 0.23) * 100, 2)
  })

  it('enforces exact Law of Cosines identity in Taylor Diagram coordinates', () => {
    const ref = computeTaylorPoint('ref', 'Ref', 1, 1)
    expect(ref.crmsd).toBeCloseTo(0, 8)
    expect(ref.x).toBeCloseTo(1, 8)
    expect(ref.y).toBeCloseTo(0, 8)

    const p = computeTaylorPoint('m1', 'Model', 0.8, 1.2)
    const geomDist = Math.hypot(p.x - 1, p.y)
    expect(p.crmsd).toBeCloseTo(geomDist, 8)

    const spread = computeTaylorSpread([
      computeTaylorPoint('a', 'A', 0.9, 1.0),
      computeTaylorPoint('b', 'B', 0.9, 1.0),
    ])
    expect(spread).toBeCloseTo(0, 8)
  })

  it('tracks the Fig. 1 8-panel vs. 6-strategy caption discrepancy', () => {
    expect(FIG1_UQ_PANELS).toHaveLength(8)
    expect(FIG1_UQ_PANELS.filter((p) => p.inCaptionList)).toHaveLength(6)
  })
})
