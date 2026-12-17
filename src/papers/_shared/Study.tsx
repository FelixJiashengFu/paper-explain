import { useState, type ReactNode } from 'react'
import { ArrowUpRight, Copy, ExternalLink } from 'lucide-react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperCatalogItem, PaperNavSection, PaperPageProps } from '@/data/paperTypes'

export const linkStyle = 'text-blue-700 underline underline-offset-4 hover:decoration-2 dark:text-blue-300'
export const labGrid = 'grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]'
export const panel = 'min-w-0 space-y-4 rounded-2xl bg-slate-500/[.07] p-4 dark:bg-white/[.06]'

export function Readings({ items }: { items: [string, string][] }) {
  return (
    <dl className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
      {items.map(([name, value]) => (
        <div
          key={name}
          className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/5"
        >
          <dt className="text-xs leading-snug text-slate-600 dark:text-slate-300">{name}</dt>
          <dd className="mt-1 font-mono-tech text-base font-semibold tracking-tight text-slate-950 sm:text-lg dark:text-white">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

// The glass control draws its track and thumb entirely in WebGL2.
// Keep a visible, keyboard-accessible input when the renderer is unavailable.
function supportsGlassSlider() {
  if (typeof document === 'undefined') return false
  const gl = document.createElement('canvas').getContext('webgl2')
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return Boolean(gl)
}
const glassAvailable = supportsGlassSlider()

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  digits = 0,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  digits?: number
  onChange: (value: number) => void
}) {
  const caption = label + '  ·  ' + value.toFixed(digits)
  if (!glassAvailable) {
    return (
      <label className="block text-[13px] font-medium">
        {caption}
        <input
          type="range"
          className="mt-2 block h-6 w-full cursor-pointer accent-blue-600"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
        />
      </label>
    )
  }
  return (
    <RangeSlider
      label={caption}
      showValue={false}
      size="sm"
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(v) => onChange(Number(v.toFixed(digits)))}
    />
  )
}

export function Options<T extends string>({
  label,
  choices,
  value,
  onChange,
}: {
  label: string
  choices: readonly (readonly [T, string])[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {choices.map(([id, text]) => (
          <button
            type="button"
            key={id}
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className="cursor-pointer rounded-xl border border-black/10 bg-white/50 px-3 py-2 text-xs font-medium hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-blue-500 aria-pressed:bg-blue-700 aria-pressed:text-white dark:border-white/15 dark:bg-slate-800 dark:aria-pressed:bg-blue-600"
          >
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function DataTable({
  caption,
  head,
  rows,
  active,
}: {
  caption: string
  head: string[]
  rows: ReactNode[][]
  active?: number
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/15">
      <table className="w-full text-left text-[13px] tabular-nums">
        <caption className="bg-slate-500/5 px-4 py-3 text-left text-xs font-semibold">{caption}</caption>
        <thead className="bg-slate-500/10">
          <tr>
            {head.map((h) => (
              <th className="whitespace-nowrap px-4 py-2" scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest], i) => (
            <tr
              key={i}
              className={
                'border-t border-slate-400/20 ' + (active === i ? 'bg-blue-500/10 font-semibold' : '')
              }
            >
              <th className="whitespace-nowrap px-4 py-2" scope="row">
                {first}
              </th>
              {rest.map((c, j) => (
                <td key={j} className="px-4 py-2">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface StudyProps extends PaperPageProps {
  meta: PaperCatalogItem
  bibtex: string
  fullText: string
  sections: readonly PaperNavSection[]
  content: Record<string, ReactNode>
  related: [string, string][]
}

export function Study({ lang, isDark, meta, bibtex, fullText, sections, content, related }: StudyProps) {
  const zh = lang === 'zh'
  const [copy, setCopy] = useState<'ready' | 'done' | 'manual'>('ready')
  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(bibtex)
      setCopy('done')
    } catch {
      setCopy('manual')
    }
  }
  const tint = isDark ? 0.68 : 0.82
  // Offscreen glass canvases can retain their old width until visible again.
  // Preserve the renderer’s 8px rim on each side without widening a resized page.
  const card = 'space-y-5 rounded-[28px] p-5 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]!'
  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={sections}
      ariaLabel={zh ? '章节导航' : 'Study sections'}
      footer={
        <a className={linkStyle} href={meta.doiUrl} target="_blank" rel="noreferrer">
          {meta.venue} · DOI {meta.doi}
        </a>
      }
    >
      <section id={sections[0].id} className="scroll-mt-24">
        <GlassCard blur={7} tint={tint} className={card}>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <span className="rounded-md bg-blue-700 px-2 py-1 font-bold text-white">{meta.badge}</span>
            <span>{meta.venue}</span>
            <span>· {meta.date}</span>
            <span>· {meta.license}</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.65rem] dark:text-white">
              {meta.title[lang]}
            </h1>
            {meta.title[lang] !== meta.originalTitle && (
              <p className="text-sm text-slate-600 dark:text-slate-300">{meta.originalTitle}</p>
            )}
          </div>
          <div className="text-sm">
            <strong>{meta.authors}</strong>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{meta.affiliation[lang]}</p>
          </div>
          <p className="max-w-4xl text-[15px] leading-7">{meta.summary[lang]}</p>
          <Readings items={meta.metrics.map((item) => [item.label[lang], item.value[lang]])} />
          <div className="flex flex-wrap gap-2">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={meta.doiUrl} target="_blank" rel="noreferrer">
                {zh ? '期刊原文' : 'Publisher'}
              </a>
            </GlassButton>
            <GlassButton asChild size="sm" icon={<ArrowUpRight />}>
              <a href={fullText} target="_blank" rel="noreferrer">
                {zh ? '开放全文' : 'Open text'}
              </a>
            </GlassButton>
            <GlassButton size="sm" icon={<Copy />} onClick={copyCitation}>
              {copy === 'done' ? (zh ? '已复制' : 'Copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </GlassButton>
          </div>
          {copy === 'manual' && (
            <textarea
              aria-label="BibTeX"
              className="h-44 w-full rounded-xl border p-3 font-mono text-xs"
              readOnly
              value={bibtex}
              onFocus={(e) => e.target.select()}
            />
          )}
        </GlassCard>
      </section>
      {sections.slice(1).map(({ id, label }, i) => (
        <section key={id} id={id} className="scroll-mt-24">
          <GlassCard
            blur={6}
            tint={tint}
            className={card + ' text-[15px] leading-7 text-slate-800 dark:text-slate-200'}
          >
            <h2 className="flex items-baseline gap-3 text-xl leading-snug font-semibold text-slate-950 sm:text-2xl dark:text-white">
              <span className="font-mono-tech text-sm text-blue-700 dark:text-blue-300">
                {String(i + 1).padStart(2, '0')}
              </span>
              {label[lang]}
            </h2>
            {content[id]}
            {i === sections.length - 2 && (
              <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-400/30 pt-4 text-sm">
                <strong>{zh ? '关联精讲' : 'Related studies'}</strong>
                {related.map(([slug, name]) => (
                  <a
                    key={slug}
                    className={linkStyle}
                    href={'#/paper/' + slug}
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    {name} ↗
                  </a>
                ))}
              </div>
            )}
          </GlassCard>
        </section>
      ))}
    </PaperWalkthroughShell>
  )
}
