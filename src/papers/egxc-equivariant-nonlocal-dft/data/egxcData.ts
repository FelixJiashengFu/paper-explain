import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface EgxcMetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  codeUrl: string
  contactEmails: string
}

/**
 * Exact metadata verified against arXiv:2410.07972v3 (Published as a conference paper at ICLR 2025).
 */
export const EGXC_META: EgxcMetaExtended = {
  slug: 'egxc-equivariant-nonlocal-dft',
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
  date: '2025-05-16',
  addedAt: '2026-12-17T00:44:00Z',
  venue: 'ICLR 2025 · arXiv:2410.07972v3 · TUM',
  license: 'arXiv Preprint',
  doi: 'arXiv:2410.07972',
  doiUrl: 'https://arxiv.org/abs/2410.07972',
  codeUrl: 'https://github.com/eseberhard/eg-ex',
  contactEmails: '{n.gao,e.eberhard,s.guennemann}@tum.de',
  title: {
    zh: 'EG-XC：基于等变图神经网络的非局域交换关联密度泛函',
    en: 'EG-XC: Learning Equivariant Non-Local Electron Density Functionals',
  },
  subtitle: {
    zh: '将连续电子密度 ρ(r) 经核中心球谐–正弦径向滤波压缩为 SO(3) 等变原子点云，通过消息传递与无偏置图读出捕获分子级非局域作用，并经可微 SCF+DIIS 求解器仅凭能量标签端到端训练',
    en: 'Compressing the continuous electron density ρ(r) into an SO(3)-equivariant nuclei-centered point cloud, EG-XC applies equivariant message passing and differentiable SCF+DIIS training from energy targets alone to capture molecular-range non-local interactions.',
  },
  originalTitle: 'Learning Equivariant Non-Local Electron Density Functionals',
  authors: 'Nicholas Gao*, Eike Eberhard*, Stephan Günnemann',
  affiliation: {
    zh: '慕尼黑工业大学计算机科学系 & 慕尼黑数据科学研究所（TUM）',
    en: 'Dept. of Computer Science & Munich Data Science Institute, Technical University of Munich',
  },
  summary: {
    zh: '密度泛函理论的精度受限于未知交换关联泛函 E_XC[ρ] 中的非局域量子效应，而现有非局域方案往往计算扩展性差或依赖难以获取的参考电子密度。EG-XC 提出四段式混合架构：（1）用软分块高斯权重 α_i(r) 与正弦/余弦–多项式包络 Γ_k、实球谐 Y^l 在核坐标处卷积压缩出基组无关的 SO(3) 等变电子密度点云 H^(0)（不嵌入核电荷 Z_i，从而对密度矩阵 P 可微并真正改变 SCF）；（2）NequIP 等变消息传递在点云上传播分子尺度长程相关性；（3）由 H^(t) 生成非局域特征密度 g_NL(r) 并逐点重加权半局域 meta-GGA 能量密度 ϵ_mGGA；（4）叠加 l=0 全局图读出 ϵ_NL。经密度拟合（O(N_bas²N_aux)）与可微 DIIS-SCF 端到端训练后，EG-XC 在 MD17 CCSD(T) 上 3/5 分子取得最低 MAE，在 3BPA 构象外推上相对 MAE 降低 35%–51%（1200K 1.39 mE_h 唯一达化学精度），在 QM9 重原子外推上仅用 5 倍更少且更小分子的数据即可匹敌最佳力场。',
    en: 'KS-DFT accuracy hinges on non-local exchange-correlation contributions that previous approximations struggle to learn scalably without reference densities. Equivariant Graph Exchange Correlation (EG-XC) compresses ρ(r) around nuclear centroids into an SO(3)-equivariant, basis-independent point cloud H^(0) via soft partitioning α_i(r), sinusoidal radial filters Γ_k, and spherical harmonics Y^l—explicitly excluding nuclear charges Z_i so gradients ∂E_XC/∂P drive self-consistent orbitals. Equivariant message passing propagates molecular-range information into H^(T), defining both a non-local reweighting γ_NL on a base meta-GGA and an invariant graph readout ϵ_NL. Trained solely on energies via a JAX differentiable SCF+DIIS solver with density fitting, EG-XC achieves best MAE on 3/5 MD17 molecules, cuts 3BPA out-of-distribution relative MAE by 35%–51% (sole method reaching chemical accuracy 1.39 mE_h at 1200K), and matches top force fields on QM9 size extrapolation using 5× fewer and smaller training molecules.',
  },
  highlights: {
    zh: [
      '核中心压缩而非核电荷嵌入（Eqs. 8–14）：只卷积电子密度 ρ(r) 使其对密度矩阵 P 可微并保持平面波/基组无关性，克服力场/Δ-ML 在高热 OOD 势能面上出现伪极值的缺陷',
      '可微 SCF + DIIS + 密度拟合训练管线（Appendices B–E）：通过前 15 步 LDA 预热与随机混合初始化 P_0 充当正则，仅凭能量标量即可反向传播二阶光滑（SiLU）泛函梯度',
      '双交互实验室：包含 Eq. (10)–(22) SO(3) 等变点云压缩与实时旋转不变性校验器，以及 2-轨道 H₂ 可微 SCF+DIIS 求解器与 A100 标度对比实验室（Fig. 7）',
      '全量基准核验与审慎边界分析：涵盖 MD17（全集/50 样本/SCAN Δ-ML）、3BPA（相对 vs 绝对 MAE + 消融）、QM9 尺寸外推全热力图（Fig. 3）及与 Skala-1.1 的架构深度对比',
    ],
    en: [
      'Nuclei-centered density convolution without nuclear charges (Eqs. 8–14): guarantees non-zero ∂E_XC/∂P to reshape KS orbitals self-consistently and preserve basis-set independence',
      'Differentiable SCF + DIIS + Density Fitting pipeline (Appendices B–E): O(N_bas²N_aux) ERIs, Pulay DIIS extrapolation, C^∞ SiLU smoothness, and random precycle mixing Eq. (41)',
      'Dual interactive labs: real-time SO(3) equivariance/invariance verifier (Eqs. 5–22) plus a differentiable minimal-basis SCF+DIIS solver & Fig. 7 cumulene A100 runtime analyzer',
      'Complete benchmark explorer: MD17 (1k & 50-sample & SCAN), 3BPA rel/abs MAE & ablations, full QM9 size-extrapolation heatmap (Fig. 3), and architectural contrast vs Skala-1.1',
    ],
  },
  metrics: [
    {
      value: { zh: '−35% ~ −51%', en: '−35% to −51%' },
      label: { zh: '3BPA OOD 相对 MAE 降幅', en: '3BPA OOD relative MAE drop' },
    },
    {
      value: { zh: '1.39 mEₕ', en: '1.39 mEₕ' },
      label: { zh: '3BPA 1200K 唯一达化学精度', en: '3BPA 1200K (only <1.6 mEₕ)' },
    },
    {
      value: { zh: '5× 数据效率', en: '5× Data Efficiency' },
      label: { zh: 'QM9(6) 胜过 QM9(7) 最佳力场', en: 'QM9(6) beats best QM9(7) FF' },
    },
    {
      value: { zh: '仅慢 7% (43%/96%)', en: '+7% vs Dick (43%/96%)' },
      label: { zh: 'C₃₈H₄ 比杂化 B3LYP/ωB97X 快', en: 'Faster than B3LYP & ωB97X' },
    },
  ],
}

