import { FileWarning, Rocket } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { AUDIT_LEDGER, FUTURE_FRONTS, GIFTERS_META } from '../data/giftersData'

export function RoadmapAndAuditSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const tagStyle = (tag: '原文' | '审读推导' | '不可核实') => {
    if (tag === '原文') {
      return 'bg-emerald-500/15 text-emerald-800 border-emerald-500/30 dark:text-emerald-200'
    }
    if (tag === '审读推导') {
      return 'bg-sky-500/15 text-sky-800 border-sky-500/30 dark:text-sky-200'
    }
    return 'bg-rose-500/15 text-rose-800 border-rose-500/30 dark:text-rose-200'
  }

  return (
    <section id="gf-roadmap" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
          <Rocket className="size-3.5" />
          <span>{lang === 'zh' ? '§6 · 四大未来方向与审稿级核查台账' : '§6 · Future Roadmap & Provenance Ledger'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '下一代可信材料 AI 的四个突破口'
            : 'Four Fronts Shaping the Next Wave of Trustworthy Materials AI'}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {FUTURE_FRONTS.map((front) => (
          <GlassCard key={front.id} blur={5} tint={isDark ? 0.64 : 0.78} className="space-y-2.5 rounded-[22px] p-5">
            <div className="flex items-center justify-between font-mono-tech text-[11px]">
              <span className="font-bold text-teal-700 dark:text-teal-300">FRONT {front.num}</span>
              <span className="text-slate-500">{front.refs}</span>
            </div>
            <h3 className="text-base font-semibold text-slate-950 dark:text-white">{front.title[lang]}</h3>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{front.desc[lang]}</p>
            <div className="rounded-xl border border-teal-500/20 bg-teal-500/[0.06] px-3 py-2 text-[11px] font-medium text-teal-900 dark:text-teal-200">
              {front.metric[lang]}
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-4 rounded-[24px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileWarning className="size-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh'
                ? '原文核查与三重溯源台账（原文 / 审读推导 / 不可核实）'
                : 'Provenance & Critical Audit Ledger (Verbatim / Derivation / Unverified)'}
            </h3>
          </div>
          <span className="font-mono-tech text-[10px] text-slate-500">15 PDF pages audited</span>
        </div>

        <div className="divide-y divide-black/8 dark:divide-white/8">
          {AUDIT_LEDGER.map((entry, idx) => (
            <div key={idx} className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-start sm:gap-4">
              <div className="flex shrink-0 items-center gap-2 sm:w-36">
                <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tagStyle(entry.tag)}`}>
                  {lang === 'zh' ? entry.tag : entry.tagEn}
                </span>
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-950 dark:text-white">{entry.topic[lang]}</span>
                  <span className="font-mono-tech text-[10px] text-slate-500">{entry.location}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{entry.detail[lang]}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-black/8 pt-3 text-[11px] leading-relaxed text-slate-500 dark:border-white/10 dark:text-slate-400">
          <div>{GIFTERS_META.funding[lang]}</div>
          <div>Correspondence: {GIFTERS_META.correspondence} · {GIFTERS_META.license}</div>
        </div>
      </GlassCard>
    </section>
  )
}
