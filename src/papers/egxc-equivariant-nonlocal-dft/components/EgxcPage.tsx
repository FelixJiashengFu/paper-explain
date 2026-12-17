import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { EGXC_META, EGXC_NAV_SECTIONS } from '../data/egxcData'
import { EgxcArchitectureSection } from './EgxcArchitectureSection'
import { EgxcBenchmarksSection } from './EgxcBenchmarksSection'
import { EgxcDiffScfLab } from './EgxcDiffScfLab'
import { EgxcEndMatterSection } from './EgxcEndMatterSection'
import { EgxcEquivarianceLab } from './EgxcEquivarianceLab'
import { EgxcHeroSection } from './EgxcHeroSection'

export function EgxcPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${EGXC_META.doi}（ICLR 2025 · 慕尼黑工业大学；arXiv v3 2025-05-16）构建 · 全文 25 页公式、Table 1–9、Figure 3 与 Figure 7 矢量耗时曲线均逐字核验，未披露超参数与印刷排版差异均已显式标出。`
      : `Built from ${EGXC_META.doi} (ICLR 2025 · Technical University of Munich · arXiv v3, 16 May 2025) · All equations, Tables 1–9, Fig. 3, and Fig. 7 vector curves are verified against the 25-page manuscript; undisclosed hyperparameters and minor print typos are explicitly noted.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={EGXC_NAV_SECTIONS}
      ariaLabel="EG-XC equivariant non-local functional sections"
      footer={footer}
    >
      <EgxcHeroSection lang={lang} isDark={isDark} />
      <EgxcArchitectureSection lang={lang} isDark={isDark} />
      <EgxcEquivarianceLab lang={lang} isDark={isDark} />
      <EgxcDiffScfLab lang={lang} isDark={isDark} />
      <EgxcBenchmarksSection lang={lang} isDark={isDark} />
      <EgxcEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default EgxcPage
