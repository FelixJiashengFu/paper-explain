import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'navigation-cortex',
  category: 'neuroscience',
  categoryLabel: { zh: '认知神经科学', en: 'Cognitive neuroscience' },
  categoryShortLabel: { zh: '认知神经科学', en: 'Cognitive neuroscience' },
  badge: 'NatNs',
  date: '2026-12-15',
  addedAt: '2026-12-20T01:17:03.860Z',
  venue: 'Nature Neuroscience',
  license: 'CC BY-NC-ND 4.0',
  doi: '10.1038/s41593-026-02528-1',
  doiUrl: 'https://doi.org/10.1038/s41593-026-02528-1',
  title: {
    zh: '在虚拟城市开出租，大脑怎样把路况变成路线？',
    en: 'How does the cortex navigate a virtual city?',
  },
  originalTitle: 'A cortical functional network mediating naturalistic navigation in humans',
  authors: 'Tianjiao Zhang, Emily X. Meschke, Jack L. Gallant',
  affiliation: { zh: '加州大学伯克利分校', en: 'University of California, Berkeley' },
  summary: {
    zh: '六名参与者凭记忆开车，研究者用 38 组特征预测功能磁共振信号。11 个皮层区域参与导航，其中 10 个区域内部都能看到表征从具体到抽象的空间变化。',
    en: 'Six participants drove from memory while researchers modelled fMRI signals using 38 feature spaces. Ten of the 11 navigation regions showed a gradient from concrete to abstract representations.',
  },
  highlights: {
    zh: ['拆开 28,134 个特征，检查九类输入', '改变解释方差，观察具体性指数'],
    en: [
      'Audit 28,134 predictors across nine categories',
      'Vary explained variance and track the concreteness index',
    ],
  },
  metrics: [
    { value: { zh: '6', en: '6' }, label: { zh: '参与者', en: 'Participants' } },
    { value: { zh: '38', en: '38' }, label: { zh: '特征空间', en: 'Feature spaces' } },
    { value: { zh: '28,134', en: '28,134' }, label: { zh: '特征', en: 'Features' } },
    { value: { zh: '11', en: '11' }, label: { zh: '皮层区域', en: 'Cortical regions' } },
  ],
}

export const bibtex = `@article{Zhang202602528,
  author = {Zhang, Tianjiao and Meschke, Emily X. and Gallant, Jack L.},
  title = {{A cortical functional network mediating naturalistic navigation in humans}},
  journal = {Nature Neuroscience},
  year = {2026},
  doi = {10.1038/s41593-026-02528-1}
}`
export const fullText = 'https://www.nature.com/articles/s41593-026-02528-1'
export const sections: readonly PaperNavSection[] = [
  { id: 'intro', label: { zh: '概览', en: 'Overview' } },
  { id: 'model', label: { zh: '从驾驶到信号', en: 'Encoding' } },
  { id: 'lab', label: { zh: '具体性指数', en: 'Concreteness' } },
  { id: 'results', label: { zh: '特征清单', en: 'Feature inventory' } },
  { id: 'limits', label: { zh: '梯度与样本', en: 'Gradients & sample' } },
]
