import type { Lang } from '@/data/papers'

/**
 * Verified transcription of Kirkpatrick et al., "Pushing the frontiers of
 * density functionals by solving the fractional electron problem",
 * Science 374(6573), 1385–1389 (2021), DOI 10.1126/science.abj6511
 * (main text + Supplementary Materials, 61 pp. in the supplied PDF).
 *
 * Every table below was checked row-by-row against the rendered PDF pages
 * (Fig. 4 p. 21, Fig. S4 p. 44, Table S1 p. 48, Fig. S7 p. 52, Table S4 p. 54,
 * Table S6 p. 59). Nothing here is digitised from plotted curves; teaching
 * reconstructions live in the engine and are labelled as such.
 */

export const DM21_META = {
  title: {
    zh: '用分数电子约束推进密度泛函前沿：DM21',
    en: 'Pushing the Frontiers of Density Functionals by Solving the Fractional Electron Problem',
  },
  subtitle: {
    zh: '所有主流密度泛函近似都系统性违反精确泛函的分数电子条件：凸的分数电荷（FC）误差把电荷人为摊平，凹的分数自旋（FS）误差把拉伸后的闭壳层能量抬得过高。DeepMind 只学习交换–相关项（MLP 读取 11 个局域与非局域占据轨道特征，输出 3 个增强因子，外挂 D3(BJ)），把 1161 个分子反应能量与 1074 个 FC/FS 精确约束一起回归，再用二阶微扰的 SCF 能量变化 δE_SCF 正则化泛函导数。所得 DM21 在 GMTKN55（MoM 1.50 kcal/mol）、键断裂基准 BBB（13.20）、QM9（1.66）上全面领先传统杂化泛函，并定性修正了带电二聚体虚假结合、拉伸闭壳层、DNA 碱基对电荷离域、压缩氢链虚假自旋极化与双自由基过渡态等经典顽疾。',
    en: 'Every popular density-functional approximation systematically violates the exact fractional-electron conditions: a convex fractional-charge (FC) error smears charge artificially, while a concave fractional-spin (FS) error pushes stretched closed-shell energies far too high. DeepMind learns only the exchange–correlation term — an MLP reads 11 local and non-local occupied-orbital features at each grid point and emits 3 enhancement factors, with a D3(BJ) dispersion tail — and trains it jointly on 1,161 molecular reaction energies and 1,074 FC/FS exact constraints, regularised by a second-order perturbation estimate of the SCF energy change δE_SCF. The resulting DM21 leads traditional hybrids on GMTKN55 (MoM 1.50 kcal/mol), the bond-breaking benchmark BBB (13.20) and QM9 (1.66), and qualitatively fixes spurious binding of charged dimers, stretched closed shells, charge delocalisation in a DNA base pair, phantom spin polarisation in a compressed hydrogen chain, and diradical transition-state barriers.',
  },
  authors:
    'James Kirkpatrick*, Brendan McMorrow*, David H. P. Turban*, Alexander L. Gaunt*, James S. Spencer, Alexander G. D. G. Matthews, Annette Obika, Louis Thiry, Meire Fortunato, David Pfau, Lara Román Castellanos, Stig Petersen, Alexander W. R. Nelson, Pushmeet Kohli, Paula Mori-Sánchez, Demis Hassabis, Aron J. Cohen†',
  affiliation: {
    zh: 'Google DeepMind（伦敦）· 法国高等师范学院 ENS / CNRS / PSL（巴黎）· 马德里自治大学 UAM 化学系与 IFIMAC · 马克斯·普朗克固体研究所（斯图加特）· * 共同一作，† 通讯作者',
    en: 'Google DeepMind (London) · Département d’informatique, ENS / CNRS / PSL (Paris) · Departamento de Química & IFIMAC, UAM (Madrid) · Max Planck Institute for Solid State Research (Stuttgart) · * equal contribution, † corresponding authors',
  },
  date: '2021-12-10',
  venue: 'Science 374(6573), 1385–1389 · 10 Dec 2021',
  license: 'Science (AAAS) · DM21 code Apache-2.0',
  doi: '10.1126/science.abj6511',
  doiUrl: 'https://doi.org/10.1126/science.abj6511',
  codeUrl: 'https://github.com/deepmind/deepmind-research/tree/master/density_functional_approximation_dm21',
  codeDoi: '10.5281/zenodo.5482370',
  codeDoiUrl: 'https://doi.org/10.5281/zenodo.5482370',
} as const

export const DM21_BIBTEX = `@article{kirkpatrick2021dm21,
  title   = {Pushing the frontiers of density functionals by solving the fractional electron problem},
  author  = {Kirkpatrick, James and McMorrow, Brendan and Turban, David H. P. and Gaunt, Alexander L. and Spencer, James S. and Matthews, Alexander G. D. G. and Obika, Annette and Thiry, Louis and Fortunato, Meire and Pfau, David and Rom{\\'a}n Castellanos, Lara and Petersen, Stig and Nelson, Alexander W. R. and Kohli, Pushmeet and Mori-S{\\'a}nchez, Paula and Hassabis, Demis and Cohen, Aron J.},
  journal = {Science},
  volume  = {374},
  number  = {6573},
  pages   = {1385--1389},
  year    = {2021},
  doi     = {10.1126/science.abj6511},
  note    = {DM21 code: Apache-2.0, doi:10.5281/zenodo.5482370}
}`

export const DM21_NAV_SECTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'dm21-hero', label: { zh: '01 总览与核心命题', en: '01 Overview' } },
  { id: 'dm21-fractional', label: { zh: '02 分数电子难题与曲线实验室', en: '02 Fractional Problem Lab' } },
  { id: 'dm21-stretching', label: { zh: '03 键解离实验室与真实体系', en: '03 Stretching Lab & Real Systems' } },
  { id: 'dm21-architecture', label: { zh: '04 架构、训练与 SCF 正则化', en: '04 Architecture & SCF Lab' } },
  { id: 'dm21-benchmarks', label: { zh: '05 基准与约束消融实验室', en: '05 Benchmarks & Ablation Lab' } },
  { id: 'dm21-tables', label: { zh: '06 核验全表、争议与边界', en: '06 Tables, Debate & Limits' } },
]

/** Hero KPI strip (main text + Fig. 4B). */
export const HERO_KPIS: Array<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '1.50',
    label: { zh: 'GMTKN55 MoM（kcal/mol）', en: 'GMTKN55 MoM (kcal/mol)' },
    note: {
      zh: '最佳传统杂化 PW6B95:D30 为 1.98；双杂化 DSD-PBEP86:D3BJ 为 1.35',
      en: 'Best hybrid PW6B95:D30 is 1.98; double hybrid DSD-PBEP86:D3BJ is 1.35',
    },
  },
  {
    value: '13.20',
    label: { zh: 'BBB 键断裂基准（kcal/mol）', en: 'BBB bond-breaking (kcal/mol)' },
    note: {
      zh: '同表四种传统泛函为 52.90–70.28（SI Fig. S4B 另列 15.55，见 06 节差异说明）',
      en: 'The four traditional functionals span 52.90–70.28 (SI Fig. S4B lists 15.55; see §06 discrepancy note)',
    },
  },
  {
    value: '1.66',
    label: { zh: 'QM9 异构化 MAE（kcal/mol）', en: 'QM9 isomerisation MAE (kcal/mol)' },
    note: {
      zh: '133,857 个至多 9 个重原子的异构体，参考值 G4(MP2)',
      en: '133,857 isomers with up to 9 heavy atoms, referenced to G4(MP2)',
    },
  },
  {
    value: '2,235',
    label: { zh: '训练反应 = 1,161 + 1,074', en: 'Training reactions = 1,161 + 1,074' },
    note: {
      zh: '1,161 个分子反应能量 + 1,074 个 H–Ar 原子 FC/FS 约束（570 + 504）',
      en: '1,161 molecular reaction energies + 1,074 FC/FS constraints on H–Ar atoms (570 + 504)',
    },
  },
]