export const EGXC_BIBTEX = `@inproceedings{gao2025egxc,
  title={Learning Equivariant Non-Local Electron Density Functionals},
  author={Gao, Nicholas and Eberhard, Eike and G{\"u}nnemann, Stephan},
  booktitle={International Conference on Learning Representations (ICLR)},
  year={2025},
  eprint={2410.07972},
  archivePrefix={arXiv},
  primaryClass={cs.LG},
  url={https://arxiv.org/abs/2410.07972}
}`

export const EGXC_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'egxc-hero', label: { zh: '01 · 概览与核心突破', en: '01 · Overview & Contributions' } },
  { id: 'egxc-architecture', label: { zh: '02 · 等变点云与双读出理论', en: '02 · Architecture & Equations' } },
  { id: 'egxc-equivariance-lab', label: { zh: '03 · 实验室 1 · 核压缩与 SO(3)', en: '03 · Lab 1 · Compression & SO(3)' } },
  { id: 'egxc-scf-lab', label: { zh: '04 · 实验室 2 · 可微 SCF 与标度', en: '04 · Lab 2 · Diff-SCF & Scaling' } },
  { id: 'egxc-benchmarks', label: { zh: '05 · 全量实验（MD17/3BPA/QM9）', en: '05 · Benchmarks Explorer' } },
  { id: 'egxc-endmatter', label: { zh: '06 · 与 Skala 对比 · 局限与溯源', en: '06 · vs Skala, Limits & Audit' } },
]

