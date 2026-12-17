import { Check, Copy, Database, ExternalLink, FlaskConical } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  HERO_COMPARISON,
  HERO_KPIS,
  REACTION_HIERARCHY,
  TAE25_BIBTEX,
  TAE25_META,
} from '../data/tae25Data'

export function Tae25HeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [activeRung, setActiveRung] = useState<number>(1)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(TAE25_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const selectedRung = REACTION_HIERARCHY.find((r) => r.rank === activeRung) ?? REACTION_HIERARCHY[0]

  return (
    <section id="tae25-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {TAE25_META.badge}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <FlaskConical className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>{TAE25_META.venue}</span>
            <span>·</span>
            <span>{TAE25_META.date}</span>
            <span>·</span>
            <span>{TAE25_META.license}</span>
            <span>·</span>
            <span>{zh ? 'arXiv v5 预印本（14 页）' : 'arXiv v5 Preprint (14 pp.)'}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {TAE25_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {TAE25_META.originalTitle}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {TAE25_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{TAE25_META.authors}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
              <span>{TAE25_META.affiliation[lang]}</span>
              <span>·</span>
              <span className="font-mono-tech text-[11px]">{TAE25_META.contactEmail}</span>
            </div>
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
              <a href={TAE25_META.doiUrl} target="_blank" rel="noreferrer">
                {TAE25_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Database />}>
              <a href={TAE25_META.zenodoUrl} target="_blank" rel="noreferrer">
                Zenodo (CDLA 2.0)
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

      {/* Interactive Thermochemical Reaction Hierarchy (Page 1) */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? 'p. 1 核心理论动机 · 为什么选总原子化能（TAE）做压力测试？'
                : 'p. 1 Theoretical Motivation · Why Benchmark Total Atomization Energies?'}
            </p>
            <h2 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {zh
                ? '热化学反应层级（点击层级查看误差抵消机制）'
                : 'The Thermochemical Reaction Hierarchy (Click any rung to inspect error cancellation)'}
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
            {zh ? '零环境守恒 = 理论方法误差上界' : 'Zero environment conservation = upper-bound error'}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 840 164"
            className="w-full min-w-[660px]"
            role="img"
            aria-label={zh ? '热化学反应误差抵消层级图' : 'Thermochemical reaction error cancellation hierarchy'}
          >
            <defs>
              <linearGradient id="tae-hierarchy-bar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e11d48" />
                <stop offset="50%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>

            <rect x="28" y="130" width="784" height="8" rx="4" fill="url(#tae-hierarchy-bar)" opacity="0.82" />
            <text x="28" y="152" fill={isDark ? '#fda4af' : '#be123c'} fontSize="10.5" fontWeight="600">
              {zh ? '← 零环境抵消 · 最严苛（误差上界）' : '← Zero error cancellation · Hardest'}
            </text>
            <text x="812" y="152" textAnchor="end" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="10.5" fontWeight="600">
              {zh ? '近邻环境守恒 · 系统误差抵消最大化 →' : 'Maximal environment conservation · Smallest residual error →'}
            </text>

            {REACTION_HIERARCHY.map((rung, idx) => {
              const x = 20 + idx * 136
              const isSelected = rung.rank === activeRung
              const isTae = rung.rank === 1
              const stroke = isSelected
                ? isTae
                  ? '#e11d48'
                  : '#2563eb'
                : isDark
                  ? 'rgba(148,163,184,0.28)'
                  : 'rgba(15,23,42,0.14)'
              const fill = isSelected
                ? isTae
                  ? isDark
                    ? 'rgba(225,29,72,0.20)'
                    : 'rgba(225,29,72,0.10)'
                  : isDark
                    ? 'rgba(37,99,235,0.20)'
                    : 'rgba(37,99,235,0.10)'
                : isDark
                  ? 'rgba(255,255,255,0.03)'
                  : 'rgba(255,255,255,0.75)'
              return (
                <g
                  key={rung.rank}
                  className="cursor-pointer"
                  onClick={() => setActiveRung(rung.rank)}
                >
                  <rect
                    x={x}
                    y={18}
                    width={120}
                    height={94}
                    rx="14"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isSelected ? 2 : 1.1}
                  />
                  <text
                    x={x + 60}
                    y={40}
                    textAnchor="middle"
                    fill={isTae ? '#e11d48' : isDark ? '#93c5fd' : '#1d4ed8'}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-mono)"
                  >
                    #{rung.rank}
                  </text>
                  <text
                    x={x + 60}
                    y={60}
                    textAnchor="middle"
                    fill={isDark ? '#f8fafc' : '#0f172a'}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {rung.name[lang].split('(')[0].trim()}
                  </text>
                  <text
                    x={x + 60}
                    y={78}
                    textAnchor="middle"
                    fill={isDark ? '#cbd5e1' : '#475569'}
                    fontSize="9"
                    fontFamily="var(--font-mono)"
                  >
                    {rung.name.en.match(/\((.*?)\)/)?.[1] ?? rung.name.en}
                  </text>
                  <text
                    x={x + 60}
                    y={98}
                    textAnchor="middle"
                    fill={isDark ? '#94a3b8' : '#64748b'}
                    fontSize="8.5"
                  >
                    {isTae ? (zh ? 'MSR-ACC/TAE25' : 'MSR-ACC/TAE25') : (zh ? '逐步抵消 ↑' : 'Cancels ↑')}
                  </text>
                  {idx < REACTION_HIERARCHY.length - 1 && (
                    <text
                      x={x + 128}
                      y={68}
                      textAnchor="middle"
                      fill={isDark ? '#94a3b8' : '#64748b'}
                      fontSize="14"
                    >
                      →
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>

        <div className="mt-3 rounded-2xl border border-black/8 bg-white/55 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-950 dark:text-white">
              #{selectedRung.rank} · {selectedRung.name[lang]}
            </span>
            <span className="font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-300">
              {selectedRung.cancellation[lang]}
            </span>
          </div>
          <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedRung.note[lang]}{' '}
            {zh
              ? '（另注：0 K 生成焓 Δ_f H° 与气相 TAE 可通过各元素原子 0 K 生成焓直接相互换算。）'
              : '(Note: 0 K heats of formation interconvert directly with gas-phase TAEs via atomic 0 K enthalpies of formation.)'}
          </p>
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
