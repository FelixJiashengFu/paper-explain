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
  label, value, min, max, step = 1, digits = 0, onChange,
}: {
  label: string; value: number; min: number; max: number; step?: number; digits?: number; onChange: (value: number) => void
}) {
  const caption = `${label} · ${value.toFixed(digits)}`
  if (!hasWebGL2) {
    return (
      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
        {caption}
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(e.currentTarget.valueAsNumber)} className="mt-2 block h-5 w-full cursor-pointer accent-blue-600" />
      </label>
    )
  }
  return <RangeSlider label={caption} showValue={false} size="sm" min={min} max={max} step={step} value={value} onChange={(v) => onChange(Number(v.toFixed(digits)))} />
}

export function SectionCard({
  id, index, title, subtitle, isDark, children,
}: {
  id: string; index: string; title: string; subtitle?: string; isDark: boolean; children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.68 : 0.82} className="space-y-5 rounded-[28px] p-5 text-[15px] leading-7 text-slate-800 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]! dark:text-slate-200">
        <header className="space-y-1.5">
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">{index}</span>
            <span>{title}</span>
          </h2>
          {subtitle && <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">{subtitle}</p>}
        </header>
        {children}
      </GlassCard>
    </section>
  )
}

export function MetricTile({
  label, value, hint, accent,
}: {
  label: string; value: string; hint?: string; accent?: 'emerald' | 'blue' | 'amber' | 'rose'
}) {
  const accentCls =
    accent === 'emerald' ? 'text-emerald-700 dark:text-emerald-300'
      : accent === 'amber' ? 'text-amber-700 dark:text-amber-300'
        : accent === 'rose' ? 'text-rose-700 dark:text-rose-300'
          : accent === 'blue' ? 'text-blue-700 dark:text-blue-300'
            : 'text-slate-950 dark:text-white'
  return (
    <div className="rounded-2xl border border-black/10 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.06]">
      <div className="text-[11px] font-medium leading-tight text-slate-600 dark:text-slate-400">{label}</div>
      <div className={`mt-1 font-mono-tech text-base font-bold tracking-tight sm:text-lg ${accentCls}`}>{value}</div>
      {hint && <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{hint}</div>}
    </div>
  )
}
