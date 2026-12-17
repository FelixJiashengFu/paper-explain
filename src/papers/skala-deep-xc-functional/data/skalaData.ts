import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface SkalaMetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  codeUrl: string
  azureUrl: string
  contactEmail: string
}

export const SKALA_META: SkalaMetaExtended = {
  slug: 'skala-deep-xc-functional',
  category: 'quantum-chemistry',
  categoryLabel: {
    zh: '量子化学与机器学习泛函',
    en: 'Quantum Chemistry & Deep XC Functionals',
  },
  categoryShortLabel: {
    zh: '量子化学 ML',
    en: 'Quantum Chem ML',
  },
  badge: 'arXiv',
  date: '2026-04-21',
  addedAt: '2026-12-17T00:15:00Z',
  venue: 'arXiv:2506.14665v6 · Microsoft Research AI for Science',
  license: 'arXiv Preprint · Code MIT',
  doi: 'arXiv:2506.14665v6',
  doiUrl: 'https://arxiv.org/abs/2506.14665',
  codeUrl: 'https://github.com/microsoft/skala',
  azureUrl: 'https://ai.azure.com/catalog/models/Skala',
  contactEmail: '{pgorigiorgi,rvandenberg,jan.hermann}@microsoft.com',
  title: {
    zh: 'Skala：以深度学习实现高精度与可扩展的交换关联泛函',
    en: 'Skala: Accurate and Scalable Exchange-Correlation Functional with Deep Learning',
  },
  subtitle: {
    zh: '仅输入 O(N³) 半局域 meta-GGA 网格特征，通过原子中心粗粒化点与等变对称缩并直接从 40.9 万高精波函数能量差中学习非局域交换关联作用，以半局域 DFT 成本超越顶级杂化泛函',
    en: 'Taking only O(N³) semi-local meta-GGA grid features, Skala learns non-local exchange-correlation via atom-centered coarse points and symmetric contraction from ~409k CCSD(T)/CBS energy differences—surpassing leading hybrid functionals at semi-local DFT cost.',
  },
  originalTitle: 'Accurate and scalable exchange-correlation with deep learning',
  authors:
    'Giulia Luise†, Chin-Wei Huang†, Thijs Vogels†, Derk P. Kooi†, Sebastian Ehlert†, …, Christopher M. Bishop, Jan Hermann*, Rianne van den Berg*, Paola Gori-Giorgi* (28 authors)',
  affiliation: {
    zh: '微软研究院科学智能中心（MSR AI4Science）· 新英格兰大学 · Microsoft Quantum',
    en: 'Microsoft Research AI for Science · Univ. of New England · Microsoft Quantum',
  },
  summary: {
    zh: '传统 DFT 泛函沿着 Jacob 阶梯从半局域 O(N³) 攀升至杂化 O(N⁴) 与双杂化 O(N⁵)，长期受制于精度–算力权衡。Skala-1.1 仅使用 7 个半局域 meta-GGA 特征（385,217 个参数），通过“细网格→原子中心粗粒化点（ℓ≤3 球谐 × 16 径向基，ν=3 对称缩并）→细网格”的轻量非局域模块打破这一权衡。经 409,424 条 W1-F12/W1w 级别反应能差与两阶段（固定 B3LYP 密度预训练 + 在线 SCF 微调）训练后，Skala-1.1 在 GMTKN55 上取得 2.80 kcal/mol 的 WTMAD-2（55 个子集中 32 项第一，优于 ωB97M-V 的 3.23）、W4-17 单参考子集达到化学精度（0.92 kcal/mol MAE）、偶极矩 RMSE 降至 4.43%，且 A100 GPU 上仅比 r²SCAN 慢 30% 以内，同时在数据规模扩大后自发涌现 Tc > 0 精确物理约束。',
    en: 'Traditional DFT climbs Jacob’s ladder from O(N³) semi-local rungs to O(N⁴) hybrids and O(N⁵) double hybrids, enforcing a rigid accuracy–cost trade-off. Skala-1.1 (385,217 total parameters) takes only 7 semi-local meta-GGA grid features and learns non-local physics through atom-centered coarse points (ℓ ≤ 3 spherical harmonics × 16 radial basis functions, ν = 3 symmetric contraction). Trained on 409,424 CCSD(T)/CBS-level energy differences with a two-stage protocol (fixed B3LYP-density pre-training + on-the-fly SCF fine-tuning), Skala-1.1 reaches 2.80 kcal/mol WTMAD-2 on GMTKN55 (#1 on 32/55 subsets, outperforming ωB97M-V at 3.23), hits chemical accuracy (0.92 kcal/mol MAE) on single-reference W4-17, lowers dipole RMSE to 4.43%, runs within 30% of r²SCAN on an A100 GPU, and emergently satisfies Tc > 0 positivity as data scales.',
  },
  highlights: {
    zh: [
      '实验室 1 · 非局域算子与精确约束：Eq. (18) 16 尺度径向基、Theorem 1 SO(3) 旋转不变性实时校验，以及 Eqs. (39)–(45) 均匀坐标缩放与 Tc > 0 涌现对比',
      '实验室 2 · 两阶段训练与 REL 自适应采样：包络定理（Eq. 36）跳过 SCF 反向传播、Eqs. (32)–(33) 相对超额损失采样权重演化与 Eq. (34) Muon–Adam 学习率曲线',
      '全量基准可交互浏览器：GMTKN55 全 55 个子集（Table 1）、W4-17、9 个 Holdout 分布、Grimme 非局域交换“温度计”（53.7%）、S_N2 能垒、偶极矩、几何优化（Wiggle150）与过渡金属迁移',
      'GPU/CPU 实测标度（GauXC + sn-LinK）、4 级 SCF 重试协议（Table 3–4）、Grassmannian 轨道梯度下降回退与 Table 6 极端差异案例审读',
    ],
    en: [
      'Lab 1 · Non-local kernel & exact constraints: Eq. (18) 16-scale radial basis, live Theorem 1 SO(3) rotation-invariance verifier, and Eqs. (39)–(45) uniform coordinate scaling with emergent Tc > 0',
      'Lab 2 · Two-stage training & REL adaptive sampling: envelope theorem (Eq. 36) avoiding SCF backprop, Eqs. (32)–(33) relative excess loss reweighting, and Eq. (34) Muon–Adam schedule',
      'Interactive benchmark explorer: all 55 GMTKN55 subsets (Table 1), W4-17, 9 holdout splits, Grimme non-local exchange “thermometer” (53.7%), S_N2 barriers, dipoles, geometries (Wiggle150), and transition metals',
      'GPU/CPU scaling (GauXC + sn-LinK), 4-stage SCF retry protocol (Tables 3–4), Grassmannian orbital gradient-descent fallback, and Table 6 extreme error audit',
    ],
  },
  metrics: [
    {
      value: { zh: '2.80 kcal/mol', en: '2.80 kcal/mol' },
      label: { zh: 'GMTKN55 WTMAD-2（32/55 第一）', en: 'GMTKN55 WTMAD-2 (#1 on 32/55)' },
    },
    {
      value: { zh: '0.92 kcal/mol', en: '0.92 kcal/mol' },
      label: { zh: 'W4-17 单参考 MAE（183/200）', en: 'W4-17 single-ref MAE (183/200)' },
    },
    {
      value: { zh: '4.43%', en: '4.43%' },
      label: { zh: '151 体系偶极矩 RMSE', en: 'Dipole RMSE (151 structures)' },
    },
    {
      value: { zh: '385,217 参数', en: '385,217 params' },
      label: { zh: 'GPU 耗时 ≤ r²SCAN +30%', en: 'GPU within +30% of r²SCAN' },
    },
  ],
}

export const SKALA_BIBTEX = `@misc{luise2026skala,
  title={Accurate and scalable exchange-correlation with deep learning},
  author={Luise, Giulia and Huang, Chin-Wei and Vogels, Thijs and Kooi, Derk P. and Ehlert, Sebastian and Lanius, Stephanie and Giesbertz, Klaas J. H. and Karton, Amir and Gunceler, Deniz and Battaglia, Stefano and Simm, Gregor N. C. and Szab\\'o, P. Bern\\'at and Stanley, Megan and Bruinsma, Wessel P. and Huang, Lin and Wei, Xinran and Garrido Torres, Jos\\'e and Katbashev, Abylay and Chavez Zavaleta, Rodrigo and M\\'at\\'e, B\\'alint and Kaba, S\\'ekou-Oumar and Sordillo, Roberto and Chen, Yingrong and Williams-Young, David B. and Bishop, Christopher M. and Hermann, Jan and van den Berg, Rianne and Gori-Giorgi, Paola},
  year={2026},
  eprint={2506.14665},
  archivePrefix={arXiv},
  primaryClass={physics.chem-ph},
  url={https://arxiv.org/abs/2506.14665}
}`

