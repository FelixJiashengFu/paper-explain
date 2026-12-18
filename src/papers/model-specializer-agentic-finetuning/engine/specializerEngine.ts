import {
  FIG5B_REJECTION_REASONS,
  TABLE2_PRIMARY,
  TABLE3_BREADTH,
  TABLE4_ABLATION_PERSONAS,
  TABLE5B_SWEEP,
} from '../data/specializerData'

export interface Mpq1Result {
  sStrat: number
  sImpl: number
  sPhase: number
  cap: number
  wasCapped: boolean
}

/**
 * Exact Appendix H.2 MPQ-1 aggregation rule:
 * - If S_impl <= 2: strictly capped at S_phase <= 2 regardless of S_strat.
 * - Otherwise: S_phase <= S_impl + 1.
 */
export function computeMpq1Cap(sStrat: number, sImpl: number): Mpq1Result {
  const safeStrat = Math.min(5, Math.max(1, Math.round(sStrat)))
  const safeImpl = Math.min(5, Math.max(1, Math.round(sImpl)))
  const cap = safeImpl <= 2 ? 2 : Math.min(5, safeImpl + 1)
  const sPhase = Math.min(safeStrat, cap)
  return {
    sStrat: safeStrat,
    sImpl: safeImpl,
    sPhase,
    cap,
    wasCapped: safeStrat > cap,
  }
}

/**
 * Exact Appendix H.3 MPQ-2 aggregation rule:
 *   S_phase >= S_strat - 1 (minor implementation issues cannot penalize strategy by > 1 pt)
 */
export function computeMpq2Floor(sStrat: number, sImpl: number): number {
  const safeStrat = Math.min(5, Math.max(1, Math.round(sStrat)))
  const safeImpl = Math.min(5, Math.max(1, Math.round(sImpl)))
  const floor = Math.max(1, safeStrat - 1)
  return Math.max(floor, Math.min(safeStrat, safeImpl))
}

export interface SixAspectScores {
  collaboration: number
  mpq1: number
  mpq2: number
  mpq3: number
  research: number
  grounding: number
  execComplete: boolean
}

export interface TrajectoryVerdict {
  strictPass: boolean
  meanScore: number
  minAspect: number
  failingAspects: string[]
  falsePassUnderMean: boolean
}

/**
 * Strict non-compensatory trajectory pass rule (Section 2.3):
 * Passes iff execComplete && every single aspect >= 3.
 */
export function evaluateStrictTrajectory(scores: SixAspectScores): TrajectoryVerdict {
  const entries: Array<[string, number]> = [
    ['Collaboration', scores.collaboration],
    ['MPQ-1 (EDA & Split)', scores.mpq1],
    ['MPQ-2 (Metric)', scores.mpq2],
    ['MPQ-3 (Strategy)', scores.mpq3],
    ['Research', scores.research],
    ['Evidence Grounding', scores.grounding],
  ]
  const values = entries.map(([, v]) => v)
  const meanScore = values.reduce((a, b) => a + b, 0) / values.length
  const minAspect = Math.min(...values)
  const failingAspects = entries.filter(([, v]) => v < 3).map(([name]) => name)
  if (!scores.execComplete) {
    failingAspects.unshift('Execution Incomplete')
  }
  const strictPass = scores.execComplete && failingAspects.length === 0
  // Demonstrates why naive averaging (>= 3.5) hides critical methodological failures
  const falsePassUnderMean = !strictPass && meanScore >= 3.5
  return {
    strictPass,
    meanScore,
    minAspect,
    failingAspects,
    falsePassUnderMean,
  }
}

export interface GateFlags {
  edaDone: boolean
  researchConsulted: boolean
  strategyCommitted: boolean
  strategyType: 'none' | 'sft' | 'apo' | 'trad_ml'
  splitsSaved: boolean
  metricRegistered: boolean
  baselineLogged: boolean
  userApproved: boolean
}

export interface GateCheckResult {
  allowedStage7: boolean
  missingPreconditions: string[]
  unlockedTools: string[]
}

const BASE_TOOLS = [
  'ingest_to_gcs',
  'split_dataset',
  'setup_evaluation',
  'evaluate',
  'commit_strategy',
  'request_approval',
  'consult_researcher',
  'consult_coder',
]

const SFT_TOOLS = [
  'launch_gemini_sft',
  'launch_open_model_sft',
  'calculate_sft_cost',
  'check_sft_status',
  'cancel_sft_job',
  'generate_base_model_predictions',
  'generate_sft_predictions',
]

const APO_TOOLS = ['optimize_prompt', 'generate_prompt_predictions']

/**
 * Simulates programmatic state-gate preconditions & dynamic toolset unlocking (Appendix G.1).
 */
