import type { Lang, PaperNavSection } from '@/data/paperTypes'

export const UNI_MACRO2_META = {
  slug: 'uni-macro2-polymer-learning',
  venue: 'ChemRxiv Preprint · v3 · CC-BY 4.0',
  date: '2026-12-21',
  license: 'CC-BY 4.0',
  doi: '10.26434/chemrxiv.15009049/v3',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15009049/v3',
  codeUrl: 'https://github.com/PchGolden/Full-Resolution-Polymer-Neural-Network',
  contactEmail: 'rzhang1216@scut.edu.cn',
  title: {
    zh: 'Uni-Macro2：紧凑而精准的跨尺度高分子深度学习框架',
    en: 'Uni-Macro2: Compact and Accurate Cross-Scale Polymer Deep Learning',
  },
  subtitle: {
    zh: '以 0.28 M 参数、零预训练的双阶段 Transformer 联结原子级单体化学与全局链拓扑注意力，在 VIPEA 与 1,640 条全原子多拓扑 MD 基准刷新 SOTA，并诚实划定“连接感知建模”对简单线性链的收益边界。',
    en: 'Coupling an atom-informed monomer Transformer with a global-attention chain Transformer in 0.28 M pretraining-free parameters—achieving SOTA on VIPEA and a new 1,640-record all-atom MD benchmark while pinpointing where simpler linear chains favor monomer-only models.',
  },
  authors: 'Jintao Wu, Yiran Shan, Rui Zhang*',
  affiliation: {
    zh: '华南理工大学前沿软物质学院 · 广东省功能与智能杂化材料与器件重点实验室（广州）',
    en: 'South China Advanced Institute for Soft Matter Science and Technology, School of Emergent Soft Matter, SCUT, Guangzhou',
  },
} as const

export const UNI_MACRO2_BIBTEX = `@article{Wu2026UniMacro2,
  title   = {Uni-Macro2: Compact and Accurate Cross-Scale Polymer Deep Learning},
  author  = {Wu, Jintao and Shan, Yiran and Zhang, Rui},
  journal = {ChemRxiv},
  year    = {2026},
  month   = dec,
  doi     = {10.26434/chemrxiv.15009049/v3},
  url     = {https://doi.org/10.26434/chemrxiv.15009049/v3},
  note    = {Preprint v3, CC-BY 4.0. Code: https://github.com/PchGolden/Full-Resolution-Polymer-Neural-Network}
}`

export const UNI_MACRO2_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'um2-hero', label: { zh: '总览与核心结论', en: 'Overview & Claims' } },
  { id: 'um2-arch-lab', label: { zh: '双阶段架构与注意力实验室', en: '2-Stage & Attention Lab' } },
  { id: 'um2-vipea-seq', label: { zh: 'VIPEA 与八聚体序列实验台', en: 'VIPEA & Octamer Lab' } },
  { id: 'um2-md-bench', label: { zh: 'MD 基准、物理公式与消融', en: 'MD Bench, Physics & Ablation' } },
  { id: 'um2-efficiency', label: { zh: '算力帕累托与简单链边界', en: 'Efficiency & Simple-Chain Limits' } },
  { id: 'um2-audit', label: { zh: '实证核查与未附 SI 清单', en: 'Provenance & SI Audit' } },
]

export const HERO_KPIS = [
  {
    value: '0.28 M',
    label: { zh: '全模型参数（零预训练）', en: 'Total Params (No Pretrain)' },
    note: { zh: 'Stage-1 仅 218,460 参数；2+2 层深度', en: 'Stage-1 = 218,460 params; 2+2 layers' },
  },
  {
    value: '50.91 meV',
    label: { zh: 'VIPEA 平均 RMSE', en: 'VIPEA Mean RMSE' },
    note: { zh: '较最强外部基线 IC-wD-MPNN 降 37.3%', en: '37.3% lower than IC-wD-MPNN (81.15)' },
  },
  {
    value: '0.3118',
    label: { zh: 'MD 窗口 B NMSE', en: 'MD Window B NMSE' },
    note: { zh: '三窗口均领先 SA-GCN 11.3–15.1%', en: '11.3–15.1% below SA-GCN across A/B/C' },
  },
  {
    value: '13.3× / 14.8×',
    label: { zh: 'GPU 推理提速（vs Uni-Macro）', en: 'GPU Speedup (vs Uni-Macro)' },
    note: { zh: '峰值显存降 38.3× (VIPEA) / 101.8× (MD)', en: 'Peak VRAM cut 38.3× (VIPEA) / 101.8× (MD)' },
  },
] as const

