import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { METADESIGN_DOI, METADESIGN_NAV_SECTIONS } from '../data/metadesignData'
import { CircuitsAndGraphsLab } from './CircuitsAndGraphsLab'
import { OpticsMetaLab } from './OpticsMetaLab'
import { HeroAndOverview, ScalingAndFidelitySection } from './OverviewAndCost'
import { PipelineSection } from './PipelineSection'
import { AuditAndLimitsSection, ResultsSection } from './ResultsAndAudit'

export function MetadesignPage({ lang, isDark }: PaperPageProps) {
  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={METADESIGN_NAV_SECTIONS}
      ariaLabel={lang === 'zh' ? 'Meta-design 章节导览' : 'Meta-design paper sections'}
      footer={
        lang === 'zh'
          ? `依据 Nature Machine Intelligence 8, 148–157 (2026) · DOI ${METADESIGN_DOI}、官方补充信息 SI 与 artificial-scientist-lab/metadesign 仓库构建；所有量子态模拟、保真度与参数核算均在浏览器内独立复算。`
          : `Built from Nature Machine Intelligence 8, 148–157 (2026) · DOI ${METADESIGN_DOI}, Supplementary Information, and artificial-scientist-lab/metadesign. All quantum simulations, fidelities, and audits run live in-browser.`
      }
    >
      <HeroAndOverview lang={lang} isDark={isDark} />
      <ScalingAndFidelitySection lang={lang} isDark={isDark} />
      <PipelineSection lang={lang} isDark={isDark} />
      <OpticsMetaLab lang={lang} isDark={isDark} />
      <CircuitsAndGraphsLab lang={lang} isDark={isDark} />
      <ResultsSection lang={lang} isDark={isDark} />
      <AuditAndLimitsSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default MetadesignPage
