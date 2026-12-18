import { FlaskConical } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  CASE_STUDIES,
  KAILKHURA_FIG5_DATA,
  type KailkhuraPropertyData,
} from '../data/giftersData'
import { analyzeKailkhuraProperty } from '../engine/giftersEngine'

type MetricKey = 'mae' | 'mse' | 'r2'

export function CaseStudiesSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [propKey, setPropKey] = useState<KailkhuraPropertyData['key']>('stability')
  const [metric, setMetric] = useState<MetricKey>('mae')

  const summary = useMemo(() => analyzeKailkhuraProperty(propKey), [propKey])
  const prop = summary.property
  const gbrVals = prop.gbr[metric]
  const propVals = prop.proposed[metric]

  // Compute safe SVG scaling for both non-negative metrics (MAE/MSE) and signed R²
  const maxAbs = Math.max(
    0.2,
    ...gbrVals.map((v) => Math.abs(v)),
    ...propVals.map((v) => Math.abs(v)),
  )
  const hasNeg = metric === 'r2' && (gbrVals.some((v) => v < 0) || propVals.some((v) => v < 0))
  const svgW = 420
  const svgH = 210
  const padL = 44
  const padR = 20
  const padT = 22
  const padB = 34
  const chartW = svgW - padL - padR
  const chartH = svgH - padT - padB
  const minVal = hasNeg ? -1 : 0
  const maxVal = metric === 'r2' ? 1.05 : maxAbs * 1.15
  const yOf = (v: number) => padT + ((maxVal - v) / (maxVal - minVal)) * chartH
  const yZero = yOf(0)

  const distColors = ['#e11d48', '#0284c7', '#f59e0b']

  return (
    <section id="gf-cases" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-400">
          <FlaskConical className="size-3.5" />
          <span>{lang === 'zh' ? '§3 · 材料发现典型案例与 Kailkhura Fig. 5 数据台' : '§3 · Case Studies & Kailkhura Fig. 5 Lab'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '总体均值为什么会掩盖少数类材料性质的崩溃'
            : 'How Aggregate Metrics Mask Minority-Class Failure'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '下表与交互柱状图逐字复现原文 Fig. 5c/d（Kailkhura 等，ref. 93）：在类别高度偏斜（如带隙 94%/5%/1%、稳定性 8%/89%/3%）的材料数据集中，传统 GBR 回归在稀有类上严重失准，而分簇独立建模+迁移学习重点挽救了少数类表现。'
            : 'Reproduces Fig. 5c/d verbatim (Kailkhura et al., ref. 93). Under severe property skew (e.g., Bandgap 94%/5%/1%, Stability 8%/89%/3%), baseline GBR degrades sharply on minority classes, while per-class modeling with transfer learning yields the largest minority gains.'}
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-5 rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {KAILKHURA_FIG5_DATA.map((p) => (
              <GlassButton
                key={p.key}
                size="sm"
                className={
                  propKey === p.key
                    ? 'bg-slate-900 text-white dark:bg-indigo-500 dark:text-white'
                    : ''
                }
                onClick={() => setPropKey(p.key)}
              >
                {lang === 'zh' ? p.label.zh.split(' (')[0] : p.label.en}
              </GlassButton>
            ))}
          </div>
          <div className="flex gap-1.5">
            {(['mae', 'mse', 'r2'] as const).map((m) => (
              <GlassButton
                key={m}
                size="sm"
                className={
                  metric === m ? 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950' : ''
                }
                onClick={() => setMetric(m)}
              >
                {m === 'r2' ? 'R²' : m.toUpperCase()}
              </GlassButton>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-950 dark:text-white">
                {prop.label[lang]} — {metric === 'r2' ? 'R²' : metric.toUpperCase()}
              </span>
              <span className="font-mono-tech text-[10px] text-slate-500">
                {lang === 'zh' ? '灰=基线 GBR · 青=迁移学习' : 'Slate=GBR · Teal=Proposed+TL'}
              </span>
            </div>

            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full" role="img" aria-label="Fig. 5c vs 5d grouped bar chart">
              <line
                x1={padL}
                y1={yZero}
                x2={svgW - padR}
                y2={yZero}
                stroke={isDark ? 'rgba(255,255,255,0.28)' : 'rgba(15,23,42,0.28)'}
                strokeWidth="1.2"
              />
              {[0, 1, 2].map((clsIdx) => {
                const groupW = chartW / 3
                const centerX = padL + groupW * clsIdx + groupW / 2
                const barW = 28
                const vGbr = gbrVals[clsIdx]
                const vProp = propVals[clsIdx]

                const rectFor = (val: number, x: number, fill: string) => {
                  const yTop = val >= 0 ? yOf(val) : yZero
                  const h = Math.max(2, Math.abs(yOf(val) - yZero))
                  const labelY = val >= 0 ? yTop - 5 : yTop + h + 11
                  return (
                    <g>
                      <rect x={x} y={yTop} width={barW} height={h} rx="4" fill={fill} />
                      <text
                        x={x + barW / 2}
                        y={labelY}
                        textAnchor="middle"
                        className="font-mono-tech text-[9.5px] font-semibold"
                        fill={isDark ? '#e2e8f0' : '#0f172a'}
                      >
                        {val}
                      </text>
                    </g>
                  )
                }

                const isMinority = clsIdx === summary.minorityIndex
                return (
                  <g key={clsIdx}>
                    {isMinority && (
                      <rect
                        x={centerX - barW - 10}
                        y={padT - 8}
                        width={barW * 2 + 20}
                        height={chartH + 14}
                        rx="8"
                        fill={isDark ? 'rgba(244,63,94,0.08)' : 'rgba(225,29,72,0.06)'}
                        stroke={isDark ? 'rgba(244,63,94,0.25)' : 'rgba(225,29,72,0.2)'}
                        strokeDasharray="3 3"
                      />
                    )}
                    {rectFor(vGbr, centerX - barW - 3, isDark ? '#64748b' : '#94a3b8')}
                    {rectFor(vProp, centerX + 3, isDark ? '#2dd4bf' : '#0f766e')}
                    <text
                      x={centerX}
                      y={svgH - 12}
                      textAnchor="middle"
                      className="text-[10.5px] font-semibold"
                      fill={isMinority ? (isDark ? '#fda4af' : '#be123c') : isDark ? '#cbd5e1' : '#334155'}
                    >
                      {lang === 'zh' ? `类别 ${clsIdx + 1}` : `Class ${clsIdx + 1}`} ({prop.distPrinted[clsIdx]}%)
                      {isMinority ? ' ★' : ''}
                    </text>
                  </g>
                )
              })}
              <text
                x={padL - 8}
                y={yZero + 3}
                textAnchor="end"
                className="font-mono-tech text-[9px]"
                fill={isDark ? '#94a3b8' : '#64748b'}
              >
                0
              </text>
            </svg>
          </div>

          <div className="flex flex-col justify-between gap-3 lg:col-span-5">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-2 text-xs font-semibold text-slate-950 dark:text-white">
                {lang === 'zh' ? '样本类别分布失衡（★ = 最小少数类）' : 'Class Distribution (★ = smallest class)'}
              </div>
              <div className="flex h-5 w-full overflow-hidden rounded-full">
                {prop.distPrinted.map((pct, i) => (
                  <div
                    key={i}
                    style={{
                      width: `${(pct / summary.distSum) * 100}%`,
                      backgroundColor: distColors[i],
                    }}
                    title={`Class ${i + 1}: ${pct}%`}
                  />
                ))}
              </div>
              <div className="mt-2 flex justify-between font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                <span>C1: {prop.distPrinted[0]}%</span>
                <span>C2: {prop.distPrinted[1]}%</span>
                <span>C3: {prop.distPrinted[2]}%</span>
                <span>Σ = {summary.distSum}%</span>
              </div>
              {prop.distNote && (
                <div className="mt-2 rounded-lg bg-amber-500/12 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200">
                  ⚠ {prop.distNote[lang]}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 font-mono-tech text-xs">
              <div className="rounded-xl bg-rose-500/10 p-3">
                <div className="text-[10px] text-rose-700 dark:text-rose-300">
                  {lang === 'zh' ? '少数类 MAE 改善' : 'Minority MAE Δ'}
                </div>
                <div className="mt-0.5 text-lg font-bold text-rose-900 dark:text-rose-100">
                  {summary.minorityMaeImprovementPct >= 0 ? '−' : '+'}
                  {Math.abs(summary.minorityMaeImprovementPct).toFixed(1)}%
                </div>
                <div className="text-[10px] text-rose-800/80 dark:text-rose-200/80">
                  {summary.minorityMaeGbr} → {summary.minorityMaeProposed} ({summary.minoritySharePct}%)
                </div>
              </div>
              <div className="rounded-xl bg-teal-500/10 p-3">
                <div className="text-[10px] text-teal-700 dark:text-teal-300">
                  {lang === 'zh' ? '加权平均 MAE 改善' : 'Weighted MAE Δ'}
                </div>
                <div className="mt-0.5 text-lg font-bold text-teal-900 dark:text-teal-100">
                  {summary.weightedMaeImprovementPct >= 0 ? '−' : '+'}
                  {Math.abs(summary.weightedMaeImprovementPct).toFixed(1)}%
                </div>
                <div className="text-[10px] text-teal-800/80 dark:text-teal-200/80">
                  {summary.weightedMaeGbr.toFixed(3)} → {summary.weightedMaeProposed.toFixed(3)}
                </div>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '注意生成能（Formation energy）第 3 类 (7%) MAE 反而从 0.14 升至 0.20，提醒研究者迁移学习并非对所有子群都单调变好——必须逐类审计。'
                : 'Notice Formation energy Class 3 (7%) MAE worsens from 0.14 to 0.20 under transfer learning — proving why per-subgroup auditing is mandatory.'}
            </p>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CASE_STUDIES.map((cs) => (
          <GlassCard
            key={cs.id}
            blur={5}
            tint={isDark ? 0.64 : 0.78}
            className="flex flex-col justify-between gap-3 rounded-[22px] p-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px]">
                <span className="text-slate-500 dark:text-slate-400">{cs.ref}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-semibold ${
                    cs.paradigm === 'Bayesian'
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      : 'bg-purple-500/15 text-purple-700 dark:text-purple-300'
                  }`}
                >
                  {cs.paradigm}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{cs.title[lang]}</h3>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{cs.domain[lang]}</div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{cs.summary[lang]}</p>
            </div>
            <div className="space-y-2 border-t border-black/8 pt-2.5 dark:border-white/10">
              <div className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">{cs.evidence[lang]}</div>
              <div className="flex flex-wrap gap-1">
                {cs.giftersHighlight.map((k) => (
                  <span
                    key={k}
                    className="rounded bg-teal-500/15 px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-teal-800 dark:text-teal-200"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
