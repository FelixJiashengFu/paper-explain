import type { Lang } from '@/data/papers'

export const LIGNIN_META = {
  title: {
    zh: 'LigninPAGE：面向原子模拟的群体感知木质素集成生成建模',
    en: 'LigninPAGE: Population-Aware Generative Modeling of Lignin Ensembles for Atomistic Simulations',
  },
  subtitle: {
    zh: '不是把“一条代表性链”反复复制进模拟盒子，而是用群体感知强化学习把自回归语言模型推向一个实验木质素种群的统计分布',
    en: 'Instead of copying one representative chain into the simulation box, population-aware reinforcement learning steers an autoregressive language model toward the statistical distribution of an experimental lignin feedstock',
  },
  authors:
    'Anthony Val Camposano, Hampus Gummesson Svensson, Karl Löwenmark, Aleksandar Y. Mehandzhiyski, Igor Zozoulenko*',
  affiliation: {
    zh: '瑞典林雪平大学有机电子实验室 · AI4S AB · 瓦伦堡木材科学中心（Wallenberg Wood Science Center）',
    en: 'Laboratory of Organic Electronics, Linköping University · AI4S AB · Wallenberg Wood Science Center',
  },
  date: '2026-12-15',
  venue: 'ChemRxiv Preprint · v2',
  license: 'CC-BY 4.0',
  doi: '10.26434/chemrxiv.15008225/v2',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15008225/v2',
  githubUrl: 'https://github.com/antble/LigninPAGE',
  dataUrl: 'https://doi.org/10.5281/zenodo.24079989',
  contactEmail: 'igor.zozoulenko@liu.se',
} as const

export const LIGNIN_BIBTEX = `@article{camposano2026ligninpage,
  title   = {LigninPAGE: Population-Aware Generative Modeling of Lignin Ensembles for Atomistic Simulations},
  author  = {Camposano, Anthony Val and Gummesson Svensson, Hampus and Löwenmark, Karl and Mehandzhiyski, Aleksandar Y. and Zozoulenko, Igor},
  journal = {ChemRxiv},
  year    = {2026},
  doi     = {10.26434/chemrxiv.15008225/v2},
  note    = {CC-BY 4.0 preprint; data at doi:10.5281/zenodo.24079989; code github.com/antble/LigninPAGE}
}`

export const LIGNIN_NAV_SECTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'lignin-hero', label: { zh: '01 总览与核心命题', en: '01 Overview' } },
  { id: 'lignin-why', label: { zh: '02 为什么不能单链打分', en: '02 Why Not Molecule-Level' } },
  { id: 'lignin-descriptors', label: { zh: '03 九个群体描述符', en: '03 Nine Population Descriptors' } },
  { id: 'lignin-reward', label: { zh: '04 群体奖励实验室', en: '04 Population Reward Lab' } },
  { id: 'lignin-prior', label: { zh: '05 先验与采样多样性', en: '05 Prior & Diversity' } },
  { id: 'lignin-feedstock', label: { zh: '06 六种原料迁移', en: '06 Six Feedstocks' } },
  { id: 'lignin-space', label: { zh: '07 化学空间与 MD 体系', en: '07 Chemical Space & MD' } },
  { id: 'lignin-endmatter', label: { zh: '08 局限与数据总表', en: '08 Scope & Tables' } },
]

export interface DescriptorRow {
  id: string
  label: Record<Lang, string>
  kind: 'fraction' | 'mass' | 'branch'
  target: number
  tolerance: number
  /** LigninPAGE, Table 1 (mean ± sd over 20 sampling runs of 1000 molecules) */
  ligninPageMean: number
  ligninPageSd: number
  /** LigninGraphs, Table 1 */
  ligninGraphsMean: number
  ligninGraphsSd: number
  unit: string
  withinTolerance: boolean
}

