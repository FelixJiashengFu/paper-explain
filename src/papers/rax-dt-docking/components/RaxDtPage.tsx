import { useEffect, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { RAX_META, RAX_NAV_SECTIONS } from '../data/validationData'
import { ArchitectureExplorer } from './ArchitectureExplorer'
import { BoxDefectLab } from './BoxDefectLab'
import { PipelineStagesLab } from './PipelineStagesLab'
import { PlatformComparisonSection } from './PlatformComparisonSection'
import { RaxEndMatterSection } from './RaxEndMatterSection'
import { RaxHeroSection } from './RaxHeroSection'
import { ValidationAnalyticsSection } from './ValidationAnalyticsSection'

export function RaxDtPage({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [activeId, setActiveId] = useState<string>('rax-hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-25% 0px -60% 0px' },
    )
    for (const sec of RAX_NAV_SECTIONS) {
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
            <nav aria-label="RaX-DT sections" className="flex flex-col gap-1">
              {RAX_NAV_SECTIONS.map((sec) => {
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
        <RaxHeroSection lang={lang} isDark={isDark} />
        <ArchitectureExplorer lang={lang} isDark={isDark} />
        <PipelineStagesLab lang={lang} isDark={isDark} />
        <BoxDefectLab lang={lang} isDark={isDark} />
        <ValidationAnalyticsSection lang={lang} isDark={isDark} />
        <PlatformComparisonSection lang={lang} isDark={isDark} />
        <RaxEndMatterSection lang={lang} isDark={isDark} />

        <footer className="px-2 pt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          {lang === 'zh'
            ? `原论文遵循 CC-BY 4.0 许可公开，RaX-DT 开源代码遵循 MIT 许可 (${RAX_META.doi}) · 统计检验与 60 Å 几何偏移均在浏览器中实时计算核验。`
            : `Original paper licensed CC-BY 4.0 and code licensed MIT (${RAX_META.doi}) · Box offsets and Fisher's exact test are verified live in the browser.`}
        </footer>
      </main>
    </div>
  )
}