export const HERO_KPIS: ReadonlyArray<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '0.69 / 0.21 mEₕ',
    label: { zh: 'MD17 阿司匹林 / 乙醇 MAE', en: 'MD17 Aspirin / Ethanol MAE' },
    note: { zh: '5 分子中 3 项最佳；比半局域基线 Dick 降 2–4×', en: 'Best on 3/5 CCSD(T) molecules; 2–4× below Dick' },
  },
  {
    value: '1.39 mEₕ',
    label: { zh: '3BPA 1200K 相对 MAE', en: '3BPA 1200K Relative MAE' },
    note: { zh: '全局唯一低于化学精度阈值 (~1.6 mEₕ) 的方法', en: 'Only tested method within 1 kcal/mol (1.6 mEₕ)' },
  },
  {
    value: '0.7–1.3 mEₕ',
    label: { zh: 'QM9(6) 外推 7–9 重原子', en: 'QM9(6) on 7–9 Heavy Atoms' },
    note: { zh: '776 条样本击败 3,884 条训练的最佳替代方案', en: '776 training mols beat best alternative trained on 3,884' },
  },
  {
    value: 'O(N_bas² N_aux)',
    label: { zh: '密度拟合 + 15 步 DIIS-SCF', en: 'Density Fitting + 15 SCF Cycles' },
    note: { zh: 'C₃₈H₄ 仅比 Dick2021 慢 7%；B3LYP 慢 43%，ωB97X 慢 96%', en: 'Only +7% over Dick on C₃₈H₄; B3LYP +43%, ωB97X +96%' },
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
    badge: { zh: '纯力场 & Δ-ML 困境', en: 'Force Fields & Δ-ML' },
    accent:
      'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '绕过电子结构：高热 OOD 势能面塌缩或产生伪极值',
      en: 'Bypassing KS equations fails cleanly on OOD energy surfaces',
    },
    verdict: {
      zh: 'SchNet/PaiNN/NequIP 依赖原子序数 Z_i 直接拟合坐标能量，即便叠加以 LDA/STO-6G 为基底的 Δ-ML，在 3BPA 120° 二面角扫描（Fig. 2）上仍偏离或生出多余极值。',
      en: 'Equivariant ML force fields map (Z_i, R_i) directly to energies. Even when shifted by LDA/STO-6G in Δ-ML, NequIP introduces spurious extrema on out-of-distribution 3BPA PES slices (Fig. 2).',
    },
    points: {
      zh: [
        '3BPA 1200K 下纯 NequIP 相对 MAE 高达 17.30 mEₕ（绝对 81.00 mEₕ）',
        'QM9(4) 仅 48 个小分子训练时，外推到 9 重原子分子 MAE 达 22.2–27.1 mEₕ',
        '纯坐标模型无法反馈电子密度的自洽弛豫变化（∂ΔE/∂P ≡ 0）',
      ],
      en: [
        '3BPA 1200K relative MAE explodes to 17.30 mEₕ for NequIP (81.00 mEₕ absolute)',
        'Trained on QM9(4) (48 mols), 9-heavy-atom MAE degrades to 22.2–27.1 mEₕ',
        'Coordinate-only terms cannot perturb the Fock matrix or self-consistent density',
      ],
    },
  },
  {
    badge: { zh: '半局域 ML 泛函 (Dick 2021)', en: 'Semi-local ML-DFT (Dick 2021)' },
    accent:
      'border-sky-600/30 bg-sky-500/10 text-sky-800 dark:border-sky-400/30 dark:text-sky-300',
    title: {
      zh: '具物理偏置与部分约束，但受限无穷小邻域视野',
      en: 'Sound semi-local inductive bias, blind to molecular-range physics',
    },
    verdict: {
      zh: '以 ρ(r), |∇ρ(r)|, τ(r) 为输入并内嵌紧致约束的 meta-GGA 泛函可稳定外推势能面拓扑，但本质上无法直接表达跨键长尺度的范德华与长程电荷重组。',
      en: 'Using [ρ, |∇ρ|, τ] with exact physical constraints reproduces PES shape reliably, yet remains restricted to infinitesimal neighborhoods and misses van der Waals and long-range coupling.',
    },
    points: {
      zh: [
        'MD17 上阿司匹林 MAE 仍为 1.94 mEₕ、乙醇 0.85 mEₕ（未能进入化学精度）',
        'QM9(4) 极端小样本上因强物理约束占优（5.3 vs EG-XC 10.4 mEₕ @ 9 重原子）',
        '充当 EG-XC 的主干 ϵ_mGGA：消融移除它会导致 3BPA 误差暴增 16× 以上',
      ],
      en: [
        'MD17 Aspirin MAE stalls at 1.94 mEₕ and Ethanol at 0.85 mEₕ',
        'Physical constraints still help on ultra-tiny QM9(4) (5.3 vs 10.4 mEₕ at 9 heavy atoms)',
        'Forms EG-XC’s indispensable backbone ϵ_mGGA (removing it blows up 3BPA by >16×)',
      ],
    },
  },
  {
    badge: { zh: '核心范式 · EG-XC', en: 'Proposed Method · EG-XC' },
    accent:
      'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '核中心密度压缩 + 等变 GNN：兼容微调骨架的非局域泛函',
      en: 'Density-compressed equivariant point cloud + molecular message passing',
    },
    verdict: {
      zh: '既保留原子核附近积分密度尖峰所携带的多体环境，又用 3 层 l_max=2 NequIP 消息传递打通分子尺度作用，并以非局域权重 γ_NL 与图读出 ϵ_NL 协同输出可微能量。',
      en: 'Convolving ρ(r) at nuclei captures atomic-range anisotropies without encoding Z_i, while 3 NequIP layers bridge molecular scales into both grid-level reweighting γ_NL and graph readout ϵ_NL.',
    },
    points: {
      zh: [
        '3BPA 全部 6 个评估集（300K/600K/1200K/3 PES）相对 MAE 全面第一（0.20–1.39 mEₕ）',
        '从 QM9(5) 起全方位领先，在 6 重原子训练集外推大分子时打败 5× 样本量的竞争者',
        '基组无关架构：只依赖离散网格点上的密度 ρ(r_j)，无需特定原子轨道特征',
      ],
      en: [
        'Ranks #1 across all 6 3BPA test splits (0.20–1.39 mEₕ relative MAE)',
        'Consistently lowest error from QM9(5) onward; QM9(6) beats 5× larger QM9(7) baselines',
        'Independent of explicit basis functions and nuclear charges by design',
      ],
    },
  },
]

// Table 4 (p. 19): Verbatim hyperparameters from the manuscript
export const EGXC_HYPERPARAMS: ReadonlyArray<{
  symbol: string
  param: Record<Lang, string>
  value: string
  note?: Record<Lang, string>
}> = [
  { symbol: 'd', param: { zh: '每阶不可约表示特征维数', en: 'Number of features per irrep' }, value: '32' },
  { symbol: 'l_max', param: { zh: 'SO(3) 最大角动量阶数', en: 'Maximum irrep order (l_max)' }, value: '2' },
  { symbol: 'T', param: { zh: '等变消息传递层数', en: 'Number of GNN layers' }, value: '3' },
  { symbol: 'K', param: { zh: '径向滤波器 Γ_k 数量', en: 'Radial filters' }, value: '32' },
  { symbol: 'ϵ_mGGA', param: { zh: '半局域 meta-GGA 基础泛函', en: 'Base semilocal functional' }, value: 'Dick & Fernandez-Serra (2021)' },
  { symbol: 'B', param: { zh: '训练批大小', en: 'Batch size' }, value: '1' },
  { symbol: 'I_loss', param: { zh: '计算损失的末尾 SCF 步数', en: 'Number of steps to compute loss' }, value: '3' },
  { symbol: 'EMA', param: { zh: '参数指数移动平均衰减率', en: 'Parameter EMA' }, value: '0.995' },
  { symbol: 'Opt', param: { zh: '优化器与动量系数', en: 'Optimizer (Adam β₁, β₂)' }, value: 'Adam (β₁ = 0.9, β₂ = 0.999)' },
  { symbol: 'Basis', param: { zh: '原子轨道基组 / 密度拟合辅助基组', en: 'Basis set / DF aux basis' }, value: '6-31G(d) / weigend' },
  { symbol: 'I / Pre', param: { zh: 'SCF 迭代步数 / LDA 预热步数', en: 'SCF / LDA precycle iterations' }, value: '15 / 15' },
  {
    symbol: 'LR',
    param: { zh: '学习率调度（MD17 / 3BPA / QM9）', en: 'Learning rate (MD17 / 3BPA / QM9)' },
    value: '0.01 / 0.01 / 0.001 ÷ (1 + 1/1000) [printed literal]',
    note: {
      zh: '原文 Table 4 分母字面印刷为 1 + 1/1000（疑为步数/轮次变量排版笔误），此处原样忠实记录',
      en: 'Literally printed as 1 + 1/1000 in Table 4 (probable typesetting typo omitting step/epoch counter)',
    },
  },
]

