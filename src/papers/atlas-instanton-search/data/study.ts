import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.48550/arXiv.2611.22092'
export const meta: PaperCatalogItem = {
  slug: 'atlas-instanton-search',
  category: 'particle-physics',
  categoryLabel: { zh: '粒子物理', en: 'Particle physics' },
  categoryShortLabel: { zh: '粒子物理', en: 'Particles' },
  badge: 'ATLAS',
  date: '2026-11-17',
  addedAt: '2026-12-20T01:17:03.849Z',
  venue: 'CERN-EP-2026-284 · arXiv:2611.22092',
  license: 'Preprint v2 · CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: 'ATLAS 寻找 QCD 瞬子，3.5σ 的超额意味着什么？',
    en: 'The ATLAS hunt for QCD instantons · How to read a 3.5σ excess',
  },
  originalTitle:
    'Search for the low-mass isotropic signature of QCD instantons in pp collisions at √s = 13 TeV using the ATLAS detector',
  authors: 'ATLAS Collaboration',
  affiliation: {
    zh: '欧洲核子研究中心 · 大型强子对撞机 ATLAS 实验',
    en: 'ATLAS experiment at the Large Hadron Collider, CERN',
  },
  summary: {
    zh: '在 13 TeV 质子碰撞中，ATLAS 找到比背景模型预期更多的低质量、近各向同性事例。试着改变两个分类器的相关程度，看看普通强相互作用过程为何会影响瞬子假说的判断。',
    en: 'ATLAS saw more low-mass, nearly isotropic events than predicted in 13 TeV proton collisions. Vary the dependence between two classifiers to see how ordinary strong interactions complicate the instanton interpretation.',
  },
  highlights: {
    zh: ['从控制区推算背景', '测算残余相关造成的假超额', '对照两种闭合修正与可见截面'],
    en: [
      'Estimate backgrounds from control counts',
      'Test spurious excesses from dependence',
      'Compare two closure corrections and the visible cross section',
    ],
  },
  metrics: [
    ['13 TeV', '碰撞能量', 'Collision energy'],
    ['1.6 nb⁻¹', '积分亮度', 'Integrated luminosity'],
    ['3.5σ', '观测显著性', 'Observed significance'],
    ['2.4 ± 0.7 μb', '信号区可见截面', 'Visible signal cross section'],
  ].map(([value, zh, en]) => ({ value: { zh: value, en: value }, label: { zh, en } })),
}

export const sections: PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览', en: 'Overview' } },
  { id: 'shape', label: { zh: '寻找各向同性', en: 'Seeking isotropy' } },
  { id: 'lab', label: { zh: 'ABCD 背景实验', en: 'ABCD background lab' } },
  { id: 'fit', label: { zh: '读懂拟合结果', en: 'Reading the fit' } },
  { id: 'limits', label: { zh: '证据与局限', en: 'Evidence and limits' } },
]
export const bibtex = `@misc{ATLAS2026instantons,
  author = {{ATLAS Collaboration}},
  title = {Search for the low-mass isotropic signature of {QCD} instantons in $pp$ collisions at $\\sqrt{s}=13$ {TeV} using the {ATLAS} detector},
  year = {2026}, eprint = {2611.22092}, archivePrefix = {arXiv},
  primaryClass = {hep-ex}, doi = {10.48550/arXiv.2611.22092}
}`
