import type { ReactNode } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

function checkWebGL2(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

const hasWebGL2 = checkWebGL2()

export function SafeSlider({
  label,
  value,
  min,
  max,
  step = 1,
  digits = 0,
  suffix = '',
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  digits?: number
  suffix?: string
  onChange: (value: number) => void
}) {
  const caption = `${label} · ${value.toFixed(digits)}${suffix}`
  if (!hasWebGL2) {
    return (
      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
        {caption}
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
          className="mt-2 block h-5 w-full cursor-pointer accent-blue-600"
        />
      </label>
    )
  }
  return (
    <RangeSlider
      label={caption}
      showValue={false}
      size="sm"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(v) => onChange(Number(v.toFixed(digits)))}
    />
  )
}

export function SectionCard({
  id,
  index,
  title,
  subtitle,
  isDark,
  children,
}: {
  id: string
  index: string
  title: string
  subtitle?: string
  isDark: boolean
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <GlassCard
        blur={6}
        tint={isDark ? 0.68 : 0.82}
        className="space-y-6 rounded-[28px] p-5 text-[15px] leading-7 text-slate-800 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]! dark:text-slate-200"
      >
        <header className="space-y-1.5">
          <h2 className="flex items-baseline gap-3 text-xl leading-snug font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">
              {index}
            </span>
            <span>{title}</span>
          </h2>
          {subtitle && (
            <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">{subtitle}</p>
          )}
        </header>
        {children}
      </GlassCard>
    </section>
  )
}

export function MetricTile({
  label,
  value,
  hint,
  accent,
}: {
  label: string
  value: string
  hint?: string
  accent?: 'emerald' | 'blue' | 'amber' | 'rose'
}) {
  const accentCls =
    accent === 'emerald'
      ? 'text-emerald-700 dark:text-emerald-300'
      : accent === 'amber'
        ? 'text-amber-700 dark:text-amber-300'
        : accent === 'rose'
          ? 'text-rose-700 dark:text-rose-300'
          : accent === 'blue'
            ? 'text-blue-700 dark:text-blue-300'
            : 'text-slate-950 dark:text-white'
  return (
    <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.06]">
      <div className="text-[11px] font-medium leading-tight text-slate-600 dark:text-slate-400">
        {label}
      </div>
      <div className={`mt-1 font-mono-tech text-base font-bold tracking-tight sm:text-lg ${accentCls}`}>
        {value}
      </div>
      {hint && <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{hint}</div>}
    </div>
  )
}

export function MetaCodeBox({
  lines,
  caption,
}: {
  lines: { text: string; inLoop: boolean; note?: string }[]
  caption?: string
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-950/[0.94] text-slate-100 shadow-inner dark:border-white/15">
      {caption && (
        <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2 font-mono-tech text-[11px] text-slate-400">
          <span>{caption}</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            <span>for-loop motif</span>
          </span>
        </div>
      )}
      <pre className="overflow-x-auto p-3.5 font-mono text-[12px] leading-5 sm:text-[12.5px]">
        <code>
          {lines.map((line, i) => (
            <div
              key={i}
              className={`-mx-2 flex items-baseline justify-between gap-3 rounded-md px-2 py-[1px] ${
                line.inLoop ? 'bg-emerald-500/20 text-emerald-100' : 'text-slate-200'
              }`}
            >
              <span className="whitespace-pre">
                <span className="mr-3 inline-block w-4 select-none text-right text-slate-500">
                  {i + 1}
                </span>
                {line.text}
              </span>
              {line.note && (
                <span className="shrink-0 font-mono-tech text-[10px] text-amber-300">
                  # {line.note}
                </span>
              )}
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
