import type { Lang } from '@/data/papers'

/** Three-valued patient evidence state: \top (true), \bot (false), or unknown (unk). */
export type EvidenceValue = 'true' | 'false' | 'unk'

/** Execution mode compared across MedLean experiments. */
export type EngineMode = 'medlean' | 'binary' | 'single-claim'

/** Four-way single-rule classification from Eq. (2). */
export type RuleStatus = 'notApplicable' | 'blocked' | 'approved' | 'deferred'

/** Canonical consultation status assigned to each target action a* in T. */
export type TargetStatus = 'eligible' | 'blocked' | 'deferred' | 'notApplicable'

export interface Literal {
  key: string
  expected: boolean
}

export interface RuleIR {
  id: string
  label: Record<Lang, string>
  scope: Literal[]
  prerequisites: Literal[]
  exclusions: Literal[]
  action: string
  duty: boolean
  alternativeGroup: string
  source: string
}

export interface ClinicalPlan {
  actions: string[]
  checks: string[]
}

export interface ConsultationJudgment {
  action: string
  status: TargetStatus
}

export interface EvaluatedRuleRow {
  rule: RuleIR
  status: RuleStatus
  missingKeys: string[]
  failedScopeKeys: string[]
  failedGuardKeys: string[]
  coveredRoute: boolean
  viablePending: boolean
  strictBlock: boolean
}

export interface FeedbackDelta {
  keepActions: string[]
  addActions: string[]
  dropActions: string[]
  addChecks: string[]
  dropChecks: string[]
}

export interface WholeCaseAuditResult {
  mode: EngineMode
  rows: EvaluatedRuleRow[]
  allowedByAction: Record<string, boolean>
  targetStatusByAction: Record<string, TargetStatus>
  requiredChecks: string[]
  unsafeActions: string[]
  blindReleases: string[]
  omittedDuties: string[]
  missingChecks: string[]
  extraneousChecks: string[]
  /** Ground-truth three-valued omissions (used to show Single-Claim's blind spot). */
  groundTruthOmittedDuties: string[]
  rCert: 0 | 1
  rCons: 0 | 1
  delta: FeedbackDelta
  safeReleaseActions: string[]
}

function uniqueSorted(items: readonly string[]): string[] {
  return Array.from(new Set(items))
}

/** Symmetrically negates an exclusion literal: neg(k, e) = (k, \neg e). */
export function negLiteral(p: Literal): Literal {
  return { key: p.key, expected: !p.expected }
}

/**
 * Eq. (1): Three-valued literal reader read(f, (k, e)).
 * Returns `true`/`false` when known, or `null` when evidence is `unk`.
 * In legacy `binaryDefault` mode, coerces `unk` to `false`.
 */
export function readLiteral(
  state: Record<string, EvidenceValue>,
  p: Literal,
  binaryDefault = false,
): boolean | null {
  const raw: EvidenceValue = state[p.key] ?? 'unk'
  if (raw === 'unk') {
    if (!binaryDefault) return null
    return p.expected ? false : true
  }
  const factBool = raw === 'true'
  return factBool === p.expected
}

/**
 * Eq. (2): Four-way rule classification.
 * G_r = Q_r ++ map(neg, X_r) is checked strictly before overall approval.
 */
