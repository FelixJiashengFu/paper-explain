import type { Lang, PaperNavSection } from '@/data/paperTypes'

export const EGMOF_META = {
  slug: 'egmof-hybrid-diffusion-transformer',
  venue: 'arXiv Preprint · v3 · cond-mat.mtrl-sci',
  date: '2025-11-05',
  license: 'arXiv Preprint',
  doi: 'arXiv:2511.03122v3',
  doiUrl: 'https://arxiv.org/abs/2511.03122v3',
  codeUrl: 'https://github.com/Yeonghun1675/EGMOF',
  forkUrl: 'https://github.com/FelixJiashengFu/EGMOF',
  zenodoUrl: 'https://zenodo.org/records/19362907',
  title: {
    zh: 'EGMOF：混合扩散–Transformer 架构的高效 MOF 逆向设计',
    en: 'EGMOF: Efficient Generation of Metal-Organic Frameworks Using a Hybrid Diffusion-Transformer Architecture',
  },
  subtitle: {
    zh: '通过 183 维化学先验描述符解耦“性质→特征”与“特征→晶体”，以最小重训代价打通小样本与实验 MOF 逆向生成。',
    en: 'Decoupling property-to-descriptor diffusion from descriptor-to-MOF transformer assembly enables data-efficient inverse design across computational and experimental databases.',
  },
  authors:
    'Seunghee Han‡, Yeonghun Kang‡, Taeun Bae, Junho Kim, Younghun Kim, Varinia Bernales, Alan Aspuru-Guzik*, Jihan Kim*',
  contactEmail: 'jihankim@kaist.ac.kr · alan@aspuru.com',
  affiliation: {
    zh: 'KAIST 化学与生物分子工程系 · 多伦多大学 · Vector Institute · 成均馆大学 · Acceleration Consortium · CIFAR · NVIDIA',
    en: 'KAIST · University of Toronto · Vector Institute · Sungkyunkwan University · Acceleration Consortium · CIFAR · NVIDIA',
  },
}

export const EGMOF_BIBTEX = `@misc{han2025egmof,
  title         = {EGMOF: Efficient Generation of Metal-Organic Frameworks Using a Hybrid Diffusion-Transformer Architecture},
  author        = {Han, Seunghee and Kang, Yeonghun and Bae, Taeun and Kim, Junho and Kim, Younghun and Bernales, Varinia and Aspuru-Guzik, Alan and Kim, Jihan},
  year          = {2025},
  eprint        = {2511.03122},
  archivePrefix = {arXiv},
  primaryClass  = {cond-mat.mtrl-sci},
  url           = {https://arxiv.org/abs/2511.03122v3}
}`

export const EGMOF_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'egmof-hero', label: { zh: '概览与核心指标', en: 'Overview & KPIs' } },
  { id: 'egmof-architecture', label: { zh: '模块化架构与词表', en: 'Architecture & Tokens' } },
  { id: 'egmof-diffusion', label: { zh: '扩散过程与去噪轨迹', en: 'Diffusion & Trajectory' } },
  { id: 'egmof-benchmarks', label: { zh: '基准对比与数据效率', en: 'Benchmarks & Scaling' } },
  { id: 'egmof-datasets', label: { zh: '29 个跨库条件生成', en: '29 Diverse Datasets' } },
  { id: 'egmof-guidance', label: { zh: '特征分析与引导解码', en: 'EMD & Guided Decoding' } },
  { id: 'egmof-audit', label: { zh: '核查台账与局限', en: 'Audit & Limitations' } },
]

export const HERO_KPIS: Array<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '94% / 91%',
    label: { zh: '储氢平均有效率 / 命中率', en: 'H₂ Avg Validity / Hit Rate' },
    note: { zh: '77 K, 5 bar · ε = 1σ（原文正文）', en: '77 K, 5 bar · ε = 1σ (main text)' },
  },
  {
    value: '87% / 83%',
    label: { zh: '29 数据集平均有效率 / 命中率', en: '29-Dataset Validity / Hit' },
    note: { zh: '横跨 5 类计算与实验数据库（结论）', en: 'Across 5 sim & exp sources (conclusion)' },
  },
  {
    value: '−53% / −82%',
    label: { zh: '每轮耗时 / 显存降低', en: 'Time / VRAM Reduction' },
    note: { zh: '对比现有端到端基线（Fig. 3c–d）', en: 'vs end-to-end baselines (Fig. 3c–d)' },
  },
  {
    value: '183 / 1,885',
    label: { zh: '描述符维度 / 词表规模', en: 'Descriptors / Token Vocab' },
    note: { zh: '176 RAC + 7 几何 · 含 30 SELFIES', en: '176 RAC + 7 Zeo++ · 30 SELFIES' },
  },
]

