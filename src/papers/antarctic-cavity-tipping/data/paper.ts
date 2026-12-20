import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'antarctic-cavity-tipping',
  category: 'climate-science',
  categoryLabel: { zh: '气候与冰冻圈', en: 'Climate & cryosphere' },
  categoryShortLabel: { zh: '气候与冰冻圈', en: 'Climate & cryosphere' },
  badge: 'NCC',
  date: '2026-12-11',
  addedAt: '2026-12-20T01:17:03.858Z',
  venue: 'Nature Climate Change',
  license: 'CC BY 4.0',
  doi: '10.1038/s41558-026-02809-4',
  doiUrl: 'https://doi.org/10.1038/s41558-026-02809-4',
  title: {
    zh: '南极冰架下的海水变暖后，降温能让它恢复吗？',
    en: 'Can cooling reverse a shift beneath Antarctic ice shelves?',
  },
  originalTitle: 'Limiting global warming can avoid tipping points for Antarctica’s two largest ice shelves',
  authors:
    'Kaitlin A. Naughten, Tom Mitcham, Jing Jin, Robin S. Smith, Paul R. Holland, Spencer K. Liddicoat, Colin G. Jones, Antony J. Payne',
  affiliation: {
    zh: '英国南极调查局、布里斯托大学等',
    en: 'British Antarctic Survey, University of Bristol and collaborators',
  },
  summary: {
    zh: '研究者用 53 条气候轨迹追踪罗斯与菲尔希纳–龙尼冰架下的海水。模型里，海水恢复低温所需的全球温度低于触发转变时的温度，冰量的恢复还要更久。',
    en: 'Across 53 climate trajectories, ocean cavities beneath Ross and Filchner–Ronne returned to cold conditions at lower global temperatures than those at tipping. Ice recovery took longer still.',
  },
  highlights: {
    zh: ['比较两座冰架的升温与降温路径', '从盐度偏差复算图 5 的阈值范围'],
    en: ['Compare tipping with recovery in two cavities', 'Reconstruct the Fig. 5 ranges from salinity bias'],
  },
  metrics: [
    { value: { zh: '53', en: '53' }, label: { zh: '模拟轨迹', en: 'Trajectories' } },
    { value: { zh: '−1.9 °C', en: '−1.9 °C' }, label: { zh: '空腔水温判据', en: 'Cavity criterion' } },
    { value: { zh: '4.1 ± 1.3 °C', en: '4.1 ± 1.3 °C' }, label: { zh: '罗斯阈值', en: 'Ross threshold' } },
    {
      value: { zh: '5.5 ± 1.3 °C', en: '5.5 ± 1.3 °C' },
      label: { zh: '菲尔希纳–龙尼阈值', en: 'Filchner–Ronne' },
    },
  ],
}

export const bibtex = `@article{Naughten202602809,
  author = {Naughten, Kaitlin A. and Mitcham, Tom and Jin, Jing and Smith, Robin S. and Holland, Paul R. and Liddicoat, Spencer K. and Jones, Colin G. and Payne, Antony J.},
  title = {{Limiting global warming can avoid tipping points for Antarctica’s two largest ice shelves}},
  journal = {Nature Climate Change},
  year = {2026},
  doi = {10.1038/s41558-026-02809-4}
}`
export const fullText = 'https://www.nature.com/articles/s41558-026-02809-4'
export const sections: readonly PaperNavSection[] = [
  { id: 'intro', label: { zh: '概览', en: 'Overview' } },
  { id: 'model', label: { zh: '转变与恢复', en: 'Ocean regimes' } },
  { id: 'lab', label: { zh: '峰值升温实验', en: 'Peak warming' } },
  { id: 'results', label: { zh: '滞后有多大', en: 'Hysteresis' } },
  { id: 'limits', label: { zh: '海平面与局限', en: 'Sea level' } },
]