// Verbatim Table 1 (p. 7): Test set MAE on CCSD(T) MD17 dataset in mEh (950 train / 50 val)
export interface Md17Row {
  molecule: string
  formula: string
  ff_schnet: number
  ff_painn: number
  ff_nequip: number
  delta_schnet: number
  delta_painn: number
  delta_nequip: number
  dft_dick: number
  dft_egxc: number
}

export const MD17_TABLE: readonly Md17Row[] = [
  { molecule: 'Aspirin', formula: 'C₉H₈O₄', ff_schnet: 7.01, ff_painn: 2.82, ff_nequip: 5.52, delta_schnet: 2.02, delta_painn: 1.2, delta_nequip: 1.04, dft_dick: 1.94, dft_egxc: 0.69 },
  { molecule: 'Benzene', formula: 'C₆H₆', ff_schnet: 0.4, ff_painn: 0.16, ff_nequip: 0.09, delta_schnet: 0.13, delta_painn: 0.11, delta_nequip: 0.02, dft_dick: 0.39, dft_egxc: 0.1 },
  { molecule: 'Ethanol', formula: 'C₂H₆O', ff_schnet: 1.41, ff_painn: 0.89, ff_nequip: 0.95, delta_schnet: 0.93, delta_painn: 0.42, delta_nequip: 0.25, dft_dick: 0.85, dft_egxc: 0.21 },
  { molecule: 'Malonaldehyde', formula: 'C₃H₄O₂', ff_schnet: 2.1, ff_painn: 1.0, ff_nequip: 2.32, delta_schnet: 0.61, delta_painn: 0.44, delta_nequip: 0.29, dft_dick: 0.73, dft_egxc: 0.27 },
  { molecule: 'Toluene', formula: 'C₇H₈', ff_schnet: 1.8, ff_painn: 1.1, ff_nequip: 1.87, delta_schnet: 0.44, delta_painn: 0.31, delta_nequip: 0.13, dft_dick: 0.38, dft_egxc: 0.2 },
]

// Verbatim Table 5 (p. 20): MD17 with only 50 training samples (in mEh)
export const MD17_50_TABLE: readonly Md17Row[] = [
  { molecule: 'Aspirin', formula: 'C₉H₈O₄', ff_schnet: 8.94, ff_painn: 9.46, ff_nequip: 8.75, delta_schnet: 9.55, delta_painn: 3.27, delta_nequip: 3.19, dft_dick: 1.98, dft_egxc: 1.23 },
  { molecule: 'Benzene', formula: 'C₆H₆', ff_schnet: 2.11, ff_painn: 2.28, ff_nequip: 2.84, delta_schnet: 0.25, delta_painn: 0.26, delta_nequip: 0.21, dft_dick: 0.53, dft_egxc: 0.59 },
  { molecule: 'Ethanol', formula: 'C₂H₆O', ff_schnet: 4.15, ff_painn: 3.3, ff_nequip: 4.44, delta_schnet: 2.99, delta_painn: 1.6, delta_nequip: 1.32, dft_dick: 0.99, dft_egxc: 0.35 },
  { molecule: 'Malonaldehyde', formula: 'C₃H₄O₂', ff_schnet: 5.47, ff_painn: 3.99, ff_nequip: 5.05, delta_schnet: 2.81, delta_painn: 1.77, delta_nequip: 1.36, dft_dick: 0.78, dft_egxc: 0.54 },
  { molecule: 'Toluene', formula: 'C₇H₈', ff_schnet: 6.65, ff_painn: 4.4, ff_nequip: 5.15, delta_schnet: 1.15, delta_painn: 0.79, delta_nequip: 0.8, dft_dick: 0.7, dft_egxc: 0.99 },
]

// Verbatim Table 6 (p. 20): Δ-ML with SCAN (6-31G(d)) on MD17 (mEh; SCAN column is relative MAE)
export const MD17_SCAN_TABLE: ReadonlyArray<{
  molecule: string
  delta_schnet: number
  delta_painn: number
  delta_nequip: number
  scan_rel: number
}> = [
  { molecule: 'Aspirin', delta_schnet: 0.57, delta_painn: 0.46, delta_nequip: 0.34, scan_rel: 1.84 },
  { molecule: 'Benzene', delta_schnet: 0.08, delta_painn: 0.07, delta_nequip: 0.02, scan_rel: 1.27 },
  { molecule: 'Ethanol', delta_schnet: 0.26, delta_painn: 0.17, delta_nequip: 0.08, scan_rel: 1.04 },
  { molecule: 'Malonaldehyde', delta_schnet: 0.32, delta_painn: 0.25, delta_nequip: 0.13, scan_rel: 1.26 },
  { molecule: 'Toluene', delta_schnet: 0.21, delta_painn: 0.17, delta_nequip: 0.08, scan_rel: 1.92 },
]

