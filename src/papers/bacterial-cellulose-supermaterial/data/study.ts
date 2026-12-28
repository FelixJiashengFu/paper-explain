import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41467-025-60242-1'
export const meta: PaperCatalogItem = {
  slug: 'bacterial-cellulose-supermaterial',
  category: 'biomaterials',
  categoryLabel: { zh: '生物基与结构材料', en: 'Bio-based & Structural Materials' },
  categoryShortLabel: { zh: '生物基材料', en: 'Bio-based' },
  badge: 'BC',
  date: '2025-07-01',
  addedAt: '2026-12-28T04:10:00Z',
  venue: 'Nature Communications 16, 5825',
  license: 'CC BY-NC-ND 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '转起来培养：细菌长出的纤维素为何更结实、更散热？',
    en: 'Stirred, not random: how flow aligns bacterial cellulose up to 553 MPa',
  },
  originalTitle: 'Flow-induced 2D nanomaterials intercalated aligned bacterial cellulose',
  authors:
    'M. A. S. R. Saadi, Yufei Cui, Shyam P. Bhakta, Sakib Hassan, Vijay Harikrishnan, Ivan R. Siqueira, Matteo Pasquali, Matthew Bennett, Pulickel M. Ajayan & Muhammad M. Rahman',
  affiliation: {
    zh: '莱斯大学 · 休斯顿大学',
    en: 'Rice University · University of Houston',
  },
  summary: {
    zh: '论文 2025 年 7 月正式发表于 Nature Communications，2026 年 12 月再被 ScienceDaily 报道，本页把它作为材料专题补充。莱斯团队用旋转生物反应器引导产纤维素细菌定向运动，使纳米纤丝取向排列；取向薄膜拉伸强度最高 436 MPa，生长中掺入氮化硼纳米片后约 553 MPa、提升约 27%，散热速率为对照的 3 倍。',
    en: 'Formally published in July 2025 in Nature Communications and reported again by ScienceDaily in December 2026, this Rice-led study grows bacterial cellulose under flow. A rotating bioreactor steers the motion of cellulose-producing bacteria, so the nanofibrils align instead of lying at random. The aligned sheet reaches a tensile strength of 436 MPa. Adding boron nitride nanosheets during growth gives a hybrid at about 553 MPa, roughly 27% above the strongest unmodified sample, while heat spreads three times faster. This page adds the paper as a materials-topic supplement and recomputes its strength and heat numbers.',
  },
  highlights: {
    zh: [
      '拖动取向效率 η，看有效强度怎样从随机取向走到 436 MPa',
      '改变 ⟨cos²θ⟩，看 Hermans 取向因子怎样从 −0.5 变到 1',
      '调导热提升倍数，看热点温升按 1/k 降低、3 倍时降到三分之一',
    ],
    en: [
      'Slide the alignment efficiency η and watch effective strength run from random to 436 MPa',
      'Vary ⟨cos²θ⟩ and follow the Hermans orientation factor from −0.5 to 1',
      'Raise thermal conductivity and watch the hotspot rise fall as 1/k, to one third at 3×',
    ],
  },
  metrics: [
    {
      value: { zh: '436 MPa', en: '436 MPa' },
      label: { zh: '取向细菌纤维素拉伸强度', en: 'Aligned bacterial cellulose, tensile strength' },
    },
    {
      value: { zh: '553 MPa', en: '553 MPa' },
      label: { zh: '掺氮化硼纳米片的杂化材料', en: 'Hybrid with boron nitride nanosheets' },
    },
    {
      value: { zh: '+27%', en: '+27%' },
      label: { zh: '相对最强未添加样品', en: 'Over the strongest unmodified sample' },
    },
    {
      value: { zh: '3×', en: '3×' },
      label: { zh: '散热速率（对照样品）', en: 'Heat dissipation rate vs control' },
    },
  ],
}

export const fullText = 'https://www.nature.com/articles/s41467-025-60242-1'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'alignment', label: { zh: '流动怎样让纤丝排成一条线？', en: 'How does flow align the fibrils?' } },
  { id: 'hybrid', label: { zh: '氮化硼纳米片是在哪一步加进去的？', en: 'At which step do boron nitride sheets enter?' } },
  { id: 'heat', label: { zh: '三倍散热意味着什么？', en: 'What does threefold heat spreading mean?' } },
  { id: 'limits', label: { zh: '2025 年的论文，2026 年为何又被提起？', en: 'Why is a 2025 paper back in the news in 2026?' } },
]

export const bibtex = `@article{Saadi2025BacterialCellulose,
  author = {Saadi, M. A. S. R. and Cui, Yufei and Bhakta, Shyam P. and Hassan, Sakib and Harikrishnan, Vijay and Siqueira, Ivan R. and Pasquali, Matteo and Bennett, Matthew and Ajayan, Pulickel M. and Rahman, Muhammad M.},
  title = {Flow-induced 2D nanomaterials intercalated aligned bacterial cellulose},
  journal = {Nature Communications},
  volume = {16},
  pages = {5825},
  year = {2025},
  doi = {10.1038/s41467-025-60242-1}
}`
