import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { DM21_META, DM21_NAV_SECTIONS } from '../data/dm21Data'
import { ArchitectureLab } from './ArchitectureLab'
import { BenchmarkLab } from './BenchmarkLab'
import { Dm21EndMatterSection } from './Dm21EndMatterSection'
import { Dm21HeroSection } from './Dm21HeroSection'
import { FractionalLab } from './FractionalLab'
import { StretchingLab } from './StretchingLab'

export function Dm21Page({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `原论文：Kirkpatrick et al., Science 374(6573), 1385–1389 (2021), DOI ${DM21_META.doi} · DM21 代码 Apache-2.0（Zenodo ${DM21_META.codeDoi}）· 曲线模拟器与两站点/两能级模型在浏览器中实时运行，全部表格逐格对照原文与 SI 核验；原文内部不一致与教学重构均在 06 节逐条标注。`
      : `Original paper: Kirkpatrick et al., Science 374(6573), 1385–1389 (2021), DOI ${DM21_META.doi} · DM21 code Apache-2.0 (Zenodo ${DM21_META.codeDoi}) · Curve simulators and the two-site / two-level models run live in the browser; all tables are checked cell by cell against the paper and SI, with internal inconsistencies and teaching reconstructions flagged in §06.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={DM21_NAV_SECTIONS}
      ariaLabel="DM21 fractional electron functional sections"
      footer={footer}
    >
      <Dm21HeroSection lang={lang} isDark={isDark} />
      <FractionalLab lang={lang} isDark={isDark} />
      <StretchingLab lang={lang} isDark={isDark} />
      <ArchitectureLab lang={lang} isDark={isDark} />
      <BenchmarkLab lang={lang} isDark={isDark} />
      <Dm21EndMatterSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}
