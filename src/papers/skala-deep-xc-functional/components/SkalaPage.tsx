import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { SKALA_META, SKALA_NAV_SECTIONS } from '../data/skalaData'
import { ArchitectureWalkthroughSection } from './ArchitectureWalkthroughSection'
import { BenchmarksExplorerSection } from './BenchmarksExplorerSection'
import { NonLocalKernelLab } from './NonLocalKernelLab'
import { ScalingAndScfSection } from './ScalingAndScfSection'
import { SkalaEndMatterSection } from './SkalaEndMatterSection'
import { SkalaHeroSection } from './SkalaHeroSection'
import { TrainingProtocolLab } from './TrainingProtocolLab'

export function SkalaPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${SKALA_META.doi}（2026-04-21，微软研究院 AI4Science；代码 MIT 许可开源）构建 · 所有公式、实时实验室与 Table 1–6 / Extended Data Fig. 5–10 数值均严格对照原文 55 页 PDF 核验，未公开数据集细节与单点缺失原始耗时均显式标明边界。`
      : `Built from ${SKALA_META.doi} (21 Apr 2026, Microsoft Research AI for Science; inference code MIT-licensed) · All equations, live labs, and Tables 1–6 / Extended Data Figs. 5–10 are verified against the 55-page manuscript; unreleased MSR-ACC subsets and unprinted raw per-molecule timings are explicitly marked.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={SKALA_NAV_SECTIONS}
      ariaLabel="Skala deep XC functional sections"
      footer={footer}
    >
      <SkalaHeroSection lang={lang} isDark={isDark} />
      <ArchitectureWalkthroughSection lang={lang} isDark={isDark} />
      <NonLocalKernelLab lang={lang} isDark={isDark} />
      <TrainingProtocolLab lang={lang} isDark={isDark} />
      <BenchmarksExplorerSection lang={lang} isDark={isDark} />
      <ScalingAndScfSection lang={lang} isDark={isDark} />
      <SkalaEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default SkalaPage