export const SKALA_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'skala-hero', label: { zh: '01 · 概览与范式突破', en: '01 · Overview & Shift' } },
  { id: 'skala-architecture', label: { zh: '02 · 神经网络架构与约束', en: '02 · Architecture & Constraints' } },
  { id: 'skala-nonlocal-lab', label: { zh: '03 · 非局域核与缩放实验室', en: '03 · Non-Local & Scaling Lab' } },
  { id: 'skala-training-lab', label: { zh: '04 · 两阶段训练与数据实验室', en: '04 · Training & Data Lab' } },
  { id: 'skala-benchmarks', label: { zh: '05 · 全量基准核验（55 子集）', en: '05 · Benchmarks (GMTKN55+)' } },
  { id: 'skala-scaling', label: { zh: '06 · 计算标度、GauXC 与 SCF', en: '06 · Scaling, GauXC & SCF' } },
  { id: 'skala-endmatter', label: { zh: '07 · 极端案例、局限与溯源', en: '07 · Limits & Provenance' } },
]

export const HERO_KPIS: ReadonlyArray<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '2.80 kcal/mol',
    label: { zh: 'GMTKN55 WTMAD-2', en: 'GMTKN55 WTMAD-2' },
    note: { zh: '55 子集中 32 项第一，优于 ωB97M-V (3.23)', en: 'Best on 32/55 subsets; beats ωB97M-V (3.23)' },
  },
  {
    value: '0.92 kcal/mol',
    label: { zh: 'W4-17 单参考 MAE', en: 'W4-17 single-ref MAE' },
    note: { zh: '183/200 单参考达化学精度 (<1)；全集 1.23', en: 'Chemical accuracy on 183/200; 1.23 overall' },
  },
  {
    value: '4.43%',
    label: { zh: '偶极矩正则化 RMSE', en: 'Dipole regularized RMSE' },
    note: { zh: '151 体系；优于 ωB97X-V (5.18%) 与 B3LYP (7.09%)', en: '151 structures; beats ωB97X-V (5.18%) & B3LYP' },
  },
  {
    value: '385,217',
    label: { zh: '总参数量（轻量非局域）', en: 'Total parameters' },
    note: { zh: '局域 331,265 + 非局域 53,952；A100 仅慢于 r²SCAN ≤30%', en: '331,265 local + 53,952 non-local; ≤+30% vs r²SCAN on A100' },
  },
]

export const HERO_COMPARISON: ReadonlyArray<{
  badge: Record<Lang, string>
  accent: string
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
}> = [
  {
    badge: { zh: '历史困局 · Jacob 阶梯', en: 'Legacy Bottleneck · Jacob’s Ladder' },
    accent:
      'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '爬阶梯换非局域：精度绑死在 O(N⁴)–O(N⁵)',
      en: 'Climbing the ladder ties accuracy to O(N⁴)–O(N⁵)',
    },
    verdict: {
      zh: '传统 LDA / GGA / meta-GGA 保持 O(N³)，但缺乏非局域性；要逼近化学精度必须引入精确交换（杂化 O(N⁴)）或 MP2 相关（双杂化 O(N⁵)）。',
      en: 'LDA/GGA/meta-GGA stay O(N³) yet miss non-locality; reaching high accuracy traditionally forced Hartree–Fock exchange (O(N⁴)) or MP2 correlation (O(N⁵)).',
    },
    points: {
      zh: [
        '最优全局/范围分离杂化泛函 ωB97M-V 在 GMTKN55 上 WTMAD-2 为 3.23 kcal/mol',
        '最佳 meta-GGA（B97M-V 5.56 / r²SCAN 7.25）仍明显落后于杂化梯级',
        '传统“DFT 动物园”不断累积静态泛函，缺乏随数据扩展的系统可改进机制',
      ],
      en: [
        'Top range-separated hybrid ωB97M-V reaches 3.23 kcal/mol WTMAD-2 on GMTKN55',
        'Leading semi-local meta-GGAs (B97M-V 5.56 / r²SCAN 7.25) lag clearly behind hybrids',
        'The static DFT “zoo” accumulates approximations without systematic data-driven scaling',
      ],
    },
  },
  {
    badge: { zh: '架构突破 · Skala-1.1', en: 'Architectural Shift · Skala-1.1' },
    accent:
      'border-blue-600/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    title: {
      zh: '粗粒化消息传递：零 HF 交换学出 53.7% 等效非局域性',
      en: 'Coarse-point message passing learns 53.7% effective non-local exchange',
    },
    verdict: {
      zh: '只读 7 个半局域 meta-GGA 特征，利用原子中心粗粒化点作为“多极矩中继站”，在 ℓ≤3 等变通道与 ν=3 对称缩并中完成 4-体非局域耦合。',
      en: 'Reads only 7 semi-local meta-GGA inputs, routing messages through atom-centered coarse points (ℓ ≤ 3 equivariant tensors, ν = 3 symmetric contraction) for 4-body non-locality.',
    },
    points: {
      zh: [
        '消融实验（Fig. 2a）：加入仅 53,952 参数的非局域分支使 Diet GMTKN55 误差骤降约 50%',
        'Grimme 分子温度计测得等效非局域交换 53.7%（接近 60% CCSD(T) 参考）',
        '固定 D3(BJ)（B3LYP 参数）处理极长程色散，神经网络专注中短程非局域量子效应',
      ],
      en: [
        'Model ablation (Fig. 2a): adding the 53,952-param non-local branch cuts Diet GMTKN55 error by ~50%',
        'Grimme molecular thermometer measures 53.7% effective non-local exchange (vs 60% CCSD(T) ref)',
        'Fixed D3(BJ) (B3LYP params) handles very long-range dispersion while NN learns shorter-range non-locality',
      ],
    },
  },
  {
    badge: { zh: '数据与规律 · 涌现物理', en: 'Data & Scaling · Emergent Physics' },
    accent:
      'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '40.9 万高精反应能差驱动：精度与物理约束随数据涌现',
      en: '409k CCSD(T)/CBS labels drive both accuracy and emergent exact constraints',
    },
    verdict: {
      zh: '以 MSR-ACC（~39.5 万 W1-F12/W1w）+ 公开高精集（~8 万）脱漏后约 40.9 万标签训练，不硬编码 Tc>0 等复杂约束，却在全量训练后自发涌现。',
      en: 'Trained on 409,424 de-leaked W1-F12/W1w & public labels; minimal hard constraints (Lieb–Oxford, spin symmetry, size consistency), yet Tc > 0 emerges spontaneously at scale.',
    },
    points: {
      zh: [
        '数据消融（Fig. 2a）：Set A → A+B → A+B+C 误差与多随机种子方差同步下降',
        '仅用 TAE25 训练时动能相关 Tc 严重违背正性；全量训练后跨元素一致为正',
        '两阶段 SCF 微调使能量与 SCF 电子密度同步变好，避免误差抵消假象',
      ],
      en: [
        'Data ablation (Fig. 2a): Set A → A+B → A+B+C monotonically lowers both mean WTMAD-2 and seed variance',
        'Trained on TAE25 alone, kinetic correlation Tc violates positivity; full dataset restores Tc > 0',
        '2-stage SCF fine-tuning improves both energies and dipole densities together without error compensation',
      ],
    },
  },
]

export interface FunctionalSummary {
  key: 'revPBE' | 'r2SCAN' | 'B97M_V' | 'Skala_1_1' | 'B3LYP' | 'M06_2X' | 'wB97X_V' | 'wB97M_V'
  label: string
  rung: 'GGA' | 'meta-GGA' | 'Hybrid'
  dispersion: string
  wtmad2: number
  gold: number
  silver: number
  bronze: number
}

export const FUNCTIONAL_SUMMARIES: readonly FunctionalSummary[] = [
  { key: 'revPBE', label: 'revPBE', rung: 'GGA', dispersion: 'D3(BJ)', wtmad2: 8.35, gold: 0, silver: 0, bronze: 1 },
  { key: 'r2SCAN', label: 'r²SCAN', rung: 'meta-GGA', dispersion: 'D3(BJ)', wtmad2: 7.25, gold: 1, silver: 2, bronze: 5 },
  { key: 'B97M_V', label: 'B97M-V', rung: 'meta-GGA', dispersion: 'VV10', wtmad2: 5.56, gold: 4, silver: 4, bronze: 9 },
  { key: 'Skala_1_1', label: 'Skala-1.1', rung: 'meta-GGA', dispersion: 'D3(BJ)', wtmad2: 2.8, gold: 32, silver: 6, bronze: 4 },
  { key: 'B3LYP', label: 'B3LYP', rung: 'Hybrid', dispersion: 'D3(BJ)', wtmad2: 6.38, gold: 3, silver: 3, bronze: 2 },
  { key: 'M06_2X', label: 'M06-2X', rung: 'Hybrid', dispersion: 'D3(0)', wtmad2: 4.83, gold: 3, silver: 10, bronze: 9 },
  { key: 'wB97X_V', label: 'ωB97X-V', rung: 'Hybrid', dispersion: 'VV10', wtmad2: 3.96, gold: 6, silver: 8, bronze: 14 },
  { key: 'wB97M_V', label: 'ωB97M-V', rung: 'Hybrid', dispersion: 'VV10', wtmad2: 3.23, gold: 6, silver: 22, bronze: 11 },
]

export type GmtknCategory = 'basic' | 'reaction' | 'barrier' | 'inter-nci' | 'intra-nci'

export interface GmtknSubsetRow {
  code: string
  category: GmtknCategory
  desc: Record<Lang, string>
  revPBE: number
  r2SCAN: number
  B97M_V: number
  Skala_1_1: number
  B3LYP: number
  M06_2X: number
  wB97X_V: number
  wB97M_V: number
}

