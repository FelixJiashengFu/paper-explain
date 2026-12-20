import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'attosecond-liquid-hhg',
  category: 'spectroscopy',
  categoryLabel: { zh: '光谱学与结构解析', en: 'Spectroscopy & Structure Elucidation' },
  categoryShortLabel: { zh: '谱学', en: 'Spectroscopy' },
  badge: 'Nature',
  date: '2026-12-09',
  addedAt: '2026-12-20T01:17:03.855Z',
  venue: 'Nature (2026)',
  license: 'CC BY 4.0',
  doi: '10.1038/s41586-026-11387-6',
  doiUrl: 'https://doi.org/10.1038/s41586-026-11387-6',
  title: {
    zh: '盐水中的第 17 次谐波为何变暗？用干涉测量电子再碰撞',
    en: 'Why does the 17th harmonic fade in salt water?',
  },
  originalTitle: 'Attosecond interferometry of electron recollision in solutions',
  authors:
    'Angana Mondal, Nicolas Tancogne-Dejean, George Trenins, Sona Achotian, Meng Han, Tadas Balčiūnas, Zhong Yin, Angel Rubio, Mariana Rossi, Ofer Neufeld, Hans Jakob Wörner',
  affiliation: {
    zh: '苏黎世联邦理工学院、马克斯·普朗克物质结构与动力学研究所、以色列理工学院等',
    en: 'ETH Zürich, Max Planck Institute for the Structure and Dynamics of Matter, Technion and collaborators',
  },
  summary: {
    zh: '水和氯离子都能发出高次谐波。当它们的振幅接近、相位相反时，某一阶谐波会明显变暗。研究者通过不同谐波之间的相位变化，推得电子飞行时间随光子能量每升高 1 eV 增加约 113 阿秒。',
    en: 'Water and chloride both emit high harmonics. Similar amplitudes and opposite phases can dim one harmonic. The phase variation across harmonic orders implies about 113 attoseconds of additional electron transit time per eV of emitted photon energy.',
  },
  highlights: {
    zh: ['改变溶质与溶剂的摩尔比，寻找干涉谷底', '把相位斜率换算成阿秒，与纯液体实验对照'],
    en: [
      'Find the interference minimum by varying the solute-to-solvent mole ratio',
      'Convert the phase slope to attoseconds and check against neat liquids',
    ],
  },
  metrics: [
    { value: { zh: '1,800 nm', en: '1,800 nm' }, label: { zh: '实验驱动波长', en: 'Driving wavelength' } },
    { value: { zh: '11.7 eV', en: '11.7 eV' }, label: { zh: 'H17 光子能量', en: 'H17 photon energy' } },
    {
      value: { zh: '0.98 ± 0.17', en: '0.98 ± 0.17' },
      label: { zh: '干涉对比度绝对值', en: 'Absolute interference contrast' },
    },
    {
      value: { zh: '113 ± 32', en: '113 ± 32' },
      label: { zh: '飞行时间斜率 / as eV⁻¹', en: 'Transit slope / as eV⁻¹' },
    },
  ],
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'paths', label: { zh: '两种测时方法', en: 'Two timing methods' } },
  { id: 'interference', label: { zh: '谐波为何变暗', en: 'Dimming a harmonic' } },
  { id: 'timing', label: { zh: '从相位到阿秒', en: 'From phase to time' } },
  { id: 'limits', label: { zh: '证据与局限', en: 'Evidence and limits' } },
]

export const fullText = 'https://www.nature.com/articles/s41586-026-11387-6.pdf'
export const peerReview =
  'https://static-content.springer.com/esm/art%3A10.1038%2Fs41586-026-11387-6/MediaObjects/41586_2026_11387_MOESM1_ESM.pdf'

export const bibtex = `@article{Mondal2026Attosecond,
  author = {Mondal, Angana and Tancogne-Dejean, Nicolas and Trenins, George and Achotian, Sona and Han, Meng and Balčiūnas, Tadas and Yin, Zhong and Rubio, Angel and Rossi, Mariana and Neufeld, Ofer and Wörner, Hans Jakob},
  title = {{Attosecond interferometry of electron recollision in solutions}},
  journal = {Nature},
  year = {2026},
  doi = {10.1038/s41586-026-11387-6}
}`
