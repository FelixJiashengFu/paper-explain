import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/papers'
import { SCHUR_META, SCHUR_NAV_SECTIONS } from '../data/schurCaspt2Data'
import { SchurAnatomySection } from './SchurAnatomySection'
import { SchurBenchmarksSection } from './SchurBenchmarksSection'
import { SchurHDirectSection } from './SchurHDirectSection'
import { SchurHeroSection } from './SchurHeroSection'
import { SchurMathLabSection } from './SchurMathLabSection'
import { SchurOutlookSection } from './SchurOutlookSection'

export function SchurCaspt2Page({ lang, isDark }: PaperPageProps) {
  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={SCHUR_NAV_SECTIONS}
      ariaLabel={lang === 'zh' ? 'Schur 补 CASPT2 精讲章节' : 'Schur CASPT2 paper sections'}
      footer={
        lang === 'zh'
          ? `依据 ChemRxiv 预印本 (${SCHUR_META.doi}) 构建交互式精讲 · 所有 Tables 1–3 与基准均对照原文核实，在线求解器为基于 Eqs. (2)–(6) 的前端独立数值验证。`
          : `Interactive walkthrough built from ${SCHUR_META.doi} · Tables 1–3 and benchmarks match the manuscript verbatim; the live solver independently verifies Eqs. (2)–(6) in the browser.`
      }
    >
      <SchurHeroSection lang={lang} isDark={isDark} />
      <SchurAnatomySection lang={lang} isDark={isDark} />
      <SchurMathLabSection lang={lang} isDark={isDark} />
      <SchurHDirectSection lang={lang} isDark={isDark} />
      <SchurBenchmarksSection lang={lang} isDark={isDark} />
      <SchurOutlookSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default SchurCaspt2Page