// Verbatim Table 1 (p. 6): GMTKN55 unweighted MAE breakdown (kcal/mol) across all 55 subsets.
export const GMTKN55_SUBSETS: readonly GmtknSubsetRow[] = [
  // Basic properties (18)
  { code: 'AL2X6', category: 'basic', desc: { zh: 'AlX₃ 化合物二聚能', en: 'Dimerization energies of AlX₃ compounds' }, revPBE: 2.07, r2SCAN: 1.71, B97M_V: 1.53, Skala_1_1: 0.32, B3LYP: 2.72, M06_2X: 0.9, wB97X_V: 1.2, wB97M_V: 1.29 },
  { code: 'ALK8', category: 'basic', desc: { zh: '碱金属化合物解离与其他反应', en: 'Dissociation and other reactions of alkaline compounds' }, revPBE: 3.62, r2SCAN: 3.48, B97M_V: 2.63, Skala_1_1: 3.07, B3LYP: 2.46, M06_2X: 2.34, wB97X_V: 0.92, wB97M_V: 2.48 },
  { code: 'ALKBDE10', category: 'basic', desc: { zh: '第 1、2 族双原子分子解离能', en: 'Dissociation energies in group-1 and -2 diatomics' }, revPBE: 5.16, r2SCAN: 5.07, B97M_V: 4.12, Skala_1_1: 3.79, B3LYP: 4.39, M06_2X: 4.8, wB97X_V: 4.05, wB97M_V: 3.74 },
  { code: 'BH76RC', category: 'basic', desc: { zh: 'BH76 反应集的反应能', en: 'Reaction energies of the BH76 set' }, revPBE: 2.8, r2SCAN: 2.97, B97M_V: 2.02, Skala_1_1: 0.6, B3LYP: 1.98, M06_2X: 0.94, wB97X_V: 1.51, wB97M_V: 0.87 },
  { code: 'DC13', category: 'basic', desc: { zh: 'DFT 困难案例 13 项', en: '13 difficult cases for DFT methods' }, revPBE: 8.46, r2SCAN: 7.88, B97M_V: 5.2, Skala_1_1: 2.2, B3LYP: 10.58, M06_2X: 7.49, wB97X_V: 6.52, wB97M_V: 5.4 },
  { code: 'DIPCS10', category: 'basic', desc: { zh: '闭壳层体系双电离势', en: 'Double-ionization potentials of closed-shell systems' }, revPBE: 4.77, r2SCAN: 5.12, B97M_V: 4.52, Skala_1_1: 2.07, B3LYP: 4.68, M06_2X: 3.11, wB97X_V: 4.05, wB97M_V: 5.2 },
  { code: 'FH51', category: 'basic', desc: { zh: '多种有机/无机体系反应能', en: 'Reaction energies in various (in-)organic systems' }, revPBE: 3.33, r2SCAN: 2.19, B97M_V: 2.27, Skala_1_1: 0.48, B3LYP: 2.6, M06_2X: 1.19, wB97X_V: 2.32, wB97M_V: 1.06 },
  { code: 'G21EA', category: 'basic', desc: { zh: '绝热电子亲和能', en: 'Adiabatic electron affinities' }, revPBE: 2.84, r2SCAN: 3.59, B97M_V: 3.09, Skala_1_1: 1.11, B3LYP: 1.99, M06_2X: 1.86, wB97X_V: 1.93, wB97M_V: 1.44 },
  { code: 'G21IP', category: 'basic', desc: { zh: '绝热电离势', en: 'Adiabatic ionization potentials' }, revPBE: 4.19, r2SCAN: 4.69, B97M_V: 3.02, Skala_1_1: 2.0, B3LYP: 3.55, M06_2X: 2.63, wB97X_V: 3.04, wB97M_V: 2.88 },
  { code: 'G2RC', category: 'basic', desc: { zh: 'G2/97 精选反应能', en: 'Reaction energies of selected G2/97 systems' }, revPBE: 6.15, r2SCAN: 5.69, B97M_V: 4.6, Skala_1_1: 0.85, B3LYP: 2.73, M06_2X: 1.94, wB97X_V: 3.93, wB97M_V: 1.99 },
  { code: 'HEAVYSB11', category: 'basic', desc: { zh: '重元素化合物解离能', en: 'Dissociation energies in heavy-element compounds' }, revPBE: 2.79, r2SCAN: 3.07, B97M_V: 2.17, Skala_1_1: 0.89, B3LYP: 3.37, M06_2X: 8.21, wB97X_V: 1.46, wB97M_V: 2.7 },
  { code: 'NBPRC', category: 'basic', desc: { zh: '三氢化物低聚物反应', en: 'Reactions involving trihydride oligomers' }, revPBE: 1.98, r2SCAN: 1.61, B97M_V: 1.76, Skala_1_1: 0.86, B3LYP: 2.01, M06_2X: 0.94, wB97X_V: 1.45, wB97M_V: 0.91 },
  { code: 'PA26', category: 'basic', desc: { zh: '绝热质子亲和能（含氨基酸）', en: 'Adiabatic proton affinities (incl. amino acids)' }, revPBE: 4.7, r2SCAN: 2.63, B97M_V: 3.32, Skala_1_1: 0.92, B3LYP: 2.86, M06_2X: 1.22, wB97X_V: 2.62, wB97M_V: 1.4 },
  { code: 'RC21', category: 'basic', desc: { zh: '自由基阳离子裂解与重排', en: 'Fragmentations and rearrangements in radical cations' }, revPBE: 4.85, r2SCAN: 5.11, B97M_V: 3.51, Skala_1_1: 2.13, B3LYP: 2.53, M06_2X: 1.63, wB97X_V: 3.53, wB97M_V: 1.86 },
  { code: 'SIE4x4', category: 'basic', desc: { zh: '自相互作用误差相关问题', en: 'Self-interaction-error related problems' }, revPBE: 23.42, r2SCAN: 18.17, B97M_V: 16.27, Skala_1_1: 12.68, B3LYP: 18.05, M06_2X: 8.67, wB97X_V: 11.48, wB97M_V: 10.75 },
  { code: 'TAUT15', category: 'basic', desc: { zh: '互变异构体相对能量', en: 'Relative energies in tautomers' }, revPBE: 1.55, r2SCAN: 1.57, B97M_V: 0.89, Skala_1_1: 0.32, B3LYP: 1.16, M06_2X: 0.76, wB97X_V: 0.72, wB97M_V: 0.33 },
  { code: 'W4-11', category: 'basic', desc: { zh: '总原子化能', en: 'Total atomization energies' }, revPBE: 7.56, r2SCAN: 3.88, B97M_V: 2.87, Skala_1_1: 1.5, B3LYP: 3.21, M06_2X: 3.02, wB97X_V: 2.82, wB97M_V: 2.08 },
  { code: 'YBDE18', category: 'basic', desc: { zh: 'AlX₃ 化合物键解离能', en: 'Bond-dissociation energies of AlX₃ compounds' }, revPBE: 4.42, r2SCAN: 3.26, B97M_V: 4.37, Skala_1_1: 0.85, B3LYP: 4.72, M06_2X: 2.42, wB97X_V: 2.01, wB97M_V: 2.9 },
  // Reaction energies (9)
  { code: 'BSR36', category: 'reaction', desc: { zh: '饱和烃键分离反应', en: 'Bond-separation reactions of saturated hydrocarbons' }, revPBE: 1.79, r2SCAN: 0.45, B97M_V: 0.22, Skala_1_1: 0.99, B3LYP: 3.38, M06_2X: 2.48, wB97X_V: 2.01, wB97M_V: 0.46 },
  { code: 'C60ISO', category: 'reaction', desc: { zh: 'C₆₀ 异构体相对能量', en: 'Relative energies between C₆₀ isomers' }, revPBE: 9.85, r2SCAN: 5.32, B97M_V: 4.85, Skala_1_1: 8.16, B3LYP: 2.4, M06_2X: 7.86, wB97X_V: 13.7, wB97M_V: 11.85 },
  { code: 'CDIE20', category: 'reaction', desc: { zh: '环状体系双键异构化能', en: 'Double-bond isomerization energies in cyclic systems' }, revPBE: 1.49, r2SCAN: 1.59, B97M_V: 1.62, Skala_1_1: 0.19, B3LYP: 0.99, M06_2X: 0.54, wB97X_V: 0.62, wB97M_V: 0.59 },
  { code: 'DARC', category: 'reaction', desc: { zh: 'Diels-Alder 反应能', en: 'Reaction energies of Diels-Alder reactions' }, revPBE: 3.69, r2SCAN: 2.65, B97M_V: 3.5, Skala_1_1: 0.4, B3LYP: 8.01, M06_2X: 2.16, wB97X_V: 4.33, wB97M_V: 0.75 },
  { code: 'ISO34', category: 'reaction', desc: { zh: '中等大小有机分子异构化能', en: 'Isomerization energies of medium-sized organic molecules' }, revPBE: 1.5, r2SCAN: 1.29, B97M_V: 1.46, Skala_1_1: 0.22, B3LYP: 1.78, M06_2X: 1.23, wB97X_V: 1.17, wB97M_V: 0.62 },
  { code: 'ISOL24', category: 'reaction', desc: { zh: '大有机分子异构化能', en: 'Isomerization energies of large organic molecules' }, revPBE: 4.58, r2SCAN: 4.02, B97M_V: 4.09, Skala_1_1: 1.18, B3LYP: 5.8, M06_2X: 2.73, wB97X_V: 2.98, wB97M_V: 1.62 },
  { code: 'MB16-43', category: 'reaction', desc: { zh: '人工“无心”分子分解能', en: 'Decomposition energies of artificial molecules' }, revPBE: 27.03, r2SCAN: 14.69, B97M_V: 35.97, Skala_1_1: 2.57, B3LYP: 25.28, M06_2X: 15.58, wB97X_V: 33.06, wB97M_V: 14.52 },
  { code: 'PArel', category: 'reaction', desc: { zh: '质子化异构体相对能量', en: 'Relative energies in protonated isomers' }, revPBE: 1.53, r2SCAN: 1.55, B97M_V: 1.36, Skala_1_1: 0.51, B3LYP: 1.17, M06_2X: 0.97, wB97X_V: 0.63, wB97M_V: 0.59 },
  { code: 'RSE43', category: 'reaction', desc: { zh: '自由基稳定化能', en: 'Radical-stabilization energies' }, revPBE: 2.32, r2SCAN: 1.52, B97M_V: 2.11, Skala_1_1: 0.37, B3LYP: 1.72, M06_2X: 0.63, wB97X_V: 0.98, wB97M_V: 0.77 },
  // Barrier heights (7)
  { code: 'BH76', category: 'barrier', desc: { zh: '各类反应势垒高度', en: 'Barrier heights of various reaction types' }, revPBE: 7.84, r2SCAN: 7.01, B97M_V: 4.15, Skala_1_1: 1.75, B3LYP: 5.1, M06_2X: 1.22, wB97X_V: 1.69, wB97M_V: 1.33 },
  { code: 'BHDIV10', category: 'barrier', desc: { zh: '多样化反应势垒高度', en: 'Diverse reaction barrier heights' }, revPBE: 7.81, r2SCAN: 6.12, B97M_V: 2.9, Skala_1_1: 0.53, B3LYP: 3.21, M06_2X: 1.02, wB97X_V: 0.87, wB97M_V: 1.28 },
  { code: 'BHPERI', category: 'barrier', desc: { zh: '周环反应势垒高度', en: 'Barrier heights of pericyclic reactions' }, revPBE: 6.27, r2SCAN: 4.73, B97M_V: 1.15, Skala_1_1: 1.51, B3LYP: 1.15, M06_2X: 1.35, wB97X_V: 2.09, wB97M_V: 1.13 },
  { code: 'BHROT27', category: 'barrier', desc: { zh: '单键旋转势垒高度', en: 'Barrier heights for rotation around single bonds' }, revPBE: 0.37, r2SCAN: 0.76, B97M_V: 0.69, Skala_1_1: 0.29, B3LYP: 0.41, M06_2X: 0.36, wB97X_V: 0.31, wB97M_V: 0.22 },
  { code: 'INV24', category: 'barrier', desc: { zh: '翻转/消旋化势垒高度', en: 'Inversion/racemization barrier heights' }, revPBE: 1.91, r2SCAN: 1.13, B97M_V: 1.22, Skala_1_1: 1.03, B3LYP: 1.02, M06_2X: 1.56, wB97X_V: 1.66, wB97M_V: 1.29 },
  { code: 'PX13', category: 'barrier', desc: { zh: 'H₂O、NH₃、HF 团簇质子交换势垒', en: 'Proton-exchange barrier in H₂O, NH₃, and HF clusters' }, revPBE: 8.75, r2SCAN: 8.95, B97M_V: 1.09, Skala_1_1: 1.06, B3LYP: 4.34, M06_2X: 5.32, wB97X_V: 2.54, wB97M_V: 1.88 },
  { code: 'WCPT18', category: 'barrier', desc: { zh: '水催化/无催化质子转移势垒', en: 'Proton-transfer barriers with water or no catalyst' }, revPBE: 7.25, r2SCAN: 6.18, B97M_V: 1.49, Skala_1_1: 0.41, B3LYP: 2.3, M06_2X: 1.9, wB97X_V: 1.73, wB97M_V: 1.41 },
  // Intermolecular NCIs (12)
  { code: 'ADIM6', category: 'inter-nci', desc: { zh: '正构烷烃二聚体相互作用能', en: 'Interaction energies of n-alkane dimers' }, revPBE: 0.22, r2SCAN: 0.14, B97M_V: 0.14, Skala_1_1: 0.08, B3LYP: 0.12, M06_2X: 0.29, wB97X_V: 0.12, wB97M_V: 0.11 },
  { code: 'AHB21', category: 'inter-nci', desc: { zh: '阴离子–中性分子二聚体作用能', en: 'Interaction energies in anion-neutral dimers' }, revPBE: 1.07, r2SCAN: 1.23, B97M_V: 0.47, Skala_1_1: 0.41, B3LYP: 0.3, M06_2X: 0.94, wB97X_V: 0.34, wB97M_V: 0.28 },
  { code: 'CARBHB12', category: 'inter-nci', desc: { zh: '卡宾类似物氢键复合物', en: 'Hydrogen-bonded complexes of carbene analogs' }, revPBE: 1.12, r2SCAN: 1.21, B97M_V: 0.3, Skala_1_1: 0.4, B3LYP: 0.9, M06_2X: 0.26, wB97X_V: 0.35, wB97M_V: 0.2 },
  { code: 'CHB6', category: 'inter-nci', desc: { zh: '阳离子–中性分子二聚体作用能', en: 'Interaction energies in cation-neutral dimers' }, revPBE: 0.87, r2SCAN: 0.4, B97M_V: 0.8, Skala_1_1: 1.29, B3LYP: 1.42, M06_2X: 1.45, wB97X_V: 0.86, wB97M_V: 0.96 },
  { code: 'HAL59', category: 'inter-nci', desc: { zh: '卤代二聚体结合能（含卤键）', en: 'Binding energies in halogenated dimers (incl. halogen bonds)' }, revPBE: 0.73, r2SCAN: 0.83, B97M_V: 0.47, Skala_1_1: 0.23, B3LYP: 0.58, M06_2X: 0.35, wB97X_V: 0.3, wB97M_V: 0.28 },
  { code: 'HEAVY28', category: 'inter-nci', desc: { zh: '重主族氢化物非共价作用能', en: 'Noncovalent interaction energies of heavy element hydrides' }, revPBE: 0.29, r2SCAN: 0.25, B97M_V: 0.23, Skala_1_1: 0.36, B3LYP: 0.34, M06_2X: 0.33, wB97X_V: 0.18, wB97M_V: 0.18 },
  { code: 'IL16', category: 'inter-nci', desc: { zh: '阴离子–阳离子二聚体作用能', en: 'Interaction energies in anion-cation dimers' }, revPBE: 0.87, r2SCAN: 0.57, B97M_V: 0.52, Skala_1_1: 0.57, B3LYP: 0.84, M06_2X: 0.53, wB97X_V: 1.05, wB97M_V: 0.94 },
  { code: 'PNICO23', category: 'inter-nci', desc: { zh: '氮族元素二聚体作用能', en: 'Interaction energies in pnictogen-containing dimers' }, revPBE: 0.88, r2SCAN: 0.86, B97M_V: 0.22, Skala_1_1: 0.19, B3LYP: 0.48, M06_2X: 0.29, wB97X_V: 0.18, wB97M_V: 0.26 },
  { code: 'RG18', category: 'inter-nci', desc: { zh: '稀有气体复合物作用能', en: 'Interaction energies in rare-gas complexes' }, revPBE: 0.09, r2SCAN: 0.16, B97M_V: 0.07, Skala_1_1: 0.1, B3LYP: 0.14, M06_2X: 0.24, wB97X_V: 0.1, wB97M_V: 0.08 },
  { code: 'S22', category: 'inter-nci', desc: { zh: '非共价二聚体结合能（22 对）', en: 'Binding energies of noncovalently bound dimers' }, revPBE: 0.43, r2SCAN: 0.3, B97M_V: 0.23, Skala_1_1: 0.14, B3LYP: 0.32, M06_2X: 0.35, wB97X_V: 0.21, wB97M_V: 0.24 },
  { code: 'S66', category: 'inter-nci', desc: { zh: '非共价二聚体结合能（66 对）', en: 'Binding energies of noncovalently bound dimers' }, revPBE: 0.28, r2SCAN: 0.31, B97M_V: 0.13, Skala_1_1: 0.07, B3LYP: 0.27, M06_2X: 0.24, wB97X_V: 0.12, wB97M_V: 0.14 },
  { code: 'WATER27', category: 'inter-nci', desc: { zh: '水团簇与水合质子/氢氧根结合能', en: 'Binding energies in (H₂O)ₙ, H⁺(H₂O)ₙ and OH⁻(H₂O)ₙ' }, revPBE: 3.37, r2SCAN: 7.27, B97M_V: 0.77, Skala_1_1: 1.25, B3LYP: 4.1, M06_2X: 3.83, wB97X_V: 1.56, wB97M_V: 1.1 },
  // Intramolecular NCIs (9)
  { code: 'ACONF', category: 'intra-nci', desc: { zh: '烷烃构象异构体相对能量', en: 'Relative energies of alkane conformers' }, revPBE: 0.1, r2SCAN: 0.15, B97M_V: 0.15, Skala_1_1: 0.07, B3LYP: 0.06, M06_2X: 0.24, wB97X_V: 0.02, wB97M_V: 0.06 },
  { code: 'AMINO20x4', category: 'intra-nci', desc: { zh: '氨基酸构象异构体相对能量', en: 'Relative energies in amino acid conformers' }, revPBE: 0.36, r2SCAN: 0.2, B97M_V: 0.23, Skala_1_1: 0.18, B3LYP: 0.21, M06_2X: 0.29, wB97X_V: 0.19, wB97M_V: 0.19 },
  { code: 'BUT14DIOL', category: 'intra-nci', desc: { zh: '1,4-丁二醇构象异构体相对能量', en: 'Relative energies in butane-1,4-diol conformers' }, revPBE: 0.31, r2SCAN: 0.25, B97M_V: 0.14, Skala_1_1: 0.06, B3LYP: 0.3, M06_2X: 0.13, wB97X_V: 0.04, wB97M_V: 0.05 },
  { code: 'ICONF', category: 'intra-nci', desc: { zh: '无机体系构象异构体相对能量', en: 'Relative energies in conformers of inorganic systems' }, revPBE: 0.32, r2SCAN: 0.3, B97M_V: 0.29, Skala_1_1: 0.18, B3LYP: 0.28, M06_2X: 0.31, wB97X_V: 0.25, wB97M_V: 0.15 },
  { code: 'IDISP', category: 'intra-nci', desc: { zh: '分子内色散相互作用', en: 'Intramolecular dispersion interactions' }, revPBE: 3.03, r2SCAN: 2.48, B97M_V: 3.18, Skala_1_1: 0.6, B3LYP: 3.59, M06_2X: 2.07, wB97X_V: 2.59, wB97M_V: 1.63 },
  { code: 'MCONF', category: 'intra-nci', desc: { zh: '褪黑素构象异构体相对能量', en: 'Relative energies in melatonin conformers' }, revPBE: 0.44, r2SCAN: 0.46, B97M_V: 0.34, Skala_1_1: 0.27, B3LYP: 0.22, M06_2X: 0.56, wB97X_V: 0.25, wB97M_V: 0.38 },
  { code: 'PCONF21', category: 'intra-nci', desc: { zh: '三肽与四肽构象异构体相对能量', en: 'Relative energies in tri- and tetrapeptide conformers' }, revPBE: 0.86, r2SCAN: 0.46, B97M_V: 0.82, Skala_1_1: 0.35, B3LYP: 0.52, M06_2X: 1.1, wB97X_V: 0.32, wB97M_V: 0.63 },
  { code: 'SCONF', category: 'intra-nci', desc: { zh: '糖类构象异构体相对能量', en: 'Relative energies of sugar conformers' }, revPBE: 0.54, r2SCAN: 0.54, B97M_V: 0.18, Skala_1_1: 0.09, B3LYP: 0.3, M06_2X: 0.27, wB97X_V: 0.15, wB97M_V: 0.17 },
  { code: 'UPU23', category: 'intra-nci', desc: { zh: 'RNA 骨架异构体相对能量', en: 'Relative energies between RNA-backbone conformers' }, revPBE: 0.48, r2SCAN: 0.39, B97M_V: 0.45, Skala_1_1: 0.35, B3LYP: 0.62, M06_2X: 0.52, wB97X_V: 0.54, wB97M_V: 0.46 },
]