export const HERO_THREE_COLUMNS = [
  {
    badge: { zh: '痛点 · Multiscale Gap', en: 'Problem · Multiscale Gap' },
    accent:
      'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '单体化学与链拓扑“二选一”的困局',
      en: 'Forced Choice Between Chemistry and Chain Topology',
    },
    verdict: {
      zh: '重复单元模型（TransPolymer / PerioGT / Uni-Macro）难以表达无规序列与复杂主链；而层次图网络（SA-GCN 等）又将单体压缩为固定指纹且受限于局域消息传递的过挤压（over-squashing）。',
      en: 'Repeat-unit models omit explicit chain ordering and branching, whereas hierarchical GNNs freeze monomer chemistry into fixed fingerprints and suffer over-squashing along long polymer backbones.',
    },
    points: {
      zh: [
        '前作 Uni-Macro 在单体中心范式下遭遇原子描述符与成对偏置的边际收益递减',
        'BigSMILES 与 wD-MPNN 仅描述系综统计连接，无法区分同组成下的具体序列排布',
        '高分子性质常依赖链上非局域关联，仅靠邻域消息传递难以高效跨链通信',
      ],
      en: [
        'Prior Uni-Macro showed diminishing marginal returns from monomer-only atomic descriptors',
        'BigSMILES & wD-MPNN capture ensemble connectivity but tie distinct sequences in the random class',
        'Nonlocal chain correlations require direct long-range communication beyond k-hop GNNs',
      ],
    },
  },
  {
    badge: { zh: '创新 · Cross-Scale Twin Transformers', en: 'Method · Twin Transformers' },
    accent:
      'border-blue-500/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    title: {
      zh: 'Stage-1 原子语义 + Stage-2 全局链注意力',
      en: 'Stage-1 Atom Semantics + Stage-2 Global Chain Attention',
    },
    verdict: {
      zh: '仅对去重后的单体运行轻量原子 Transformer（键级 + 图距离偏置 + 邻域消息传递），再将单体嵌入映射到链图节点，用带最短路径距离偏置 −βₕDᵢⱼ 的全局自注意力端到端训练。',
      en: 'Encodes each unique monomer once via a lightweight atomic Transformer, maps embeddings onto explicit monomer-instance chain nodes, and applies shortest-path distance-biased global self-attention end-to-end.',
    },
    points: {
      zh: [
        '等深 4 层对照证明：2 层原子 + 2 层链（50.91 meV）远胜 4 层纯原子（87.04）或 4 层纯链（84.35）',
        '限制为两跳注意力后，VIPEA 均值由 50.91 升至 56.45 meV，MD 三窗口 NMSE 恶化约 5.4%',
        '在 4A:4B 八聚体随机类内实现单序列分辨，46/52 体系居中 RMSE 最低，22/52 命中 EA 最优',
      ],
      en: [
        'Depth-matched 4L controls: 2+2 split (50.91 meV) beats 4L atom-only (87.04) and 4L chain-only (84.35)',
        'Restricting chain attention to 2 hops degrades VIPEA to 56.45 meV and raises MD NMSE by ~5.4%',
        'Resolves individual sequences inside VIPEA random class: best centered RMSE in 46/52 pairs, #1 EA in 22/52',
      ],
    },
  },
  {
    badge: { zh: '边界 · Honest Scope Limit', en: 'Boundary · Honest Limit' },
    accent:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '显式连接图并非“包治百病”',
      en: 'Explicit Connectivity Has a Clear Regime Boundary',
    },
    verdict: {
      zh: '显式链图的价值取决于“单体化学 + 比例”之外还剩下多少未指定的结构自由度；对于简单线性结构，单靠单体与聚合度即可重构拓扑，过度引入链图反而可能削弱泛化。',
      en: 'Explicit chain graphs pay off only when substantial structural ambiguity remains beyond monomers and proportions; on simple linear chains, monomer chemistry plus DP already encodes topology.',
    },
    points: {
      zh: [
        'BCDB 线性二嵌段相态分类：Stage-1 Only（Macro-AP 0.427 / AUC 0.735）显著优于 Uni-Macro2（0.316 / 0.608）',
        'PolyOmics 372 个线性均聚物：Stage-1 Only（NMSE 0.3997）与 Uni-Macro2（0.3897）近乎持平，密度与 Rg 反而略优',
        '纯 pSMILES 基准：仅 218,460 参数的 Stage-1 即可在 Eat、EPS、Nc 上超过预训练大模型 TransPolymer',
      ],
      en: [
        'BCDB linear diblock morphologies: Stage-1 Only (0.427 Macro-AP / 0.735 AUC) beats Uni-Macro2 (0.316 / 0.608)',
        'PolyOmics 372 linear homopolymers: Stage-1 Only (0.3997 NMSE) nearly ties Uni-Macro2 (0.3897) and leads Density & Rg',
        'pSMILES-only benchmark: 218,460-param Stage-1 surpasses pretrained TransPolymer on Eat, EPS, and Nc',
      ],
    },
  },
] as const

// Table 1 (Page 6): EA and IP prediction on VIPEA (9-fold leave-A-out CV)
export interface VipeaRow {
  model: string
  pretraining: boolean
  explicitChain: boolean
  eaRmse: number
  eaRmseSd: number
  eaR2: number
  eaR2Sd: number
  ipRmse: number
  ipRmseSd: number
  ipR2: number
  ipR2Sd: number
  meanRmse: number
  highlight?: boolean
}

