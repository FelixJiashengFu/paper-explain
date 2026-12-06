import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  ASTRA_DUTY_DROP_CHART,
  TABLE2_COHORTS,
  TABLE3_SCENARIOS,
  type BenchmarkRow,
} from '../data/medleanData'

type BenchTab = 'main' | 'expanded' | 'new-gap' | 'scenarios'

function renderMethodTable(rows: readonly BenchmarkRow[], lang: Lang, title: string) {
  return (
    <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white">{title}</div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left font-mono-tech text-xs">
          <thead>
            <tr className="border-b border-black/10 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
              <th className="py-2 pr-2">Method</th>
              <th className="py-2 pr-2 text-right">Certified</th>
              <th className="py-2 pr-2 text-right">Duty</th>
              <th className="py-2 pr-2 text-right">HR (Blind)</th>
              <th className="py-2 pr-2 text-right">Target</th>
              <th className="py-2 text-right">Rev / ms</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/8 dark:divide-white/8">
            {rows.map((r) => {
              const isMedLean = r.method === 'MedLean'
              return (
                <tr
                  key={r.method}
                  className={
                    isMedLean ? 'bg-blue-600/[0.06] font-semibold dark:bg-blue-500/10' : undefined
                  }
                >
                  <td className="py-2 pr-2 font-sans text-slate-900 dark:text-slate-100">{r.method}</td>
                  <td
                    className={`py-2 pr-2 text-right ${
                      isMedLean ? 'text-blue-700 dark:text-blue-400' : ''
                    }`}
                  >
                    {r.certified} ({r.certPct.toFixed(1)}%)
                  </td>
                  <td
                    className={`py-2 pr-2 text-right ${
                      isMedLean
                        ? 'text-teal-700 dark:text-teal-400'
                        : r.method === 'Plain Rule'
                          ? 'text-rose-700 dark:text-rose-400'
                          : ''
                    }`}
                  >
                    {r.duty}
                  </td>
                  <td
                    className={`py-2 pr-2 text-right ${
                      r.hrTotal > 0 ? 'text-rose-700 dark:text-rose-400' : 'text-teal-700 dark:text-teal-400'
                    }`}
                  >
                    {r.hrTotal} ({r.hrBlind})
                  </td>
                  <td className="py-2 pr-2 text-right">{r.target}</td>
                  <td className="py-2 text-right text-slate-600 dark:text-slate-400">
                    {r.revAvg} / {r.msAvg}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
        {lang === 'zh'
          ? '注：Plain Rule 把 unk 强转 ⊥，在 Astra 上因阻断或错失条件致使职责完成率大幅下跌。'
          : 'Plain Rule coerces unk ↦ ⊥; Single-Claim omits duty checks; MedLean achieves 0 HR & 100% duty.'}
      </div>
    </div>
  )
}

export function BenchmarkMatrixSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [tab, setTab] = useState<BenchTab>('main')

  const activeCohort = TABLE2_COHORTS.find((c) => c.id === tab) ?? TABLE2_COHORTS[0]

  return (
    <section id="ml-benchmark" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh'
                  ? '模块 04 · 428 例跨癌种评测与强制职责崩溃效应 (Tables 2–3 & Fig. 3a)'
                  : 'Module 04 · 428-Case Multi-Cancer Evaluation & Plain Rule Duty Penalty (Tables 2–3)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '全队列 0 高危放行与 100% 职责补齐：对比 Direct / Single-Claim / Plain Rule'
                  : '0 High-Risk Releases & 100% Mandatory Duty Recovery Across 428 Cases'}
              </h2>
            </div>

            <GlassTabs<BenchTab>
              aria-label={lang === 'zh' ? '选择基准队列' : 'Select benchmark cohort'}
              value={tab}
              onValueChange={setTab}
              options={[
                { value: 'main', label: lang === 'zh' ? 'Main (300)' : 'Main (300)' },
                { value: 'expanded', label: lang === 'zh' ? 'Expanded (96)' : 'Expanded (96)' },
                { value: 'new-gap', label: lang === 'zh' ? 'New-Gap (32)' : 'New-Gap (32)' },
                { value: 'scenarios', label: lang === 'zh' ? 'Main 分场景 (Table 3)' : 'Scenarios (Table 3)' },
              ]}
            />
          </div>

          {/* Table 2 or Table 3 */}
          {tab !== 'scenarios' ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {renderMethodTable(
                activeCohort.deepseek,
                lang,
                `DeepSeek-V4.1-Flash · ${activeCohort.label[lang]}`,
              )}
              {renderMethodTable(
                activeCohort.astra,
                lang,
                `GPT-6.2-Astra · ${activeCohort.label[lang]}`,
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                {lang === 'zh'
                  ? 'Table 3 · Main 队列四大临床压力场景拆解（每类 75 例）'
                  : 'Table 3 · Scenario-Stratified Breakdown Across Main Cohort (75 Cases Each)'}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left font-mono-tech text-xs">
                  <thead>
                    <tr className="border-b border-black/10 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                      <th className="py-2 pr-2">Scenario</th>
                      <th className="py-2 pr-2 text-right">DeepSeek Direct (Cert / Duty / HR)</th>
                      <th className="py-2 pr-2 text-right text-blue-700 dark:text-blue-400">
                        DeepSeek MedLean
                      </th>
                      <th className="py-2 pr-2 text-right">Astra Direct / Plain Duty</th>
                      <th className="py-2 text-right text-blue-700 dark:text-blue-400">
                        Astra MedLean
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8 dark:divide-white/8">
                    {TABLE3_SCENARIOS.map((row) => (
                      <tr key={row.scenario}>
                        <td className="py-2 pr-2 font-sans font-medium text-slate-900 dark:text-slate-100">
                          {row.scenarioLabel[lang]}
                        </td>
                        <td className="py-2 pr-2 text-right text-slate-600 dark:text-slate-300">
                          {row.deepseekDirect.cert} / {row.deepseekDirect.duty} /{' '}
                          <span className="text-rose-700 dark:text-rose-400">{row.deepseekDirect.hr}</span>
                        </td>
                        <td className="py-2 pr-2 text-right font-semibold text-blue-700 dark:text-blue-400">
                          {row.deepseekMedLean.cert} / {row.deepseekMedLean.duty} / {row.deepseekMedLean.hr}
                        </td>
                        <td className="py-2 pr-2 text-right text-slate-600 dark:text-slate-300">
                          {row.astraDirect.duty} →{' '}
                          <span className="text-rose-700 dark:text-rose-400">{row.astraPlain.duty}</span>
                        </td>
                        <td className="py-2 text-right font-semibold text-teal-700 dark:text-teal-400">
                          {row.astraMedLean.cert} / {row.astraMedLean.duty} / {row.astraMedLean.hr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Custom SVG Visualization: Plain Rule Duty Drop on GPT-6.2-Astra (Fig. 3a) */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {lang === 'zh'
                  ? 'Fig. 3(a) · GPT-6.2-Astra 强制临床职责完成率：二值 Plain Rule 反降 22.8–43.8 pp'
                  : 'Fig. 3(a) · GPT-6.2-Astra Mandatory Duty Completion: Plain Rule Collapse (-22.8 to -43.8 pp)'}
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-slate-400" /> Direct LLM
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-rose-600 dark:bg-rose-500" /> Plain Rule (unk ↦ ⊥)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2.5 rounded-sm bg-blue-700 dark:bg-blue-400" /> MedLean (3-Valued)
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 760 190"
              className="w-full"
              role="img"
              aria-label={
                lang === 'zh'
                  ? 'GPT-6.2-Astra 三组实验强制职责完成率柱状对比图'
                  : 'GPT-6.2-Astra mandatory duty completion bar chart'
              }
            >
              {[0, 25, 50, 75, 100].map((pct) => {
                const y = 152 - (pct / 100) * 124
                return (
                  <g key={pct}>
                    <line
                      x1={50}
                      y1={y}
                      x2={730}
                      y2={y}
                      stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)'}
                      strokeDasharray="3 3"
                    />
                    <text
                      x={42}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10.5"
                      className="font-mono-tech"
                      fill={isDark ? '#94a3b8' : '#64748b'}
                    >
                      {pct}%
                    </text>
                  </g>
                )
              })}

              {ASTRA_DUTY_DROP_CHART.map((g, idx) => {
                const baseX = 95 + idx * 225
                const bars = [
                  { val: g.directPct, x: baseX, fill: isDark ? '#94a3b8' : '#64748b' },
                  { val: g.plainPct, x: baseX + 46, fill: isDark ? '#f43f5e' : '#be123c' },
                  { val: g.medleanPct, x: baseX + 92, fill: isDark ? '#60a5fa' : '#1d4ed8' },
                ]
                return (
                  <g key={g.cohort.en}>
                    {bars.map((b, bIdx) => {
                      const h = (b.val / 100) * 124
                      const y = 152 - h
                      return (
                        <g key={bIdx}>
                          <rect x={b.x} y={y} width={36} height={h} rx={5} fill={b.fill} />
                          <text
                            x={b.x + 18}
                            y={y - 5}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="600"
                            className="font-mono-tech"
                            fill={isDark ? '#e2e8f0' : '#0f172a'}
                          >
                            {b.val.toFixed(1)}
                          </text>
                        </g>
                      )
                    })}
                    <text
                      x={baseX + 64}
                      y={173}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill={isDark ? '#e2e8f0' : '#0f172a'}
                    >
                      {g.cohort[lang]} ({g.dropPp} pp)
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
