import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { TABLE_A1_THEOREMS, type TheoremFamilyId } from '../data/medleanData'

export function TheoremsCatalogSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [family, setFamily] = useState<TheoremFamilyId>('all')

  const filtered = useMemo(() => {
    if (family === 'all') return TABLE_A1_THEOREMS
    return TABLE_A1_THEOREMS.filter((t) => t.family === family)
  }, [family])

  return (
    <section id="ml-theorems" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh'
                  ? '模块 06 · Proofs.lean 全部 23 条机检定理目录 (Appendix A · Table A1)'
                  : 'Module 06 · Complete 23 Machine-Checked Lean 4 Theorems (Table A1)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '直接证明可执行代码本身：零 sorry、零外部公理的五类不变量'
                  : 'Universal Proofs Directly Over the Executable Kernel (Zero sorry, Five Invariant Families)'}
              </h2>
            </div>

            <GlassTabs<TheoremFamilyId>
              aria-label={lang === 'zh' ? '筛选 Lean 4 定理家族' : 'Filter Lean 4 theorem families'}
              value={family}
              onValueChange={setFamily}
              options={[
                { value: 'all', label: lang === 'zh' ? '全部 (23)' : 'All (23)' },
                { value: 'evidence-soundness', label: lang === 'zh' ? '证据 (5)' : 'Evidence (5)' },
                { value: 'whole-case', label: lang === 'zh' ? '全案 (4)' : 'Whole-Case (4)' },
                { value: 'veto-dominance', label: lang === 'zh' ? '否决 (6)' : 'Veto (6)' },
                { value: 'exact-gate', label: lang === 'zh' ? '门控 (5)' : 'Gate (5)' },
                { value: 'consultation', label: lang === 'zh' ? '会诊 (3)' : 'Consult (3)' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((thm) => (
              <div
                key={thm.name}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-md border border-blue-700/25 bg-blue-600/[0.08] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-blue-800 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-300">
                      {thm.familyLabel[lang]}
                    </span>
                    {thm.caseLink && (
                      <span className="font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                        {thm.caseLink}
                      </span>
                    )}
                  </div>
                  <div className="font-mono-tech text-xs font-semibold break-all text-slate-950 dark:text-white">
                    theorem {thm.name}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {thm.summary[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