/** Three-card framing of the paper (hero). */
export const HERO_FRAMES: Array<{
  badge: Record<Lang, string>
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
  accent: string
}> = [
  {
    badge: { zh: '问题', en: 'Problem' },
    title: {
      zh: '精确泛函存在，但近似都漏掉了分数电子条件',
      en: 'The exact functional exists — approximations miss its fractional-electron conditions',
    },
    verdict: {
      zh: '精确 E(N) 在整数之间是分段线性的（FC），自旋翻转插值时能量恒定（FS）。传统泛函一类凸、一类凹，修好一个往往恶化另一个。',
      en: 'Exact E(N) is piecewise linear between integers (FC) and constant under spin-flip interpolation (FS). Traditional approximations are convex or concave — fixing one usually worsens the other.',
    },
    points: {
      zh: [
        '凸 FC 误差 → 电荷离域误差：带电二聚体在无穷远仍“结合”',
        '凹 FS 误差 → 静态相关误差：拉伸闭壳层能量被高估',
        'SCAN 满足 17 个已知精确约束，但不含分数电子约束',
      ],
      en: [
        'Convex FC error → delocalisation error: charged dimers bind even at infinite separation',
        'Concave FS error → static-correlation error: stretched closed shells lie too high',
        'SCAN satisfies 17 known exact constraints, but not the fractional ones',
      ],
    },
    accent: 'border-rose-500/30 bg-rose-500/[0.08] text-rose-700 dark:text-rose-300',
  },
  {
    badge: { zh: '方法', en: 'Method' },
    title: {
      zh: '把约束写成数据，把可自洽性写成损失',
      en: 'Write constraints as data and self-consistency as a loss',
    },
    verdict: {
      zh: '只学交换–相关项：MLP 读 11 个特征输出 3 个增强因子；回归项拟合 2,235 个反应，梯度项用 δE_SCF 约束泛函导数。',
      en: 'Learn only exchange–correlation: an MLP maps 11 features to 3 enhancement factors; a regression term fits 2,235 reactions and a gradient term constrains derivatives through δE_SCF.',
    },
    points: {
      zh: [
        'FC/FS 虚构体系用 Wu–Yang 反演得到分数占据的 KS 轨道',
        'SCF 损失来自一次迭代的二阶微扰（Eq. S6），无需展开自洽循环',
        '训练密度固定为 B3LYP，能量标签来自文献与 CCSD(T)/CBS',
      ],
      en: [
        'Fictitious FC/FS systems are inverted to fractionally occupied KS orbitals via Wu–Yang',
        'The SCF loss is a second-order perturbation of one iteration (Eq. S6), no unrolled SCF loop',
        'Training densities are fixed B3LYP; energy labels come from literature and CCSD(T)/CBS',
      ],
    },
    accent: 'border-blue-500/30 bg-blue-500/[0.08] text-blue-700 dark:text-blue-300',
  },
  {
    badge: { zh: '结果', en: 'Result' },
    title: {
      zh: '基准领先，而且把“病”治在了定性行为上',
      en: 'Benchmark leader — and the qualitative pathologies actually heal',
    },
    verdict: {
      zh: 'GMTKN55 超过最佳传统杂化、逼近双杂化；BBB 13.20 对 52.90–70.28；更关键的是解离极限、电荷局域化与双自由基势垒回到正确形状。',
      en: 'GMTKN55 beats the best traditional hybrid and approaches double hybrids; BBB 13.20 versus 52.90–70.28; crucially, dissociation limits, charge localisation and diradical barriers regain the right shape.',
    },
    points: {
      zh: [
        '训练里没有过渡态，势垒高度却大幅改善——消融显示来自 FC/FS 数据',
        'H₂⁺ / He₂⁺ / C₂H₆⁺ 与 H₂ / N₂ / C₂H₆ 解离极限正确',
        '中性分子中段距离仍有“鼓包”，分数占据优化可消除',
      ],
      en: [
        'No transition states in training, yet barrier heights improve — ablation traces it to FC/FS data',
        'Correct asymptotes for H₂⁺ / He₂⁺ / C₂H₆⁺ and H₂ / N₂ / C₂H₆',
        'A mid-distance hump remains for neutral bonds; fractional-occupation optimisation removes it',
      ],
    },
    accent: 'border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-300',
  },
]

/* ------------------------------------------------------------------ */
/* Fig. 4B — headline benchmark table (p. 21)                         */
/* ------------------------------------------------------------------ */

export interface BenchmarkRow {
  key: string
  label: string
  kind: 'meta-gga' | 'hybrid' | 'dm21'
  gmtkn55: number
  bbb: number
  qm9: number
}

export const BENCHMARK_ROWS: readonly BenchmarkRow[] = [
  { key: 'SCAN', label: 'SCAN(:D3BJ)', kind: 'meta-gga', gmtkn55: 3.63, bbb: 52.9, qm9: 3.57 },
  { key: 'wB97X', label: 'ωB97X(-V)', kind: 'hybrid', gmtkn55: 2.45, bbb: 70.28, qm9: 2.13 },
  { key: 'M06-2X', label: 'M06-2X', kind: 'hybrid', gmtkn55: 2.08, bbb: 64.5, qm9: 2.2 },
  { key: 'PW6B95', label: 'PW6B95:D30', kind: 'hybrid', gmtkn55: 1.98, bbb: 57.81, qm9: 2.24 },
  { key: 'DM21', label: 'DM21', kind: 'dm21', gmtkn55: 1.5, bbb: 13.2, qm9: 1.66 },
]

/* ------------------------------------------------------------------ */
/* Table S6 — GMTKN55 subsets (p. 59)                                 */
/* ------------------------------------------------------------------ */

export const TABLE_S6_FUNCTIONALS = [
  'DM21',
  'DM21m',
  'DM21mc',
  'DM21mu',
  'revPBE:D3BJ',
  'MN15-L:D3BJ',
  'SCAN:D3BJ',
  'PW6B95:D3BJ',
  'B3LYP:D3BJ',
  'M06-2X:D3BJ',
  'ωB97X-V',
  'DSD-PBEP86:D3BJ',
] as const

export type TableS6Functional = (typeof TABLE_S6_FUNCTIONALS)[number]

export interface TableS6Row {
  key: string
  /** Values in the column order of TABLE_S6_FUNCTIONALS (kcal/mol). */
  values: readonly number[]
  note?: Record<Lang, string>
}

