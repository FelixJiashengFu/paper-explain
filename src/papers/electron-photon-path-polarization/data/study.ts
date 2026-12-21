import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41567-026-03508-9'
const originalTitle = 'Observation of quantum entanglement between free electrons and photons'
export const meta: PaperCatalogItem = {
  slug: 'electron-photon-path-polarization',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'PPT',
  date: '2026-12-09',
  addedAt: '2026-12-21T00:25:17Z',
  venue: 'Nature Physics',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '电子走哪条路？用光子偏振和干涉条纹验证纠缠',
    en: 'How electron paths and photon polarization reveal entanglement',
  },
  originalTitle,
  authors: 'Jan-Wilke Henke, Hao Jeng, Murat Sivis & Claus Ropers',
  affiliation: {
    zh: '马克斯·普朗克多学科科学研究所、哥廷根大学第四物理研究所',
    en: 'Max Planck Institute for Multidisciplinary Sciences and 4th Physical Institute, University of Göttingen',
  },
  summary: {
    zh: '光子的偏振能提示电子从棱镜哪侧经过。仅凭这条线索，经典的随机分路也能解释结果。研究者进一步按偏振对电子干涉条纹分组，从多组测量重建联合量子态，发现它越过了可分态的界限。',
    en: 'Photon polarization gives a clue about the side of the prism an electron passed. A random choice of path could explain that clue alone. Sorting electron fringes by photon outcome in several bases allowed the team to reconstruct a joint state that rules out every separable mixture.',
  },
  highlights: {
    zh: [
      '切换图 3 的三组波片角度，比较两路符合计数',
      '对图 4 的平均密度矩阵做部分转置',
      '加入白噪声，比较两种纠缠判据',
    ],
    en: [
      'Explore three wave-plate settings from Fig. 3',
      'Partially transpose the mean density matrix from Fig. 4',
      'Add white noise and compare two entanglement tests',
    ],
  },
  metrics: [
    ['80 keV', '入射电子能量', 'Electron energy'],
    ['≈ 510 nm', '电子束间距', 'Beam spacing'],
    ['0.543 ± 0.008', '贝尔态保真度', 'Bell fidelity'],
    ['−0.059 ± 0.008', '部分转置最小本征值', 'Minimum PT eigenvalue'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const sections: PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'paths', label: { zh: '路径与偏振', en: 'Paths and polarization' } },
  { id: 'fringes', label: { zh: '切换实测干涉条纹', en: 'Measured fringes' } },
  { id: 'matrix', label: { zh: '检验联合量子态', en: 'Test the joint state' } },
  { id: 'posterior', label: { zh: '七个标准差从何而来', en: 'Why seven sigma?' } },
  { id: 'limits', label: { zh: '证据边界与数据来源', en: 'Scope and sources' } },
]

export const bibtex = `@article{Henke2026Entanglement,
  author = {Henke, Jan-Wilke and Jeng, Hao and Sivis, Murat and Ropers, Claus},
  title = {${originalTitle}},
  journal = {Nature Physics},
  year = {2026}, month = dec,
  doi = {${doi}}
}`
