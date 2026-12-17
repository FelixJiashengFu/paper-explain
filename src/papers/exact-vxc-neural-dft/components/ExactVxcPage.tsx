import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { VXC_META, VXC_NAV_SECTIONS } from '../data/vxcData'
import { VxcBenchmarksSection } from './VxcBenchmarksSection'
import { VxcEndMatterSection } from './VxcEndMatterSection'
import { VxcEnhancementLab } from './VxcEnhancementLab'
import { VxcHeroSection } from './VxcHeroSection'
import { VxcPotentialLab } from './VxcPotentialLab'
import { VxcTheorySection } from './VxcTheorySection'

export function ExactVxcPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据原文献 ${VXC_META.doi}（${VXC_META.date}，密歇根大学 Kanungo 等）构建 · 所有公式、Table 1 及 Figs. 5b–7 数值均严格对照 27 页 PDF 原文核验；外部权重及未印刷的 Table 1 单位与超参 c 均已显式声明边界。`
      : `Built from ${VXC_META.doi} (${VXC_META.date}, Univ. of Michigan) · Equations, Table 1, and Figs. 5b–7 values verified against the 27-page PDF; unprinted Table 1 unit, loss weight c, and external GitHub MLP weights are explicitly noted.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={VXC_NAV_SECTIONS}
      ariaLabel="Exact v_xc neural DFT sections"
      footer={footer}
    >
      <VxcHeroSection lang={lang} isDark={isDark} />
      <VxcTheorySection lang={lang} isDark={isDark} />
      <VxcPotentialLab lang={lang} isDark={isDark} />
      <VxcEnhancementLab lang={lang} isDark={isDark} />
      <VxcBenchmarksSection lang={lang} isDark={isDark} />
      <VxcEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default ExactVxcPage