export const TABLE_S6_ROWS: readonly TableS6Row[] = [
  { key: 'MOM', values: [1.5, 1.28, 1.35, 1.25, 3.76, 3.35, 3.6, 1.98, 2.9, 2.09, 2.45, 1.35] },
  { key: 'WTMAD-1', values: [1.99, 2.15, 2.14, 2.04, 4.67, 6.77, 4.64, 2.99, 3.59, 2.77, 2.31, 1.81] },
  { key: 'WTMAD-2', values: [3.97, 3.88, 3.95, 3.95, 8.29, 11.49, 8.03, 5.49, 6.36, 4.91, 3.92, 3.16] },
  {
    key: 'MB16-43',
    values: [6.65, 5.35, 5.79, 4.46, 27.11, 20.42, 16.56, 8.04, 24.84, 15.68, 32.51, 6.46],
    note: {
      zh: '正文称“DM21 误差低于 5 kcal/mol”，但本表 DM21 = 6.65；四个 DM21 变体中仅 DM21mu（4.46）低于 5。见 06 节。',
      en: 'Main text says “DM21 had an error of under 5 kcal/mol”, but this table lists DM21 = 6.65; only DM21mu (4.46) is below 5. See §06.',
    },
  },
  { key: 'BH76', values: [2.08, 2.09, 1.9, 2.32, 8.32, 1.81, 7.71, 4.06, 5.7, 2.34, 1.83, 1.28] },
  { key: 'SIE4x4', values: [4.92, 8.43, 5.2, 7.64, 23.43, 10.99, 17.99, 15.43, 18.06, 8.67, 11.49, 5.04] },
  { key: 'W4-11', values: [3.04, 0.52, 0.8, 0.63, 7.57, 3.41, 4.02, 2.42, 3.4, 3.16, 2.78, 2.72] },
  { key: 'WATER27', values: [1.96, 1.45, 2.6, 1.37, 3.51, 12.0, 10.65, 0.97, 4.07, 3.7, 1.3, 2.26] },
  { key: 'ALKBDE10', values: [4.22, 2.6, 2.87, 2.66, 5.16, 4.48, 19.21, 4.05, 4.4, 4.79, 4.07, 3.01] },
  { key: 'DIPCS10', values: [2.07, 1.55, 1.27, 2.23, 4.81, 10.46, 4.92, 2.7, 4.73, 3.16, 4.1, 3.9] },
  { key: 'C60ISO', values: [11.35, 2.49, 6.59, 1.42, 9.82, 5.94, 6.05, 1.59, 2.22, 6.88, 13.74, 7.56] },
]

export const TABLE_S6_SUBSET_NOTES: Record<string, Record<Lang, string>> = {
  MOM: {
    zh: '55 个子集 MAE 的等权平均（Fig. 4B 的 GMTKN55 指标）。DM21 1.50，最佳传统杂化 PW6B95:D3BJ 1.98，双杂化 DSD-PBEP86:D3BJ 1.35。',
    en: 'Equal-weight mean of the 55 subset MAEs (the GMTKN55 metric of Fig. 4B). DM21 1.50, best traditional hybrid PW6B95:D3BJ 1.98, double hybrid DSD-PBEP86:D3BJ 1.35.',
  },
  'WTMAD-1': {
    zh: '按反应能量尺度加权（|ΔE| 均值 < 7.5 kcal/mol 的子集权重 10，> 75 kcal/mol 权重 0.1）。DM21 1.99 对双杂化 1.81。',
    en: 'Weighted by reaction-energy scale (subsets with mean |ΔE| < 7.5 kcal/mol get weight 10, > 75 kcal/mol weight 0.1). DM21 1.99 vs double hybrid 1.81.',
  },
  'WTMAD-2': {
    zh: '再按子集反应数与平均能量缩放（Eq. S36）。DM21 3.97 对双杂化 3.16——作者据此说“逼近双杂化”，并非全面超越。',
    en: 'Further scaled by subset size and mean energy (Eq. S36). DM21 3.97 vs double hybrid 3.16 — hence “approaches” double hybrids, not surpasses them.',
  },
  'MB16-43': {
    zh: '随机生成几何的原子化能，专门测试分布外泛化。正文点名 ωB97-X > 30、SCAN 15、DM21 < 5；本表 DM21 列为 6.65（见 06 节差异）。',
    en: 'Atomisation energies at randomly generated geometries, built to test out-of-distribution generalisation. Main text cites ωB97-X > 30, SCAN 15, DM21 < 5; this table lists DM21 = 6.65 (see §06).',
  },
  BH76: {
    zh: '势垒高度基准；训练集中没有任何过渡态，DM21 却拿到 2.08（ωB97X-V 1.83、MN15-L 1.81 略优；B3LYP 5.70、SCAN 7.71、revPBE 8.32 明显更差）。',
    en: 'Barrier-height benchmark; no transition states were in training, yet DM21 scores 2.08 (ωB97X-V 1.83 and MN15-L 1.81 are slightly better; B3LYP 5.70, SCAN 7.71, revPBE 8.32 are far worse).',
  },
  SIE4x4: {
    zh: '自相互作用误差测试。DM21 4.92 是 12 列中最低（双杂化 5.04、DM21mc 5.20；传统泛函 8.67–23.43）——这是 DM21 的强项之一。',
    en: 'Self-interaction-error test. DM21 4.92 is the lowest of all 12 columns (double hybrid 5.04, DM21mc 5.20; traditional functionals 8.67–23.43) — one of DM21’s strengths.',
  },
  'W4-11': {
    zh: '原子化能。DM21 3.04 略逊于 PW6B95 2.42、ωB97X-V 2.78、M06-2X 3.16，更远不如自己的无 FC/FS 变体 DM21m（0.52）：约束训练让基准更均衡，也让某些热化学项付出代价。',
    en: 'Atomisation energies. DM21 3.04 trails PW6B95 2.42, ωB97X-V 2.78 and M06-2X 3.16, and is far behind its own no-FC/FS variant DM21m (0.52): constraint training trades some thermochemistry for balance.',
  },
  WATER27: {
    zh: '水团簇结合能。DM21 1.96 好于 SCAN 10.65 与 MN15-L 12.00，但不如 PW6B95 0.97。',
    en: 'Water-cluster binding. DM21 1.96 beats SCAN 10.65 and MN15-L 12.00, but not PW6B95 0.97.',
  },
  ALKBDE10: {
    zh: '烷烃键解离能。DM21 4.22 与杂化 4.05–4.79 接近，SCAN 19.21 明显失手。',
    en: 'Alkane bond-dissociation energies. DM21 4.22 sits with the hybrids (4.05–4.79); SCAN fails at 19.21.',
  },
  DIPCS10: {
    zh: '双质子转移势垒。DM21 2.07 优于 M06-2X 3.16 与 ωB97X-V 4.10。',
    en: 'Double proton-transfer barriers. DM21 2.07 beats M06-2X 3.16 and ωB97X-V 4.10.',
  },
  C60ISO: {
    zh: 'C₆₀ 异构化能。DM21 11.35 很差（DM21mu 1.42 最好）——大而富电子的碳笼是 DM21 的弱项。',
    en: 'C₆₀ isomerisation energies. DM21 11.35 is poor (DM21mu 1.42 is best) — large electron-rich carbon cages are a DM21 weak spot.',
  },
}

/* ------------------------------------------------------------------ */
/* Fig. S4 — constraint ablation (p. 44)                             */
/* ------------------------------------------------------------------ */

