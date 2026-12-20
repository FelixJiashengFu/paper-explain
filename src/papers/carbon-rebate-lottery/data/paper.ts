import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'carbon-rebate-lottery',
  category: 'behavioral-economics',
  categoryLabel: { zh: '行为经济学', en: 'Behavioral economics' },
  categoryShortLabel: { zh: '行为经济学', en: 'Behavioral economics' },
  badge: 'NCC',
  date: '2026-12-11',
  addedAt: '2026-12-20T01:17:03.857Z',
  venue: 'Nature Climate Change',
  license: 'CC BY-NC-ND 4.0',
  doi: '10.1038/s41558-026-02811-w',
  doiUrl: 'https://doi.org/10.1038/s41558-026-02811-w',
  title: {
    zh: '把碳返现改成抽奖，少花的钱换来了什么？',
    en: 'What does a carbon rebate lottery save, and at what cost?',
  },
  originalTitle: 'Supporting carbon pricing markets with probabilistic cash rebates',
  authors: 'Marco A. Palma, Andreas C. Drichoutis',
  affiliation: {
    zh: '得州农工大学、雅典农业大学',
    en: 'Texas A&M University and Agricultural University of Athens',
  },
  summary: {
    zh: '2,111 人在四轮实验中权衡消费与碳抵消。第二批受试者中，50% 抽奖让预期返现开支降低 53.4%，但保证返现组的平均购买量更低。',
    en: 'Across four rounds, 2,111 participants traded consumption for carbon offsets. In wave 2, a 50% lottery cut expected rebate spending by 53.4%, but guaranteed payments reduced purchases more.',
  },
  highlights: {
    zh: ['复算 8,444 次选择的开支与碳抵消', '区分统计差异和非劣效界值'],
    en: [
      'Recalculate spending and offsets from 8,444 choices',
      'Separate a difference from a non-inferiority margin',
    ],
  },
  metrics: [
    { value: { zh: '2,111', en: '2,111' }, label: { zh: '参与者', en: 'Participants' } },
    { value: { zh: '4', en: '4' }, label: { zh: '决策轮次', en: 'Rounds' } },
    { value: { zh: '53.4%', en: '53.4%' }, label: { zh: '第二批节省比例', en: 'Wave 2 saving' } },
    { value: { zh: '0.244', en: '0.244' }, label: { zh: '合并购买量差', en: 'Adjusted gap' } },
  ],
}

export const bibtex = `@article{Palma202602811,
  author = {Palma, Marco A. and Drichoutis, Andreas C.},
  title = {{Supporting carbon pricing markets with probabilistic cash rebates}},
  journal = {Nature Climate Change},
  year = {2026},
  doi = {10.1038/s41558-026-02811-w}
}`
export const fullText = 'https://www.nature.com/articles/s41558-026-02811-w'
export const sections: readonly PaperNavSection[] = [
  { id: 'intro', label: { zh: '概览', en: 'Overview' } },
  { id: 'model', label: { zh: '返现规则', en: 'Payment rule' } },
  { id: 'lab', label: { zh: '购买实验', en: 'Choice lab' } },
  { id: 'results', label: { zh: '两批实验对照', en: 'Two waves' } },
  { id: 'limits', label: { zh: '怎样才算非劣', en: 'Non-inferiority' } },
]
