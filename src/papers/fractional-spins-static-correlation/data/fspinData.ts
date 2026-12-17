import type { Lang } from '@/data/papers'

/* ------------------------------------------------------------------ */
/*  Paper metadata                                                     */
/* ------------------------------------------------------------------ */

export const FSPIN_META = {
  title: {
    zh: '分数自旋与密度泛函理论中的静态相关误差',
    en: 'Fractional Spins and Static Correlation Error in Density Functional Theory',
  },
  subtitle: {
    zh: '一篇四页的 JCP Communication（附两个附录）：把 DFT 的“分数电荷直线条件”平行地搬到自旋上——把简并基态按任意权重混合成“分数自旋态”，精确泛函的能量必须恒定；而所有常见泛函都严重违背这一恒定性，单原子误差可达上百 kcal/mol，正好对应 H₂、C₂、N₂、Cr₂ 解离能的高估。作者由此定义静态相关误差 SCE = E[ρ_fs(S,0)] − E[ρ(S,S)]。',
    en: 'A four-page JCP Communication (with two appendices) that transplants DFT’s fractional-charge straight-line condition onto spin: mix degenerate ground states into a “fractional-spin state” and the exact functional must return a constant energy. Every common functional violates that constancy badly — single-atom errors reach hundreds of kcal/mol — and the violation tracks the overestimation of H₂, C₂, N₂ and Cr₂ dissociation energies. The authors define the static correlation error SCE = E[ρ_fs(S,0)] − E[ρ(S,S)].',
  },
  authors: 'Aron J. Cohen, Paula Mori-Sánchez, Weitao Yang',
  affiliation: {
    zh: '杜克大学 化学系（Durham, North Carolina 27708, USA）',
    en: 'Department of Chemistry, Duke University, Durham, North Carolina 27708, USA',
  },
  journal: 'J. Chem. Phys. 129, 121104 (2008)',
  journalShort: 'J. Chem. Phys. 129, 121104',
  publishedOnline: '2008-09-26',
  arxiv: 'arXiv:0805.1724v1 [cond-mat.other]',
  arxivDate: '2008-05-12',
  doi: '10.1063/1.2987202',
  doiUrl: 'https://doi.org/10.1063/1.2987202',
  arxivUrl: 'https://arxiv.org/abs/0805.1724',
  license: '© 2008 AIP Publishing (J. Chem. Phys.) · arXiv:0805.1724v1',
  sourcePdf: 'arXiv:0805.1724v1（6 页，含 Appendix A、B）',
} as const

export const FSPIN_BIBTEX = `@article{cohen2008fractional,
  title   = {Fractional spins and static correlation error in density functional theory},
  author  = {Cohen, Aron J. and Mori-S{\\'a}nchez, Paula and Yang, Weitao},
  journal = {The Journal of Chemical Physics},
  volume  = {129},
  number  = {12},
  pages   = {121104},
  year    = {2008},
  doi     = {10.1063/1.2987202},
  url     = {https://doi.org/10.1063/1.2987202},
  note    = {arXiv:0805.1724v1; JCP Communication}
}`

export const FSPIN_NAV_SECTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'fspin-hero', label: { zh: '01 总览与核心命题', en: '01 Overview' } },
  { id: 'fspin-lineage', label: { zh: '02 从分数电荷到分数自旋', en: '02 Charge → Spin' } },
  { id: 'fspin-h2', label: { zh: '03 H 原子与 H₂ 解离实验室', en: '03 H Atom & H₂ Lab' } },
  { id: 'fspin-multibond', label: { zh: '04 多键解离：C₂ / N₂ / Cr₂', en: '04 Multiple Bonds' } },
  { id: 'fspin-sce', label: { zh: '05 静态相关误差 SCE', en: '05 Static Correlation Error' } },
  { id: 'fspin-degeneracy', label: { zh: '06 空间简并：B 原子实验室', en: '06 B-Atom Degeneracy' } },
  { id: 'fspin-variational', label: { zh: '07 变分原理与证明边界', en: '07 Variational Principle' } },
  { id: 'fspin-functionals', label: { zh: '08 泛函图鉴与判决', en: '08 Functional Zoo' } },
  { id: 'fspin-reference', label: { zh: '09 公式表、核验与出处', en: '09 Equations & Provenance' } },
]

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export const HERO_KPIS: Array<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '185.7',
    label: { zh: 'H 原子分数自旋误差（HF，γ = 0）', en: 'Fractional-spin error of H (HF, γ = 0)' },
    note: { zh: 'kcal/mol · 图 4 数字化读数；精确泛函应为 0', en: 'kcal/mol · digitised from Fig. 4; exact answer is 0' },
  },
  {
    value: '43.6',
    label: { zh: 'LDA 的分数自旋误差（γ = 0）', en: 'Fractional-spin error of LDA (γ = 0)' },
    note: { zh: 'kcal/mol · 11 个泛函里最小的一档', en: 'kcal/mol · the smallest of the 11 functionals' },
  },
  {
    value: '2S',
    label: { zh: '个简并 HOMO 各占 ½ α + ½ β', en: 'degenerate HOMOs each ½ α + ½ β' },
    note: { zh: 'S = ½, 1, 3/2, 3 → 1, 2, 3, 6 个轨道', en: 'S = ½, 1, 3/2, 3 → 1, 2, 3, 6 orbitals' },
  },
  {
    value: '0',
    label: { zh: '精确泛函的恒定性偏差', en: 'Constancy deviation of the exact functional' },
    note: { zh: 'E[ρ_fs(S,γ)] = E[ρ(S,S)] 对所有 γ 成立', en: 'E[ρ_fs(S,γ)] = E[ρ(S,S)] for every γ' },
  },
]