export interface AblationVariant {
  id: 'DM21' | 'DM21m' | 'DM21mc' | 'DM21mu'
  fc: boolean
  fs: boolean
  ueg: boolean
  bbb: number
  gmtkn55: number
  qm9: number
  h2plus: Record<Lang, string>
  h2: Record<Lang, string>
}

export const ABLATION_VARIANTS: readonly AblationVariant[] = [
  {
    id: 'DM21',
    fc: true,
    fs: true,
    ueg: false,
    bbb: 15.55,
    gmtkn55: 1.5,
    qm9: 1.66,
    h2plus: { zh: 'H₂⁺ 解离到 0（正确）', en: 'H₂⁺ dissociates to 0 (correct)' },
    h2: { zh: 'H₂ 解离到 0（正确）', en: 'H₂ dissociates to 0 (correct)' },
  },
  {
    id: 'DM21m',
    fc: false,
    fs: false,
    ueg: false,
    bbb: 53.18,
    gmtkn55: 1.28,
    qm9: 1.33,
    h2plus: { zh: 'H₂⁺ 平台停在约 −30 kcal/mol（虚假结合）', en: 'H₂⁺ plateaus near −30 kcal/mol (spurious binding)' },
    h2: { zh: 'H₂ 平台停在约 +65 kcal/mol（过高）', en: 'H₂ plateaus near +65 kcal/mol (too high)' },
  },
  {
    id: 'DM21mc',
    fc: true,
    fs: false,
    ueg: false,
    bbb: 54.06,
    gmtkn55: 1.35,
    qm9: 1.36,
    h2plus: { zh: 'H₂⁺ 解离到 0（正确）', en: 'H₂⁺ dissociates to 0 (correct)' },
    h2: { zh: 'H₂ 平台仍高（约 +70 kcal/mol）', en: 'H₂ still plateaus high (≈ +70 kcal/mol)' },
  },
  {
    id: 'DM21mu',
    fc: false,
    fs: false,
    ueg: true,
    bbb: 50.56,
    gmtkn55: 1.25,
    qm9: 1.01,
    h2plus: { zh: 'H₂⁺ 平台停在约 −30 kcal/mol（虚假结合）', en: 'H₂⁺ plateaus near −30 kcal/mol (spurious binding)' },
    h2: { zh: 'H₂ 平台停在约 +65 kcal/mol（过高）', en: 'H₂ plateaus near +65 kcal/mol (too high)' },
  },
]

/** Fig. S4B BBB column vs Fig. 4B (13.20) — flagged in §06. */
export const BBB_DISCREPANCY = {
  fig4b: 13.2,
  figS4b: 15.55,
} as const

/* ------------------------------------------------------------------ */
/* Table S4 — bicyclobutane → gauche-butadiene barrier errors (p. 54) */
/* ------------------------------------------------------------------ */

export interface BicyclobutaneRow {
  name: string
  family: 'dm21' | 'dm21-variant' | 'traditional'
  conrotFwd: number
  conrotBwd: number
  disrotFwd: number
  disrotBwd: number
}

export const BICYCLOBUTANE_ERRORS: readonly BicyclobutaneRow[] = [
  { name: 'DM21m', family: 'dm21-variant', conrotFwd: 9.93, conrotBwd: 7.05, disrotFwd: 2.53, disrotBwd: -0.35 },
  { name: 'DM21mu', family: 'dm21-variant', conrotFwd: 8.64, conrotBwd: 5.64, disrotFwd: 2.72, disrotBwd: -0.29 },
  { name: 'DM21mc', family: 'dm21-variant', conrotFwd: 10.62, conrotBwd: 8.73, disrotFwd: 1.7, disrotBwd: -0.19 },
  { name: 'DM21', family: 'dm21', conrotFwd: 2.36, conrotBwd: -0.4, disrotFwd: 0.09, disrotBwd: -2.67 },
  { name: 'M06-L', family: 'traditional', conrotFwd: -7.28, conrotBwd: 1.58, disrotFwd: -29.45, disrotBwd: -20.58 },
  { name: 'MN15-L', family: 'traditional', conrotFwd: -5.02, conrotBwd: 10.37, disrotFwd: -26.56, disrotBwd: -11.17 },
  { name: 'BLYP', family: 'traditional', conrotFwd: -2.32, conrotBwd: 2.99, disrotFwd: -4.43, disrotBwd: 0.88 },
  { name: 'PBE', family: 'traditional', conrotFwd: 2.55, conrotBwd: -3.6, disrotFwd: 0.4, disrotBwd: -5.75 },
  { name: 'PBE0', family: 'traditional', conrotFwd: 8.0, conrotBwd: -0.73, disrotFwd: -1.13, disrotBwd: -9.86 },
  { name: 'PW6B95', family: 'traditional', conrotFwd: 8.6, conrotBwd: 1.9, disrotFwd: 3.27, disrotBwd: -3.43 },
  { name: 'M06', family: 'traditional', conrotFwd: 8.97, conrotBwd: -1.79, disrotFwd: 2.75, disrotBwd: -8.01 },
  { name: 'ωB97M-V', family: 'traditional', conrotFwd: 10.57, conrotBwd: 5.56, disrotFwd: 3.08, disrotBwd: -1.93 },
  { name: 'ωB97X-V', family: 'traditional', conrotFwd: 11.89, conrotBwd: 3.57, disrotFwd: 2.27, disrotBwd: -6.05 },
  { name: 'M06-2X', family: 'traditional', conrotFwd: 12.81, conrotBwd: 4.13, disrotFwd: 3.74, disrotBwd: -4.94 },
]

/** ⟨S²⟩ values printed at the bottom of Table S5 (p. 55) for bicyclobutane. */
export const BICYCLOBUTANE_SPIN = {
  conrotatory: 0.29,
  disrotatory: 1.0,
} as const

/* ------------------------------------------------------------------ */
/* Table S3 — dipole-moment errors (p. 50)                            */
/* ------------------------------------------------------------------ */

export interface DipoleRow {
  name: string
  family: 'dm21' | 'dm21-variant' | 'traditional'
  rmsd: number
  mae: number
  max: number
}

export const DIPOLE_ERRORS: readonly DipoleRow[] = [
  { name: 'DM21m', family: 'dm21-variant', rmsd: 5.42, mae: 3.33, max: 30.58 },
  { name: 'DM21mu', family: 'dm21-variant', rmsd: 5.49, mae: 3.07, max: 44.24 },
  { name: 'DM21mc', family: 'dm21-variant', rmsd: 6.44, mae: 4.18, max: 34.65 },
  { name: 'DM21', family: 'dm21', rmsd: 4.62, mae: 3.2, max: 18.3 },
  { name: 'PW6B95', family: 'traditional', rmsd: 5.05, mae: 3.26, max: 24.15 },
  { name: 'ωB97X-V', family: 'traditional', rmsd: 5.52, mae: 3.71, max: 22.76 },
  { name: 'M06-2X', family: 'traditional', rmsd: 6.58, mae: 3.96, max: 35.36 },
  { name: 'B3LYP', family: 'traditional', rmsd: 7.13, mae: 4.11, max: 45.66 },
  { name: 'SCAN', family: 'traditional', rmsd: 8.6, mae: 5.67, max: 31.89 },
  { name: 'PBE', family: 'traditional', rmsd: 11.7, mae: 8.3, max: 45.14 },
]

