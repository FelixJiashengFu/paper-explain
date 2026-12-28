import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41563-026-02786-1'
export const meta: PaperCatalogItem = {
  slug: 'bifeo3-altermagnetic-textures',
  category: 'magnetism',
  categoryLabel: { zh: '磁性与自旋电子', en: 'Magnetism & Spintronics' },
  categoryShortLabel: { zh: '磁性', en: 'Magnetism' },
  badge: 'BiFeO3',
  date: '2026-10-28',
  addedAt: '2026-12-28T04:35:00Z',
  venue: 'Nature Materials',
  license: '© Springer Nature',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '几 Å 厚的 BiFeO₃：怎样消除“死层”并长出交替磁性？',
    en: 'A few ångströms of BiFeO₃: eliminating the dead layer and growing altermagnetism',
  },
  originalTitle: 'Altermagnetic signatures and topological textures in ultrathin multiferroic BiFeO3',
  authors:
    'Geo Fratian, Maya Ramesh, Xinyan Li, Evangelos Golias, Yousra Nahas, Sebastian Maria Ulrich Schultheis, Julian Skolaut, Marti Checa, Arundhati Ghosal, Evan Krysko, Paul Malinowski, Brendan D. Faeth, Jan Priessnitz, F. C. Fobasso Mbognou, Atsushi Hariki, Kosuke Sakurai, Mizuki Furo, Shashank Kumar Ojha, Morgan Congdon, Shiyu Zhou, Alexander Qualls, Kai Litzius, Christoph Klewe, Peter Meisenheimer, Jan Kuneš, Kyle Shen, Laurent Bellaiche, Libor Šmejkal, Darrell G. Schlom, Yimo Han, Sergei Prokhorenko, Ramamoorthy Ramesh, Paul Stevenson, Angela Wittmann & Lucas Caretta',
  affiliation: {
    zh: '布朗大学 · 康奈尔大学 · 劳伦斯伯克利国家实验室 · 等',
    en: 'Brown University · Cornell University · Lawrence Berkeley National Laboratory · and collaborators',
  },
  summary: {
    zh: '多铁性材料 BiFeO₃ 兼具电极化与磁性，但变薄后“死层”效应会破坏极化。布朗团队把薄膜长在 DyScO₃ 衬底上，用压应变保住结构，并加金属层抵消去极化场；薄到几 Å 仍保持铁电与磁性，还诱导出交替磁特征与拓扑织构。本页用模型曲线与电容估算拆解这项工作。',
    en: 'BiFeO₃ is a multiferroic that combines electric polarization with magnetism, promising low-power memory switched by a tiny voltage. Thinned down, however, a dead layer destroys the polarization. The Brown-led team grows films on a DyScO₃ substrate, whose smaller lattice imposes compressive strain, and adds a second metal layer to cancel the depolarizing field. A few ångströms still switch and stay magnetic, and the engineered stack shows altermagnetic signatures and topological textures. This page plots the dead layer, strain and bit energy to see how far chips remain.',
  },
  highlights: {
    zh: [
      '切换普通衬底与工程化叠层，看极化随厚度怎样存活',
      '调节衬底晶格常数，算压应变的大小',
      '调节单元面积、厚度与介电常数，估算每比特翻转能量',
    ],
    en: [
      'Switch between a plain substrate and the engineered stack to see how polarization survives thinning',
      'Tune the substrate lattice constant to compute the compressive strain',
      'Tune cell area, thickness and permittivity to estimate the energy per switched bit',
    ],
  },
  metrics: [
    { value: { zh: '几 Å', en: 'A few Å' }, label: { zh: '仍保持铁电与磁性', en: 'Still ferroelectric and magnetic' } },
    { value: { zh: '0 死层', en: '0 dead layer' }, label: { zh: '“dead layer” 被消除', en: 'The “dead layer” is eliminated' } },
    { value: { zh: 'DyScO₃', en: 'DyScO₃' }, label: { zh: '提供压应变的衬底', en: 'Substrate that imposes compressive strain' } },
    { value: { zh: '交替磁性', en: 'Altermagnetism' }, label: { zh: '工程层诱导的新磁性', en: 'New magnetism induced by the engineered stack' } },
  ],
}

export const fullText = 'https://www.nature.com/articles/s41563-026-02786-1'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'deadlayer', label: { zh: '“死层”从哪来？', en: 'Where does the dead layer come from?' } },
  { id: 'strain', label: { zh: '压应变怎样保住结构', en: 'How compressive strain preserves the structure' } },
  { id: 'switching', label: { zh: '翻转一比特要多少电压和能量？', en: 'Voltage and energy per switched bit' } },
  { id: 'limits', label: { zh: '离商用芯片还有多远', en: 'How far from a commercial chip?' } },
]

export const bibtex = `@article{Fratian2026BiFeO3,
  author = {Fratian, Geo and Ramesh, Maya and Li, Xinyan and Golias, Evangelos and Nahas, Yousra and Schultheis, Sebastian Maria Ulrich and Skolaut, Julian and Checa, Marti and Ghosal, Arundhati and Krysko, Evan and Malinowski, Paul and Faeth, Brendan D. and Priessnitz, Jan and Fobasso Mbognou, F. C. and Hariki, Atsushi and Sakurai, Kosuke and Furo, Mizuki and Ojha, Shashank Kumar and Congdon, Morgan and Zhou, Shiyu and Qualls, Alexander and Litzius, Kai and Klewe, Christoph and Meisenheimer, Peter and Kune{\\v{s}}, Jan and Shen, Kyle and Bellaiche, Laurent and {\\v{S}}mejkal, Libor and Schlom, Darrell G. and Han, Yimo and Prokhorenko, Sergei and Ramesh, Ramamoorthy and Stevenson, Paul and Wittmann, Angela and Caretta, Lucas},
  title = {Altermagnetic signatures and topological textures in ultrathin multiferroic BiFeO3},
  journal = {Nature Materials},
  year = {2026},
  doi = {10.1038/s41563-026-02786-1}
}`