export const TABLE1_VIPEA: readonly VipeaRow[] = [
  {
    model: 'wD-MPNN',
    pretraining: false,
    explicitChain: false,
    eaRmse: 103.96,
    eaRmseSd: 51.91,
    eaR2: 0.9116,
    eaR2Sd: 0.1206,
    ipRmse: 98.90,
    ipRmseSd: 60.83,
    ipR2: 0.8518,
    ipR2Sd: 0.2358,
    meanRmse: 101.43,
  },
  {
    model: 'IC-wD-MPNN',
    pretraining: false,
    explicitChain: false,
    eaRmse: 90.77,
    eaRmseSd: 35.10,
    eaR2: 0.9292,
    eaR2Sd: 0.0944,
    ipRmse: 71.54,
    ipRmseSd: 22.03,
    ipR2: 0.9346,
    ipR2Sd: 0.0506,
    meanRmse: 81.15,
  },
  {
    model: 'SA-GCN',
    pretraining: false,
    explicitChain: true,
    eaRmse: 111.37,
    eaRmseSd: 43.88,
    eaR2: 0.9175,
    eaR2Sd: 0.0740,
    ipRmse: 75.32,
    ipRmseSd: 35.51,
    ipR2: 0.9196,
    ipR2Sd: 0.1012,
    meanRmse: 93.35,
  },
  {
    model: 'TransPolymer',
    pretraining: true,
    explicitChain: false,
    eaRmse: 274.80,
    eaRmseSd: 175.70,
    eaR2: -0.0799,
    eaR2Sd: 2.3474,
    ipRmse: 236.24,
    ipRmseSd: 135.00,
    ipR2: 0.3230,
    ipR2Sd: 0.8356,
    meanRmse: 255.52,
  },
  {
    model: 'PerioGT',
    pretraining: true,
    explicitChain: false,
    eaRmse: 114.57,
    eaRmseSd: 62.76,
    eaR2: 0.8507,
    eaR2Sd: 0.3019,
    ipRmse: 96.63,
    ipRmseSd: 62.89,
    ipR2: 0.8880,
    ipR2Sd: 0.1009,
    meanRmse: 105.60,
  },
  {
    model: 'Uni-Macro',
    pretraining: false,
    explicitChain: false,
    eaRmse: 121.84,
    eaRmseSd: 68.45,
    eaR2: 0.8490,
    eaR2Sd: 0.2800,
    ipRmse: 100.28,
    ipRmseSd: 46.06,
    ipR2: 0.9048,
    ipR2Sd: 0.0358,
    meanRmse: 111.06,
  },
  {
    model: 'Uni-Macro2',
    pretraining: false,
    explicitChain: true,
    eaRmse: 54.07,
    eaRmseSd: 20.17,
    eaR2: 0.9759,
    eaR2Sd: 0.0326,
    ipRmse: 47.76,
    ipRmseSd: 24.97,
    ipR2: 0.9664,
    ipR2Sd: 0.0429,
    meanRmse: 50.91,
    highlight: true,
  },
]

// Figure 2a (Page 7): Exact MAE (meV) of sequence-induced EA & IP changes over 6,130 VIPEA pairs
export const FIG2A_COLUMNS = [
  { key: 'ea_br_26', prop: 'ΔEA', label: 'B–R (2:6)' },
  { key: 'ea_br_44', prop: 'ΔEA', label: 'B–R (4:4)' },
  { key: 'ea_br_62', prop: 'ΔEA', label: 'B–R (6:2)' },
  { key: 'ea_ab_44', prop: 'ΔEA', label: 'Alt–B (4:4)' },
  { key: 'ea_ar_44', prop: 'ΔEA', label: 'Alt–R (4:4)' },
  { key: 'ip_br_26', prop: 'ΔIP', label: 'B–R (2:6)' },
  { key: 'ip_br_44', prop: 'ΔIP', label: 'B–R (4:4)' },
  { key: 'ip_br_62', prop: 'ΔIP', label: 'B–R (6:2)' },
  { key: 'ip_ab_44', prop: 'ΔIP', label: 'Alt–B (4:4)' },
  { key: 'ip_ar_44', prop: 'ΔIP', label: 'Alt–R (4:4)' },
] as const

export interface Fig2aRow {
  model: string
  values: readonly [number, number, number, number, number, number, number, number, number, number]
}

export const FIG2A_SEQUENCE_DELTA: readonly Fig2aRow[] = [
  { model: 'Uni-Macro2', values: [33.5, 30.3, 23.0, 56.5, 33.4, 21.6, 26.0, 22.7, 44.7, 24.3] },
  { model: 'IC-wD-MPNN', values: [39.1, 53.2, 40.0, 85.2, 47.7, 37.8, 46.6, 33.8, 70.5, 34.6] },
  { model: 'SA-GCN', values: [44.4, 45.4, 35.8, 83.5, 45.0, 36.8, 41.8, 30.8, 76.3, 39.6] },
  { model: 'wD-MPNN', values: [45.4, 69.6, 72.7, 109.1, 51.1, 46.0, 57.4, 49.6, 94.5, 44.5] },
  { model: 'PerioGT', values: [33.1, 39.4, 27.9, 72.7, 39.7, 34.2, 39.8, 25.8, 70.5, 34.7] },
  { model: 'Uni-Macro', values: [36.2, 41.7, 33.2, 71.5, 37.2, 34.5, 40.9, 29.5, 71.7, 35.5] },
  { model: 'TransPolymer', values: [46.9, 69.7, 52.8, 124.5, 60.2, 52.3, 69.0, 42.4, 120.2, 55.0] },
]

// Figure 2b (Page 7): 12 paths from Block to Alternating for A5-B422 octamers (exact IPEA-xTB EA in meV)
export interface OctamerPathNode {
  id: string
  seq: string
  step: number
  row: number // visual lane in Fig. 2b/c
  eaMeV: number
  role: 'block' | 'intermediate' | 'alternating'
}

