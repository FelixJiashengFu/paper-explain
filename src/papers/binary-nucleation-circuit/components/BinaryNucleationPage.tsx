import { useEffect, useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { NAV_SECTIONS, PAPER_META } from '../content/copy'
import { solveNucleationCircuit, type SolverParams } from '../engine/nucleationSolver'
import { EndMatterAndTableDialog } from './EndMatterAndTableDialog'
import { HeroMetricsStage } from './HeroMetricsStage'
import { LiveSimulatorDeck } from './LiveSimulatorDeck'
import { RateControlTheoremSection } from './RateControlTheoremSection'
import { ResistorCircuitExplorer } from './ResistorCircuitExplorer'
import { VerificationCloudSection } from './VerificationCloudSection'
import { WorkOfFormationLab } from './WorkOfFormationLab'

export function BinaryNucleationPage({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [params, setParams] = useState<SolverParams>({
    tempIndex: 3, // 278 K (Fig. 1 & Fig. 3c baseline)
    CA: 1e7,
    CB: 1e8,
    s0: 1e-3,
    eta: 3,
    anharmonic: true,
  })
  const [activeId, setActiveId] = useState<string>('sec-hero')

  const solution = useMemo(() => solveNucleationCircuit(params), [params])

  const patchParams = (patch: Partial<SolverParams>) => {
    setParams((prev) => ({ ...prev, ...patch }))
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' },
    )
    for (const sec of NAV_SECTIONS) {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative mx-auto flex w-full max-w-7xl gap-6 px-4 pt-4 pb-24 sm:px-6">
      {/* Desktop Floating Glass Outline Rail */}
      <aside className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-22">
          <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-3">
            <div className="mb-2 px-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {lang === 'zh' ? '章节导览' : 'Sections'}
            </div>
            <nav aria-label="Paper sections" className="flex flex-col gap-1">
              {NAV_SECTIONS.map((sec) => {
                const active = activeId === sec.id
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
                        : 'text-slate-700 hover:bg-black/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    {sec.label[lang]}
                  </a>
                )
              })}
            </nav>
          </GlassCard>
        </div>
      </aside>

      {/* Main 7-Module Walkthrough Content */}
      <main className="flex min-w-0 flex-1 flex-col gap-8">
        <HeroMetricsStage lang={lang} isDark={isDark} />

        <WorkOfFormationLab
          lang={lang}
          isDark={isDark}
          params={params}
          solution={solution}
          onToggleAnharmonic={(anharmonic) => patchParams({ anharmonic })}
        />

        <ResistorCircuitExplorer
          lang={lang}
          isDark={isDark}
          params={params}
          solution={solution}
          onToggleLosses={(enabled) => patchParams({ s0: enabled ? 1e-3 : 0 })}
        />

        <LiveSimulatorDeck
          lang={lang}
          isDark={isDark}
          params={params}
          solution={solution}
          onChangeParams={patchParams}
        />

        <VerificationCloudSection lang={lang} isDark={isDark} />

        <RateControlTheoremSection lang={lang} isDark={isDark} solution={solution} />

        <EndMatterAndTableDialog lang={lang} isDark={isDark} solution={solution} />

        {/* Paper Attribution Footer */}
        <footer className="px-2 pt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          {lang === 'zh'
            ? `原论文依据 CC-BY 4.0 许可公开 (${PAPER_META.authors}, ${PAPER_META.doi}) · 本交互页面物理求解器直接读取原文 Table S1 数据与 Eqs. (1)–(17) 实时计算。`
            : `Original paper licensed under CC-BY 4.0 (${PAPER_META.authors}, ${PAPER_META.doi}) · Live browser solver computes directly from Table S1 and Eqs. (1)–(17).`}
        </footer>
      </main>
    </div>
  )
}
