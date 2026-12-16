import { Gauge, ShieldCheck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { BENCHMARK, PRIOR_STATS, TABLE2_DIVERSITY } from '../data/ligninData'

type PriorView = 'diversity' | 'speed'

export function LigninPriorDiversitySection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [view, setView] = useState<PriorView>('diversity')
  const [nIndex, setNIndex] = useState(1)

  const row = TABLE2_DIVERSITY[nIndex]
  const maxVal = useMemo(() => Math.max(row.validity, row.uniqueness, row.novelty), [row])

  return (
    <section id="lignin-prior" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 05 · 自回归先验质量与采样多样性 (Table 2 & Fig. 5)' : 'Module 05 · Prior Quality & Sampling Diversity (Table 2 & Fig. 5)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '先验在 10 万条样本上 88.9 % 合法、99.93 % 唯一；条件化后越采越重复，但统计量稳定'
                  : 'Prior: 88.9 % valid and 99.93 % unique over 100k samples; conditioned sampling repeats more as N grows, but statistics stay stable'}
              </h2>
            </div>
            <GlassTabs<PriorView>
              aria-label="Prior and benchmark view"
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'diversity', label: lang === 'zh' ? '多样性与 Table 2' : 'Diversity & Table 2' },
                { value: 'speed', label: lang === 'zh' ? '采样速度' : 'Sampling speed' },
              ]}
            />
          </div>

          {view === 'diversity' ? (
            <>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { v: `${PRIOR_STATS.validityPct}%`, sd: `± ${PRIOR_STATS.validitySd}`, l: { zh: '合法 SMILES', en: 'Valid SMILES' }, n: { zh: '3 次 × 100,000 条', en: '3 runs × 100,000' } },
                  { v: `${PRIOR_STATS.uniquenessOfValidPct}%`, sd: `± ${PRIOR_STATS.uniquenessSd}`, l: { zh: '合法者中唯一', en: 'Unique among valid' }, n: { zh: '几乎不重复', en: 'Almost no repeats' } },
                  { v: `${PRIOR_STATS.noveltyOfUniquePct}%`, sd: `± ${PRIOR_STATS.noveltySd}`, l: { zh: '唯一者中新结构', en: 'Novel among unique' }, n: { zh: '不在 116 万训练集中', en: 'Not in 1.17M training set' } },
                  { v: `${PRIOR_STATS.dpAbove100Pct}%`, sd: `± ${PRIOR_STATS.dpAbove100Sd}`, l: { zh: 'DP > 100', en: 'DP > 100' }, n: { zh: `最大 DP ${PRIOR_STATS.maxDp}（训练上限 100）`, en: `max DP ${PRIOR_STATS.maxDp} (training cap 100)` } },
                ].map((m, i) => (
                  <div key={i} className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">
                      {m.v}
                      <span className="ml-1 text-[11px] font-normal text-slate-500 dark:text-slate-400">{m.sd}</span>
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">{m.l[lang]}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{m.n[lang]}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                {/* Table 2 selector */}
                <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-blue-700 dark:text-blue-400" />
                    <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                      {lang === 'zh' ? 'Table 2 · 条件化生成器的采样多样性' : 'Table 2 · Sampling diversity of the conditioned generator'}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TABLE2_DIVERSITY.map((r, i) => (
                      <button
                        key={r.n}
                        type="button"
                        onClick={() => setNIndex(i)}
                        className={`rounded-lg border px-2.5 py-1 font-mono-tech text-[11px] font-semibold transition-colors ${
                          i === nIndex
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                            : 'border-black/10 bg-white/60 text-slate-700 hover:bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300'
                        }`}
                      >
                        N = {r.n.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <div className="space-y-3">
                    {[
                      { l: { zh: '合法率 Validity', en: 'Validity' }, v: row.validity, sd: row.validitySd, c: 'bg-blue-700 dark:bg-blue-400' },
                      { l: { zh: '唯一率 Uniqueness（合法者中）', en: 'Uniqueness (of valid)' }, v: row.uniqueness, sd: row.uniquenessSd, c: 'bg-teal-600 dark:bg-teal-400' },
                      { l: { zh: '新颖率 Novelty（唯一者中）', en: 'Novelty (of unique)' }, v: row.novelty, sd: row.noveltySd, c: 'bg-violet-600 dark:bg-violet-400' },
                    ].map((m, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-700 dark:text-slate-300">{m.l[lang]}</span>
                          <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                            {m.v.toFixed(2)} <span className="font-normal text-slate-500 dark:text-slate-400">± {m.sd.toFixed(2)} %</span>
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                          <div className={`h-full rounded-full ${m.c}`} style={{ width: `${(m.v / maxVal) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {lang === 'zh'
                      ? '合法率几乎不随 N 变化（≈ 99.8 %），但唯一率从 80 % 降到 17 %、新颖率从 50 % 升到 96 %：N 越大，抽到的越多是“高概率但少见”的分子，重复也随之增加。'
                      : 'Validity stays flat near 99.8 % as N grows, while uniqueness drops from 80 % to 17 % and novelty rises from 50 % to 96 %: larger N samples more high-probability but rare structures, and repeats accumulate.'}
                  </p>
                </div>

                {/* Diversity trade-off visual */}
                <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {lang === 'zh' ? '种群越大，唯一率越低（Table 2 全部四行）' : 'Larger populations are less unique (all four Table 2 rows)'}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-black/10 font-mono-tech text-[11px] text-slate-600 dark:border-white/10 dark:text-slate-300">
                          <th className="py-2 pr-3">N</th>
                          <th className="py-2 pr-3 text-right">{lang === 'zh' ? '合法 %' : 'Validity %'}</th>
                          <th className="py-2 pr-3 text-right">{lang === 'zh' ? '唯一 %' : 'Uniqueness %'}</th>
                          <th className="py-2 text-right">{lang === 'zh' ? '新颖 %' : 'Novelty %'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/5 dark:divide-white/5">
                        {TABLE2_DIVERSITY.map((r, i) => (
                          <tr
                            key={r.n}
                            onClick={() => setNIndex(i)}
                            className={`cursor-pointer ${i === nIndex ? 'bg-blue-700/[0.07] dark:bg-blue-500/10' : ''}`}
                          >
                            <td className="py-2 pr-3 font-mono-tech font-semibold text-slate-950 dark:text-white">{r.n.toLocaleString()}</td>
                            <td className="py-2 pr-3 text-right font-mono-tech text-slate-700 dark:text-slate-300">{r.validity.toFixed(2)} ± {r.validitySd.toFixed(2)}</td>
                            <td className="py-2 pr-3 text-right font-mono-tech text-slate-700 dark:text-slate-300">{r.uniqueness.toFixed(2)} ± {r.uniquenessSd.toFixed(2)}</td>
                            <td className="py-2 text-right font-mono-tech text-slate-700 dark:text-slate-300">{r.novelty.toFixed(2)} ± {r.noveltySd.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex flex-col gap-2">
                    {[
                      { k: 'uniqueness', label: { zh: '唯一率', en: 'Uniqueness' }, c: 'bg-teal-600 dark:bg-teal-400' },
                      { k: 'novelty', label: { zh: '新颖率', en: 'Novelty' }, c: 'bg-violet-600 dark:bg-violet-400' },
                    ].map((s) => (
                      <div key={s.k} className="flex items-center gap-2">
                        <span className="w-14 shrink-0 text-[11px] text-slate-600 dark:text-slate-400">{s.label[lang]}</span>
                        <div className="flex flex-1 items-end gap-2">
                          {TABLE2_DIVERSITY.map((r) => {
                            const v = r[s.k as 'uniqueness' | 'novelty']
                            return (
                              <div key={r.n} className="flex flex-1 flex-col items-center gap-1">
                                <span className="font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">{v.toFixed(0)}</span>
                                <div className={`w-full rounded-t ${s.c}`} style={{ height: `${(v / 100) * 56}px` }} />
                                <span className="font-mono-tech text-[9px] text-slate-500 dark:text-slate-400">
                                  {r.n >= 1000 ? `${r.n / 1000}k` : r.n}
                                </span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2">
                  <Gauge className="size-4 text-blue-700 dark:text-blue-400" />
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {lang === 'zh' ? '每 1,000 个结构的采样时间（单 CPU 核）' : 'Time to sample 1,000 structures (single CPU core)'}
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'LigninGraphs', sec: BENCHMARK.ligninGraphsCpuSeconds, color: 'bg-slate-500 dark:bg-slate-400' },
                    { name: 'LigninPAGE (CPU)', sec: BENCHMARK.ligninPageCpuSeconds, color: 'bg-blue-700 dark:bg-blue-500' },
                    { name: 'LigninPAGE (GH200 GPU)', sec: BENCHMARK.gpuSeconds, color: 'bg-teal-600 dark:bg-teal-400' },
                  ].map((b) => (
                    <div key={b.name} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">{b.name}</span>
                        <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                          {b.sec >= 100 ? `${b.sec.toLocaleString()} s` : `${b.sec} s`}
                        </span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                        <div
                          className={`h-full rounded-full ${b.color}`}
                          style={{ width: `${Math.max(0.6, (b.sec / BENCHMARK.ligninGraphsCpuSeconds) * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-black/8 pt-4 dark:border-white/10">
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="font-mono-tech text-lg font-semibold text-blue-800 dark:text-blue-300">
                      {BENCHMARK.reportedSpeedup}×
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {lang === 'zh' ? '论文报告加速（范围 8–34×）' : 'Reported speedup (range 8–34×)'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="font-mono-tech text-lg font-semibold text-teal-700 dark:text-teal-300">
                      {BENCHMARK.gpuSpeedup.toFixed(0)}×
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {lang === 'zh' ? 'GPU 相对 CPU 再加速' : 'GPU vs CPU (further)'}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                      {BENCHMARK.conditioningHoursMin}–{BENCHMARK.conditioningHoursMax} h
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {lang === 'zh' ? '每种原料一次性条件化（CPU）' : 'One-time conditioning per feedstock (CPU)'}
                    </div>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? 'LigninPAGE 的成本集中在一次性强化学习条件化（2–7 小时 CPU）；之后采样极快。LigninGraphs 则是每个结构都要重新运行生成–优化循环，结构越大越慢。'
                    : 'LigninPAGE pays its cost once in RL conditioning (2–7 h CPU) and then samples quickly; LigninGraphs re-runs its generation–optimisation loop for every structure, slowing down as structures grow.'}
                </p>
              </div>

              <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {lang === 'zh' ? '长链瓶颈：LigninGraphs 达不到的大分子量目标' : 'Long-chain bottleneck: the large-Mw target LigninGraphs cannot reach'}
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? '目标 Mn' : 'Target Mn'}</span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">
                        {BENCHMARK.targetMnForLargest.toLocaleString()} Da
                      </span>
                    </div>
                    <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                      <div className="h-full w-full rounded-full bg-slate-300 dark:bg-slate-600" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? 'LigninGraphs 实际达到' : 'LigninGraphs reached'}</span>
                      <span className="font-mono-tech font-semibold text-rose-700 dark:text-rose-400">
                        {BENCHMARK.ligninGraphsLargestMn.toLocaleString()} Da ({((BENCHMARK.ligninGraphsLargestMn / BENCHMARK.targetMnForLargest) * 100).toFixed(0)} %)
                      </span>
                    </div>
                    <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-rose-600/80"
                        style={{ width: `${(BENCHMARK.ligninGraphsLargestMn / BENCHMARK.targetMnForLargest) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '论文报告：在最重的高分子量测试中，LigninGraphs 在 19,840 Da 的目标下只达到 Mn 7,782 Da（约 39 %），并且山毛榉 / 桦木链长停在约 5 个单体；LigninPAGE 的生成过程与链长无关，因此能覆盖更大的结构。'
                    : 'Reported: in the heaviest Mw test LigninGraphs reaches only Mn 7,782 Da for a 19,840 Da target (~39 %), and beech/birch chains stall at a median of 5 monomers; LigninPAGE generation is length-agnostic and covers larger structures.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  )
}
