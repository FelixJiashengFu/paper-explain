import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41586-026-11295-9'
export const meta: PaperCatalogItem = {
  slug: 'eusi-p-wave-magnetism',
  category: 'magnetism',
  categoryLabel: { zh: '磁性与自旋电子', en: 'Magnetism & Spintronics' },
  categoryShortLabel: { zh: '磁性', en: 'Magnetism' },
  badge: 'EuSi',
  date: '2026-11-18',
  addedAt: '2026-12-28T04:30:00Z',
  venue: 'Nature 659, 947–954',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '简单金属 EuSi 里，为什么电子动量相反、自旋也相反？',
    en: 'In a simple metal EuSi, why do opposite momenta carry opposite spins?',
  },
  originalTitle: 'Evidence for p-wave magnetism in electronic band structure of metallic EuSi',
  authors:
    'Erjian Cheng, Yixing Yang, Yifan Gao, Jan Priessnitz, Yiqing Hao, Jieyi Liu, Rui Lou, Alexander Fedorov, Mengyu Yao, Yuri Prots, Houke Chen, Ralf Koban, Xuemin Shi, Ying-Ting Chan, Ulrich Burkhardt, Berit H. Goodge, Walter Schnelle, Vicky Hasse, Jaafar Ansari, Zhuocheng Lu, Peter Bencok, Gerrit van der Laan, Makoto Hashimoto, Donghui Lu, Jacek Osiecki, Zhanfeng Liu, Shengtao Cui, Jaime Sánchez-Barriga, Oliver Rader, Yulin Chen, Hua Wang, Jiadong Zang, Leila Noohinejad, Weida Wu, Libor Šmejkal, Junwei Liu, Zhongkai Liu & Claudia Felser',
  affiliation: {
    zh: '马克斯·普朗克固体化学物理研究所 · 上海科技大学 · 香港科技大学 · 等 19 家机构',
    en: 'Max Planck Institute for Chemical Physics of Solids · ShanghaiTech University · HKUST · 19 institutions',
  },
  summary: {
    zh: 'EuSi 是组成简单的金属间化合物。约 33–62 K 时 Eu 磁矩盘成螺旋，净磁化为零；电子动量相反时自旋极化相反，形成奇宇称的 p 波磁性。中子衍射与自旋分辨 ARPES 看到超过 100 meV 的劈裂，相邻磁布里渊区符号交替，并形成约 10 µm 的手性磁畴。本页用模型曲线与温标换算拆解证据。',
    en: 'EuSi is a simple intermetallic compound. Between about 33 and 62 K its Eu moments wind into a helix with zero net magnetization, and electrons with opposite momentum carry opposite spin polarization — an odd-parity, p-wave spin texture. Neutron scattering, ARPES and spin-resolved ARPES see a magnetic splitting above 100 meV, a spin polarization that alternates between neighbouring magnetic Brillouin zones, and chiral domains about 10 µm across. This page unpacks the parity, the helix and the temperature window.',
  },
  highlights: {
    zh: [
      '在 p 波、d 波与无极化三种情形间切换，看 P(k) 是否反号',
      '拖动螺旋匝数与初相位，看净磁化何时严格为零',
      '滑动温度，对照 33–62 K 温区与华氏度换算',
    ],
    en: [
      'Switch among p-wave, d-wave and unpolarized cases to see whether P(k) flips sign',
      'Drag the number of turns and the phase to see when the net magnetization vanishes',
      'Slide the temperature across the 33–62 K window and its Fahrenheit equivalent',
    ],
  },
  metrics: [
    { value: { zh: '33–62 K', en: '33–62 K' }, label: { zh: '螺旋磁序温区', en: 'Helical magnetic window' } },
    { value: { zh: '> 100 meV', en: '> 100 meV' }, label: { zh: '磁致能带劈裂', en: 'Magnetic band splitting' } },
    { value: { zh: '≈ 10 µm', en: '≈ 10 µm' }, label: { zh: '手性磁畴尺寸', en: 'Chiral domain size' } },
    { value: { zh: 'M = 0', en: 'M = 0' }, label: { zh: '净磁化强度', en: 'Net magnetization' } },
  ],
}

export const fullText = 'https://www.nature.com/articles/s41586-026-11295-9'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'spiral', label: { zh: '螺旋磁序只活在 33–62 K', en: 'A helical order confined to 33–62 K' } },
  { id: 'parity', label: { zh: '奇宇称：P(k) = −P(−k)', en: 'Odd parity: P(k) = −P(−k)' } },
  { id: 'zones', label: { zh: '相邻磁布里渊区符号交替', en: 'Sign alternation between magnetic Brillouin zones' } },
  { id: 'limits', label: { zh: '哪些预言还没被演示', en: 'Which predictions remain undemonstrated' } },
]

export const bibtex = `@article{Cheng2026EuSi,
  author = {Cheng, Erjian and Yang, Yixing and Gao, Yifan and Priessnitz, Jan and Hao, Yiqing and Liu, Jieyi and Lou, Rui and Fedorov, Alexander and Yao, Mengyu and Prots, Yuri and Chen, Houke and Koban, Ralf and Shi, Xuemin and Chan, Ying-Ting and Burkhardt, Ulrich and Goodge, Berit H. and Schnelle, Walter and Hasse, Vicky and Ansari, Jaafar and Lu, Zhuocheng and Bencok, Peter and van der Laan, Gerrit and Hashimoto, Makoto and Lu, Donghui and Osiecki, Jacek and Liu, Zhanfeng and Cui, Shengtao and S{\\'a}nchez-Barriga, Jaime and Rader, Oliver and Chen, Yulin and Wang, Hua and Zang, Jiadong and Noohinejad, Leila and Wu, Weida and {\\v{S}}mejkal, Libor and Liu, Junwei and Liu, Zhongkai and Felser, Claudia},
  title = {Evidence for p-wave magnetism in electronic band structure of metallic EuSi},
  journal = {Nature},
  volume = {659},
  pages = {947--954},
  year = {2026},
  doi = {10.1038/s41586-026-11295-9}
}`
