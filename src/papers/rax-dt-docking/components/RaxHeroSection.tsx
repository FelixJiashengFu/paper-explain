import { Check, Copy, ExternalLink, Github, Terminal } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { RAX_BIBTEX, RAX_HERO_COMPARISON, RAX_META } from '../data/validationData'

export function RaxHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(RAX_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const kpis = [
    {
      value: { zh: '231', en: '231' },
      label: { zh: '端到端验证共晶结构', en: 'Co-Crystals Attempted' },
      note: { zh: '100 DUD-E + 131 LIT-PCBA · 186 完成', en: '100 DUD-E + 131 LIT-PCBA · 186 completed' },
    },
    {
      value: { zh: '65.1%', en: '65.1%' },
      label: { zh: 'Top-1 构象命中 ≤ 2.0 Å', en: 'SR0 (Top Pose ≤ 2.0 Å)' },
      note: { zh: '121/186 · 中位 RMSD 1.49 Å', en: '121/186 · Median RMSD 1.49 Å' },
    },
    {
      value: { zh: '77.4%', en: '77.4%' },
      label: { zh: 'Top-5 构象命中 ≤ 2.0 Å', en: 'SR5 (Best of 5 ≤ 2.0 Å)' },
      note: { zh: '144/186 · 中位 RMSD 1.19 Å', en: '144/186 · Median RMSD 1.19 Å' },
    },
    {
      value: { zh: '60 Å', en: '60 Å' },
      label: { zh: '捕获静默搜索框缺陷', en: 'Silent Box Defect Caught' },
      note: { zh: '曾静默返回 0.00 kcal/mol 与成功标记', en: 'Previously scored 0.00 kcal/mol silently' },
    },
  ]

  return (
    <section id="rax-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          MIT
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Terminal className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>ChemRxiv Preprint · {RAX_META.date}</span>
            <span>·</span>
            <span>{RAX_META.license}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {RAX_META.title[lang]}
            </h1>
            {lang === 'zh' && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {RAX_META.title.en}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {RAX_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{RAX_META.authors}</span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({RAX_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{RAX_META.affiliation[lang]}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 lg:grid-cols-4">
            {kpis.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="font-mono-tech text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
                  {item.value[lang]}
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

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={RAX_META.doiUrl} target="_blank" rel="noreferrer">
                DOI: {RAX_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Github />} iconPosition="start">
              <a href={RAX_META.githubUrl} target="_blank" rel="noreferrer">
                RaX-DT-Open-Source
              </a>
            </GlassButton>

            <GlassButton
              size="sm"
              icon={copied ? <Check /> : <Copy />}
              iconPosition="start"
              onClick={handleCopyBibtex}
            >
              {copied
                ? lang === 'zh'
                  ? '已复制 BibTeX'
                  : 'BibTeX Copied'
                : lang === 'zh'
                  ? '复制 BibTeX'
                  : 'Copy BibTeX'}
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {RAX_HERO_COMPARISON.map((col, idx) => (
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
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                {col.title[lang]}
              </h2>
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