export interface TrainingDatasetRow {
  group: 'MSR-ACC/' | 'Atomic/' | 'NCIAtlas/' | 'Public/'
  name: string
  full: number
  training: number
  pct: number
  cat: 'A' | 'B' | 'C'
  avgAbsE: number | null
  elements: string
  description: Record<Lang, string>
}

// Verbatim Extended Data Fig. 6 (p. 23): Training datasets (24 subsets).
export const TRAINING_DATASETS: readonly TrainingDatasetRow[] = [
  { group: 'MSR-ACC/', name: 'TAE', full: 121321, training: 118485, pct: 97.7, cat: 'A', avgAbsE: 813.1, elements: 'H, Li–F, Na–Cl', description: { zh: '总原子化能', en: 'Total atomization energies' } },
  { group: 'MSR-ACC/', name: 'Conf', full: 41294, training: 40612, pct: 98.3, cat: 'C', avgAbsE: 1.8, elements: 'H, Li–F, Na–Cl', description: { zh: '构象异构能（≤10 kcal/mol 窗口）', en: 'Conformational energies' } },
  { group: 'MSR-ACC/', name: 'PA', full: 21359, training: 20177, pct: 94.5, cat: 'A', avgAbsE: 222.4, elements: 'H, Li–F, Na–Cl', description: { zh: '质子亲和能', en: 'Proton affinities' } },
  { group: 'MSR-ACC/', name: 'IP', full: 17028, training: 16039, pct: 94.2, cat: 'A', avgAbsE: 162.3, elements: 'H, Li–F, Na–Cl', description: { zh: '电离势', en: 'Ionization potentials' } },
  { group: 'MSR-ACC/', name: 'EA', full: 13666, training: 12879, pct: 94.2, cat: 'A', avgAbsE: 35.1, elements: 'H, Li–F, Na–Cl', description: { zh: '电子亲和能', en: 'Electron affinities' } },
  { group: 'MSR-ACC/', name: 'Reactions', full: 154255, training: 114349, pct: 74.1, cat: 'B', avgAbsE: 38.6, elements: 'H, Li–F, Na–Cl', description: { zh: '基元反应路径与过渡态', en: 'Reaction paths' } },
  { group: 'MSR-ACC/', name: 'Water', full: 2308, training: 2193, pct: 95.0, cat: 'C', avgAbsE: 5.8, elements: 'H, O', description: { zh: '水二聚体全势能面（W1w 重标）', en: 'Water dimer structures' } },
  { group: 'MSR-ACC/', name: 'Distortions', full: 19429, training: 18895, pct: 97.3, cat: 'A', avgAbsE: 6.9, elements: 'H, Li–F, Na–Cl', description: { zh: '沿简正振动模微扰几何构型', en: 'Distorted equilibrium structures' } },
  { group: 'MSR-ACC/', name: 'NCI', full: 3948, training: 3747, pct: 94.9, cat: 'C', avgAbsE: 10.2, elements: 'H, Li–Be, C–Ar', description: { zh: '≤6 单体非共价团簇', en: 'Non-covalent clusters' } },
  { group: 'Atomic/', name: 'TOT', full: 16, training: 16, pct: 100.0, cat: 'A', avgAbsE: null, elements: 'H–He, B–Ar', description: { zh: '原子总能量', en: 'Atomic total energies' } },
  { group: 'Atomic/', name: 'EA', full: 11, training: 11, pct: 100.0, cat: 'A', avgAbsE: 33.6, elements: 'H, B–C, O–F, Na, Al–Cl', description: { zh: '原子电子亲和能', en: 'Atomic electron affinities' } },
  { group: 'Atomic/', name: 'IP', full: 43, training: 43, pct: 100.0, cat: 'A', avgAbsE: 667.2, elements: 'He, B–Ar', description: { zh: '原子电离势（含二/三电离）', en: 'Atomic ionization potentials' } },
  { group: 'Atomic/', name: 'TM', full: 54, training: 35, pct: 64.8, cat: 'A', avgAbsE: 102.3, elements: 'H, B–F, Al–Cl, Sc–Zn, Br, Y–Cd', description: { zh: '3d/4d 原子过渡金属体系', en: 'Atomic transition metals' } },
  { group: 'NCIAtlas/', name: 'D442x10', full: 4420, training: 4150, pct: 93.9, cat: 'C', avgAbsE: 1.4, elements: 'H–He, B–Ne, P–Ar, Br–Kr, I–Xe', description: { zh: '色散相互作用曲线', en: 'Dispersion interactions' } },
  { group: 'NCIAtlas/', name: 'R739x5', full: 3695, training: 3263, pct: 88.3, cat: 'C', avgAbsE: 1.1, elements: 'H–He, B–Ne, P–Ar, Br–Kr, I–Xe', description: { zh: '排斥接触相互作用', en: 'Repulsive contacts' } },
  { group: 'NCIAtlas/', name: 'HB300SPXx10', full: 3000, training: 2840, pct: 94.7, cat: 'C', avgAbsE: 3.2, elements: 'H, C–F, P–Cl, Br, I', description: { zh: '扩展元素氢键', en: 'Hydrogen bonds' } },
  { group: 'NCIAtlas/', name: 'IHB100x10', full: 1000, training: 896, pct: 89.6, cat: 'C', avgAbsE: 15.6, elements: 'H, C–O', description: { zh: '离子型氢键', en: 'Hydrogen bonds (ionic)' } },
  { group: 'NCIAtlas/', name: 'SH250x10', full: 2500, training: 2290, pct: 91.6, cat: 'C', avgAbsE: 4.0, elements: 'H, C–F, P–Cl, As–Br, I', description: { zh: 'σ-空穴相互作用', en: 'Sigma-hole contacts' } },
  { group: 'Public/', name: 'GDB9-W1F12', full: 3366, training: 3117, pct: 92.6, cat: 'A', avgAbsE: 1382.4, elements: 'H, C–F', description: { zh: 'GDB9 分子总原子化能', en: 'Total atomization energies' } },
  { group: 'Public/', name: 'W4-CC', full: 14, training: 14, pct: 100.0, cat: 'A', avgAbsE: 745.1, elements: 'C', description: { zh: '线/环碳团簇原子化能', en: 'Total atomization energies (Cₙ)' } },
  { group: 'Public/', name: 'MB2061', full: 2063, training: 1960, pct: 95.0, cat: 'A', avgAbsE: 306.4, elements: 'H, Li–F, Na–Cl, K–Ca, Ga–Br, Rb–Sr, In–I', description: { zh: '人工“无心”分子分解能', en: 'Decomposition energies' } },
  { group: 'Public/', name: 'NCIBLIND', full: 80, training: 48, pct: 60.0, cat: 'C', avgAbsE: 2.5, elements: 'H, C–O', description: { zh: '盲测二聚体解离曲线', en: 'Dissociation curves' } },
  { group: 'Public/', name: 'DES370k', full: 58950, training: 43074, pct: 73.1, cat: 'C', avgAbsE: 8.4, elements: 'H–Li, C–Mg, S–Ca', description: { zh: 'CCSD(T)/δCBS 非共价作用', en: 'Non-covalent interactions' } },
  { group: 'Public/', name: 'BH9', full: 1345, training: 291, pct: 21.6, cat: 'B', avgAbsE: 19.7, elements: 'H, B–F, Si–Cl', description: { zh: '反应势垒与反应能（含前/逆向）', en: 'Reaction barriers' } },
]