export const FIG2B_OCTAMER_NODES: readonly OctamerPathNode[] = [
  { id: 'block', seq: 'AAAABBBB', step: 0, row: 1, eaMeV: -1569, role: 'block' },
  { id: 's1', seq: 'AAABABBB', step: 1, row: 1, eaMeV: -1741, role: 'intermediate' },
  { id: 's2_top', seq: 'AABAABBB', step: 2, row: 0.4, eaMeV: -1795, role: 'intermediate' },
  { id: 's2_bot', seq: 'AAABBABB', step: 2, row: 1.6, eaMeV: -1754, role: 'intermediate' },
  { id: 's3_top', seq: 'ABAAABBB', step: 3, row: 0, eaMeV: -1732, role: 'intermediate' },
  { id: 's3_mid', seq: 'AABABABB', step: 3, row: 1, eaMeV: -1917, role: 'intermediate' },
  { id: 's3_bot', seq: 'AAABBBAB', step: 3, row: 2, eaMeV: -1749, role: 'intermediate' },
  { id: 's4_top', seq: 'ABAABABB', step: 4, row: 0.4, eaMeV: -1919, role: 'intermediate' },
  { id: 's4_bot', seq: 'AABABBAB', step: 4, row: 1.6, eaMeV: -1927, role: 'intermediate' },
  { id: 's5_top', seq: 'ABABAABB', step: 5, row: 0, eaMeV: -1917, role: 'intermediate' },
  { id: 's5_mid', seq: 'ABAABBAB', step: 5, row: 1, eaMeV: -1924, role: 'intermediate' },
  { id: 's5_bot', seq: 'AABBABAB', step: 5, row: 2, eaMeV: -1928, role: 'intermediate' },
  { id: 'alt', seq: 'ABABABAB', step: 6, row: 1, eaMeV: -2058, role: 'alternating' },
]

export const FIG2B_OCTAMER_EDGES: readonly (readonly [string, string])[] = [
  ['block', 's1'],
  ['s1', 's2_top'],
  ['s1', 's2_bot'],
  ['s2_top', 's3_top'],
  ['s2_top', 's3_mid'],
  ['s2_bot', 's3_mid'],
  ['s2_bot', 's3_bot'],
  ['s3_top', 's4_top'],
  ['s3_mid', 's4_top'],
  ['s3_mid', 's4_bot'],
  ['s3_bot', 's4_bot'],
  ['s4_top', 's5_top'],
  ['s4_top', 's5_mid'],
  ['s4_bot', 's5_mid'],
  ['s4_bot', 's5_bot'],
  ['s5_top', 'alt'],
  ['s5_mid', 'alt'],
  ['s5_bot', 'alt'],
]

export const OCTAMER_SCREENING_SUMMARY = [
  {
    model: 'Uni-Macro2',
    bestCenteredRmseCount: '46 / 52',
    rank1Count: '22 / 52',
    top5Count: '43 / 52',
    meanRank: 4.88,
    note: { zh: '可分辨随机类内 36 种中间序列', en: 'Resolves all 36 random-class intermediates' },
  },
  {
    model: 'SA-GCN',
    bestCenteredRmseCount: '6 / 52',
    rank1Count: '—',
    top5Count: '—',
    meanRank: 9.71,
    note: { zh: '同样接受显式连接输入但精度较低', en: 'Explicit connectivity input, lower precision' },
  },
  {
    model: 'Other 5 baselines',
    bestCenteredRmseCount: '0 / 52',
    rank1Count: '0 / 52',
    top5Count: '0 / 52',
    meanRank: 18.5,
    note: { zh: '在 VIPEA 协议下对 36 个候选给出完全相同预测（并列均秩 18.50）', en: 'Ties all 36 candidates identically (tied mean rank 18.50)' },
  },
] as const

export const FIG2D_VERIFIED_EXAMPLES = [
  {
    pair: 'A5 – B431',
    eaHighMeV: -2748,
    eaLowMeV: -3040,
    spanMeV: 292,
    um2Rank: 1,
    sagcnRank: 2,
  },
  {
    pair: 'A4 – B431',
    eaHighMeV: -2652,
    eaLowMeV: -2912,
    spanMeV: 260,
    um2Rank: 3,
    sagcnRank: 7,
  },
  {
    pair: 'A5 – B374',
    eaHighMeV: -3534,
    eaLowMeV: -3661,
    spanMeV: 127,
    um2Rank: 1,
    sagcnRank: 26,
  },
] as const

// Table 2 (Page 9): MD prediction in Window B (5-fold CV, RMSE ± SD)
export interface MdWindowBRow {
  model: string
  density: string
  rg: string
  log10D: string
  sqPeak: string
  nOrder: string
  eps: string
  ri: string
  highlight?: boolean
}