export const HERO_CARDS: Array<{
  badge: Record<Lang, string>
  tone: string
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
}> = [
  {
    badge: { zh: '精确泛函', en: 'Exact functional' },
    tone: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    title: { zh: '恒定性条件（Eq. 3 / 7 / 10）', en: 'The constancy condition (Eqs. 3 / 7 / 10)' },
    verdict: {
      zh: '分数自旋态是简并基态的系综。精确泛函对任意混合权重都给出同一个能量 E₀——不需要多组态波函数，也不需要打破自旋对称性。',
      en: 'A fractional-spin state is an ensemble of degenerate ground states. The exact functional returns the same energy E₀ for every mixing weight — no multi-configurational wavefunction and no spin-symmetry breaking required.',
    },
    points: {
      zh: [
        'E_v[ρ_fs(S,γ)] = E_v[ρ(S,S)] = E_v[ρ(S,−S)]',
        'YZA 定理（2000）只用纯态即可推出',
        '一阶密度矩阵泛函同样成立 → RDMFT 适用',
      ],
      en: [
        'E_v[ρ_fs(S,γ)] = E_v[ρ(S,S)] = E_v[ρ(S,−S)]',
        'Follows from the YZA theorem (2000) using pure states only',
        'Also holds for 1-RDM functionals → applies in RDMFT',
      ],
    },
  },
  {
    badge: { zh: '近似泛函', en: 'Approximate DFAs' },
    tone: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
    title: { zh: '静态相关误差 SCE（Eq. 8）', en: 'Static correlation error SCE (Eq. 8)' },
    verdict: {
      zh: '所有常见 DFA 都严重违背恒定性：H 原子在 γ = 0 处高估 44–186 kcal/mol。误差随键数增加，并在解离极限主导成键区的行为——这就是“静态相关误差”的定量定义。',
      en: 'Every common DFA violates constancy badly: the H atom is overestimated by 44–186 kcal/mol at γ = 0. The error grows with the number of bonds and dominates the bonding region from the dissociation limit — the quantitative definition of the static correlation error.',
    },
    points: {
      zh: [
        'SCE = E_v[ρ_fs(S,0)] − E_v[ρ(S,S)]',
        'H → C → N → Cr：HF 误差 186 → 363 → 677 → 1328 kcal/mol',
        'Cr₂：HF 与 B3LYP 不结合，LDA 只剩很浅的阱',
      ],
      en: [
        'SCE = E_v[ρ_fs(S,0)] − E_v[ρ(S,S)]',
        'H → C → N → Cr: HF error 186 → 363 → 677 → 1328 kcal/mol',
        'Cr₂: HF and B3LYP fail to bind; LDA keeps only a shallow well',
      ],
    },
  },
  {
    badge: { zh: '核心对照', en: 'Key contrast' },
    tone: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    title: { zh: '分数电荷（直线） vs 分数自旋（恒定）', en: 'Fractional charge (straight line) vs fractional spin (constant)' },
    verdict: {
      zh: '分数电荷要求 E(N) 在整数之间是直线；分数自旋要求 E(γ) 是水平线。修好离域误差的 MCY3 / rCAMB3LYP 在分数电荷上更直，在分数自旋上却比 B3LYP 更差。',
      en: 'Fractional charge demands E(N) be a straight line between integers; fractional spin demands E(γ) be flat. MCY3 / rCAMB3LYP straighten the charge line yet do worse than B3LYP on fractional spin.',
    },
    points: {
      zh: [
        'MCY3 146.2、rCAMB3LYP 148.6 kcal/mol（Fig. 4）',
        '整数自旋精确（HF / MCY2 / B05）≠ 分数自旋精确',
        '误差“完全在交换相关泛函里”（原文结论）',
      ],
      en: [
        'MCY3 146.2, rCAMB3LYP 148.6 kcal/mol (Fig. 4)',
        'Exact for integer spin (HF / MCY2 / B05) ≠ exact for fractional spin',
        'The error lies “solely in the exchange-correlation functional”',
      ],
    },
  },
]

/* ------------------------------------------------------------------ */
/*  Figure data — digitised from arXiv:0805.1724v1 (300 dpi renders)    */
/* ------------------------------------------------------------------ */

export type FunctionalKey = 'HF' | 'B3LYP' | 'LDA'

export const FUNCTIONAL_KEYS: FunctionalKey[] = ['HF', 'B3LYP', 'LDA']

export const FIG1_DATA = {
  R: [0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2, 2.5, 2.8, 3.0, 3.5, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 9.8],
  gamma: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5],
  h2: {
    HF: [-70.7, -82.9, -81.4, -74.3, -63.6, -52.1, -39.2, -14.4, 8.6, 28.6, 45.6, 61.5, 81.4, 96.1, 104.4, 118.9, 131.1, 143.9, 151.1, 155.6, 158.3, 160.6, 162.2],
    B3LYP: [-96.2, -109.2, -108.6, -102.2, -92.8, -82.6, -70.8, -48.5, -29.4, -12.6, -0.6, 13.3, 27.6, 36.7, 41.7, 49.6, 55.6, 60.3, 62.2, 63.3, 63.9, 64.4, 64.4],
    LDA: [-113.0, -113.5, -113.9, -108.1, -99.4, -90.6, -80.0, -59.4, -41.7, -25.4, -13.6, -4.2, 11.7, 20.8, 25.6, 32.4, 37.2, 41.1, 41.2, 41.4, 41.5, 41.4, 41.4],
  } as Record<FunctionalKey, number[]>,
  h: {
    HF: [185.6, 181.9, 177.9, 166.5, 155.4, 136.8, 118.0, 91.9, 66.2, 32.1, 0],
    B3LYP: [70.0, 68.3, 66.8, 62.6, 58.3, 51.2, 44.2, 34.4, 25.0, 12.1, 0],
    LDA: [43.9, 42.5, 41.1, 39.5, 36.8, 32.9, 28.4, 22.4, 16.4, 8.3, 0],
  } as Record<FunctionalKey, number[]>,
}

export interface Fig2Molecule {
  id: 'C2' | 'N2' | 'Cr2'
  formula: string
  atom: string
  bondZh: string
  bondEn: string
  bondOrder: number
  S: number
  homoCouples: number
  orbitalNoteZh: string
  orbitalNoteEn: string
  mol: Record<FunctionalKey, number[]>
  atomCurves: Record<FunctionalKey, number[]>
}

export const FIG2_R = [1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2.0, 2.2, 2.5, 2.8, 3.0, 3.5, 4.0, 4.5, 5.0, 6.0, 7.0, 8.0, 9.0, 9.8]

/** x-axis of the right-hand panels: x = γ/(2S) ∈ [0, 0.5]; the full curve is mirrored to [−0.5, 0.5]. */
export const FIG2_X = [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]

