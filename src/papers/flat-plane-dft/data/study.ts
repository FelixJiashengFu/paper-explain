import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'flat-plane-dft',
  category: 'electronic-structure-theory',
  categoryLabel: {
    zh: '电子结构与量子化学理论',
    en: 'Electronic Structure & Quantum Chemistry Theory',
  },
  categoryShortLabel: {
    zh: '电子结构',
    en: 'Electronic Structure',
  },
  badge: 'PRL',
  date: '2009-02-13',
  addedAt: '2026-12-17T20:57:01.000Z',
  venue: 'Phys. Rev. Lett. 102, 066403 (2009)',
  license: '© APS · arXiv:0809.5108v1',
  doi: '10.1103/PhysRevLett.102.066403',
  doiUrl: 'https://doi.org/10.1103/PhysRevLett.102.066403',
  title: {
    zh: '分数电荷与分数自旋如何决定氢原子的能隙',
    en: 'Discontinuous Nature of the Exchange-Correlation Functional in Strongly Correlated Systems',
  },
  originalTitle: 'Discontinuous Nature of the Exchange-Correlation Functional in Strongly Correlated Systems',
  authors: 'Paula Mori-Sánchez, Aron J. Cohen, Weitao Yang',
  affiliation: {
    zh: '杜克大学化学系',
    en: 'Department of Chemistry, Duke University',
  },
  summary: {
    zh: '一个电子平均分在两个自旋通道时，氢原子还有能隙吗？沿总电子数和自旋占据两个方向切开能量面，就能看到为什么参考能隙仍为 0.472 Eₕ，而 HF、BLYP 和 MCY3 的导数能隙都降到零。',
    en: 'Does hydrogen retain its gap when one electron is shared equally between spin channels? Two cuts through the energy surface explain why the reference gap stays at 0.472 Eₕ while the HF, BLYP and MCY3 derivative gaps collapse to zero.',
  },
  highlights: {
    zh: ['改变总占据和自旋组成，在两个平面上定位 H⁺、H 与 H⁻', '逐项核算表 I 的电离能、电子亲和能与导数能隙'],
    en: [
      'Trace H⁺, H and H⁻ across two intersecting energy planes',
      'Recalculate all ten derivative gaps in Table I from I and A',
    ],
  },
  metrics: [
    {
      value: {
        zh: '2',
        en: '2',
      },
      label: {
        zh: '相交的能量平面',
        en: 'Energy planes',
      },
    },
    {
      value: {
        zh: 'n = 1',
        en: 'n = 1',
      },
      label: {
        zh: '斜率突变处',
        en: 'Slope change',
      },
    },
    {
      value: {
        zh: '0.472 Eₕ',
        en: '0.472 Eₕ',
      },
      label: {
        zh: '氢原子参考能隙',
        en: 'Reference gap',
      },
    },
    {
      value: {
        zh: '0.576 Eₕ',
        en: '0.576 Eₕ',
      },
      label: {
        zh: '式 (7) 的导数能隙',
        en: 'Gap from Eq. (7)',
      },
    },
  ],
}

export const fullText = 'https://arxiv.org/pdf/0809.5108v1'

export const bibtex = `@article{MoriSanchez2009Discontinuous,
  author = {Mori-Sánchez, Paula and Cohen, Aron J. and Yang, Weitao},
  title = {{Discontinuous Nature of the Exchange-Correlation Functional in Strongly Correlated Systems}},
  journal = {Physical Review Letters},
  volume = {102},
  number = {6},
  pages = {066403},
  year = {2009},
  doi = {10.1103/PhysRevLett.102.066403},
  url = {https://doi.org/10.1103/PhysRevLett.102.066403}
}`

export const sections = [
  {
    id: 'overview',
    label: {
      zh: '论文概览',
      en: 'Overview',
    },
  },
  {
    id: 'surface',
    label: {
      zh: '在两张平面上移动',
      en: 'Explore both planes',
    },
  },
  {
    id: 'gap',
    label: {
      zh: '斜率差从哪里来',
      en: 'Origin of the gap',
    },
  },
  {
    id: 'table',
    label: {
      zh: '两种自旋态的对照',
      en: 'Compare spin states',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '精确条件的边界',
      en: 'Scope of the result',
    },
  },
] as const satisfies readonly PaperNavSection[]
