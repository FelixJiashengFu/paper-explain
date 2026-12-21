import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { chapterHref } from '@/data/collections'
import type { PaperCatalogItem } from '@/data/paperTypes'
import { ArrowLeft, BookOpen, List, Moon, Sun } from 'lucide-react'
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
  collection?: PaperCatalogItem
}

export function TopGlassNav({
  lang,
  onLangChange,
  isDark,
  onToggleTheme,
  route,
  onNavigate,
  paperShortTitle,
  collection,
}: TopGlassNavProps) {
  const isPaperPage = route.startsWith('/paper/')
  const isCollectionList = route === '/collections'

  return (
    <header className="sticky top-0 z-40 px-2 pt-3 pb-2 min-[355px]:px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <GlassCard
          blur={7}
          tint={isDark ? 0.64 : 0.78}
          className="flex flex-wrap items-center justify-between gap-2 rounded-full px-2 py-2 sm:gap-3 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-2 md:flex-1">
            {isPaperPage || isCollectionList ? (
              <GlassButton
                size="sm"
                icon={<ArrowLeft />}
                iconPosition="start"
                onClick={() => onNavigate('/')}
                aria-label={lang === 'zh' ? '返回精讲首页' : 'Back to archive'}
              >
                <span className={collection ? 'hidden sm:inline' : ''}>{lang === 'zh' ? '精讲首页' : 'Archive'}</span>
              </GlassButton>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="flex cursor-pointer items-center gap-2.5 rounded-full px-1 py-0.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF]"
              >
                <span className="hidden size-8 items-center min-[420px]:flex justify-center rounded-full border border-slate-900/12 bg-slate-900/8 text-slate-900 dark:border-white/15 dark:bg-white/10 dark:text-slate-100">
                  <BookOpen className="size-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold tracking-tight text-slate-950 dark:text-slate-100">
                    Paper Explainer
                  </span>
                  <span className="hidden text-[11px] text-slate-600 sm:inline dark:text-slate-400">
                    {lang === 'zh' ? '交互式科研文献精讲库' : 'Interactive Research Paper Archive'}
                  </span>
                </span>
              </button>
            )}

            {collection?.chapters && (
              <div className="xl:hidden">
                <GlassDropdownMenu>
                  <GlassDropdownMenuTrigger aria-label={lang === 'zh' ? '合集目录' : 'Chapter menu'}>
                    <List />
                  </GlassDropdownMenuTrigger>
                  <GlassDropdownMenuContent align="start" className="dark:text-white">
                    <GlassDropdownMenuItem onSelect={() => onNavigate('/collections')}>
                      {lang === 'zh' ? '全部专题合集' : 'All collections'}
                    </GlassDropdownMenuItem>
                    <GlassDropdownMenuItem onSelect={() => onNavigate('/paper/' + collection.slug)}>
                      {lang === 'zh' ? '返回导读' : 'Reading guide'}
                    </GlassDropdownMenuItem>
                    {collection.chapters.map((chapter, i) => (
                      <GlassDropdownMenuItem key={chapter.id} onSelect={() => {
                        const hash = chapterHref(collection.slug, chapter.id)
                        if (window.location.hash === hash) document.getElementById(chapter.id)?.scrollIntoView()
                        else window.location.hash = hash
                      }}>
                        {i + 1} · {chapter.label[lang]}
                      </GlassDropdownMenuItem>
                    ))}
                  </GlassDropdownMenuContent>
                </GlassDropdownMenu>
              </div>
            )}
            {isPaperPage && (
              <a href="#/collections" className="hidden shrink-0 text-xs font-semibold text-teal-800 underline-offset-4 hover:underline sm:inline dark:text-teal-300">
                {lang === 'zh' ? '专题合集' : 'Collections'}
              </a>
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