export interface HoldoutDatasetRow {
  name: string
  n: number
  revPBE: number
  r2SCAN: number
  B97M_V: number
  B3LYP: number
  M06_2X: number
  wB97X_V: number
  wB97M_V: number
  Skala_1_1: number
}

// Verbatim Extended Data Fig. 7a (p. 24): MAE (kcal/mol) on 9 holdout splits.
export const HOLDOUT_DATASETS: readonly HoldoutDatasetRow[] = [
  { name: 'MSR-ACC/TAE25', n: 730, revPBE: 6.69, r2SCAN: 6.77, B97M_V: 10.23, B3LYP: 4.42, M06_2X: 3.76, wB97X_V: 5.12, wB97M_V: 4.34, Skala_1_1: 0.36 },
  { name: 'GDB9-W1-F12', n: 164, revPBE: 7.69, r2SCAN: 5.04, B97M_V: 1.79, B3LYP: 4.77, M06_2X: 1.84, wB97X_V: 3.76, wB97M_V: 3.24, Skala_1_1: 0.48 },
  { name: 'MB2061', n: 103, revPBE: 31.43, r2SCAN: 22.87, B97M_V: 29.16, B3LYP: 13.58, M06_2X: 21.24, wB97X_V: 28.77, wB97M_V: 13.6, Skala_1_1: 3.56 },
  { name: 'DES370K', n: 217, revPBE: 0.85, r2SCAN: 0.48, B97M_V: 0.3, B3LYP: 0.62, M06_2X: 0.37, wB97X_V: 0.23, wB97M_V: 0.23, Skala_1_1: 0.14 },
  { name: 'Water2510', n: 115, revPBE: 0.48, r2SCAN: 0.61, B97M_V: 0.27, B3LYP: 0.21, M06_2X: 0.33, wB97X_V: 0.18, wB97M_V: 0.18, Skala_1_1: 0.07 },
  { name: 'IHB100x10', n: 100, revPBE: 1.13, r2SCAN: 1.41, B97M_V: 1.07, B3LYP: 1.07, M06_2X: 0.83, wB97X_V: 0.75, wB97M_V: 0.79, Skala_1_1: 0.25 },
  { name: 'D442x10', n: 218, revPBE: 0.48, r2SCAN: 0.24, B97M_V: 0.25, B3LYP: 0.24, M06_2X: 0.28, wB97X_V: 0.26, wB97M_V: 0.13, Skala_1_1: 0.12 },
  { name: 'SH250x10', n: 120, revPBE: 0.93, r2SCAN: 0.67, B97M_V: 0.47, B3LYP: 0.46, M06_2X: 0.41, wB97X_V: 0.47, wB97M_V: 0.36, Skala_1_1: 0.21 },
  { name: 'R739x5', n: 172, revPBE: 0.37, r2SCAN: 0.32, B97M_V: 0.19, B3LYP: 0.2, M06_2X: 0.24, wB97X_V: 0.19, wB97M_V: 0.13, Skala_1_1: 0.1 },
]