export const FIG2_MOLECULES: Fig2Molecule[] = [
  {
    id: 'C2',
    formula: 'C₂',
    atom: 'C',
    bondZh: '双键',
    bondEn: 'double bond',
    bondOrder: 2,
    S: 1,
    homoCouples: 2,
    orbitalNoteZh: 'C 原子 S = 1：最高的 2 个简并前沿轨道各占 ½ α + ½ β',
    orbitalNoteEn: 'C atom, S = 1: the top two degenerate frontier orbitals each carry ½ α + ½ β',
    mol: {
      HF: [22.8, -8.3, -8.8, 7.5, 26.1, 47.0, 67.0, 87.8, 107.8, 125.6, 156.3, 190.6, 218.7, 232.7, 256.9, 275.7, 288.0, 296.2, 308.2, 316.1, 321.4, 326.5, 329.3],
      B3LYP: [-81.2, -113.9, -116.4, -103.2, -83.6, -64.1, -45.0, -25.5, -8.8, 8.1, 33.4, 56.6, 74.6, 82.5, 94.4, 101.9, 106.0, 108.0, 110.6, 112.4, 113.7, 114.6, 115.0],
      LDA: [-130.4, -162.2, -164.2, -151.0, -130.2, -109.3, -89.4, -68.3, -49.4, -32.3, -7.5, 19.1, 36.9, 43.9, 54.0, 59.7, 61.7, 62.3, 63.2, 63.2, 63.2, 63.2, 63.4],
    },
    atomCurves: {
      HF: [362.7, 355.2, 347.7, 324.9, 301.6, 259.1, 216.0, 168.6, 119.9, 60.6, 0],
      B3LYP: [122.1, 119.4, 116.8, 109.3, 101.9, 89.6, 77.3, 60.4, 43.0, 22.0, 0],
      LDA: [63.2, 61.9, 59.5, 55.8, 51.4, 47.0, 40.4, 32.1, 22.8, 11.9, 0],
    },
  },
  {
    id: 'N2',
    formula: 'N₂',
    atom: 'N',
    bondZh: '三键',
    bondEn: 'triple bond',
    bondOrder: 3,
    S: 1.5,
    homoCouples: 3,
    orbitalNoteZh: 'N 原子 S = 3/2：三个 2p 轨道各占 ½ α + ½ β（原文 p.3 明示的例子）',
    orbitalNoteEn: 'N atom, S = 3/2: each of the three 2p orbitals carries ½ α + ½ β (the paper’s example, p. 3)',
    mol: {
      HF: [-111.2, -85.2, -39.5, 14.6, 58.5, 111.5, 160.6, 206.3, 238.5, 275.0, 338.3, 407.1, 457.9, 483.9, 529.6, 558.8, 578.6, 593.6, 611.5, 624.7, 633.4, 640.8, 645.1],
      B3LYP: [-223.5, -210.7, -177.0, -141.2, -105.0, -66.6, -32.5, -4.0, 25.2, 48.3, 89.6, 134.2, 162.4, 176.3, 198.2, 210.7, 217.2, 220.9, 226.0, 228.2, 230.0, 231.1, 232.6],
      LDA: [-263.0, -251.3, -219.8, -185.8, -152.5, -114.8, -80.8, -50.5, -30.0, -11.7, 30.7, 70.6, 96.6, 108.3, 125.8, 134.6, 137.9, 139.7, 140.8, 141.2, 141.5, 141.2, 142.3],
    },
    atomCurves: {
      HF: [677.3, 675.1, 665.6, 622.5, 578.6, 507.6, 435.9, 339.0, 241.4, 122.2, 0],
      B3LYP: [242.8, 237.7, 232.6, 217.2, 202.6, 177.7, 153.6, 120.0, 84.8, 43.2, 0],
      LDA: [141.9, 138.2, 136.1, 126.5, 118.5, 104.6, 90.7, 71.0, 51.2, 26.3, 0],
    },
  },
  {
    id: 'Cr2',
    formula: 'Cr₂',
    atom: 'Cr',
    bondZh: '六重键',
    bondEn: 'sextuple bond',
    bondOrder: 6,
    S: 3,
    homoCouples: 6,
    orbitalNoteZh: 'Cr 原子 S = 3：最高的 6 个简并前沿轨道各占 ½ α + ½ β',
    orbitalNoteEn: 'Cr atom, S = 3: the top six degenerate frontier orbitals each carry ½ α + ½ β',
    mol: {
      HF: [672.7, 538.8, 463.3, 448.1, 458.8, 488.7, 525.5, 559.7, 595.9, 624.5, 693.0, 800.9, 856.8, 899.9, 989.4, 1035.1, 1081.4, 1108.7, 1151.2, 1181.7, 1202.0, 1216.6, 1226.1],
      B3LYP: [356.7, 199.9, 92.0, 54.6, 43.2, 50.1, 65.4, 82.5, 104.7, 118.7, 161.2, 225.9, 256.4, 278.0, 325.6, 347.8, 368.1, 378.9, 393.5, 402.4, 406.2, 410.0, 411.9],
      LDA: [245.0, 90.8, -23.5, -54.6, -67.3, -61.6, -48.2, -31.7, -22.8, -2.0, 39.3, 96.5, 123.1, 142.2, 182.1, 198.6, 214.5, 222.1, 231.0, 234.8, 235.4, 236.1, 241.2],
    },
    atomCurves: {
      HF: [1327.7, 1297.2, 1265.5, 1174.1, 1081.4, 935.4, 786.9, 575.0, 360.5, 182.2, 0],
      B3LYP: [431.6, 422.7, 413.8, 387.1, 358.5, 314.8, 269.1, 210.1, 148.5, 74.9, 0],
      LDA: [236.1, 232.3, 225.9, 212.0, 198.0, 173.9, 151.0, 118.0, 85.0, 43.2, 0],
    },
  },
]

export const FIG3_DATA = {
  delta: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0],
  curves: {
    HF: [0, 10.5, 20.9, 29.7, 38.4, 45.4, 52.4, 57.7, 63.0, 66.6, 70.2, 72.1, 74.1, 74.3, 74.5, 73.3, 71.9, 69.0, 66.2, 61.9, 58.6],
    B3LYP: [0, 2.7, 5.4, 7.9, 10.3, 11.7, 13.5, 14.9, 16.3, 17.2, 18.2, 18.7, 19.2, 19.3, 19.3, 19.0, 18.6, 17.8, 17.0, 15.7, 14.7],
    LDA: [0, 0.4, 0.5, 0.6, 0.8, 0.9, 1.1, 1.1, 1.3, 1.4, 1.4, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.4, 1.3, 1.1, 1.0],
  } as Record<FunctionalKey, number[]>,
}

export type FunctionalFamily = 'HF' | 'DE' | 'hybrid' | 'GGA' | 'LDA'

export interface FunctionalRow {
  name: string
  family: FunctionalFamily
  value: number
  noteZh: string
  noteEn: string
}

