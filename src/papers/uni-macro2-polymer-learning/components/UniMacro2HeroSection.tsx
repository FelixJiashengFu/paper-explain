import { Check, Copy, ExternalLink, Github, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  HERO_KPIS,
  HERO_THREE_COLUMNS,
  UNI_MACRO2_BIBTEX,
  UNI_MACRO2_META,
} from '../data/uniMacro2Data'

export function UniMacro2HeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(UNI_MACRO2_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="um2-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950">
          ChemRxiv v3
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Sparkles className="size-3.5 text-teal-700 dark:text-teal-400" />
            <span>{UNI_MACRO2_META.venue}</span>
            <span>·</span>
            <span>{UNI_MACRO2_META.date}</span>
            <span>·</span>
            <span>
              {lang === 'zh' ? '预印本，未经同行评审' : 'Preprint · not peer reviewed'}
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {UNI_MACRO2_META.title[lang]}
            </h1>
            {lang === 'zh' && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {UNI_MACRO2_META.title.en}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {UNI_MACRO2_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">
                {UNI_MACRO2_META.authors}
              </span>
              <span className="ml-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                ({UNI_MACRO2_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              {UNI_MACRO2_META.affiliation[lang]}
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

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={UNI_MACRO2_META.doiUrl} target="_blank" rel="noreferrer">
                {UNI_MACRO2_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Github />}>
              <a href={UNI_MACRO2_META.codeUrl} target="_blank" rel="noreferrer">
                {lang === 'zh' ? '官方源码与 MD 数据' : 'Official Code & MD Data'}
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
        {HERO_THREE_COLUMNS.map((col, idx) => (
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