/** Table 1 — Miscanthus conditioning, verbatim from the manuscript (pp. 9–10). */
export const TABLE1_DESCRIPTORS: readonly DescriptorRow[] = [
  { id: 'H', label: { zh: 'H 单元比例（对羟基苯基）', en: 'H fraction (p-hydroxyphenyl)' }, kind: 'fraction', target: 4, tolerance: 5, ligninPageMean: 8.1, ligninPageSd: 0.1, ligninGraphsMean: 4.1, ligninGraphsSd: 0.2, unit: '%', withinTolerance: true },
  { id: 'S', label: { zh: 'S 单元比例（紫丁香基）', en: 'S fraction (syringyl)' }, kind: 'fraction', target: 50, tolerance: 5, ligninPageMean: 46.5, ligninPageSd: 0.8, ligninGraphsMean: 49.1, ligninGraphsSd: 0.3, unit: '%', withinTolerance: true },
  { id: 'G', label: { zh: 'G 单元比例（愈创木基）', en: 'G fraction (guaiacyl)' }, kind: 'fraction', target: 46, tolerance: 5, ligninPageMean: 45.4, ligninPageSd: 0.9, ligninGraphsMean: 46.8, ligninGraphsSd: 0.2, unit: '%', withinTolerance: true },
  { id: 'bO4', label: { zh: 'β-O-4 醚键比例', en: 'β-O-4 fraction' }, kind: 'fraction', target: 68, tolerance: 3, ligninPageMean: 71.0, ligninPageSd: 0.8, ligninGraphsMean: 76.5, ligninGraphsSd: 0.2, unit: '%', withinTolerance: true },
  { id: 'b5', label: { zh: 'β-5 键比例', en: 'β-5 fraction' }, kind: 'fraction', target: 15, tolerance: 3, ligninPageMean: 16.1, ligninPageSd: 1.0, ligninGraphsMean: 11.4, ligninGraphsSd: 0.2, unit: '%', withinTolerance: true },
  { id: 'bb', label: { zh: 'β-β 键比例', en: 'β-β fraction' }, kind: 'fraction', target: 17, tolerance: 3, ligninPageMean: 12.7, ligninPageSd: 0.3, ligninGraphsMean: 12.2, ligninGraphsSd: 0.2, unit: '%', withinTolerance: false },
  { id: 'Mn', label: { zh: '数均分子量 Mn', en: 'Number-average molecular weight Mn' }, kind: 'mass', target: 1240, tolerance: 200, ligninPageMean: 1265, ligninPageSd: 45, ligninGraphsMean: 1257, ligninGraphsSd: 2, unit: 'Da', withinTolerance: true },
  { id: 'Mw', label: { zh: '重均分子量 Mw', en: 'Weight-average molecular weight Mw' }, kind: 'mass', target: 2310, tolerance: 200, ligninPageMean: 2268, ligninPageSd: 72, ligninGraphsMean: 1339, ligninGraphsSd: 3, unit: 'Da', withinTolerance: true },
  { id: 'branching', label: { zh: '平均支化系数', en: 'Mean branching coefficient' }, kind: 'branch', target: 0, tolerance: 0.05, ligninPageMean: 0.0, ligninPageSd: 0.0, ligninGraphsMean: 0.0, ligninGraphsSd: 0.0, unit: '', withinTolerance: true },
]

/** Table 2 — sampling diversity of the Miscanthus-conditioned generator. */
export const TABLE2_DIVERSITY: ReadonlyArray<{
  n: number
  validity: number
  validitySd: number
  uniqueness: number
  uniquenessSd: number
  novelty: number
  noveltySd: number
}> = [
  { n: 100, validity: 99.75, validitySd: 0.5, uniqueness: 80.2, uniquenessSd: 1.43, novelty: 50.29, noveltySd: 2.77 },
  { n: 1000, validity: 99.83, validitySd: 0.1, uniqueness: 49.36, uniquenessSd: 1.19, novelty: 73.81, noveltySd: 0.93 },
  { n: 10000, validity: 99.81, validitySd: 0.04, uniqueness: 31.17, uniquenessSd: 0.27, novelty: 90.12, noveltySd: 0.33 },
  { n: 100000, validity: 99.79, validitySd: 0.01, uniqueness: 17.24, uniquenessSd: 0.08, novelty: 96.25, noveltySd: 0.04 },
]

