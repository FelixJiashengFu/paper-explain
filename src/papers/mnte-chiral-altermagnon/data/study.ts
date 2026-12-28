import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1126/science.adv3196'
export const meta: PaperCatalogItem = {
  slug: 'mnte-chiral-altermagnon',
  category: 'magnetism',
  categoryLabel: { zh: '磁性与自旋电子', en: 'Magnetism & Spintronics' },
  categoryShortLabel: { zh: '磁性', en: 'Magnetism' },
  badge: 'MnTe',
  date: '2026-10-29',
  addedAt: '2026-12-28T04:25:00Z',
  venue: 'Science 394, 541–543',
  license: '© AAAS',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '铁磁、反铁磁之外，MnTe 里的“第三种磁性”怎样被 X 射线看见？',
    en: 'Beyond ferro- and antiferromagnetism: how X-rays see a third kind of magnetism in MnTe',
  },
  originalTitle: 'Chiral altermagnon in MnTe',
  authors:
    'Daniel Jost, Resham Babu Regmi, Eder G. Lomeli, Samuel Sahel-Schackis, Monika Scheufele, Marcel Neuhaus, Rachel Nickel, Flora Yakhou, Kurt Kummer, Nicholas B. Brookes, Lingjia Shen, Georgi L. Dakovski, Nirmal J. Ghimire, Stephan Geprägs & Matthias F. Kling',
  affiliation: {
    zh: 'SLAC 国家加速器实验室 · 斯坦福材料与能源科学研究所 · 欧洲同步辐射装置（ESRF）· 等',
    en: 'SLAC National Accelerator Laboratory · SIMES, Stanford · ESRF · and collaborators',
  },
  summary: {
    zh: '近 90 年来磁性只分铁磁与反铁磁两类。交替磁性（altermagnetism）是第三类：自旋交替、净磁化为零，却能产生自旋极化电流。本文在 ESRF 用圆偏振 X 射线照射曾被当作普通反铁磁体的 MnTe，看到左右偏振散射不同的手性信号，2024 年首测、2025 年初复现。本页拆解其动量劈裂与统计误差。',
    en: 'For nearly 90 years magnetism has come in two kinds, ferromagnetism and antiferromagnetism. Altermagnetism, named in 2022, is a third: spins alternate up and down with zero net magnetization, yet rotated crystal environments let it carry spin-polarized currents. Here circularly polarized X-rays at ESRF shine on MnTe, long treated as an ordinary antiferromagnet, and left- and right-handed light scatter differently. First measured in 2024 and repeated in early 2025, the chiral signature is the evidence. This page unpacks the momentum-dependent splitting and the statistics behind it.',
  },
  highlights: {
    zh: [
      '切换铁磁 / 反铁磁 / 交替磁，看劈裂随动量方向怎样变',
      '调节手性不对称与单点误差，算平均多少个点才分得清左右偏振',
      '对照 2024 与 2025 两次独立测量的读数',
    ],
    en: [
      'Switch among ferro-, antiferro- and altermagnetism to see how the splitting varies with momentum direction',
      'Tune the chiral asymmetry and single-point error to see how many averages separate left and right',
      'Compare the 2024 and the 2025 measurement runs',
    ],
  },
  metrics: [
    { value: { zh: 'MnTe', en: 'MnTe' }, label: { zh: '曾被视为普通反铁磁体', en: 'Long treated as an ordinary antiferromagnet' } },
    { value: { zh: '90 年', en: '90 years' }, label: { zh: '铁磁 / 反铁磁二分法', en: 'Ferro / antiferro dichotomy' } },
    { value: { zh: '2024→2025', en: '2024→2025' }, label: { zh: '两次独立测量复现', en: 'Two independent runs reproduce it' } },
    { value: { zh: '圆偏振 X 射线', en: 'Circular X-rays' }, label: { zh: '手性散射信号', en: 'Chiral scattering signal' } },
  ],
}

export const fullText = 'https://www.science.org/doi/10.1126/science.adv3196'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'compare', label: { zh: '第三类磁性差在哪？', en: 'What sets the third kind apart?' } },
  { id: 'chiral', label: { zh: '圆偏振 X 射线怎样看见手性？', en: 'How circularly polarized X-rays see chirality' } },
  { id: 'splitting', label: { zh: '交替磁振子为何会劈裂？', en: 'Why altermagnons split' } },
  { id: 'limits', label: { zh: '证据边界与未答问题', en: 'Limits of the evidence' } },
]

export const bibtex = `@article{Jost2026MnTe,
  author = {Jost, Daniel and Regmi, Resham Babu and Lomeli, Eder G. and Sahel-Schackis, Samuel and Scheufele, Monika and Neuhaus, Marcel and Nickel, Rachel and Yakhou, Flora and Kummer, Kurt and Brookes, Nicholas B. and Shen, Lingjia and Dakovski, Georgi L. and Ghimire, Nirmal J. and Gepr{\\"a}gs, Stephan and Kling, Matthias F.},
  title = {Chiral altermagnon in MnTe},
  journal = {Science},
  volume = {394},
  pages = {541--543},
  year = {2026},
  doi = {10.1126/science.adv3196}
}`
