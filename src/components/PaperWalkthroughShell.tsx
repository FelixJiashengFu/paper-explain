import { useEffect, useState, type ReactNode } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang, PaperNavSection } from '@/data/papers'

export interface PaperWalkthroughShellProps {
  lang: Lang
  isDark: boolean
  sections: readonly PaperNavSection[]
  ariaLabel: string
  sectionHref?: (id: string) => string | undefined
  footer?: ReactNode
  children: ReactNode
}

export function PaperWalkthroughShell({
  lang,
  isDark,
  sections,
  ariaLabel,
  sectionHref,
  footer,
  children,
}: PaperWalkthroughShellProps) {
  const [activeId, setActiveId] = useState<string>(() => sections[0]?.id ?? '')

  useEffect(() => {
    if (sections.length === 0) return
    setActiveId((prev) => (sections.some((s) => s.id === prev) ? prev : sections[0].id))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-25% 0px -60% 0px' },
    )

    for (const sec of sections) {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [sections])

  return (
    <div className="relative mx-auto flex w-full max-w-7xl gap-6 px-4 pt-4 pb-24 sm:px-6">
      <aside className="hidden w-52 shrink-0 xl:block">
        <div className="sticky top-22">
          <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-3">
            <div className="mb-2 px-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {lang === 'zh' ? '章节导览' : 'Sections'}
            </div>
            <nav aria-label={ariaLabel} className="flex flex-col gap-1">
              {sections.map((sec) => {
                const active = activeId === sec.id
                const href = sectionHref?.(sec.id)
                return (
                  <a
                    key={sec.id}
                    href={href ?? `#${sec.id}`}
                    onClick={(e) => {
                      if (href && (window.location.hash !== href || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return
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
        {children}
        {footer && (
          <footer className="px-2 pt-2 text-center text-xs text-slate-600 dark:text-slate-400">
            {footer}
          </footer>
        )}
      </main>
    </div>
  )
}
