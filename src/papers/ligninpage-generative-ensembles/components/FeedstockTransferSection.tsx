import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { FEEDSTOCKS, RADAR_BENCHMARKS } from '../data/ligninData'

type RadarKey = 'miscanthus' | 'poplar' | 'pine'

function Radar({
  axes,
  lang,
  isDark,
}: {
  axes: Array<{ label: Record<Lang, string>; ligninPage: number; ligninGraphs: number }>
  lang: Lang
  isDark: boolean
}) {
  const size = 260
  const cx = size / 2
  const cy = size / 2
  const r = 96
  const n = axes.length
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i / n) * 2 * Math.PI
    const rr = (v / 100) * r
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)] as const
  }
  const ring = (v: number) =>
    axes.map((_, i) => pt(i, v).map((c) => c.toFixed(1)).join(',')).join(' ')
  const poly = (key: 'ligninPage' | 'ligninGraphs') =>
    axes.map((ax, i) => pt(i, ax[key]).map((c) => c.toFixed(1)).join(',')).join(' ')

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-auto w-full max-w-[300px]" role="img" aria-label="Radar comparison">
      {[25, 50, 75, 100].map((v) => (
        <polygon
          key={v}
          points={ring(v)}
          fill="none"
          stroke={isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'}
          strokeWidth={1}
        />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, 100)
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.08)'} strokeWidth={1} />
      })}
      <polygon points={poly('ligninGraphs')} fill="rgba(148,163,184,0.22)" stroke="#94a3b8" strokeWidth={1.6} />
      <polygon points={poly('ligninPage')} fill="rgba(29,78,216,0.22)" stroke={isDark ? '#60a5fa' : '#1d4ed8'} strokeWidth={1.8} />
      {axes.map((ax, i) => {
        const [x, y] = pt(i, 118)
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={10}
            fill={isDark ? '#cbd5e1' : '#334155'}
          >
            {ax.label[lang]}
          </text>
        )
      })}
    </svg>
  )
}

