import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41586-026-11288-8'
export const meta: PaperCatalogItem = {
  slug: 'nbp-semimetal-nanoribbons',
  category: 'nanoelectronics',
  categoryLabel: { zh: '纳米电子与芯片互连', en: 'Nanoelectronics & Interconnects' },
  categoryShortLabel: { zh: '纳米电子', en: 'Nanoelectronics' },
  badge: 'NbP',
  date: '2026-11-25',
  addedAt: '2026-12-28T04:00:00Z',
  venue: 'Nature 659, 979–986',
  license: '© Springer Nature',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '比铜更细却更导电：NbP 纳米带能否改写芯片互连？',
    en: 'Narrower yet more conductive: can NbP nanoribbons replace copper interconnects?',
  },
  originalTitle: 'Unconventional resistivity reduction in NbP semimetal nanoribbons',
  authors:
    'Haotian Su, Sauviz Alaei, Áshildur Friðriksdóttir, Sydney Fultz-Waters, Hyeonhu Bae, Xiangjin Wu, Yufei Zhao, Donglai Zhong, Tara Peña, Matthew J. Hurley, Yujun Deng, Sandesh Kalantre, Andrew J. Barnum, Gregory Pitner, Sam Vaziri, Xinyu Bao, Zhi-Xun Shen, David Goldhaber-Gordon, Paul C. McIntyre, Shan X. Wang, Aaron Sharpe, Yuri Suzuki, Binghai Yan & Eric Pop',
  affiliation: {
    zh: '斯坦福大学 · SLAC 国家加速器实验室 · 宾夕法尼亚州立大学 · 魏茨曼科学研究所 · 台积电',
    en: 'Stanford University · SLAC National Accelerator Laboratory · Penn State University · Weizmann Institute of Science · TSMC',
  },
  summary: {
    zh: 'NbP 是拓扑半金属。做成纳米带后，最窄仅 5–6 nm 宽、约 1.5 nm 厚，电阻率却随带宽变窄反而下降，与铜在纳米尺度相反，且室温下即有效。研究报道把原因归于表面/边缘传导占比上升与自旋–动量锁定抑制背散射。本页用双通道与 Fuchs–Sondheimer 模型做说明性对照。',
    en: 'NbP is a topological semimetal. Shaped into nanoribbons as narrow as 5–6 nm and about 1.5 nm thick, it shows a resistivity that falls as the ribbon narrows — the opposite of copper at the nanoscale — and the effect works at room temperature. The authors link this to a growing share of surface and edge conduction, involving spin–momentum locking that suppresses backscattering. This page contrasts copper and NbP with illustrative two-channel and Fuchs–Sondheimer calculations, and asks how far the result is from real chip interconnects.',
  },
  highlights: {
    zh: [
      '拖动宽度滑块，对照铜与 NbP 归一到体相后的电阻率曲线',
      '调节边缘电导比 r，看 6 / 20 / 100 nm 纳米带的边缘导电占比如何变化',
      '比较截面积与表面积体积比随宽度缩小而变化的幅度',
    ],
    en: [
      'Drag the width slider to compare bulk-normalised resistivity curves for copper and NbP',
      'Vary the edge conductivity ratio r and watch the edge-conduction share at 6, 20 and 100 nm',
      'Compare how cross-section area and surface-to-volume ratio change as the ribbon narrows',
    ],
  },
  metrics: [
    ['5–6 nm', '最窄纳米带宽度', 'Narrowest nanoribbon width'],
    ['~1.5 nm', '纳米带厚度', 'Nanoribbon thickness'],
    ['300 K', '室温下即有效', 'Works at room temperature'],
    ['100 km', '单颗芯片铜互连总长', 'Copper interconnect length per chip'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const fullText = 'https://www.nature.com/articles/s41586-026-11288-8'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'mechanism', label: { zh: '为什么变窄反而更导电？', en: 'Why narrower conducts better' } },
  { id: 'model', label: { zh: '宽度旋钮：两条电阻率曲线', en: 'A width dial for two resistivity curves' } },
  { id: 'compare', label: { zh: '边缘占比与几何尺度', en: 'Edge share and geometry' } },
  { id: 'limits', label: { zh: '从 Nature 论文到互连产线', en: 'From a Nature paper to interconnects' } },
]

export const bibtex = `@article{Su2026NbP,
  author = {Su, Haotian and Alaei, Sauviz and Fri{\\dh}riksd{\\'o}ttir, {\\'A}shildur and Fultz-Waters, Sydney and Bae, Hyeonhu and Wu, Xiangjin and Zhao, Yufei and Zhong, Donglai and Pe{\\~n}a, Tara and Hurley, Matthew J. and Deng, Yujun and Kalantre, Sandesh and Barnum, Andrew J. and Pitner, Gregory and Vaziri, Sam and Bao, Xinyu and Shen, Zhi-Xun and Goldhaber-Gordon, David and McIntyre, Paul C. and Wang, Shan X. and Sharpe, Aaron and Suzuki, Yuri and Yan, Binghai and Pop, Eric},
  title = {Unconventional resistivity reduction in {NbP} semimetal nanoribbons},
  journal = {Nature},
  volume = {659},
  pages = {979--986},
  year = {2026},
  doi = {10.1038/s41586-026-11288-8}
}`