export const HERO_THREE_COLUMNS: Array<{
  badge: Record<Lang, string>
  accent: string
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
}> = [
  {
    badge: { zh: '核心痛点', en: 'Core Bottleneck' },
    accent:
      'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-200',
    title: { zh: '单晶胞数百原子 + 性质标注稀缺', en: 'Hundreds of Atoms & Scarce Labels' },
    verdict: {
      zh: '现有 MOF 生成模型依赖 25–29 万条理想化假设结构，且每换一种目标性质都要端到端重训，无法直接处理 CoRE / QMOF 等小规模实验数据库。',
      en: 'Prior MOF generators need 250k–290k idealized hypothetical structures and full retraining per target property, failing on small experimental databases.',
    },
    points: {
      zh: [
        'hMOF 仅 137,652，QMOF 仅 20,373，CoRE MOF 仅 10,143',
        '实验晶体难以拆解为理想化拓扑 + 积木组件',
        '直接三维体素/坐标扩散显存与时间成本极高',
      ],
      en: [
        'hMOF: 137,652 · QMOF: 20,373 · CoRE MOF: 10,143',
        'Experimental crystals rarely decompose cleanly into building blocks',
        'Direct 3D voxel/coordinate diffusion incurs heavy compute',
      ],
    },
  },
  {
    badge: { zh: '核心方法', en: 'Modular Insight' },
    accent:
      'border-blue-500/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-200',
    title: { zh: '183 维化学描述符作“中间语言”', en: '183-D Descriptors as Intermediary' },
    verdict: {
      zh: '把逆向设计拆成轻量 1D 扩散 (Prop2Desc) 和一次预训练可复用的序列 Transformer (Desc2MOF)，既降维省算力，又绕开实验结构拆解难题。',
      en: 'Splitting inverse design into a lightweight 1D diffusion model (Prop2Desc) and a reusable pre-trained transformer (Desc2MOF) bypasses experimental decomposition.',
    },
    points: {
      zh: [
        'Prop2Desc：1D U-Net 扩散，仅在目标性质切换时重训',
        'Desc2MOF：在 50 万 PORMAKE 假设 MOF 上预训练一次，词表 token 准确率 0.80',
        '引入 SELFIES 与 [Lr] 连接占位符，新生成 20 种节点与 63 种边（SCScore < 4）',
      ],
      en: [
        'Prop2Desc: 1D U-Net diffusion retrained only per new property',
        'Desc2MOF: pre-trained once on ~500k PORMAKE MOFs (token acc 0.80)',
        'SELFIES + [Lr] connectors generate 20 new node & 63 new edge types (SCScore < 4)',
      ],
    },
  },
  {
    badge: { zh: '审读提醒', en: 'Critical Caveats' },
    accent:
      'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200',
    title: { zh: '实验域偏移、代理评估与原文勘误', en: 'Domain Gap, Surrogates & Discrepancies' },
    verdict: {
      zh: 'Desc2MOF 仅在假设 MOF 上预训练，因此实验/文本挖掘库有效率降至 62–79%；且 29 库评估主要依赖 PMTransformer 代理预测而非全量 GCMC/DFT。',
      en: 'Pre-training Desc2MOF solely on hypothetical MOFs lowers experimental validity to 62–79%, and 29-dataset hits rely primarily on PMTransformer surrogates.',
    },
    points: {
      zh: [
        '正文 p.10 将 GA 的绝对值误写为“39% / 29%”，与摘要“提升最高达 39% / 29%”及 Fig. 3 曲线不符',
        'Fig. 4a 中第 22、23 根柱子均标注为 “O2 diffusivity (298K)”',
        'arXiv 主 PDF 未附 SI（Tables S1–S17 / Notes S1–S10），部分超参与精确表值标为未核实',
      ],
      en: [
        'p.10 text cites GA as “39% / 29%”, conflicting with abstract (“up to 39% / 29% improvement”) and Fig. 3 plots',
        'Fig. 4a bars #22 and #23 share the identical printed label “O2 diffusivity (298K)”',
        'SI (Notes S1–S10, Tables S1–S17) is not bundled in the arXiv PDF; unbundled details are flagged',
      ],
    },
  },
]