/** Fig. 4 digitised at γ = 0 (midpoint, maximum error), sorted by descending error. */
export const FIG4_FUNCTIONALS: FunctionalRow[] = [
  {
    name: 'HF',
    family: 'HF',
    value: 185.7,
    noteZh: '精确交换；对整数自旋 H 原子精确，却是分数自旋误差最大者',
    noteEn: 'Exact exchange; exact for the integer-spin H atom yet the largest fractional-spin error',
  },
  {
    name: 'rCAMB3LYP',
    family: 'DE',
    value: 148.6,
    noteZh: '离域误差（DE）改进泛函：分数电荷直线性很好，分数自旋表现极差（Appendix B）',
    noteEn: 'DE-improved functional: much straighter line for fractional charges, very poor for fractional spin (Appendix B)',
  },
  {
    name: 'MCY3',
    family: 'DE',
    value: 146.2,
    noteZh: '同为 DE 改进泛函：分数电荷更直，分数自旋误差仍高达 146 kcal/mol',
    noteEn: 'Also DE-improved: straighter charge line, still 146 kcal/mol of fractional-spin error',
  },
  {
    name: 'CAMB3LYP',
    family: 'hybrid',
    value: 106.4,
    noteZh: '库仑衰减杂化泛函，误差介于 LDA 与 HF 之间',
    noteEn: 'Coulomb-attenuated hybrid; error falls between LDA and HF',
  },
  {
    name: 'PBE0',
    family: 'hybrid',
    value: 81.9,
    noteZh: '与 B3LYP、MCY2、B05 表现相近，尽管形式各异',
    noteEn: 'Very similar to B3LYP, MCY2 and B05 despite their varied forms',
  },
  {
    name: 'B05',
    family: 'hybrid',
    value: 77.5,
    noteZh: '对整数自旋 H 原子精确，但分数自旋误差仍大',
    noteEn: 'Exact for the integer-spin H atom, yet a large fractional-spin error',
  },
  {
    name: 'MCY2',
    family: 'hybrid',
    value: 74.8,
    noteZh: '对整数自旋 H 原子精确，分数自旋并不精确',
    noteEn: 'Exact for the integer-spin H atom, not for fractional spin',
  },
  {
    name: 'B3LYP',
    family: 'hybrid',
    value: 70.0,
    noteZh: '如原文 p.2 所预期：行为介于 LDA 与 HF 之间',
    noteEn: 'As anticipated on p. 2: behaviour lies between LDA and HF',
  },
  {
    name: 'PBE',
    family: 'GGA',
    value: 51.6,
    noteZh: 'GGA 大致与 LDA 表现相当',
    noteEn: 'GGA performs roughly the same as LDA',
  },
  {
    name: 'BLYP',
    family: 'GGA',
    value: 45.3,
    noteZh: 'GGA 大致与 LDA 表现相当',
    noteEn: 'GGA performs roughly the same as LDA',
  },
  {
    name: 'LDA',
    family: 'LDA',
    value: 43.6,
    noteZh: '所有泛函中误差最小，但 γ = 0 处仍有约 44 kcal/mol',
    noteEn: 'Smallest error of all, yet still about 44 kcal/mol at γ = 0',
  },
]

export const FAMILY_LABEL: Record<FunctionalFamily, Record<Lang, string>> = {
  HF: { zh: 'HF', en: 'HF' },
  DE: { zh: 'DE 改进', en: 'DE-improved' },
  hybrid: { zh: '杂化', en: 'Hybrid' },
  GGA: { zh: 'GGA', en: 'GGA' },
  LDA: { zh: 'LDA', en: 'LDA' },
}

/* ------------------------------------------------------------------ */
/*  Claim verification table                                           */
/* ------------------------------------------------------------------ */

export type VerificationStatus = 'match' | 'note' | 'context'

export interface VerificationRow {
  id: string
  claimZh: string
  claimEn: string
  source: string
  readingZh: string
  readingEn: string
  status: VerificationStatus
  noteZh?: string
  noteEn?: string
}