/** Benchmarked CPU throughput (Fig. 5b–d; Methods p. 23). */
export const BENCHMARK = {
  ligninPageCpuSeconds: 127,
  ligninGraphsCpuSeconds: 2150,
  speedup: 2150 / 127,
  reportedSpeedup: 17,
  gpuSeconds: 6.9,
  gpuSpeedup: 127 / 6.9,
  conditioningHoursMin: 2,
  conditioningHoursMax: 7,
  ligninGraphsLargestMn: 7782,
  targetMnForLargest: 19840,
} as const

/** Six conditioned feedstocks (Results pp. 13–14). */
export const FEEDSTOCKS: ReadonlyArray<{
  id: string
  name: Record<Lang, string>
  family: Record<Lang, string>
  targeted: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  { id: 'miscanthus', name: { zh: '芒草（Miscanthus）', en: 'Miscanthus' }, family: { zh: '草本', en: 'Herbaceous' }, targeted: { zh: '9 项全部', en: 'All 9 descriptors' }, note: { zh: 'Table 1 主实验对象：H/S/G、3 种键、Mn/Mw、支化；第二阶段惩罚禁用键型', en: 'Table 1 showcase: H/S/G, 3 linkages, Mn/Mw, branching; stage-2 penalty removes forbidden linkages' } },
  { id: 'wheat', name: { zh: '麦秆（Wheat straw）', en: 'Wheat straw' }, family: { zh: '草本', en: 'Herbaceous' }, targeted: { zh: '组成 / 键型 / Mn / Mw', en: 'Composition, linkages, Mn, Mw' }, note: { zh: '与芒草同属草本；组成与键型拟合良好', en: 'Herbaceous like Miscanthus; broad agreement across properties' } },
  { id: 'beech', name: { zh: '山毛榉（Beech）', en: 'Beech' }, family: { zh: '阔叶木', en: 'Hardwood' }, targeted: { zh: '组成 / 键型 / Mn / Mw', en: 'Composition, linkages, Mn, Mw' }, note: { zh: '组成与分子量控制准确，但 β-1 目标 15 % 而训练集仅占 0.62 % → 键型残差大', en: 'Accurate composition and mass, but β-1 target 15 % vs 0.62 % in training data → large linkage residual' } },
  { id: 'birch', name: { zh: '桦木（Birch）', en: 'Birch' }, family: { zh: '阔叶木', en: 'Hardwood' }, targeted: { zh: '组成 / 键型 / Mn / Mw', en: 'Composition, linkages, Mn, Mw' }, note: { zh: 'LigninGraphs 在桦木 / 山毛榉上链长停在 5 个单体；LigninPAGE 达标', en: 'LigninGraphs chains stall at a median of 5 monomers; LigninPAGE reaches the targets' } },
  { id: 'poplar', name: { zh: '杨木（Poplar）', en: 'Poplar' }, family: { zh: '阔叶木', en: 'Hardwood' }, targeted: { zh: '组成 / 键型（NT）', en: 'Composition & linkages only (NT)' }, note: { zh: '未指定 Mn/Mw/支化目标（Fig. 5a 标记 NT）', en: 'No molecular-weight or branching targets (marked NT in Fig. 5a)' } },
  { id: 'pine', name: { zh: '松木（Pine）', en: 'Pine' }, family: { zh: '针叶木', en: 'Softwood' }, targeted: { zh: '组成 / 键型（NT）', en: 'Composition & linkages only (NT)' }, note: { zh: '唯一的针叶木，NT 描述符不参与强化学习', en: 'The only softwood; NT descriptors are not targeted in RL' } },
]