export const DESCRIPTOR_GROUPS = [
  {
    id: 'rac',
    count: 176,
    color: '#2563eb',
    label: { zh: 'RAC 图自相关描述符', en: 'RAC Graph Autocorrelations' },
    tool: 'MolSimplify',
    detail: {
      zh: '基于 5 种原子启发式性质：核电荷 (Z)、拓扑 (T)、恒等 (I)、共价半径 (S)、电负性 (χ) 的乘积与差值。',
      en: 'Products and differences of 5 atom-wise heuristics: nuclear charge (Z), topology (T), identity (I), covalent radius (S), electronegativity (χ).',
    },
  },
  {
    id: 'geom',
    count: 7,
    color: '#0d9488',
    label: { zh: '几何孔道特征', en: 'Geometric Pore Features' },
    tool: 'Zeo++ (r = 1.2 Å)',
    detail: {
      zh: '空隙率 (vf)、晶胞体积 (cv)、密度 (density)、比表面积 (sa)、最大腔径 (di)、限制孔径 (df)、可达路径最大直径 (dif)。',
      en: 'Void fraction (vf), cell volume (cv), density, surface area (sa), and pore diameters (di, df, dif).',
    },
  },
  {
    id: 'pad',
    count: 1,
    color: '#94a3b8',
    label: { zh: 'Prop2Desc 对齐补零', en: 'Prop2Desc Padding Dim' },
    tool: '1D U-Net input',
    detail: {
      zh: 'Methods p.23 指出向量补 1 维变为 184 维输入一维 U-Net；Desc2MOF 仍接收原始 183 维。',
      en: 'Methods p.23 pads the 183-D vector by 1 dimension to 184 for the 1D U-Net; Desc2MOF takes 183 dims.',
    },
  },
] as const

export const VOCAB_BREAKDOWN = [
  { id: 'topo', count: 1286, color: '#2563eb', label: { zh: '拓扑 (Topology)', en: 'Topology' }, example: 'pcu, acs' },
  { id: 'metal-node', count: 534, color: '#0d9488', label: { zh: '金属节点 (Metal Node)', en: 'Metal Node' }, example: 'N179' },
  { id: 'selfies', count: 30, color: '#7c3aed', label: { zh: 'SELFIES 原子/语法片段', en: 'SELFIES Tokens' }, example: '[C], [=CHO], [Lr]' },
  { id: 'metal-edge', count: 20, color: '#ea580c', label: { zh: '金属边 (Metal Edge)', en: 'Metal Edge' }, example: 'E#' },
  { id: 'cn', count: 11, color: '#0284c7', label: { zh: '配位数 (CN)', en: 'Coord. Number' }, example: '[CN2], [CN6]' },
  { id: 'special', count: 4, color: '#64748b', label: { zh: '特殊控制符', en: 'Special Tokens' }, example: 'SOS, EOS, SEP, PAD' },
] as const

export const REPRESENTATIVE_MOFS = [
  { name: 'EGMOF-Gen1', target: 'Unconditional', targetVal: null as number | null, gcmc: 16.35 },
  { name: 'EGMOF-Gen2', target: '10.00 g/L', targetVal: 10.0, gcmc: 9.97 },
  { name: 'EGMOF-Gen3', target: '15.00 g/L', targetVal: 15.0, gcmc: 14.98 },
  { name: 'EGMOF-Gen4', target: '20.00 g/L', targetVal: 20.0, gcmc: 20.04 },
  { name: 'EGMOF-Gen5', target: '25.00 g/L', targetVal: 25.0, gcmc: 25.03 },
  { name: 'EGMOF-Gen6', target: '30.00 g/L', targetVal: 30.0, gcmc: 29.98 },
] as const

export interface BenchmarkSeriesPoint {
  sizeLabel: string
  n: number
  validity: number
  hitRate: number
}