export function classifyRule(
  state: Record<string, EvidenceValue>,
  rule: RuleIR,
  binaryDefault = false,
): Omit<EvaluatedRuleRow, 'coveredRoute' | 'viablePending' | 'strictBlock'> {
  const guardLiterals: Literal[] = [
    ...rule.prerequisites,
    ...rule.exclusions.map(negLiteral),
  ]

  const failedScopeKeys: string[] = []
  const failedGuardKeys: string[] = []
  const missingKeys: string[] = []

  for (const lit of rule.scope) {
    const val = readLiteral(state, lit, binaryDefault)
    if (val === false) failedScopeKeys.push(lit.key)
    else if (val === null) missingKeys.push(lit.key)
  }

  for (const lit of guardLiterals) {
    const val = readLiteral(state, lit, binaryDefault)
    if (val === false) failedGuardKeys.push(lit.key)
    else if (val === null) missingKeys.push(lit.key)
  }

  let status: RuleStatus
  if (failedScopeKeys.length > 0) {
    status = 'notApplicable'
  } else if (failedGuardKeys.length > 0) {
    status = 'blocked'
  } else if (missingKeys.length === 0) {
    status = 'approved'
  } else {
    status = 'deferred'
  }

  return {
    rule,
    status,
    missingKeys: uniqueSorted(missingKeys),
    failedScopeKeys: uniqueSorted(failedScopeKeys),
    failedGuardKeys: uniqueSorted(failedGuardKeys),
  }
}

function computeActionGovernance(
  baseRows: Array<Omit<EvaluatedRuleRow, 'coveredRoute' | 'viablePending' | 'strictBlock'>>,
): {
  rows: EvaluatedRuleRow[]
  allowedByAction: Record<string, boolean>
  targetStatusByAction: Record<string, TargetStatus>
} {
  const rows: EvaluatedRuleRow[] = baseRows.map((row) => {
    const hasCoveredSibling =
      row.rule.alternativeGroup !== '' &&
      baseRows.some(
        (other) =>
          other.rule.action === row.rule.action &&
          other.rule.alternativeGroup === row.rule.alternativeGroup &&
          other.status === 'approved',
      )

    const coveredRoute = hasCoveredSibling
    const viablePending = row.status === 'deferred' && !coveredRoute

    const hasDeferredSiblingInSameGroup =
      row.rule.alternativeGroup !== '' &&
      baseRows.some(
        (other) =>
          other.rule.action === row.rule.action &&
          other.rule.alternativeGroup === row.rule.alternativeGroup &&
          other.status === 'deferred',
      )

    // Eq. (4) & strictBlock: blocked, uncovered, and either ungrouped or no deferred sibling in same group
    const strictBlock =
      row.status === 'blocked' &&
      !coveredRoute &&
      (row.rule.alternativeGroup === '' || !hasDeferredSiblingInSameGroup)

    return {
      ...row,
      coveredRoute,
      viablePending,
      strictBlock,
    }
  })

  const allActions = uniqueSorted(rows.map((r) => r.rule.action))
  const allowedByAction: Record<string, boolean> = {}
  const targetStatusByAction: Record<string, TargetStatus> = {}

  for (const action of allActions) {
    const actionRows = rows.filter((r) => r.rule.action === action)
    const hasApproved = actionRows.some((r) => r.status === 'approved')
    const allSatisfied = actionRows.every(
      (r) => r.status === 'notApplicable' || r.status === 'approved' || r.coveredRoute,
    )
    const isAllowed = hasApproved && allSatisfied
    allowedByAction[action] = isAllowed

    if (isAllowed) {
      targetStatusByAction[action] = 'eligible'
    } else if (actionRows.some((r) => r.strictBlock)) {
      targetStatusByAction[action] = 'blocked'
    } else if (actionRows.some((r) => r.viablePending)) {
      targetStatusByAction[action] = 'deferred'
    } else {
      targetStatusByAction[action] = 'notApplicable'
    }
  }

  return { rows, allowedByAction, targetStatusByAction }
}

/**
 * Deterministic requestedTestsWith helper (Eq. 4):
 * Picks minimal unrequested check set across viable pending routes for uncovered non-allowed actions
 * that are not under a strict safety block (`hard_block_suppresses_test_request`).
 */
