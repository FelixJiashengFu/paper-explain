import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'quadratic-delocalization',
  category: 'electronic-structure-theory',
  categoryLabel: {
    zh: '电子结构与量子化学理论',
    en: 'Electronic Structure & Quantum Chemistry Theory',
  },
  categoryShortLabel: {
    zh: '电子结构',
    en: 'Electronic Structure',
  },
  badge: 'JPCL',
  date: '2018-10-19',
  addedAt: '2026-12-17T20:57:00.000Z',
  venue: 'J. Phys. Chem. Lett. 9, 6280–6288 (2018)',
  license: '© ACS · SI CC BY-NC 4.0',
  doi: '10.1021/acs.jpclett.8b02417',
  doiUrl: 'https://doi.org/10.1021/acs.jpclett.8b02417',
  title: {
    zh: '离域误差为什么近似是分数占据数的二次函数',
    en: 'Delocalization Errors in Density Functional Theory Are Essentially Quadratic in Fractional Occupation Number',
  },
  originalTitle:
    'Delocalization Errors in Density Functional Theory Are Essentially Quadratic in Fractional Occupation Number',
  authors: 'Diptarka Hait, Martin Head-Gordon',
  affiliation: {
    zh: '加州大学伯克利分校 · 劳伦斯伯克利国家实验室',
    en: 'University of California, Berkeley · Lawrence Berkeley National Laboratory',
  },
  summary: {
    zh: '从分子中移走半个电子，能否预估整条分数电荷曲线？Hait 和 Head-Gordon 发现离域函数 f(x) 通常接近直线。用水和六种多烯的原始数据，可以查出二次近似最有效的地方和它漏掉的高阶误差。',
    en: 'Can removing half an electron predict a whole fractional-charge curve? Hait and Head-Gordon found that the delocalization function f(x) is often nearly linear. Data for water and six polyenes reveal the higher-order errors left by a quadratic approximation.',
  },
  highlights: {
    zh: ['逐点比较 47 个泛函和 HF 的原始数据与自由截距拟合', '用半电子点重建误差并沿多烯链检查曲率变化'],
    en: [
      'Fit the original samples for 47 functionals and HF',
      'Reconstruct the error from half an electron and track curvature with chain length',
    ],
  },
  metrics: [
    {
      value: {
        zh: '47 + HF',
        en: '47 + HF',
      },
      label: {
        zh: '受测方法',
        en: 'Methods',
      },
    },
    {
      value: {
        zh: '19',
        en: '19',
      },
      label: {
        zh: '每条曲线的采样点',
        en: 'Samples per curve',
      },
    },
    {
      value: {
        zh: '0.4352',
        en: '0.4352',
      },
      label: {
        zh: '水的 PBE 斜率',
        en: 'PBE slope for water',
      },
    },
    {
      value: {
        zh: '−0.2624',
        en: '−0.2624',
      },
      label: {
        zh: '水的 HF 斜率',
        en: 'HF slope for water',
      },
    },
  ],
}

export const fullText = 'https://arxiv.org/pdf/1808.02770v2'

export const bibtex = `@article{Hait2018Delocalization,
  author = {Hait, Diptarka and Head-Gordon, Martin},
  title = {{Delocalization Errors in Density Functional Theory Are Essentially Quadratic in Fractional Occupation Number}},
  journal = {The Journal of Physical Chemistry Letters},
  volume = {9},
  number = {21},
  pages = {6280--6288},
  year = {2018},
  doi = {10.1021/acs.jpclett.8b02417},
  url = {https://doi.org/10.1021/acs.jpclett.8b02417}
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
    id: 'fit',
    label: {
      zh: '拟合离域函数',
      en: 'Fit the data',
    },
  },
  {
    id: 'half',
    label: {
      zh: '半电子能预测多少',
      en: 'Half-electron test',
    },
  },
  {
    id: 'chain',
    label: {
      zh: '沿多烯链比较',
      en: 'Polyene series',
    },
  },
  {
    id: 'limits',
    label: {
      zh: '数据与适用范围',
      en: 'Data and scope',
    },
  },
] as const satisfies readonly PaperNavSection[]
