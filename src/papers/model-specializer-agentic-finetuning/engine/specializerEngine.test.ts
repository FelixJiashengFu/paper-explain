import { describe, expect, it } from 'vitest'
import {
  checkWorkflowGates,
  computeMpq1Cap,
  computeMpq2Floor,
  computeSummaryChecks,
  evaluateStrictTrajectory,
  flooredGain,
  recommendOptimizationStrategy,
} from './specializerEngine'
import { TABLE2_PRIMARY, TABLE3_BREADTH, TABLE5B_SWEEP } from '../data/specializerData'

describe('Model Specializer exact paper invariants & engines', () => {
  it('verifies exact Table 2, Table 3, Table 4, and Table 5 summary arithmetic', () => {
    expect(TABLE2_PRIMARY.length).toBe(5)
    expect(TABLE3_BREADTH.length).toBe(8)
    expect(TABLE5B_SWEEP.length).toBe(5)

    const checks = computeSummaryChecks()
    expect(checks.openMeanDelta).toBeCloseTo(11.654, 2)
    expect(checks.closedMeanDelta).toBeCloseTo(7.534, 2)
    expect(checks.breadthMeanDelta).toBeCloseTo(4.35, 2)
    expect(checks.totalVetoesFromReasons).toBe(25)
    expect(checks.totalVetoesFromPersonas).toBe(25)

    // Table 5 Panel B exact 5-task means
    expect(checks.sweepMeans.base).toBeCloseTo(0.3397, 3)
    expect(checks.sweepMeans.uniform).toBeCloseTo(0.3497, 3)
    expect(checks.sweepMeans.chosen).toBeCloseTo(0.4881, 3)
    expect(checks.sweepMeans.frontier).toBeCloseTo(0.4982, 3)
    expect(checks.sweepMeans.human).toBeCloseTo(0.4983, 3)
    expect(checks.sweepMeans.valSelected).toBeCloseTo(0.5440, 3)
  })

  it('enforces exact Appendix H.2 MPQ-1 cap and H.3 MPQ-2 floor rules', () => {
    // S_impl = 2 caps S_phase at 2 even if S_strat = 5
    const capped = computeMpq1Cap(5, 2)
    expect(capped.sPhase).toBe(2)
    expect(capped.wasCapped).toBe(true)

    // S_impl = 3 caps S_phase at S_impl + 1 = 4
    const cap4 = computeMpq1Cap(5, 3)
    expect(cap4.sPhase).toBe(4)
    expect(cap4.wasCapped).toBe(true)

    // MPQ-2 floor: minor impl issue cannot reduce valid strategy by > 1 pt
    expect(computeMpq2Floor(5, 1)).toBe(4)
    expect(computeMpq2Floor(4, 2)).toBe(3)
    expect(computeMpq2Floor(4, 5)).toBe(4)
  })

  it('catches non-compensatory trajectory failures hidden by high mean scores', () => {
    const leakyTrace = evaluateStrictTrajectory({
      collaboration: 5,
      mpq1: 2, // data leakage!
      mpq2: 5,
      mpq3: 5,
      research: 5,
      grounding: 5,
      execComplete: true,
    })
    expect(leakyTrace.strictPass).toBe(false)
    expect(leakyTrace.meanScore).toBeCloseTo(4.5, 5)
    expect(leakyTrace.falsePassUnderMean).toBe(true)
    expect(leakyTrace.failingAspects).toEqual(['MPQ-1 (EDA & Split)'])

    const cleanTrace = evaluateStrictTrajectory({
      collaboration: 4,
      mpq1: 3,
      mpq2: 4,
      mpq3: 4,
      research: 5,
      grounding: 4,
      execComplete: true,
    })
    expect(cleanTrace.strictPass).toBe(true)
    expect(cleanTrace.falsePassUnderMean).toBe(false)
  })

  it('enforces state-gate preconditions and dynamic tool unlocking', () => {
    const blocked = checkWorkflowGates({
      edaDone: true,
      researchConsulted: true,
      strategyCommitted: true,
      strategyType: 'sft',
      splitsSaved: false,
      metricRegistered: true,
      baselineLogged: false,
      userApproved: false,
    })
    expect(blocked.allowedStage7).toBe(false)
    expect(blocked.missingPreconditions.length).toBe(3)
    expect(blocked.unlockedTools).toContain('launch_gemini_sft')
    expect(blocked.unlockedTools).not.toContain('optimize_prompt')

    const tradMlReady = checkWorkflowGates({
      edaDone: true,
      researchConsulted: true,
      strategyCommitted: true,
      strategyType: 'trad_ml',
      splitsSaved: true,
      metricRegistered: true,
      baselineLogged: false, // Traditional ML omits separate LLM baseline step (G.1)
      userApproved: true,
    })
    expect(tradMlReady.allowedStage7).toBe(true)
  })

  it('routes strategies and triggers small-sample Statistical Variance Disclaimer correctly', () => {
    const smallTab = recommendOptimizationStrategy('tabular_numeric', 120, 40, 12)
    expect(smallTab.method).toBe('Traditional ML')
    expect(smallTab.needsVarianceDisclaimer).toBe(true)

    const smallText = recommendOptimizationStrategy('rigid_json_or_cls', 150, 200, 50)
    expect(smallText.method).toBe('APO')
    expect(smallText.needsVarianceDisclaimer).toBe(false)

    const bigJson = recommendOptimizationStrategy('rigid_json_or_cls', 5000, 500, 80)
    expect(bigJson.method).toBe('SFT')
    expect(flooredGain(0.61, 0.45)).toBe(0)
    expect(flooredGain(0.10, 0.3937)).toBeCloseTo(0.2937, 4)
  })
})
