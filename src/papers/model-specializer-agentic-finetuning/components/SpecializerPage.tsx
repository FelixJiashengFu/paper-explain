import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { SPECIALIZER_META, SPECIALIZER_NAV_SECTIONS } from '../data/specializerData'
import { ArchitectureGateSection } from './ArchitectureGateSection'
import { AuditLedgerSection } from './AuditLedgerSection'
import { AuditorAblationSection } from './AuditorAblationSection'
import { BenchmarkDatasetsSection } from './BenchmarkDatasetsSection'
import { RubricLabSection } from './RubricLabSection'
import { SpecializerHeroSection } from './SpecializerHeroSection'
import { SweepSection } from './SweepSection'

export function SpecializerPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `依据 ${SPECIALIZER_META.doi}（Google · 2026-12-17 · 非发布产品）构建双语交互精讲 · 全部表格数值（Table 1–6 / Fig. 4–7）、MPQ-1/MPQ-2 规则与 8 阶段状态门控均逐字核验并在浏览器实时运行。`
      : `Bilingual interactive walkthrough built from ${SPECIALIZER_META.doi} (Google, 2026-12-17; research prototype) · Tables 1–6, Figs. 4–7, MPQ-1/2 rules, and 8-stage gates are verified verbatim and run live in the browser.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={SPECIALIZER_NAV_SECTIONS}
      ariaLabel="Model Specializer sections"
      footer={footer}
    >
      <SpecializerHeroSection lang={lang} isDark={isDark} />
      <ArchitectureGateSection lang={lang} isDark={isDark} />
      <RubricLabSection lang={lang} isDark={isDark} />
      <AuditorAblationSection lang={lang} isDark={isDark} />
      <BenchmarkDatasetsSection lang={lang} isDark={isDark} />
      <SweepSection lang={lang} isDark={isDark} />
      <AuditLedgerSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}

export default SpecializerPage