export interface ThreeBpaRow {
  testSet: string
  kind: 'md' | 'pes'
  ff_schnet: number
  ff_painn: number
  ff_nequip: number
  delta_schnet: number
  delta_painn: number
  delta_nequip: number
  dft_dick: number
  dft_egxc: number
}

// Verbatim Table 2 (p. 8): Relative MAE on 3BPA dataset (in mEh)
export const THREE_BPA_REL_TABLE: readonly ThreeBpaRow[] = [
  { testSet: '300K', kind: 'md', ff_schnet: 5.15, ff_painn: 2.91, ff_nequip: 3.81, delta_schnet: 2.38, delta_painn: 1.14, delta_nequip: 0.81, dft_dick: 0.96, dft_egxc: 0.42 },
  { testSet: '600K', kind: 'md', ff_schnet: 9.06, ff_painn: 5.81, ff_nequip: 7.55, delta_schnet: 3.96, delta_painn: 2.13, delta_nequip: 1.56, dft_dick: 1.36, dft_egxc: 0.73 },
  { testSet: '1200K', kind: 'md', ff_schnet: 18.33, ff_painn: 14.14, ff_nequip: 17.3, delta_schnet: 6.84, delta_painn: 5.97, delta_nequip: 3.3, dft_dick: 2.27, dft_egxc: 1.39 },
  { testSet: 'β = 120°', kind: 'pes', ff_schnet: 3.84, ff_painn: 1.78, ff_nequip: 2.25, delta_schnet: 2.53, delta_painn: 1.25, delta_nequip: 1.09, dft_dick: 0.75, dft_egxc: 0.35 },
  { testSet: 'β = 150°', kind: 'pes', ff_schnet: 4.64, ff_painn: 1.89, ff_nequip: 2.64, delta_schnet: 2.03, delta_painn: 0.84, delta_nequip: 0.88, dft_dick: 0.61, dft_egxc: 0.23 },
  { testSet: 'β = 180°', kind: 'pes', ff_schnet: 4.97, ff_painn: 1.92, ff_nequip: 3.03, delta_schnet: 1.79, delta_painn: 1.06, delta_nequip: 0.73, dft_dick: 0.56, dft_egxc: 0.2 },
]

// Verbatim Table 7 (p. 20): Absolute MAE on 3BPA dataset (in mEh)
export const THREE_BPA_ABS_TABLE: readonly ThreeBpaRow[] = [
  { testSet: '300K', kind: 'md', ff_schnet: 5.15, ff_painn: 2.91, ff_nequip: 3.85, delta_schnet: 2.38, delta_painn: 1.14, delta_nequip: 0.81, dft_dick: 0.96, dft_egxc: 0.42 },
  { testSet: '600K', kind: 'md', ff_schnet: 28.14, ff_painn: 13.85, ff_nequip: 24.56, delta_schnet: 4.09, delta_painn: 2.13, delta_nequip: 1.56, dft_dick: 2.19, dft_egxc: 1.43 },
  { testSet: '1200K', kind: 'md', ff_schnet: 93.5, ff_painn: 49.14, ff_nequip: 81.0, delta_schnet: 7.05, delta_painn: 6.01, delta_nequip: 3.3, dft_dick: 6.32, dft_egxc: 4.39 },
  { testSet: 'β = 120°', kind: 'pes', ff_schnet: 19.98, ff_painn: 4.16, ff_nequip: 13.77, delta_schnet: 2.54, delta_painn: 1.26, delta_nequip: 1.09, dft_dick: 1.58, dft_egxc: 1.04 },
  { testSet: 'β = 150°', kind: 'pes', ff_schnet: 20.13, ff_painn: 6.64, ff_nequip: 15.53, delta_schnet: 2.59, delta_painn: 0.89, delta_nequip: 0.88, dft_dick: 1.6, dft_egxc: 1.02 },
  { testSet: 'β = 180°', kind: 'pes', ff_schnet: 20.25, ff_painn: 9.01, ff_nequip: 17.35, delta_schnet: 1.93, delta_painn: 1.15, delta_nequip: 0.77, dft_dick: 1.7, dft_egxc: 1.04 },
]

// Verbatim Table 3 (p. 10): Ablation study on 3BPA (relative MAE in mEh)
// Note: PDF column headers print β=120° three times (obvious typo for 120°, 150°, 180° matching Table 2)
export const THREE_BPA_ABLATION_TABLE: ReadonlyArray<{
  variant: Record<Lang, string>
  k300: number
  k600: number
  k1200: number
  b120: number
  b150: number
  b180: number
}> = [
  { variant: { zh: '无 mGGA（仅图结构）', en: 'no mGGA' }, k300: 7.0, k600: 12.89, k1200: 25.85, b120: 10.99, b150: 11.16, b180: 10.82 },
  { variant: { zh: '无图读出（仅 γ_NL）', en: 'no graph readout' }, k300: 0.97, k600: 1.38, k1200: 2.3, b120: 0.77, b150: 0.63, b180: 0.57 },
  { variant: { zh: '无 GNN（仅逐节点 MLP）', en: 'no GNN' }, k300: 0.6, k600: 0.87, k1200: 1.59, b120: 0.57, b150: 0.54, b180: 0.53 },
  { variant: { zh: '完整 EG-XC', en: 'EG-XC (full)' }, k300: 0.42, k600: 0.73, k1200: 1.39, b120: 0.35, b150: 0.23, b180: 0.2 },
]

