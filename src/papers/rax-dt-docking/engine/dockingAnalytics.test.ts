import { describe, expect, it } from 'vitest'
import {
  COLLECTION_EXCLUSION_SPLIT,
  TABLE1_METRICS,
  TABLE2_EXCLUSIONS,
} from '../data/validationData'
import {
  computeFisherExactTwoSided,
  evaluateBoxPlacement,
  evaluateLigandPrepBudget,
  FIG3_LIGAND_CENTROID,
} from './dockingAnalytics'

describe('RaX-DT Validation & Box-Placement Analytics', () => {
  it('computes Fig. 3 distance and exposes the 60 A silent-failure defect', () => {
    const fig3 = evaluateBoxPlacement(
      { x: 66, y: 22, z: -6 },
      6,
      FIG3_LIGAND_CENTROID,
      false,
      true,
    )
    expect(fig3.distanceAngstrom).toBeCloseTo(20.04, 2)
    expect(fig3.status).toBe('mismatch')

    // Simulated fallback ~60 A defect without reference ligand and without auto-center fix
    const silentDefect = evaluateBoxPlacement(
      { x: 0, y: 0, z: 0 },
      12,
      FIG3_LIGAND_CENTROID,
      false,
      false,
    )
    expect(silentDefect.distanceAngstrom).toBeGreaterThan(55)
    expect(silentDefect.status).toBe('silent-failure')
    expect(silentDefect.simulatedScoreKcal).toBe(0)
    expect(silentDefect.simulatedJobFlag).toBe('SUCCESS')

    // After RaX-DT fix: blind submission auto-centers on receptor geometry
    const fixed = evaluateBoxPlacement(
      { x: 0, y: 0, z: 0 },
      12,
      FIG3_LIGAND_CENTROID,
      true,
      false,
    )
    expect(fixed.status).toBe('blind-centered')
    expect(fixed.distanceAngstrom).toBeLessThan(10)
  })

  it("verifies exact two-sided Fisher's test on DUD-E vs LIT-PCBA exclusion asymmetry", () => {
    const p = computeFisherExactTwoSided(
      COLLECTION_EXCLUSION_SPLIT.dude.failed,
      COLLECTION_EXCLUSION_SPLIT.dude.completed,
      COLLECTION_EXCLUSION_SPLIT.litPcba.failed,
      COLLECTION_EXCLUSION_SPLIT.litPcba.completed,
    )
    expect(p).toBeCloseTo(0.0124, 3)
    expect(p).toBeLessThan(0.05)
  })

  it('verifies Table 1 & Table 2 cohort accounting invariants', () => {
    const table2Sum = TABLE2_EXCLUSIONS.reduce((acc, row) => acc + row.count, 0)
    expect(table2Sum).toBe(45)
    expect(TABLE1_METRICS.completed + table2Sum).toBe(TABLE1_METRICS.attempted)
    expect(TABLE1_METRICS.dudeCompleted + TABLE1_METRICS.litPcbaCompleted).toBe(
      TABLE1_METRICS.completed,
    )
    expect((TABLE1_METRICS.sr0Count / TABLE1_METRICS.completed) * 100).toBeCloseTo(
      TABLE1_METRICS.sr0Pct,
      1,
    )
    expect((TABLE1_METRICS.sr5Count / TABLE1_METRICS.completed) * 100).toBeCloseTo(
      TABLE1_METRICS.sr5Pct,
      1,
    )

    const budget = evaluateLigandPrepBudget(7, 4, 5, 8)
    expect(budget.rawStereoCount).toBe(16)
    expect(budget.cappedStereoCount).toBe(8)
    expect(budget.cappedTautomerCount).toBe(5)
    expect(budget.totalGeneratedVariants).toBe(40)
  })
})