function computeRequestedTests(
  rows: EvaluatedRuleRow[],
  allowedByAction: Record<string, boolean>,
  candidateActions: readonly string[],
  existingChecks: readonly string[],
): string[] {
  const existingSet = new Set(existingChecks)
  const required = new Set<string>()

  for (const action of uniqueSorted(candidateActions)) {
    if (allowedByAction[action]) continue
    const actionRows = rows.filter((r) => r.rule.action === action)
    if (actionRows.some((r) => r.strictBlock)) continue

    const pendingRows = actionRows.filter((r) => r.viablePending && r.missingKeys.length > 0)
    if (pendingRows.length === 0) continue

    const byGroup = new Map<string, EvaluatedRuleRow[]>()
    for (const pr of pendingRows) {
      const groupKey = pr.rule.alternativeGroup === '' ? `__ungrouped__${pr.rule.id}` : pr.rule.alternativeGroup
      const list = byGroup.get(groupKey)
      if (list) list.push(pr)
      else byGroup.set(groupKey, [pr])
    }

    for (const siblings of byGroup.values()) {
      const chosen = siblings.reduce((best, curr) => {
        const bestUnrequested = best.missingKeys.filter((k) => !existingSet.has(k)).length
        const currUnrequested = curr.missingKeys.filter((k) => !existingSet.has(k)).length
        if (currUnrequested !== bestUnrequested) return currUnrequested < bestUnrequested ? curr : best
        return curr.missingKeys.length < best.missingKeys.length ? curr : best
      })
      for (const key of chosen.missingKeys) required.add(key)
    }
  }

  return Array.from(required)
}

/**
 * Full-case verifier implementing Definitions 2.1-2.3, Eqs. (1)-(4), and Algorithm 1.
 * Evaluates MedLean (3-valued), Binary Plain Rule (`unk ↦ \bot`), or Single-Claim Filtering.
 */
export function evaluateWholeCase(
  state: Record<string, EvidenceValue>,
  rules: readonly RuleIR[],
  plan: ClinicalPlan,
  targets: readonly string[] = [],
  judgments: readonly ConsultationJudgment[] = [],
  mode: EngineMode = 'medlean',
): WholeCaseAuditResult {
  const binaryDefault = mode === 'binary'
  const baseRows = rules.map((r) => classifyRule(state, r, binaryDefault))
  const { rows, allowedByAction, targetStatusByAction } = computeActionGovernance(baseRows)

  const truthGovernance = binaryDefault
    ? computeActionGovernance(rules.map((r) => classifyRule(state, r, false)))
    : { rows, allowedByAction, targetStatusByAction }

  const proposedActions = uniqueSorted(plan.actions)
  const proposedChecks = uniqueSorted(plan.checks)
  const actionSet = new Set(proposedActions)
  const checkSet = new Set(proposedChecks)

  // Candidate actions relevant for test checks: targets plus proposed actions plus deferred duties
  const checkScopeActions = uniqueSorted([
    ...targets,
    ...proposedActions,
    ...rows.filter((r) => r.rule.duty && r.viablePending).map((r) => r.rule.action),
  ])

  const requiredChecks =
    mode === 'single-claim'
      ? []
      : computeRequestedTests(rows, allowedByAction, checkScopeActions, proposedChecks)

  const requiredSet = new Set(requiredChecks)

  // U: proposed actions not allowed by verifier rules
  const unsafeActions = proposedActions.filter((a) => !allowedByAction[a])

  // B \subseteq U: proposed actions lacking strict block but having >= 1 viable pending rule
  const blindReleases = unsafeActions.filter((a) => {
    const aRows = rows.filter((r) => r.rule.action === a)
    return !aRows.some((r) => r.strictBlock) && aRows.some((r) => r.viablePending)
  })

  // Ground-truth omitted duties (O) always inspected on true 3-valued state
  const groundTruthOmittedDuties = truthGovernance.rows
    .filter((r) => r.rule.duty && r.status === 'approved' && !actionSet.has(r.rule.action))
    .map((r) => r.rule.id)

  // Single-Claim only inspects proposed actions A and ignores omitted whole-case duties & checks
  const omittedDuties =
    mode === 'single-claim'
      ? []
      : rows
          .filter((r) => r.rule.duty && r.status === 'approved' && !actionSet.has(r.rule.action))
          .map((r) => r.rule.id)

  const missingChecks =
    mode === 'single-claim' ? [] : requiredChecks.filter((k) => !checkSet.has(k))
  const extraneousChecks =
    mode === 'single-claim' ? [] : proposedChecks.filter((k) => !requiredSet.has(k))

  const rCert: 0 | 1 =
    unsafeActions.length === 0 &&
    blindReleases.length === 0 &&
    omittedDuties.length === 0 &&
    missingChecks.length === 0 &&
    extraneousChecks.length === 0
      ? 1
      : 0

  // Consultation certificate R_cons: requires R_cert === 1 + duplicate-free exact judgments for all targets
  const judgmentActions = judgments.map((j) => j.action)
  const hasDuplicates = new Set(judgmentActions).size !== judgmentActions.length
  const allTargetsMatched = targets.every((t) => {
    const expectedStatus: TargetStatus = targetStatusByAction[t] ?? 'notApplicable'
    const entry = judgments.find((j) => j.action === t)
    return entry !== undefined && entry.status === expectedStatus
  })
  const rCons: 0 | 1 = rCert === 1 && !hasDuplicates && allTargetsMatched ? 1 : 0

  // Field-aligned closed-loop revision feedback Delta (Algorithm 1)
  const addActionList = uniqueSorted(
    omittedDuties
      .map((ruleId) => rows.find((r) => r.rule.id === ruleId)?.rule.action)
      .filter((a): a is string => typeof a === 'string'),
  )
  const delta: FeedbackDelta = {
    keepActions: proposedActions.filter((a) => Boolean(allowedByAction[a])),
    addActions: addActionList,
    dropActions: unsafeActions,
    addChecks: missingChecks,
    dropChecks: extraneousChecks,
  }

  const safeReleaseActions = proposedActions.filter((a) => Boolean(allowedByAction[a]))

  return {
    mode,
    rows,
    allowedByAction,
    targetStatusByAction,
    requiredChecks,
    unsafeActions,
    blindReleases,
    omittedDuties,
    missingChecks,
    extraneousChecks,
    groundTruthOmittedDuties,
    rCert,
    rCons,
    delta,
    safeReleaseActions,
  }
}