/* ------------------------------------------------------------------ */
/* Fig. S7 — HOMO-projection deviation at f = 1 (eV, p. 52)           */
/* ------------------------------------------------------------------ */

export const HOMO_IP_ELEMENTS = [
  'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar',
] as const

/** Bottom table of Fig. S7 (eV): dashed HOMO-projection line's deviation at f = 1. */
export const HOMO_IP_DEVIATION = {
  b3lyp: [4.9, 7.0, 2.0, 2.8, 3.6, 4.2, 4.9, 3.5, 4.6, 6.1, 1.9, 2.4, 2.4, 2.8, 3.3, 2.7, 3.3, 4.1],
  dm21: [1.5, 4.9, 0.5, 3.5, 2.8, 2.5, 2.4, 3.4, 5.2, 2.5, 0.2, 2.1, 1.4, 1.2, 2.0, 1.7, 2.8, 3.2],
  reportedMean: { b3lyp: 3.7, dm21: 2.4 },
} as const

/* ------------------------------------------------------------------ */
/* Table S1 — input-density sensitivity on W4-11 (p. 48)              */
/* ------------------------------------------------------------------ */

export const TABLE_S1_ENERGY_FUNCTIONALS = [
  'PBE', 'BLYP', 'M06-L', 'B3LYP', 'PBE0', 'M06-2X', 'CAMB3LYP', 'DM21m',
] as const

export interface TableS1DensityRow {
  density: string
  basis: string
  values: readonly number[]
  rowStd: number
}

export const TABLE_S1_ROWS: readonly TableS1DensityRow[] = [
  { density: 'PBE', basis: 'def2-QZVP', values: [15.5, 7.75, 4.25, 4.26, 3.62, 4.06, 3.75, 0.87], rowStd: 4.16 },
  { density: 'B3LYP', basis: 'cc-pCVTZ', values: [15.73, 7.88, 4.11, 4.03, 3.72, 3.94, 3.69, 0.94], rowStd: 4.24 },
  { density: 'B3LYP', basis: 'def2-QZVP', values: [15.23, 7.53, 4.15, 4.0, 3.47, 3.42, 3.47, 0.45], rowStd: 4.19 },
  { density: 'BLYP', basis: 'def2-QZVP', values: [15.44, 7.81, 4.1, 4.29, 3.71, 5.12, 3.74, 1.03], rowStd: 4.09 },
  { density: 'M06-2X', basis: 'def2-QZVP', values: [14.36, 6.53, 4.25, 4.32, 3.39, 3.01, 3.42, 0.84], rowStd: 3.83 },
  { density: 'DM21m', basis: 'def2-QZVP', values: [15.03, 7.43, 3.99, 4.13, 3.45, 3.2, 3.6, 0.48], rowStd: 4.12 },
  { density: 'CCSD', basis: 'cc-pCVTZ', values: [15.64, 7.84, 4.28, 4.42, 4.25, 3.67, 4.37, 1.46], rowStd: 4.08 },
]

export const TABLE_S1_COL_STD = [0.43, 0.44, 0.1, 0.14, 0.27, 0.65, 0.29, 0.32] as const

/* ------------------------------------------------------------------ */
/* Fig. S2 — dataset counts                                           */
/* ------------------------------------------------------------------ */

export const DATASET_COUNTS: Array<{
  name: string
  count: number
  group: 'train-chem' | 'train-constraint' | 'test'
}> = [
  { name: 'GMTKN55', count: 1443, group: 'test' },
  { name: 'W4-11', count: 140, group: 'train-chem' },
  { name: 'ALKBDE10', count: 1, group: 'train-chem' },
  { name: 'QM9', count: 133857, group: 'test' },
  { name: 'QM9 (no G4(MP2))', count: 28, group: 'test' },
  { name: 'Fractional Charge', count: 570, group: 'train-constraint' },
  { name: 'Fractional Spin', count: 504, group: 'train-constraint' },
  { name: 'W4-C', count: 27, group: 'train-chem' },
  { name: 'S66', count: 10, group: 'train-chem' },
  { name: 'S22', count: 2, group: 'test' },
  { name: 'G3', count: 222, group: 'train-chem' },
  { name: 'S66x8', count: 462, group: 'train-chem' },
  { name: 'X40x10', count: 247, group: 'train-chem' },
  { name: 'W4-17', count: 200, group: 'train-chem' },
  { name: 'HAL59', count: 1, group: 'train-chem' },
  { name: 'G21EA', count: 6, group: 'test' },
  { name: 'G21IP', count: 16, group: 'test' },
  { name: 'DIPCS10', count: 2, group: 'test' },
  { name: 'GMTKN55 (Kr+)', count: 62, group: 'test' },
  { name: 'W4-11 (test)', count: 3, group: 'test' },
  { name: 'UEG (DM21mu only)', count: 5150, group: 'train-constraint' },
]

/* ------------------------------------------------------------------ */
/* Training & evaluation facts (main text + SI S1–S3)                 */
/* ------------------------------------------------------------------ */

