import { useEffect, useState } from 'react'
import { AtmosphericBackdrop } from '@/components/AtmosphericBackdrop'
import { CollectionHub } from '@/components/CollectionHub'
import { TopGlassNav } from '@/components/TopGlassNav'
import { PAPER_CATALOG, type Lang } from '@/data/papers'
import { BinaryNucleationPage } from '@/papers/binary-nucleation-circuit/components/BinaryNucleationPage'
import { MedLeanPage } from '@/papers/medlean-safety-world-model/components/MedLeanPage'
import { RaxDtPage } from '@/papers/rax-dt-docking/components/RaxDtPage'

function readRouteFromHash(): string {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash || !hash.startsWith('/')) return '/'
  return hash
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

      {activePaper?.slug === 'medlean-safety-world-model' ? (
        <MedLeanPage lang={lang} isDark={isDark} />
      ) : activePaper?.slug === 'binary-nucleation-circuit' ? (
        <BinaryNucleationPage lang={lang} isDark={isDark} />
      ) : activePaper?.slug === 'rax-dt-docking' ? (
        <RaxDtPage lang={lang} isDark={isDark} />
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