// Verbatim Table 8 (p. 21): Δ-ML on top of learnable XC functionals on 3BPA (relative MAE in mEh)
export const THREE_BPA_DELTA_ON_XC_TABLE: ReadonlyArray<{
  testSet: string
  dick_schnet: number
  dick_painn: number
  dick_nequip: number
  egxc_schnet: number
  egxc_painn: number
  egxc_nequip: number
}> = [
  { testSet: '300K', dick_schnet: 0.62, dick_painn: 0.3, dick_nequip: 0.34, egxc_schnet: 0.42, egxc_painn: 0.29, egxc_nequip: 0.3 },
  { testSet: '600K', dick_schnet: 1.01, dick_painn: 0.56, dick_nequip: 0.62, egxc_schnet: 0.71, egxc_painn: 0.52, egxc_nequip: 0.56 },
  { testSet: '1200K', dick_schnet: 1.85, dick_painn: 1.24, dick_nequip: 1.38, egxc_schnet: 1.38, egxc_painn: 1.15, egxc_nequip: 1.26 },
  { testSet: 'β = 120°', dick_schnet: 0.39, dick_painn: 0.28, dick_nequip: 0.32, egxc_schnet: 0.31, egxc_painn: 0.19, egxc_nequip: 0.22 },
  { testSet: 'β = 150°', dick_schnet: 0.41, dick_painn: 0.35, dick_nequip: 0.27, egxc_schnet: 0.24, egxc_painn: 0.19, egxc_nequip: 0.22 },
  { testSet: 'β = 180°', dick_schnet: 0.45, dick_painn: 0.37, dick_nequip: 0.25, egxc_schnet: 0.2, egxc_painn: 0.15, egxc_nequip: 0.21 },
]

// Verbatim Table 9 (p. 25): Constrained Dick & Fernandez-Serra (2021) vs unconstrained Nagai et al. (2020) on 3BPA
export const PHYSICAL_CONSTRAINTS_MGGA_TABLE: ReadonlyArray<{
  testSet: string
  dick: number
  nagai: number
}> = [
  { testSet: '300K', dick: 0.96, nagai: 0.91 },
  { testSet: '600K', dick: 1.36, nagai: 1.24 },
  { testSet: '1200K', dick: 2.27, nagai: 2.09 },
  { testSet: 'β = 120°', dick: 0.75, nagai: 0.85 },
  { testSet: 'β = 150°', dick: 0.61, nagai: 0.68 },
  { testSet: 'β = 180°', dick: 0.56, nagai: 0.66 },
]

// Verbatim Figure 3 (p. 9): QM9 size extrapolation heatmap values (MAE in mEh)
// Columns: 14 combinations corresponding to trainMaxHeavyAtoms S in {4,5,6,7}
export interface Qm9Column {
  trainMaxHeavy: 4 | 5 | 6 | 7
  trainSize: number
  testHeavy: 5 | 6 | 7 | 8 | 9
}

export const QM9_COLUMNS: readonly Qm9Column[] = [
  { trainMaxHeavy: 4, trainSize: 48, testHeavy: 5 },
  { trainMaxHeavy: 4, trainSize: 48, testHeavy: 6 },
  { trainMaxHeavy: 4, trainSize: 48, testHeavy: 7 },
  { trainMaxHeavy: 4, trainSize: 48, testHeavy: 8 },
  { trainMaxHeavy: 4, trainSize: 48, testHeavy: 9 },
  { trainMaxHeavy: 5, trainSize: 174, testHeavy: 6 },
  { trainMaxHeavy: 5, trainSize: 174, testHeavy: 7 },
  { trainMaxHeavy: 5, trainSize: 174, testHeavy: 8 },
  { trainMaxHeavy: 5, trainSize: 174, testHeavy: 9 },
  { trainMaxHeavy: 6, trainSize: 776, testHeavy: 7 },
  { trainMaxHeavy: 6, trainSize: 776, testHeavy: 8 },
  { trainMaxHeavy: 6, trainSize: 776, testHeavy: 9 },
  { trainMaxHeavy: 7, trainSize: 3884, testHeavy: 8 },
  { trainMaxHeavy: 7, trainSize: 3884, testHeavy: 9 },
]

export const QM9_HEATMAP_ROWS: ReadonlyArray<{
  method: string
  family: 'ff' | 'delta' | 'dft'
  values: readonly number[] // length 14 aligned with QM9_COLUMNS
}> = [
  { method: 'SchNet', family: 'ff', values: [15.3, 19.4, 21.7, 24.4, 27.1, 17.2, 20.7, 24.3, 27.7, 5.1, 8.4, 11.5, 3.1, 5.0] },
  { method: 'PaiNN', family: 'ff', values: [12.2, 15.1, 17.5, 20.1, 22.3, 9.1, 13.0, 18.2, 23.5, 2.4, 4.3, 6.5, 1.8, 3.0] },
  { method: 'NequIP', family: 'ff', values: [11.5, 15.7, 19.0, 22.3, 25.3, 5.2, 7.0, 9.2, 11.2, 2.6, 4.3, 5.8, 1.4, 2.4] },
  { method: 'Δ-SchNet', family: 'delta', values: [11.1, 14.0, 16.8, 19.8, 23.7, 4.8, 7.5, 10.9, 14.7, 3.2, 5.4, 8.2, 1.7, 2.8] },
  { method: 'Δ-PaiNN', family: 'delta', values: [10.1, 12.8, 15.9, 19.6, 23.5, 3.1, 4.1, 5.4, 7.0, 1.3, 2.1, 2.7, 1.0, 1.8] },
  { method: 'Δ-NequIP', family: 'delta', values: [13.6, 15.6, 17.8, 20.0, 22.2, 2.4, 3.4, 5.1, 6.9, 1.3, 2.1, 2.9, 0.9, 1.5] },
  { method: 'Dick', family: 'dft', values: [3.2, 4.1, 4.4, 4.9, 5.3, 2.7, 2.7, 2.9, 3.1, 2.1, 2.3, 2.6, 2.0, 2.1] },
  { method: 'EG-XC', family: 'dft', values: [4.3, 5.7, 7.1, 8.7, 10.4, 1.1, 1.6, 2.2, 3.1, 0.7, 1.0, 1.3, 0.8, 1.0] },
]

