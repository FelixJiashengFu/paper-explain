import { useMemo } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  COLLECTION_EXCLUSION_SPLIT,
  TABLE1_METRICS,
  TABLE2_EXCLUSIONS,
} from '../data/validationData'
import { computeFisherExactTwoSided } from '../engine/dockingAnalytics'

export function ValidationAnalyticsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const fisherP = useMemo(
    () =>
      computeFisherExactTwoSided(
        COLLECTION_EXCLUSION_SPLIT.dude.failed,
        COLLECTION_EXCLUSION_SPLIT.dude.completed,
        COLLECTION_EXCLUSION_SPLIT.litPcba.failed,
        COLLECTION_EXCLUSION_SPLIT.litPcba.completed,
      ),
    [],
  )

  return (
    <section id="rax-validation" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '模块 05 · 231 个共晶结构端到端验证 (Tables 1–2 & Fig. 4)' : 'Module 05 · 231 Co-Crystal End-to-End Validation (Tables 1–2)'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '从纯 2D 结构重新生成构象红对接：65.1% SR0 / 77.4% SR5，且全部 45 例失败均被上游拦截'
                : 'Unbiased 2D-to-3D Redocking: 65.1% SR0, 77.4% SR5 & Zero Docking-Engine Failures'}
            </h2>
          </div>

          {/* 4-Step Pipeline Funnel */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                num: '231',
                title: { zh: '共晶结构输入', en: 'Attempted Structures' },
                sub: { zh: '100 DUD-E + 131 LIT-PCBA', en: '100 DUD-E + 131 LIT-PCBA' },
              },
              {
                num: '208',
                title: { zh: '化学解析自动通过', en: 'Chemistry Resolved' },
                sub: { zh: '丢弃原生 3D 坐标，由 2D 重建', en: 'Unbiased 2D→3D conformers' },
              },
              {
                num: '186',
                title: { zh: '完整对接并评估 RMSD', en: 'Completed Redocking' },
                sub: { zh: '88 DUD-E + 98 LIT-PCBA', en: '88 DUD-E + 98 LIT-PCBA' },
              },
              {
                num: '45 (19.5%)',
                title: { zh: '上游严格拦截失效', en: 'Stopped Upstream' },
                sub: { zh: '单靶点隔离 · 0 例 GNINA 报错', en: 'Isolated · 0 engine failures' },
              },
            ].map((step, i) => (
              <div
                key={i}
                className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                  {step.num}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {step.title[lang]}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {step.sub[lang]}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Left: Table 1 & Fig. 4 Regime Breakdown */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
              <div>
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {lang === 'zh'
                    ? 'Table 1 · 对称性感知重原子 RMSD 验证结果 (阈值 2.0 Å)'
                    : 'Table 1 · Symmetry-Aware Heavy-Atom RMSD (2.0 Å Threshold)'}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 font-mono-tech text-xs">
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">SR0 (Top-1 ≤ 2.0 Å)</div>
                    <div className="mt-0.5 text-lg font-semibold text-blue-700 dark:text-blue-400">
                      121 / 186 ({TABLE1_METRICS.sr0Pct}%)
                    </div>
                    <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      Mean {TABLE1_METRICS.meanRmsdTop1.toFixed(2)} Å · Median {TABLE1_METRICS.medianRmsdTop1.toFixed(2)} Å
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">SR5 (Top-5 ≤ 2.0 Å)</div>
                    <div className="mt-0.5 text-lg font-semibold text-teal-700 dark:text-teal-400">
                      144 / 186 ({TABLE1_METRICS.sr5Pct}%)
                    </div>
                    <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      Mean {TABLE1_METRICS.meanRmsdTop5.toFixed(2)} Å · Median {TABLE1_METRICS.medianRmsdTop5.toFixed(2)} Å
                    </div>
                  </div>
                </div>
              </div>

              {/* Fig. 4 Quadrant Distribution Bar */}
              <div className="space-y-2 border-t border-black/8 pt-4 dark:border-white/10">
                <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>{lang === 'zh' ? 'Fig. 4 · 186 完成结构分布扇区' : 'Fig. 4 · 186 Completed Cohort Regimes'}</span>
                  <span className="font-mono-tech text-[11px]">SR5 − SR0 = +12.4%</span>
                </div>
                <div className="flex h-6 w-full overflow-hidden rounded-full border border-black/10 dark:border-white/10">
                  <div
                    className="flex items-center justify-center bg-blue-700 font-mono-tech text-[10px] font-semibold text-white"
                    style={{ width: '65.1%' }}
                  >
                    65.1% (121)
                  </div>
                  <div
                    className="flex items-center justify-center bg-teal-600 font-mono-tech text-[10px] font-semibold text-white"
                    style={{ width: '12.4%' }}
                  >
                    23
                  </div>
                  <div
                    className="flex items-center justify-center bg-slate-500/75 font-mono-tech text-[10px] font-semibold text-white"
                    style={{ width: '22.5%' }}
                  >
                    22.6% (42)
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                  <span className="text-blue-700 dark:text-blue-400">■ Both SR0 & SR5 ≤ 2.0 Å (121)</span>
                  <span className="text-teal-700 dark:text-teal-400">■ Rescued in Top 2–5 (23)</span>
                  <span>■ Both &gt; 2.0 Å (42)</span>
                </div>
              </div>
            </div>

            {/* Right: Table 2 Upstream Failure Modes & Fisher's Exact Test */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {lang === 'zh'
                    ? 'Table 2 · 45 例未完成结构的上游失败归因 (0 例来自对接引擎)'
                    : 'Table 2 · Causes of 45 Upstream Exclusions (0 Engine Failures)'}
                </h3>

                <div className="space-y-2">
                  {TABLE2_EXCLUSIONS.map((row) => {
                    const pct = (row.count / 45) * 100
                    return (
                      <div key={row.id} className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-700 dark:text-slate-300">{row.cause[lang]}</span>
                          <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                            {row.count} ({pct.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                          <div className="h-full rounded-full bg-slate-800 dark:bg-blue-500" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Fisher's Exact Test DUD-E vs LIT-PCBA */}
              <div className="rounded-xl border border-black/10 bg-black/[0.03] p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'zh'
                      ? 'DUD-E vs LIT-PCBA 预处理剔除不对称性 (Sec. 4)'
                      : 'DUD-E vs LIT-PCBA Exclusion Asymmetry (Sec. 4)'}
                  </span>
                  <span className="rounded-full bg-blue-700/12 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-blue-800 dark:bg-blue-400/15 dark:text-blue-300">
                    Fisher p = {fisherP.toFixed(4)} (&lt; 0.05)
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                  <div>DUD-E: 12 / 100 failed ({COLLECTION_EXCLUSION_SPLIT.dude.failPct.toFixed(1)}%)</div>
                  <div>LIT-PCBA: 33 / 131 failed ({COLLECTION_EXCLUSION_SPLIT.litPcba.failPct.toFixed(1)}%)</div>
                </div>
                <MathFormula
                  display
                  tex={String.raw`p_{\text{Fisher}} = \sum_{x \le 12 \text{ or } \dots} \frac{\binom{45}{x}\binom{186}{100-x}}{\binom{231}{100}} = 0.0124 < 0.05`}
                />
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '两集合的中位重原子数与可旋转键数接近，但 LIT-PCBA 剔除率翻倍；论文指出这反映了预处理层对异构公开数据更严格的化学审查，避免歧义结构静默流入打分阶段。'
                    : 'Despite matched median heavy-atom and rotatable-bond counts, LIT-PCBA shows twice the rejection rate, reflecting strict preprocessing against heterogeneous public structure representations.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