// Visually read (~) from Figure 3a & 3b (page 11). Always labeled as approximate plot readings.
export const FIG3_BENCHMARKS: Record<'EGMOF' | 'GA' | 'MOFFUSION' | 'MOFDiff', BenchmarkSeriesPoint[]> = {
  EGMOF: [
    { sizeLabel: '1k', n: 1000, validity: 91, hitRate: 89 },
    { sizeLabel: '2.2k', n: 2200, validity: 93, hitRate: 88 },
    { sizeLabel: '5k', n: 5000, validity: 95, hitRate: 91 },
    { sizeLabel: '10k', n: 10000, validity: 96, hitRate: 92 },
    { sizeLabel: '18k', n: 18463, validity: 96, hitRate: 93 },
  ],
  GA: [
    { sizeLabel: '1k', n: 1000, validity: 66, hitRate: 51 },
    { sizeLabel: '2.2k', n: 2200, validity: 64, hitRate: 59.5 },
    { sizeLabel: '5k', n: 5000, validity: 67, hitRate: 77 },
    { sizeLabel: '10k', n: 10000, validity: 71, hitRate: 80.5 },
    { sizeLabel: '18k', n: 18463, validity: 70, hitRate: 84.5 },
  ],
  MOFFUSION: [
    { sizeLabel: '1k', n: 1000, validity: 58, hitRate: 48 },
    { sizeLabel: '2.2k', n: 2200, validity: 51, hitRate: 46.5 },
    { sizeLabel: '5k', n: 5000, validity: 50, hitRate: 48 },
    { sizeLabel: '10k', n: 10000, validity: 51, hitRate: 46 },
    { sizeLabel: '18k', n: 18463, validity: 54, hitRate: 46.5 },
  ],
  MOFDiff: [
    { sizeLabel: '1k', n: 1000, validity: 0.8, hitRate: 50 },
    { sizeLabel: '2.2k', n: 2200, validity: 2.5, hitRate: 58 },
    { sizeLabel: '5k', n: 5000, validity: 4, hitRate: 64.5 },
    { sizeLabel: '10k', n: 10000, validity: 6, hitRate: 66 },
    { sizeLabel: '18k', n: 18463, validity: 9, hitRate: 72.5 },
  ],
}

// Visually read (~) from Figure 3c & 3d (page 11). GA omitted in source figure.
export const FIG3_COMPUTE = [
  { model: 'EGMOF', epochSec: 29, memGiB: 3.2, color: '#2563eb' },
  { model: 'MOFDiff', epochSec: 62, memGiB: 27.5, color: '#f59e0b' },
  { model: 'MOFFUSION', epochSec: 164, memGiB: 17.3, color: '#ef4444' },
] as const

export type DatasetSource = 'PORMAKE' | 'hMOF' | 'CoREMOF' | 'QMOF' | 'Text-mined'

export interface PropertyHitItem {
  id: number
  label: string
  source: DatasetSource
  hitRateApprox: number
  rfR2Approx?: number
  note?: string
}