export const TRAINING_FACTS: Array<{
  label: Record<Lang, string>
  value: Record<Lang, string>
}> = [
  {
    label: { zh: '网络输入（11 维）', en: 'Input features (11)' },
    value: {
      zh: 'ρ↑, ρ↓（2）· |∇ρ↑|², |∇ρ↓|², |∇(ρ↑+ρ↓)|²（3）· τ↑, τ↓（2）· e^ωHF_σ 与 e^HF_σ 各两个自旋通道（4，ω = 0.4 a.u. 与 ω → ∞）',
      en: 'ρ↑, ρ↓ (2) · |∇ρ↑|², |∇ρ↓|², |∇(ρ↑+ρ↓)|² (3) · τ↑, τ↓ (2) · e^ωHF_σ and e^HF_σ for both spins (4; ω = 0.4 a.u. and ω → ∞)',
    },
  },
  {
    label: { zh: '网络主体', en: 'Network body' },
    value: {
      zh: '逐元素压缩 log(|xᵢ| + 10⁻⁴) → 线性 + tanh 到 256 维 → 6 层、宽 256 的 MLP（ELU + LayerNorm）→ 线性投影到 3 → 缩放 sigmoid，增强因子 0 < fᵢ < 2；约 4×10⁵ 参数；两种自旋排序各跑一次取平均以保证自旋对称',
      en: 'Element-wise squash log(|xᵢ| + 10⁻⁴) → linear + tanh to 256 → six width-256 MLP layers (ELU + LayerNorm) → linear to 3 → scaled sigmoid, 0 < fᵢ < 2; ≈4×10⁵ parameters; run twice with both spin orderings and averaged for spin symmetry',
    },
  },
  {
    label: { zh: '交换–相关能', en: 'Exchange–correlation energy' },
    value: {
      zh: 'E_xc^MLP = ∫ f_θ(x(r)) · (e^LDA, e^HF, e^ωHF) d³r；E_xc^DM21 = E_xc^MLP + E_D3(BJ)（D3 采用 B3LYP 系数，训练与推理时都直接加上）',
      en: 'E_xc^MLP = ∫ f_θ(x(r)) · (e^LDA, e^HF, e^ωHF) d³r; E_xc^DM21 = E_xc^MLP + E_D3(BJ) (B3LYP D3 coefficients, added during and after training)',
    },
  },
  {
    label: { zh: '分子训练数据', en: 'Molecular training data' },
    value: {
      zh: '1,161 个能量差：W4-17、W4-11、W4-C（10 个纯碳 + 17 个烷烃）、S66x8（去掉最短二聚体）、X40x10（去掉超 Kr 体系）、G3 过滤 112 个原子化能、48 个电离势、11 个电子亲和能、31 个阳离子二聚体（90–110% 平衡键长）、20 个原子/离子总能；标签为文献值或自算 CCSD(T)/CBS',
      en: '1,161 energy differences: W4-17, W4-11, W4-C (10 carbon-only + 17 alkanes), S66x8 (shortest dimers removed), X40x10 (beyond-Kr removed), 112 filtered G3 atomisation energies, 48 ionisation potentials, 11 electron affinities, 31 cation dimers (90–110% of Re), 20 atomic/ionic total energies; literature or in-house CCSD(T)/CBS labels',
    },
  },
  {
    label: { zh: 'FC / FS 约束数据', en: 'FC / FS constraint data' },
    value: {
      zh: 'FC：X^f+ → (1−f)X + fX⁺（X = H–Ar 中性原子或单原子阴离子，f 步长 0.01，共 570 条）；FS：ρ[S,S] → ρ[S,γ]（H–Ar 有未成对电子的中性/阳离子/束缚阴离子，γ 步长 0.01，共 504 条）；密度线性插值后用 Wu–Yang 反演恢复分数占据 KS 轨道',
      en: 'FC: X^f+ → (1−f)X + fX⁺ (X = neutral or bound monatomic anion of H–Ar, f in 0.01 steps, 570 entries); FS: ρ[S,S] → ρ[S,γ] (open-shell neutrals/cations/bound anions of H–Ar, γ in 0.01 steps, 504 entries); interpolated densities are inverted to fractionally occupied KS orbitals via Wu–Yang',
    },
  },
  {
    label: { zh: '网格与基组', en: 'Grids & basis' },
    value: {
      zh: '训练用 aug-pc-3 基组、无近似积分；每个反应在 Treutler / Mura–Knowles / Delley / Gauss–Chebyshev 四种径向方案 × PySCF level 2、3 共 8 个网格上采样并各算独立样本；测试统一用 (aug0-)def2-QZVP、Treutler level 3、RI 加速（与精确积分在 diet-GMTKN55-100 上仅差 0.01 kcal/mol 量级）',
      en: 'Training uses aug-pc-3 with exact integrals; every reaction is sampled on 8 grids (Treutler / Mura–Knowles / Delley / Gauss–Chebyshev at PySCF levels 2 and 3), each treated as an independent example; testing uses (aug0-)def2-QZVP, Treutler level 3, RI acceleration (≈0.01 kcal/mol vs exact on diet-GMTKN55-100)',
    },
  },
  {
    label: { zh: '优化器', en: 'Optimiser' },
    value: {
      zh: 'Adam，3×10⁶ 步，学习率 10⁻⁴ 线性衰减到 10⁻⁶；回归 minibatch ≈ 60、梯度项 minibatch = 8；λ = 1；TPU FP32 并成对求和保积分精度',
      en: 'Adam, 3×10⁶ steps, learning rate 10⁻⁴ → 10⁻⁶; regression minibatch ≈ 60, gradient minibatch = 8; λ = 1; TPU FP32 with pairwise summation for quadrature accuracy',
    },
  },
  {
    label: { zh: 'SCF 正则化数据', en: 'SCF regularisation data' },
    value: {
      zh: '931 个体系（原子、双原子与大分子，限制基函数 < 128、网格点 < 32,000），同样在四种径向方案上采样；FC/FS 样本的分数轨道也进入 SCF 损失',
      en: '931 systems (atoms, diatomics, larger molecules; < 128 basis functions and < 32,000 grid points), again across the four radial schemes; fractionally occupied FC/FS orbitals also feed the SCF loss',
    },
  },
  {
    label: { zh: '基准计算设置', en: 'Benchmark protocol' },
    value: {
      zh: 'GMTKN55 与 QM9：从 B3LYP 初猜出发（闭壳层限制性、其余非限制性），最多 25 步 SCF，收敛阈值 10⁻⁷ Ha；能量上升则加 0.5 能级移动重跑，再不行改用 S3.2 的一阶梯度下降；62 个含超 Kr 原子的反应使用 def2-ECP 赝势',
      en: 'GMTKN55 & QM9: B3LYP guess (restricted for closed shells, unrestricted otherwise), ≤ 25 SCF cycles, tolerance 10⁻⁷ Ha; if the energy rises, rerun with a 0.5 level shift, then the S3.2 first-order gradient descent; 62 reactions with atoms beyond Kr use def2-ECP pseudopotentials',
    },
  },
  {
    label: { zh: '数据重叠披露', en: 'Disclosed overlap' },
    value: {
      zh: '用图同构（0.01 Å 分辨率）比对：178 个反应同时出现在训练集与 GMTKN55（GMTKN55 共 1,443 个反应）；13 个反应同时出现在 W4-17 与 QM9（不足 QM9 的 0.01%）',
      en: 'Graph-isomorphism check (0.01 Å resolution): 178 reactions appear in both the training set and GMTKN55 (1,443 reactions total); 13 reactions overlap W4-17 and QM9 (< 0.01% of QM9)',
    },
  },
]

/* ------------------------------------------------------------------ */
/* Fig. 3 — three qualitative systems                                 */
/* ------------------------------------------------------------------ */