export const VERIFICATION_ROWS: VerificationRow[] = [
  {
    id: 'v1',
    claimZh: '常见 DFA 把 H₂ 解离能高估“超过 50 kcal/mol”',
    claimEn: 'Common DFAs over-estimate H₂ dissociation by “more than 50 kcal/mol”',
    source: '正文 p.1',
    readingZh: 'Fig. 1 解离平台：LDA 41.4、B3LYP 64.4、HF 162.2 kcal/mol',
    readingEn: 'Fig. 1 dissociation plateaus: LDA 41.4, B3LYP 64.4, HF 162.2 kcal/mol',
    status: 'note',
    noteZh: '“常见 DFA”在本文指 LDA、B3LYP、HF 等；B3LYP 与 HF 明显超过 50，但 LDA 数字化平台只有 41.4（Fig. 4 中 LDA 为 43.6–43.9），略低于 50，故只能算部分吻合。',
    noteEn: '“Common DFAs” here means LDA, B3LYP, HF and kin; B3LYP and HF clearly exceed 50, but LDA’s digitised plateau is 41.4 (43.6–43.9 in Fig. 4), slightly below 50 — only partial agreement.',
  },
  {
    id: 'v2',
    claimZh: 'γ = 0 中点误差“从 30 到 170 kcal/mol”',
    claimEn: 'Midpoint (γ = 0) errors “ranging from 30 to 170 kcal/mol”',
    source: '正文 p.2',
    readingZh: 'Fig. 1/4 数字化：LDA 43.6–43.9、BLYP 45.3、PBE 51.6、B3LYP 70.0、…、HF 185.7',
    readingEn: 'Fig. 1/4 digitised: LDA 43.6–43.9, BLYP 45.3, PBE 51.6, B3LYP 70.0, …, HF 185.7',
    status: 'note',
    noteZh: '排序一致，但两端读数都比正文区间高约 10–15%（LDA 43.6 对 30；HF 185.7 超出 170）。正文区间可能来自其他基组或早期数据；本页以图形读数为准。',
    noteEn: 'Order agrees, but both ends sit ~10–15% above the quoted range (LDA 43.6 vs 30; HF 185.7 exceeds 170). The text range may come from another basis or earlier data; figure readings are authoritative here.',
  },
  {
    id: 'v3',
    claimZh: 'HF 误差最大、LDA 最小、B3LYP 居中',
    claimEn: 'HF has the largest error, LDA the smallest, B3LYP in between',
    source: '正文 p.2',
    readingZh: 'HF 185.7 > B3LYP 70.0 > LDA 43.6（Fig. 4）；Fig. 1 为 185.6 / 70.0 / 43.9',
    readingEn: 'HF 185.7 > B3LYP 70.0 > LDA 43.6 (Fig. 4); Fig. 1 gives 185.6 / 70.0 / 43.9',
    status: 'match',
  },
  {
    id: 'v4',
    claimZh: 'Fig. 1/2 图注：右图为“乘以 2”的分数自旋原子误差',
    claimEn: 'Fig. 1/2 captions: the right panel shows the fractional-spin atom error “multiplied by 2”',
    source: 'Fig. 1、Fig. 2 图注；正文 p.2 明言 ×2 是“for direct comparison with the binding curve”',
    readingZh: '右图峰值：H 185.6、C 362.7、N 677.3、Cr 1327.7；左图解离平台：162.2、329.3、645.1、1226.1',
    readingEn: 'Right-panel peaks: H 185.6, C 362.7, N 677.3, Cr 1327.7; left-panel plateaus: 162.2, 329.3, 645.1, 1226.1',
    status: 'note',
    noteZh: '按正文 p.2，右图应是把单原子误差 ×2 后绘制、以便与分子解离平台直接比较。但数字化读数与左图平台同量级（高 5–13%），若右图真已 ×2，则单原子 HF 误差仅约 92.8，H₂ 平台应约 185.6，与曲线不符。更可能是右图纵轴实际为“未 ×2 的单原子误差”而图注沿用早期版本；也可能左图平台未按同一基准绘制。无论哪种，误差方向与量级结论不变，但右图读数不能直接与平台逐位相等。',
    noteEn: 'The text (p. 2) says the right panel is multiplied by 2 for direct comparison with the binding curve. Yet digitised right-panel peaks sit at the same order as the left plateaus (5–13% higher). If the plotted curves really were ×2, single-atom HF would be only ~92.8 and the H₂ plateau should be ~185.6 — which contradicts the plot. Most likely the right panel plots the single-atom error itself and the caption is stale; alternatively the left plateau is on a different footing. Either way the direction and order of the errors stand, but the right-panel readings cannot be equated term-by-term with the plateau.',
  },
  {
    id: 'v5',
    claimZh: 'H₂ 解离的高估“正好等于”分数自旋 H 原子的高估',
    claimEn: 'The H₂ dissociation over-estimation “matches exactly” that of the fractional-spin H atom',
    source: '正文 p.2',
    readingZh: '原子峰值 185.6 vs 分子平台 162.2（HF）；70.0 vs 64.4（B3LYP）；43.9 vs 41.4（LDA）',
    readingEn: 'Atom peak 185.6 vs molecule plateau 162.2 (HF); 70.0 vs 64.4 (B3LYP); 43.9 vs 41.4 (LDA)',
    status: 'note',
    noteZh: '方向与量级一致，但 HF 差约 14%、B3LYP 约 9%、LDA 约 6%；图形分辨率下不是逐位“exactly”。',
    noteEn: 'Same direction and order, but HF differs by ~14%, B3LYP ~9%, LDA ~6%; at figure resolution this is not literally “exactly”.',
  },
  {
    id: 'v6',
    claimZh: 'Cr₂：HF 与 B3LYP 不能描述结合分子，LDA 只有很小的成键区间',
    claimEn: 'For Cr₂, SCE makes HF and B3LYP fail to bind, while LDA keeps a very small bonding range',
    source: '正文 p.3',
    readingZh: 'Fig. 2 极小值：HF +448.1、B3LYP +43.2（均 > 0，不结合）；LDA −67.3（R ≈ 1.5 Å 浅阱）',
    readingEn: 'Fig. 2 minima: HF +448.1, B3LYP +43.2 (both > 0, unbound); LDA −67.3 (shallow well near R ≈ 1.5 Å)',
    status: 'match',
  },
  {
    id: 'v7',
    claimZh: 'B 原子空间简并：LDA 的误差仅约 1–2 kcal/mol',
    claimEn: 'B-atom spatial degeneracy: the LDA error is only ≈ 1–2 kcal/mol',
    source: '正文 p.4',
    readingZh: 'Fig. 3：LDA 峰值 1.5 kcal/mol（δ ≈ 0.70；δ = 2/3 处 1.5）',
    readingEn: 'Fig. 3: LDA peaks at 1.5 kcal/mol (δ ≈ 0.70; 1.5 at δ = 2/3)',
    status: 'match',
  },
  {
    id: 'v8',
    claimZh: 'B 原子 HF 误差与 ρ_fs(S,γ) 情形相似（远大于纯 DFT）',
    claimEn: 'The B-atom HF error resembles the ρ_fs(S,γ) case (far larger than pure DFT)',
    source: '正文 p.4',
    readingZh: 'Fig. 3：HF 峰值 74.7、B3LYP 19.4、LDA 1.5 kcal/mol；δ = 2/3 处 74.3 / 19.3 / 1.5',
    readingEn: 'Fig. 3: peaks HF 74.7, B3LYP 19.4, LDA 1.5 kcal/mol; at δ = 2/3: 74.3 / 19.3 / 1.5',
    status: 'match',
    noteZh: '同属“精确交换误差大、纯 DFT 很小”的格局（HF/LDA ≈ 50 倍）；但 HF 的 74.7 只有 H 原子 185.7 的约 40%，B3LYP 的 19.4 也远小于 H 原子的 70.0。',
    noteEn: 'Same pattern (exact exchange large, pure DFT tiny; HF/LDA ≈ 50×), though HF’s 74.7 is only ~40% of the H-atom value 185.7 and B3LYP’s 19.4 is far below the H-atom 70.0.',
  },
  {
    id: 'v9',
    claimZh: 'MCY3 / rCAMB3LYP 对分数电荷更直，但对分数自旋表现很差',
    claimEn: 'MCY3 / rCAMB3LYP have a much straighter fractional-charge line yet perform very poorly for fractional spin',
    source: 'Appendix B',
    readingZh: 'Fig. 4：rCAMB3LYP 148.6、MCY3 146.2 kcal/mol，仅次于 HF 的 185.7',
    readingEn: 'Fig. 4: rCAMB3LYP 148.6, MCY3 146.2 kcal/mol, second only to HF 185.7',
    status: 'match',
  },
  {
    id: 'v10',
    claimZh: '对整数自旋 H 原子精确的泛函（HF、MCY2、B05）分数自旋误差大',
    claimEn: 'Functionals exact for the integer-spin H atom (HF, MCY2, B05) have large fractional-spin errors',
    source: 'Appendix B',
    readingZh: 'Fig. 4：HF 185.7、B05 77.5、MCY2 74.8 kcal/mol（均高于 LDA 43.6）',
    readingEn: 'Fig. 4: HF 185.7, B05 77.5, MCY2 74.8 kcal/mol (all above LDA 43.6)',
    status: 'match',
  },
  {
    id: 'v11',
    claimZh: '误差巨大且随键数增加',
    claimEn: 'The errors are massive and increase with the number of bonds',
    source: '正文 p.3',
    readingZh: '原子 SCE（HF）：H 185.7 → C 362.7 → N 677.3 → Cr 1327.7 kcal/mol；键级 1 → 2 → 3 → 6',
    readingEn: 'Atomic SCE (HF): H 185.7 → C 362.7 → N 677.3 → Cr 1327.7 kcal/mol for bond orders 1 → 2 → 3 → 6',
    status: 'match',
  },
  {
    id: 'v12',
    claimZh: '分数电荷：精确能量是连接整数电子能量的直线',
    claimEn: 'Fractional charge: the exact energy is a straight line interpolating integer-electron energies',
    source: '正文 p.1（引文 [8]）',
    readingZh: '概念对照，本文不提供分数电荷数值曲线',
    readingEn: 'Conceptual contrast; this Letter provides no fractional-charge numeric curve',
    status: 'context',
    noteZh: '本文把分数电荷的“直线条件”与分数自旋的“恒定条件”并列；只有后者由 YZA 定理（Eq. 1）直接给出。',
    noteEn: 'The Letter sets the charge straight-line condition beside the spin constancy condition; only the latter follows directly from the YZA theorem (Eq. 1).',
  },
]

export const FIG_DIGITIZATION_NOTE = {
  zh: '所有曲线数据均由 arXiv:0805.1724v1 PDF 以 300 dpi 渲染后按像素坐标标定、颜色分离提取（Fig. 1–3 全曲线，Fig. 4 取 γ = 0 峰值），读数精度约 ±2–4 kcal/mol。图中坐标轴、曲线与图例本身来自原文；任何与原文表格/正文的差异已在核验表中逐条标注。',
  en: 'All curve data were extracted from the arXiv:0805.1724v1 PDF rendered at 300 dpi by calibrating pixel axes and separating curve colours (full curves for Figs. 1–3, the γ = 0 peak for Fig. 4); readings are accurate to roughly ±2–4 kcal/mol. Axes, curves and legends belong to the original figures; every discrepancy against the text is flagged in the verification table.',
} as const

