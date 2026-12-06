import { useEffect, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { MEDLEAN_META, MEDLEAN_NAV_SECTIONS } from '../data/medleanData'
import { BenchmarkMatrixSection } from './BenchmarkMatrixSection'
import { CompilerZ3Section } from './CompilerZ3Section'
import { DiagnosticsAntiHackSection } from './DiagnosticsAntiHackSection'
import { MedLeanEndMatterSection } from './MedLeanEndMatterSection'
import { MedLeanHeroSection } from './MedLeanHeroSection'
import { TheoremsCatalogSection } from './TheoremsCatalogSection'
import { ThreeValuedLogicLab } from './ThreeValuedLogicLab'

export function MedLeanPage({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [activeId, setActiveId] = useState<string>('ml-hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-25% 0px -60% 0px' },
    )
    for (const sec of MEDLEAN_NAV_SECTIONS) {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative mx-auto flex w-full max-w-7xl gap-6 px-4 pt-4 pb-24 sm:px-6">
      <aside className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-22">
          <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-3">
            <div className="mb-2 px-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {lang === 'zh' ? '章节导览' : 'Sections'}
            </div>
            <nav aria-label="MedLean sections" className="flex flex-col gap-1">
              {MEDLEAN_NAV_SECTIONS.map((sec) => {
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

      <main className="flex min-w-0 flex-1 flex-col gap-8">
        <MedLeanHeroSection lang={lang} isDark={isDark} />
        <ThreeValuedLogicLab lang={lang} isDark={isDark} />
        <CompilerZ3Section lang={lang} isDark={isDark} />
        <BenchmarkMatrixSection lang={lang} isDark={isDark} />
        <DiagnosticsAntiHackSection lang={lang} isDark={isDark} />
        <TheoremsCatalogSection lang={lang} isDark={isDark} />
        <MedLeanEndMatterSection lang={lang} isDark={isDark} />

        <footer className="px-2 pt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          {lang === 'zh'
            ? `依据 arXiv 预印本 (${MEDLEAN_META.arxivId}) 构建交互式解读 · 模块 02 三值规则核验器、Eq. (4) 覆盖判定与修订反馈 Δ 均在浏览器中实时推演，全部数值对照论文 Tables 1–4 与 Appendix A/B 核对。`
            : `Interactive walkthrough built from ${MEDLEAN_META.arxivId} · Live 3-valued kernel verifier, Eq. (4) multi-pathway evaluator, and revision loop run in-browser with Tables 1–4 & Appendix A/B data verified.`}
        </footer>
      </main>
    </div>
  )
}
