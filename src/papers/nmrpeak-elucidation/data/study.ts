import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'nmrpeak-elucidation',
  category: 'spectroscopy',
  categoryLabel: { zh: '光谱学与结构解析', en: 'Spectroscopy & Structure Elucidation' },
  categoryShortLabel: { zh: '谱学', en: 'Spectroscopy' },
  badge: 'NatCom',
  date: '2026-12-10',
  addedAt: '2026-12-20T01:17:03.856Z',
  venue: 'Nature Communications · Article in Press (2026)',
  license: 'CC BY-NC-ND 4.0',
  doi: '10.1038/s41467-026-79806-w',
  doiUrl: 'https://doi.org/10.1038/s41467-026-79806-w',
  title: {
    zh: 'NMRPeak 如何用未归属的核磁峰筛选分子结构',
    en: 'How NMRPeak ranks structures from unassigned NMR peaks',
  },
  originalTitle: 'NMRPeak: a cross-modal learning system for molecular structure elucidation',
  authors:
    'Fanjie Xu, Jinyuan Hu, Jingxiang Zou, Junjie Wang, Boying Huang, Zhifeng Gao, Xiaohong Ji, Weinan E, Zhong-Qun Tian, Fujie Tang, Jun Cheng',
  affiliation: {
    zh: '厦门大学、深势科技、嘉庚创新实验室、北京大学、北京科学智能研究院',
    en: 'Xiamen University, DP Technology, IKKEM, Peking University and AI for Science Institute',
  },
  summary: {
    zh: '面对一组没有原子归属的核磁峰，NMRPeak 先检索或生成候选结构，再用预测谱检验候选。给定碳谱、氢谱和分子式，综合重排将 NMRexp 测试集的立体化学敏感首位准确率从 71.29% 提升到 75.22%。',
    en: 'NMRPeak retrieves or generates candidates and checks them against predicted spectra. With carbon and proton spectra plus a formula, reranking raises stereochemistry-aware top-1 generation accuracy on the NMRexp test split from 71.29% to 75.22%.',
  },
  highlights: {
    zh: ['拖动碳峰，检查两轮匹配如何处理额外峰和错误峰', '对照 NMRexp 和 Test500 的首位结构命中率'],
    en: [
      'Move a carbon peak and watch both assignment passes',
      'Compare top-1 generation on NMRexp and Test500',
    ],
  },
  metrics: [
    {
      value: { zh: '≈1.8 M', en: '≈1.8 M' },
      label: { zh: '实验与模拟谱总计', en: 'Experimental + simulated spectra' },
    },
    { value: { zh: '71.29%', en: '71.29%' }, label: { zh: '直接生成 Top-1', en: 'Raw generation top-1' } },
    { value: { zh: '75.22%', en: '75.22%' }, label: { zh: '综合重排 Top-1', en: 'Reranked top-1' } },
    {
      value: { zh: '72.00%', en: '72.00%' },
      label: { zh: 'Test500 重排 Top-1', en: 'Test500 reranked top-1' },
    },
  ],
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'loop', label: { zh: '从谱到结构，再回到谱', en: 'Closing the loop' } },
  { id: 'matching', label: { zh: '碳峰匹配实验', en: 'Carbon peak assignment' } },
  { id: 'benchmark', label: { zh: '谁排在第一位', en: 'Measuring top-1' } },
  { id: 'limits', label: { zh: '判读边界', en: 'Scope and limits' } },
]

export const fullText = 'https://www.nature.com/articles/s41467-026-79806-w_reference.pdf'
export const supplement =
  'https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-026-79806-w/MediaObjects/41467_2026_79806_MOESM1_ESM.pdf'

export const bibtex = `@article{Xu2026NmrPeak,
  author = {Xu, Fanjie and Hu, Jinyuan and Zou, Jingxiang and Wang, Junjie and Huang, Boying and Gao, Zhifeng and Ji, Xiaohong and E, Weinan and Tian, Zhong-Qun and Tang, Fujie and Cheng, Jun},
  title = {{NMRPeak: a cross-modal learning system for molecular structure elucidation}},
  journal = {Nature Communications},
  year = {2026},
  doi = {10.1038/s41467-026-79806-w}
}`