/** Approximate coordinates read from Fig. 5b–d (radar charts, 0–100 % agreement). */
export const RADAR_BENCHMARKS: ReadonlyArray<{
  feedstock: 'poplar' | 'pine' | 'miscanthus'
  axes: Array<{ label: Record<Lang, string>; ligninPage: number; ligninGraphs: number }>
}> = [
  {
    feedstock: 'poplar',
    axes: [
      { label: { zh: 'H/G/S 组成', en: 'H/G/S' }, ligninPage: 96, ligninGraphs: 90 },
      { label: { zh: '键型分布', en: 'Linkages' }, ligninPage: 92, ligninGraphs: 84 },
      { label: { zh: 'Mn', en: 'Mn' }, ligninPage: 88, ligninGraphs: 80 },
      { label: { zh: 'Mw', en: 'Mw' }, ligninPage: 84, ligninGraphs: 70 },
      { label: { zh: '支化', en: 'Branching' }, ligninPage: 90, ligninGraphs: 82 },
    ],
  },
  {
    feedstock: 'pine',
    axes: [
      { label: { zh: 'H/G/S 组成', en: 'H/G/S' }, ligninPage: 95, ligninGraphs: 89 },
      { label: { zh: '键型分布', en: 'Linkages' }, ligninPage: 90, ligninGraphs: 82 },
      { label: { zh: 'Mn', en: 'Mn' }, ligninPage: 86, ligninGraphs: 78 },
      { label: { zh: 'Mw', en: 'Mw' }, ligninPage: 82, ligninGraphs: 66 },
      { label: { zh: '支化', en: 'Branching' }, ligninPage: 88, ligninGraphs: 80 },
    ],
  },
  {
    feedstock: 'miscanthus',
    axes: [
      { label: { zh: 'H/G/S 组成', en: 'H/G/S' }, ligninPage: 97, ligninGraphs: 95 },
      { label: { zh: '键型分布', en: 'Linkages' }, ligninPage: 91, ligninGraphs: 84 },
      { label: { zh: 'Mn', en: 'Mn' }, ligninPage: 93, ligninGraphs: 90 },
      { label: { zh: 'Mw', en: 'Mw' }, ligninPage: 90, ligninGraphs: 58 },
      { label: { zh: '支化', en: 'Branching' }, ligninPage: 90, ligninGraphs: 84 },
    ],
  },
]

export const PRIOR_STATS = {
  sampledPerRun: 100000,
  runs: 3,
  validityPct: 88.9,
  validitySd: 0.2,
  uniquenessOfValidPct: 99.928,
  uniquenessSd: 0.005,
  noveltyOfUniquePct: 98.637,
  noveltySd: 0.002,
  dpAbove100Pct: 0.49,
  dpAbove100Sd: 0.02,
  maxDp: 143,
  trainingSmiles: 1168476,
  trainingDpMax: 100,
} as const

export const MODEL_SPECS = [
  { label: { zh: '模型架构', en: 'Architecture' }, value: '3 × LSTM · 512 hidden · 256-d token embedding' },
  { label: { zh: '训练数据', en: 'Training data' }, value: '1,168,476 canonical SMILES (90 / 10 split)' },
  { label: { zh: '优化配置', en: 'Optimizer' }, value: 'Adam · StepLR · ≤ 200 epochs · batch 50 · mean NLL' },
  { label: { zh: '群体规模', en: 'Population size' }, value: '1,000 molecules per RL step (Table 1: 20 runs × 1,000)' },
  { label: { zh: '强化学习时长', en: 'Conditioning cost' }, value: '2–7 h CPU per feedstock (one-time)' },
  { label: { zh: '采样速度', en: 'Sampling' }, value: '127 s / 1,000 mol (1 CPU core) · 6.9 s (GH200 GPU)' },
] as const