// All 29 properties visually read (~) from Figure 4a (page 13).
export const FIG4_PROPERTIES: PropertyHitItem[] = [
  { id: 1, label: 'H₂ uptake (77 K, 1 bar)', source: 'PORMAKE', hitRateApprox: 93, rfR2Approx: 0.95 },
  { id: 2, label: 'H₂ diffusivity (77 K)', source: 'PORMAKE', hitRateApprox: 88, rfR2Approx: 0.85 },
  { id: 3, label: 'CO₂ uptake (298 K, 0.5 bar)', source: 'hMOF', hitRateApprox: 83 },
  { id: 4, label: 'CO₂ uptake (298 K, 2.5 bar)', source: 'hMOF', hitRateApprox: 85.5 },
  { id: 5, label: 'H₂ uptake (77 K, 100 bar)', source: 'hMOF', hitRateApprox: 87 },
  { id: 6, label: 'H₂ uptake (77 K, 2 bar)', source: 'hMOF', hitRateApprox: 86 },
  { id: 7, label: 'Kr uptake (283 K, 1 bar)', source: 'hMOF', hitRateApprox: 86 },
  { id: 8, label: 'Kr uptake (283 K, 10 bar)', source: 'hMOF', hitRateApprox: 87 },
  { id: 9, label: 'Kr uptake (283 K, 5 bar)', source: 'hMOF', hitRateApprox: 87 },
  { id: 10, label: 'CH₄ uptake (298 K, 0.5 bar)', source: 'hMOF', hitRateApprox: 77, rfR2Approx: 0.85 },
  { id: 11, label: 'CH₄ uptake (298 K, 0.9 bar)', source: 'hMOF', hitRateApprox: 76, rfR2Approx: 0.87 },
  { id: 12, label: 'CH₄ uptake (298 K, 2.5 bar)', source: 'hMOF', hitRateApprox: 85.5 },
  { id: 13, label: 'CH₄ uptake (298 K, 35 bar)', source: 'hMOF', hitRateApprox: 86 },
  { id: 14, label: 'CH₄ uptake (298 K, 4.5 bar)', source: 'hMOF', hitRateApprox: 86.5 },
  { id: 15, label: 'N₂ uptake (298 K, 0.9 bar)', source: 'hMOF', hitRateApprox: 80.5 },
  { id: 16, label: 'Xe uptake (273 K, 1 bar)', source: 'hMOF', hitRateApprox: 85 },
  { id: 17, label: 'Xe uptake (273 K, 10 bar)', source: 'hMOF', hitRateApprox: 87 },
  { id: 18, label: 'Xe uptake (273 K, 5 bar)', source: 'hMOF', hitRateApprox: 85.5 },
  { id: 19, label: 'Ar uptake (298 K, 1 bar)*', source: 'CoREMOF', hitRateApprox: 89.5, rfR2Approx: 0.99, note: '原图拼写 “Ar upatke”' },
  { id: 20, label: 'N₂ diffusivity (298 K)', source: 'CoREMOF', hitRateApprox: 72, rfR2Approx: 0.66 },
  { id: 21, label: 'N₂ uptake (298 K, 1 bar)', source: 'CoREMOF', hitRateApprox: 78, rfR2Approx: 0.56 },
  { id: 22, label: 'O₂ diffusivity (298 K) [#22]*', source: 'CoREMOF', hitRateApprox: 71, rfR2Approx: 0.68, note: '原图与 #23 同名重复' },
  { id: 23, label: 'O₂ diffusivity (298 K) [#23]*', source: 'CoREMOF', hitRateApprox: 79.5, rfR2Approx: 0.73, note: '原图与 #22 同名重复' },
  { id: 24, label: 'CO₂ Henry coeff (298 K)', source: 'CoREMOF', hitRateApprox: 69.5, rfR2Approx: 0.72 },
  { id: 25, label: 'Bandgap', source: 'QMOF', hitRateApprox: 78.5, rfR2Approx: 0.77 },
  { id: 26, label: 'CBM', source: 'QMOF', hitRateApprox: 85.5, rfR2Approx: 0.92 },
  { id: 27, label: 'VBM', source: 'QMOF', hitRateApprox: 86, rfR2Approx: 0.94 },
  { id: 28, label: 'Experimental density', source: 'Text-mined', hitRateApprox: 88.5, rfR2Approx: 0.90 },
  { id: 29, label: 'Thermal stability*', source: 'Text-mined', hitRateApprox: 74.5, rfR2Approx: 0.48, note: '原图拼写 “Thermal sability”' },
]

export const SOURCE_COLORS: Record<DatasetSource, string> = {
  PORMAKE: '#2563eb',
  hMOF: '#e11d48',
  CoREMOF: '#059669',
  QMOF: '#7c3aed',
  'Text-mined': '#d97706',
}

// Visually read (~) from Figure 4c (page 13)
export const FIG4C_VALIDITY = [
  { source: 'hMOF' as DatasetSource, mean: 92.5, ciLow: 91.5, ciHigh: 93.5, count: 16 },
  { source: 'PORMAKE' as DatasetSource, mean: 89, ciLow: 88, ciHigh: 90, count: 2 },
  { source: 'CoREMOF' as DatasetSource, mean: 79, ciLow: 69.5, ciHigh: 88, count: 6 },
  { source: 'QMOF' as DatasetSource, mean: 78.5, ciLow: 73, ciHigh: 84.5, count: 3 },
  { source: 'Text-mined' as DatasetSource, mean: 69, ciLow: 57, ciHigh: 81.5, count: 2 },
]

export const QMOF_BANDGAP_HEAD2HEAD = [
  { model: 'EGMOF', processed: '85%', validity: '73%', hitRate: '78%', note: { zh: '正文 p.14 · Table S14 引用', en: 'Main text p.14 · Table S14' } },
  { model: 'MOFDiff', processed: '<35% (丢弃 >65%)', validity: '29%', hitRate: '64%', note: { zh: '正文 p.14', en: 'Main text p.14' } },
  { model: 'MOFFUSION / GA', processed: 'N/A', validity: '—', hitRate: '—', note: { zh: '受 PORMAKE 表示限制无法运行', en: 'Incompatible with PORMAKE decomposition' } },
] as const

