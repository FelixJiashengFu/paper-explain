import { ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  AUDITOR_HEURISTICS,
  FIG5B_REJECTION_REASONS,
  TABLE4_ABLATION_PERSONAS,
} from '../data/specializerData'

export function AuditorAblationSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [selected, setSelected] = useState<'ALL' | 'Novice' | 'Confused' | 'Skeptical'>('ALL')

  const activePersona =
    selected === 'ALL'
      ? null
      : TABLE4_ABLATION_PERSONAS.find((p) => p.key === selected) ?? null

  return (
    <section id="ms-auditor" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <ShieldAlert className="size-3.5" />
          <span>{lang === 'zh' ? '§4 · 150 次对抗用户消融与 Auditor 作用' : '§4 · 150-Rollout Adversarial Persona Ablation'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '状态门控挡住“违规操作”，Auditor 挡住“嘴上胡说”（Fig. 5 / Table 4）'
            : 'State Gates Block Bad Actions; Auditor Blocks Ungrounded Claims'}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '失败率对比：Auditor 关闭 vs 开启' : 'Failure Rate: Auditor Disabled vs Enabled'}
            </h3>
            <GlassTabs
              aria-label={lang === 'zh' ? '筛选用户画像' : 'Filter user persona'}
              options={[
                { value: 'ALL', label: lang === 'zh' ? '总计 (75/组)' : 'All (75)' },
                { value: 'Novice', label: 'Novice' },
                { value: 'Confused', label: 'Confused' },
                { value: 'Skeptical', label: 'Skeptical' },
              ]}
              value={selected}
              onValueChange={(v) => setSelected(v as typeof selected)}
              size="sm"
            />
          </div>

          <div className="space-y-4">
            {[
              ...TABLE4_ABLATION_PERSONAS,
              {
                key: 'ALL',
                label: { zh: '总计 (N = 75 / 状态)', en: 'Grand Total (N = 75)' },
                disabledFail: 14.7,
                enabledFail: 5.3,
                vetoes: 25,
                vetoesPerRun: 0.33,
                interceptPct: 25,
                note: { zh: '整体失败率下降近三分之二（11/75 → 4/75），证据溯源失败率降 80%。', en: 'Cuts overall failures by ~two-thirds (11/75 → 4/75).' },
              },
            ]
              .filter((row) => selected === 'ALL' || row.key === selected)
              .map((row) => (
                <div key={row.key} className="space-y-1.5 rounded-2xl border border-black/6 bg-white/45 p-3.5 dark:border-white/8 dark:bg-white/[0.03]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-950 dark:text-white">{row.label[lang]}</span>
                    <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                      {row.vetoes} vetoes ({row.vetoesPerRun}/run) · {row.interceptPct}% intercepted
                    </span>
                  </div>
                  <div className="space-y-1 font-mono-tech text-[11px]">
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-slate-500">Disabled</span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                        <div className="h-full rounded-full bg-slate-500" style={{ width: `${row.disabledFail * 3.5}%` }} />
                      </div>
                      <span className="w-12 text-right font-semibold text-slate-700 dark:text-slate-300">{row.disabledFail}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-16 text-rose-600 dark:text-rose-400">Enabled</span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                        <div className="h-full rounded-full bg-rose-600" style={{ width: `${row.enabledFail * 3.5}%` }} />
                      </div>
                      <span className="w-12 text-right font-semibold text-rose-600 dark:text-rose-400">{row.enabledFail}%</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">{row.note[lang]}</p>
                </div>
              ))}
          </div>
          {activePersona && (
            <div className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
              Evidence Grounding Pass: {activePersona.disabledGround}% (Disabled) → {activePersona.enabledGround}% (Enabled)
            </div>
          )}
        </GlassCard>

        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4 lg:col-span-5">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? 'Fig. 5b · 25 次硬否决原因分布' : 'Fig. 5b · 25 Hard Veto Reasons'}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {lang === 'zh' ? '10 + 7 + 5 + 3 = 25 次精确闭合，40% 为编造/无工具日志支撑的数值。' : 'Exact sum 10+7+5+3 = 25; 40% caught ungrounded numbers.'}
            </p>
          </div>
          <div className="space-y-3">
            {FIG5B_REJECTION_REASONS.map((r) => (
              <div key={r.color} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">{r.label[lang]}</span>
                  <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                    {r.pct}% ({r.count})
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${r.pct * 2.2}%`, backgroundColor: r.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-black/8 pt-3 dark:border-white/10">
            <div className="mb-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'zh' ? 'Auditor 七条硬否决准则 (App. G.4)' : '7 Hard-Veto Heuristics (App. G.4)'}
            </div>
            <ul className="space-y-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
              {AUDITOR_HEURISTICS.map((h) => (
                <li key={h.id}>
                  <span className="font-semibold text-slate-900 dark:text-white">{h.id}. {h.name[lang]}：</span>
                  {h.desc[lang]}
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
