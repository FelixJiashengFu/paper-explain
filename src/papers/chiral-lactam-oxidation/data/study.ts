import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41557-026-02296-2'
const originalTitle = 'Scalable enantioselective oxidation of aliphatic N-heterocycles via catalytic hydride abstraction'
const authors = [
  ['Nguyen', 'Le'],
  ['Javier', 'Izquierdo-Ferrer'],
  ['Flora', 'Fan'],
  ['Bartosz', 'Górski'],
  ['Russell', 'Smith'],
  ['Julia', 'Masuda'],
  ['Jonas', 'Rein'],
  ['Nicholas G.', 'Cowper'],
  ['Jonas K.', 'Widness'],
  ['Benoit', 'Cardinal-David'],
  ['Abigail G.', 'Doyle'],
  ['Eric A.', 'Voight'],
  ['Song', 'Lin'],
]

export const meta: PaperCatalogItem = {
  slug: 'chiral-lactam-oxidation',
  category: 'organic-synthesis',
  categoryLabel: { zh: '有机合成', en: 'Organic synthesis' },
  categoryShortLabel: { zh: '有机合成', en: 'Synthesis' },
  badge: 'C–H',
  date: '2026-12-16',
  addedAt: '2026-12-21T00:25:20Z',
  venue: 'Nature Chemistry',
  license: 'CC BY-NC-ND 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '氧化环的一侧，为什么另一端会出现手性？',
    en: 'How can oxidation on one side of a ring create chirality across it?',
  },
  originalTitle,
  authors: authors.map(([first, last]) => first + ' ' + last).join(', '),
  affiliation: {
    zh: '斯坦福大学、康奈尔大学、艾伯维全球药物研发部、加州大学洛杉矶分校',
    en: 'Stanford University, Cornell University, AbbVie Global Pharmaceutical R&D and UCLA',
  },
  summary: {
    zh: '在对称的含氮环上，氮两侧的碳看起来完全一样。Le 等用手性氧铵离子优先从一侧夺取氢负离子，把吡咯烷和哌啶衍生物转化为手性内酰胺。给催化剂偏爱的一侧换上氘，产物比例就从 97∶3 变成了 85∶15。',
    en: 'In a symmetric cyclic amine, the carbons flanking nitrogen look identical. Le and colleagues used a chiral oxoammonium ion to take a hydride preferentially from one side and make chiral lactams. Replacing hydrogen with deuterium on the preferred side shifted the product ratio from 97:3 to 85:15.',
  },
  highlights: {
    zh: ['切换氧化位置，辨认远端手性中心', '通过氘标记复算动力学同位素效应', '比较四条过渡态路径与实测产物比'],
    en: ['Switch oxidation sites to reveal a remote stereocentre', 'Recover the kinetic isotope effect', 'Compare four transition states with the measured ratio'],
  },
  metrics: [
    ['99:1', '内酰胺 28 对映体比', 'Lactam 28 e.r.'],
    ['5.71', 'S1 动力学同位素效应', 'Kinetic isotope effect for S1'],
    ['22 g', '制备 4 的投料规模', 'Substrate charge for 4'],
    ['43%', '四步制备 42 总收率', 'Four-step yield of 42'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const bibtex = `@article{Le2026chiralLactams,
  author = {${authors.map(([first, last]) => last + ', ' + first).join(' and ')}},
  title = {Scalable enantioselective oxidation of aliphatic {N}-heterocycles via catalytic hydride abstraction},
  journal = {Nature Chemistry},
  year = {2026},
  doi = {${doi}}
}`

export const sections: PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'symmetry', label: { zh: '两条环路与手性', en: 'Two routes around a ring' } },
  { id: 'catalyst', label: { zh: '催化剂如何选边', en: 'How the catalyst chooses' } },
  { id: 'isotope', label: { zh: '氘标记实验', en: 'A deuterium test' } },
  { id: 'barriers', label: { zh: '四个过渡态', en: 'Four transition states' } },
  { id: 'scope', label: { zh: '底物与合成放大', en: 'Scope and scale-up' } },
  { id: 'limits', label: { zh: '证据边界与来源', en: 'Evidence and sources' } },
]

// Table 2, PDF p.6. Separate the two columns of experimental data from derived ee.
export const scope = [
  [1, '氘标记母体内酰胺', 'Precursor for labelling', 76, 97],
  [2, '稠合环丙烷', 'Fused cyclopropane', 95, 94],
  [4, '奈玛特韦片段', 'Nirmatrelvir building block', 74, 94],
  [7, '米格列奈片段', 'Mitiglinide building block', 98, 86],
  [8, '四个相邻立体中心', 'Four contiguous stereocentres', 92, 93],
  [11, '含酯基', 'Ester substituent', 78, 98],
  [28, '芳基砜', 'Aryl sulfone', 80, 99],
  [33, '苯基取代', 'Phenyl substituent', 50, 81],
  [36, '特泊替尼片段', 'Tepotinib building block', 42, 82],
] as const
