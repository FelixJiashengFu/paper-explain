import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1103/c84y-ggqs'
export const meta: PaperCatalogItem = {
  slug: 'millimeter-qubit-readout',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'PRL',
  date: '2026-10-30',
  addedAt: '2026-12-20T01:17:03.847Z',
  venue: 'Physical Review Letters 137, 180803',
  license: 'arXiv v2 · CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '毫米波读出超导量子比特，99.2% 保真度能告诉我们什么？',
    en: 'Millimeter-wave qubit readout · What does 99.2% fidelity tell us?',
  },
  originalTitle: 'Millimeter Wave Readout of a Superconducting Qubit',
  authors:
    'Akash V. Dixit, Zachary L. Parrott, Dennis Chunikhin, Trevyn F. Q. Larson, Bradley D. Hauer & John D. Teufel',
  affiliation: {
    zh: '美国国家标准与技术研究院、科罗拉多大学博尔德分校、滑铁卢大学',
    en: 'NIST, University of Colorado Boulder and University of Waterloo',
  },
  summary: {
    zh: '读出光子越多，测量信号越容易分辨，但读出本身也可能改变状态。研究者用 34.670 GHz 的谐振腔探测 3.083 GHz 的量子比特，在平均 109 个光子下实现 99.2% 的状态判别保真度。',
    en: 'More photons can make signals easier to distinguish but also disturb the state. A 34.670 GHz cavity probing a 3.083 GHz qubit reached 99.2% assignment fidelity at a mean population of 109 photons.',
  },
  highlights: {
    zh: ['比较图 4 的三档光子数', '用贝叶斯公式反推读数可信度', '复算腔内光子衰减时间'],
    en: [
      'Compare the three settings in Fig. 4',
      'Infer confidence from Bayes’ rule',
      'Recompute cavity ring-down times',
    ],
  },
  metrics: [
    ['34.670 GHz', '读出频率', 'Readout frequency'],
    ['3.083 GHz', '量子比特频率', 'Qubit frequency'],
    ['780 ns', '读出时长', 'Readout duration'],
    ['99.2%', '109 光子判别保真度', 'Fidelity at 109 photons'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const sections: PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'detuning', label: { zh: '大失谐的作用', en: 'Why detune?' } },
  { id: 'lab', label: { zh: '读到 1 之后', en: 'After reading 1' } },
  { id: 'decay', label: { zh: '谐振腔清空时间', en: 'Cavity ring-down' } },
  { id: 'limits', label: { zh: '测量边界与来源', en: 'Limits and sources' } },
]
export const bibtex = `@article{Dixit2026millimeter,
  author = {Dixit, Akash V. and Parrott, Zachary L. and Chunikhin, Dennis and Larson, Trevyn F. Q. and Hauer, Bradley D. and Teufel, John D.},
  title = {Millimeter Wave Readout of a Superconducting Qubit},
  journal = {Physical Review Letters}, year = {2026}, volume = {137},
  pages = {180803}, doi = {10.1103/c84y-ggqs}
}`
