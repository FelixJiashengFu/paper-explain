import { AlertTriangle, BarChart3 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  FIG3_BENCHMARKS,
  FIG3_COMPUTE,
  REPRESENTATIVE_MOFS,
} from '../data/egmofData'
import { getBenchmarkDeltas } from '../engine/egmofEngine'

const MODEL_META = [
  { key: 'EGMOF' as const, color: '#2563eb' },
  { key: 'GA' as const, color: '#0f172a' },
  { key: 'MOFFUSION' as const, color: '#ef4444' },
  { key: 'MOFDiff' as const, color: '#f59e0b' },
]

export function BenchmarkSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [metric, setMetric] = useState<'validity' | 'hitRate'>('validity')
  const [sizeIdx, setSizeIdx] = useState(0) // 1k

  const deltas = useMemo(() => getBenchmarkDeltas(sizeIdx), [sizeIdx])

  const W = 560
  const H = 230
  const padL = 44
  const padR = 24
  const padT = 18
  const padB = 34
  const yMin = metric === 'validity' ? 0 : 40
  const yMax = 100
  const xPos = (idx: number) => padL + (idx / 4) * (W - padL - padR)
  const yPos = (val: number) => padT + (1 - (val - yMin) / (yMax - yMin)) * (H - padT - padB)

  const strokeGrid = isDark ? '#334155' : '#e2e8f0'
  const textMuted = isDark ? '#94a3b8' : '#64748b'

  return (
    <section id="egmof-benchmarks" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <BarChart3 className="size-3.5" />
          <span>{lang === 'zh' ? '§4 · 数据效率、计算成本与原文核查' : '§4 · Data Efficiency, Compute & Verification'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '仅 1,000 条样本依然稳居 90% 梯队（Fig. 2–3）'
            : 'Holding ~90% Validity & Hit Rate at Just 1,000 Samples (Fig. 2–3)'}
        </h2>
      </div>

      {/* Discrepancy Callout */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[22px] border border-amber-500/35 bg-amber-500/8 p-4">
        <div className="flex items-start gap-3 text-xs leading-relaxed text-amber-950 dark:text-amber-100">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="space-y-1">
            <div className="font-semibold">
              {lang === 'zh'
                ? '审读核查 · 正文 p.10 与摘要 / Fig. 3 的“39% / 29%”表述差异'
                : 'Audit Catch · “39% / 29%” Text vs Abstract & Fig. 3 Discrepancy'}
            </div>
            <p>
              {lang === 'zh'
                ? '摘要写明 “improvements of up to 39% in validity and 29% in hit rate”；但正文 p.10 却写为 “compared with the best previous models, 39% validity and 29% hit rate for the genetic algorithm”。对照 Fig. 3a–b，GA 的图读曲线实为有效率 ~64–71%、命中率 ~51–84.5%。显然正文漏写或混淆了“提升幅度 (delta)”与“GA 绝对分数”。'
                : 'The abstract claims “improvements of up to 39% in validity and 29% in hit rate”, yet p.10 writes “39% validity and 29% hit rate for the genetic algorithm”. Fig. 3a–b actually plots GA at ~64–71% validity and ~51–84.5% hit rate, indicating a wording slip between delta and absolute score.'}
            </p>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {lang === 'zh' ? 'Fig. 3a–b 数字化对比（1k–18k 样本，图读近似 ~）' : 'Fig. 3a–b Digitized Curves (1k–18k samples, ~)'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <MathFormula tex="\mathrm{Hit\ Rate}(\%) = P(|\hat{y}-y| \le \varepsilon),\;\varepsilon = 1\sigma" />
              </p>
            </div>
            <GlassTabs
              aria-label={lang === 'zh' ? '评估指标切换' : 'Benchmark metric'}
              options={[
                { value: 'validity', label: lang === 'zh' ? '有效率 Validity' : 'Validity [%]' },
                { value: 'hitRate', label: lang === 'zh' ? '命中率 Hit Rate' : 'Hit Rate [%]' },
              ]}
              value={metric}
              onValueChange={(v) => setMetric(v as 'validity' | 'hitRate')}
              size="sm"
            />
          </div>

          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Fig 3 benchmark scaling plot">
            {(metric === 'validity' ? [0, 20, 40, 60, 80, 100] : [40, 50, 60, 70, 80, 90, 100]).map((val) => (
              <g key={val}>
                <line x1={padL} y1={yPos(val)} x2={W - padR} y2={yPos(val)} stroke={strokeGrid} strokeDasharray="3 3" />
                <text x={padL - 8} y={yPos(val) + 3} textAnchor="end" fill={textMuted} fontSize="10">{val}%</text>
              </g>
            ))}
            {FIG3_BENCHMARKS.EGMOF.map((pt, i) => (
              <g key={pt.sizeLabel}>
                <line
                  x1={xPos(i)}
                  y1={padT}
                  x2={xPos(i)}
                  y2={H - padB}
                  stroke={i === sizeIdx ? '#2563eb' : 'transparent'}
                  strokeOpacity="0.25"
                  strokeWidth="12"
                />
                <text x={xPos(i)} y={H - 12} textAnchor="middle" fill={i === sizeIdx ? (isDark ? '#93c5fd' : '#1d4ed8') : textMuted} fontSize="10.5" fontWeight={i === sizeIdx ? '700' : '400'}>
                  {pt.sizeLabel}
                </text>
              </g>
            ))}
            {MODEL_META.map((m) => {
              const series = FIG3_BENCHMARKS[m.key]
              const strokeCol = m.key === 'GA' && isDark ? '#e2e8f0' : m.color
              const d = series.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(pt[metric]).toFixed(1)}`).join(' ')
              return (
                <g key={m.key}>
                  <path d={d} fill="none" stroke={strokeCol} strokeWidth={m.key === 'EGMOF' ? 2.8 : 2} strokeOpacity={m.key === 'EGMOF' ? 1 : 0.85} />
                  {series.map((pt, i) => (
                    <circle
                      key={pt.sizeLabel}
                      cx={xPos(i)}
                      cy={yPos(pt[metric])}
                      r={i === sizeIdx ? 5 : 3.2}
                      fill={strokeCol}
                      stroke="#fff"
                      strokeWidth="1"
                      className="cursor-pointer"
                      onClick={() => setSizeIdx(i)}
                    />
                  ))}
                </g>
              )
            })}
          </svg>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-3 text-[11px] font-medium text-slate-700 dark:text-slate-300">
              {MODEL_META.map((m) => (
                <span key={m.key} className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full" style={{ backgroundColor: m.key === 'GA' && isDark ? '#e2e8f0' : m.color }} />
                  {m.key}
                </span>
              ))}
            </div>
            <div className="flex gap-1">
              {FIG3_BENCHMARKS.EGMOF.map((pt, i) => (
                <button
                  key={pt.sizeLabel}
                  type="button"
                  onClick={() => setSizeIdx(i)}
                  className={`rounded-lg border px-2 py-0.5 font-mono-tech text-[11px] ${
                    i === sizeIdx
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-black/10 bg-white/50 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300'
                  }`}
                >
                  {pt.sizeLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">Δ vs GA ({deltas.sizeLabel})</div>
              <div className="font-bold text-blue-700 dark:text-blue-400">
                +{(metric === 'validity' ? deltas.deltaVsGaValidity : deltas.deltaVsGaHit).toFixed(1)} pp
              </div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">Δ vs MOFFUSION</div>
              <div className="font-bold text-teal-700 dark:text-teal-400">
                +{(metric === 'validity' ? deltas.deltaVsMoffusionValidity : deltas.deltaVsMoffusionHit).toFixed(1)} pp
              </div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">Δ vs MOFDiff</div>
              <div className="font-bold text-emerald-700 dark:text-emerald-400">
                +{(metric === 'validity' ? deltas.deltaVsMofDiffValidity : deltas.deltaVsMofDiffHit).toFixed(1)} pp
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Fig 3c-d Compute bars */}
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-5 lg:col-span-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? 'Fig. 3c–d 训练效率（图读 ~）' : 'Fig. 3c–d Compute Cost (~)'}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'zh' ? '正文宣称：耗时 −53%，显存 −82%（GA 未绘制）' : 'Text claim: −53% time, −82% VRAM (GA omitted)'}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'zh' ? '每 Epoch 训练耗时 [sec]' : 'Training Time / Epoch [sec]'}
            </div>
            {FIG3_COMPUTE.map((row) => (
              <div key={row.model} className="space-y-1">
                <div className="flex justify-between font-mono-tech text-[11px]">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{row.model}</span>
                  <span className="text-slate-600 dark:text-slate-400">~{row.epochSec} s</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${(row.epochSec / 170) * 100}%`, backgroundColor: row.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-t border-black/8 pt-4 dark:border-white/10">
            <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'zh' ? '显存占用 [GiB]' : 'Training Memory [GiB]'}
            </div>
            {FIG3_COMPUTE.map((row) => (
              <div key={row.model} className="space-y-1">
                <div className="flex justify-between font-mono-tech text-[11px]">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{row.model}</span>
                  <span className="text-slate-600 dark:text-slate-400">~{row.memGiB} GiB</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${(row.memGiB / 30) * 100}%`, backgroundColor: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Fig. 2b Representative MOFs */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? 'Fig. 2b 代表性生成 MOF 的 GCMC 精确读数（77 K, 5 bar）' : 'Fig. 2b Representative Generated MOFs (Exact GCMC, 77 K, 5 bar)'}
          </h3>
          <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
            {lang === 'zh' ? '原文 p.8–9' : 'Paper pp.8–9'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                <th className="py-2 pr-4 font-semibold">ID</th>
                <th className="py-2 pr-4 font-semibold">{lang === 'zh' ? '目标设定' : 'Target'}</th>
                <th className="py-2 pr-4 font-semibold">GCMC (RASPA)</th>
                <th className="py-2 font-semibold">{lang === 'zh' ? '绝对偏差 |ŷ−y|' : 'Abs Error'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
              {REPRESENTATIVE_MOFS.map((m) => (
                <tr key={m.name}>
                  <td className="py-2 pr-4 font-semibold text-slate-900 dark:text-white">{m.name}</td>
                  <td className="py-2 pr-4 text-slate-600 dark:text-slate-300">{m.target}</td>
                  <td className="py-2 pr-4 text-blue-700 dark:text-blue-400">{m.gcmc.toFixed(2)} g/L</td>
                  <td className="py-2 text-emerald-700 dark:text-emerald-400">
                    {m.targetVal === null ? '—' : `${Math.abs(m.gcmc - m.targetVal).toFixed(2)} g/L`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}
