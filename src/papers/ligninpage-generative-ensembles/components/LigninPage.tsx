import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { LIGNIN_META, LIGNIN_NAV_SECTIONS } from '../data/ligninData'
import { ChemicalSpaceMdSection } from './ChemicalSpaceMdSection'
import { FeedstockTransferSection } from './FeedstockTransferSection'
import { LigninDescriptorsSection } from './LigninDescriptorsSection'
import { LigninEndMatterSection } from './LigninEndMatterSection'
import { LigninHeroSection } from './LigninHeroSection'
import { LigninPriorDiversitySection } from './LigninPriorDiversitySection'
import { LigninWhySection } from './LigninWhySection'
import { PopulationRewardLab } from './PopulationRewardLab'

export function LigninPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `原论文遵循 ${LIGNIN_META.license} 许可公开（${LIGNIN_META.doi}）· 群体奖励实验室与 Tanimoto 计算在浏览器中实时运行；数值逐条对照原文 Table 1 / Table 2。`
      : `Original paper licensed ${LIGNIN_META.license} (${LIGNIN_META.doi}) · The population reward lab and Tanimoto widget run live in the browser; numbers are verified against Tables 1–2.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={LIGNIN_NAV_SECTIONS}
      ariaLabel="LigninPAGE sections"
      footer={footer}
    >
      <LigninHeroSection lang={lang} isDark={isDark} />
      <LigninWhySection lang={lang} isDark={isDark} />
      <LigninDescriptorsSection lang={lang} isDark={isDark} />
      <PopulationRewardLab lang={lang} isDark={isDark} />
      <LigninPriorDiversitySection lang={lang} isDark={isDark} />
      <FeedstockTransferSection lang={lang} isDark={isDark} />
      <ChemicalSpaceMdSection lang={lang} isDark={isDark} />
      <LigninEndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}
