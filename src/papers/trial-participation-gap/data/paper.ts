import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'trial-participation-gap',
  category: 'global-health',
  categoryLabel: { zh: '全球健康', en: 'Global health' },
  categoryShortLabel: { zh: '全球健康', en: 'Global health' },
  badge: 'Nature',
  date: '2026-12-02',
  addedAt: '2026-12-20T01:17:03.851Z',
  venue: 'Nature',
  license: 'CC BY 4.0',
  doi: '10.1038/s41586-026-11334-5',
  doiUrl: 'https://doi.org/10.1038/s41586-026-11334-5',
  title: {
    zh: '临床试验招募的人，代表疾病负担最重的地方吗？',
    en: 'Do trial enrolments reflect where disease burden falls?',
  },
  originalTitle: 'Global inequalities in clinical trial participation',
  authors: 'Wen Lou, Adrian A. Diaz-Faes, Jiangen He, Zhihao Liu, Vincent Larivière',
  affiliation: {
    zh: '南开大学、华东师范大学等',
    en: 'Nankai University, East China Normal University and collaborators',
  },
  summary: {
    zh: '把 78,117 项随机对照试验与各地疾病负担对齐后，国家差异占模型已解释变异的 88.9%。用同一组比例，看看分母如何改变对代表性的判断。',
    en: 'Linking 78,117 randomized trials to local disease burdens, the authors attribute 88.9% of explained variation to country effects. Explore how the denominator changes representation.',
  },
  highlights: {
    zh: ['用孕产妇和新生儿疾病计算参与负担比', '复算两组基尼系数降幅'],
    en: [
      'Compare participation with maternal and neonatal burden',
      'Recalculate two reductions in Gini coefficients',
    ],
  },
  metrics: [
    { value: { zh: '78,117', en: '78,117' }, label: { zh: '随机试验', en: 'Randomized trials' } },
    { value: { zh: '185.6 M', en: '185.6 M' }, label: { zh: '参与者', en: 'Participants' } },
    { value: { zh: '180', en: '180' }, label: { zh: '国家', en: 'Countries' } },
    { value: { zh: '16', en: '16' }, label: { zh: '疾病大类', en: 'Disease groups' } },
  ],
}

export const bibtex = `@article{Lou202611334,
  author = {Lou, Wen and Diaz-Faes, Adrian A. and He, Jiangen and Liu, Zhihao and Larivière, Vincent},
  title = {{Global inequalities in clinical trial participation}},
  journal = {Nature},
  year = {2026},
  doi = {10.1038/s41586-026-11334-5}
}`
export const fullText = 'https://www.nature.com/articles/s41586-026-11334-5'
export const sections: readonly PaperNavSection[] = [
  { id: 'intro', label: { zh: '概览', en: 'Overview' } },
  { id: 'model', label: { zh: '代表性的分母', en: 'Denominators' } },
  { id: 'lab', label: { zh: '招募份额实验', en: 'Enrolment lab' } },
  { id: 'results', label: { zh: '不平等的分解', en: 'Decomposition' } },
  { id: 'limits', label: { zh: '数据盲区', en: 'Coverage gaps' } },
]
