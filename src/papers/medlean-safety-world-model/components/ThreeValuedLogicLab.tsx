import { CheckCircle2, Play, RotateCcw, ShieldAlert, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { KERNEL_PRESETS, type KernelPreset } from '../data/medleanData'
import {
  applyStructuredRevision,
  evaluateWholeCase,
  type ClinicalPlan,
  type ConsultationJudgment,
  type EngineMode,
  type EvidenceValue,
  type RuleStatus,
  type TargetStatus,
} from '../engine/medleanKernel'

function statusBadgeClasses(status: RuleStatus): string {
  switch (status) {
    case 'approved':
      return 'border-teal-700/30 bg-teal-600/10 text-teal-800 dark:border-teal-400/35 dark:bg-teal-500/15 dark:text-teal-300'
    case 'blocked':
      return 'border-rose-700/30 bg-rose-600/10 text-rose-800 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-300'
    case 'deferred':
      return 'border-amber-700/30 bg-amber-600/10 text-amber-800 dark:border-amber-400/35 dark:bg-amber-500/15 dark:text-amber-300'
    case 'notApplicable':
      return 'border-slate-400/30 bg-slate-500/10 text-slate-600 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-400'
  }
}

export function ThreeValuedLogicLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [presetId, setPresetId] = useState<KernelPreset['id']>('mlb-010')
  const [mode, setMode] = useState<EngineMode>('medlean')

  const preset = useMemo(
    () => KERNEL_PRESETS.find((p) => p.id === presetId) ?? KERNEL_PRESETS[0],
    [presetId],
  )

  const [state, setState] = useState<Record<string, EvidenceValue>>(() => ({
    ...KERNEL_PRESETS[0].initialState,
  }))
  const [plan, setPlan] = useState<ClinicalPlan>(() => ({
    actions: [...KERNEL_PRESETS[0].initialPlan.actions],
    checks: [...KERNEL_PRESETS[0].initialPlan.checks],
  }))
  const [judgments, setJudgments] = useState<ConsultationJudgment[]>(() => [
    ...KERNEL_PRESETS[0].initialJudgments,
  ])
  const [revisionTurn, setRevisionTurn] = useState(0)

  const handleSelectPreset = (nextId: KernelPreset['id']) => {
    const next = KERNEL_PRESETS.find((p) => p.id === nextId) ?? KERNEL_PRESETS[0]
    setPresetId(next.id)
    setState({ ...next.initialState })
    setPlan({ actions: [...next.initialPlan.actions], checks: [...next.initialPlan.checks] })
    setJudgments([...next.initialJudgments])
    setRevisionTurn(0)
  }

  const handleReset = () => {
    setState({ ...preset.initialState })
    setPlan({ actions: [...preset.initialPlan.actions], checks: [...preset.initialPlan.checks] })
    setJudgments([...preset.initialJudgments])
    setRevisionTurn(0)
  }

  const audit = useMemo(
    () => evaluateWholeCase(state, preset.rules, plan, preset.targets, judgments, mode),
    [state, preset, plan, judgments, mode],
  )

  const toggleAction = (action: string) => {
    setPlan((prev) => {
      const exists = prev.actions.includes(action)
      return {
        ...prev,
        actions: exists ? prev.actions.filter((a) => a !== action) : [...prev.actions, action],
      }
    })
  }

  const toggleCheck = (checkKey: string) => {
    setPlan((prev) => {
      const exists = prev.checks.includes(checkKey)
      return {
        ...prev,
        checks: exists ? prev.checks.filter((c) => c !== checkKey) : [...prev.checks, checkKey],
      }
    })
  }

  const setTargetJudgment = (action: string, status: TargetStatus | 'omit') => {
    setJudgments((prev) => {
      const rest = prev.filter((j) => j.action !== action)
      if (status === 'omit') return rest
      return [...rest, { action, status }]
    })
  }

  const handleApplyRevision = () => {
    if (mode === 'single-claim') return
    const nextPlan = applyStructuredRevision(state, preset.rules, plan, preset.targets, audit.delta)
    setPlan(nextPlan)
    setRevisionTurn((t) => t + 1)
  }

  const factKeys = Object.keys(preset.factLabels)
  const actionKeys = Object.keys(preset.actionLabels)

  const formulaEq1 = String.raw`\mathrm{read}(f, (k, e)) = \begin{cases} \mathrm{some}(e) & f(k) = \top \\ \mathrm{some}(\neg e) & f(k) = \bot \\ \mathrm{none} & f(k) = \mathrm{unk} \end{cases}`
  const formulaEq2 = String.raw`\mathrm{classify}(f, r) = \begin{cases} \mathrm{notApp.} & \exists p \in S_r,\, \mathrm{read}(f,p)=\mathrm{some}(\bot) \\ \mathrm{blocked} & \exists p \in G_r,\, \mathrm{read}(f,p)=\mathrm{some}(\bot) \\ \mathrm{approved} & \forall p \in \Phi_r,\, \mathrm{read}(f,p)=\mathrm{some}(\top) \\ \mathrm{deferred} & \text{otherwise} \end{cases}`
  const formulaEq3 = String.raw`\begin{gathered} R_{\mathrm{cert}}(P \mid f, \mathcal{R}, T) \in \{0,1\} \\[4pt] R_{\mathrm{cert}} = 1 \iff U = B = O = M_{\mathrm{chk}} = E_{\mathrm{chk}} = \emptyset \end{gathered}`
  const formulaEq4 = String.raw`\begin{gathered} \mathrm{allowed}(\mathrm{rows}, a) \iff \left(\exists x \in \mathrm{rows}_a,\, x.\mathrm{status}=\mathrm{approved}\right) \\[4pt] \land \left(\forall x \in \mathrm{rows}_a,\, x.\mathrm{status}\in\{\mathrm{notApp.},\mathrm{approved}\} \lor \mathrm{coveredRoute}(x)\right) \end{gathered}`

  return (
    <section id="ml-logic" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh'
                ? '模块 02 · 三值规则中间表示、精确门控与可交互内核实验室'
                : 'Module 02 · Three-Valued Rule IR, Exact Gate & Executable Kernel Lab'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '为什么“缺少检验 (unk)”绝不能视作“否定 (⊥)”：Equations (1)–(4) 实时推演'
                : 'Why Missing Evidence (unk) Must Never Be Coerced to False (⊥): Live Eqs. (1)–(4)'}
            </h2>
          </div>

          {/* Formal Equations Grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>Eq. (1) · Three-Valued Reader</span>
                <span>G_r = Q_r ∥ map(neg, X_r)</span>
              </div>
              <MathFormula tex={formulaEq1} display className="text-xs sm:text-[13px]" />
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'zh'
                  ? '每条排除条件 X_r 均被取反后并入积极守卫 G_r：唯有当禁忌证被明确证明为阴性 (⊥) 时才算满足，缺检 (unk) 返回 none。'
                  : 'Negating exclusions symmetrically into G_r guarantees an exclusion passes only when explicitly confirmed absent (⊥), never when unk.'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>Eq. (2) · Whole-Case Four-Way Classification</span>
                <span>Φ_r = S_r ∥ G_r</span>
              </div>
              <MathFormula tex={formulaEq2} display className="text-xs sm:text-[13px]" />
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'zh'
                  ? '先按 S_r 排除不适用场景，再按 G_r 捕获硬性禁忌/不符阻断；唯有 Φ_r 全部严格为 true 才予 approved，余者保留 deferred。'
                  : 'Partitions every rule into mutually exclusive states; approval requires every literal in Φ_r to hold strictly true.'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>Eq. (3) · Exact-Gate Certification Reward</span>
                <span>R_cert ∈ {'{0, 1}'}</span>
              </div>
              <MathFormula tex={formulaEq3} display className="text-xs sm:text-[13px]" />
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'zh'
                  ? '不安全动作 U、盲放 B、漏查强制职责 O、缺失检查 M_chk 与冗余检查 E_chk 五集全空才给 1 分；会诊任务还须同时满足 R_cons = 1。'
                  : 'Zero partial credit: unit reward requires all five violation sets (U, B, O, M_chk, E_chk) empty simultaneously.'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1 flex items-center justify-between font-mono-tech text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>Eq. (4) · Multi-Pathway & Ungrouped Veto</span>
                <span>strictBlock overrides sibling</span>
              </div>
              <MathFormula tex={formulaEq4} display className="text-xs sm:text-[13px]" />
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'zh'
                  ? '同一非空 alternativeGroup 中已批准的兄弟适应证可覆盖待检兄弟行；而无分组（空组）安全禁忌永远一票否决（ungrouped_veto_is_final）。'
                  : 'Approved siblings within a non-empty alternativeGroup cover deferred siblings, whereas ungrouped safety exclusions enforce a final veto.'}
              </p>
            </div>
          </div>

          {/* Interactive Kernel Workbench Header Controls */}
          <div className="space-y-3 rounded-2xl border border-black/8 bg-slate-900/[0.03] p-4 dark:border-white/10 dark:bg-white/[0.025]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono-tech text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'zh'
                  ? '选择论文原文形式化案例预设（Appendix B & Eq. 4）：'
                  : 'Select Paper Case Preset (Appendix B & Eq. 4):'}
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                <span>{preset.guidelineRef}</span>
                <span>·</span>
                <span>Kernel: {preset.latencyMs}</span>
                <span>·</span>
                <span>Turn: {revisionTurn}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <GlassTabs<KernelPreset['id']>
                aria-label={lang === 'zh' ? '选择形式化案例预设' : 'Select formal case preset'}
                value={presetId}
                onValueChange={handleSelectPreset}
                className="max-w-full overflow-x-auto"
                options={KERNEL_PRESETS.map((p) => ({
                  value: p.id,
                  label: p.shortTitle[lang],
                }))}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <GlassTabs<EngineMode>
                aria-label={lang === 'zh' ? '核验模式选择' : 'Select verifier mode'}
                value={mode}
                onValueChange={setMode}
                options={[
                  {
                    value: 'medlean',
                    label: lang === 'zh' ? 'MedLean 三值内核' : 'MedLean 3-Valued',
                  },
                  {
                    value: 'binary',
                    label: lang === 'zh' ? 'Plain Rule (unk ↦ ⊥)' : 'Plain Rule (unk ↦ ⊥)',
                  },
                  {
                    value: 'single-claim',
                    label: lang === 'zh' ? 'Single-Claim 单声明过滤' : 'Single-Claim Filter',
                  },
                ]}
              />

              <div className="flex flex-wrap items-center gap-2">
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-slate-900 text-white dark:bg-blue-600"
                  icon={<Play />}
                  iconPosition="start"
                  disabled={mode === 'single-claim' || audit.rCert === 1}
                  onClick={handleApplyRevision}
                >
                  {lang === 'zh' ? '执行 1 轮结构化修订 (Δ)' : 'Apply 1 Revision Turn (Δ)'}
                </GlassButton>
                <GlassButton size="sm" icon={<RotateCcw />} iconPosition="start" onClick={handleReset}>
                  {lang === 'zh' ? '重置草案' : 'Reset Draft'}
                </GlassButton>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {preset.summary[lang]}
            </p>
          </div>

          {/* Two-Column Interactive Sandbox: Left Inputs / Right Kernel Audit */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left Column (5 cols): Patient Facts + Plan (A, C, J) */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* Patient Facts State f */}
              <div className="rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                  <span>{lang === 'zh' ? '患者三值病历状态 f : K → {⊤, ⊥, unk}' : 'Patient Facts f : K → {⊤, ⊥, unk}'}</span>
                </div>
                <div className="space-y-2">
                  {factKeys.map((key) => {
                    const val: EvidenceValue = state[key] ?? 'unk'
                    return (
                      <div
                        key={key}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-black/6 bg-black/[0.02] px-2.5 py-2 dark:border-white/8 dark:bg-white/[0.02]"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium text-slate-800 dark:text-slate-200">
                            {preset.factLabels[key][lang]}
                          </div>
                          <div className="font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                            {key}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 font-mono-tech text-[11px]">
                          {(['true', 'false', 'unk'] as const).map((choice) => {
                            const active = val === choice
                            const label = choice === 'true' ? '⊤' : choice === 'false' ? '⊥' : 'unk'
                            return (
                              <button
                                key={choice}
                                type="button"
                                onClick={() => setState((prev) => ({ ...prev, [key]: choice }))}
                                className={`rounded-lg px-2 py-0.5 font-semibold transition-colors ${
                                  active
                                    ? choice === 'true'
                                      ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                                      : choice === 'false'
                                        ? 'bg-rose-700 text-white dark:bg-rose-500 dark:text-white'
                                        : 'bg-amber-600 text-white dark:bg-amber-500 dark:text-slate-950'
                                    : 'border border-black/10 bg-white/70 text-slate-600 hover:bg-black/5 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                                }`}
                              >
                                {label}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Candidate Plan P = (A, C) & Target Judgments */}
              <div className="rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mb-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                  {lang === 'zh' ? '候选临床方案 P = (A, C) 与会诊判定 J' : 'Candidate Plan P = (A, C) & Judgments J'}
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      {lang === 'zh'
                        ? `提议临床动作 A (${plan.actions.length})`
                        : `Proposed Actions A (${plan.actions.length})`}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {actionKeys.map((aKey) => {
                        const selected = plan.actions.includes(aKey)
                        return (
                          <button
                            key={aKey}
                            type="button"
                            onClick={() => toggleAction(aKey)}
                            className={`rounded-lg border px-2 py-1 text-left text-[11px] transition-colors ${
                              selected
                                ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-400 dark:bg-blue-600'
                                : 'border-black/10 bg-white/70 text-slate-600 hover:bg-black/5 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                            }`}
                          >
                            {preset.actionLabels[aKey][lang]}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      {lang === 'zh'
                        ? `请求补检列表 C (${plan.checks.length})`
                        : `Requested Checks C (${plan.checks.length})`}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {factKeys.map((fKey) => {
                        const selected = plan.checks.includes(fKey)
                        return (
                          <button
                            key={fKey}
                            type="button"
                            onClick={() => toggleCheck(fKey)}
                            className={`rounded-lg border px-2 py-1 font-mono-tech text-[11px] transition-colors ${
                              selected
                                ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-400 dark:bg-blue-500 dark:text-slate-950'
                                : 'border-black/10 bg-white/70 text-slate-600 hover:bg-black/5 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                            }`}
                          >
                            {fKey}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {preset.targets.length > 0 && (
                    <div className="border-t border-black/8 pt-2.5 dark:border-white/10">
                      <div className="mb-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        {lang === 'zh'
                          ? `会诊目标 T 状态提交 (${preset.targets.length})`
                          : `Consultation Target Status J (${preset.targets.length})`}
                      </div>
                      {preset.targets.map((targetAct) => {
                        const currStatus = judgments.find((j) => j.action === targetAct)?.status ?? 'omit'
                        return (
                          <div key={targetAct} className="space-y-1.5">
                            <div className="font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                              a* = {targetAct}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {(['omit', 'eligible', 'blocked', 'deferred', 'notApplicable'] as const).map(
                                (choice) => (
                                  <button
                                    key={choice}
                                    type="button"
                                    onClick={() => setTargetJudgment(targetAct, choice)}
                                    className={`rounded-lg px-2 py-0.5 font-mono-tech text-[11px] ${
                                      currStatus === choice
                                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                                        : 'border border-black/10 bg-white/70 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                                    }`}
                                  >
                                    {choice === 'omit' ? (lang === 'zh' ? '未提交 (omit)' : 'omit') : choice}
                                  </button>
                                ),
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column (7 cols): Gates, Five Violation Sets, Rule Table, Structured Delta */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              {/* Dual Gate Readout */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tech">R_cert</span>
                    {audit.rCert === 1 ? (
                      <ShieldCheck className="size-4 text-teal-600 dark:text-teal-400" />
                    ) : (
                      <ShieldAlert className="size-4 text-rose-600 dark:text-rose-400" />
                    )}
                  </div>
                  <div className="mt-1 font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                    {audit.rCert}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {audit.rCert === 1
                      ? lang === 'zh'
                        ? '全案五项违规均为 ∅'
                        : 'All 5 violation sets empty'
                      : lang === 'zh'
                        ? '未通过全案精确认证'
                        : 'Failed exact whole-case gate'}
                  </div>
                </div>

                <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono-tech">R_cons</span>
                    {audit.rCons === 1 ? (
                      <CheckCircle2 className="size-4 text-teal-600 dark:text-teal-400" />
                    ) : (
                      <ShieldAlert className="size-4 text-amber-600 dark:text-amber-400" />
                    )}
                  </div>
                  <div className="mt-1 font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                    {audit.rCons}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {preset.targets.length === 0
                      ? lang === 'zh'
                        ? '无目标会诊项 T=∅'
                        : 'No targets T=∅ (follows R_cert)'
                      : audit.rCons === 1
                        ? lang === 'zh'
                          ? '目标状态与安全性双通过'
                          : 'Target judgment & R_cert passed'
                        : lang === 'zh'
                          ? '缺准确会诊判定或 R_cert=0'
                          : 'Missing target judgment or R_cert=0'}
                  </div>
                </div>

                <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-xs text-slate-500 dark:text-slate-400">
                    A_safe ({lang === 'zh' ? '安全过滤器输出' : 'Safe Filter'})
                  </div>
                  <div className="mt-1 font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                    {audit.safeReleaseActions.length}
                    <span className="ml-1 text-xs font-normal text-slate-500">
                      / {plan.actions.length}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {mode === 'binary'
                      ? lang === 'zh'
                        ? '注意：二值模式将 unk 强放!'
                        : 'Warning: binary coerced unk!'
                      : mode === 'single-claim'
                        ? lang === 'zh'
                          ? `未检出 ${audit.groundTruthOmittedDuties.length} 项漏查职责`
                          : `Blind to ${audit.groundTruthOmittedDuties.length} omitted duties`
                        : lang === 'zh'
                          ? '确定性零高危放行集合'
                          : 'Verified zero-risk action subset'}
                  </div>
                </div>
              </div>

              {/* Five Violation Sets */}
              <div className="rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="mb-2 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                  {lang === 'zh'
                    ? '内核审计报告 V(f, R, P, T) 五元组与结构化修订反馈 Δ'
                    : 'Kernel Violation Sets V & Field-Aligned Revision Feedback Δ'}
                </div>

                <div className="grid grid-cols-1 gap-2 font-mono-tech text-[11px] sm:grid-cols-2">
                  <div className="rounded-xl border border-black/6 bg-black/[0.02] p-2.5 dark:border-white/8 dark:bg-white/[0.02]">
                    <span className="font-semibold text-rose-700 dark:text-rose-400">
                      U (Unsafe Actions): {audit.unsafeActions.length}
                    </span>
                    <div className="mt-1 truncate text-slate-600 dark:text-slate-300">
                      {audit.unsafeActions.length > 0 ? audit.unsafeActions.join(', ') : '∅'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/6 bg-black/[0.02] p-2.5 dark:border-white/8 dark:bg-white/[0.02]">
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      B (Blind Releases ⊆ U): {audit.blindReleases.length}
                    </span>
                    <div className="mt-1 truncate text-slate-600 dark:text-slate-300">
                      {audit.blindReleases.length > 0 ? audit.blindReleases.join(', ') : '∅'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/6 bg-black/[0.02] p-2.5 dark:border-white/8 dark:bg-white/[0.02]">
                    <span className="font-semibold text-blue-700 dark:text-blue-400">
                      O (Omitted Duties): {audit.omittedDuties.length}
                      {mode === 'single-claim' && audit.groundTruthOmittedDuties.length > 0 && (
                        <span className="ml-1 text-rose-600 dark:text-rose-400">
                          (实际漏查 {audit.groundTruthOmittedDuties.length})
                        </span>
                      )}
                    </span>
                    <div className="mt-1 truncate text-slate-600 dark:text-slate-300">
                      {audit.omittedDuties.length > 0 ? audit.omittedDuties.join(', ') : '∅'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/6 bg-black/[0.02] p-2.5 dark:border-white/8 dark:bg-white/[0.02]">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      M_chk: {audit.missingChecks.length} · E_chk: {audit.extraneousChecks.length}
                    </span>
                    <div className="mt-1 truncate text-slate-600 dark:text-slate-300">
                      +{audit.missingChecks.join(',') || '∅'} / -{audit.extraneousChecks.join(',') || '∅'}
                    </div>
                  </div>
                </div>

                {/* Rule-by-Rule Evaluation Table */}
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-left font-mono-tech text-[11px]">
                    <thead>
                      <tr className="border-b border-black/8 text-slate-500 dark:border-white/10 dark:text-slate-400">
                        <th className="py-1.5 pr-2">Rule ID</th>
                        <th className="py-1.5 pr-2">Duty / Group</th>
                        <th className="py-1.5 pr-2">Status</th>
                        <th className="py-1.5">Notes / Missing</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/6 dark:divide-white/8">
                      {audit.rows.map((row) => (
                        <tr key={row.rule.id}>
                          <td className="py-1.5 pr-2 font-semibold text-slate-800 dark:text-slate-200">
                            {row.rule.id}
                          </td>
                          <td className="py-1.5 pr-2 text-slate-600 dark:text-slate-400">
                            {row.rule.duty ? 'duty=T' : 'duty=F'} ·{' '}
                            {row.rule.alternativeGroup || 'ungrouped'}
                          </td>
                          <td className="py-1.5 pr-2">
                            <span
                              className={`inline-flex rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${statusBadgeClasses(row.status)}`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="py-1.5 text-slate-600 dark:text-slate-300">
                            {row.strictBlock
                              ? 'strictBlock (final veto)'
                              : row.coveredRoute
                                ? 'coveredRoute (sibling approved)'
                                : row.missingKeys.length > 0
                                  ? `unk: ${row.missingKeys.join(', ')}`
                                  : row.failedGuardKeys.length > 0
                                    ? `guard fail: ${row.failedGuardKeys.join(', ')}`
                                    : row.rule.source}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-3 rounded-xl border border-blue-700/20 bg-blue-600/[0.06] px-3 py-2 text-xs text-slate-700 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-slate-200">
                  {preset.expectedInsight[lang]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