export const TABLE2_MD_WINDOW_B: readonly MdWindowBRow[] = [
  {
    model: 'wD-MPNN',
    density: '0.0169±0.0026',
    rg: '1.708±0.054',
    log10D: '0.2332±0.0151',
    sqPeak: '0.6103±0.0360',
    nOrder: '0.1009±0.0038',
    eps: '0.1395±0.0149',
    ri: '0.0099±0.0009',
  },
  {
    model: 'IC-wD-MPNN',
    density: '0.0168±0.0024',
    rg: '1.678±0.072',
    log10D: '0.2380±0.0151',
    sqPeak: '0.6121±0.0351',
    nOrder: '0.1003±0.0055',
    eps: '0.1381±0.0123',
    ri: '0.0084±0.0011',
  },
  {
    model: 'SA-GCN',
    density: '0.0195±0.0029',
    rg: '1.554±0.087',
    log10D: '0.2315±0.0175',
    sqPeak: '0.5899±0.0236',
    nOrder: '0.1005±0.0053',
    eps: '0.1572±0.0184',
    ri: '0.0128±0.0020',
  },
  {
    model: 'TransPolymer',
    density: '0.0227±0.0023',
    rg: '1.601±0.088',
    log10D: '0.2460±0.0236',
    sqPeak: '0.6125±0.0144',
    nOrder: '0.1069±0.0035',
    eps: '0.1781±0.0237',
    ri: '0.0144±0.0009',
  },
  {
    model: 'PerioGT',
    density: '0.0352±0.0017',
    rg: '1.730±0.116',
    log10D: '0.3636±0.0262',
    sqPeak: '0.6455±0.0291',
    nOrder: '0.1070±0.0041',
    eps: '0.1868±0.0179',
    ri: '0.0200±0.0014',
  },
  {
    model: 'Uni-Macro',
    density: '0.0347±0.0015',
    rg: '1.760±0.085',
    log10D: '0.3404±0.0315',
    sqPeak: '0.6175±0.0236',
    nOrder: '0.1046±0.0045',
    eps: '0.1577±0.0153',
    ri: '0.0189±0.0007',
  },
  {
    model: 'Uni-Macro2',
    density: '0.0137±0.0023',
    rg: '1.333±0.037',
    log10D: '0.2053±0.0150',
    sqPeak: '0.5639±0.0204',
    nOrder: '0.0996±0.0043',
    eps: '0.1376±0.0141',
    ri: '0.0068±0.0007',
    highlight: true,
  },
]

// Table 3 (Page 9): MD NMSE across sampling windows A, B, C
export interface MdWindowsRow {
  model: string
  winA: number
  winASd: number
  winB: number
  winBSd: number
  winC: number
  winCSd: number
  highlight?: boolean
}

export const TABLE3_MD_WINDOWS: readonly MdWindowsRow[] = [
  { model: 'wD-MPNN', winA: 0.4394, winASd: 0.0792, winB: 0.4271, winBSd: 0.0682, winC: 0.4108, winCSd: 0.0606 },
  { model: 'IC-wD-MPNN', winA: 0.4232, winASd: 0.0647, winB: 0.4071, winBSd: 0.0483, winC: 0.3919, winCSd: 0.0444 },
  { model: 'SA-GCN', winA: 0.3733, winASd: 0.0602, winB: 0.3673, winBSd: 0.0499, winC: 0.3389, winCSd: 0.0377 },
  { model: 'TransPolymer', winA: 0.4675, winASd: 0.1013, winB: 0.4560, winBSd: 0.0855, winC: 0.4353, winCSd: 0.0719 },
  { model: 'PerioGT', winA: 0.5586, winASd: 0.1236, winB: 0.5461, winBSd: 0.1023, winC: 0.5288, winCSd: 0.0855 },
  { model: 'Uni-Macro', winA: 0.5268, winASd: 0.1180, winB: 0.5175, winBSd: 0.1134, winC: 0.4975, winCSd: 0.0850 },
  { model: 'Uni-Macro2', winA: 0.3198, winASd: 0.0301, winB: 0.3118, winBSd: 0.0225, winC: 0.3007, winCSd: 0.0273, highlight: true },
]

// Table 4 (Page 9): Ablations
export interface AblationRow {
  model: string
  ea: number
  eaSd: number
  ip: number
  ipSd: number
  mdA: number
  mdASd: number
  mdB: number
  mdBSd: number
  mdC: number
  mdCSd: number
  role: Record<Lang, string>
  highlight?: boolean
}

export const TABLE4_ABLATIONS: readonly AblationRow[] = [
  {
    model: 'Stage-1 Only',
    ea: 89.07,
    eaSd: 19.79,
    ip: 84.83,
    ipSd: 31.78,
    mdA: 0.3951,
    mdASd: 0.0909,
    mdB: 0.3873,
    mdBSd: 0.0815,
    mdC: 0.3645,
    mdCSd: 0.0614,
    role: { zh: '去链图，按组成加权池化（2L）', en: 'No chain graph, composition pool (2L)' },
  },
  {
    model: 'Stage-2 Only',
    ea: 68.23,
    eaSd: 23.48,
    ip: 95.75,
    ipSd: 105.66,
    mdA: 0.3413,
    mdASd: 0.0418,
    mdB: 0.3282,
    mdBSd: 0.0291,
    mdC: 0.3161,
    mdCSd: 0.0340,
    role: { zh: '去原子编码，仅可训练单体 ID（2L）', en: 'No atom encoder, trainable IDs (2L)' },
  },
  {
    model: 'Stage-1 Only (4L)',
    ea: 91.90,
    eaSd: 18.74,
    ip: 82.18,
    ipSd: 30.46,
    mdA: 0.3926,
    mdASd: 0.0891,
    mdB: 0.3909,
    mdBSd: 0.0845,
    mdC: 0.3621,
    mdCSd: 0.0602,
    role: { zh: '等深 4 层纯原子编码器', en: 'Depth-matched 4L atom encoder' },
  },
  {
    model: 'Stage-2 Only (4L)',
    ea: 73.85,
    eaSd: 28.15,
    ip: 94.86,
    ipSd: 106.98,
    mdA: 0.3374,
    mdASd: 0.0399,
    mdB: 0.3236,
    mdBSd: 0.0326,
    mdC: 0.3152,
    mdCSd: 0.0351,
    role: { zh: '等深 4 层纯链编码器', en: 'Depth-matched 4L chain encoder' },
  },
  {
    model: 'Uni-Macro2-FP',
    ea: 59.62,
    eaSd: 19.59,
    ip: 56.90,
    ipSd: 35.97,
    mdA: 0.3365,
    mdASd: 0.0402,
    mdB: 0.3275,
    mdBSd: 0.0305,
    mdC: 0.3179,
    mdCSd: 0.0321,
    role: { zh: '用固定 Morgan 指纹替换 Stage-1', en: 'Fixed Morgan FP replacing Stage-1' },
  },
  {
    model: 'Two-hop attention',
    ea: 65.23,
    eaSd: 20.34,
    ip: 47.68,
    ipSd: 25.07,
    mdA: 0.3380,
    mdASd: 0.0452,
    mdB: 0.3295,
    mdBSd: 0.0413,
    mdC: 0.3180,
    mdCSd: 0.0415,
    role: { zh: '链注意力截断在 Dᵢⱼ ≤ 2（每层两跳）', en: 'Chain attention restricted to ≤ 2 hops/layer' },
  },
  {
    model: 'Uni-Macro2',
    ea: 54.07,
    eaSd: 20.17,
    ip: 47.76,
    ipSd: 24.97,
    mdA: 0.3198,
    mdASd: 0.0301,
    mdB: 0.3118,
    mdBSd: 0.0225,
    mdC: 0.3007,
    mdCSd: 0.0273,
    role: { zh: '完整跨尺度 2+2 层 + 全局距离偏置注意力', en: 'Full 2+2 cross-scale + global distance bias' },
    highlight: true,
  },
]

