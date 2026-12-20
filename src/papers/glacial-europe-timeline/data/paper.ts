import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'glacial-europe-timeline',
  category: 'archaeology',
  categoryLabel: { zh: '考古与古人类学', en: 'Archaeology' },
  categoryShortLabel: { zh: '考古与古人类学', en: 'Archaeology' },
  badge: 'Nature',
  date: '2026-12-02',
  addedAt: '2026-12-20T01:17:03.853Z',
  venue: 'Nature',
  license: 'CC BY 4.0',
  doi: '10.1038/s41586-026-11193-0',
  doiUrl: 'https://doi.org/10.1038/s41586-026-11193-0',
  title: {
    zh: '冰期西欧的人群何时相遇？从六个古基因组读时间线',
    en: 'When did populations meet in Ice Age western Europe?',
  },
  originalTitle: 'The dynamic genomic prehistory of glacial western Europe',
  authors:
    'Emily M. Breslin, Valeria Mattiangeli, Emilia Huerta-Sanchez, Mathieu Langlais, Sylvain Ducasse, Francesco d’Errico, Linda Ongaro, Lara M. Cassidy, William E. Banks, Andrea Manica, Daniel G. Bradley',
  affiliation: { zh: '都柏林圣三一大学等', en: 'Trinity College Dublin and collaborators' },
  summary: {
    zh: '法国西南部六个古基因组跨越约一万年。结合已发表样本，研究团队发现本地祖源延续期间，外来祖源曾数次出现。样本的年代和祖先相遇的年代怎么区分？',
    en: 'Six genomes from southwestern France span roughly ten millennia. Comparisons with published samples reveal repeated arrivals amid local continuity. Separate the age of each sample from the timing of ancestral contact.',
  },
  highlights: {
    zh: ['核对补充表 1 的六个测年区间', '用表 9 的八个地点重算两次混合时间'],
    en: ['Inspect six calibrated intervals from Table 1', 'Recalculate two pulses from eight Table 9 sites'],
  },
  metrics: [
    { value: { zh: '6', en: '6' }, label: { zh: '新基因组', en: 'New genomes' } },
    { value: { zh: '216', en: '216' }, label: { zh: '比较基因组', en: 'Comparators' } },
    { value: { zh: '19.2 ka', en: '19.2 ka' }, label: { zh: '第 3 次事件', en: 'Event 3' } },
    { value: { zh: '14.2 ka', en: '14.2 ka' }, label: { zh: '第 4 次事件', en: 'Event 4' } },
  ],
}

export const bibtex = `@article{Breslin202611193,
  author = {Breslin, Emily M. and Mattiangeli, Valeria and Huerta-Sanchez, Emilia and Langlais, Mathieu and Ducasse, Sylvain and d’Errico, Francesco and Ongaro, Linda and Cassidy, Lara M. and Banks, William E. and Manica, Andrea and Bradley, Daniel G.},
  title = {{The dynamic genomic prehistory of glacial western Europe}},
  journal = {Nature},
  year = {2026},
  doi = {10.1038/s41586-026-11193-0}
}`
export const fullText = 'https://www.nature.com/articles/s41586-026-11193-0'
export const sections: readonly PaperNavSection[] = [
  { id: 'intro', label: { zh: '概览', en: 'Overview' } },
  { id: 'model', label: { zh: '遗址与证据', en: 'Site evidence' } },
  { id: 'lab', label: { zh: '代长与测年', en: 'Generation time' } },
  { id: 'results', label: { zh: '两次混合', en: 'Two pulses' } },
  { id: 'limits', label: { zh: '解读边界', en: 'Interpretation' } },
]