// Vector-inverted Figure 7 (p. 25): Cumulene C_N H_4 runtime scaling on A100 (15 SCF cycles, 6-31G(d))
// Extracted from exact vector polyline coordinates on Page 25 (x-axis ticks N=2..36).
export const FIG7_CUMULENE_NS = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36] as const

export const FIG7_RUNTIME_SERIES: ReadonlyArray<{
  key: 'wB97X' | 'B3LYP' | 'EG-XC' | 'Dick2021' | 'SCAN' | 'LDA'
  label: string
  rung: string
  color: string
  timesSec: readonly number[]
}> = [
  {
    key: 'wB97X',
    label: 'ωB97X',
    rung: 'RS-Hybrid',
    color: '#0c5da5',
    timesSec: [0.0181, 0.0291, 0.0533, 0.0738, 0.124, 0.1504, 0.2344, 0.2863, 0.4262, 0.525, 0.6147, 0.881, 1.0903, 1.392, 1.6334, 2.0933, 2.4385, 2.7215],
  },
  {
    key: 'B3LYP',
    label: 'B3LYP',
    rung: 'Hybrid',
    color: '#00b945',
    timesSec: [0.0188, 0.029, 0.0522, 0.0712, 0.1148, 0.1371, 0.2042, 0.2486, 0.3586, 0.4514, 0.503, 0.694, 0.854, 1.0828, 1.2475, 1.5635, 1.801, 1.9885],
  },
  {
    key: 'EG-XC',
    label: 'EG-XC',
    rung: 'Non-local GNN XC',
    color: '#ff9500',
    timesSec: [0.0543, 0.0702, 0.097, 0.1191, 0.16, 0.1828, 0.2356, 0.2776, 0.3624, 0.4428, 0.4732, 0.5937, 0.7099, 0.8735, 0.9698, 1.1464, 1.2808, 1.3855],
  },
  {
    key: 'Dick2021',
    label: 'Dick2021',
    rung: 'ML meta-GGA',
    color: '#ff2c00',
    timesSec: [0.0228, 0.0333, 0.0569, 0.0751, 0.1133, 0.1324, 0.1824, 0.2214, 0.3027, 0.3769, 0.4046, 0.5205, 0.6318, 0.7906, 0.8784, 1.0505, 1.1793, 1.2786],
  },
  {
    key: 'SCAN',
    label: 'SCAN',
    rung: 'meta-GGA',
    color: '#845b97',
    timesSec: [0.022, 0.0282, 0.0504, 0.0675, 0.1049, 0.1232, 0.1726, 0.2095, 0.2892, 0.3629, 0.3888, 0.5026, 0.6123, 0.7687, 0.8557, 1.0257, 1.1553, 1.2505],
  },
  {
    key: 'LDA',
    label: 'LDA',
    rung: 'LDA',
    color: '#474747',
    timesSec: [0.0159, 0.025, 0.0431, 0.0565, 0.084, 0.0966, 0.1368, 0.1666, 0.2263, 0.2778, 0.3011, 0.3887, 0.4798, 0.6012, 0.6635, 0.7822, 0.8792, 0.9515],
  },
]

