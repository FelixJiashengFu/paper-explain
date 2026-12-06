export type Lang = 'zh' | 'en'

export interface PaperCatalogItem {
  slug: string
  category: 'stat-mech' | 'atmospheric' | 'quantum-chem'
  categoryLabel: Record<Lang, string>
  badge: string
  date: string
  venue: string
  license: string
  doi: string
  doiUrl: string
  title: Record<Lang, string>
  originalTitle: string
  authors: string
  affiliation: Record<Lang, string>
  summary: Record<Lang, string>
  highlights: Record<Lang, string[]>
  metrics: Array<{ value: Record<Lang, string>; label: Record<Lang, string> }>
  accentGradient: string
}

export const PAPER_CATALOG: readonly PaperCatalogItem[] = [
  {
    slug: 'binary-nucleation-circuit',
    category: 'stat-mech',
    categoryLabel: {
      zh: '统计力学与大气成核',
      en: 'Stat. Mech. & Nucleation',
    },
    badge: 'ChemRxiv 2026',
    date: '2026-12-04',
    venue: 'ChemRxiv Preprint · CC-BY 4.0',
    license: 'CC-BY 4.0',
    doi: '10.26434/chemrxiv.15013333/v1',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15013333/v1',
    title: {
      zh: '基于团簇热化学与精确 Becker-Döring 动力学的二元成核解析理论',
      en: 'Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics',
    },
    originalTitle:
      'Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics',
    authors: 'Haide Wu, Roope Halonen',
    affiliation: {
      zh: '南京大学 · 南京–赫尔辛基大气与地球系统科学学院（苏州）',
      en: 'Nanjing–Helsinki Institute in Atmospheric and Earth System Sciences, Nanjing University',
    },
    summary: {
      zh: '将二元分子团簇网络严格映射为串并联电阻网络并求得含清扫损失的精确闭式解；把非谐量子化学自由能代入自洽形成功，无需任何拟合参数即可跨越 208–292 K 复现 CERN CLOUD 实验成核速率，并给出过垒后损失导致“成核定理高估临界尺寸”的精确修正。',
      en: 'Maps binary cluster Becker-Döring kinetics onto a series-parallel resistor circuit with shunt losses to obtain an exact closed-form rate. Combining anharmonic QC thermochemistry with self-consistent work of formation predicts CERN CLOUD H2SO4–NH3 rates across 208–292 K without fitting and quantifies post-barrier loss inflation in the nucleation theorem.',
    },
    highlights: {
      zh: [
        '6 步精确解析电路求闭式解（含星-三角 Y-Δ 变换）',
        '内嵌 Table S1（25 个硫酸–氨团簇 × 5 温度）实时求解器',
        '非谐自由能修正 −3/2(a+b−1)kBT 与 125 组 CLOUD 实验对比',
        '速率控制度 χ 与含损失动力学成核定理全推导',
      ],
      en: [
        'Exact 6-step resistor circuit & Y-Δ ladder solver',
        'Live Table S1 solver across 25 H2SO4–NH3 clusters & 5 CLOUD temps',
        'Anharmonic −3/2(a+b−1)kBT shift vs harmonic & Dunne fit',
        'Degree of rate control χ & Kinetic Nucleation Theorem with losses',
      ],
    },
    metrics: [
      { value: { zh: '0', en: '0' }, label: { zh: '拟合参数', en: 'Fitted Params' } },
      { value: { zh: '93 / 125', en: '93 / 125' }, label: { zh: '命中 CLOUD 误差棒', en: 'Hit CLOUD Error Bars' } },
      { value: { zh: '160 量级', en: '160 orders' }, label: { zh: '数值验证跨度', en: 'Orders Validated' } },
      { value: { zh: '+1.6 分子', en: '+1.6 mol.' }, label: { zh: '损失引起的尺寸偏差', en: 'Loss Size Bias' } },
    ],
    accentGradient: 'from-sky-500/20 via-amber-400/15 to-teal-500/20',
  },
]
