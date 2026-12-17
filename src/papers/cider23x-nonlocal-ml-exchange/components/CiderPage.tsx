import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { CIDER_META, CIDER_NAV_SECTIONS } from '../data/ciderData'
import { BenchmarksAndSolidsSection } from './BenchmarksAndSolidsSection'
import { CiderEndMatterSection } from './CiderEndMatterSection'
import { CiderHeroSection } from './CiderHeroSection'
import { NonlocalDescriptorLab } from './NonlocalDescriptorLab'
import { SurrogateHybridAndGpLab } from './SurrogateHybridAndGpLab'
import { TheoryArchitectureSection } from './TheoryArchitectureSection'

export function CiderPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${CIDER_META.doi}v4（2024-08-19，Kyle Bystrom & Boris Kozinsky；代码托管于 mir-group/CiderPressLite）构建 · 所有公式、实时三维核积分与 Table I–VI / S1–S17 数值均严格对照 51 页 PDF 原文核验，Eq. (18) 归一化因子差异及未印刷柱图数值均已透明标明。`
      : `Built from ${CIDER_META.doi}v4 (19 Aug 2024, Kyle Bystrom & Boris Kozinsky; CiderPressLite) · All equations, live 3D quadrature labs, and Tables I–VI / S1–S17 values are verified against the 51-page manuscript, with Eq. (18) UEG normalization audit and unprinted figure bars explicitly documented.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={CIDER_NAV_SECTIONS}
      ariaLabel="CIDER23X nonlocal ML exchange sections"
      footer={footer}
    >
      <CiderHeroSection lang={lang} isDark={isDark} />
      <TheoryArchitectureSection lang={lang} isDark={isDark} />
      <NonlocalDescriptorLab lang={lang} isDark={isDark} />
      <SurrogateHybridAndGpLab lang={lang} isDark={isDark} />
      <BenchmarksAndSolidsSection lang={lang} isDark={isDark} />
      <CiderEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default CiderPage
