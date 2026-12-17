import { Check, Code2, Copy, ExternalLink, Network } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  EGXC_BIBTEX,
  EGXC_META,
  HERO_COMPARISON,
  HERO_KPIS,
  THREE_BPA_REL_TABLE,
} from '../data/egxcData'
import { CHEMICAL_ACCURACY_MEH_PAPER } from '../engine/egxcEngine'

export function EgxcHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(EGXC_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  // Visual chart: 3BPA out-of-distribution relative MAE (Table 2, log scale to span 0.20 .. 18.33 mEh cleanly)
  const logMin = Math.log10(0.15)
  const logMax = Math.log10(22.0)
  const xScale = (val: number) => 122 + ((Math.log10(Math.max(0.15, val)) - logMin) / (logMax - logMin)) * 556
  const chemAccX = xScale(CHEMICAL_ACCURACY_MEH_PAPER)

  return (
    <section id="egxc-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {`${EGXC_META.badge} · ICLR 2025`}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Network className="size-3.5 text-emerald-700 dark:text-emerald-400" />
            <span>{EGXC_META.venue}</span>
            <span>·</span>
            <span>{EGXC_META.date}</span>
            <span>·</span>
            <span>{EGXC_META.license}</span>
            <span>·</span>
            <span>{zh ? '25 页（含 15 节附录 A–O）' : '25 pp. (incl. Appendices A–O)'}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {EGXC_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {EGXC_META.originalTitle}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {EGXC_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{EGXC_META.authors}</span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({EGXC_META.contactEmails})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{EGXC_META.affiliation[lang]}</div>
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
              <a href={EGXC_META.doiUrl} target="_blank" rel="noreferrer">
                {EGXC_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Code2 />}>
              <a href={EGXC_META.codeUrl} target="_blank" rel="noreferrer">
                GitHub (eseberhard/eg-ex)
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

      {/* Table 2 Visualization: 3BPA OOD Generalization (log scale mEh) */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? 'Table 2 视觉重构 · 3BPA 构象外推与化学精度突破'
                : 'Table 2 Visualized · Out-of-Distribution Generalization on 3BPA'}
            </p>
            <h2 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {zh
                ? '仅在 300K（500 构型）训练 → 高温 MD 与非分布二面角势能面相对 MAE（mEₕ，对数轴越低越好）'
                : 'Trained solely at 300K (500 structures) → Relative MAE across temperatures & dihedral PES (mEₕ, log scale)'}
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
            ωB97X / 6-31G(d) reference · 300K–1200K & β ∈ {'{120°,150°,180°}'}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 720 264"
            className="w-full min-w-[560px]"
            role="img"
            aria-label={zh ? '3BPA 外推相对 MAE 对数对比图' : '3BPA relative MAE comparison on log scale'}
          >
            {/* Log grid lines */}
            {[0.2, 0.5, 1.0, 1.6, 3.0, 8.0, 18.0].map((tick) => {
              const x = xScale(tick)
              const isChem = tick === 1.6
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={24}
                    x2={x}
                    y2={224}
                    stroke={
                      isChem
                        ? isDark
                          ? 'rgba(16,185,129,0.55)'
                          : 'rgba(5,150,105,0.55)'
                        : isDark
                          ? 'rgba(148,163,184,0.16)'
                          : 'rgba(15,23,42,0.09)'
                    }
                    strokeDasharray={isChem ? '5 3' : '3 3'}
                    strokeWidth={isChem ? 1.5 : 1}
                  />
                  <text
                    x={x}
                    y={241}
                    textAnchor="middle"
                    fill={isChem ? (isDark ? '#34d399' : '#047857') : isDark ? '#94a3b8' : '#475569'}
                    fontSize="10.5"
                    fontWeight={isChem ? '700' : '500'}
                    fontFamily="var(--font-mono)"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}
            <text
              x={chemAccX}
              y={16}
              textAnchor="middle"
              fill={isDark ? '#34d399' : '#047857'}
              fontSize="10"
              fontWeight="700"
            >
              {zh ? '化学精度线 (~1.6 mEₕ = 1 kcal/mol)' : 'Chemical accuracy (~1.6 mEₕ)'}
            </text>
            <text
              x={400}
              y={258}
              textAnchor="middle"
              fill={isDark ? '#cbd5e1' : '#334155'}
              fontSize="11"
              fontWeight="600"
            >
              Relative MAE on 3BPA (mEₕ, log scale)
            </text>

            {/* Legend */}
            {[
              { label: 'EG-XC (ours)', color: '#10b981', x: 132 },
              { label: 'Dick (2021)', color: '#0284c7', x: 245 },
              { label: 'Δ-NequIP', color: '#8b5cf6', x: 350 },
              { label: 'PaiNN (FF)', color: '#f59e0b', x: 455 },
              { label: 'NequIP (FF)', color: '#ef4444', x: 565 },
            ].map((lg) => (
              <g key={lg.label}>
                <circle cx={lg.x} cy={22} r={4.5} fill={lg.color} />
                <text x={lg.x + 9} y={25.5} fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5" fontWeight="600">
                  {lg.label}
                </text>
              </g>
            ))}

            {THREE_BPA_REL_TABLE.map((row, idx) => {
              const y = 48 + idx * 32
              const points = [
                { key: 'EG-XC', val: row.dft_egxc, color: '#10b981', r: 5.5, dy: -11 },
                { key: 'Dick', val: row.dft_dick, color: '#0284c7', r: 4.5, dy: -11 },
                { key: 'Δ-NequIP', val: row.delta_nequip, color: '#8b5cf6', r: 4.2, dy: 16 },
                { key: 'PaiNN', val: row.ff_painn, color: '#f59e0b', r: 4.0, dy: -11 },
                { key: 'NequIP', val: row.ff_nequip, color: '#ef4444', r: 4.0, dy: 16 },
              ]
              return (
                <g key={row.testSet}>
                  <line
                    x1={115}
                    y1={y}
                    x2={682}
                    y2={y}
                    stroke={isDark ? 'rgba(148,163,184,0.2)' : 'rgba(15,23,42,0.12)'}
                  />
                  <text
                    x={106}
                    y={y + 4}
                    textAnchor="end"
                    fill={isDark ? '#e2e8f0' : '#0f172a'}
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                  >
                    {row.testSet}
                  </text>
                  {points.map((pt) => {
                    const cx = xScale(pt.val)
                    return (
                      <g key={pt.key}>
                        {pt.key === 'EG-XC' && (
                          <circle cx={cx} cy={y} r={9} fill="none" stroke="#10b981" strokeOpacity={0.35} strokeWidth={1.8} />
                        )}
                        <circle cx={cx} cy={y} r={pt.r} fill={pt.color} stroke={isDark ? '#0f172a' : '#ffffff'} strokeWidth={1.2} />
                        <text
                          x={cx}
                          y={y + pt.dy}
                          textAnchor="middle"
                          fill={pt.key === 'EG-XC' ? (isDark ? '#34d399' : '#047857') : isDark ? '#94a3b8' : '#475569'}
                          fontSize="9.5"
                          fontWeight={pt.key === 'EG-XC' ? '700' : '500'}
                          fontFamily="var(--font-mono)"
                        >
                          {pt.val.toFixed(2)}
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
            ? '注：所有 6 个测试子集上 EG-XC 的相对 MAE 均全面领先（比第二名再降 38.8%–64.3%，正文归纳为 35%–51%），且在 1200K 极端高温采样下是唯一守住 1 kcal/mol（≈1.6 mEₕ）化学精度线的模型（1.39 mEₕ）。'
            : 'EG-XC ranks #1 on all 6 splits (cutting relative MAE by 38.8%–64.3% vs each row’s runner-up; paper summarizes 35%–51%) and is the sole method retaining chemical accuracy (<1.6 mEₕ) on 1200K conformations (1.39 mEₕ).'}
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