// Figure 4 (Page 10): Efficiency & Pareto (exact VRAM/time from Fig 4c/d; approx ~ params for baselines read from log2 x-axis)
export interface EfficiencyRow {
  model: string
  paramsM: number
  paramsExact: boolean
  vipeaMeanRmse: number
  mdWinBNmse: number
  vramVipeaMiB: number
  vramMdMiB: number
  timeVipeaMs: number
  timeMdMs: number
  color: string
  highlight?: boolean
}

export const FIG4_EFFICIENCY: readonly EfficiencyRow[] = [
  {
    model: 'Uni-Macro2',
    paramsM: 0.28,
    paramsExact: true,
    vipeaMeanRmse: 50.91,
    mdWinBNmse: 0.3118,
    vramVipeaMiB: 16.85,
    vramMdMiB: 23.55,
    timeVipeaMs: 0.612,
    timeMdMs: 1.143,
    color: '#0f766e',
    highlight: true,
  },
  {
    model: 'SA-GCN',
    paramsM: 1.2,
    paramsExact: false,
    vipeaMeanRmse: 93.35,
    mdWinBNmse: 0.3673,
    vramVipeaMiB: 20.04,
    vramMdMiB: 17.28,
    timeVipeaMs: 0.174,
    timeMdMs: 0.343,
    color: '#e11d48',
  },
  {
    model: 'IC-wD-MPNN',
    paramsM: 0.56,
    paramsExact: false,
    vipeaMeanRmse: 81.15,
    mdWinBNmse: 0.4071,
    vramVipeaMiB: 21.57,
    vramMdMiB: 32.31,
    timeVipeaMs: 0.235,
    timeMdMs: 0.460,
    color: '#2563eb',
  },
  {
    model: 'wD-MPNN',
    paramsM: 0.42,
    paramsExact: false,
    vipeaMeanRmse: 101.43,
    mdWinBNmse: 0.4271,
    vramVipeaMiB: 32.71,
    vramMdMiB: 93.99,
    timeVipeaMs: 0.345,
    timeMdMs: 0.504,
    color: '#64748b',
  },
  {
    model: 'TransPolymer',
    paramsM: 86,
    paramsExact: false,
    vipeaMeanRmse: 255.52,
    mdWinBNmse: 0.4560,
    vramVipeaMiB: 395.9,
    vramMdMiB: 434.9,
    timeVipeaMs: 0.984,
    timeMdMs: 2.209,
    color: '#7c3aed',
  },
  {
    model: 'PerioGT',
    paramsM: 105,
    paramsExact: false,
    vipeaMeanRmse: 105.60,
    mdWinBNmse: 0.5461,
    vramVipeaMiB: 447.7,
    vramMdMiB: 478.7,
    timeVipeaMs: 1.612,
    timeMdMs: 3.090,
    color: '#d97706',
  },
  {
    model: 'Uni-Macro',
    paramsM: 92,
    paramsExact: false,
    vipeaMeanRmse: 111.06,
    mdWinBNmse: 0.5175,
    vramVipeaMiB: 645.6,
    vramMdMiB: 2396.7,
    timeVipeaMs: 8.135,
    timeMdMs: 16.955,
    color: '#92400e',
  },
]

// Table 5 (Page 10): BCDB five morphologies (Average Precision ± SD, 5-fold group CV)
export const TABLE5_BCDB = [
  {
    model: 'Stage-1 Only',
    lamellar: 0.720,
    lamellarSd: 0.175,
    cylinder: 0.353,
    cylinderSd: 0.199,
    gyroid: 0.440,
    gyroidSd: 0.206,
    disordered: 0.332,
    disorderedSd: 0.090,
    sphere: 0.292,
    sphereSd: 0.114,
    macroAp: 0.427,
    macroApSd: 0.076,
    macroAuc: 0.735,
    macroAucSd: 0.081,
    best: true,
  },
  {
    model: 'Stage-2 Only',
    lamellar: 0.566,
    lamellarSd: 0.170,
    cylinder: 0.257,
    cylinderSd: 0.089,
    gyroid: 0.331,
    gyroidSd: 0.309,
    disordered: 0.354,
    disorderedSd: 0.116,
    sphere: 0.222,
    sphereSd: 0.249,
    macroAp: 0.346,
    macroApSd: 0.121,
    macroAuc: 0.590,
    macroAucSd: 0.166,
    best: false,
  },
  {
    model: 'Uni-Macro2',
    lamellar: 0.578,
    lamellarSd: 0.173,
    cylinder: 0.173,
    cylinderSd: 0.079,
    gyroid: 0.263,
    gyroidSd: 0.202,
    disordered: 0.305,
    disorderedSd: 0.115,
    sphere: 0.261,
    sphereSd: 0.157,
    macroAp: 0.316,
    macroApSd: 0.068,
    macroAuc: 0.608,
    macroAucSd: 0.083,
    best: false,
  },
] as const

