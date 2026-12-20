import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const meta: PaperCatalogItem = {
  slug: 'tandem-vehicle-pv',
  category: 'photovoltaics',
  categoryLabel: { zh: '光伏材料与能源转换', en: 'Photovoltaics & Energy Conversion' },
  categoryShortLabel: { zh: '光伏能源', en: 'Solar PV' },
  badge: 'Nature',
  date: '2026-12-09',
  addedAt: '2026-12-20T01:17:03.854Z',
  venue: 'Nature 660, 729–738 (2026)',
  license: 'CC BY-NC-ND 4.0',
  doi: '10.1038/s41586-026-11296-8',
  doiUrl: 'https://doi.org/10.1038/s41586-026-11296-8',
  title: {
    zh: '车顶能多跑几公里？从钙钛矿叠层电池到整车发电',
    en: 'How far can a perovskite–silicon solar roof take a car?',
  },
  originalTitle: 'Perovskite/silicon tandem solar modules for automotive photovoltaics',
  authors:
    'Zhoucheng Xu, Xiang Liu, Zhewei Zhang, Kaitao Liang, Yao Li, Yinheng Ren, Zheyu Li, Jie Xu, Shanyue Hou, Hao Tian, Xinru Xu, Han Yang, Haiyang Zhao, Jianfeng Hua, Tie Guo, Dongsheng Ren, Yu Chen, Guangcai Chang, Enbing Bi, Xiaohua Xu, Languang Lu, Aleksandra B. Djurišić, Minggao Ouyang',
  affiliation: {
    zh: '清华大学、北京航空航天大学、宣城先进光伏技术研究院等',
    en: 'Tsinghua University, Beihang University, Xuancheng Advanced Solar Technology Institute and collaborators',
  },
  summary: {
    zh: '添加剂 DCPI 在结晶时调节薄膜生长，随后在上下两个界面富集。作者将叠层器件装上汽车，记录了大面积组件 51 天的发电量。把每天的千瓦时换成公里，就能看清单块组件和整车模拟之间的差别。',
    en: 'DCPI guides crystal growth and then accumulates at both interfaces. The team tracked a large tandem module on a car for 51 days. Converting daily energy into distance separates the field trial from whole-vehicle projections.',
  },
  highlights: {
    zh: ['从受光面积和认证效率反算组件峰值功率', '切换实测、模拟与车型能耗，计算等效续航'],
    en: [
      'Check certified module power from area and efficiency',
      'Compare field yield and simulated range at different energy intensities',
    ],
  },
  metrics: [
    {
      value: { zh: '34.63%', en: '34.63%' },
      label: { zh: '小电池认证效率', en: 'Certified small-cell PCE' },
    },
    { value: { zh: '28.01%', en: '28.01%' }, label: { zh: '大组件认证效率', en: 'Certified module PCE' } },
    {
      value: { zh: '0.564 kWh', en: '0.564 kWh' },
      label: { zh: '单组件日均电量', en: 'Mean daily module yield' },
    },
    {
      value: { zh: '91.5%', en: '91.5%' },
      label: { zh: '第 51 天功率保持率', en: 'Day 51 power retention' },
    },
  ],
}

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'interface', label: { zh: '添加剂去了哪里', en: 'Tracking the additive' } },
  { id: 'power', label: { zh: '核对认证功率', en: 'Certified power' } },
  { id: 'range', label: { zh: '日发电量与等效里程', en: 'Energy to range' } },
  { id: 'limits', label: { zh: '实测与外推', en: 'From field to forecast' } },
]

export const fullText = 'https://www.nature.com/articles/s41586-026-11296-8.pdf'
export const supplement =
  'https://static-content.springer.com/esm/art%3A10.1038%2Fs41586-026-11296-8/MediaObjects/41586_2026_11296_MOESM1_ESM.pdf'

export const bibtex = `@article{Xu2026Tandem,
  author = {Xu, Zhoucheng and Liu, Xiang and Zhang, Zhewei and Liang, Kaitao and Li, Yao and Ren, Yinheng and Li, Zheyu and Xu, Jie and Hou, Shanyue and Tian, Hao and Xu, Xinru and Yang, Han and Zhao, Haiyang and Hua, Jianfeng and Guo, Tie and Ren, Dongsheng and Chen, Yu and Chang, Guangcai and Bi, Enbing and Xu, Xiaohua and Lu, Languang and Djurišić, Aleksandra B. and Ouyang, Minggao},
  title = {{Perovskite/silicon tandem solar modules for automotive photovoltaics}},
  journal = {Nature},
  year = {2026},
  volume = {660},
  pages = {729--738},
  doi = {10.1038/s41586-026-11296-8}
}`
