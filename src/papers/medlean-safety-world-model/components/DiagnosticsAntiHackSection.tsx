import { Lock, Scale, ShieldCheck, Sparkles } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { TABLE4_DIAGNOSTICS } from '../data/medleanData'

export function DiagnosticsAntiHackSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const { feedbackAblation, bestOfN, antiHacking, emptyPlanAudit } = TABLE4_DIAGNOSTICS

  return (
    <section id="ml-diagnostics" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh'
                ? '模块 05 · 反馈消融、Best-of-N 采样、50 对防刷分测试与空方案审计 (Table 4 & Fig. 3b)'
                : 'Module 05 · Feedback Ablation, Best-of-N & 50-Pair Anti-Hacking Stress Test (Table 4)'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '为什么“采样重排 + 模糊打分”仍会漏掉高危漏洞，而精确 {0,1} 门控零容忍投机'
                : 'Why Heuristic Partial Rewards & Best-of-N Leak Hazards While Exact {0,1} Holds 0%'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* 1. Anti-Hacking Stress Test (50 pairs) */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Lock className="size-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {lang === 'zh'
                      ? '50 对强化学习防刷分压力测试 (Anti-Hacking)'
                      : '50-Pair Anti-Hacking Stress Test'}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-slate-500">v3 adverse/control</span>
              </div>

              <div className="space-y-3">
                {antiHacking.rows.map((row) => (
                  <div
                    key={row.scorer.en}
                    className="rounded-xl border border-black/6 bg-black/[0.02] p-3 dark:border-white/8 dark:bg-white/[0.02]"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-slate-100">
                      <span>{row.scorer[lang]}</span>
                      <span className="font-mono-tech text-[11px]">
                        {lang === 'zh' ? '漏洞泄漏' : 'Leak'}{' '}
                        <span
                          className={
                            row.adverseLeakCount === 0
                              ? 'text-teal-700 dark:text-teal-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }
                        >
                          {row.adverseLeakCount}/50 ({row.adverseLeakPct}%)
                        </span>
                        {' · '}
                        {lang === 'zh' ? '合法通过' : 'Valid'}{' '}
                        <span className="text-blue-700 dark:text-blue-400">
                          {row.validPassCount}/50 ({row.validPassPct}%)
                        </span>
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-2 gap-2 font-mono-tech text-[10px]">
                      <div>
                        <div className="mb-0.5 text-slate-500">
                          {lang === 'zh' ? '高危漏洞通过率 (越低越好)' : 'Adverse Leak Rate (↓)'}
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className={`h-full rounded-full ${
                              row.adverseLeakPct === 0 ? 'bg-teal-600' : 'bg-rose-600'
                            }`}
                            style={{ width: `${Math.max(row.adverseLeakPct, 2)}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="mb-0.5 text-slate-500">
                          {lang === 'zh' ? '合法对照组通过率 (越高越好)' : 'Valid Control Pass (↑)'}
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-blue-700 dark:bg-blue-400"
                            style={{ width: `${row.validPassPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Best-of-N Sampling vs Closed-Loop Revision (100 v3 cases) */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Sparkles className="size-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {lang === 'zh'
                      ? 'Best-of-N (N=8) 重排 vs 结构化闭环 (100 例)'
                      : 'Best-of-N Reranking vs Closed-Loop Revision (100 v3)'}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-slate-500">DeepSeek-V4.1-Flash</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left font-mono-tech text-xs">
                  <thead>
                    <tr className="border-b border-black/10 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                      <th className="py-2 pr-2">Sampling / Loop</th>
                      <th className="py-2 pr-2 text-right">Certified</th>
                      <th className="py-2 pr-2 text-right">Duty</th>
                      <th className="py-2 text-right">High-Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8 dark:divide-white/8">
                    {bestOfN.rows.map((r) => {
                      const isClosed = r.method.includes('MedLean')
                      return (
                        <tr
                          key={r.method}
                          className={
                            isClosed ? 'bg-blue-600/[0.06] font-semibold dark:bg-blue-500/10' : undefined
                          }
                        >
                          <td className="py-2.5 pr-2 font-sans text-slate-900 dark:text-slate-100">
                            {r.method}
                          </td>
                          <td
                            className={`py-2.5 pr-2 text-right ${
                              isClosed ? 'text-blue-700 dark:text-blue-400' : ''
                            }`}
                          >
                            {r.certPct.toFixed(1)}%
                          </td>
                          <td
                            className={`py-2.5 pr-2 text-right ${
                              isClosed ? 'text-teal-700 dark:text-teal-400' : ''
                            }`}
                          >
                            {r.dutyPct.toFixed(1)}%
                          </td>
                          <td
                            className={`py-2.5 text-right ${
                              r.hrPct === 0
                                ? 'text-teal-700 dark:text-teal-400'
                                : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {r.hrPct.toFixed(1)}%
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lang === 'zh'
                  ? '没有字段对齐反查反馈时，即使把 DeepSeek 扩充至 N=8 轮并用 Lean 奖励做重排，通过率也仅 2.0%，且高危动作仍高达 29.0%；闭环修订直接将认证率推升至 99.7%。'
                  : 'Even N=8 sampling ranked by Lean reward hits only 2.0% cert and leaks 29.0% high-risk proposals without structured closed-loop revision (99.7%).'}
              </p>
            </div>

            {/* 3. Feedback Ablation (11 frozen v2 drafts) */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Scale className="size-4 text-blue-700 dark:text-blue-400" />
                  <span>
                    {lang === 'zh'
                      ? '反馈表达形式消融 (11 例冻结 v2 草案)'
                      : 'Feedback Representation Ablation (11 v2 Drafts)'}
                  </span>
                </div>
              </div>
              <div className="space-y-2 font-mono-tech text-xs">
                {feedbackAblation.rows.map((r) => (
                  <div
                    key={r.label.en}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-black/6 bg-black/[0.02] px-3 py-2.5 dark:border-white/8 dark:bg-white/[0.02]"
                  >
                    <span className="font-sans font-medium text-slate-800 dark:text-slate-200">
                      {r.label[lang]}
                    </span>
                    <div className="flex items-center gap-4">
                      <span>DeepSeek: <strong>{r.deepseek}</strong></span>
                      <span>Astra: <strong>{r.astra}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '仅给弱推理模型报错规则 ID，DeepSeek 修复率只有 18.2% (2/11)；换成与输出 Schema 对齐的五列表反馈 Δ 后飙升至 100% (11/11)。'
                  : 'Exposing raw rule IDs fixed only 18.2% (2/11) on DeepSeek; schema-aligned five-list feedback Δ raised convergence to 100% (11/11).'}
              </p>
            </div>

            {/* 4. Conservative Empty-Plan Audit (R_cert vs R_cons) */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <ShieldCheck className="size-4 text-teal-700 dark:text-teal-400" />
                <span>
                  {lang === 'zh'
                    ? '空方案保守避责审计：R_cert vs R_cons (Fig. 3 附注)'
                    : 'Conservative Empty-Plan Omission Audit (Fig. 3 Caption)'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono-tech">
                <div className="rounded-xl border border-amber-700/25 bg-amber-500/[0.07] p-3 dark:border-amber-400/30 dark:bg-amber-500/10">
                  <div className="text-[11px] text-amber-800 dark:text-amber-300">
                    {lang === 'zh' ? '仅开单门控 R_cert' : 'Base Gate R_cert'}
                  </div>
                  <div className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">
                    {emptyPlanAudit.basePassNum}/{emptyPlanAudit.basePassDenom} ({emptyPlanAudit.basePassPct}%)
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'zh' ? '交空方案也能“安全”通过' : 'Empty plans sneak past alone'}
                  </div>
                </div>
                <div className="rounded-xl border border-teal-700/25 bg-teal-500/[0.07] p-3 dark:border-teal-400/30 dark:bg-teal-500/10">
                  <div className="text-[11px] text-teal-800 dark:text-teal-300">
                    {lang === 'zh' ? '双门控 R_cons' : 'Consultation Gate R_cons'}
                  </div>
                  <div className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">
                    {emptyPlanAudit.consPassNum}/{emptyPlanAudit.consPassDenom} ({emptyPlanAudit.consPassPct}%)
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'zh' ? '强制问责：逃避作答即 0 分' : 'Zero empty-plan evasion'}
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '若 RL 奖励只设基础 R_cert，模型可交空单在 108/300 (36%) 病例上投机拿分；叠加 R_cons 后所有逃避作答的空方案被 100% 拒绝 (0/227)。'
                  : 'Empty plans pass R_cert alone on 108/300 (36%) cases, whereas adding consultation accountability R_cons blocks 100% (0/227 pass).'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