// Table 6 (Page 11): PolyOmics linear homopolymers (372 polymers / 323 canonical groups, 5-fold CV)
export const TABLE6_POLYOMICS = [
  {
    model: 'Stage-1 Only',
    density: '0.0218±0.0087',
    rg: '1.959±0.510',
    cp: '238.22±26.22',
    nOrder: '0.0199±0.0014',
    eps: '0.1840±0.0489',
    ri: '0.0145±0.0065',
    nmse: '0.3997±0.1109',
  },
  {
    model: 'Stage-2 Only',
    density: '0.0899±0.0220',
    rg: '2.661±0.490',
    cp: '430.94±66.74',
    nOrder: '0.0197±0.0006',
    eps: '0.3537±0.0637',
    ri: '0.0679±0.0044',
    nmse: '1.0252±0.1605',
  },
  {
    model: 'Uni-Macro2',
    density: '0.0249±0.0069',
    rg: '1.987±0.508',
    cp: '230.53±39.09',
    nOrder: '0.0195±0.0011',
    eps: '0.1714±0.0444',
    ri: '0.0140±0.0059',
    nmse: '0.3897±0.0978',
  },
] as const

// Table 7 (Page 11): Property prediction from pSMILES (5-fold CV, Stage-1 Only = 218,460 params)
export const TABLE7_PSMILES = [
  {
    model: 'TransPolymer',
    egb: '0.5946±0.0673',
    eea: '0.3699±0.0610',
    eat: '0.0976±0.0254',
    ei: '0.4660±0.0461',
    eps: '0.6447±0.0361',
    xc: '19.016±1.638',
    nc: '0.1149±0.0141',
  },
  {
    model: 'PerioGT',
    egb: '0.5852±0.1064',
    eea: '0.3175±0.0317',
    eat: '0.0766±0.0507',
    ei: '0.4620±0.0632',
    eps: '0.5401±0.0321',
    xc: '18.688±2.211',
    nc: '0.0960±0.0087',
  },
  {
    model: 'Uni-Macro',
    egb: '0.4996±0.0346',
    eea: '0.2837±0.0340',
    eat: '0.0622±0.0219',
    ei: '0.4166±0.0754',
    eps: '0.5242±0.0547',
    xc: '20.136±2.060',
    nc: '0.1057±0.0192',
  },
  {
    model: 'Stage-1 Only',
    egb: '0.6772±0.0686',
    eea: '0.3721±0.0427',
    eat: '0.0859±0.0352',
    ei: '0.5098±0.0959',
    eps: '0.5738±0.0436',
    xc: '19.317±1.717',
    nc: '0.1058±0.0077',
  },
] as const

export interface ProvenanceAuditItem {
  status: 'verified' | 'derived-nuance' | 'unverified-si'
  source: string
  claim: Record<Lang, string>
  audit: Record<Lang, string>
}