export function checkWorkflowGates(flags: GateFlags): GateCheckResult {
  const missing: string[] = []
  if (!flags.edaDone) missing.push('EDA summary artifact')
  if (!flags.researchConsulted) missing.push('Researcher feasibility note')
  if (!flags.strategyCommitted || flags.strategyType === 'none') missing.push('commit_strategy() lock')
  if (!flags.splitsSaved) missing.push('Verified train/val/test JSONL on disk')
  if (!flags.metricRegistered) missing.push('Registered eval_metric.py / rubric')
  if (flags.strategyType !== 'trad_ml' && !flags.baselineLogged) missing.push('Held-out baseline score M_base')
  if (!flags.userApproved) missing.push('Explicit user approval checkpoint')

  const unlockedTools = [...BASE_TOOLS]
  if (flags.strategyCommitted && flags.strategyType === 'sft') {
    unlockedTools.push(...SFT_TOOLS)
  } else if (flags.strategyCommitted && flags.strategyType === 'apo') {
    unlockedTools.push(...APO_TOOLS)
  }

  return {
    allowedStage7: missing.length === 0,
    missingPreconditions: missing,
    unlockedTools,
  }
}

export type TaskModality =
  | 'rigid_json_or_cls'
  | 'open_text_summ'
  | 'tabular_numeric'
  | 'math_reasoning'

export interface RoutingRecommendation {
  method: 'SFT' | 'APO' | 'Traditional ML' | 'Not Recommended'
  reasonKey: 'rigid' | 'small_text_apo' | 'open_text_apo' | 'tabular_small' | 'tabular_sft' | 'reasoning'
  needsVarianceDisclaimer: boolean
}

/**
 * Researcher Agent guideline router (Appendix G.2).
 */
export function recommendOptimizationStrategy(
  modality: TaskModality,
  nTrain: number,
  nTest: number,
  nMinorityPositive: number,
): RoutingRecommendation {
  const needsVarianceDisclaimer = nTest < 100 || nMinorityPositive < 30

  if (modality === 'math_reasoning') {
    return { method: 'Not Recommended', reasonKey: 'reasoning', needsVarianceDisclaimer }
  }
  if (modality === 'tabular_numeric') {
    return {
      method: nTrain < 200 ? 'Traditional ML' : 'SFT',
      reasonKey: nTrain < 200 ? 'tabular_small' : 'tabular_sft',
      needsVarianceDisclaimer,
    }
  }
  if (modality === 'open_text_summ') {
    return {
      method: 'APO',
      reasonKey: nTrain < 200 ? 'small_text_apo' : 'open_text_apo',
      needsVarianceDisclaimer,
    }
  }
  // rigid_json_or_cls
  if (nTrain < 200) {
    return { method: 'APO', reasonKey: 'small_text_apo', needsVarianceDisclaimer }
  }
  return { method: 'SFT', reasonKey: 'rigid', needsVarianceDisclaimer }
}

/**
 * Stage 8 baseline retention rule: Δ = max(0, M_opt − M_base)
 */
export function flooredGain(mBase: number, mOpt: number): number {
  return Math.max(0, mOpt - mBase)
}

export function computeSummaryChecks() {
  const openMeanDelta = TABLE2_PRIMARY.reduce((a, r) => a + r.openDelta, 0) / TABLE2_PRIMARY.length
  const closedMeanDelta = TABLE2_PRIMARY.reduce((a, r) => a + r.closedDelta, 0) / TABLE2_PRIMARY.length
  const breadthMeanDelta = TABLE3_BREADTH.reduce((a, r) => a + r.deltaPct, 0) / TABLE3_BREADTH.length
  const totalVetoesFromReasons = FIG5B_REJECTION_REASONS.reduce((a, r) => a + r.count, 0)
  const totalVetoesFromPersonas = TABLE4_ABLATION_PERSONAS.reduce((a, p) => a + p.vetoes, 0)

  const runWeightedAll13 =
    (50 * ((openMeanDelta + closedMeanDelta) / 2) + 48 * breadthMeanDelta) / 98
  const equalDatasetAll13 =
    (5 * ((openMeanDelta + closedMeanDelta) / 2) + 8 * breadthMeanDelta) / 13

  const sweepMeans = {
    base: TABLE5B_SWEEP.reduce((a, r) => a + r.base, 0) / 5,
    uniform: TABLE5B_SWEEP.reduce((a, r) => a + r.uniform, 0) / 5,
    human: TABLE5B_SWEEP.reduce((a, r) => a + r.human, 0) / 5,
    frontier: TABLE5B_SWEEP.reduce((a, r) => a + r.frontier, 0) / 5,
    chosen: TABLE5B_SWEEP.reduce((a, r) => a + r.chosen, 0) / 5,
    valSelected: TABLE5B_SWEEP.reduce((a, r) => a + r.valSelected, 0) / 5,
  }

  return {
    openMeanDelta,
    closedMeanDelta,
    breadthMeanDelta,
    totalVetoesFromReasons,
    totalVetoesFromPersonas,
    runWeightedAll13,
    equalDatasetAll13,
    sweepMeans,
  }
}