/* ------------------------------------------------------------------ */
/*  Equation sheet                                                     */
/* ------------------------------------------------------------------ */

export interface EquationEntry {
  tag: string
  tex: string
  zh: string
  en: string
}

export const EQUATION_SHEET: EquationEntry[] = [
  {
    tag: '(1)',
    tex: String.raw`E_v\!\left[\sum_{i=1}^{g} C_i \rho_i\right] = E_v[\rho_i] = E_v^0(N)`,
    zh: 'YZA 定理：g 重简并基态的任意系综密度给出同一个精确能量（要求 E_v^0(N) ≤ (E_v^0(N+1)+E_v^0(N−1))/2）。',
    en: 'YZA theorem: any ensemble density of g degenerate ground states returns the same exact energy (provided E_v^0(N) ≤ (E_v^0(N+1)+E_v^0(N−1))/2).',
  },
  {
    tag: '(2)',
    tex: String.raw`\rho_{\mathrm{fs}}\!\left(\tfrac{1}{2},\gamma\right) = \left(\tfrac{1}{2}+\gamma\right)\rho\!\left(\tfrac{1}{2},\tfrac{1}{2}\right) + \left(\tfrac{1}{2}-\gamma\right)\rho\!\left(\tfrac{1}{2},-\tfrac{1}{2}\right)`,
    zh: '二重态（S = ½）的分数自旋密度：两个简并 m_s = ±½ 态的系综，−½ ≤ γ ≤ ½ 为净自旋 z 分量。',
    en: 'Fractional-spin density of a doublet (S = ½): an ensemble of the two degenerate m_s = ±½ states, with −½ ≤ γ ≤ ½ the net spin-z.',
  },
  {
    tag: '(3)',
    tex: String.raw`E_v\!\left[\rho_{\mathrm{fs}}\!\left(\tfrac{1}{2},\gamma\right)\right] = E_v\!\left[\rho\!\left(\tfrac{1}{2},\tfrac{1}{2}\right)\right] = E_v\!\left[\rho\!\left(\tfrac{1}{2},-\tfrac{1}{2}\right)\right]`,
    zh: '恒定性条件：精确泛函对任意 γ 给出同一能量。γ = 0 即“半个 α + 半个 β 电子占同一空间轨道”，自旋密度处处为零。',
    en: 'Constancy condition: the exact functional returns the same energy for every γ. At γ = 0, half an α and half a β electron share the same spatial orbital, so the spin density vanishes everywhere.',
  },
  {
    tag: '(4)',
    tex: String.raw`\rho_{\mathrm{fs}}^\sigma(S,\gamma) = \sum_{i}^{\mathrm{HOMO}} n_i^\sigma |\varphi_i^\sigma|^2,\qquad n_{\mathrm{HOMO}}^\alpha = \tfrac{1}{2}+\tfrac{\gamma}{2S},\quad n_{\mathrm{HOMO}}^\beta = \tfrac{1}{2}-\tfrac{\gamma}{2S}`,
    zh: '自洽 KS 表示：每个自旋仅 HOMO 分数占据（S = ½ 时）；一般 S 时对最高 2S 个简并 HOMO 各取此占据。',
    en: 'Self-consistent KS representation: only the HOMO of each spin is fractionally occupied for S = ½; for general S the same occupation is applied to the top 2S degenerate HOMOs.',
  },
  {
    tag: '(5)',
    tex: String.raw`E_v[\rho_{\mathrm{fs}}] = \min_{\tilde{\rho}_{\mathrm{fs}}} E_v[\tilde{\rho}_{\mathrm{fs}}]`,
    zh: '变分原理：在由 Eq. (2) 构造、但自旋密度 ρ(½,±½) 任意的所有系综密度上取极小（假定可由分数占据的非相互作用体系表示）。',
    en: 'Variational principle: minimise over all ensemble densities built from Eq. (2) with arbitrary spin densities ρ(½,±½) (assumed representable by a noninteracting fractional-occupation system).',
  },
  {
    tag: '(6)',
    tex: String.raw`\rho_{\mathrm{fs}}(S,\gamma) = \left(\tfrac{1}{2}+\tfrac{\gamma}{2S}\right)\rho(S,S) + \left(\tfrac{1}{2}-\tfrac{\gamma}{2S}\right)\rho(S,-S)`,
    zh: '一般总自旋 S：用最大 |m_s| = S 的两个简并态构造分数自旋密度，−S ≤ γ ≤ S。',
    en: 'General total spin S: build the fractional-spin density from the two degenerate states with maximal |m_s| = S, with −S ≤ γ ≤ S.',
  },
  {
    tag: '(7)',
    tex: String.raw`E_v[\rho_{\mathrm{fs}}(S,\gamma)] = E_v[\rho(S,S)] = E_v[\rho(S,-S)]`,
    zh: '一般 S 的恒定性条件；ρ_fs(S,0) 描述多重键（双键、三键、六重键）的解离极限。',
    en: 'Constancy condition for general S; ρ_fs(S,0) describes the dissociation limit of a multiple bond (double, triple, sextuple).',
  },
  {
    tag: '(8)',
    tex: String.raw`\mathrm{SCE} = E_v[\rho_{\mathrm{fs}}(S,0)] - E_v[\rho(S,S)]`,
    zh: '静态相关误差：近似泛函在 γ = 0 处相对纯自旋基态的能量高估。',
    en: 'Static correlation error: the approximate functional’s over-estimation at γ = 0 relative to the pure-spin ground state.',
  },
  {
    tag: '(9)',
    tex: String.raw`\rho_{\mathrm{fs}}(S,\{C_{m_s}\}) = \sum_{m_s=-S}^{S} C_{m_s}\,\rho(S,m_s),\qquad 0\le C_{m_s}\le 1,\ \sum_{m_s} C_{m_s}=1`,
    zh: '更一般的分数自旋态：整个自旋多重态内任意凸组合。',
    en: 'More general fractional-spin states: an arbitrary convex combination across the whole spin multiplet.',
  },
  {
    tag: '(10)',
    tex: String.raw`E_v[\rho_{\mathrm{fs}}(S,\{C_{m_s}\})] = E_v[\rho(S,m_s)]`,
    zh: '一般系综的恒定性关系；难点在于 |m_s| < S 的 ρ(S,m_s) 难以用单个 KS 行列式构造。',
    en: 'Constancy for general ensembles; the practical obstacle is that ρ(S,m_s) with |m_s| < S is hard to construct from a single KS determinant.',
  },
  {
    tag: '(11)',
    tex: String.raw`\rho_{\mathrm{fs}}(S,\{C_{i,m_s}\}) = \sum_{i=1}^{g}\sum_{m_s=-S}^{S} C_{i,m_s}\,\rho_i(S,m_s)`,
    zh: '再叠加其他对称性（如空间）简并的 g 重简并系综；精确泛函对所有 {C_{i,m_s}} 给出恒定能量。',
    en: 'Ensembles over g-fold degeneracies from other symmetries (e.g. spatial); the exact functional is constant for all {C_{i,m_s}}.',
  },
  {
    tag: '(A3)',
    tex: String.raw`\tilde{\Gamma} = \sum_{i=1}^{g} C_i \tilde{\Gamma}_i,\qquad 0\le C_i\le 1,\ \sum_i C_i = 1`,
    zh: 'Appendix A：试探系综密度矩阵，Γ̃_i 为第 i 个简并态（按自旋、对称性）对应的纯态，但不一定是基态。',
    en: 'Appendix A: trial ensemble density matrix; Γ̃_i is a pure state of the i-th degenerate symmetry sector, not necessarily the ground state.',
  },
  {
    tag: '(A4)',
    tex: String.raw`F[\tilde{\rho}] = \min_{\tilde{\Gamma}\to\tilde{\rho}} \mathrm{Tr}\!\left(\tilde{\Gamma}(\hat{T}+\hat{V}_{ee})\right)`,
    zh: '约束搜索定义普适泛函 F[ρ̃]。',
    en: 'Constrained search defines the universal functional F[ρ̃].',
  },
  {
    tag: '(A5)–(A6)',
    tex: String.raw`E_v[\tilde{\rho}] = F[\tilde{\rho}] + \int \tilde{\rho}(\mathbf{r})v(\mathbf{r})\,d\mathbf{r},\qquad E_v^0(N) = \min_{\tilde{\rho}} E_v[\tilde{\rho}]`,
    zh: '总能量泛函及其极小值：因为试探系综密度矩阵的能量不可能低于基态，最小值 E₀ 与混合系数 {C_i} 无关。',
    en: 'Total energy functional and its minimum: a trial ensemble density matrix cannot lie below the ground state, so the minimum E₀ is independent of the mixing coefficients {C_i}.',
  },
]