export const HERO_COMPARISON: Array<{
  title: Record<Lang, string>
  badge: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
  accent: string
}> = [
  {
    title: { zh: '规则 / 随机结构生成器', en: 'Rule-Based & Stochastic Generators' },
    badge: { zh: 'LigninGraphs · Lignin-KMC', en: 'LigninGraphs · Lignin-KMC' },
    verdict: {
      zh: '能生成化学上合理的木质素并约束实验统计量，但没有可复用、可重定向的学习分布；链越长越慢，且大分子量目标常达不到。',
      en: 'Produces chemically plausible lignin under experimental constraints, but offers no reusable learned distribution; slows down for long chains and misses large-Mw targets.',
    },
    points: {
      zh: ['每个结构都从头优化，重复采样代价高', '桦木 / 山毛榉链长停在约 5 个单体', '目标 Mn 19,840 Da 时只达到 7,782 Da'],
      en: ['Re-optimizes every structure from scratch', 'Chains stall at a median of 5 monomers for beech/birch', 'Reaches Mn 7,782 Da for a 19,840 Da target'],
    },
    accent: 'border-slate-500/25 bg-slate-500/[0.06] text-slate-700 dark:text-slate-300',
  },
  {
    title: { zh: '常规分子中心强化学习', en: 'Molecule-Centered RL (REINVENT4)' },
    badge: { zh: '逐分子打分', en: 'Per-Molecule Scoring' },
    verdict: {
      zh: '给每个生成序列打一个标量分。但 PDI、键型频率、Mn/Mw 都是群体量，对孤立分子无定义；逐链拉向目标 Mn 会把分散度压塌到 1.01。',
      en: 'Scores each generated sequence with a scalar. Yet PDI, linkage frequencies and Mn/Mw are population quantities undefined for an isolated molecule; pulling every chain to the target Mn collapses PDI to 1.01.',
    },
    points: {
      zh: ['PDI = Mw / Mn 对单个分子无意义', '强迫每条链都满足实验组成会抹掉异质性', '分散度塌缩：PDI 1.01 vs 群体感知 1.72'],
      en: ['PDI = Mw / Mn is undefined for one molecule', 'Forcing every chain to match mean composition erases heterogeneity', 'Dispersity collapses: PDI 1.01 vs 1.72 for population-aware'],
    },
    accent: 'border-rose-700/25 bg-rose-700/[0.06] text-rose-800 dark:text-rose-300',
  },
  {
    title: { zh: 'LigninPAGE：群体感知强化学习', en: 'LigninPAGE: Population-Aware RL' },
    badge: { zh: '整批评估 · 分子归因', en: 'Batch-Level · Molecule Credit' },
    verdict: {
      zh: '先把整批分子当作一个种群测量群体误差，再按“这个分子是修正还是放大误差”给每个分子分配有界奖励；一次条件化后可反复高速采样。',
      en: 'Measures ensemble error over a whole batch, then assigns each molecule a bounded reward for whether it corrects or amplifies that error; condition once, sample repeatedly at speed.',
    },
    points: {
      zh: ['Eq. (4) 有界得分 ∈ [0,1]，0.5 为中性', '固定比例轻 / 中 / 重三组同时控制 Mn 与 Mw', '17× 加速（127 s vs 2,150 s / 1,000 结构）'],
      en: ['Eq. (4) bounded score ∈ [0,1], 0.5 neutral', 'Fixed light / intermediate / heavy groups control Mn and Mw together', '17× faster (127 s vs 2,150 s per 1,000 structures)'],
    },
    accent: 'border-blue-700/30 bg-blue-700/[0.08] text-blue-800 dark:text-blue-300',
  },
]

export const HERO_KPIS = [
  { value: '~1M', label: { zh: '训练集木质素结构', en: 'Training lignin structures' }, note: { zh: '1,168,476 条规范 SMILES（LigninGraphs 生成）', en: '1,168,476 canonical SMILES from LigninGraphs' } },
  { value: '17×', label: { zh: '采样速度提升', en: 'Faster sampling' }, note: { zh: '127 s vs 2,150 s / 1,000 结构（单 CPU 核）', en: '127 s vs 2,150 s per 1,000 structures (1 CPU core)' } },
  { value: '6', label: { zh: '可条件化原料', en: 'Conditionable feedstocks' }, note: { zh: '阔叶木 3 · 针叶木 1 · 草本 2', en: '3 hardwood · 1 softwood · 2 herbaceous' } },
  { value: '2.31 kDa', label: { zh: '芒草目标 Mw', en: 'Miscanthus target Mw' }, note: { zh: 'LigninPAGE 2,268 ± 72 Da vs LigninGraphs 1,339 ± 3 Da', en: 'LigninPAGE 2,268 ± 72 Da vs LigninGraphs 1,339 ± 3 Da' } },
]

