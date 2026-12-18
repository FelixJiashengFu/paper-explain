import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { EGMOF_META, EGMOF_NAV_SECTIONS } from '../data/egmofData'
import { ArchitectureSection } from './ArchitectureSection'
import { BenchmarkSection } from './BenchmarkSection'
import { DiffusionLabSection } from './DiffusionLabSection'
import { DiverseDatabasesSection } from './DiverseDatabasesSection'
import { EgmofHeroSection } from './EgmofHeroSection'
import { GuidedDecodingLabSection } from './GuidedDecodingLabSection'
import { ProvenanceAuditSection } from './ProvenanceAuditSection'

export function EgmofPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据 ${EGMOF_META.doi}（arXiv 预印本，未经同行评审）构建双语交互精讲 · 183→184 维描述符、1,885 词表、L_CE/L_combo、DDPM 调度、Fig. 7 轨迹误差与 WMSE 引导重排均在浏览器实时运算；图读近似值 (~) 与正文/图注差异均已显式标注。`
      : `Bilingual interactive walkthrough built from ${EGMOF_META.doi} (arXiv preprint) · Descriptor/vocab sums (183→184, 1,885), L_CE/L_combo, DDPM schedule, Fig. 7 errors, and WMSE beam=5 reranking run live in the browser; approximate plot readings (~) and discrepancies are explicitly audited.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={EGMOF_NAV_SECTIONS}
      ariaLabel="EGMOF paper sections"
      footer={footer}
    >
      <EgmofHeroSection lang={lang} isDark={isDark} />
      <ArchitectureSection lang={lang} isDark={isDark} />
      <DiffusionLabSection lang={lang} isDark={isDark} />
      <BenchmarkSection lang={lang} isDark={isDark} />
      <DiverseDatabasesSection lang={lang} isDark={isDark} />
      <GuidedDecodingLabSection lang={lang} isDark={isDark} />
      <ProvenanceAuditSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default EgmofPage
