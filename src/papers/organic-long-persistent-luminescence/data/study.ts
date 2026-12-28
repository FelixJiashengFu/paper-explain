import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41467-026-80034-5'
export const meta: PaperCatalogItem = {
  slug: 'organic-long-persistent-luminescence',
  category: 'luminescent-materials',
  categoryLabel: { zh: '发光与光电子材料', en: 'Luminescent & Optoelectronic Materials' },
  categoryShortLabel: { zh: '发光材料', en: 'Luminescent' },
  badge: 'OLPL',
  date: '2026-12-17',
  addedAt: '2026-12-28T04:40:00Z',
  venue: 'Nature Communications 17, 12204',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '不用稀土的有机长余辉：亮度和时长由什么决定？',
    en: 'Organic long-persistent luminescence without rare earths: what sets brightness and duration?',
  },
  originalTitle: 'Designing charge carrier and exciton dynamics for efficient organic long-persistent luminescence',
  authors: 'Rengo Yoshioka, Liliia Moshniaha & Ryota Kabe',
  affiliation: {
    zh: '冲绳科学技术大学院大学（OIST）有机光电子单元',
    en: 'Organic Optoelectronics Unit, Okinawa Institute of Science and Technology (OIST)',
  },
  summary: {
    zh: '有机长余辉（OLPL）不用稀土：给体、受体与陷阱分子吸光成电荷转移态，电荷被捕获后缓慢释放发光。效率取决于产生、存储与发光三步，由能级匹配调控；空穴输运更耐氧，TADF 把 CT 态转为 LE 态，能量传递可调色。本页复算陷阱深度与时长。',
    en: 'Organic long-persistent luminescence (OLPL) needs no rare-earth elements. A blend of donor, acceptor and trap molecules absorbs light, forms charge-transfer states, separates charges into traps and releases them slowly to recombine and emit. Efficiency depends on three tunable steps: charge generation, charge storage and conversion to light. Hole transport can improve resistance to oxygen, TADF molecules convert poorly emitting CT states into locally excited states, and energy transfer tunes the afterglow colour. This page uses Arrhenius models to explore trap depth, visible duration and quantum yield.',
  },
  highlights: {
    zh: [
      '拖动陷阱深度，看脱陷速率和陷阱寿命怎样跨越多个数量级',
      '调节初始亮度与衰减时间常数，读出余辉降到人眼阈值的时长',
      '改变 ΔE_ST，观察 RISC 速率与三步量子产率怎样联动',
    ],
    en: [
      'Vary the trap depth to watch the detrapping rate and lifetime span orders of magnitude',
      'Set initial brightness and decay time to read how long the afterglow stays above the eye threshold',
      'Change ΔE_ST and watch the RISC rate and three-step quantum yield respond together',
    ],
  },
  metrics: [
    { value: { zh: '无稀土', en: 'Rare-earth-free' }, label: { zh: '全有机分子', en: 'All-organic molecules' } },
    { value: { zh: '3 步', en: '3 steps' }, label: { zh: '电荷产生 · 存储 · 发光', en: 'Generate · store · emit' } },
    { value: { zh: 'TADF', en: 'TADF' }, label: { zh: '把 CT 态转为 LE 态', en: 'CT-to-LE state conversion' } },
    { value: { zh: '可调', en: 'Tunable' }, label: { zh: '余辉颜色', en: 'Afterglow colour' } },
  ],
}

export const fullText = 'https://www.nature.com/articles/s41467-026-80034-5'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'trap', label: { zh: '电荷怎样被抓住又放出', en: 'How charges are trapped and released' } },
  { id: 'decay', label: { zh: '余辉能亮多久', en: 'How long the afterglow stays visible' } },
  { id: 'tadf', label: { zh: '把暗的 CT 态变成亮的 LE 态', en: 'Turning dark CT states into bright LE states' } },
  { id: 'limits', label: { zh: '优势、用途与边界', en: 'Strengths, uses and limits' } },
]

export const bibtex = `@article{Yoshioka2026OLPL,
  author = {Yoshioka, Rengo and Moshniaha, Liliia and Kabe, Ryota},
  title = {Designing charge carrier and exciton dynamics for efficient organic long-persistent luminescence},
  journal = {Nature Communications},
  volume = {17},
  pages = {12204},
  year = {2026},
  doi = {10.1038/s41467-026-80034-5}
}`
