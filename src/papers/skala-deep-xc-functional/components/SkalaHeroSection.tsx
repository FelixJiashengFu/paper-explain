import { Check, Code2, Copy, ExternalLink, Terminal } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  FUNCTIONAL_SUMMARIES,
  HERO_COMPARISON,
  HERO_KPIS,
  SKALA_BIBTEX,
  SKALA_META,
} from '../data/skalaData'

export function SkalaHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(SKALA_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  // Group Fig. 1c WTMAD-2 chart by rung
  const rungs: Array<{ rung: 'Hybrid' | 'meta-GGA' | 'GGA'; y: number }> = [
    { rung: 'Hybrid', y: 46 },
    { rung: 'meta-GGA', y: 112 },
    { rung: 'GGA', y: 178 },
  ]
  const minX = 2.0
  const maxX = 9.0
  const xScale = (val: number) => 118 + ((val - minX) / (maxX - minX)) * 556

  return (
    <section id="skala-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {SKALA_META.badge}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Terminal className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>{SKALA_META.venue}</span>
            <span>·</span>
            <span>{SKALA_META.date}</span>
            <span>·</span>
            <span>{SKALA_META.license}</span>
            <span>·</span>
            <span>{zh ? 'arXiv v6 预印本（55 页含附录）' : 'arXiv v6 Preprint (55 pp. incl. SI)'}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {SKALA_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {SKALA_META.originalTitle}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {SKALA_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{SKALA_META.authors}</span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({SKALA_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{SKALA_META.affiliation[lang]}</div>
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
              <a href={SKALA_META.doiUrl} target="_blank" rel="noreferrer">
                {SKALA_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Code2 />}>
              <a href={SKALA_META.codeUrl} target="_blank" rel="noreferrer">
                GitHub (MIT)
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

      {/* Fig. 1c Recreation: Jacob's ladder vs Skala-1.1 on GMTKN55 WTMAD-2 */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? 'Fig. 1c & Table 1 复现 · 打破 Jacob 阶梯精度–算力权衡' : 'Fig. 1c & Table 1 · Breaking Jacob’s Ladder Trade-Off'}
            </p>
            <h2 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {zh
                ? '主族化学基准 GMTKN55 总加权平均绝对偏差（WTMAD-2，kcal/mol，越低越好）'
                : 'GMTKN55 Weighted Total Mean Absolute Deviation (WTMAD-2, kcal/mol, lower is better)'}
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
            def2-QZVP / ma-def2-QZVP · {zh ? '55 子集综合' : '55 subsets combined'}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 720 236"
            className="w-full min-w-[540px]"
            role="img"
            aria-label={zh ? 'GMTKN55 WTMAD-2 分阶梯对比图' : 'GMTKN55 WTMAD-2 comparison across DFT rungs'}
          >
            {/* Grid ticks */}
            {[2, 3, 4, 5, 6, 7, 8, 9].map((tick) => {
              const x = xScale(tick)
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={24}
                    x2={x}
                    y2={198}
                    stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.09)'}
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y={217}
                    textAnchor="middle"
                    fill={isDark ? '#94a3b8' : '#475569'}
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}
            <text
              x={396}
              y={232}
              textAnchor="middle"
              fill={isDark ? '#cbd5e1' : '#334155'}
              fontSize="11"
              fontWeight="600"
            >
              WTMAD-2 on GMTKN55 (kcal/mol)
            </text>

            {/* Rung tracks & points */}
            {rungs.map((rg) => {
              const items = FUNCTIONAL_SUMMARIES.filter((f) => f.rung === rg.rung)
              return (
                <g key={rg.rung}>
                  <line
                    x1={118}
                    y1={rg.y}
                    x2={680}
                    y2={rg.y}
                    stroke={isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.14)'}
                    strokeWidth="1.2"
                  />
                  <text
                    x={108}
                    y={rg.y + 4}
                    textAnchor="end"
                    fill={isDark ? '#e2e8f0' : '#0f172a'}
                    fontSize="12"
                    fontWeight="600"
                  >
                    {rg.rung}
                  </text>
                  <text
                    x={108}
                    y={rg.y + 18}
                    textAnchor="end"
                    fill={isDark ? '#64748b' : '#64748b'}
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    {rg.rung === 'Hybrid' ? 'O(N⁴)' : 'O(N³)'}
                  </text>

                  {items.map((item) => {
                    const cx = xScale(item.wtmad2)
                    const isSkala = item.key === 'Skala_1_1'
                    const dotColor = isSkala
                      ? '#e11d48'
                      : rg.rung === 'Hybrid'
                        ? isDark
                          ? '#60a5fa'
                          : '#2563eb'
                        : rg.rung === 'meta-GGA'
                          ? isDark
                            ? '#38bdf8'
                            : '#0284c7'
                          : '#ea580c'
                    // Stagger label offsets to prevent overlap between close points (e.g., Skala vs wB97M-V)
                    const labelAbove =
                      item.key === 'wB97M_V' ||
                      item.key === 'M06_2X' ||
                      item.key === 'Skala_1_1' ||
                      item.key === 'r2SCAN' ||
                      item.key === 'revPBE'
                    const dy = labelAbove ? -13 : 20
                    const dx = item.key === 'wB97M_V' ? -8 : item.key === 'wB97X_V' ? 10 : 0

                    return (
                      <g key={item.key}>
                        {isSkala && (
                          <circle
                            cx={cx}
                            cy={rg.y}
                            r={10}
                            fill="none"
                            stroke="#e11d48"
                            strokeOpacity={0.35}
                            strokeWidth={2}
                          />
                        )}
                        <circle
                          cx={cx}
                          cy={rg.y}
                          r={isSkala ? 6 : 4.5}
                          fill={dotColor}
                          stroke={isDark ? '#0f172a' : '#ffffff'}
                          strokeWidth={1.5}
                        />
                        <text
                          x={cx + dx}
                          y={rg.y + dy}
                          textAnchor="middle"
                          fill={isSkala ? '#e11d48' : isDark ? '#e2e8f0' : '#1e293b'}
                          fontSize={isSkala ? '12' : '11'}
                          fontWeight={isSkala ? '700' : '500'}
                          fontFamily="var(--font-mono)"
                        >
                          {item.label} ({item.wtmad2.toFixed(2)})
                        </text>
                      </g>
                    )
                  })}
                </g>
              )
            })}
          </svg>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {zh
            ? '注：按论文脚注 ii（p. 6），上表对照传统局域至全局/范围分离杂化泛函；计算量更大的局部杂化（如 DM21 3.97、神经网络局部杂化 2.47）及最新 COACH（使用部分 GMTKN55 与全部 W4-17 训练）未纳入标准对比，而 Skala 已做过全分子图脱漏处理。'
            : 'Note (footnote ii, p. 6): compares against standard rungs up to global/range-separated hybrids. More expensive local hybrids (e.g., DM21 at 3.97 or recent NN local hybrids down to 2.47) and COACH are omitted, as those include GMTKN55/W4-17 subsets in training whereas Skala strictly removes molecular-graph overlaps.'}
        </p>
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