/* ------------------------------------------------------------------ */
/*  Section copy — lineage (charge → spin)                             */
/* ------------------------------------------------------------------ */

export const CHARGE_SPIN_COMPARE: Array<{
  aspect: Record<Lang, string>
  charge: Record<Lang, string>
  spin: Record<Lang, string>
}> = [
  {
    aspect: { zh: '系综对象', en: 'Ensemble' },
    charge: { zh: 'N−1 与 N 电子基态的混合，权重给出分数电子数', en: 'Mix of (N−1)- and N-electron ground states, weight gives the fractional electron number' },
    spin: { zh: '同一 N 电子体系内简并的 m_s = ±S 态的混合，权重给出净自旋 z 分量 γ', en: 'Mix of degenerate m_s = ±S states of the same N-electron system; weight gives net spin-z, γ' },
  },
  {
    aspect: { zh: '精确条件', en: 'Exact condition' },
    charge: { zh: '直线条件：E(N+δ) 是整数点能量的直线插值', en: 'Straight-line condition: E(N+δ) interpolates integer-electron energies' },
    spin: { zh: '恒定条件：E[ρ_fs(S,γ)] 对所有 γ 等于 E[ρ(S,S)]', en: 'Constancy: E[ρ_fs(S,γ)] equals E[ρ(S,S)] for every γ' },
  },
  {
    aspect: { zh: '来源', en: 'Origin' },
    charge: { zh: 'Perdew–Parr–Levy–Balduz (1982) 巨正则系综；YZA (2000) 纯态表述', en: 'Perdew–Parr–Levy–Balduz (1982) grand ensemble; YZA (2000) pure-state form' },
    spin: { zh: '直接套用 YZA 定理（本文 Eq. 1 → 3/7/10）', en: 'Direct application of the YZA theorem (Eq. 1 → 3/7/10 here)' },
  },
  {
    aspect: { zh: '偏离的后果', en: 'Consequence of violation' },
    charge: { zh: '离域误差 DE（LDA/GGA/杂化）与局域误差 LE（HF）', en: 'Delocalization error DE (LDA/GGA/hybrids) and localization error LE (HF)' },
    spin: { zh: '静态相关误差 SCE：单原子误差 44–1328 kcal/mol，解离能系统性高估', en: 'Static correlation error SCE: 44–1328 kcal/mol on atoms; systematic overestimation of dissociation energies' },
  },
  {
    aspect: { zh: '本文的关键对照', en: 'The paper’s key contrast' },
    charge: { zh: '为修 DE 而设计的 MCY3 / rCAMB3LYP 让电荷线更直', en: 'MCY3 / rCAMB3LYP were designed to straighten the charge line' },
    spin: { zh: '同一对泛函在分数自旋上误差 146–149 kcal/mol，仅次于 HF', en: 'The same pair still errs by 146–149 kcal/mol on fractional spin, second only to HF' },
  },
]

/* ------------------------------------------------------------------ */
/*  Section copy — variational principle & proof boundary              */
/* ------------------------------------------------------------------ */

export const VARIATIONAL_PILLARS: Array<{
  tag: string
  title: Record<Lang, string>
  body: Record<Lang, string>
}> = [
  {
    tag: 'YZA',
    title: { zh: '三条前提', en: 'Three requirements' },
    body: {
      zh: 'Eq. (A2) 的推导只用纯态，并假定泛函 (1) 对每个简并正交基态都精确，(2) 平移不变，(3) 尺寸一致。系综密度只作为大间距碎片极限出现。',
      en: 'The derivation of Eq. (A2) uses pure states only and assumes the functional is (1) exact for each degenerate orthogonal ground state, (2) translationally invariant and (3) size-consistent. Ensemble densities appear only in the large-separation limit of fragments.',
    },
  },
  {
    tag: 'A3–A6',
    title: { zh: '试探系综矩阵不会低于基态', en: 'A trial ensemble matrix cannot go below the ground state' },
    body: {
      zh: '任意凸组合 Γ̃ = Σ C_i Γ̃_i 的能量 Tr(Γ̃ Ĥ) 是各态能量的加权平均，故 ≥ E₀；约束搜索的极小值 E₀ 与混合系数 {C_i} 无关。',
      en: 'For any convex combination Γ̃ = Σ C_i Γ̃_i the energy Tr(Γ̃ Ĥ) is a weighted average of state energies, hence ≥ E₀; the constrained-search minimum E₀ is independent of the mixing weights {C_i}.',
    },
  },
  {
    tag: 'Eq. (5)',
    title: { zh: '关键假设：分数占据的 KS 表示', en: 'Key assumption: fractional-occupation KS representation' },
    body: {
      zh: '作者明确写道：这样的系综密度能否由非相互作用分数占据体系表示“尚未在本文得到数学证明”（Appendix A 末），与普通纯态 KS 表示的情况一样，依据是它与分数电荷情形平行且能解释已知失效。',
      en: 'The authors state explicitly that whether such ensemble densities can be represented by a noninteracting fractional-occupation system “has not been mathematically established here” (end of Appendix A) — as with the ordinary pure-state KS representation, the justification is the parallel with fractional charge and the transparent explanation of known failures.',
    },
  },
  {
    tag: 'RDMFT',
    title: { zh: '同样适用于一阶密度矩阵泛函', en: 'Also valid for 1-RDM functionals' },
    body: {
      zh: 'Eq. (1) 对一阶约化密度矩阵的能量泛函同样成立，因此 Eq. (7) 与 Eq. (10) 在 RDMFT 中也成立。',
      en: 'Eq. (1) also holds for energy functionals of the first-order reduced density matrix, so Eqs. (7) and (10) carry over to reduced density-matrix functional theory.',
    },
  },
  {
    tag: '≠',
    title: { zh: '不适用于一般系综 DFT', en: 'Not a general ensemble-DFT statement' },
    body: {
      zh: 'Appendix A 强调：Eq. (A6) 的变分原理不同于一般系综 DFT 理论——它直接连回普通纯态 DFT（单个 KS 行列式），因为这里的系综密度来自纯态体系的解离极限。',
      en: 'Appendix A stresses that Eq. (A6) differs from general ensemble DFT: it connects directly back to ordinary pure-state DFT (one KS determinant), because the ensemble densities here arise as the dissociation limit of pure systems.',
    },
  },
]

