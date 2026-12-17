import { BookOpenCheck, Check, Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  BURKE_BIBTEX,
  BURKE_META,
  HERO_COMPARISON,
  HERO_KPIS,
} from '../data/mldftData'

export function BurkeHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(BURKE_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="burke-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {BURKE_META.badge}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <BookOpenCheck className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>{BURKE_META.venue}</span>
            <span>·</span>
            <span>{BURKE_META.date}</span>
            <span>·</span>
            <span>{BURKE_META.license}</span>
            <span>·</span>
            <span>{zh ? `${BURKE_META.pagesCount} 页综述专章` : `${BURKE_META.pagesCount} pp. Perspective`}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {BURKE_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {BURKE_META.originalTitle}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {BURKE_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{BURKE_META.authors}</span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({BURKE_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{BURKE_META.affiliation[lang]}</div>
            <div className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
              {BURKE_META.funding[lang]}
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
              <a href={BURKE_META.doiUrl} target="_blank" rel="noreferrer">
                {BURKE_META.doi}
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

      {/* Fig. 1 Diagrammatic Synthesis: Climbing Jacob's Ladder vs ML Paths */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? 'Fig. 1（p. 15）概念图谱重绘 · 传统理论阶梯与 ML 双路径'
                : 'Fig. 1 (p. 15) Schematic · Traditional DFT Rungs vs. Two ML Shortcuts'}
            </p>
            <h2 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {zh
                ? '如何通往“化学精度天堂”（~1 kcal/mol）：补强阶梯变量 vs. Δ-ML 跨阶直达'
                : 'Paths Toward Chemical Accuracy (~1 kcal/mol): Ladder Forks vs. Δ-ML Data Shortcuts'}
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
            {zh ? '受限条件：参考数据精度与覆盖度' : 'Ultimate ceiling: reference CC data coverage'}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <svg
            viewBox="0 0 760 278"
            className="w-full min-w-[580px]"
            role="img"
            aria-label={
              zh
                ? 'Fig. 1 Jacob 阶梯、ML 分叉路径与 Δ-ML 直达化学精度示意图'
                : 'Schematic of Jacob’s ladder, ML density forks, and Delta-ML shortcut to CC accuracy'
            }
          >
            <defs>
              <marker
                id="burke-arrow-slate"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
              <marker
                id="burke-arrow-blue"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#60a5fa' : '#2563eb'} />
              </marker>
              <marker
                id="burke-arrow-emerald"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#34d399' : '#059669'} />
              </marker>
            </defs>

            {/* Heaven / CC Ceiling Band */}
            <rect
              x="24"
              y="14"
              width="712"
              height="48"
              rx="14"
              fill={isDark ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0.11)'}
              stroke={isDark ? 'rgba(52,211,153,0.45)' : 'rgba(5,150,105,0.35)'}
              strokeDasharray="6 4"
            />
            <text
              x="380"
              y="34"
              textAnchor="middle"
              fill={isDark ? '#6ee7b7' : '#047857'}
              fontSize="12"
              fontWeight="700"
            >
              {zh
                ? '“化学精度天堂” (~1 kcal/mol ≈ 30 meV) · CCSD(T) / 实验基准天花板'
                : 'Heaven of Chemical Accuracy (~1 kcal/mol ≈ 30 meV) · CCSD(T) Data Ceiling'}
            </text>
            <text
              x="380"
              y="51"
              textAnchor="middle"
              fill={isDark ? '#a7f3d0' : '#065f46'}
              fontSize="10"
              fontFamily="var(--font-mono)"
            >
              {zh
                ? '传统量子化学需指数/高次幂代价；ML 只能在数据覆盖与有效泛化域内“远眺天堂”'
                : 'Traditional QChem climbs steeply in cost; ML interpolates within CC reference data limits'}
            </text>

            {/* Traditional Jacob's Ladder (Left column) */}
            <text
              x="128"
              y="84"
              textAnchor="middle"
              fill={isDark ? '#cbd5e1' : '#334155'}
              fontSize="11"
              fontWeight="700"
            >
              {zh ? '传统 DFT · Jacob 阶梯' : 'Traditional DFT · Jacob’s Ladder'}
            </text>

            {[
              { y: 230, label: 'Rung 1 · L(S)DA (n)', cost: 'O(M³)' },
              { y: 194, label: 'Rung 2 · GGA (n, |∇n|)', cost: 'O(M³)' },
              { y: 158, label: 'Rung 3 · meta-GGA (τ, ∇²n)', cost: 'O(M³)' },
              { y: 122, label: 'Rung 4 · Hybrid (occ. φ)', cost: 'O(M⁴)' },
              { y: 92, label: 'Rung 5 · Double Hybrid / RPA', cost: 'O(M⁵)+' },
            ].map((rung) => (
              <g key={rung.label}>
                <rect
                  x="30"
                  y={rung.y}
                  width="206"
                  height="26"
                  rx="8"
                  fill={isDark ? 'rgba(148,163,184,0.10)' : 'rgba(15,23,42,0.06)'}
                  stroke={isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.14)'}
                />
                <text
                  x="42"
                  y={rung.y + 17}
                  fill={isDark ? '#e2e8f0' : '#0f172a'}
                  fontSize="10.5"
                  fontWeight="600"
                >
                  {rung.label}
                </text>
                <text
                  x="228"
                  y={rung.y + 17}
                  textAnchor="end"
                  fill={isDark ? '#94a3b8' : '#475569'}
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {rung.cost}
                </text>
              </g>
            ))}

            {/* Path A: ML-augmented rungs / non-local descriptors */}
            <rect
              x="278"
              y="108"
              width="216"
              height="112"
              rx="14"
              fill={isDark ? 'rgba(59,130,246,0.14)' : 'rgba(37,99,235,0.08)'}
              stroke={isDark ? '#60a5fa' : '#2563eb'}
              strokeWidth="1.3"
            />
            <text
              x="386"
              y="130"
              textAnchor="middle"
              fill={isDark ? '#93c5fd' : '#1d4ed8'}
              fontSize="11.5"
              fontWeight="700"
            >
              {zh ? '路径 A · 阶梯分叉 / 新描述符' : 'Path A · Ladder Fork Descriptors'}
            </text>
            <text
              x="386"
              y="150"
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
              fontSize="10"
            >
              {zh ? '• 非局域卷积 ϱ(r)=∫w·n (Eq. 30)' : '• Weighted density ϱ(r)=∫w·n (Eq. 30)'}
            </text>
            <text
              x="386"
              y="168"
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
              fontSize="10"
            >
              {zh ? '• pcNN / CIDER 物理约束正则' : '• pcNN / CIDER physical constraints'}
            </text>
            <text
              x="386"
              y="186"
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
              fontSize="10"
            >
              {zh ? '• 保持严格 DFT 框架 (Level i)' : '• Preserves pure DFT (Level i)'}
            </text>
            <text
              x="386"
              y="206"
              textAnchor="middle"
              fill={isDark ? '#60a5fa' : '#1d4ed8'}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              {zh ? '目标：O(M³) 成本跨级至杂化/双杂化精度' : 'Goal: O(M³) cost → hybrid/DH accuracy'}
            </text>

            {/* Path B: Delta-ML shortcut */}
            <rect
              x="524"
              y="108"
              width="212"
              height="112"
              rx="14"
              fill={isDark ? 'rgba(16,185,129,0.14)' : 'rgba(5,150,105,0.08)'}
              stroke={isDark ? '#34d399' : '#059669'}
              strokeWidth="1.3"
            />
            <text
              x="630"
              y="130"
              textAnchor="middle"
              fill={isDark ? '#6ee7b7' : '#047857'}
              fontSize="11.5"
              fontWeight="700"
            >
              {zh ? '路径 B · Δ-ML 跨阶直达' : 'Path B · Δ-ML Direct Boost'}
            </text>
            <text
              x="630"
              y="150"
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
              fontSize="10"
            >
              {zh ? 'P_t(d_t) ≈ P_b(d_b) + ΔP(d_b)' : 'P_t(d_t) ≈ P_b(d_b) + ΔP(d_b)'}
            </text>
            <text
              x="630"
              y="168"
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
              fontSize="10"
            >
              {zh ? '• 基于低阶 GGA 密度跨三阶' : '• Skips 3 rungs from GGA baseline'}
            </text>
            <text
              x="630"
              y="186"
              textAnchor="middle"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
              fontSize="10"
            >
              {zh ? '• Level (ii)/(iii) 构型分子动力学极强' : '• Excels at configurational MD'}
            </text>
            <text
              x="630"
              y="206"
              textAnchor="middle"
              fill={isDark ? '#34d399' : '#047857'}
              fontSize="9.5"
              fontFamily="var(--font-mono)"
            >
              {zh ? '代价：受限原子标签与训练集域' : 'Trade-off: tied to training species'}
            </text>

            {/* Connecting arrows */}
            <path
              d="M 236 171 L 274 164"
              fill="none"
              stroke={isDark ? '#60a5fa' : '#2563eb'}
              strokeWidth="1.7"
              markerEnd="url(#burke-arrow-blue)"
            />
            <path
              d="M 386 108 L 386 68"
              fill="none"
              stroke={isDark ? '#60a5fa' : '#2563eb'}
              strokeWidth="1.7"
              markerEnd="url(#burke-arrow-blue)"
            />
            <path
              d="M 236 207 Q 380 258 630 225"
              fill="none"
              stroke={isDark ? '#34d399' : '#059669'}
              strokeWidth="1.7"
              strokeDasharray="4 3"
              markerEnd="url(#burke-arrow-emerald)"
            />
            <path
              d="M 630 108 L 630 68"
              fill="none"
              stroke={isDark ? '#34d399' : '#059669'}
              strokeWidth="1.7"
              markerEnd="url(#burke-arrow-emerald)"
            />
            <path
              d="M 133 92 L 133 68"
              fill="none"
              stroke={isDark ? '#94a3b8' : '#475569'}
              strokeWidth="1.5"
              markerEnd="url(#burke-arrow-slate)"
            />
          </svg>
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