// Verbatim Extended Data Fig. 8a (p. 25): W4-17 total atomization energies MAE (kcal/mol).
export const W417_TABLE: ReadonlyArray<{
  functional: string
  full: number
  singleRef: number
  multiRef: number
}> = [
  { functional: 'revPBE', full: 8.09, singleRef: 7.22, multiRef: 17.44 },
  { functional: 'r²SCAN', full: 4.51, singleRef: 3.84, multiRef: 11.67 },
  { functional: 'B97M-V', full: 2.9, singleRef: 2.52, multiRef: 6.95 },
  { functional: 'B3LYP', full: 3.86, singleRef: 3.73, multiRef: 5.25 },
  { functional: 'M06-2X', full: 3.01, singleRef: 2.39, multiRef: 9.7 },
  { functional: 'ωB97X-V', full: 2.59, singleRef: 2.14, multiRef: 7.39 },
  { functional: 'ωB97M-V', full: 2.06, singleRef: 1.66, multiRef: 6.36 },
  { functional: 'Skala-1.1', full: 1.23, singleRef: 0.92, multiRef: 4.61 },
]

// Verbatim Extended Data Fig. 8b (p. 25): Wiggle150 strained conformers MAE (kcal/mol).
export const WIGGLE150_TABLE: ReadonlyArray<{
  functional: string
  overall: number
  efa: number
  bpn: number
  ado: number
}> = [
  { functional: 'revPBE', overall: 4.43, efa: 5.35, bpn: 3.88, ado: 4.04 },
  { functional: 'r²SCAN', overall: 1.15, efa: 1.58, bpn: 1.0, ado: 0.87 },
  { functional: 'B97M-V', overall: 1.3, efa: 1.49, bpn: 1.39, ado: 1.0 },
  { functional: 'B3LYP', overall: 1.42, efa: 1.72, bpn: 1.53, ado: 1.0 },
  { functional: 'M06-2X', overall: 2.03, efa: 2.89, bpn: 1.73, ado: 1.48 },
  { functional: 'ωB97X-V', overall: 2.44, efa: 3.0, bpn: 2.54, ado: 1.79 },
  { functional: 'ωB97M-V', overall: 0.87, efa: 1.35, bpn: 0.67, ado: 0.6 },
  { functional: 'Skala-1.1', overall: 0.73, efa: 0.75, bpn: 0.86, ado: 0.59 },
]

// Verbatim Extended Data Fig. 9b (p. 26): W1-SN2-BH reaction barriers MAE (kcal/mol).
export const SN2_TABLE: ReadonlyArray<{
  basis: string
  revPBE: number
  r2SCAN: number
  B97M_V: number
  B3LYP: number
  M06_2X: number
  wB97X_V: number
  wB97M_V: number
  Skala_1_1: number
}> = [
  { basis: 'def2-TZVPPD', revPBE: 12.72, r2SCAN: 10.59, B97M_V: 7.25, B3LYP: 6.59, M06_2X: 2.07, wB97X_V: 2.98, wB97M_V: 1.9, Skala_1_1: 3.03 },
  { basis: 'def2-QZVPPD', revPBE: 11.84, r2SCAN: 9.78, B97M_V: 6.25, B3LYP: 5.79, M06_2X: 1.6, wB97X_V: 3.31, wB97M_V: 1.69, Skala_1_1: 2.44 },
  { basis: 'ma-def2-QZVP', revPBE: 10.47, r2SCAN: 8.77, B97M_V: 4.89, B3LYP: 4.66, M06_2X: 1.59, wB97X_V: 3.92, wB97M_V: 2.09, Skala_1_1: 1.99 },
]

// Verbatim Fig. 3b (p. 9): Dipole errors (%) on 151 structures (Hait & Head-Gordon).
export const DIPOLE_TABLE: ReadonlyArray<{
  functional: string
  rmseAll: number
  rmseNsp: number
  rmseSp: number
  mean: number
  max: number
  std: number
}> = [
  { functional: 'revPBE', rmseAll: 11.79, rmseNsp: 9.87, rmseSp: 14.78, mean: 8.45, max: 42.96, std: 8.26 },
  { functional: 'r²SCAN', rmseAll: 8.95, rmseNsp: 8.16, rmseSp: 10.28, mean: 6.07, max: 32.27, std: 6.6 },
  { functional: 'B97M-V', rmseAll: 11.54, rmseNsp: 10.19, rmseSp: 13.74, mean: 7.21, max: 67.7, std: 9.03 },
  { functional: 'B3LYP', rmseAll: 7.09, rmseNsp: 6.6, rmseSp: 7.95, mean: 4.13, max: 45.94, std: 5.79 },
  { functional: 'M06-2X', rmseAll: 7.73, rmseNsp: 7.69, rmseSp: 7.79, mean: 4.19, max: 61.56, std: 6.52 },
  { functional: 'ωB97X-V', rmseAll: 5.18, rmseNsp: 4.64, rmseSp: 6.08, mean: 3.58, max: 18.81, std: 3.76 },
  { functional: 'ωB97M-V', rmseAll: 5.84, rmseNsp: 5.44, rmseSp: 6.54, mean: 3.81, max: 32.31, std: 4.44 },
  { functional: 'Skala-1.1', rmseAll: 4.43, rmseNsp: 4.23, rmseSp: 4.8, mean: 3.04, max: 18.75, std: 3.24 },
]