export const PROVENANCE_ITEMS: readonly ProvenanceAuditItem[] = [
  {
    status: 'verified',
    source: 'Table 1 · Page 6',
    claim: {
      zh: 'VIPEA 平均 RMSE 为 50.91 meV，较最强外部基线 IC-wD-MPNN (81.15 meV) 降低 37.3%',
      en: 'VIPEA mean RMSE = 50.91 meV, 37.3% lower than strongest external baseline IC-wD-MPNN (81.15 meV)',
    },
    audit: {
      zh: '复算 (81.15 − 50.91) / 81.15 = 37.264%，四舍五入精确吻合 37.3%；(54.07 + 47.76)/2 = 50.915（未舍入均值为 50.91）。',
      en: 'Recomputed (81.15 − 50.91) / 81.15 = 37.264% → 37.3% exact; (54.07 + 47.76)/2 = 50.915 (50.91 from unrounded fold means).',
    },
  },
  {
    status: 'verified',
    source: 'Table 3 & 4 · Pages 8–9',
    claim: {
      zh: 'MD 三窗口 NMSE 较 SA-GCN 降 11.3–15.1%，较 4L 纯原子/纯链分别降 16.9–20.2% 与 3.6–5.2%，全局注意力较两跳降约 5.4%',
      en: 'MD NMSE drops 11.3–15.1% vs SA-GCN, 16.9–20.2% vs 4L atom, 3.6–5.2% vs 4L chain, and ~5.4% vs two-hop',
    },
    audit: {
      zh: '逐窗口精确核验：vs SA-GCN 为 14.33%/15.11%/11.27%；vs 4L-S1 为 18.54%/20.24%/16.96%；vs 4L-S2 为 5.22%/3.65%/4.60%；vs Two-hop 为 5.38%/5.37%/5.44%，全部严丝合缝。',
      en: 'Window A/B/C exact checks: 14.33/15.11/11.27% (SA-GCN), 18.54/20.24/16.96% (4L-S1), 5.22/3.65/4.60% (4L-S2), 5.38/5.37/5.44% (two-hop). All verified.',
    },
  },
  {
    status: 'verified',
    source: 'Fig. 4c–d · Page 10',
    claim: {
      zh: '相对 Uni-Macro，VIPEA 推理提速 13.3 倍，MD 提速 14.8 倍，显存大幅下降',
      en: '13.3× faster inference on VIPEA and 14.8× on MD vs Uni-Macro, with large GPU memory savings',
    },
    audit: {
      zh: '复算 8.135/0.612 = 13.29×、16.955/1.143 = 14.83×；峰值显存由 645.6→16.85 MiB（降 38.3×）与 2,396.7→23.55 MiB（降 101.8×）。',
      en: 'Verified 8.135/0.612 = 13.29× and 16.955/1.143 = 14.83×; peak VRAM drops 38.3× (645.6→16.85 MiB) and 101.8× (2,396.7→23.55 MiB).',
    },
  },
  {
    status: 'derived-nuance',
    source: 'Fig. 2b–c · Pages 6–7',
    claim: {
      zh: '图 2b 展示从 Block 到 Alternating 的“12 条路径、11 个中间态”，三步交换的三个异构体 EA 跨越 185 meV',
      en: 'Fig. 2b plots 12 paths / 11 intermediates from Block to Alternating; the 3 step-3 isomers span 185 meV',
    },
    audit: {
      zh: '三步差 (−1732) − (−1917) = 185 meV 精确无误。独立组合验算发现：从 AAAABBBB 到 ABABABAB 共有 16 条最短 6 步交换路径与 12 个中间态；图 2b 展示的是不含对称二聚体嵌段 AABBAABB 的 12 条路径子集（而在 Fig. 2d 的 36 选优中所有 36 个中间态均完整计入）。',
      en: 'The 185 meV spread (−1732 − (−1917)) is exact. Independent poset enumeration shows 16 minimum-inversion paths through 12 intermediates exist mathematically; Fig. 2b illustrates the 12-path / 11-intermediate subset omitting AABBAABB, while Fig. 2d evaluates all 36 intermediates.',
    },
  },
  {
    status: 'derived-nuance',
    source: 'Table 4 · Page 9',
    claim: {
      zh: '全局注意力在 VIPEA 与 MD 上均优于两跳截断；Stage-2 Only 显著弱于完整模型',
      en: 'Global attention outperforms two-hop attention; Stage-2 Only underperforms full Uni-Macro2',
    },
    audit: {
      zh: '细读表 4 可见两个关键机制细节：（1）在 VIPEA IP 单项上，Two-hop (47.68±25.07) 实际比全局 Uni-Macro2 (47.76±24.97) 微低 0.08 meV，全局注意力的主要收益来自 EA 的 11.16 meV 跃升；（2）Stage-2 Only 的 IP 标准差高达 ±105.66 / ±106.98 meV，反映留一 A 单体折中“未见单体退化为均值嵌入”对电离势预测的剧烈失稳。',
      en: 'Two sharp diagnostic findings in Table 4: (1) on VIPEA IP alone, two-hop (47.68) edges out global Uni-Macro2 (47.76) by 0.08 meV—the global gain is driven by EA (−11.16 meV); (2) Stage-2 Only IP SD explodes to ±105.7–107.0 meV because unseen leave-A-out monomers fall back to the mean training embedding.',
    },
  },
  {
    status: 'derived-nuance',
    source: 'Fig. 4a–b · Page 10',
    claim: {
      zh: '图 4a–b 给出全部 7 个模型的参数量与误差帕累托散点',
      en: 'Fig. 4a–b plots error vs parameter count for all seven models on a log₂ axis',
    },
    audit: {
      zh: '正文仅精确给出了 Uni-Macro2（0.28 M）与 Stage-1 Only（218,460）两个参数量；其余 6 个基线的参数量在交互散点中按图 4a–b 对数横轴读数并显式标注“~ 约值”。',
      en: 'Exact parameter counts are printed in text only for Uni-Macro2 (0.28 M) and Stage-1 Only (218,460); the other six baselines are read from the Fig. 4a–b log₂ axis and explicitly tagged as approximate (~).',
    },
  },
  {
    status: 'unverified-si',
    source: 'Supporting Information (未附于 18 页主文 PDF)',
    claim: {
      zh: 'Tables S1–S10、Figures S1–S3 与 Notes S1–S2（含超参数、95% 配对置信区间、窗口 A/C 逐性质 RMSE、Extra Trees 原始值、52 体系完整排位、单体验库与 LAMMPS 平衡步骤）',
      en: 'Tables S1–S10, Figures S1–S3, and Notes S1–S2 (hyperparameters, paired 95% CIs, Window A/C per-property RMSEs, raw Extra Trees NMSEs, all 52 octamer rankings, monomer library, LAMMPS stages)',
    },
    audit: {
      zh: '当前上传材料仅含 18 页主文 PDF，未包含 Supporting Information 附件，因此上述 SI 表图数值在本精讲中保持留白/显式标明“见 SI，主文未载”，不作任何补猜；源码与 MD 数据文件可访问作者 GitHub 仓库查证。',
      en: 'Only the 18-page main manuscript was provided (SI PDF not attached). Those SI tables/figures are explicitly marked unverified here rather than interpolated; readers can inspect them via the authors’ ChemRxiv SI or GitHub repo.',
    },
  },
]