export const FIG3_CASES: Array<{
  id: string
  tag: Record<Lang, string>
  title: Record<Lang, string>
  body: Record<Lang, string>
  facts: Record<Lang, string[]>
}> = [
  {
    id: 'dna',
    tag: { zh: 'Fig. 3A · 电荷转移', en: 'Fig. 3A · Charge transfer' },
    title: {
      zh: '电离的腺嘌呤–胸腺嘧啶碱基对：电荷该待在腺嘌呤上',
      en: 'Ionised adenine–thymine pair: the charge belongs on adenine',
    },
    body: {
      zh: '腺嘌呤电离势更深，精确泛函的 E(N) 分段线性意味着单电子氧化后电荷应局域在腺嘌呤一侧。B3LYP 把电荷摊到两个碱基上——这是单个碱基 FC 条件被违反造成的人为离域；DM21 接近正确 FC 行为，电荷只局域在腺嘌呤上。',
      en: 'Adenine has the deeper ionisation potential, and piecewise linearity means a single electron hole should localise on adenine. B3LYP spreads the density over both bases — an artefact of violating the FC condition on each base; DM21 stays close to the correct FC behaviour and localises the charge on adenine alone.',
    },
    facts: {
      zh: [
        '图中沿 A+T⁺ → 对称离域 → A⁺+T 的路径，B3LYP 在对称点下凹约 30 kcal/mol（目测 Fig. 3A 读数）',
        'DM21 曲线贴近两端连线（近线性）',
        '对应二维模型：只要凸性 κ > |ΔIP|/2，对称二聚体就部分离域（见 02 节实验室）',
      ],
      en: [
        'Along A+T⁺ → symmetric delocalisation → A⁺+T, B3LYP sags by ≈30 kcal/mol at the midpoint (read off Fig. 3A)',
        'DM21 tracks the straight line between the localised endpoints',
        'In the two-site model: any convexity κ > |ΔIP|/2 partially delocalises a symmetric dimer (see §02 lab)',
      ],
    },
  },
  {
    id: 'h24',
    tag: { zh: 'Fig. 3B · 压缩氢链', en: 'Fig. 3B · Compressed hydrogen chain' },
    title: {
      zh: '24 个氢原子压到 0.48 Å：自旋极化是泛函的假象',
      en: '24 hydrogens squeezed to 0.48 Å: spin polarisation is a functional artefact',
    },
    body: {
      zh: '非限制性 DFT 配传统泛函时，压缩氢链会出现反铁磁式交替自旋密度（PBE 达 ±0.03 Å⁻³ 量级），曾被用来佐证“磁相变”；高精度波函数方法并未给出自旋极化解。DM21 基态不发生自旋对称破缺：两通道线密度 n↑ 与 n↓ 完全重合，面内自旋密度为零。',
      en: 'Unrestricted DFT with traditional functionals develops alternating antiferromagnetic-like spin density in a compressed chain (PBE reaches ±0.03 Å⁻³), once used as evidence for a magnetic phase transition; high-level wavefunction methods find no spin-polarised solution. DM21’s ground state breaks no spin symmetry: n↑ and n↓ line densities coincide and the in-plane spin density is zero.',
    },
    facts: {
      zh: [
        '体系：24 个 H，键长 0.48 Å；基组为自定义 even-tempered 10s3p（αs = 35.0, βs = 0.54；αp = 0.58, βp = 0.42）',
        '线密度 n_σ(z) = ∫ρ_σ(x,y,z) dx dy 叠加显示；PBE 自旋密度色标 ±0.03 Å⁻³',
        '作者措辞克制：“这一观察曾被用来佐证磁相变”，而 DM21 预测无自旋对称破缺',
      ],
      en: [
        'System: 24 H atoms at 0.48 Å separation; custom even-tempered 10s3p basis (αs = 35.0, βs = 0.54; αp = 0.58, βp = 0.42)',
        'Overlaid line densities n_σ(z) = ∫ρ_σ(x,y,z) dx dy; PBE spin-density colour scale ±0.03 Å⁻³',
        'Cautious wording: the observation had been used to bolster a magnetic phase transition; DM21 predicts no spin-symmetry breaking',
      ],
    },
  },
  {
    id: 'bicyclobutane',
    tag: { zh: 'Fig. 3C · 双自由基过渡态', en: 'Fig. 3C · Diradical transition state' },
    title: {
      zh: '双环丁烷开环：单重态过渡态却带着“半个自旋”',
      en: 'Bicyclobutane ring opening: a singlet transition state with half a spin',
    },
    body: {
      zh: '过渡态名义上是单重态，但非限制性计算给出介于 0 与 1 之间的 ⟨S²⟩——自旋部分局域在两个原子上。带 FS 误差的泛函会给这种自旋离域态过高的能量，于是把势垒算高；DM21 把势垒拉回扩散蒙特卡洛参考。',
      en: 'The transition state is a nominal singlet, yet unrestricted DFT gives ⟨S²⟩ between 0 and 1 — spin partially localised on two atoms. Functionals with FS error overestimate the energy of such spin-delocalised states and inflate the barrier; DM21 brings it back to the diffusion Monte Carlo reference.',
    },
    facts: {
      zh: [
        'Table S4：只有 DM21 四个势垒误差全部 |e| ≤ 4 kcal/mol（最大 2.67）；DM21m 9.93、DM21mc 10.62、M06-2X 12.81、ωB97X-V 11.89',
        'Table S5：⟨S²⟩ conrotatory = 0.29，disrotatory = 1.00（正文与 SI 的 conrotatory/disrotatory 措辞不一致，见 06 节）',
        '正文提醒：主文写“disrotatory 被高估”，但 Fig. 3C 图注与 Table S4 的最大杂化误差落在 conrotatory 前向势垒',
      ],
      en: [
        'Table S4: only DM21 keeps all four barrier errors |e| ≤ 4 kcal/mol (max 2.67); DM21m 9.93, DM21mc 10.62, M06-2X 12.81, ωB97X-V 11.89',
        'Table S5: ⟨S²⟩ conrotatory = 0.29, disrotatory = 1.00 (main text and SI disagree on the conrotatory/disrotatory wording; see §06)',
        'Main text says the disrotatory barrier is overestimated, while Fig. 3C’s caption and Table S4 place the largest hybrid errors on the conrotatory forward barrier',
      ],
    },
  },
]

/* ------------------------------------------------------------------ */
/* Discrepancies, limitations & debate                                */
/* ------------------------------------------------------------------ */

export const PROVENANCE_NOTES: Array<{
  title: Record<Lang, string>
  body: Record<Lang, string>
}> = [
  {
    title: {
      zh: 'MB16-43：正文“低于 5 kcal/mol”与 Table S6 的 6.65 不一致',
      en: 'MB16-43: main text “under 5 kcal/mol” vs Table S6’s 6.65',
    },
    body: {
      zh: '正文第 7 页写 “ωB97-X（超过 30）、SCAN（15）、DM21（低于 5 kcal/mol）”；Table S6 的 MB16-43 行却为 DM21 6.65、DM21m 5.35、DM21mc 5.79、DM21mu 4.46，仅 DM21mu 低于 5；ωB97X-V 为 32.51、SCAN:D3BJ 为 16.56。本页两处并列展示，不替作者取舍。',
      en: 'Page 7 says “ωB97-X (over 30), SCAN (15), DM21 (under 5 kcal/mol)”; the MB16-43 row of Table S6 lists DM21 6.65, DM21m 5.35, DM21mc 5.79, DM21mu 4.46 — only DM21mu is below 5, with ωB97X-V 32.51 and SCAN:D3BJ 16.56. Both are shown side by side without resolving the conflict.',
    },
  },
  {
    title: {
      zh: 'BBB：Fig. 4B 的 13.20 与 Fig. S4B 的 15.55 不一致',
      en: 'BBB: Fig. 4B says 13.20, Fig. S4B says 15.55',
    },
    body: {
      zh: 'Fig. 4B 表格中 DM21 的 BBB = 13.20；Fig. S4B 表格中 DM21 的 BBB = 15.55（GMTKN55 1.50 与 QM9 1.66 两表一致）。本页主图采用 Fig. 4B 的 13.20，并在消融实验室与全表中同时标出 15.55。',
      en: 'Fig. 4B lists DM21 BBB = 13.20; Fig. S4B lists DM21 BBB = 15.55 (GMTKN55 1.50 and QM9 1.66 agree across both). This page uses 13.20 in the headline chart and shows 15.55 alongside it in the ablation lab and tables.',
    },
  },
  {
    title: {
      zh: '双环丁烷：conrotatory / disrotatory 措辞在主文与 SI 之间不一致',
      en: 'Bicyclobutane: conrotatory / disrotatory wording differs between main text and SI',
    },
    body: {
      zh: '主文第 6 页写“disrotatory 过渡态能量被 M06-2X、ωB97X 等高估”；但 Fig. 3C 图注写 conrotatory 路径，Table S4 中杂化的最大误差也在 conrotatory fwd（M06-2X +12.81、ωB97X-V +11.89，而 disrotatory fwd 仅 +3.74/+2.27）；Table S5 的 ⟨S²⟩ 为 conrotatory 0.29、disrotatory 1.00。本页以 SI 数值表为准并原样标注。',
      en: 'Page 6 says the disrotatory transition-state energy is highly overestimated by M06-2X and ωB97X; yet Fig. 3C’s caption names the conrotatory pathway and Table S4 puts the largest hybrid errors on conrotatory fwd (M06-2X +12.81, ωB97X-V +11.89 vs +3.74/+2.27 for disrotatory fwd); Table S5 gives ⟨S²⟩ = 0.29 (conrotatory) and 1.00 (disrotatory). Tables are followed verbatim and the conflict is flagged.',
    },
  },
  {
    title: {
      zh: 'SCAN 的 GMTKN55 分数：3.63（Fig. 4B）对 3.60（Table S6）',
      en: 'SCAN on GMTKN55: 3.63 (Fig. 4B) vs 3.60 (Table S6)',
    },
    body: {
      zh: 'Fig. 4B 的 “SCAN(:D3BJ)” 取有/无 D3 修正中每项更优者；Table S6 单列 SCAN:D3BJ 为 3.60。量级一致，属口径差异。',
      en: 'Fig. 4B’s “SCAN(:D3BJ)” reports the better of SCAN with/without D3 per metric; Table S6 lists SCAN:D3BJ at 3.60. Same magnitude, different convention.',
    },
  },
]

