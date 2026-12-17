import { Check, Code2, Copy, ExternalLink, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  BENCHMARK_SUMMARY_BARS,
  VXC_BIBTEX,
  VXC_HERO_COMPARISON,
  VXC_HERO_KPIS,
  VXC_META,
} from '../data/vxcData'

type HeroChartMetric = 'g2-etot' | 'g2-ae' | 'bh76'

export function VxcHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [metric, setMetric] = useState<HeroChartMetric>('g2-etot')

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(VXC_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const getValue = (item: (typeof BENCHMARK_SUMMARY_BARS)[number]) => {
    if (metric === 'g2-etot') return item.g2TotalEnergyPerAtomMae
    if (metric === 'g2-ae') return item.g2AtomizationMae
    return item.bh76BarrierMae
  }

  // Cap PW92 visual bar on g2-etot / g2-ae with an explicit overflow break badge so GGA/NN differences stay crisp
  const chartCap = metric === 'g2-etot' ? 18 : metric === 'g2-ae' ? 28 : 24
  const ticks =
    metric === 'g2-etot'
      ? [0, 3, 6, 9, 12, 15, 18]
      : metric === 'g2-ae'
        ? [0, 5, 10, 15, 20, 25]
        : [0, 5, 10, 15, 20]

  const xScale = (val: number) => 126 + (Math.min(val, chartCap) / chartCap) * 536

  const chartTitle =
    metric === 'g2-etot'
      ? zh
        ? 'Fig. 5b · G2 97 分子单原子总能 MAE（kcal/mol，越低越好）'
        : 'Fig. 5b · G2 Total Energy per Atom MAE (97 mols, kcal/mol, lower is better)'
      : metric === 'g2-ae'
        ? zh
          ? 'Fig. 6a · G2 147 分子原子化能 MAE（kcal/mol，越低越好）'
          : 'Fig. 6a · G2 Atomization Energy MAE (147 mols, kcal/mol, lower is better)'
        : zh
          ? 'Fig. 7 · BH76 60 个中性反应能垒高度 MAE（kcal/mol，越低越好）'
          : 'Fig. 7 · BH76 Barrier Height MAE (60 neutral reactions, kcal/mol, lower is better)'

  return (
    <section id="vxc-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {VXC_META.badge}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Sparkles className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>{VXC_META.venue}</span>
            <span>·</span>
            <span>{VXC_META.date}</span>
            <span>·</span>
            <span>{VXC_META.license}</span>
            <span>·</span>
            <span>{zh ? '27 页含 SI（arXiv v1）' : '27 pp. incl. SI (arXiv v1)'}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {VXC_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {VXC_META.originalTitle}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {VXC_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{VXC_META.authors}</span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({VXC_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{VXC_META.affiliation[lang]}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 lg:grid-cols-4">
            {VXC_HERO_KPIS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="font-mono-tech text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {item.label[lang]}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {item.note[lang]}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={VXC_META.doiUrl} target="_blank" rel="noreferrer">
                {VXC_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Code2 />}>
              <a href={VXC_META.codeUrl} target="_blank" rel="noreferrer">
                GitHub (mlxc)
              </a>
            </GlassButton>

            <GlassButton
              size="sm"
              icon={copied ? <Check /> : <Copy />}
              iconPosition="start"
              onClick={handleCopyBibtex}
            >
              {copied
                ? zh
                  ? '已复制 BibTeX'
                  : 'BibTeX Copied'
                : zh
                  ? '复制 BibTeX'
                  : 'Copy BibTeX'}
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      {/* Figs. 5b / 6a / 7 Interactive Overview Bar Chart */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? 'Figs. 5b · 6a · 7 精确柱状图数值复现 · 跨阶跃精度跃迁'
                : 'Figs. 5b · 6a · 7 Verbatim Bar Comparison · Zero-Shot Generalization'}
            </p>
            <h2 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {chartTitle}
            </h2>
          </div>

          <GlassTabs<HeroChartMetric>
            aria-label="Hero benchmark metric selector"
            size="sm"
            value={metric}
            onValueChange={setMetric}
            options={[
              { value: 'g2-etot', label: zh ? '总能/原子 (97)' : 'E_tot/atom (97)' },
              { value: 'g2-ae', label: zh ? '原子化能 (147)' : 'G2 AE (147)' },
              { value: 'bh76', label: zh ? 'BH76 能垒 (60)' : 'BH76 (60)' },
            ]}
          />
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 740 242"
            className="w-full min-w-[540px]"
            role="img"
            aria-label={chartTitle}
          >
            {ticks.map((tick) => {
              const x = xScale(tick)
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={16}
                    x2={x}
                    y2={208}
                    stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)'}
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y={224}
                    textAnchor="middle"
                    fill={isDark ? '#94a3b8' : '#475569'}
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}
            <text
              x={394}
              y={239}
              textAnchor="middle"
              fill={isDark ? '#cbd5e1' : '#334155'}
              fontSize="10.5"
              fontWeight="600"
            >
              MAE (kcal/mol){metric !== 'bh76' ? (zh ? ' · PW92 超出轴限以断轴标示' : ' · PW92 clipped with exact value') : ''}
            </text>

            {BENCHMARK_SUMMARY_BARS.map((item, idx) => {
              const val = getValue(item)
              const clipped = val > chartCap
              const barEnd = xScale(val)
              const y = 22 + idx * 26
              const isNngga = item.key === 'NNGGA'
              const barFill = isNngga
                ? '#e11d48'
                : item.isNN
                  ? isDark
                    ? '#60a5fa'
                    : '#2563eb'
                  : isDark
                    ? '#64748b'
                    : '#94a3b8'

              return (
                <g key={item.key}>
                  <text
                    x={116}
                    y={y + 14}
                    textAnchor="end"
                    fill={isNngga ? (isDark ? '#fda4af' : '#be123c') : isDark ? '#e2e8f0' : '#1e293b'}
                    fontSize="11.5"
                    fontWeight={item.isNN ? '700' : '500'}
                    fontFamily="var(--font-mono)"
                  >
                    {item.label}
                  </text>
                  <rect
                    x={126}
                    y={y + 2}
                    width={Math.max(4, barEnd - 126)}
                    height={16}
                    rx={4}
                    fill={barFill}
                    fillOpacity={item.isNN ? 0.92 : 0.72}
                  />
                  {clipped && (
                    <g>
                      <line
                        x1={barEnd - 12}
                        y1={y + 1}
                        x2={barEnd - 6}
                        y2={y + 19}
                        stroke={isDark ? '#0f172a' : '#ffffff'}
                        strokeWidth={2.5}
                      />
                      <line
                        x1={barEnd - 6}
                        y1={y + 1}
                        x2={barEnd}
                        y2={y + 19}
                        stroke={isDark ? '#0f172a' : '#ffffff'}
                        strokeWidth={2.5}
                      />
                    </g>
                  )}
                  <text
                    x={barEnd + 7}
                    y={y + 14}
                    fill={isNngga ? '#e11d48' : isDark ? '#cbd5e1' : '#334155'}
                    fontSize="11"
                    fontWeight={isNngga ? '700' : '600'}
                    fontFamily="var(--font-mono)"
                  >
                    {val.toFixed(1)}
                    {isNngga && metric === 'g2-etot'
                      ? zh
                        ? '  ← 最优（超越 SCAN 2.5 & B3LYP 7.0）'
                        : '  ← Best (beats SCAN 2.5 & B3LYP 7.0)'
                      : ''}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {zh
            ? '关键洞察：神经网络泛函训练全程未使用任何 G2 原子化能或 BH76 过渡态能垒数据；仅依靠 4–5 个孤立原子与 2 个双原子分子（H₂, LiH）的精确势能/能量，NNGGA 便将同阶 PBE 的单原子总能误差从 14.9 降至 1.9 kcal/mol（-87.2%），并在未见分子与能垒上逼近高阶 SCAN。'
            : 'Key takeaway: No G2 atomization energies or BH76 barrier heights were ever included in training. Trained purely on exact v_xc and E_xc for 4–5 atoms and 2 dimers (H₂, LiH), NNGGA slashes PBE total-energy/atom error by 87.2% (14.9 → 1.9 kcal/mol) and rivals SCAN zero-shot on AE and barriers.'}
        </p>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {VXC_HERO_COMPARISON.map((col, idx) => (
          <GlassCard
            key={idx}
            blur={5}
            tint={isDark ? 0.64 : 0.78}
            className="flex flex-col justify-between gap-4 rounded-[24px] p-5"
          >
            <div className="space-y-2.5">
              <span
                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${col.accent}`}
              >
                {col.badge[lang]}
              </span>
              <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                {col.title[lang]}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {col.verdict[lang]}
              </p>
            </div>
            <ul className="space-y-1.5 border-t border-black/8 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
              {col.points[lang].map((pt, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-60" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
