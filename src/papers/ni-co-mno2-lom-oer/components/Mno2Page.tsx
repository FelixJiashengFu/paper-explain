import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { MNO2_META, MNO2_NAV_SECTIONS } from '../data/mno2Data'
import { DefectLab } from './DefectLab'
import { MechanismSection } from './MechanismSection'
import { Mno2EndMatterSection } from './Mno2EndMatterSection'
import { Mno2HeroSection } from './Mno2HeroSection'
import { VolcanoLab } from './VolcanoLab'

export function Mno2Page({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `原论文遵循 ${MNO2_META.license} 许可公开（${MNO2_META.doi}，预印本未经同行评审）· 火山图阶梯与 AOS 滑杆在浏览器中实时运行；Table 1–4 与 DFT 过电位逐条对照原文核验，SI 细节标注未核验。`
      : `Original paper licensed ${MNO2_META.license} (${MNO2_META.doi}, preprint not peer reviewed) · The volcano ladder and AOS slider run live in the browser; Tables 1–4 and DFT overpotentials are verified against the manuscript, with SI details flagged unverified.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={MNO2_NAV_SECTIONS}
      ariaLabel="Ni Co MnO2 OER sections"
      footer={footer}
    >
      <Mno2HeroSection lang={lang} isDark={isDark} />
      <MechanismSection lang={lang} isDark={isDark} />
      <VolcanoLab lang={lang} isDark={isDark} />
      <DefectLab lang={lang} isDark={isDark} />
      <Mno2EndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}
