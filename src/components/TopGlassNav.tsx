import { ArrowLeft, BookOpen, Moon, Sun } from 'lucide-react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'

export interface TopGlassNavProps {
  lang: Lang
  onLangChange: (lang: Lang) => void
  isDark: boolean
  onToggleTheme: () => void
  route: string
  onNavigate: (path: string) => void
  paperShortTitle?: string
}

export function TopGlassNav({
  lang,
  onLangChange,
  isDark,
  onToggleTheme,
  route,
  onNavigate,
  paperShortTitle,
}: TopGlassNavProps) {
  const isPaperPage = route.startsWith('/paper/')

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 pb-2 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <GlassCard
          blur={7}
          tint={isDark ? 0.64 : 0.78}
          className="flex flex-wrap items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {isPaperPage ? (
              <GlassButton
                size="sm"
                icon={<ArrowLeft />}
                iconPosition="start"
                onClick={() => onNavigate('/')}
                aria-label={lang === 'zh' ? '返回论文合集' : 'Back to Collection'}
              >
                {lang === 'zh' ? '合集首页' : 'Collection'}
              </GlassButton>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="flex cursor-pointer items-center gap-2.5 rounded-full px-1 py-0.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF]"
              >
                <span className="flex size-8 items-center justify-center rounded-full border border-slate-900/12 bg-slate-900/8 text-slate-900 dark:border-white/15 dark:bg-white/10 dark:text-slate-100">
                  <BookOpen className="size-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-100">
                    Paper Explainer
                  </span>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400">
                    {lang === 'zh' ? '交互式科研文献精讲库' : 'Interactive Research Paper Archive'}
                  </span>
                </span>
              </button>
            )}

            {isPaperPage && paperShortTitle && (
              <span className="hidden truncate text-xs font-medium text-slate-600 md:inline dark:text-slate-400">
                / {paperShortTitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <GlassTabs<Lang>
              aria-label={lang === 'zh' ? '切换语言' : 'Language selector'}
              size="sm"
              value={lang}
              onValueChange={onLangChange}
              options={[
                { value: 'zh', label: '中文' },
                { value: 'en', label: 'EN' },
              ]}
            />

            <GlassButton
              size="sm"
              aria-label={
                isDark
                  ? lang === 'zh'
                    ? '切换到浅色模式'
                    : 'Switch to light mode'
                  : lang === 'zh'
                    ? '切换到深色模式'
                    : 'Switch to dark mode'
              }
              icon={isDark ? <Sun /> : <Moon />}
              iconPosition="start"
              onClick={onToggleTheme}
            >
              <span className="hidden sm:inline">
                {isDark ? (lang === 'zh' ? '浅色' : 'Light') : lang === 'zh' ? '深色' : 'Dark'}
              </span>
            </GlassButton>
          </div>
        </GlassCard>
      </div>
    </header>
  )
}
