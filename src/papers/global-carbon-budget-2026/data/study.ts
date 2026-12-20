import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.5194/essd-2026-895'
export const meta: PaperCatalogItem = {
  slug: 'global-carbon-budget-2026',
  category: 'climate-science',
  categoryLabel: { zh: '气候与冰冻圈', en: 'Climate & cryosphere' },
  categoryShortLabel: { zh: '气候与冰冻圈', en: 'Climate & cryosphere' },
  badge: 'GCP',
  date: '2026-11-10',
  addedAt: '2026-12-20T01:17:03.848Z',
  venue: 'Earth System Science Data Discussions',
  license: 'Discussion preprint · CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '全球碳收支 2026 · 化石排放预计下降，总排放为何仍可能增加？',
    en: 'Global Carbon Budget 2026 · How could total emissions rise as fossil emissions fall?',
  },
  originalTitle: 'Global Carbon Budget 2026',
  authors: 'Pierre Friedlingstein, Michael O’Sullivan, Robbie M. Andrew, Judith Hauck, Matthew W. Jones et al.',
  affiliation: {
    zh: '全球碳计划 · 埃克塞特大学、皮埃尔-西蒙·拉普拉斯研究所等',
    en: 'Global Carbon Project · University of Exeter, Institut Pierre-Simon Laplace and partners',
  },
  summary: {
    zh: '全球碳计划估计 2025 年人为 CO₂ 排放为 42.8 Gt，预测 2026 年为 43.3 Gt。化石来源的降幅可能被土地利用变化抵消。复算五项收支，看看为何预测表中的零差额不能证明估算更准。',
    en: 'The Global Carbon Project estimates 42.8 Gt of human CO₂ emissions for 2025 and projects 43.3 Gt for 2026. Land-use change could outweigh a decline in fossil emissions. Rebuild the budget to see why a zero residual does not establish accuracy.',
  },
  highlights: {
    zh: ['核算表 7 中的五项碳通量', '对比独立估计与残差反推', '用补充表 S7 回看预测修订'],
    en: [
      'Recalculate the five fluxes in Table 7',
      'Compare independent and residual land sinks',
      'Trace projection revisions with Table S7',
    ],
  },
  metrics: [
    ['42.8 Gt CO₂', '2025 总排放估计', '2025 total estimate'],
    ['43.3 Gt CO₂', '2026 总排放预测', '2026 total projection'],
    ['−0.4%', '2026 化石排放预测增速', 'Projected fossil change'],
    ['427.7 ppm', '2026 年均浓度预测', 'Projected 2026 mean CO₂'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const sections: PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'emissions', label: { zh: '两类排放', en: 'Two sources' } },
  { id: 'lab', label: { zh: '碳收支实验', en: 'Carbon budget lab' } },
  { id: 'revision', label: { zh: '预测如何修订', en: 'Revisiting projections' } },
  { id: 'limits', label: { zh: '不确定性与来源', en: 'Uncertainty and sources' } },
]
export const bibtex = `@misc{Friedlingstein2026budget,
  author = {Friedlingstein, Pierre and O'Sullivan, Michael and Andrew, Robbie M. and Hauck, Judith and Jones, Matthew W. and others},
  title = {Global Carbon Budget 2026},
  year = {2026}, month = nov, doi = {10.5194/essd-2026-895},
  note = {Earth System Science Data Discussions, preprint}
}`
