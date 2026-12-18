import { SlidersHorizontal } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { TABLE5B_SUMMARY, TABLE5B_SWEEP } from '../data/specializerData'

export function SweepSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const W = 620
  const H = 220
  const padL = 190
  const padR = 64
  const padT = 18
  const padB = 30
  const xOf = (v: number) => padL + (v / 0.65) * (W - padL - padR)
  const strokeGrid = isDark ? '#334155' : '#e2e8f0'
  const textMuted = isDark ? '#94a3b8' : '#64748b'
  const textMain = isDark ? '#f1f5f9' : '#0f172a'

  return (
    <section id="ms-sweep" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <SlidersHorizontal className="size-3.5" />
          <span>{lang === 'zh' ? '§6 · 受控 18 配置超参扫描（Fig. 7 / Table 5）' : '§6 · Controlled 18-Config SFT Sweep (Fig. 7 / Table 5)'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '单次选型（0.4881）逼近人类专家（0.4983），远超随机网格（0.3497）'
            : 'Single-Run Routing (0.4881) Matches Experts (0.4983) vs Grid Avg (0.3497)'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '在双 A100-80GB 上统一使用 80/10/10 切分与 8,192-token 打包训练，横跨 6 组学习率（5×10⁻⁶ 至 2×10⁻⁴）× 3 个 epoch（18 配置/任务），以 2,000 次配对 bootstrap 估算 95% 置信区间。'
            : 'On dual A100-80GB GPUs (80/10/10 split, 8,192-token packing), sweeping 6 LRs (5e-6 to 2e-4) × 3 epochs with 2,000-draw paired bootstrap 95% CIs.'}
        </p>
      </div>

      {/* Forest Plot SVG */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? 'Fig. 7 重绘 · 5 主任务均值与 95% Bootstrap CI' : 'Fig. 7 Redrawn · 5-Task Mean & 95% Bootstrap CI'}
          </h3>
          <span className="font-mono-tech text-[11px] text-slate-500">Table 5 Panel B</span>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[540px]" role="img" aria-label="Fig 7 bootstrap confidence intervals">
            {[0.0, 0.2, 0.4, 0.6].map((tick) => (
              <g key={tick}>
                <line x1={xOf(tick)} y1={padT} x2={xOf(tick)} y2={H - padB} stroke={strokeGrid} strokeDasharray="3 3" />
                <text x={xOf(tick)} y={H - 10} textAnchor="middle" fill={textMuted} fontSize="10">{tick.toFixed(1)}</text>
              </g>
            ))}
            {TABLE5B_SUMMARY.map((row, idx) => {
              const y = padT + 16 + idx * 29
              return (
                <g key={row.key}>
                  <text x={padL - 10} y={y + 4} textAnchor="end" fill={textMain} fontSize="11" fontWeight={row.key === 'chosen' ? '700' : '500'}>
                    {row.label[lang]}
                  </text>
                  <line x1={xOf(0)} y1={y} x2={xOf(row.mean)} y2={y} stroke={row.color} strokeOpacity="0.22" strokeWidth="10" strokeLinecap="round" />
                  <line x1={xOf(row.ciLow)} y1={y} x2={xOf(row.ciHigh)} y2={y} stroke={row.color} strokeWidth="2.4" />
                  <circle cx={xOf(row.mean)} cy={y} r="4.5" fill={row.color} stroke="#fff" strokeWidth="1.2" />
                  <text x={xOf(row.ciHigh) + 8} y={y + 4} fill={textMain} fontSize="10.5" fontWeight="600">
                    {row.mean.toFixed(4)}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-amber-800 dark:text-amber-200">
          * {lang === 'zh'
            ? '关键注记：Table 5 原注说明人类 ML 专家未经修正的盲评得分实际为 0.4623 [0.4450, 0.4781]（低于 Model Specializer 的 0.4881）；图中 0.4983 是作者在事后强加 LR ≥ 10⁻⁵ 下限、将两项 5×10⁻⁶ 抬升后得到的结果。'
            : 'Footnote catch: Unadjusted blind Human ML Expert actually scored 0.4623 [0.4450, 0.4781] — below Model Specializer (0.4881) — before applying a post-hoc LR ≥ 1e-5 floor.'}
        </p>
      </GlassCard>

      {/* Full Table 5B */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '任务' : 'Task'}</th>
                <th className="py-2 pr-3 font-semibold">Base</th>
                <th className="py-2 pr-3 font-semibold">Grid Avg</th>
                <th className="py-2 pr-3 font-semibold">Human*</th>
                <th className="py-2 pr-3 font-semibold">Frontier</th>
                <th className="py-2 pr-3 font-semibold">Chosen (1×)</th>
                <th className="py-2 font-semibold">Val-Oracle (18×)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
              {TABLE5B_SWEEP.map((r) => (
                <tr key={r.dataset}>
                  <td className="py-2.5 pr-3 font-sans">
                    <div className="font-semibold text-slate-950 dark:text-white">{r.dataset}</div>
                    <div className="text-[10px] text-slate-500">{r.metric}</div>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-500">{r.base.toFixed(4)}</td>
                  <td className="py-2.5 pr-3 text-amber-700 dark:text-amber-300">{r.uniform.toFixed(4)}</td>
                  <td className="py-2.5 pr-3">
                    {r.human.toFixed(4)}
                    <div className="text-[10px] text-slate-400">{r.humanCfg}</div>
                  </td>
                  <td className="py-2.5 pr-3">{r.frontier.toFixed(4)}</td>
                  <td className={`py-2.5 pr-3 font-bold ${r.chosen >= r.human ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {r.chosen.toFixed(4)}
                    <div className="text-[10px] font-normal text-slate-400">{r.chosenCfg}</div>
                  </td>
                  <td className="py-2.5 text-emerald-700 dark:text-emerald-400">{r.valSelected.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}
