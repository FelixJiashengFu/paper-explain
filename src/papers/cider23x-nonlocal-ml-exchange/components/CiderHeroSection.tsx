import { Check, Code2, Copy, ExternalLink, Terminal } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  CIDER_BIBTEX,
  CIDER_META,
  GMTKN55_BENCHMARK_SUMMARY,
  HERO_COMPARISON,
  HERO_KPIS,
} from '../data/ciderData'

type HeroMetricView = 'momAll' | 'madDtrTest' | 'wt2All'

export function CiderHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [metricView, setMetricView] = useState<HeroMetricView>('momAll')

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(CIDER_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  // Subset of models shown in Fig. 5 (p. 15) + key ablation variants from Section S1
  const chartKeys = [
    'PBE',
    'revPBE',
    'r2SCAN',
    'B97M_V',
    'B3LYP',
    'PBE0',
    'wB97X_V',
    'PW6B95',
    'wB97M_V',
    'PBE0_SL_MGGA',
    'PBE0_NL_MGGA_DTR',
    'PW6B95_NL_MGGA_DTR',
  ] as const

  const chartModels = chartKeys
    .map((k) => GMTKN55_BENCHMARK_SUMMARY.find((m) => m.key === k)!)
    .filter(Boolean)

  const maxVal = metricView === 'wt2All' ? 11.5 : metricView === 'madDtrTest' ? 6.0 : 4.6
  const xScale = (val: number) => 165 + (val / maxVal) * 515

  const metricTitle =
    metricView === 'momAll'
      ? zh
        ? 'GMTKN55 全集均值之均值 MoM (55 子集平均 MAD，kcal/mol)'
        : 'GMTKN55 Full Mean-of-Means MoM (Average of 55 Subset MADs, kcal/mol)'
      : metricView === 'madDtrTest'
        ? zh
          ? 'DTR 测试集 1,205 条反应平均绝对偏差 MAD (kcal/mol)'
          : 'DTR Test Split (1,205 Reactions) MAD (kcal/mol)'
        : zh
          ? 'GMTKN55 全集能量尺度加权偏差 WTMAD-2 (kcal/mol)'
          : 'GMTKN55 Weighted Total MAD (WTMAD-2, kcal/mol)'

  return (
    <section id="cider-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {CIDER_META.badge}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Terminal className="size-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>{CIDER_META.venue}</span>
            <span>·</span>
            <span>{CIDER_META.date}</span>
            <span>·</span>
            <span>{CIDER_META.license}</span>
            <span>·</span>
            <span>{zh ? '51 页含附录与支持信息' : '51 pp. incl. Appendices & SI'}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {CIDER_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {CIDER_META.originalTitle}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {CIDER_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{CIDER_META.authors}</span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({CIDER_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{CIDER_META.affiliation[lang]}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 lg:grid-cols-4">
            {HERO_KPIS.map((item, idx) => (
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
              <a href={CIDER_META.doiUrl} target="_blank" rel="noreferrer">
                {CIDER_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Code2 />}>
              <a href={CIDER_META.codeUrl} target="_blank" rel="noreferrer">
                CiderPressLite (GitHub)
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

      {/* Fig. 5 & Section S1 Recreation: GMTKN55 comparison across semilocal, hybrid, and CIDER surrogates */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? 'Fig. 5 & Section S1 实测复现 · 无需精确交换的杂化级热化学精度'
                : 'Fig. 5 & Section S1 · Surrogate Hybrid Thermochemistry Without Hartree–Fock'}
            </p>
            <h2 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {metricTitle}
            </h2>
          </div>

          <GlassTabs<HeroMetricView>
            aria-label="GMTKN55 summary metric"
            size="sm"
            value={metricView}
            onValueChange={setMetricView}
            options={[
              { value: 'momAll', label: zh ? 'MoM 全集' : 'MoM (All)' },
              { value: 'madDtrTest', label: zh ? 'DTR 测试 MAD' : 'DTR Test MAD' },
              { value: 'wt2All', label: 'WTMAD-2' },
            ]}
          />
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 740 318"
            className="w-full min-w-[560px]"
            role="img"
            aria-label={metricTitle}
          >
            {/* Vertical grid lines */}
            {Array.from({ length: 6 }, (_, i) => {
              const tick = Number(((i / 5) * maxVal).toFixed(1))
              const x = xScale(tick)
              return (
                <g key={i}>
                  <line
                    x1={x}
                    y1={14}
                    x2={x}
                    y2={292}
                    stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.09)'}
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y={308}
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

            {chartModels.map((m, idx) => {
              const y = 20 + idx * 22.5
              const val = m[metricView]
              const barW = Math.max(2, xScale(val) - 165)
              const isCider = m.family.startsWith('CIDER')
              const isPrimary = m.key === 'PW6B95_NL_MGGA_DTR' || m.key === 'PBE0_NL_MGGA_DTR'
              const fill =
                m.family === 'Semilocal'
                  ? isDark
                    ? '#38bdf8'
                    : '#0284c7'
                  : m.family === 'Hybrid'
                    ? isDark
                      ? '#fb923c'
                      : '#ea580c'
                    : isPrimary
                      ? isDark
                        ? '#34d399'
                        : '#059669'
                      : isDark
                        ? '#6ee7b7'
                        : '#10b981'

              return (
                <g key={m.key}>
                  <text
                    x={156}
                    y={y + 12}
                    textAnchor="end"
                    fill={isPrimary ? (isDark ? '#6ee7b7' : '#047857') : isDark ? '#e2e8f0' : '#1e293b'}
                    fontSize="11"
                    fontWeight={isPrimary ? '700' : '500'}
                    fontFamily="var(--font-mono)"
                  >
                    {m.label}
                  </text>
                  <rect
                    x={165}
                    y={y + 1}
                    width={barW}
                    height={14}
                    rx={4}
                    fill={fill}
                    fillOpacity={isCider ? 0.92 : 0.85}
                  />
                  <text
                    x={165 + barW + 6}
                    y={y + 12}
                    fill={isPrimary ? (isDark ? '#6ee7b7' : '#047857') : isDark ? '#cbd5e1' : '#334155'}
                    fontSize="10.5"
                    fontWeight={isPrimary ? '700' : '500'}
                    fontFamily="var(--font-mono)"
                  >
                    {val.toFixed(2)}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-sky-600 dark:bg-sky-400" />
              {zh ? '常规半局域泛函' : 'Semilocal DFT'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-orange-600 dark:bg-orange-400" />
              {zh ? '含 HF 杂化泛函' : 'Exact-Exchange Hybrid'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {zh ? 'CIDER 代换杂化 (def2-QZVPPD + D4)' : 'CIDER Surrogate Hybrid (def2-QZVPPD + D4)'}
            </span>
          </div>
          <span>
            {zh
              ? '注：PW6B95/NL-MGGA-DTR 在 MoM (2.36) 与 DTR 测试 MAD (2.55) 均优于 B3LYP、PBE0 并接近 ωB97X-V；但在对小能差高权重的 WTMAD-2 上仍高于部分杂化。'
              : 'PW6B95/NL-MGGA-DTR beats B3LYP & PBE0 and rivals ωB97X-V on MoM (2.36) and DTR test MAD (2.55), while small-energy WTMAD-2 sensitivity remains a documented limitation (§S2B).'}
          </span>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {HERO_COMPARISON.map((col, idx) => (
          <GlassCard
            key={idx}
            blur={5}
            tint={isDark ? 0.64 : 0.78}
            className="flex flex-col justify-between gap-4 rounded-[24px] p-5"
          >
            <div className="space-y-2.5">
              <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${col.accent}`}>
                {col.badge[lang]}
              </span>
              <h3 className="text-base font-semibold text-slate-950 dark:text-white">{col.title[lang]}</h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{col.verdict[lang]}</p>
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
