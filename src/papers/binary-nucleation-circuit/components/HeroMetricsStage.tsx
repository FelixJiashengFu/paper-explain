import { Check, Copy, ExternalLink, Terminal } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { BIBTEX_CITATION, HERO_COMPARISON, PAPER_META } from '../content/copy'

export function HeroMetricsStage({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX_CITATION)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const kpis = [
    {
      value: { zh: '0', en: '0' },
      label: { zh: '拟合参数', en: 'Fitted Parameters' },
      note: { zh: '纯第一性原理 QC + 非谐熵', en: 'Pure QC + anharmonic entropy' },
    },
    {
      value: { zh: '93 / 125', en: '93 / 125' },
      label: { zh: '命中 CLOUD 误差棒', en: 'CLOUD Runs Reached' },
      note: { zh: '107/125 在 10 倍以内 (208–292 K)', en: '107/125 within 10× (208–292 K)' },
    },
    {
      value: { zh: '160 量级', en: '160 orders' },
      label: { zh: 'ACDC 数值对拍跨度', en: 'Orders vs ACDC' },
      note: { zh: '2060 组带能垒工况精确复现', en: '2060 barrier runs validated' },
    },
    {
      value: { zh: '+1.6 分子', en: '+1.6 mol.' },
      label: { zh: '清扫损失引发的尺寸偏差', en: 'Scavenging Size Bias' },
      note: { zh: 'ln(J*/J) 精确解释表观斜率膨胀', en: 'Exact ln(J*/J) correction' },
    },
  ]

  return (
    <section id="sec-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard
        blur={7}
        tint={isDark ? 0.64 : 0.78}
        className="relative rounded-[28px] p-6 sm:p-10"
      >
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          CC-BY
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <Terminal className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>ChemRxiv Preprint · {PAPER_META.date}</span>
            <span>·</span>
            <span>{PAPER_META.grant}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {PAPER_META.title[lang]}
            </h1>
            {lang === 'zh' && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {PAPER_META.title.en}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {PAPER_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-sm text-slate-700 dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{PAPER_META.authors}</span>
              <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                ({PAPER_META.contactEmail})
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">{PAPER_META.affiliation[lang]}</div>
          </div>

          {/* 4 Headline Metric Cards */}
          <div className="grid grid-cols-2 gap-3 pt-1 lg:grid-cols-4">
            {kpis.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-black/8 bg-white/50 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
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
              <a href={PAPER_META.doiUrl} target="_blank" rel="noreferrer">
                DOI: {PAPER_META.doi}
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

      {/* 3-Column Core Paradigm Comparison */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {HERO_COMPARISON.map((col, idx) => (
          <GlassCard
            key={idx}
            blur={5}
            tint={isDark ? 0.64 : 0.78}
            className="flex flex-col justify-between gap-4 rounded-[24px] p-5"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${col.accent}`}
                >
                  {col.badge[lang]}
                </span>
              </div>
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
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-current opacity-60" />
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