// Verbatim Fig. 3c (p. 9): Geometry optimization MAE (Å / °).
export const GEOMETRY_TABLE: ReadonlyArray<{
  functional: string
  lmgb35: number
  hmgb11: number
  ccse21Len: number
  ccse21Ang: number
  w411Len: number
  w411Ang: number
}> = [
  { functional: 'GFN2-xTB', lmgb35: 0.021, hmgb11: 0.03, ccse21Len: 0.008, ccse21Ang: 0.81, w411Len: 0.013, w411Ang: 1.71 },
  { functional: 'revPBE', lmgb35: 0.014, hmgb11: 0.033, ccse21Len: 0.012, ccse21Ang: 0.49, w411Len: 0.013, w411Ang: 0.41 },
  { functional: 'r²SCAN', lmgb35: 0.006, hmgb11: 0.012, ccse21Len: 0.004, ccse21Ang: 0.28, w411Len: 0.005, w411Ang: 0.3 },
  { functional: 'B97M-V', lmgb35: 0.007, hmgb11: 0.023, ccse21Len: 0.005, ccse21Ang: 0.4, w411Len: 0.006, w411Ang: 0.4 },
  { functional: 'B3LYP', lmgb35: 0.007, hmgb11: 0.026, ccse21Len: 0.004, ccse21Ang: 0.38, w411Len: 0.005, w411Ang: 0.37 },
  { functional: 'ωB97X-V', lmgb35: 0.009, hmgb11: 0.04, ccse21Len: 0.005, ccse21Ang: 0.24, w411Len: 0.006, w411Ang: 0.32 },
  { functional: 'ωB97M-V', lmgb35: 0.008, hmgb11: 0.01, ccse21Len: 0.005, ccse21Ang: 0.18, w411Len: 0.005, w411Ang: 0.25 },
  { functional: 'Skala-1.1', lmgb35: 0.008, hmgb11: 0.009, ccse21Len: 0.003, ccse21Ang: 0.18, w411Len: 0.005, w411Ang: 0.18 },
]

// Verbatim Fig. 15b (p. 49): Geometry optimization ablation w/o vs w/ MSR-ACC/Distortion (3 seeds each).
export const DISTORTION_ABLATION_TABLE: ReadonlyArray<{
  checkpoint: string
  withDistortion: boolean
  lmgb35: number
  hmgb11: number
  ccse21Len: number
  ccse21Ang: number
  w411Len: number
  w411Ang: number
}> = [
  { checkpoint: 'w/o distortion 1', withDistortion: false, lmgb35: 0.012, hmgb11: 0.009, ccse21Len: 0.009, ccse21Ang: 0.17, w411Len: 0.01, w411Ang: 0.2 },
  { checkpoint: 'w/o distortion 2', withDistortion: false, lmgb35: 0.013, hmgb11: 0.011, ccse21Len: 0.008, ccse21Ang: 0.16, w411Len: 0.01, w411Ang: 0.2 },
  { checkpoint: 'w/o distortion 3', withDistortion: false, lmgb35: 0.012, hmgb11: 0.011, ccse21Len: 0.007, ccse21Ang: 0.17, w411Len: 0.01, w411Ang: 0.22 },
  { checkpoint: 'w/ distortion 1', withDistortion: true, lmgb35: 0.008, hmgb11: 0.009, ccse21Len: 0.003, ccse21Ang: 0.18, w411Len: 0.005, w411Ang: 0.18 },
  { checkpoint: 'w/ distortion 2', withDistortion: true, lmgb35: 0.007, hmgb11: 0.009, ccse21Len: 0.003, ccse21Ang: 0.14, w411Len: 0.004, w411Ang: 0.2 },
  { checkpoint: 'w/ distortion 3', withDistortion: true, lmgb35: 0.007, hmgb11: 0.011, ccse21Len: 0.003, ccse21Ang: 0.17, w411Len: 0.004, w411Ang: 0.16 },
]

// Verbatim Extended Data Fig. 10 (p. 27): Transition metal MAE (kcal/mol).
export const TRANSITION_METAL_TABLE: ReadonlyArray<{
  functional: string
  ipss3d4d: number // Seen
  tmd10: number    // Seen
  dapd: number     // Seen
  mor41: number    // Unseen
  mobh35: number   // Unseen
  tmb11: number    // Unseen
  tmv3d: number    // Unseen
  rost59: number   // Unseen
}> = [
  { functional: 'revPBE', ipss3d4d: 9.75, tmd10: 6.92, dapd: 9.48, mor41: 3.79, mobh35: 3.37, tmb11: 3.72, tmv3d: 9.09, rost59: 4.28 },
  { functional: 'r²SCAN', ipss3d4d: 12.52, tmd10: 8.48, dapd: 13.03, mor41: 3.22, mobh35: 2.62, tmb11: 2.59, tmv3d: 9.12, rost59: 3.2 },
  { functional: 'B97M-V', ipss3d4d: 11.81, tmd10: 4.31, dapd: 6.67, mor41: 3.86, mobh35: 1.82, tmb11: 2.32, tmv3d: 8.0, rost59: 3.5 },
  { functional: 'B3LYP', ipss3d4d: 7.69, tmd10: 6.36, dapd: 3.54, mor41: 4.84, mobh35: 2.54, tmb11: 1.93, tmv3d: 7.34, rost59: 3.21 },
  { functional: 'M06-2X', ipss3d4d: 8.04, tmd10: 8.65, dapd: 15.16, mor41: 6.71, mobh35: 2.64, tmb11: 2.25, tmv3d: 14.75, rost59: 6.41 },
  { functional: 'ωB97X-V', ipss3d4d: 7.31, tmd10: 5.18, dapd: 7.3, mor41: 2.18, mobh35: 2.29, tmb11: 1.96, tmv3d: 14.23, rost59: 2.67 },
  { functional: 'ωB97M-V', ipss3d4d: 6.37, tmd10: 7.5, dapd: 7.85, mor41: 2.13, mobh35: 1.84, tmb11: 1.28, tmv3d: 13.93, rost59: 2.72 },
  { functional: 'TPSSh', ipss3d4d: 8.85, tmd10: 6.43, dapd: 5.95, mor41: 2.83, mobh35: 2.01, tmb11: 2.43, tmv3d: 8.44, rost59: 2.68 },
  { functional: 'Skala-1.1', ipss3d4d: 7.19, tmd10: 9.34, dapd: 1.45, mor41: 3.29, mobh35: 2.08, tmb11: 1.85, tmv3d: 8.01, rost59: 3.38 },
]

// Table 2 (p. 37): Optimizer hyperparameters
export const OPTIMIZER_HYPERPARAMS: ReadonlyArray<{
  key: Record<Lang, string>
  value: string
}> = [
  { key: { zh: 'Muon 峰值学习率', en: 'Maximum learning rate (Muon)' }, value: '0.0007' },
  { key: { zh: 'Adam 峰值学习率', en: 'Maximum learning rate (Adam)' }, value: '0.00015' },
  { key: { zh: 'Muon 动量', en: 'Muon momentum' }, value: '0.95' },
  { key: { zh: 'Adam β 参数', en: 'Adam betas' }, value: '(0.9, 0.95), ε = 10⁻¹⁰' },
  { key: { zh: '线性预热步数', en: 'Warmup time' }, value: '50,000 steps' },
  { key: { zh: '预训练总步数', en: 'Num. steps (pre-training)' }, value: '1,000,000 steps' },
  { key: { zh: '梯度裁剪阈值', en: 'Gradient clipping threshold' }, value: '0.0001' },
  { key: { zh: 'EMA 衰减（预训练）', en: 'EMA decay (pre-training)' }, value: '0.9999' },
  { key: { zh: 'EMA 衰减（SCF 微调）', en: 'EMA decay (fine-tuning)' }, value: '0.999' },
  { key: { zh: 'SCF 微调（恒定学习率 / 步数）', en: 'SCF fine-tuning (const LR / steps)' }, value: '10⁻⁵ · 20,000 steps (batch 1)' },
  { key: { zh: 'REL 自适应采样步长 η / 周期', en: 'Adaptive sampling η / interval' }, value: 'η = 0.025 every 25,000 steps' },
]

// Fig. 4a & 4b (p. 10): Empirical XC wall-clock scaling exponents a * N_orbitals^n
export interface ScalingExponentEntry {
  functional: string
  rung: string
  gpuExponent: number
  cpuExponent: number
  color: string
}

