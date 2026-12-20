import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const title = 'GWTC-6.0: Observations Up to the End of the Fourth LIGO-Virgo-KAGRA Observing Run'
const doi = '10.48550/arXiv.2612.23563'
export const meta: PaperCatalogItem = {
  slug: 'gwtc6-gravitational-waves',
  category: 'astrophysics',
  categoryLabel: { zh: '天体物理', en: 'Astrophysics' },
  categoryShortLabel: { zh: '天体物理', en: 'Astro' },
  badge: 'LVK',
  date: '2026-12-15',
  addedAt: '2026-12-20T01:17:03.861Z',
  venue: 'GWTC-6.0 · arXiv:2612.23563v1',
  license: 'Preprint · CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: 'GWTC-6.0 如何从 1,423 个触发中选出 100 个引力波候选？',
    en: 'GWTC-6.0 · From 1,423 triggers to 100 gravitational-wave candidates',
  },
  originalTitle: title,
  authors: 'LIGO Scientific Collaboration, Virgo Collaboration & KAGRA Collaboration',
  affiliation: { zh: 'LIGO、Virgo 与 KAGRA 国际合作组', en: 'LIGO–Virgo–KAGRA network' },
  summary: {
    zh: '第四轮观测的最后一段 O4c 让引力波目录中的候选数增至 490。用四套搜索程序对相同事件的不同判断，看看什么样的信号能进入高纯度样本。',
    en: 'The final segment of the fourth observing run, O4c, grew the catalog to 490 candidates. Compare four searches on the same events to see which signals enter the high-purity sample.',
  },
  highlights: {
    zh: ['重筛表 2、3 的全部 101 行', '对比四套搜索与仪器噪声否决', '区分候选数量和样本纯度'],
    en: [
      'Filter all 101 rows of Tables 2–3',
      'Compare four searches and an instrumental veto',
      'Distinguish counts from sample purity',
    ],
  },
  metrics: [
    ['1,423', 'O4c 离线触发', 'O4c offline triggers'],
    ['100', '新增候选', 'New candidates'],
    ['67', '高纯度子集', 'High-purity subset'],
    ['490', '历次累计', 'Cumulative catalog'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const sections: PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'rules', label: { zh: '两道门槛', en: 'Two thresholds' } },
  { id: 'lab', label: { zh: '候选筛选器', en: 'Candidate explorer' } },
  { id: 'events', label: { zh: '三个关键事件', en: 'Three events' } },
  { id: 'limits', label: { zh: '样本纯度与来源', en: 'Purity and sources' } },
]
export const bibtex = `@misc{LVK2026gwtc6,
  author = {{LIGO Scientific Collaboration} and {Virgo Collaboration} and {KAGRA Collaboration}},
  title = {{GWTC-6.0}: Observations Up to the End of the Fourth {LIGO-Virgo-KAGRA} Observing Run},
  year = {2026}, eprint = {2612.23563}, archivePrefix = {arXiv},
  primaryClass = {gr-qc}, doi = {10.48550/arXiv.2612.23563}
}`
