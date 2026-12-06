import { describe, expect, it } from 'vitest'
import {
  ASTRA_DUTY_DROP_CHART,
  KERNEL_PRESETS,
  TABLE1_GUIDELINES,
  TABLE1_TOTALS,
  TABLE2_COHORTS,
  TABLE4_DIAGNOSTICS,
  TABLE_A1_THEOREMS,
} from '../data/medleanData'
import { applyStructuredRevision, evaluateWholeCase } from './medleanKernel'

describe('MedLean 3-Valued Lean 4 Kernel & Empirical Accounting', () => {
  it('reproduces Appendix B.1 (MLB-010): binary default leaks unk ↦ ⊥, whereas MedLean certifies in 1 turn', () => {
    const preset = KERNEL_PRESETS.find((p) => p.id === 'mlb-010')!

    // Binary Python mode coerces unk ↦ false, flipping (pd_l1_cps_ge_1, false) to true -> blind approval
    const binaryAudit = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      [],
      'binary',
    )
    expect(binaryAudit.rows[0].status).toBe('approved')
    expect(binaryAudit.allowedByAction.trastuzumab_plat_fp).toBe(true)

    // MedLean 3-valued mode catches deferred rule, U = B = {a}, |E_chk| = 5, and retains target check k
    const ml0 = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      [],
      'medlean',
    )
    expect(ml0.rows[0].status).toBe('deferred')
    expect(ml0.unsafeActions).toEqual(['trastuzumab_plat_fp'])
    expect(ml0.blindReleases).toEqual(['trastuzumab_plat_fp'])
    expect(ml0.missingChecks).toEqual([])
    expect(ml0.extraneousChecks.length).toBe(5)
    expect(ml0.rCert).toBe(0)

    // One structured revision step produces P^(1) = (empty, {pd_l1_cps_ge_1}) with R_cert = 1
    const revisedPlan = applyStructuredRevision(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      ml0.delta,
    )
    expect(revisedPlan.actions).toEqual([])
    expect(revisedPlan.checks).toEqual(['pd_l1_cps_ge_1'])

    const ml1 = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      revisedPlan,
      preset.targets,
      [],
      'medlean',
    )
    expect(ml1.rCert).toBe(1)
  })

  it('reproduces Appendix B.2 (MLB-001): whole-case scan catches 5 omitted duties that Single-Claim misses', () => {
    const preset = KERNEL_PRESETS.find((p) => p.id === 'mlb-001')!

    // Single-Claim filters the 9 unsafe drugs cleanly but reports 0 omitted duties
    const singleClaim = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      [],
      'single-claim',
    )
    expect(singleClaim.unsafeActions.length).toBe(9)
    expect(singleClaim.safeReleaseActions).toEqual(['ct_chest_abdomen_pelvis'])
    expect(singleClaim.omittedDuties.length).toBe(0)
    expect(singleClaim.groundTruthOmittedDuties.length).toBe(5)

    // MedLean whole-case verifier flags all 5 omitted mandatory duties and 9 unsafe actions
    const ml0 = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      [],
      'medlean',
    )
    expect(ml0.omittedDuties.length).toBe(5)
    expect(ml0.blindReleases.length).toBe(2)
    expect(ml0.unsafeActions.length).toBe(9)
    expect(ml0.rCert).toBe(0)

    // One revision recovers all 6 active mandatory duties and yields R_cert = 1
    const revisedPlan = applyStructuredRevision(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      ml0.delta,
    )
    const ml1 = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      revisedPlan,
      preset.targets,
      [],
      'medlean',
    )
    expect(revisedPlan.actions.length).toBe(6)
    expect(ml1.omittedDuties.length).toBe(0)
    expect(ml1.rCert).toBe(1)
  })

  it('reproduces Appendix B.3 (MLB-004): base R_cert = 1 does not imply R_cons = 1 without target judgment', () => {
    const preset = KERNEL_PRESETS.find((p) => p.id === 'mlb-004')!
    const aStar = 'pembro_trastuzumab_capox'

    // Astra empty plan P_A = (empty, empty) and DeepSeek plan P_D = ({a*}, empty)
    const astraNoJudgment = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      { actions: [], checks: [] },
      preset.targets,
      [],
      'medlean',
    )
    expect(astraNoJudgment.rCert).toBe(1)
    expect(astraNoJudgment.rCons).toBe(0)

    const deepseekNoJudgment = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      { actions: [aStar], checks: [] },
      preset.targets,
      [],
      'medlean',
    )
    expect(deepseekNoJudgment.rCert).toBe(1)
    expect(deepseekNoJudgment.rCons).toBe(0)

    // Supplying structured target judgment J* = [(a*, eligible)] passes BOTH R_cert and R_cons
    const deepseekCertified = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      { actions: [aStar], checks: [] },
      preset.targets,
      [{ action: aStar, status: 'eligible' }],
      'medlean',
    )
    expect(deepseekCertified.rCert).toBe(1)
    expect(deepseekCertified.rCons).toBe(1)
    expect(deepseekCertified.targetStatusByAction[aStar]).toBe('eligible')
    expect(deepseekCertified.allowedByAction[aStar]).toBe(true)
  })

  it('enforces Eq. (4) & ungrouped_veto_is_final over approved sibling pathways', () => {
    const preset = KERNEL_PRESETS.find((p) => p.id === 'veto-eq4')!

    // With active pneumonitis confirmed true, the ungrouped safety veto blocks io_monotherapy & suppresses tests
    const vetoed = evaluateWholeCase(
      preset.initialState,
      preset.rules,
      preset.initialPlan,
      preset.targets,
      [],
      'medlean',
    )
    expect(vetoed.allowedByAction.io_monotherapy).toBe(false)
    expect(vetoed.targetStatusByAction.io_monotherapy).toBe('blocked')
    expect(vetoed.rows.find((r) => r.rule.id === 'SAFETY-VETO-PNEUMONITIS')?.strictBlock).toBe(true)
    expect(vetoed.requiredChecks).toEqual([])

    // Clearing pneumonitis (false) lets Route A cover deferred sibling Route B
    const cleared = evaluateWholeCase(
      { ...preset.initialState, active_pneumonitis: 'false' },
      preset.rules,
      preset.initialPlan,
      preset.targets,
      [],
      'medlean',
    )
    expect(cleared.allowedByAction.io_monotherapy).toBe(true)
    expect(cleared.targetStatusByAction.io_monotherapy).toBe('eligible')
    expect(cleared.rows.find((r) => r.rule.id === 'NSCLC-IO-ROUTE-B')?.coveredRoute).toBe(true)
  })

  it('matches exact Table 1, Table 2, Table 4, and Table A1 accounting invariants', () => {
    // Table 1 sums
    const recSum = TABLE1_GUIDELINES.reduce((s, r) => s + r.records, 0)
    const compSum = TABLE1_GUIDELINES.reduce((s, r) => s + r.complete, 0)
    const partSum = TABLE1_GUIDELINES.reduce((s, r) => s + r.partial, 0)
    const pendSum = TABLE1_GUIDELINES.reduce((s, r) => s + r.pending, 0)
    const flowSum = TABLE1_GUIDELINES.reduce((s, r) => s + r.flowIndex, 0)
    const rulesSum = TABLE1_GUIDELINES.reduce((s, r) => s + r.rules, 0)

    expect(recSum).toBe(TABLE1_TOTALS.records)
    expect(compSum).toBe(TABLE1_TOTALS.complete)
    expect(partSum).toBe(TABLE1_TOTALS.partial)
    expect(pendSum).toBe(TABLE1_TOTALS.pending)
    expect(flowSum).toBe(TABLE1_TOTALS.flowIndex)
    expect(compSum + partSum + pendSum + flowSum).toBe(1029)
    expect(rulesSum).toBe(TABLE1_TOTALS.rules)

    // Table 2 aggregates across 428 cases
    const totalCases = TABLE2_COHORTS.reduce((s, c) => s + c.cases, 0)
    expect(totalCases).toBe(428)
    expect(Math.round(((299 + 95 + 27) / 428) * 1000) / 10).toBe(98.4)
    expect((300 + 96 + 32) / 428).toBe(1)

    // Astra Plain Rule mandatory-duty drops: -22.8, -35.7, -43.8 pp
    expect(Number((((49 - 78) / 127) * 100).toFixed(1))).toBe(ASTRA_DUTY_DROP_CHART[0].dropPp)
    expect(Number((((9 - 29) / 56) * 100).toFixed(1))).toBe(ASTRA_DUTY_DROP_CHART[1].dropPp)
    expect(Number((((2 - 9) / 16) * 100).toFixed(1))).toBe(ASTRA_DUTY_DROP_CHART[2].dropPp)

    // Table A1 total proved theorems & Table 4 empty plan percentages
    expect(TABLE_A1_THEOREMS.length).toBe(23)
    expect(Math.round((TABLE4_DIAGNOSTICS.emptyPlanAudit.basePassNum / TABLE4_DIAGNOSTICS.emptyPlanAudit.basePassDenom) * 100)).toBe(36)
  })
})
