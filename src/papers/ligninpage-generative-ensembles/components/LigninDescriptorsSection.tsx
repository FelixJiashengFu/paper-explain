import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { MODEL_SPECS, PIPELINE_STEPS, TABLE1_DESCRIPTORS, type DescriptorRow } from '../data/ligninData'

type TableView = 'table1' | 'pipeline'

function fmt(row: DescriptorRow, v: number, sd: number) {
  if (row.kind === 'mass') return `${Math.round(v).toLocaleString()} ± ${Math.round(sd)}`
  if (row.kind === 'branch') return `${v.toFixed(2)} ± ${sd.toFixed(2)}`
  return `${v.toFixed(1)} ± ${sd.toFixed(1)}`
}

function pctOfTarget(row: DescriptorRow, v: number) {
  // position on a 0–1 scale of "how far from target in tolerance units"
  const dev = (v - row.target) / row.tolerance
  return dev
}

export function LigninDescriptorsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [view, setView] = useState<TableView>('table1')

  return (
    <section id="lignin-descriptors" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 03 · 九个群体描述符与 Table 1 实测对照' : 'Module 03 · Nine Population Descriptors & Table 1'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '芒草条件化：9 项描述符里 8 项落在容差窗口内，β-β 是唯一的例外'
                  : 'Miscanthus Conditioning: 8 of 9 Descriptors Inside Tolerance, β-β the Sole Exception'}
              </h2>
            </div>
            <GlassTabs<TableView>
              aria-label="Descriptor view"
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'table1', label: lang === 'zh' ? 'Table 1 对照' : 'Table 1' },
                { value: 'pipeline', label: lang === 'zh' ? '六步流程' : '6-Step Pipeline' },
              ]}
            />
          </div>

          {view === 'table1' ? (
            <>
              <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 dark:border-white/10 dark:bg-slate-950/35">
                <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-black/10 bg-black/[0.03] font-mono-tech text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                      <th className="px-4 py-3">{lang === 'zh' ? '描述符' : 'Descriptor'}</th>
                      <th className="px-3 py-3 text-right">{lang === 'zh' ? '目标值' : 'Target'}</th>
                      <th className="px-3 py-3 text-right">{lang === 'zh' ? '容差 ±' : 'Tol. ±'}</th>
                      <th className="px-3 py-3 text-right">LigninPAGE</th>
                      <th className="px-3 py-3 text-right">LigninGraphs</th>
                      <th className="px-3 py-3">{lang === 'zh' ? '偏离（容差单位）' : 'Deviation (in tolerances)'}</th>
                      <th className="px-3 py-3 text-center">{lang === 'zh' ? '达标' : 'In tol.'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 dark:divide-white/5">
                    {TABLE1_DESCRIPTORS.map((row) => {
                      const dev = pctOfTarget(row, row.ligninPageMean)
                      const within = Math.abs(dev) <= 1
                      return (
                        <tr key={row.id} className="text-slate-700 dark:text-slate-300">
                          <td className="px-4 py-2.5 font-medium text-slate-950 dark:text-white">{row.label[lang]}</td>
                          <td className="px-3 py-2.5 text-right font-mono-tech">
                            {row.kind === 'mass' ? row.target.toLocaleString() : row.kind === 'branch' ? row.target.toFixed(2) : `${row.target} ${row.unit}`}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono-tech">
                            {row.kind === 'mass' ? `± ${row.tolerance}` : row.kind === 'branch' ? `± ${row.tolerance.toFixed(2)}` : `± ${row.tolerance} ${row.unit}`}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono-tech font-semibold text-blue-800 dark:text-blue-300">
                            {fmt(row, row.ligninPageMean, row.ligninPageSd)}
                            {row.kind === 'fraction' ? ' %' : row.kind === 'mass' ? ' Da' : ''}
                          </td>
                          <td className="px-3 py-2.5 text-right font-mono-tech text-slate-600 dark:text-slate-400">
                            {fmt(row, row.ligninGraphsMean, row.ligninGraphsSd)}
                            {row.kind === 'fraction' ? ' %' : row.kind === 'mass' ? ' Da' : ''}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="relative h-2 w-full min-w-[110px] rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                              <div className="absolute top-0 bottom-0 left-1/2 w-1/2 -translate-x-1/2 rounded-full bg-emerald-500/15" />
                              <div
                                className={`absolute top-1/2 h-3 w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full ${
                                  within ? 'bg-blue-700 dark:bg-blue-400' : 'bg-rose-600 dark:bg-rose-400'
                                }`}
                                style={{ left: `${50 + Math.max(-50, Math.min(50, dev * 50))}%` }}
                              />
                            </div>
                            <div className="mt-1 font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                              {dev >= 0 ? '+' : ''}
                              {dev.toFixed(2)} τ
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            {within ? (
                              <Check className="mx-auto size-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <X className="mx-auto size-4 text-rose-600 dark:text-rose-400" />
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {lang === 'zh' ? '容差窗口的含义' : 'What the tolerance window means'}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {lang === 'zh'
                      ? '论文把每项描述符的实验值 ± 容差当作停止条件：只有所有启用的描述符都进入窗口，强化学习才算收敛。组成容差为 ±5 个百分点，键型 ±3，分子量 ±200 Da，支化 ±0.05。'
                      : 'Each experimental value ± tolerance is the stopping criterion: RL is converged only once every enabled descriptor sits inside its window. Composition ±5 pp, linkages ±3, molar mass ±200 Da, branching ±0.05.'}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {lang === 'zh' ? '唯一未达标：β-β 12.7 ± 0.3 %' : 'Sole miss: β-β 12.7 ± 0.3 %'}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {lang === 'zh'
                      ? 'β-β 目标 17 %，容差 ±3，均值 12.7 % 偏低约 1.4 个容差。论文将其归因于训练集中键型的先验分布与强化学习对多描述符的折中。'
                      : 'β-β targets 17 % with ±3 tolerance; the 12.7 % mean sits about 1.4 tolerances low. The authors attribute it to the prior linkage distribution and the multi-descriptor trade-off.'}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {lang === 'zh' ? '对比 LigninGraphs' : 'Versus LigninGraphs'}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {lang === 'zh'
                      ? 'LigninGraphs 命中 Mn 却大幅偏离 Mw（1,339 ± 3 vs 目标 2,310），PDI 只有约 1.07；LigninPAGE 同时贴近 Mn 与 Mw，因此分布宽度才对。'
                      : 'LigninGraphs hits Mn but misses Mw badly (1,339 ± 3 vs 2,310), giving PDI ≈ 1.07; LigninPAGE matches Mn and Mw together, so the distribution width is right.'}
                  </p>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {lang === 'zh'
                  ? '数值逐条取自论文 Table 1（芒草，20 次采样 × 每次 1,000 分子，均值 ± 标准差）。偏离条中绿色区为 ±1 容差窗口。'
                  : 'Values verbatim from Table 1 (Miscanthus, 20 sampling runs × 1,000 molecules, mean ± sd). The green band marks the ±1 tolerance window.'}
              </p>
            </>
          ) : (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {PIPELINE_STEPS.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-2">
                      <span className="flex size-6 items-center justify-center rounded-full bg-slate-900 font-mono-tech text-[11px] font-semibold text-white dark:bg-blue-600">
                        {step.step}
                      </span>
                      <h4 className="text-sm font-semibold text-slate-950 dark:text-white">{step.title[lang]}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{step.body[lang]}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-3 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {lang === 'zh' ? '方法与实现规格（论文 Methods）' : 'Method & implementation specifications (Methods)'}
                </div>
                <dl className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
                  {MODEL_SPECS.map((s, i) => (
                    <div key={i} className="flex flex-col border-b border-black/5 pb-2 dark:border-white/5">
                      <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{s.label[lang]}</dt>
                      <dd className="font-mono-tech text-xs text-slate-900 dark:text-slate-100">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  )
}
