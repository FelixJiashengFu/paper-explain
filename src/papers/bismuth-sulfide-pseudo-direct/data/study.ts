import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41586-026-11223-x'
export const meta: PaperCatalogItem = {
  slug: 'bismuth-sulfide-pseudo-direct',
  category: 'photovoltaics',
  categoryLabel: { zh: '光伏材料与能源转换', en: 'Photovoltaics & Energy Conversion' },
  categoryShortLabel: { zh: '光伏能源', en: 'Solar PV' },
  badge: 'Bi2S3',
  date: '2026-10-28',
  addedAt: '2026-12-28T04:20:00Z',
  venue: 'Nature 659, 76–82',
  license: 'CC BY 4.0',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '伪直接半导体 Bi₂S₃：强吸光与慢复合能兼得吗？',
    en: 'A pseudo-direct semiconductor with strong absorption and slow recombination: can Bi₂S₃ have both?',
  },
  originalTitle: 'Delayed electron–hole recombination in a pseudo-direct semiconductor',
  authors:
    'Marcello Righetto, Debalina Banerjee, Zhenglin Jia, Joshua R. S. Lilly, Vincent J.-Y. Lim, Snigdha Lal, Siyu Yan, Jae Eun Lee, Jay B. Patel, Michael B. Johnston, Qianqian Lin, Marina R. Filip & Laura M. Herz',
  affiliation: {
    zh: '牛津大学物理系 · 武汉大学',
    en: 'Department of Physics, University of Oxford · Wuhan University',
  },
  summary: {
    zh: '强吸光与慢复合常难兼得。Bi₂S₃ 薄膜是伪直接半导体：两条能量紧邻的路径中，主路径强吸光，低能路径让电荷慢复合，低能态像储库保护电荷。太赫兹光谱显示，降温时损失反而变慢；室温下损失速率比同等强吸光的半导体低约 75%。本页复算两能级模型。',
    en: 'Many semiconductors cannot combine strong light absorption with slow recombination. Bi₂S₃ thin films are pseudo-direct semiconductors: two electronic paths lie very close in energy, the main one absorbs strongly while the slightly lower one lets charges recombine slowly, and that low-energy state acts as a reservoir. Ultrafast terahertz spectroscopy shows that cooling pushes more charge into the reservoir and slows loss; at room temperature the loss rate is about 75% lower than in conventional semiconductors with equally strong absorption. This page models the reservoir and explains why this is a mechanism demonstration, not a finished solar cell.',
  },
  highlights: {
    zh: [
      '调能量差、温度和寿命比，看储库占比与有效寿命怎样变化',
      '把有效寿命对温度作图，观察降温反而变慢的反常行为',
      '拖动电荷损失降幅，把 75% 换算成速率比与寿命倍数',
    ],
    en: [
      'Vary the gap, temperature and lifetime ratio to watch the reservoir fraction and effective lifetime',
      'Plot effective lifetime against temperature to see loss slow down on cooling',
      'Slide the loss reduction to convert 75% into a rate ratio and lifetime gain',
    ],
  },
  metrics: [
    { value: { zh: '−75%', en: '−75%' }, label: { zh: '室温电荷损失速率', en: 'Charge-loss rate at room temperature' } },
    { value: { zh: '×4', en: '×4' }, label: { zh: '等效载流子寿命', en: 'Equivalent carrier lifetime' } },
    { value: { zh: '两通道', en: '2' }, label: { zh: '紧邻的电子能级路径', en: 'Near-degenerate electronic paths' } },
    { value: { zh: '降温', en: 'Cooling' }, label: { zh: '电荷损失反而更慢', en: 'Charge loss slows on cooling' } },
  ],
}

export const fullText = 'https://www.nature.com/articles/s41586-026-11223-x'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'paths', label: { zh: '两条紧邻的能量路径', en: 'Two nearly degenerate paths' } },
  { id: 'reservoir', label: { zh: '低能态怎样变成储库', en: 'How the low-energy state becomes a reservoir' } },
  { id: 'compare', label: { zh: '75% 的降幅意味着什么', en: 'What a 75% cut means' } },
  { id: 'limits', label: { zh: '机理演示的边界', en: 'Limits of a mechanism demonstration' } },
]

export const bibtex = `@article{Righetto2026PseudoDirect,
  author = {Righetto, Marcello and Banerjee, Debalina and Jia, Zhenglin and Lilly, Joshua R. S. and Lim, Vincent J.-Y. and Lal, Snigdha and Yan, Siyu and Lee, Jae Eun and Patel, Jay B. and Johnston, Michael B. and Lin, Qianqian and Filip, Marina R. and Herz, Laura M.},
  title = {Delayed electron--hole recombination in a pseudo-direct semiconductor},
  journal = {Nature},
  volume = {659},
  pages = {76--82},
  year = {2026},
  doi = {10.1038/s41586-026-11223-x}
}`
