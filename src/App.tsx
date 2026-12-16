import { Suspense, lazy, useEffect, useState, type ComponentType, type LazyExoticComponent } from 'react'
import { AtmosphericBackdrop } from '@/components/AtmosphericBackdrop'
import { CollectionHub } from '@/components/CollectionHub'
import { TopGlassNav } from '@/components/TopGlassNav'
import { GlassCard } from '@/components/liquid-glass'
import { PAPER_CATALOG, PAPER_MODULES, type Lang, type PaperPageProps } from '@/data/papers'

const LAZY_PAPER_PAGES = new Map<string, LazyExoticComponent<ComponentType<PaperPageProps>>>(
  PAPER_MODULES.map((mod) => [mod.meta.slug, lazy(mod.loadPage)]),
)

function readRouteFromHash(): string {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash || !hash.startsWith('/')) return '/'
  return hash
}

function PaperLoadingFallback({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 pb-24 sm:px-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-8 text-center">
        <p className="font-mono-tech text-xs tracking-wider text-slate-600 uppercase dark:text-slate-300">
          {lang === 'zh' ? '正在载入交互式精讲工作台…' : 'Loading interactive paper workbench…'}
        </p>
      </GlassCard>
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('pe_lang')
    return saved === 'en' ? 'en' : 'zh'
  })

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('pe_theme')
    if (saved === 'dark') return true
    if (saved === 'light') return false
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  })

  const [route, setRoute] = useState<string>(() => readRouteFromHash())

  useEffect(() => {
    localStorage.setItem('pe_lang', lang)
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [lang])

  useEffect(() => {
    localStorage.setItem('pe_theme', isDark ? 'dark' : 'light')
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      root.setAttribute('data-theme', 'dark')
    } else {
      root.classList.remove('dark')
      root.setAttribute('data-theme', 'light')
    }
  }, [isDark])

  useEffect(() => {
    const onHash = () => setRoute(readRouteFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (path: string) => {
    window.location.hash = `#${path}`
    setRoute(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const activePaper = route.startsWith('/paper/')
    ? PAPER_CATALOG.find((p) => `/paper/${p.slug}` === route)
    : undefined

  useEffect(() => {
    if (activePaper) {
      document.title = `${activePaper.title[lang]} · Paper Explainer`
    } else {
      document.title =
        lang === 'zh'
          ? 'Paper Explainer · 交互式论文精讲馆'
          : 'Paper Explainer · Interactive Scientific Paper Archive'
    }
  }, [activePaper, lang])

  const ActivePaperComponent = activePaper ? LAZY_PAPER_PAGES.get(activePaper.slug) : undefined

  return (
    <div className="relative min-h-screen">
      <AtmosphericBackdrop isDark={isDark} />

      <TopGlassNav
        lang={lang}
        onLangChange={setLang}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        route={route}
        onNavigate={navigate}
        paperShortTitle={activePaper ? activePaper.title[lang] : undefined}
      />

      {ActivePaperComponent ? (
        <Suspense fallback={<PaperLoadingFallback lang={lang} isDark={isDark} />}>
          <ActivePaperComponent lang={lang} isDark={isDark} />
        </Suspense>
      ) : (
        <CollectionHub
          lang={lang}
          isDark={isDark}
          onOpenPaper={(slug) => navigate(`/paper/${slug}`)}
        />
      )}
    </div>
  )
}

export default App