// Cross-paper comparison: EG-XC (ICLR 2025) vs Skala-1.1 (arXiv:2506.14665)
export const EGXC_VS_SKALA_COMPARISON: ReadonlyArray<{
  dimension: Record<Lang, string>
  egxc: Record<Lang, string>
  skala: Record<Lang, string>
}> = [
  {
    dimension: { zh: '非局域特征传递路径', en: 'Non-local communication route' },
    egxc: {
      zh: 'ρ(r) → 核中心等变点云 H^(0) → NequIP 等变 GNN 消息传递 H^(T) → 非局域密度 g_NL(r) + 逐核图读出 ϵ_NL',
      en: 'ρ(r) → nuclei-centered H^(0) → NequIP equivariant GNN H^(T) → g_NL(r) + per-nucleus graph readout ϵ_NL',
    },
    skala: {
      zh: '7 个 meta-GGA 格点特征 → 原子中心粗粒化点（l≤3, ν=3 ACE）→ 直接上采样回细格点（无图级直接能量加法项）',
      en: '7 meta-GGA grid scalars → atom-centered coarse points (l≤3, ν=3 ACE) → upsampled directly back to fine grid',
    },
  },
  {
    dimension: { zh: '训练梯度获取机制', en: 'Training gradient mechanism' },
    egxc: {
      zh: '通过可微 JAX DIIS-SCF（15 步，I_loss = 3）全程反向传播 dL/dθ；需要 C^∞ 二次可微激活（SiLU）',
      en: 'Backpropagates dL/dθ directly through differentiable JAX DIIS-SCF (15 iters, I_loss = 3); requires C^∞ SiLU',
    },
    skala: {
      zh: '两阶段：固定 B3LYP 密度预训练（~100 万步）+ 包络定理微调，利用变分极值跳过 SCF 迭代反传',
      en: 'Two-stage: fixed B3LYP pre-training + envelope theorem fine-tuning, avoiding SCF unrolled backprop',
    },
  },
  {
    dimension: { zh: '精确物理约束策略', en: 'Exact constraints handling' },
    egxc: {
      zh: '通过半局域主干 ϵ_mGGA（Dick 2021）提供强归纳偏置；非局域部分 γ_NL 与 ϵ_NL 不硬编码全部约束（Sec. 4 / App. O）',
      en: 'Rely on constrained semi-local backbone ϵ_mGGA (Dick 2021); non-local γ_NL & ϵ_NL lack exact constraint enforcement',
    },
    skala: {
      zh: '用 Dirac LDA × f_θ ∈ (0,2) 硬保 Lieb–Oxford 界、高密度均匀标度与自旋对称，T_c > 0 等在大数据下自发涌现',
      en: 'Enforces Lieb–Oxford (f_θ ∈ (0,2)), high-density uniform scaling & spin symmetry; T_c > 0 emerges with data',
    },
  },
  {
    dimension: { zh: '理论复杂度与规模化定位', en: 'Complexity & target regime' },
    egxc: {
      zh: '点云消息传递 O(N_nuc² d l_max³ T)，擅长小/中数据集高能效外推（MD17 1k/50, 3BPA, QM9）',
      en: 'O(N_nuc² d l_max³ T) point-cloud MP; excels at data efficiency & PES extrapolation (MD17, 3BPA, QM9)',
    },
    skala: {
      zh: '仅局域粗点缩并 O(N_nuc) 网格扩展（28–385k 参数，GauXC），面向通用主族反应热化学（GMTKN55/W4-17）',
      en: 'Pure O(N_nuc) coarse-point ACE (GauXC), engineered for universal main-group chemistry (GMTKN55 / W4-17)',
    },
  },
]

// Explicit provenance & unverified items ledger
export const PROVENANCE_AUDIT_NOTES: ReadonlyArray<{
  status: 'verified' | 'derived' | 'unspecified'
  item: Record<Lang, string>
  detail: Record<Lang, string>
}> = [
  {
    status: 'verified',
    item: { zh: 'Table 1–9 与 Figure 3 / 7 数值', en: 'Tables 1–9, Fig. 3 & Fig. 7 values' },
    detail: {
      zh: '全部表格数值逐字核对 25 页 PDF 文本；Figure 7 6 条耗时曲线与坐标刻线由 PDF 矢量几何直接反演，末尾点比值（+43.5% B3LYP / +96.4% ωB97X）与正文描述吻合',
      en: 'All table cells verified against the 25-page PDF; Fig. 7 curves were inverted from exact PDF vector polyline paths (+43.5% B3LYP, +96.4% ωB97X match prose)',
    },
  },
  {
    status: 'unspecified',
    item: { zh: '未公开的超参数与细节（c, λ, u, g_NL MLP 宽度）', en: 'Undisclosed hyperparams (c, λ, u, MLP depths)' },
    detail: {
      zh: '原文未给出 Eq. (11) 软分块宽度 λ、Eq. (14) 截断半径 c、多项式包络 u(r/c) 阶数 p（仅引用 Gasteiger et al. 2022），以及 γ_NL / ϵ_NL / w_k^(t)l 的具体层数与通道数、总可训练参数量',
      en: 'Manuscript omits explicit numerical values for partitioning scale λ (Eq. 11), radial cutoff c (Eq. 14), GemNet envelope degree p, MLP widths/depths of γ_NL, ϵ_NL, w_k^(t)l, and total parameter count',
    },
  },
  {
    status: 'unspecified',
    item: { zh: '原文中的三处微小排版差异', en: 'Three minor manuscript typographical discrepancies' },
    detail: {
      zh: '(1) Table 4 学习率分母印为 1+1/1000（缺步数符号）；(2) Table 3 末尾三列表头均印为 β=120°（实为 120°/150°/180°）；(3) 正文第 9 页写 3BPA 1200K 1.40 mEₕ 而 Table 2/3 为 1.39；App. N 写 C₃₈H₄ 而 Fig. 7 横轴刻度止于 36',
      en: '(1) Table 4 LR denominator prints 1+1/1000 literally; (2) Table 3 repeats β=120° headers for 120°/150°/180°; (3) p. 9 cites 1.40 mEₕ for 1200K vs 1.39 in Tables 2–3; App. N cites C₃₈H₄ while Fig. 7 ticks end at 36',
    },
  },
  {
    status: 'derived',
    item: { zh: 'Eq. (13) 离散化与 Eq. (22) 求和范围差异', en: 'Eq. (13) & Eq. (22) notational variance' },
    detail: {
      zh: 'Eq. (10) 给出归一化的 ρ_i = ρ α_i / Σ α_j，但 Eq. (13) 离散求和号下字面印为 ρ(r_j) α_i(r_j)；此外 Eq. (8) 图读出只写最终步 H^(T)0，而 Eq. (22) 对 t=0..T 全步求和',
      en: 'Eq. (10) normalizes α_i / Σ α_j whereas Eq. (13)’s discrete sum omits Σ α_j; similarly Eq. (8) evaluates ϵ_NL on H^(T)0 alone while Eq. (22) sums over t=0..T',
    },
  },
]