// Figure 6b (page 19): visually estimated (~) bar heights + exact text claim (+5.44%)
export const FIG6B_GUIDED_BARS = [
  { key: 'ga', label: { zh: 'GA 最佳基线', en: 'Baseline (GA Best)' }, hitApprox: 84, low: 76, high: 92, color: '#64748b' },
  { key: 'unguided', label: { zh: '无引导解码', en: 'Unguided' }, hitApprox: 88, low: 85.5, high: 91, color: '#94a3b8' },
  { key: 'distance', label: { zh: '等权距离引导', en: 'Distance (MSE)' }, hitApprox: 89.5, low: 87, high: 92.5, color: '#0d9488' },
  { key: 'weighted', label: { zh: '加权距离引导', en: 'Weighted (WMSE)' }, hitApprox: 93, low: 91.5, high: 94.5, color: '#2563eb' },
] as const

// Figure 7c/d/e (page 20): exact printed uptake values + visually read (~) weighted distance
export const FIG7_TRAJECTORY = [
  { step: 1000, uptake: 16.78, weightedDistApprox: 0.30, vfApprox: 0.18, saApprox: 950 },
  { step: 422, uptake: 22.25, weightedDistApprox: 0.31, vfApprox: 0.42, saApprox: 1680 },
  { step: 177, uptake: 34.71, weightedDistApprox: 0.22, vfApprox: 0.85, saApprox: 2200 },
  { step: 75, uptake: 28.14, weightedDistApprox: 0.115, vfApprox: 0.62, saApprox: 2450 },
  { step: 31, uptake: 26.65, weightedDistApprox: 0.115, vfApprox: 0.48, saApprox: 2300 },
  { step: 13, uptake: 25.31, weightedDistApprox: 0.13, vfApprox: 0.40, saApprox: 2520 },
  { step: 5, uptake: 28.65, weightedDistApprox: 0.025, vfApprox: 0.29, saApprox: 2680 },
  { step: 2, uptake: 28.65, weightedDistApprox: 0.025, vfApprox: 0.28, saApprox: 2710 },
  { step: 0, uptake: 28.65, weightedDistApprox: 0.025, vfApprox: 0.28, saApprox: 2700 },
] as const

// Figure 5c/d top labeled descriptors (EMD vs Feature Importance)
export const FIG5_REGIONS_H2 = [
  { name: 'Void Fraction', fi: 0.7, emd: 1.38, group: 'Global (Geometry)', region: 'Region 1' },
  { name: 'Surface Area', fi: 0.08, emd: 1.36, group: 'Global (Geometry)', region: 'Region 1' },
  { name: 'Geom. #3 (unlabeled)', fi: 0.0045, emd: 0.99, group: 'Global (Geometry)', region: 'Region 2' },
  { name: 'Geom. #4 (unlabeled)', fi: 0.0035, emd: 0.95, group: 'Global (Geometry)', region: 'Region 2' },
  { name: 'Geom. #5 (unlabeled)', fi: 0.003, emd: 0.93, group: 'Global (Geometry)', region: 'Region 2' },
  { name: 'Geom. #6 (unlabeled)', fi: 0.001, emd: 0.63, group: 'Global (Geometry)', region: 'Region 3' },
] as const

export const FIG5_REGIONS_BG = [
  { name: 'mc-chi-0-all', fi: 0.3, emd: 0.72, group: 'Local (Metal)', region: 'Region 1' },
  { name: 'mc-Z-0-all', fi: 0.1, emd: 0.61, group: 'Local (Metal)', region: 'Region 1' },
  { name: 'D_mc-chi-1-all', fi: 0.065, emd: 0.5, group: 'Local (Metal)', region: 'Region 1' },
  { name: 'Metal #4 (unlabeled)', fi: 0.007, emd: 0.52, group: 'Local (Metal)', region: 'Region 2' },
  { name: 'Metal #5 (unlabeled)', fi: 0.0035, emd: 0.45, group: 'Local (Metal)', region: 'Region 2' },
] as const

