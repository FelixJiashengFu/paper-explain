import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { TAE25_META, TAE25_NAV_SECTIONS } from '../data/tae25Data'
import { CoverageAndBenchmarksSection } from './CoverageAndBenchmarksSection'
import { PipelineAndFilteringSection } from './PipelineAndFilteringSection'
import { ScreeningAndGraphLab } from './ScreeningAndGraphLab'
import { Tae25EndMatterSection } from './Tae25EndMatterSection'
import { Tae25HeroSection } from './Tae25HeroSection'
import { W1F12ExtrapolationLab } from './W1F12ExtrapolationLab'

export function Tae25Page({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${TAE25_META.doi}（v5，2026-02-16，微软研究院 AI4Science；数据集 Zenodo CDLA Permissive 2.0）构建 · 所有方程、数量统计、Table 1、Fig. 4c/5/6 细节均逐页核对原 14 页 PDF，原文印刷差异与未印原始分子表均已显式标注。`
      : `Built from ${TAE25_META.doi} (v5, 16 Feb 2026, Microsoft Research AI for Science; Zenodo CDLA Permissive 2.0) · All equations, dataset counts, Table 1, and Figs. 4c/5/6 details are verified against the 14-page manuscript with explicit provenance and errata notes.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={TAE25_NAV_SECTIONS}
      ariaLabel="MSR-ACC/TAE25 dataset sections"
      footer={footer}
    >
      <Tae25HeroSection lang={lang} isDark={isDark} />
      <PipelineAndFilteringSection lang={lang} isDark={isDark} />
      <W1F12ExtrapolationLab lang={lang} isDark={isDark} />
      <ScreeningAndGraphLab lang={lang} isDark={isDark} />
      <CoverageAndBenchmarksSection lang={lang} isDark={isDark} />
      <Tae25EndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default Tae25Page
