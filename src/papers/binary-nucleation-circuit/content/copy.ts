import type { Lang } from '@/data/papers'

export interface BilingualText {
  zh: string
  en: string
}

export const PAPER_META = {
  title: {
    zh: '基于团簇热化学与精确 Becker-Döring 动力学的二元成核解析理论',
    en: 'Binary Nucleation from Cluster Thermochemistry with Exact Becker-Döring Kinetics',
  },
  subtitle: {
    zh: '当经典液滴模型在分子尺度失灵时，把硫酸–氨团簇生长网络写成可精确解析的“线性电阻电路”',
    en: 'Mapping binary H₂SO₄–NH₃ clustering onto a series-parallel resistor circuit recovers parameter-free predictive power',
  },
  authors: 'Haide Wu, Roope Halonen*',
  affiliation: {
    zh: '南京大学 南京–赫尔辛基大气与地球系统科学学院（苏州 215163）',
    en: 'Nanjing–Helsinki Institute in Atmospheric and Earth System Sciences, Nanjing University, Suzhou 215163, China',
  },
  date: '2026-12-04 (Dated 2026-11-27)',
  grant: 'NSFC Grant No. W2533113',
  doi: '10.26434/chemrxiv.15013333/v1',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15013333/v1',
  license: 'CC-BY 4.0',
  contactEmail: 'roope.halonen@nju.edu.cn',
} as const

export const NAV_SECTIONS: Array<{ id: string; label: BilingualText }> = [
  { id: 'sec-hero', label: { zh: '01 总览与突破', en: '01 Overview' } },
  { id: 'sec-thermo', label: { zh: '02 自洽形成功', en: '02 Work & Anharm.' } },
  { id: 'sec-circuit', label: { zh: '03 等效电阻网', en: '03 Resistor Circuit' } },
  { id: 'sec-simulator', label: { zh: '04 实时实验台', en: '04 Live Simulator' } },
  { id: 'sec-cloud', label: { zh: '05 ACDC 与 CLOUD', en: '05 ACDC & CLOUD' } },
  { id: 'sec-theorem', label: { zh: '06 成核定理与χ', en: '06 Rate Control & NT' } },
  { id: 'sec-endmatter', label: { zh: '07 附录与数据表', en: '07 End Matter & S1' } },
]

export const HERO_COMPARISON: Array<{
  title: BilingualText
  badge: BilingualText
  verdict: BilingualText
  points: { zh: string[]; en: string[] }
  accent: string
}> = [
  {
    title: { zh: '经典成核理论 (CNT / 液滴模型)', en: 'Classical Nucleation Theory (CNT)' },
    badge: { zh: '历史困境', en: 'Fails by Orders' },
    verdict: {
      zh: '分子尺度上把 2–6 分子的硫酸–氨团簇当成宏观液滴会错几个数量级，且单体形成功 W(1) ≠ 0 不自洽。',
      en: 'Treating 2–6 molecule clusters as macroscopic drops errs by many orders of magnitude; CNT work fails to vanish for monomers.',
    },
    points: {
      zh: ['表面张力外推到分子尺寸失真', '任何小团簇误差会等额平移所有更大能垒', '大气模型被迫改用纯经验拟合（如 Dunne 2016）'],
      en: ['Bulk surface tension breaks at < 1 nm', 'Small-cluster errors shift every larger barrier equally', 'Global models fell back to fitted parameterizations'],
    },
    accent: 'border-rose-700/25 bg-rose-700/[0.06] text-rose-800 dark:text-rose-300',
  },
  {
    title: { zh: '数值生灭动力学 (ACDC / ODE)', en: 'Numerical Birth–Death (ACDC)' },
    badge: { zh: '昂贵数值积分', en: 'High Cost' },
    verdict: {
      zh: '逐个团簇积分刚性常微分方程组（MATLAB ode15s）能得到精确解，但算力开销过大，难以直接嵌入全球气候模式。',
      en: 'Stiff ODE integration across all cluster populations is accurate but far too expensive to run inline inside climate models.',
    },
    points: {
      zh: ['需积分跨多个时间尺度窗口直到稳态', '气候模式只能查表或用神经网络代理（J-GAIN）', '无法直接读出封闭的速率控制度与灵敏度'],
      en: ['Requires stiff ODE integration to steady state', 'Too slow for direct GCM coupling without surrogates', 'No closed-form sensitivity breakdown'],
    },
    accent: 'border-slate-500/25 bg-slate-500/[0.07] text-slate-700 dark:text-slate-300',
  },
  {
    title: { zh: '本文：非谐量子化学 + 精确电阻电路', en: 'This Work: QC + Exact Resistor Circuit' },
    badge: { zh: '零拟合闭式解', en: 'Exact Closed Form' },
    verdict: {
      zh: '只要酸碱配对将生长限制在等组分对角线 ±1 分子内，二元成核网络就是纯线性串并联梯形电路，基尔霍夫定律给出含损失闭式解。',
      en: 'Acid–base pairing keeps growth within ±1 molecule of the diagonal, making the network series-parallel with an exact closed form including losses.',
    },
    points: {
      zh: ['零时间积分、零拟合参数，直算稳态 J 与 J*', '93/125 组 CLOUD 实验命中误差棒（中位对数偏差 +0.1）', '速率控制度 χ 直接指出哪颗团簇最值得提高量子化学精度'],
      en: ['Zero time integration, zero fitted parameters', 'Hits 93/125 CLOUD error bars (median log10 bias +0.1)', 'Degree of rate control χ pinpoints bottleneck clusters'],
    },
    accent: 'border-blue-700/30 bg-blue-700/[0.08] text-blue-800 dark:text-blue-300',
  },
]

export const BIBTEX_CITATION = `@article{wu2026binary,
  title   = {Binary Nucleation from Cluster Thermochemistry with Exact Becker-D{\\"o}ring Kinetics},
  author  = {Wu, Haide and Halonen, Roope},
  journal = {ChemRxiv},
  year    = {2026},
  doi     = {10.26434/chemrxiv.15013333/v1},
  note    = {CC-BY 4.0 preprint, posted 4 December 2026}
}`
