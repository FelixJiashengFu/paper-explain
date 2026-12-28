import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1002/adfm.79780'
export const meta: PaperCatalogItem = {
  slug: 'transparent-densified-wood',
  category: 'biomaterials',
  categoryLabel: { zh: '生物基与结构材料', en: 'Bio-based & Structural Materials' },
  categoryShortLabel: { zh: '生物基材料', en: 'Bio-based' },
  badge: 'Wood',
  date: '2026-11-27',
  addedAt: '2026-12-28T04:05:00Z',
  venue: 'Advanced Functional Materials e79780',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '不压也能致密：木材怎样靠化学变透明、变强？',
    en: 'No press needed: how chemistry makes wood transparent and strong',
  },
  originalTitle:
    'Chemical Insights Into Wood Self-Densification for the Design of High-Performance Transparent Materials',
  authors:
    'Lukas Marcos Celada, Xiaoying Xu, Jonas Engqvist, Bin Chen, Yuanyuan Li & Peter Olsén',
  affiliation: {
    zh: '瑞典林雪平大学有机电子实验室（LOE）',
    en: 'Laboratory of Organic Electronics (LOE), Linköping University, Sweden',
  },
  summary: {
    zh: '林雪平大学团队用化学浴去掉轻木的木质素和半纤维素，保留纤维素骨架，再经琥珀酰化改性，丙酮和水冲洗后自然晾干，得到透明、柔韧的薄膜，全程无需机械压缩。其比强度与铝相当，是尼龙和聚丙烯的数倍。本页复算琥珀酰化增重、孔隙率与比强度，并讨论这一自致密化工艺离应用的差距。',
    en: 'At Linköping University, researchers start from balsa wood and use a sequence of chemical baths to strip out lignin and hemicellulose while keeping the cellulose scaffold. Succinylation then modifies the scaffold; after rinsing with acetone and water, it dries in air into a transparent, flexible cellulose film, with no mechanical pressing at any stage. Its specific strength rivals aluminium and is several times that of nylon and polypropylene. This page rebuilds the succinylation mass gain, porosity and specific strength, and asks what still stands between the lab result and a product.',
  },
  highlights: {
    zh: [
      '拖动琥珀酰化度，看质量增益怎样随取代度线性上升',
      '调节薄膜密度与拉伸强度，对照铝、尼龙、聚丙烯的比强度',
      '改变薄膜厚度与散射，看透光率怎样按指数衰减',
    ],
    en: [
      'Slide the succinylation degree and watch the mass gain rise linearly',
      'Tune film density and tensile strength against aluminium, nylon and polypropylene',
      'Change film thickness and scattering to watch transmittance fall exponentially',
    ],
  },
  metrics: [
    {
      value: { zh: '≈ Al', en: '≈ Al' },
      label: { zh: '比强度与铝相当', en: 'Specific strength on par with aluminium' },
    },
    {
      value: { zh: '数倍', en: 'several ×' },
      label: { zh: '相对尼龙与聚丙烯的比强度', en: 'Specific strength vs nylon and polypropylene' },
    },
    {
      value: { zh: '无机械压缩', en: 'no press' },
      label: { zh: '纯化学致密化', en: 'Purely chemical densification' },
    },
    {
      value: { zh: '透明·柔韧', en: 'clear & flexible' },
      label: { zh: '同时具备两种特性', en: 'Both properties in one film' },
    },
  ],
}

export const fullText = 'https://doi.org/10.1002/adfm.79780'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  {
    id: 'chemistry',
    label: { zh: '化学浴、琥珀酰化与“不压就致密”', en: 'Chemical baths, succinylation and self-densification' },
  },
  { id: 'density', label: { zh: '不压缩，孔隙去哪了？', en: 'No pressing: where does the porosity go?' } },
  {
    id: 'strength',
    label: { zh: '比强度：和铝、尼龙、聚丙烯比一比', en: 'Specific strength beside aluminium, nylon and polypropylene' },
  },
  { id: 'limits', label: { zh: '基础研究离材料应用还有多远', en: 'How far from a material?' } },
]

export const bibtex = `@article{Celada2026Wood,
  author = {Celada, Lukas Marcos and Xu, Xiaoying and Engqvist, Jonas and Chen, Bin and Li, Yuanyuan and Ols{\\'e}n, Peter},
  title = {Chemical Insights Into Wood Self-Densification for the Design of High-Performance Transparent Materials},
  journal = {Advanced Functional Materials},
  pages = {e79780},
  year = {2026},
  doi = {10.1002/adfm.79780}
}`
