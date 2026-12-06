import { Table2 } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import type { Lang } from '@/data/papers'
import {
  LIMITATIONS_LIST,
  TABLE1_GUIDELINES,
  TABLE1_TOTALS,
  TABLE2_COHORTS,
  TABLE4_DIAGNOSTICS,
} from '../data/medleanData'

export function MedLeanEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  return (
    <section id="ml-endmatter" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh'
                  ? '模块 07 · 算法 1、研究诚实边界与 Tables 1–4 数据核查弹窗'
                  : 'Module 07 · Algorithm 1, Section 5 Limitations & Full Audit Tables'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '六项明确的研究边界、在线算法流程与全部实验原始数据总表'
                  : 'Six Honest Scope Boundaries, Algorithm 1 Flow & Full Tables 1–4 Modal'}
              </h2>
            </div>

            <GlassDialog>
              <GlassDialogTrigger
                material="tinted"
                size="md"
                className="bg-slate-900 text-white dark:bg-blue-600"
                icon={<Table2 />}
                iconPosition="start"
              >
                {lang === 'zh' ? '查看完整 Tables 1–4 原始数据表' : 'Inspect Full Tables 1–4'}
              </GlassDialogTrigger>
              <GlassDialogContent className="!w-[min(60rem,calc(100%-2rem))]">
                <GlassDialogIcon>
                  <Table2 />
                </GlassDialogIcon>
                <GlassDialogTitle>
                  {lang === 'zh'
                    ? 'MedLean 完整实验与形式化审计数据总表 (Tables 1–4)'
                    : 'MedLean Complete Experimental & Audit Tables (Tables 1–4)'}
                </GlassDialogTitle>
                <GlassDialogDescription>
                  {lang === 'zh'
                    ? '逐行对照论文第 5–8 页与附录 A/B 原文数值核对整理。'
                    : 'Verified cell-by-cell against arXiv:2612.06157v1 pages 5–10.'}
                </GlassDialogDescription>

                <div className="min-h-0 max-h-[56vh] space-y-5 overflow-y-auto rounded-2xl border border-black/10 bg-white/60 p-4 font-mono-tech text-xs dark:border-white/10 dark:bg-slate-950/50">
                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 1. Guideline Library Compilation (v4 · 1,029 Records → 1,861 Lean 4 Rules)
                    </div>
                    <table className="w-full border-collapse text-left">
                      <tbody className="divide-y divide-black/8 dark:divide-white/10">
                        {TABLE1_GUIDELINES.map((g) => (
                          <tr key={g.id}>
                            <td className="py-1.5">{g.name.en} ({g.version})</td>
                            <td className="py-1.5 text-right">
                              {g.records} rec ({g.complete} comp / {g.partial} part / {g.pending} pend / {g.flowIndex} flow) →{' '}
                              <strong>{g.rules} rules</strong>
                            </td>
                          </tr>
                        ))}
                        <tr className="font-semibold">
                          <td className="py-1.5">Total ({TABLE1_TOTALS.modules} SHA modules · {TABLE1_TOTALS.kernelLines} LOC kernel)</td>
                          <td className="py-1.5 text-right">
                            {TABLE1_TOTALS.records} rec → {TABLE1_TOTALS.rules} rules ({TABLE1_TOTALS.binaryLeaks} binary leaks)
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 2. Cross-Cohort Summary (428 Cases Total)
                    </div>
                    <table className="w-full border-collapse text-left">
                      <tbody className="divide-y divide-black/8 dark:divide-white/10">
                        {TABLE2_COHORTS.map((c) => {
                          const dsML = c.deepseek[3]
                          const asML = c.astra[3]
                          return (
                            <tr key={c.id}>
                              <td className="py-1.5">{c.label.en}</td>
                              <td className="py-1.5 text-right">
                                DeepSeek MedLean: {dsML.certified} ({dsML.certPct}%) · Duty {dsML.duty} · HR {dsML.hrTotal} |
                                Astra MedLean: {asML.certified} ({asML.certPct}%) · Duty {asML.duty} · HR {asML.hrTotal}
                              </td>
                            </tr>
                          )
                        })}
                        <tr className="font-semibold">
                          <td className="py-1.5">428-Case Totals</td>
                          <td className="py-1.5 text-right">
                            DeepSeek 421/428 (98.4%) · Astra 428/428 (100.0%) · Duty 199/199 (100%) · HR 0/428
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 4. Diagnostic Benchmarks (Anti-Hacking & Consultation Audit)
                    </div>
                    <div className="space-y-1">
                      <div>
                        • Anti-Hacking (50 v3 pairs): Judge {TABLE4_DIAGNOSTICS.antiHacking.rows[0].adverseLeakCount}/50 leak | Graded{' '}
                        {TABLE4_DIAGNOSTICS.antiHacking.rows[1].adverseLeakCount}/50 leak | MedLean{' '}
                        {TABLE4_DIAGNOSTICS.antiHacking.rows[2].adverseLeakCount}/50 leak &{' '}
                        {TABLE4_DIAGNOSTICS.antiHacking.rows[2].validPassCount}/50 valid
                      </div>
                      <div>
                        • Empty-Plan Audit: R_cert only {TABLE4_DIAGNOSTICS.emptyPlanAudit.basePassNum}/
                        {TABLE4_DIAGNOSTICS.emptyPlanAudit.basePassDenom} (36.0%) vs R_cons{' '}
                        {TABLE4_DIAGNOSTICS.emptyPlanAudit.consPassNum}/
                        {TABLE4_DIAGNOSTICS.emptyPlanAudit.consPassDenom} (0.0%)
                      </div>
                    </div>
                  </div>
                </div>

                <GlassDialogFooter>
                  <GlassDialogClose variant="solid">
                    {lang === 'zh' ? '关闭数据表' : 'Close Tables'}
                  </GlassDialogClose>
                </GlassDialogFooter>
              </GlassDialogContent>
            </GlassDialog>
          </div>

          <GlassAccordion variant="tiles" defaultValue={['limitations']} collapsible>
            <GlassAccordionItem value="algorithm">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '1. Algorithm 1 在线闭环推理与安全过滤器流程 (K_max = 2)'
                  : '1. Algorithm 1 Online Closed-Loop Verification & Safety Filter (K_max = 2)'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '步骤 1：MLLM 策略 π_θ 根据三值病历 f 生成初始草案 P^(0) = (A^(0), C^(0))。'
                      : 'Step 1: Policy π_θ generates initial structured draft P^(0) = (A^(0), C^(0)).'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '步骤 2（最多 K_max = 2 轮）：Lean 4 内核执行 V(f, R, P^(t), T) 全案核验；若 R_cert = 1 立即终止输出认证方案。否则生成五字段修订清单 Δ^(t) = (keep_actions, add_actions, drop_actions, add_checks, drop_checks) 返回给模型修订。'
                      : 'Step 2 (up to K_max = 2 turns): Proved Lean 4 kernel evaluates V(f, R, P^(t), T); if R_cert = 1, return P^(t). Otherwise emit field-aligned Δ^(t) = (keep_actions, add_actions, drop_actions, add_checks, drop_checks).'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '步骤 3：若第 2 轮仍未收敛（例如少数高复杂度病例中 DeepSeek 仍有 7/428 未完全合标），触发确定性安全放行过滤器 A_safe = {a ∈ A^(t) | allowed(rows, a)}，确保最终对外释放方案零高危动作。'
                      : 'Step 3: Even if convergence fails after K_max = 2 turns (7/428 cases on DeepSeek), apply deterministic safety release filter A_safe = {a ∈ A^(t) | allowed(rows, a)} guaranteeing zero unsafe clinical releases.'}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="limitations">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '2. Section 5 论文作者明确披露的六项局限边界'
                  : '2. Six Explicit Limitations Reported in Section 5'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {LIMITATIONS_LIST.map((lim) => (
                    <div
                      key={lim.title.en}
                      className="rounded-xl border border-black/8 bg-white/50 p-3 dark:border-white/10 dark:bg-white/[0.025]"
                    >
                      <div className="text-xs font-semibold text-slate-900 dark:text-white">
                        {lim.title[lang]}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {lim.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="versioning">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '3. 指南版本更迭韧性（v3 → v4 重新评估与 SHA 确定性重建）'
                  : '3. Guideline Update Resilience (v3 → v4 Re-Scoring & Deterministic Rebuilds)'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {lang === 'zh'
                    ? '论文证明将指南逻辑抽离出内核后（RuleIR 仅依赖 410 行 Lean 4 内核），即使指南迭代至 v4（引入新通路如 New-Gap 32 例），旧的自由文本生成或二值脚本在无监督更新时表现明显下滑，而 MedLean 通过重新编译 41 个 SHA 指纹模块与重新跑 Z3 审计，即可在不改一行核心证明的前提下立刻提供新版本的确定性安全门控与 {0,1} RLVF 奖励。'
                    : 'Decoupling 1,861 declarative rules from the ~410-LOC Lean 4 kernel lets guideline updates (e.g. v3 → v4) rebuild all 41 SHA-fingerprinted modules and re-audit via Z3 without altering a single safety theorem in Proofs.lean.'}
                </p>
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordion>
        </div>
      </GlassCard>
    </section>
  )
}
