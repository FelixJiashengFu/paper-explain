import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { UNI_MACRO2_META, UNI_MACRO2_NAV_SECTIONS } from '../data/uniMacro2Data'
import { ArchitectureAttentionLabSection } from './ArchitectureAttentionLabSection'
import { EfficiencyAndBoundarySection } from './EfficiencyAndBoundarySection'
import { MdBenchmarkPhysicsSection } from './MdBenchmarkPhysicsSection'
import { ProvenanceAuditSection } from './ProvenanceAuditSection'
import { UniMacro2HeroSection } from './UniMacro2HeroSection'
import { VipeaSequenceLabSection } from './VipeaSequenceLabSection'

export function UniMacro2Page({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据 ${UNI_MACRO2_META.doi}（ChemRxiv v3 预印本，CC-BY 4.0，未经同行评审）构建双语交互精讲 · Stage-2 距离偏置注意力、70→38→36 八聚体组合与 Fig. 2b 路径、IPEA-xTB 校准、MD 物理公式及全部 7 张基准表均在浏览器端实时核验，未附 SI 表图均已显式标注。`
      : `Bilingual interactive walkthrough built from ${UNI_MACRO2_META.doi} (ChemRxiv v3 preprint, CC-BY 4.0) · Stage-2 distance-biased attention, 70→38→36 octamer combinatorics, IPEA-xTB calibration, MD physics equations, and all 7 benchmark tables are verified live in the browser; unattached SI items are explicitly flagged.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={UNI_MACRO2_NAV_SECTIONS}
      ariaLabel="Uni-Macro2 paper sections"
      footer={footer}
    >
      <UniMacro2HeroSection lang={lang} isDark={isDark} />
      <ArchitectureAttentionLabSection lang={lang} isDark={isDark} />
      <VipeaSequenceLabSection lang={lang} isDark={isDark} />
      <MdBenchmarkPhysicsSection lang={lang} isDark={isDark} />
      <EfficiencyAndBoundarySection lang={lang} isDark={isDark} />
      <ProvenanceAuditSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default UniMacro2Page