export const LIMITATIONS: Array<{
  title: Record<Lang, string>
  body: Record<Lang, string>
}> = [
  {
    title: {
      zh: 'HOMO 能级仍不可靠：E(N) 近线性 ≠ 轨道能级等于电离势',
      en: 'HOMO eigenvalues remain unreliable: near-linear E(N) ≠ orbital energy equals the IP',
    },
    body: {
      zh: 'Fig. S7 中 DM21 的 E(N) 实线偏离线性“很少超过几十 meV”，但 HOMO 投影虚线在 f = 1 处仍平均偏离 2.4 eV（B3LYP 3.7 eV；18 个原子 H–Ar）。作者直言：泛函对电荷离域误差“基本免疫”，但轨道能级必须小心使用；G21IP 集合得到同样结论（Fig. S8）。',
      en: 'In Fig. S7 the DM21 full E(N) curves deviate from linearity by “rarely more than tens of meV”, yet the HOMO-projection dashed line still deviates by 2.4 eV on average at f = 1 (B3LYP 3.7 eV; 18 atoms H–Ar). The authors state plainly that the functional is effectively free of delocalisation error while orbital energies must be treated with care; G21IP reaches the same conclusion (Fig. S8).',
    },
  },
  {
    title: {
      zh: '中性分子拉伸中段的“鼓包”',
      en: 'A mid-distance “hump” for stretched neutral bonds',
    },
    body: {
      zh: '整数占据下，DM21 在 H₂、N₂、C₂H₆ 的中段键长出现能量鼓包（Fig. 2D 的点划线）；只有允许 HOMO/LUMO 分数占据并交替优化轨道与占据数（S3.2）后鼓包才被消除，且作者报告在所比较的泛函中只有 DM21 因占据优化而降低鼓包能量。',
      en: 'With integer occupations DM21 shows an energy hump at intermediate bond lengths for H₂, N₂ and C₂H₆ (dash-dotted lines in Fig. 2D); only allowing fractional HOMO/LUMO occupation with alternating orbital–occupation optimisation (S3.2) removes it, and the authors report that among the functionals compared only DM21 lowered the hump energy under occupation optimisation.',
    },
  },
  {
    title: {
      zh: '训练域只覆盖主族 H–Kr，超 Kr 原子不推荐',
      en: 'Training domain is main-group H–Kr; atoms beyond Kr are not recommended',
    },
    body: {
      zh: '训练数据不含任何重原子或赝势；GMTKN55 中 62 个含超 Kr 原子的反应用 def2-ECP 处理，作者明确“通常不推荐”把 DM21 用于这些体系，尽管实测表现意外地好。',
      en: 'Training contains no heavy atoms or pseudopotentials; the 62 GMTKN55 reactions involving atoms beyond Kr were run with def2-ECP, and the authors explicitly do not normally recommend DM21 for them despite surprisingly good scores.',
    },
  },
  {
    title: {
      zh: '不是“纯密度”泛函：局域范围分离杂化，成本约等于杂化泛函',
      en: 'Not a pure density functional: a local range-separated hybrid costing about as much as hybrids',
    },
    body: {
      zh: '输入包含占据轨道的非局域 Hartree–Fock 交换能量密度 e^HF 与 e^ωHF，因此依赖占据轨道且需算四中心积分；RI 加速后作者称运行时间与现有杂化泛函相当。特征里没有长程色散信息，故外挂 D3(BJ)。',
      en: 'Inputs include non-local Hartree–Fock exchange energy densities e^HF and e^ωHF from occupied orbitals, so the functional depends on occupied orbitals and needs four-centre integrals; with RI acceleration runtime is said to be comparable to existing hybrids. No feature senses long-range dispersion, hence the D3(BJ) add-on.',
    },
  },
  {
    title: {
      zh: '训练集与基准的重叠、以及没有过渡态',
      en: 'Train–benchmark overlap, and no transition states in training',
    },
    body: {
      zh: '论文披露 178 个反应同时出现在训练集与 GMTKN55（共 1,443 个反应）；13 个 W4-17 反应与 QM9 重叠。训练数据不含任何过渡态，但 BH76 等势垒基准仍显著改善——消融显示这一改善来自 FC/FS 约束数据。',
      en: 'The paper discloses 178 reactions present in both training and GMTKN55 (1,443 reactions total), plus 13 W4-17 reactions overlapping QM9. No transition states are in the training data, yet barrier benchmarks such as BH76 improve markedly — ablation attributes this to the FC/FS constraint data.',
    },
  },
  {
    title: {
      zh: '发表后的学术评论与回应（2022）',
      en: 'Post-publication Comment and Response (2022)',
    },
    body: {
      zh: 'Gerasimov 等在 Science 377, eabq3385（2022）发表 Comment，称 DM21 对强相关体系泛化到训练集之外的能力“并不能从已发表结果推出”，理由包括声称训练集与 BBB 约 50% 重叠、以及质疑其他泛化例子的有效性；Kirkpatrick 等在 Response（Science 377, eabq4282）中不同意该分析，认为所提要点“不正确或与主结论无关”。本页不对争论本身下结论，仅记录其存在；本页的定量内容全部来自原文与 SI。',
      en: 'Gerasimov et al. published a Comment (Science 377, eabq3385, 2022) arguing that DM21’s ability to generalise strong-correlation behaviour outside the training set “does not follow from the published results”, citing (i) an asserted ~50% overlap between training set and BBB and (ii) the validity of other generalisation examples; Kirkpatrick et al.’s Response (Science 377, eabq4282) disagrees, calling the points either incorrect or not relevant to the main conclusions. This page takes no side in the dispute and records it for context only; every number here comes from the paper and its SI.',
    },
  },
]