export const LIMITATIONS: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
  {
    title: { zh: '受限于训练集的结构多样性', en: 'Bounded by the training-set structural diversity' },
    body: {
      zh: '先验中稀有或缺失的键型难以在强化学习中富集：山毛榉目标 β-1 占 15 %，而训练集仅 0.62 %，导致该键型出现较大残差。DP 也只在训练上限 100 附近有限外推（仅 0.49 % 样本 DP > 100，最大 143）。',
      en: 'Linkage motifs rare or absent in the prior are hard to enrich: beech targets 15 % β-1 while the training set holds only 0.62 %, leaving a large residual. DP extrapolates only weakly beyond the training cap of 100 (0.49 % of samples have DP > 100, max 143).',
    },
  },
  {
    title: { zh: 'SMILES 表示对大分子的局限', en: 'SMILES representation for large molecules' },
    body: {
      zh: '木质素越大，SMILES 序列越长，存储与计算复杂度上升；更紧凑的分子表示（如 BigSMILES）可能缩短序列、提高生成效率。',
      en: 'Longer lignin chains mean longer SMILES strings, raising storage and compute cost; more compact representations such as BigSMILES could shorten sequences and improve efficiency.',
    },
  },
  {
    title: { zh: '只约束“汇总统计”，不是完整分布', en: 'Pooled statistics only, not the full distribution' },
    body: {
      zh: '条件化目标只约束 H/G/S 比例、键型比例与分子量分布的前两阶矩（Mn、Mw），来自有机溶剂分离（organosolv）样品且用聚苯乙烯标定的 GPC。组成与键型如何随链长分布、草本特有结构（tricin 端基、对香豆酸酯）均未被约束。',
      en: 'Targets constrain only pooled H/G/S fractions, linkage fractions and the first two moments of the molecular-weight distribution (Mn, Mw), taken from an organosolv isolate with polystyrene-calibrated GPC. How composition and linkages distribute across chain lengths, and grass-specific features such as tricin end groups and p-coumarate esters, are not constrained.',
    },
  },
  {
    title: { zh: 'MD 模拟只验证数值稳定性', en: 'MD simulations test numerical stability, not material agreement' },
    body: {
      zh: '997 条芒草条件化链在 300 K、1 atm 下跑了 3 × 10 ns NPT，势能与密度在前 4 ns 内松弛后稳定，说明拓扑与力场可无发散传播；但论文明确说明这并未与实测材料性质（如密度、玻璃化转变、聚集形貌）做对比。',
      en: '997 Miscanthus-conditioned chains ran three independent 10 ns NPT simulations at 300 K and 1 atm; potential energy and density relaxed within 4 ns and plateaued, showing the topologies and force field propagate without instability. The paper explicitly notes this tests stability rather than agreement with measured material properties such as density, Tg or aggregation morphology.',
    },
  },
  {
    title: { zh: '采样多样性随种群增大而下降', en: 'Sampling uniqueness falls as the population grows' },
    body: {
      zh: '有效分子的唯一比例从 N = 100 时的 80.20 % 降至 N = 100,000 时的 17.24 %：模型越来越重复地生成高概率结构。这不影响群体统计的可复现性，但会降低构建大型“互不相同”分子库的效率。',
      en: 'The fraction of valid molecules that are unique drops from 80.20 % at N = 100 to 17.24 % at N = 100,000 as the model repeatedly samples high-probability structures. Ensemble statistics stay reproducible, but generating large libraries of distinct molecules becomes less efficient.',
    },
  },
  {
    title: { zh: '离散键型与 α 羟基的建模约定', en: 'Discretised linkages and α-hydroxyl convention' },
    body: {
      zh: '训练集由 LigninGraphs 生成，其 β-O-4 单元携带 α-亚甲基或 α-醚碳而不含 α-羟基，生成的 SMILES 继承了这一约定；3D 构建时再补上 α-羟基，使每个 β-O-4 单元的模拟质量比 SMILES 多 16 Da。',
      en: 'The LigninGraphs training set represents β-O-4 units with an α-methylene or α-ether carbon and no α-hydroxyl group, and generated SMILES inherit that convention; 3D construction adds the α-hydroxyl back, so simulated molecules are heavier than their SMILES by 16 Da per β-O-4 unit.',
    },
  },
]