export function FeedstockTransferSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [radar, setRadar] = useState<RadarKey>('miscanthus')
  const active = RADAR_BENCHMARKS.find((r) => r.feedstock === radar)!

  return (
    <section id="lignin-feedstock" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '模块 06 · 六种原料迁移与 Fig. 5 一致度' : 'Module 06 · Transfer Across Six Feedstocks & Fig. 5 Agreement'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '同一套权重换一组目标：阔叶木、针叶木、草本都只需重新条件化 2–7 小时'
                : 'One set of weights, a new target: hardwood, softwood and herbaceous feedstocks each need only 2–7 h of re-conditioning'}
            </h2>
          </div>

          {/* Feedstock cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEEDSTOCKS.map((f) => (
              <div
                key={f.id}
                className="flex flex-col gap-1.5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{f.name[lang]}</h3>
                  <span className="rounded-full border border-slate-900/15 bg-slate-900/[0.05] px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300">
                    {f.family[lang]}
                  </span>
                </div>
                <div className="font-mono-tech text-[11px] text-blue-800 dark:text-blue-300">{f.targeted[lang]}</div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">{f.note[lang]}</p>
              </div>
            ))}
          </div>

          {/* Radar + notes */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {lang === 'zh' ? 'Fig. 5b–d · 一致度雷达图（0–100 %）' : 'Fig. 5b–d · Agreement radar (0–100 %)'}
                </h3>
                <GlassTabs<RadarKey>
                  aria-label="Feedstock radar"
                  size="sm"
                  value={radar}
                  onValueChange={setRadar}
                  options={[
                    { value: 'miscanthus', label: lang === 'zh' ? '芒草' : 'Miscanthus' },
                    { value: 'poplar', label: lang === 'zh' ? '杨木' : 'Poplar' },
                    { value: 'pine', label: lang === 'zh' ? '松木' : 'Pine' },
                  ]}
                />
              </div>
              <div className="flex justify-center">
                <Radar axes={active.axes} lang={lang} isDark={isDark} />
              </div>
              <div className="flex flex-wrap justify-center gap-4 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                <span className="text-blue-700 dark:text-blue-400">■ LigninPAGE</span>
                <span className="text-slate-500">■ LigninGraphs</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '一致度定义：100 · clip(1 − d, 0, 1)。分子量 d = |μ − v| / v；支化 d = |μ − v|；组成与键型 d = ½ Σ |μ_k − v_k|（总变差距离）。'
                  : 'Agreement = 100 · clip(1 − d, 0, 1): d = |μ − v| / v for molar mass, |μ − v| for branching, ½ Σ |μ_k − v_k| (total variation) for composition and linkages.'}
              </p>
              <p className="rounded-lg border border-amber-600/25 bg-amber-500/[0.08] px-2.5 py-1.5 text-[10px] leading-relaxed text-amber-900 dark:border-amber-400/25 dark:text-amber-200">
                {lang === 'zh'
                  ? '注：雷达图数值为按 Fig. 5b–d 图形目测读取的近似值（±2–3 个百分点），仅用于呈现相对格局；精确数值请见论文原图。'
                  : 'Note: radar values are approximate readings from the Fig. 5b–d plots (±2–3 pp) to show relative patterns; see the original figure for exact values.'}
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {lang === 'zh' ? '迁移中的两个结构性发现' : 'Two structural findings from the transfer study'}
              </h3>
              <div className="rounded-xl border border-rose-700/20 bg-rose-700/[0.05] p-4 dark:border-rose-400/20">
                <div className="text-xs font-semibold text-rose-800 dark:text-rose-300">
                  {lang === 'zh' ? '山毛榉的 β-1：目标 15 %，训练集仅 0.62 %' : 'Beech β-1: target 15 %, training set only 0.62 %'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {lang === 'zh'
                    ? 'β-1 键在 116 万条训练 SMILES 中仅占 0.62 %。先验几乎不会生成它，群体奖励也很难把它“富集”到 15 %，于是山毛榉的键型分布出现显著残差——而组成与分子量仍然控制得很好。这说明方法的边界由先验覆盖度决定。'
                    : 'β-1 accounts for only 0.62 % of the 1.17M training SMILES. The prior barely emits it, so the population reward cannot enrich it to 15 %, leaving a marked linkage residual for beech while composition and molar mass stay well controlled. The method’s boundary is set by prior coverage.'}
                </p>
              </div>
              <div className="rounded-xl border border-teal-700/20 bg-teal-700/[0.05] p-4 dark:border-teal-400/20">
                <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  {lang === 'zh' ? '桦木 / 山毛榉：LigninGraphs 链长停在约 5 个单体' : 'Birch / beech: LigninGraphs chains stall at ~5 monomers'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {lang === 'zh'
                    ? '这些阔叶木木质素要求更多 β-O-4 与更长的链。规则生成器的随机优化在链变长后难以继续改进，中位链长停在 5 个单体；LigninPAGE 自回归采样不依赖链长，仍能命中目标。'
                    : 'These hardwood lignins require more β-O-4 and longer chains. The rule generator’s stochastic optimisation stalls as chains grow (median 5 monomers), whereas LigninPAGE’s autoregressive sampling is length-agnostic and still hits the targets.'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-500/20 bg-slate-500/[0.05] p-4 dark:border-slate-400/20">
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'zh' ? '杨木与松木的 NT 标记' : 'NT marks for poplar and pine'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {lang === 'zh'
                    ? '论文对杨木和松木没有设定 Mn/Mw/支化目标（Fig. 5a 标为 NT = not targeted），只约束组成与键型；因此这两组只评估被指定的描述符。松木是唯一的针叶木（G 型为主），其 β-O-4 含量高于阔叶木。'
                    : 'Poplar and pine have no Mn/Mw/branching targets (marked NT = not targeted in Fig. 5a) and are conditioned on composition and linkages only; only specified descriptors are evaluated. Pine, the sole softwood (G-rich), has higher β-O-4 than hardwoods.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