export interface AuditRow {
  tag: '原文' | '图读近似' | '审读推导' | '不可核实'
  item: Record<Lang, string>
  value: Record<Lang, string>
  note: Record<Lang, string>
}

export const PROVENANCE_AUDIT_ROWS: AuditRow[] = [
  {
    tag: '原文',
    item: { zh: '描述符与词表总量', en: 'Descriptor & Vocab Totals' },
    value: { zh: '183 维 (补 1→184)；1,885 tokens', en: '183 D (pad→184); 1,885 tokens' },
    note: { zh: '176+7=183；1286+11+534+20+30+4=1885 精确闭合（p.22–23）', en: '176+7=183; 1286+11+534+20+30+4=1885 exact sum (pp.22–23)' },
  },
  {
    tag: '原文',
    item: { zh: 'H₂ 无条件生成统计', en: 'H₂ Unconditional Stats' },
    value: { zh: '生成 17.36 ± 7.49 g/L vs 训练 15.87 ± 7.49 g/L', en: 'Gen 17.36 ± 7.49 vs Train 15.87 ± 7.49 g/L' },
    note: { zh: '平均目标偏差约 2.93 g/L，训练集范围 0–37.77 g/L（p.8）', en: 'Mean target deviation ~2.93 g/L; train range 0–37.77 g/L (p.8)' },
  },
  {
    tag: '原文',
    item: { zh: '新发现有机积木与可合成性', en: 'Novel Organic Building Blocks' },
    value: { zh: '20 节点 / 63 边 · SCScore < 4 · 120 个双检通过结构', en: '20 nodes / 63 edges · SCScore < 4 · 120 passing MOFs' },
    note: { zh: '经 MOFChecker + MOSAEC 联合校验（p.12, p.15）', en: 'Validated jointly by MOFChecker + MOSAEC (pp.12, 15)' },
  },
  {
    tag: '审读推导',
    item: { zh: 'GA 基线“39% / 29%”表述冲突', en: 'GA “39% / 29%” Text vs Plot' },
    value: { zh: '正文 p.10 误作绝对值；Fig. 3 实为 ~64–71% / ~51–84.5%', en: 'p.10 text says 39%/29%; Fig. 3 plots GA ~64–71% / ~51–84.5%' },
    note: { zh: '摘要写“提升最高达 39% 与 29%”，正文疑似漏写 “improvement / delta” 导致歧义', en: 'Abstract says “improvements of up to 39% / 29%”; p.10 likely misstates delta as absolute score' },
  },
  {
    tag: '图读近似',
    item: { zh: 'Fig. 4a 重复标签', en: 'Fig. 4a Duplicate Label' },
    value: { zh: '#22 (~71%) 与 #23 (~79.5%) 均标 “O2 diffusivity (298K)”', en: '#22 (~71%) & #23 (~79.5%) both labeled “O2 diffusivity (298K)”' },
    note: { zh: '缺 SI Table S11/S12，无法确定哪一根实为 O₂ uptake 或其他性质', en: 'Without SI Table S11/S12, exact identity of #22 vs #23 cannot be resolved' },
  },
  {
    tag: '审读推导',
    item: { zh: 'Fig. 7d “MAE” 口径核查', en: 'Fig. 7d “MAE” Metric Check' },
    value: { zh: '柱高逐一等于 |30.00 − ŷₜ|（单样本绝对误差）', en: 'Bars match |30.00 − ŷₜ| exactly (single-sample abs error)' },
    note: { zh: '13.22, 7.75, 4.71, 1.86, 3.35, 4.69, 1.35×3；若为多样本平均应在图注说明', en: '13.22, 7.75, 4.71, 1.86, 3.35, 4.69, 1.35×3 from panel (c)' },
  },
  {
    tag: '不可核实',
    item: { zh: 'SI 超参、精确表值与硬件基准', en: 'SI Hyperparams, Tables & GPU' },
    value: { zh: 'Tables S1–S17 / Notes S1–S10 未随主 PDF 提供', en: 'Tables S1–S17 / Notes S1–S10 external to arXiv PDF' },
    note: { zh: '含 1D U-Net 层数/通道数、学习率、训练 GPU 型号、全量 Table S12 与 MOF2Desc 结构细节', en: 'Includes U-Net widths, LR, GPU hardware, exact Table S12, and MOF2Desc architecture' },
  },
]
