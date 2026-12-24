import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41586-026-11440-4'
export const meta: PaperCatalogItem = {
  slug: 'idpfold2-conformational-ensembles',
  category: 'structural-biology',
  categoryLabel: { zh: '结构生物学与蛋白质建模', en: 'Structural Biology & Protein Modelling' },
  categoryShortLabel: { zh: '结构生物', en: 'Struct. Bio.' },
  badge: 'IDPFold2',
  date: '2026-12-16',
  addedAt: '2026-12-24T05:02:00Z',
  venue: 'Nature',
  license: 'CC BY-NC-ND 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '一条序列，一千种构象：怎样检验预测的蛋白质系综？',
    en: 'One sequence, a thousand shapes: how do you test a predicted protein ensemble?',
  },
  originalTitle: 'Conformational ensemble prediction for multidomain proteins and complexes',
  authors: 'Junjie Zhu, Sören von Bülow, Hongyi Liu, Kresten Lindorff-Larsen & Hai-Feng Chen',
  affiliation: {
    zh: '上海交通大学 · 哥本哈根大学',
    en: 'Shanghai Jiao Tong University · University of Copenhagen',
  },
  summary: {
    zh: '许多蛋白质既有折叠结构域，又有不断摆动的无序区，单一结构无法描述它们。IDPFold2 从序列直接生成成百上千个构象，并让不同类型的残基走不同的专家网络。这一页演示专家怎样分配、实验数据怎样给构象重新加权，再看各项测试的样本量能支持多强的结论。',
    en: 'Many proteins combine folded domains with disordered regions that keep moving, so no single structure describes them. IDPFold2 generates hundreds or thousands of conformations directly from sequence and sends different residues to different expert networks. This page shows how experts are chosen and how data reweight an ensemble, then asks how much the benchmark sample sizes can support.',
  },
  highlights: {
    zh: ['改变保留的专家数，观察权重怎样归一', '用回转半径给构象重新加权', '计算稀有状态被采到的概率'],
    en: ['Keep more or fewer experts and see the weights change', 'Reweight an ensemble with a radius of gyration', 'Find the chance of sampling a rare state'],
  },
  metrics: [
    ['439 + 659', 'SAXS 与化学位移蛋白', 'SAXS and chemical-shift proteins'],
    ['≈ 3.3 min', '每个体系 1,000 个构象', 'For 1,000 conformations'],
    ['10 / 16', '结构域运动两态均命中', 'Domain motions, both states'],
    ['7 / 86', '复合物整体误差 < 5 Å', 'Assemblies within 5 Å'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const fullText = 'https://www.nature.com/articles/s41586-026-11440-4.pdf'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'routing', label: { zh: '每个残基该交给谁？', en: 'Which expert handles which residue?' } },
  { id: 'reweight', label: { zh: '实验数据怎样修正系综？', en: 'How do data correct an ensemble?' } },
  { id: 'scorecard', label: { zh: '成绩单该怎样读', en: 'Reading the scorecard' } },
  { id: 'limits', label: { zh: '还做不到什么', en: 'What it cannot do yet' } },
]

export const bibtex = `@article{Zhu2026IDPFold2,
  author = {Zhu, Junjie and von B{\\"u}low, S{\\"o}ren and Liu, Hongyi and Lindorff-Larsen, Kresten and Chen, Hai-Feng},
  title = {Conformational ensemble prediction for multidomain proteins and complexes},
  journal = {Nature},
  year = {2026},
  doi = {10.1038/s41586-026-11440-4}
}`
