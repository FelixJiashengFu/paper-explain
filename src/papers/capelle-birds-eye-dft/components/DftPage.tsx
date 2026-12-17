import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { DFT_META, DFT_NAV_SECTIONS } from '../data/dftData'
import { DftHeroSection } from './DftHeroSection'
import { EigenvaluesGapLab } from './EigenvaluesGapLab'
import { ExtensionsEndMatterSection } from './ExtensionsEndMatterSection'
import { FunctionalsLab } from './FunctionalsLab'
import { HohenbergKohnSection } from './HohenbergKohnSection'
import { KohnShamScfLab } from './KohnShamScfLab'

export function DftPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${DFT_META.doi}（69 页全篇核查）构建交互式精讲 · 1D Kohn–Sham 求解器、PZ81 约束检验与 Ar Table 1 分析在浏览器实时运行。`
      : `Interactive walkthrough built from ${DFT_META.doi} (full 69-page verification) · Live 1D Kohn–Sham SCF, PZ81 exact-constraint checks, and Argon Table 1 analyzer run in-browser.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={DFT_NAV_SECTIONS}
      ariaLabel="Capelle DFT walkthrough sections"
      footer={footer}
    >
      <DftHeroSection lang={lang} isDark={isDark} />
      <HohenbergKohnSection lang={lang} isDark={isDark} />
      <KohnShamScfLab lang={lang} isDark={isDark} />
      <EigenvaluesGapLab lang={lang} isDark={isDark} />
      <FunctionalsLab lang={lang} isDark={isDark} />
      <ExtensionsEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default DftPage
