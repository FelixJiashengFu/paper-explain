import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { GENICE_META, GENICE_NAV_SECTIONS } from '../data/geniceData'
import { ArchitectureSection } from './ArchitectureSection'
import { CapabilitiesSection } from './CapabilitiesSection'
import { DefectsSection } from './DefectsSection'
import { GenIce3HeroSection } from './GenIce3HeroSection'
import { IceRulesSection } from './IceRulesSection'
import { InterfacesSection } from './InterfacesSection'
import { PolarizationSection } from './PolarizationSection'
import { ReferenceSection } from './ReferenceSection'

export function GenIce3Page({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `原论文遵循 ${GENICE_META.license} 许可公开（${GENICE_META.doi}，预印本未经同行评审）· 环面方冰、响应式依赖、缺陷账本、欧拉计数与 CLI 构建器均在浏览器中实时运行；原文数值（3.37 / 3.4、25×、3456、6251）逐条对照核验。`
      : `Original paper licensed ${GENICE_META.license} (${GENICE_META.doi}, preprint not peer reviewed) · The torus square-ice lab, reactive DAG, defect ledger, Euler counter and CLI builder all run live in the browser; paper numbers (3.37 / 3.4, 25×, 3456, 6251) are verified against the manuscript.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={GENICE_NAV_SECTIONS}
      ariaLabel="GenIce3 sections"
      footer={footer}
    >
      <GenIce3HeroSection lang={lang} isDark={isDark} />
      <IceRulesSection lang={lang} isDark={isDark} />
      <ArchitectureSection lang={lang} isDark={isDark} />
      <PolarizationSection lang={lang} isDark={isDark} />
      <DefectsSection lang={lang} isDark={isDark} />
      <CapabilitiesSection lang={lang} isDark={isDark} />
      <InterfacesSection lang={lang} isDark={isDark} />
      <ReferenceSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}
