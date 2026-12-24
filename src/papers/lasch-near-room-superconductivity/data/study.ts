import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41586-026-11367-w'
export const meta: PaperCatalogItem = {
  slug: 'lasch-near-room-superconductivity',
  category: 'superconductivity',
  categoryLabel: { zh: '超导与高压物理', en: 'Superconductivity & High Pressure' },
  categoryShortLabel: { zh: '超导', en: 'Supercond.' },
  badge: 'La–Sc–H',
  date: '2026-12-16',
  addedAt: '2026-12-24T05:05:00Z',
  venue: 'Nature 660, 1031–1037',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '接近 270 K 的超导转变，证据走到了哪一步？',
    en: 'A superconducting transition near 270 K: how far does the evidence go?',
  },
  originalTitle: 'Evidence for superconductivity onset close to 270 K in pressurized ternary La–Sc–H',
  authors:
    'Feng Du, Chunyu Mark Guo, Vasily S. Minkov, Panpan Kong, Mohamed Mezouar, Björn Wehinger, Konstantin V. Glazyrin, Alexander P. Drozdov & Philip J. W. Moll',
  affiliation: {
    zh: '马克斯·普朗克化学研究所 · 马克斯·普朗克物质结构与动力学研究所 · 中国科学院物理研究所 · ESRF · DESY',
    en: 'Max Planck Institute for Chemistry · Max Planck Institute for the Structure and Dynamics of Matter · Institute of Physics, CAS · ESRF · DESY',
  },
  summary: {
    zh: '在 240–260 GPa 下，五个 La–Sc 氢化物样品的电阻从 258–267 K 开始下降，零电阻温度最高为 243 K。作者还看到磁场压低转变温度、磁阻回滞和周期性振荡。这一页重算上临界场、零电阻的统计误差和磁通周期，并说明哪些结论还缺实验。',
    en: 'At 240–260 GPa, the resistance of five La–Sc hydride samples starts to fall at 258–267 K, and zero resistance is reached at up to 243 K. A magnetic field lowers the transition, and the magnetoresistance shows hysteresis and periodic oscillations. This page recomputes the critical fields, the statistics of zero resistance and the flux period, and shows which conclusions still lack an experiment.',
  },
  highlights: {
    zh: ['改变平均点数，看零电阻的误差怎样缩小', '在 GL 与 WHH 两条曲线间比较上临界场', '按真实比例对照磁通环与 2 µm 的孔'],
    en: ['Average more points to tighten the zero-resistance bound', 'Compare the GL and WHH critical fields', 'Draw the flux loop to scale beside the 2 µm hole'],
  },
  metrics: [
    ['258–267 K', '起始转变温度', 'Onset temperature'],
    ['243 K', '最高零电阻温度', 'Highest zero-resistance T'],
    ['240–260 GPa', '合成压力', 'Synthesis pressure'],
    ['> 280 d', '转变保持稳定', 'Transition stays stable'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const fullText = 'https://www.nature.com/articles/s41586-026-11367-w.pdf'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'evidence', label: { zh: '零电阻有多接近零？', en: 'How close to zero is zero resistance?' } },
  { id: 'critical', label: { zh: '14 T 怎样外推到 200 T？', en: 'From 14 T to about 200 T' } },
  { id: 'loops', label: { zh: '0.12 T 的周期来自多大的环？', en: 'What loop gives a 0.12 T period?' } },
  { id: 'limits', label: { zh: '还缺哪些证据', en: 'What is still missing' } },
]

export const bibtex = `@article{Du2026LaScH,
  author = {Du, Feng and Guo, Chunyu Mark and Minkov, Vasily S. and Kong, Panpan and Mezouar, Mohamed and Wehinger, Bj{\\"o}rn and Glazyrin, Konstantin V. and Drozdov, Alexander P. and Moll, Philip J. W.},
  title = {Evidence for superconductivity onset close to 270 K in pressurized ternary La--Sc--H},
  journal = {Nature},
  volume = {660},
  pages = {1031--1037},
  year = {2026},
  doi = {10.1038/s41586-026-11367-w}
}`
