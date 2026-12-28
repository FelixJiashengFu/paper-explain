import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

const doi = '10.1038/s41560-026-02165-9'
export const meta: PaperCatalogItem = {
  slug: 'dielectric-capacitor-decoupling',
  category: 'energy-storage',
  categoryLabel: { zh: '电介质储能材料', en: 'Dielectric Energy Storage' },
  categoryShortLabel: { zh: '储能材料', en: 'Energy Storage' },
  badge: 'BLAP',
  date: '2026-12-02',
  addedAt: '2026-12-28T04:15:00Z',
  venue: 'Nature Energy',
  license: '© Springer Nature',
  doi,
  doiUrl: 'https://doi.org/' + doi,
  title: {
    zh: '181.3 J/cm³、91.2% 效率：层状电介质怎样把极化与击穿“解耦”？',
    en: '181.3 J/cm³ at 91.2%: how mixed stacking decouples polarisation from breakdown',
  },
  originalTitle:
    'Texture engineering of layered dielectrics via mixed stackings for high-efficiency capacitive energy storage',
  authors:
    'Chengzhuan Gong, Dingyu Peng, Yiqian Liu, Bingbing Yang, Zhigao Sheng, Xiaoguang Zhu, Renhuai Wei, Shujun Zhang, Rong Yu, Yuping Sun, Xuebin Zhu, Ce-Wen Nan & Yuan-Hua Lin',
  affiliation: {
    zh: '中国科学院合肥物质科学研究院固体物理研究所 · 清华大学',
    en: 'Institute of Solid State Physics, HFIPS, Chinese Academy of Sciences · Tsinghua University',
  },
  summary: {
    zh: '中科院合肥物质院固体所与清华大学团队用全化学溶液沉积法制备 BaBi₄Ti₄O₁₅ 系列铋层状 Aurivillius 相薄膜：高绝缘类萤石层抑制载流子输运、提高击穿强度，混合堆垛层错与多元素掺杂增强面外极化，实现极化与击穿强度的解耦。薄膜可恢复储能密度 181.3 J/cm³、效率 91.2%，本页按 U_rec/(1−η) 复算综合优值为 2060。',
    en: 'A team from the Institute of Solid State Physics (HFIPS, CAS) and Tsinghua University grows BaBi₄Ti₄O₁₅-series Aurivillius layered films by all-chemical solution deposition. In these bismuth-layer Aurivillius phases (BLAPs), insulating fluorite-like layers suppress carrier transport and raise the breakdown strength, while mixed stacking faults and multi-element doping distort the lattice locally, strengthening out-of-plane polarisation and decoupling polarisation from breakdown. The film stores 181.3 J/cm³ recoverably at 91.2% efficiency; this page recomputes its figure of merit as 2060.',
  },
  highlights: {
    zh: [
      '拖动储能效率 η，看储能优值 FOM 怎样随损耗缩小而上升',
      '调相对介电常数 εᵣ，反算达到 181.3 J/cm³ 所需的等效击穿场强',
      '用 RC 模型拖动时间，看放电释放了多少能量',
    ],
    en: [
      'Slide the efficiency η and watch the figure of merit rise as losses shrink',
      'Change the relative permittivity εᵣ to back out the field needed for 181.3 J/cm³',
      'Drag the time on an RC discharge curve to see how much energy has been released',
    ],
  },
  metrics: [
    {
      value: { zh: '181.3 J/cm³', en: '181.3 J/cm³' },
      label: { zh: '可恢复储能密度', en: 'Recoverable energy density' },
    },
    {
      value: { zh: '91.2%', en: '91.2%' },
      label: { zh: '储能效率', en: 'Energy efficiency' },
    },
    {
      value: { zh: '2060', en: '2060' },
      label: { zh: '综合储能优值（本页按 U_rec/(1−η) 复算）', en: 'Figure of merit (recomputed here as U_rec/(1−η))' },
    },
    {
      value: { zh: '10⁷ 次', en: '10⁷ cycles' },
      label: { zh: '充放电循环后仍稳定', en: 'Stable after charge–discharge cycling' },
    },
  ],
}

export const fullText = 'https://www.nature.com/articles/s41560-026-02165-9'

export const sections: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '导读', en: 'Overview' } },
  { id: 'loop', label: { zh: '储能密度与效率从哪条回线读出来？', en: 'Reading energy density and efficiency from the loop' } },
  { id: 'fom', label: { zh: '91.2% 的效率对应多大的优值？', en: 'What figure of merit goes with 91.2%?' } },
  { id: 'stability', label: { zh: '173–573 K、0.5–50 kHz、一千万次', en: '173–573 K, 0.5–50 kHz, ten million cycles' } },
  { id: 'limits', label: { zh: '离实用电容器还有多远', en: 'How far from a practical capacitor?' } },
]

export const bibtex = `@article{Gong2026BLAP,
  author = {Gong, Chengzhuan and Peng, Dingyu and Liu, Yiqian and Yang, Bingbing and Sheng, Zhigao and Zhu, Xiaoguang and Wei, Renhuai and Zhang, Shujun and Yu, Rong and Sun, Yuping and Zhu, Xuebin and Nan, Ce-Wen and Lin, Yuan-Hua},
  title = {Texture engineering of layered dielectrics via mixed stackings for high-efficiency capacitive energy storage},
  journal = {Nature Energy},
  year = {2026},
  doi = {10.1038/s41560-026-02165-9}
}`
