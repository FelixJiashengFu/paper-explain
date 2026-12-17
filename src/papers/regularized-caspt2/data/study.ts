import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'regularized-caspt2',
  category: 'electronic-structure',
  categoryLabel: {
    zh: '电子结构与第一性原理方法',
    en: 'Electronic Structure & First-Principles Theory',
  },
  categoryShortLabel: {
    zh: '电子结构',
    en: 'Electronic Structure',
  },
  badge: 'JCTC',
  date: '2022-07-25',
  addedAt: '2026-12-17T20:57:02.000Z',
  venue: 'J. Chem. Theory Comput. 18, 4814–4825 (2022)',
  license: 'CC BY 4.0',
  doi: '10.1021/acs.jctc.2c00368',
  doiUrl: 'https://doi.org/10.1021/acs.jctc.2c00368',
  title: {
    zh: '正则化 CASPT2 如何处理入侵态',
    en: 'Regularized CASPT2: an Intruder-State-Free Approach',
  },
  originalTitle: 'Regularized CASPT2: an Intruder-State-Free Approach',
  authors: 'Stefano Battaglia, Lina Fransén, Ignacio Fdez. Galván, Roland Lindh',
  affiliation: {
    zh: '乌普萨拉大学化学系 BMC',
    en: 'Department of Chemistry – BMC, Uppsala University',
  },
  summary: {
    zh: '微扰能量分母接近零时，微弱耦合也会产生巨大的振幅。作者用 Cr₂ 解离和 311 个垂直激发能比较四种处理方法，揭示了压低异常振幅和保持势能面连续之间的区别。',
    en: 'Near a zero denominator, even weak coupling can produce a huge amplitude. A Cr₂ dissociation scan and 311 vertical transitions show why suppressing an intruder and keeping an energy surface smooth are separate tests.',
  },
  highlights: {
    zh: ['调节能量分母和位移，追踪实位移的极点与 σ¹ 的跃变', '复核原文表 1、2 中两种 CASPT2 实现的能量偏差'],
    en: [
      'Move the pole of the real shift and inspect the jump in σ¹',
      'Compare both CASPT2 variants against the unshifted energies in Tables 1 and 2',
    ],
  },
  metrics: [
    {
      value: {
        zh: '4',
        en: '4',
      },
      label: {
        zh: '位移与正则化方案',
        en: 'Treatments',
      },
    },
    {
      value: {
        zh: '311',
        en: '311',
      },
      label: {
        zh: '垂直激发能',
        en: 'Vertical transitions',
      },
    },
    {
      value: {
        zh: '28',
        en: '28',
      },
      label: {
        zh: '有机分子',
        en: 'Organic molecules',
      },
    },
    {
      value: {
        zh: '≈0.04 eV',
        en: '≈0.04 eV',
      },
      label: {
        zh: 'Cr₂ 的 σ¹ 能量跳变',
        en: 'Cr₂ jump with σ¹',
      },
    },
  ],
}

export const fullText = 'https://pmc-oa-opendata.s3.amazonaws.com/PMC9367007.1/PMC9367007.1.pdf'

export const bibtex = `@article{Battaglia2022Regularized,
  author = {Battaglia, Stefano and Fransén, Lina and Fdez. Galván, Ignacio and Lindh, Roland},
  title = {{Regularized CASPT2: an Intruder-State-Free Approach}},
  journal = {Journal of Chemical Theory and Computation},
  volume = {18},
  number = {8},
  pages = {4814--4825},
  year = {2022},
  doi = {10.1021/acs.jctc.2c00368},
  url = {https://doi.org/10.1021/acs.jctc.2c00368}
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
    id: 'kernel',
    label: {
      zh: '过零时的振幅',
      en: 'Crossing zero',
    },
  },
  {
    id: 'energy',
    label: {
      zh: '参考权重与能量',
      en: 'Weights and energies',
    },
  },
  {
    id: 'benchmark',
    label: {
      zh: '两组激发能基准',
      en: 'Excitation benchmarks',
    },
  },
  {
    id: 'limits',
    label: {
      zh: 'Cr₂ 与适用范围',
      en: 'Cr₂ and scope',
    },
  },
] as const satisfies readonly PaperNavSection[]