export const SCALING_EXPONENTS: readonly ScalingExponentEntry[] = [
  { functional: 'SVWN5', rung: 'LDA', gpuExponent: 1.55, cpuExponent: 2.06, color: '#64748b' },
  { functional: 'revPBE', rung: 'GGA', gpuExponent: 1.54, cpuExponent: 2.06, color: '#f97316' },
  { functional: 'r²SCAN', rung: 'meta-GGA', gpuExponent: 1.34, cpuExponent: 1.91, color: '#0ea5e9' },
  { functional: 'Skala-1.1', rung: 'meta-GGA (NN)', gpuExponent: 1.42, cpuExponent: 1.6, color: '#e11d48' },
  { functional: 'M06-2X', rung: 'meta-hyb.', gpuExponent: 1.7, cpuExponent: 1.88, color: '#8b5cf6' },
  { functional: 'B3LYP', rung: 'hybrid', gpuExponent: 1.8, cpuExponent: 1.9, color: '#10b981' },
]

export const SCALING_SAMPLE_MOLECULES = [
  { orbitals: 907, atoms: 47, label: { zh: '中等有机分子', en: 'Medium organic' } },
  { orbitals: 2228, atoms: 113, label: { zh: '超 sn-LinK 2000 基函数阈值', en: 'Exceeds 2,000-bf sn-LinK cap' } },
  { orbitals: 8448, atoms: 380, label: { zh: '超分子/大环复合物', en: 'Supramolecular complex' } },
  { orbitals: 19816, atoms: 910, label: { zh: '最大测试尺度（910 原子）', en: 'Largest system (910 atoms)' } },
] as const

// Verbatim Table 3 (p. 41): SCF retry protocol statistics over 2,734 structures (W4-17: 211, GMTKN55: 2372, Dipoles: 151).
export const SCF_RETRY_TABLE: ReadonlyArray<{
  functional: string
  firstScf: number
  dampDiis: number
  shift01: number
  shift03: number
  shift05: number
  newton: number
  manual: number
}> = [
  { functional: 'revPBE', firstScf: 99.93, dampDiis: 0.04, shift01: 0.0, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.03 },
  { functional: 'r²SCAN', firstScf: 99.93, dampDiis: 0.0, shift01: 0.04, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.03 },
  { functional: 'B97M-V', firstScf: 99.89, dampDiis: 0.07, shift01: 0.0, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.04 },
  { functional: 'B3LYP', firstScf: 100.0, dampDiis: 0.0, shift01: 0.0, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.0 },
  { functional: 'M06-2X', firstScf: 99.89, dampDiis: 0.0, shift01: 0.0, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.11 },
  { functional: 'ωB97X-V', firstScf: 100.0, dampDiis: 0.0, shift01: 0.0, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.0 },
  { functional: 'ωB97M-V', firstScf: 99.89, dampDiis: 0.0, shift01: 0.0, shift03: 0.0, shift05: 0.0, newton: 0.0, manual: 0.11 },
  { functional: 'Skala-1.1', firstScf: 98.87, dampDiis: 0.18, shift01: 0.33, shift03: 0.22, shift05: 0.0, newton: 0.22, manual: 0.18 },
  { functional: 'Skala-1.1 (TZVP)', firstScf: 99.38, dampDiis: 0.15, shift01: 0.29, shift03: 0.0, shift05: 0.0, newton: 0.07, manual: 0.11 },
]

// Verbatim Table 4 (p. 41): Average SCF iterations on first attempt.
export const SCF_ITERS_TABLE: ReadonlyArray<{
  dataset: string
  revPBE: number
  r2SCAN: number
  B97M_V: number
  B3LYP: number
  M06_2X: number
  wB97X_V: number
  wB97M_V: number
  Skala_1_1: number
  Skala_1_1_TZVP: number
}> = [
  { dataset: 'W4-17 (208)', revPBE: 7.8, r2SCAN: 7.7, B97M_V: 7.7, B3LYP: 7.5, M06_2X: 7.6, wB97X_V: 7.6, wB97M_V: 7.6, Skala_1_1: 8.2, Skala_1_1_TZVP: 7.8 },
  { dataset: 'GMTKN55 (2343)', revPBE: 9.1, r2SCAN: 8.7, B97M_V: 8.8, B3LYP: 8.3, M06_2X: 8.0, wB97X_V: 8.0, wB97M_V: 8.0, Skala_1_1: 9.3, Skala_1_1_TZVP: 8.9 },
  { dataset: 'Dipoles (146)', revPBE: 7.9, r2SCAN: 7.8, B97M_V: 7.9, B3LYP: 7.5, M06_2X: 7.8, wB97X_V: 7.7, wB97M_V: 7.7, Skala_1_1: 9.4, Skala_1_1_TZVP: 9.0 },
  { dataset: 'Total', revPBE: 8.9, r2SCAN: 8.6, B97M_V: 8.7, B3LYP: 8.2, M06_2X: 8.0, wB97X_V: 8.0, wB97M_V: 8.0, Skala_1_1: 9.2, Skala_1_1_TZVP: 8.9 },
]

// Selected extreme reactions from verbatim Table 6 (p. 46).
export interface Table6ReactionRow {
  winner: 'skala' | 'wb97mv'
  subset: string
  reaction: string
  refEnergy: number
  skalaErr: number
  wb97mvErr: number
  printedDiffCol: number
}

export const TABLE6_EXTREMES: readonly Table6ReactionRow[] = [
  { winner: 'skala', subset: 'mb16-43', reaction: '19H₂ + 2 ²AlB₃H₆LiMg₂OSi₂ → ³O₂ + 6BH₃ + 2HLi + 4H₂Mg + 4H₄Si + 2AlH₃', refEnergy: 326.76, skalaErr: 4.3, wb97mvErr: 56.33, printedDiffCol: -52.04 },
  { winner: 'skala', subset: 'mb16-43', reaction: '7H₂ + 2Al₂BClH₇Mg₂NaO₂ → 2 ³O₂ + 2BH₃ + 2HNa + Cl₂ + 4H₂Mg + 4AlH₃', refEnergy: 806.23, skalaErr: 0.42, wb97mvErr: 45.23, printedDiffCol: -44.81 },
  { winner: 'skala', subset: 'mb16-43', reaction: '13H₂ + 2AlC₃FH₆LiMgNaOS → F₂ + ³O₂ + ³S₂ + 2HNa + 6CH₄ + 2HLi + 2H₂Mg + 2AlH₃', refEnergy: 518.66, skalaErr: -2.14, wb97mvErr: 32.32, printedDiffCol: -30.18 },
  { winner: 'skala', subset: 'w4-11', reaction: 'C₂ → 2 ³C', refEnergy: 147.02, skalaErr: 9.6, wb97mvErr: 31.39, printedDiffCol: -21.79 },
  { winner: 'wb97mv', subset: 'sie4x4', reaction: '²H₆N₂⁺ → H₃N + ²H₃N⁺', refEnergy: 13.4, skalaErr: -67.61, wb97mvErr: -7.25, printedDiffCol: 60.35 },
  { winner: 'wb97mv', subset: 'alkbde10', reaction: 'CaO → ³O + Ca', refEnergy: 96.2, skalaErr: -15.01, wb97mvErr: -1.65, printedDiffCol: 13.36 },
  { winner: 'wb97mv', subset: 'w4-11', reaction: '²C₂H → ²H + 2 ³C', refEnergy: 266.16, skalaErr: 17.03, wb97mvErr: 4.68, printedDiffCol: 12.35 },
  { winner: 'wb97mv', subset: 'alk8', reaction: 'Li₈ → 4Li₂', refEnergy: 86.47, skalaErr: -13.34, wb97mvErr: 7.14, printedDiffCol: 6.19 },
]

// Selected spin-symmetry breaking cases from Table 5 (p. 44) & Sec. E.1.
export const SPIN_SYMMETRY_CASES: ReadonlyArray<{
  molecule: string
  b3lypS2: string
  wb97mvS2: string
  skalaS2: string
  note: Record<Lang, string>
}> = [
  {
    molecule: '¹BN',
    b3lypS2: '[0.00]',
    wb97mvS2: '[0.00]',
    skalaS2: '[1.02]',
    note: { zh: '破缺自旋对称使 TAE 误差明显降低（Fig. 12）', en: 'Spin-symmetry breaking lowers energy and improves TAE error (Fig. 12)' },
  },
  {
    molecule: '³B₂',
    b3lypS2: '[2.00]',
    wb97mvS2: '[2.59, 2.00, 2.02]',
    skalaS2: '[2.64, 2.01, 2.74]',
    note: { zh: '多自旋污染极小值显著改善多参考原子化能', en: 'Multiple broken-symmetry minima markedly improve TAE' },
  },
  {
    molecule: 'C₂',
    b3lypS2: '[0.78, 0.00]',
    wb97mvS2: '[0.00]',
    skalaS2: '[0.89, 1.01, 0.68]',
    note: { zh: '强静态相关双碳分子，ωB97M-V 未破缺而 Skala 找到破缺态', en: 'Strongly correlated C₂: ωB97M-V stays at 0.00 while Skala finds broken-spin states' },
  },
  {
    molecule: 'O₃',
    b3lypS2: '[0.34, 0.00]',
    wb97mvS2: '[0.42, 0.00]',
    skalaS2: '[0.00]',
    note: { zh: 'Skala 保持闭壳层解，而微扰仍影响其 TAE 收敛稳定性', en: 'Skala remains closed-shell while tighter multi-seed search stabilizes minimum' },
  },
]
