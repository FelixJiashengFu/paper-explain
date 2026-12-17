import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { FSPIN_META, FSPIN_NAV_SECTIONS } from '../data/fspinData'
import { BoronSection } from './BoronSection'
import { FunctionalZooSection } from './FunctionalZooSection'
import { H2LabSection } from './H2LabSection'
import { HeroSection } from './HeroSection'
import { LineageSection } from './LineageSection'
import { MultiBondSection } from './MultiBondSection'
import { ReferenceSection } from './ReferenceSection'
import { SceSection } from './SceSection'
import { VariationalSection } from './VariationalSection'

export function FspinPage({ lang, isDark }: PaperPageProps) {
  const footer =
    lang === 'zh'
      ? `原论文：${FSPIN_META.journal}（${FSPIN_META.doi}；预印本 ${FSPIN_META.arxiv}）· ${FSPIN_META.license} · 分数自旋态构造器、H₂ 解离实验室、多键解离实验室、SCE 仪表盘、B 原子简并实验室、变分原理实验室与泛函图鉴均在浏览器中实时运行；Fig. 1–4 曲线由 arXiv PDF 300 dpi 渲染后数字化，正文数值逐条对照核验（见第 09 节）。`
      : `Original paper: ${FSPIN_META.journal} (${FSPIN_META.doi}; preprint ${FSPIN_META.arxiv}) · ${FSPIN_META.license} · The fractional-spin builder, H₂ dissociation lab, multiple-bond lab, SCE dashboard, B-atom degeneracy lab, variational-principle lab and functional zoo all run live in the browser; Figs. 1–4 curves were digitised from the arXiv PDF rendered at 300 dpi and every textual number is verified in Section 09.`

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={FSPIN_NAV_SECTIONS}
      ariaLabel="Fractional spins and static correlation error sections"
      footer={footer}
    >
      <HeroSection lang={lang} isDark={isDark} />
      <LineageSection lang={lang} isDark={isDark} />
      <H2LabSection lang={lang} isDark={isDark} />
      <MultiBondSection lang={lang} isDark={isDark} />
      <SceSection lang={lang} isDark={isDark} />
      <BoronSection lang={lang} isDark={isDark} />
      <VariationalSection lang={lang} isDark={isDark} />
      <FunctionalZooSection lang={lang} isDark={isDark} />
      <ReferenceSection lang={lang} isDark={isDark} />
    </PaperWalkthroughShell>
  )
}