export const MD_SYSTEM = {
  sampled: 1000,
  valid: 997,
  excluded: 3,
  totalAtomsApprox: '~4.6 M',
  ligninAtoms: 176509,
  waterMoleculesApprox: '~1.5 M TIP3P',
  minimizationSteps: 50000,
  replicates: 3,
  nsPerReplicate: 10,
  temperatureK: 300,
  pressureAtm: 1,
  relaxedWithinNs: 4,
  engine: 'NAMD 3.0.2 · CHARMM lignin FF · Langevin thermostat · Nosé–Hoover Langevin piston · PME',
  forceField: 'CHARMM lignin (Vermaas et al. 2019) via LigninBuilder residue/patch definitions',
} as const

export const PIPELINE_STEPS: Array<{ step: string; title: Record<Lang, string>; body: Record<Lang, string> }> = [
  { step: '1', title: { zh: 'LigninGraphs 生成训练集', en: 'LigninGraphs dataset' }, body: { zh: '跨 H/G/S 组成、支化系数 0–0.4 与目标 DP ≤ 100 生成图，转 SMILES、RDKit 规范化去重得 1,168,476 条。', en: 'Graphs generated across H/G/S composition, branching 0–0.4 and target DP ≤ 100; converted to SMILES, canonicalised and deduplicated to 1,168,476.' } },
  { step: '2', title: { zh: '自回归先验（LSTM）', en: 'Autoregressive prior (LSTM)' }, body: { zh: '沿用 REINVENT4 的 3 层 LSTM（512 隐单元、256 维 token 嵌入），以最大似然学习 SMILES token 条件概率。', en: 'REINVENT4-style 3-layer LSTM (512 hidden, 256-d token embeddings) trained by maximum likelihood on token conditionals.' } },
  { step: '3', title: { zh: '群体感知强化学习', en: 'Population-aware RL' }, body: { zh: '每步采样一批分子，用 LigninPopulationTarget 打分组件计算群体描述符偏差并给每个分子分配奖励，DAP 目标更新模型。', en: 'Each step samples a batch, the LigninPopulationTarget scoring component measures population deficits and assigns molecule rewards, and the DAP objective updates the agent.' } },
  { step: '4', title: { zh: '二阶段课程学习', en: 'Two-stage curriculum' }, body: { zh: '芒草：先优化群体描述符，再加 BanLigninFeatures 惩罚禁用键型（5-5、4-O-5、β-1、α-O-4）；其余原料单阶段完成。', en: 'Miscanthus: optimise population descriptors first, then add BanLigninFeatures to penalise forbidden linkages (5-5, 4-O-5, β-1, α-O-4); other feedstocks use a single stage.' } },
  { step: '5', title: { zh: 'SMILES → 3D 拓扑', en: 'SMILES → 3D topology' }, body: { zh: '校验连通且 N−1 条识别键的合法木质素，经 LigninBuilder 映射到 CHARMM 残基/补丁，构建拓扑、初始坐标并最小化。', en: 'Validates connected lignin with N−1 recognised linkages, maps units and linkages to CHARMM residues/patches via LigninBuilder, builds topologies and coordinates, minimises.' } },
  { step: '6', title: { zh: '装盒、溶剂化与 MD', en: 'Packing, solvation & MD' }, body: { zh: '按分子量从大到小随机插入，原子间距 ≥ 2.0 Å，约 150 万个 TIP3P 水分子溶剂化，50,000 步最小化后跑 3 × 10 ns NPT。', en: 'Random insertion largest-first with ≥ 2.0 Å clearance, solvated with ~1.5 M TIP3P waters, minimised for 50,000 steps, then three 10 ns NPT runs.' } },
]
