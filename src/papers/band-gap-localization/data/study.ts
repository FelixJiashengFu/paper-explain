import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'band-gap-localization',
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
  date: '2008-04-07',
  addedAt: '2026-12-17T20:56:59.000Z',
  venue: 'Phys. Rev. Lett. 100, 146401 (2008)',
  license: '© APS · arXiv:0708.3688v1',
  doi: '10.1103/PhysRevLett.100.146401',
  doiUrl: 'https://doi.org/10.1103/PhysRevLett.100.146401',
  title: {
    zh: '能量曲线越直，带隙就越准吗？DFT 中的局域与离域误差',
    en: 'Localization and Delocalization Errors in Density Functional Theory and Implications for Band-Gap Prediction',
  },
  originalTitle:
    'Localization and Delocalization Errors in Density Functional Theory and Implications for Band-Gap Prediction',
  authors: 'Paula Mori-Sánchez, Aron J. Cohen, Weitao Yang',
  affiliation: {
    zh: '杜克大学化学系',
    en: 'Department of Chemistry, Duke University',
  },
  summary: {
    zh: '给分子链加一个电子，它会停在一个片段上，还是分摊到所有片段？作者从分数电荷的能量曲率出发，用重复的 H₁₆ 单元解释了为什么体系变大时，曲线逐渐变直，预测的带隙却仍会偏小。',
    en: 'Does an extra electron stay on one fragment or spread across the chain? Repeated H₁₆ units reveal how curvature at fractional charge can make the energy look more linear as the system grows, even while its predicted gap remains too small.',
  },
  highlights: {
    zh: ['比较局域、均分和最低能分布，验证式 (9) 的不等式', '改变单元数，追踪整数差分与导数能隙的不同极限'],
    en: [
      'Compare localized and shared charge and test Eq. (9)',
      'Track integer and derivative gaps as the number of units grows',
    ],
  },
  metrics: [
    {
      value: {
        zh: 'H₁₆',
        en: 'H₁₆',
      },
      label: {
        zh: '重复单元',
        en: 'Repeat unit',
      },
    },
    {
      value: {
        zh: '1–4',
        en: '1–4',
      },
      label: {
        zh: '图 3 的单元数',
        en: 'Units in Fig. 3',
      },
    },
    {
      value: {
        zh: '15 a.u.',
        en: '15 a.u.',
      },
      label: {
        zh: '文中单元间距',
        en: 'Unit separation',
      },
    },
    {
      value: {
        zh: 'I − A',
        en: 'I − A',
      },
      label: {
        zh: '基本能隙',
        en: 'Fundamental gap',
      },
    },
  ],
}

export const fullText = 'https://arxiv.org/pdf/0708.3688v1'

export const bibtex = `@article{MoriSanchez2008Localization,
  author = {Mori-Sánchez, Paula and Cohen, Aron J. and Yang, Weitao},
  title = {{Localization and Delocalization Errors in Density Functional Theory and Implications for Band-Gap Prediction}},
  journal = {Physical Review Letters},
  volume = {100},
  number = {14},
  pages = {146401},
  year = {2008},
  doi = {10.1103/PhysRevLett.100.146401},
  url = {https://doi.org/10.1103/PhysRevLett.100.146401}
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
    id: 'charge',
    label: {
      zh: '电荷如何分配',
      en: 'Sharing an electron',
    },
  },
  {
    id: 'size',
    label: {
      zh: '曲率和带隙',
      en: 'Curvature and gap',
    },
  },
  {
    id: 'evidence',
    label: {
      zh: '氢链提供的证据',
      en: 'Hydrogen chains',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '如何读懂极限',
      en: 'Reading the limit',
    },
  },
] as const satisfies readonly PaperNavSection[]