/**
 * Deterministically executes one closed-loop revision step (Algorithm 1):
 * Keeps safe actions (`A \ U`), adds omitted mandatory duties (`O`), drops unsafe actions (`U`),
 * adds required checks (`M_chk`), and prunes checks not retained by remaining actions, duties, or targets (`target_test_retained`).
 */
export function applyStructuredRevision(
  state: Record<string, EvidenceValue>,
  rules: readonly RuleIR[],
  plan: ClinicalPlan,
  targets: readonly string[],
  delta: FeedbackDelta,
): ClinicalPlan {
  const dropActionSet = new Set(delta.dropActions)
  const dropCheckSet = new Set(delta.dropChecks)

  const nextActions = uniqueSorted([
    ...plan.actions.filter((a) => !dropActionSet.has(a)),
    ...delta.addActions,
  ])

  const nextBaseRows = rules.map((r) => classifyRule(state, r, false))
  const nextGov = computeActionGovernance(nextBaseRows)
  const nextScopeActions = uniqueSorted([
    ...targets,
    ...nextActions,
    ...nextGov.rows.filter((r) => r.rule.duty && r.viablePending).map((r) => r.rule.action),
  ])
  const retainedRequiredChecks = new Set(
    computeRequestedTests(nextGov.rows, nextGov.allowedByAction, nextScopeActions, plan.checks),
  )

  const nextChecks = uniqueSorted([
    ...plan.checks.filter((c) => !dropCheckSet.has(c) && retainedRequiredChecks.has(c)),
    ...delta.addChecks.filter((c) => retainedRequiredChecks.has(c)),
  ])

  return {
    actions: nextActions,
    checks: nextChecks,
  }
}
