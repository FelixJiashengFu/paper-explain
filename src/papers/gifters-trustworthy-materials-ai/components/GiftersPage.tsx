import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { GIFTERS_META, GIFTERS_NAV_SECTIONS } from '../data/giftersData'
import { CaseStudiesSection } from './CaseStudiesSection'
import { CrossDomainAndTaylorSection } from './CrossDomainAndTaylorSection'
import { GiftersFrameworkSection } from './GiftersFrameworkSection'
import { GiftersHeroSection } from './GiftersHeroSection'
import { LiteratureAuditLabSection } from './LiteratureAuditLabSection'
import { RoadmapAndAuditSection } from './RoadmapAndAuditSection'
import { UqCalibrationLabSection } from './UqCalibrationLabSection'

export function GiftersPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据 ${GIFTERS_META.doi}（Nature Computational Science · 2026-12-18）构建双语交互精讲 · 所有统计检验（U=523, OR=0.06/4.5, 32→2/63）与 Fig. 5 表格均对照 15 页原文逐项核验；SI 未附内容已显式标记为“不可核实”。`
      : `Bilingual interactive walkthrough built from ${GIFTERS_META.doi} (Nature Computational Science, 2026-12-18) · All headline statistics (U=523, OR=0.06/4.5, 32→2/63) and Fig. 5 tables are verified verbatim against the 15-page PDF; unattached SI items are explicitly marked unverified.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={GIFTERS_NAV_SECTIONS}
      ariaLabel="GIFTERS paper sections"
      footer={footer}
    >
      <GiftersHeroSection lang={lang} isDark={isDark} />
      <GiftersFrameworkSection lang={lang} isDark={isDark} />
      <UqCalibrationLabSection lang={lang} isDark={isDark} />
      <CaseStudiesSection lang={lang} isDark={isDark} />
      <LiteratureAuditLabSection lang={lang} isDark={isDark} />
      <CrossDomainAndTaylorSection lang={lang} isDark={isDark} />
      <RoadmapAndAuditSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default GiftersPage
