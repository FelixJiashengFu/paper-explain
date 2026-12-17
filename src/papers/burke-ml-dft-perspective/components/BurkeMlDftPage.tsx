import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { BURKE_META, BURKE_NAV_SECTIONS } from '../data/mldftData'
import { BenchmarksAndRoadmapSection } from './BenchmarksAndRoadmapSection'
import { BurkeEndMatterSection } from './BurkeEndMatterSection'
import { BurkeHeroSection } from './BurkeHeroSection'
import { ConstraintsAndKsLab } from './ConstraintsAndKsLab'
import { ErrorDecompositionLab } from './ErrorDecompositionLab'
import { FoundationsAndMlPathsSection } from './FoundationsAndMlPathsSection'

export function BurkeMlDftPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${BURKE_META.doi}（2025-03-03，Akashi, Sogal & Burke）构建 · 全文 36 条公式、Table 1–2 与 154 篇文献脉络均对照 46 页 PDF 核验；实验室 1–2 运行自洽纯前端物理模型，后续 Skala-1.1 互参已作显式边界声明。`
      : `Built from ${BURKE_META.doi} (3 Mar 2025, Akashi, Sogal & Burke) · All 36 equations, Tables 1–2, and 154 references verified against the 46-page manuscript; interactive labs execute live browser physics models, and external post-2025 Skala-1.1 notes are explicitly marked.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={BURKE_NAV_SECTIONS}
      ariaLabel="ML in DFT perspective sections"
      footer={footer}
    >
      <BurkeHeroSection lang={lang} isDark={isDark} />
      <FoundationsAndMlPathsSection lang={lang} isDark={isDark} />
      <ErrorDecompositionLab lang={lang} isDark={isDark} />
      <ConstraintsAndKsLab lang={lang} isDark={isDark} />
      <BenchmarksAndRoadmapSection lang={lang} isDark={isDark} />
      <BurkeEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default BurkeMlDftPage
