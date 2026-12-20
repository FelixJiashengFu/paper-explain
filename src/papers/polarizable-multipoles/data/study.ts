import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'polarizable-multipoles',
  category: 'molecular-simulation',
  categoryLabel: { zh: '分子模拟与计算化学', en: 'Molecular Simulation & Computational Chemistry' },
  categoryShortLabel: { zh: '分子模拟', en: 'Mol. Sim.' },
  badge: 'NatCom',
  date: '2026-12-19',
  addedAt: '2026-12-20T01:17:03.863Z',
  venue: 'Nature Communications · Article in Press (2026)',
  license: 'CC BY 4.0',
  doi: '10.1038/s41467-026-79891-x',
  doiUrl: 'https://doi.org/10.1038/s41467-026-79891-x',
  title: {
    zh: '让机器学习原子势感知远处的电场',
    en: 'Teaching interatomic potentials to sense distant electric fields',
  },
  originalTitle: 'Polarizable atomic multipoles for learning long-range electrostatics',
  authors:
    'Yoonjae Park, Dongjin Kim, Daniel S. King, Nam H. Đáo, Roya Savoj, Sebastien Hamel, Xiaoyu Wang, Bingqing Cheng',
  affiliation: {
    zh: '加州大学伯克利分校、劳伦斯利弗莫尔国家实验室、劳伦斯伯克利国家实验室',
    en: 'UC Berkeley, Lawrence Livermore National Laboratory and Lawrence Berkeley National Laboratory',
  },
  summary: {
    zh: '只用能量和力训练的模型，能否预言电场响应？作者从局部环境学习电荷、偶极矩和四极矩，再用一次线性响应处理远处电场。四种架构的对照说明，收益既取决于体系，也取决于短程模型。',
    en: 'Can energy and force labels teach a model electrical response? Local charges, dipoles and quadrupoles generate a distant field, followed by a single response step. Four architectures reveal how the gain depends on both the system and the short-range model.',
  },
  highlights: {
    zh: ['改变电场与极化率，求诱导偶极的能量最低点', '在 128 个力误差均值中比较多极矩阶数和响应项'],
    en: [
      'Minimize the induced-dipole energy as the field and polarizability change',
      'Compare 128 mean force errors across multipole and response models',
    ],
  },
  metrics: [
    { value: { zh: '4', en: '4' }, label: { zh: '短程模型架构', en: 'Short-range architectures' } },
    { value: { zh: '4', en: '4' }, label: { zh: '基准体系', en: 'Benchmark systems' } },
    { value: { zh: '3', en: '3' }, label: { zh: '每种配置训练次数', en: 'Runs per setting' } },
    {
      value: { zh: '≈69%', en: '≈69%' },
      label: { zh: '水中 MACE 力误差降幅（全项）', en: 'Water · full MACE force error reduction' },
    },
  ],
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'hierarchy', label: { zh: '短程之外的静电', en: 'Beyond the cutoff' } },
  { id: 'dipole', label: { zh: '诱导偶极的能量最低点', en: 'An induced dipole at equilibrium' } },
  { id: 'benchmark', label: { zh: '长程项能降低多少误差', en: 'Force error across systems' } },
  { id: 'limits', label: { zh: '从力到光谱', en: 'From forces to spectra' } },
]

export const fullText = 'https://www.nature.com/articles/s41467-026-79891-x_reference.pdf'
export const supplement =
  'https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-026-79891-x/MediaObjects/41467_2026_79891_MOESM1_ESM.pdf'

export const bibtex = `@article{Park2026Multipoles,
  author = {Park, Yoonjae and Kim, Dongjin and King, Daniel S. and Đáo, Nam H. and Savoj, Roya and Hamel, Sebastien and Wang, Xiaoyu and Cheng, Bingqing},
  title = {{Polarizable atomic multipoles for learning long-range electrostatics}},
  journal = {Nature Communications},
  year = {2026},
  doi = {10.1038/s41467-026-79891-x}
}`
