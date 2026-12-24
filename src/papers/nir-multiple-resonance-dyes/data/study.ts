import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41557-026-02289-1'
export const meta: PaperCatalogItem = {
  slug: 'nir-multiple-resonance-dyes',
  category: 'chemical-biology',
  categoryLabel: { zh: '化学生物学与荧光成像', en: 'Chemical Biology & Fluorescence' },
  categoryShortLabel: { zh: '化学生物', en: 'Chem. Bio.' },
  badge: 'oO6R',
  date: '2026-12-22',
  addedAt: '2026-12-24T05:03:00Z',
  venue: 'Nature Chemistry',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '近红外染料为什么总是偏暗？把氧原子换个位置就亮了 94 倍',
    en: 'Why are near-infrared dyes dim? Moving one oxygen makes a dye 94 times brighter',
  },
  originalTitle: 'A multiple-resonance-effect-inspired strategy to enhance the brightness of near-infrared fluorophores',
  authors:
    'Xinqi Zhou, Kayla J. Belavek, Ruwen Yin, Yuan Fang, Julia L. McAfee, Lauren Lesiak, Kunyan Zhang, Mao-Rui Cai, Jiang He, Eran Rabani, Graham R. Fleming, Cliff I. Stains & Evan W. Miller',
  affiliation: {
    zh: '加州大学伯克利分校 · 弗吉尼亚大学 · 内布拉斯加大学林肯分校 · 耶路撒冷希伯来大学 · 劳伦斯伯克利国家实验室',
    en: 'UC Berkeley · University of Virginia · University of Nebraska–Lincoln · Hebrew University of Jerusalem · Lawrence Berkeley National Laboratory',
  },
  summary: {
    zh: '染料的发射波长越长，激发态能量越容易变成分子振动，荧光就越弱。作者借用 OLED 中的多重共振思路，把烷氧基放在吸电子桥基的邻位，同时提高吸光能力和量子产率。这一页比较邻位与对位异构体，计算能隙定律，并解释为什么越暗的染料提升越大。',
    en: 'The longer a dye’s emission wavelength, the more easily its excited-state energy turns into vibration and the weaker its fluorescence. Borrowing the multiple-resonance idea from OLEDs, the authors place alkoxy groups ortho to an electron-withdrawing bridge, which raises both absorption and quantum yield. This page compares the ortho and para isomers, evaluates the energy gap law and shows why the dimmest dyes gain the most.',
  },
  highlights: {
    zh: ['切换邻位与对位，比较亮度的两个因子', '拉长发射波长，看非辐射衰减怎样加快', '用一个比值解释量子产率提升的上限'],
    en: ['Switch between ortho and para to split brightness into two factors', 'Lengthen the wavelength to speed up non-radiative decay', 'See what caps the gain in quantum yield'],
  },
  metrics: [
    ['94 ×', '邻位比对位更亮', 'Ortho over para isomer'],
    ['242 ×', '酮桥染料的最大提升', 'Largest gain, ketone bridge'],
    ['643 nm', '改造开始有益的波长', 'Wavelength where it starts to help'],
    ['716 nm', '砜染料实测发射峰', 'Measured sulfone emission'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const fullText = 'https://www.nature.com/articles/s41557-026-02289-1.pdf'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'design', label: { zh: '邻位还是对位？', en: 'Ortho or para?' } },
  { id: 'gap', label: { zh: '波长越长，为什么越暗？', en: 'Why do longer wavelengths dim?' } },
  { id: 'boost', label: { zh: '哪些染料提升最大？', en: 'Which dyes gain the most?' } },
  { id: 'limits', label: { zh: '预测、应用与边界', en: 'Prediction, use and limits' } },
]

export const bibtex = `@article{Zhou2026MultipleResonance,
  author = {Zhou, Xinqi and Belavek, Kayla J. and Yin, Ruwen and Fang, Yuan and McAfee, Julia L. and Lesiak, Lauren and Zhang, Kunyan and Cai, Mao-Rui and He, Jiang and Rabani, Eran and Fleming, Graham R. and Stains, Cliff I. and Miller, Evan W.},
  title = {A multiple-resonance-effect-inspired strategy to enhance the brightness of near-infrared fluorophores},
  journal = {Nature Chemistry},
  year = {2026},
  doi = {10.1038/s41557-026-02289-1}
}`