/* ------------------------------------------------------------------ */
/*  Section copy — misc notes                                          */
/* ------------------------------------------------------------------ */

export const FIG_NOTES = {
  basis: {
    zh: '所有计算均为自洽 KS，基组 cc-pVQZ（Fig. 1、Fig. 4 图注）。分子用自旋限制 KS 结合曲线；原子用自旋非限制 KS、仅对最高 2S 个简并 HOMO 施加分数占据（Eq. 4 推广），以整数自旋原子（m_s = S）为零点。',
    en: 'All calculations are self-consistent KS with the cc-pVQZ basis (Figs. 1 and 4 captions). Molecules use spin-restricted KS binding curves; atoms use spin-unrestricted KS with fractional occupation only on the top 2S degenerate HOMOs (Eq. 4 generalised), referenced to the integer-spin atom (m_s = S).',
  },
  symmetricMix: {
    zh: '原文 p.3：为与分子解离对应，Eq. (7) 中混合的两个密度必须具有相同对称性。',
    en: 'Paper p. 3: to correspond to molecular dissociation, the two densities mixed in Eq. (7) must have the same symmetry.',
  },
  nearDegeneracy: {
    zh: '原文结语：这一基本误差同样适用于近简并情形（磁性分子与固体、Mott 绝缘体、超导体能带结构等），并且“误差完全在交换相关泛函里”。',
    en: 'Closing paragraph: the same basic error applies to near degeneracies (magnetic molecules and solids, Mott insulators, band structures of superconductors) and “the error is solely in the exchange-correlation functional”.',
  },
  mott: {
    zh: '原文引言把 Mott 绝缘体被已知 DFA 描述为金属、铜氧化物超导问题并列为强关联失效的例子。',
    en: 'The introduction lists Mott insulators described as metallic by known DFAs, and cuprate superconductivity, among the strongly correlated failures.',
  },
} as const

/* ------------------------------------------------------------------ */
/*  References (selected from the Letter’s 22-item list)               */
/* ------------------------------------------------------------------ */

export const KEY_REFERENCES: Array<{ tag: string; citation: string; roleZh: string; roleEn: string }> = [
  {
    tag: '[8]',
    citation: 'J. P. Perdew, R. G. Parr, M. Levy, and J. L. Balduz Jr., Phys. Rev. Lett. 49, 1691 (1982)',
    roleZh: '分数电荷：精确能量是整数电子之间的直线（本文的对照条件）',
    roleEn: 'Fractional charge: exact energy is a straight line between integers (the contrast condition)',
  },
  {
    tag: '[9]',
    citation: 'W. Yang, Y. Zhang, and P. W. Ayers, Phys. Rev. Lett. 84, 5172 (2000)',
    roleZh: 'YZA 定理（Eq. 1）：简并基态系综密度的精确能量恒定性',
    roleEn: 'YZA theorem (Eq. 1): exact energy constancy for ensembles of degenerate ground states',
  },
  {
    tag: '[10]',
    citation: 'P. Mori-Sánchez, A. J. Cohen, and W. Yang, Phys. Rev. Lett. 100, 146401 (2008)',
    roleZh: '离域误差（DE）与局域误差（LE）的提出',
    roleEn: 'Introduces delocalization error (DE) and localization error (LE)',
  },
  {
    tag: '[15]',
    citation: 'P. Mori-Sánchez, A. J. Cohen, and W. Yang, J. Chem. Phys. 125, 201102 (2006)',
    roleZh: '分数电荷的自洽 KS 分数占据计算（本文分数自旋 KS 方案的平行先例）',
    roleEn: 'Self-consistent fractional-occupation KS for fractional charge (direct precedent for the spin scheme)',
  },
  {
    tag: '[16]',
    citation: 'A. J. Cohen, P. Mori-Sánchez, and W. Yang, J. Chem. Phys. 126, 191109 (2007)',
    roleZh: 'MCY3 与 rCAMB3LYP：改善 DE 的泛函，在本文 Fig. 4 中分数自旋误差反而很大',
    roleEn: 'MCY3 and rCAMB3LYP: DE-improved functionals that do poorly on fractional spin in Fig. 4',
  },
  {
    tag: '[17]',
    citation: 'A. J. Cohen, P. Mori-Sánchez, and W. Yang, Phys. Rev. B 77, 115123 (2008)',
    roleZh: '由单电子本征值预测电离能、电子亲和能与分子能隙',
    roleEn: 'Ionization energies, electron affinities and gaps from single-electron eigenvalues',
  },
  {
    tag: '[19]',
    citation: 'M. Levy, Proc. Natl. Acad. Sci. USA 76, 6062 (1979)',
    roleZh: '约束搜索（Appendix A, Eq. A4）',
    roleEn: 'Constrained search (Appendix A, Eq. A4)',
  },
  {
    tag: '[20]',
    citation: 'S. M. Valone, J. Chem. Phys. 73, 4653 (1980)',
    roleZh: '约束搜索的独立提出（系综/密度矩阵泛函）',
    roleEn: 'Independent constrained-search formulation (ensemble / density-matrix functionals)',
  },
  {
    tag: '[21]',
    citation: 'P. Mori-Sánchez, A. J. Cohen, and W. Yang, J. Chem. Phys. 124, 091102 (2006)',
    roleZh: 'MCY2：对整数自旋 H 原子精确、对分数自旋误差大（Fig. 4）',
    roleEn: 'MCY2: exact for the integer-spin H atom, large fractional-spin error (Fig. 4)',
  },
  {
    tag: '[22]',
    citation: 'C. Adamo and V. Barone, J. Chem. Phys. 110, 6158 (1999)',
    roleZh: 'PBE0 杂化泛函（Fig. 4）',
    roleEn: 'PBE0 hybrid functional (Fig. 4)',
  },
]
