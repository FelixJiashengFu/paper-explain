import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface VxcMetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  codeUrl: string
  contactEmail: string
}

export const VXC_META: VxcMetaExtended = {
  slug: 'exact-vxc-neural-dft',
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
  date: '2024-09-10',
  addedAt: '2026-12-17T00:42:00Z',
  venue: 'arXiv:2409.06498v1 · University of Michigan',
  license: 'arXiv Preprint',
  doi: 'arXiv:2409.06498',
  doiUrl: 'https://arxiv.org/abs/2409.06498',
  codeUrl: 'https://github.com/bikashkanungo/mlxc/tree/main',
  contactEmail: 'vikramg@umich.edu',
  title: {
    zh: '从精确交换关联势与能量中学习局域及半局域神经网络密度泛函',
    en: 'Learning Local & Semi-Local Neural XC Functionals from Exact v_xc and Energies',
  },
  subtitle: {
    zh: '通过有限元逆 DFT 从高精度 CI 电子密度反演出精确交换关联势 v_xc(r) 与能量 E_xc，仅用 5 个原子与 2 个双原子分子训练 3 层 MLP，即可让半局域 NNGGA 在总能、密度与反应能垒上逼近甚至超越高阶杂化与 meta-GGA 泛函',
    en: 'Recovering exact XC potentials v_xc(r) and energies E_xc from CI densities via finite-element inverse DFT, compact 3-layer MLPs trained on just five atoms and two dimers generalize across hundreds of molecules—bringing GGA-level NNGGA total energies, densities, and barriers near or past SCAN and B3LYP.',
  },
  originalTitle:
    'Learning local and semi-local density functionals from exact exchange-correlation potentials and energies',
  authors: 'Bikash Kanungo, Jeffrey Hatch, Paul M. Zimmerman, and Vikram Gavini',
  affiliation: {
    zh: '密歇根大学（机械工程系 · 化学系 · 材料科学与工程系）',
    en: 'University of Michigan, Ann Arbor (Mechanical Eng., Chemistry, Materials Sci. & Eng.)',
  },
  summary: {
    zh: '仅靠总能或反应能训练机器学习密度泛函通常面临密度–能量非双射导致的“高数据饥渴”与可迁移性瓶颈；若只拟合交换关联势 v_xc 而脱离能量泛函，又会丧失路径积分可积性。本文结合团队在有限元伴随逆 DFT（inverse DFT）与热浴组态相互作用（HBCI）方面的突破，将精确交换关联势 v_xc(r) 与能量 E_xc 联合纳入复合损失函数，直接通过自动微分对 PW92/PBE 基准泛函做乘法修正项建模（NNLDA、NNGGA、NNGGA-UEG）。仅使用 Li、C、N、(O)、Ne 原子、H₂、LiH 二聚体及均匀电子气数据训练 1.3 万参数级前馈网络，就在 G2 97 分子单原子总能上取得 1.9 kcal/mol MAE（超越 SCAN 的 2.5 与 B3LYP 的 7.0），在 G2 原子化能（7.6 vs SCAN 6.8）与 BH76 反应能垒（7.7 vs SCAN 7.5）上逼近高一阶的 SCAN meta-GGA，同时显著改善自洽电子密度平均场误差（Table 1）。',
    en: 'Training ML density functionals solely on energies suffers from the lack of a bijective density-to-energy map, requiring massive datasets, while fitting XC potentials directly without an underlying energy functional breaks path-integral integrability. Leveraging finite-element PDE-constrained inverse DFT on heat-bath CI (HBCI) densities, Kanungo et al. jointly train compact 3-hidden-layer neural corrections to PW92 and PBE (NNLDA, NNGGA, NNGGA-UEG) against exact E_xc and density-weighted v_xc(r) obtained via functional differentiation. Trained on at most five atoms (Li, C, N, O, Ne), two dimers (H₂, LiH), and the uniform electron gas, NNGGA reaches 1.9 kcal/mol MAE in total energy per atom across 97 G2 molecules (surpassing SCAN at 2.5 and B3LYP at 7.0), matches SCAN-level accuracy on G2 atomization energies (7.6 vs 6.8) and BH76 barriers (7.7 vs 7.5), and lowers self-consistent density mean-field errors relative to PBE.',
  },
  highlights: {
    zh: [
      '理论核心：借 Hohenberg–Kohn 密度↔势能双射关系与有限元逆 DFT 伴随求解（收敛判据 ||ρ_CI−ρ_KS||_L2 < 10⁻⁴），用尖端核修正与 −1/r 远场边界消除高斯基组假振荡',
      '物理与可微架构：以 ρ^(4/3) φ(ξ) 为前因子并在 NNGGA-UEG 中显式乘入 tanh(s^1.5) 强制回归均匀电子气极限，通过能量密度反向传播求 δe_xc^NN/δρ^σ 严格保证路径积分可积性',
      '极小样本跨阶跃泛化：仅 4–5 原子 + 2 分子（~1.33 万参数）训练，G2 单原子总能 MAE 降至 1.9 kcal/mol（PBE 14.9 → NNGGA 1.9），无需训练任何原子化能或过渡态能垒数据',
      '实时交互实验室：可积性路径积分对比检验、氢原子精确逆 DFT 势能 −v_H(r) 渐近线审计，以及 PW92 / PBE / NNGGA / NNGGA-UEG 增强因子与 s→0 梯度交互探索',
    ],
    en: [
      'Inverse DFT foundation: PDE-constrained adjoint solver on spectral finite elements (||ρ_CI−ρ_KS||_L2 < 10⁻⁴) with nuclear cusp & −1/r asymptotic corrections to eliminate Gaussian basis artifacts',
      'Integrable NN ansatz: multiplies PW92/PBE residuals by ρ^(4/3) φ(ξ) (and tanh(s^1.5) in NNGGA-UEG to enforce the UEG limit), computing v_xc^NN = δe_xc^NN/δρ^σ by backprop to guarantee exact integrability',
      'Extreme data efficiency: ~13.3k-param MLPs trained on 4–5 atoms + 2 dimers cut G2 total-energy/atom MAE from 14.9 (PBE) to 1.9 kcal/mol and match SCAN on G2 AE (7.6) & BH76 barriers (7.7) zero-shot',
      'Two interactive labs: live path-integral integrability & −1/r H-atom inverse-DFT auditor, plus real-time PW92/PBE/NNGGA/NNGGA-UEG enhancement factor & s→0 UEG slope explorer',
    ],
  },
  metrics: [
    {
      value: { zh: '1.9 kcal/mol', en: '1.9 kcal/mol' },
      label: { zh: 'G2 总能/原子 MAE（97 分子）', en: 'G2 E_tot/atom MAE (97 mols)' },
    },
    {
      value: { zh: '5 原子 + 2 分子', en: '5 Atoms + 2 Dimers' },
      label: { zh: '极紧凑逆 DFT 训练集', en: 'Compact inverse-DFT training set' },
    },
    {
      value: { zh: '7.6 / 7.7', en: '7.6 / 7.7' },
      label: { zh: 'G2 AE & BH76 MAE（近 SCAN）', en: 'G2 AE & BH76 MAE (near SCAN)' },
    },
    {
      value: { zh: '13,361 参数', en: '13,361 params' },
      label: { zh: '3×80 ELU 轻量 MLP（GGA）', en: '3×80 ELU compact MLP (GGA)' },
    },
  ],
}

export const VXC_BIBTEX = `@article{kanungo2024learning,
  title={Learning local and semi-local density functionals from exact exchange-correlation potentials and energies},
  author={Kanungo, Bikash and Hatch, Jeffrey and Zimmerman, Paul M. and Gavini, Vikram},
  journal={arXiv preprint arXiv:2409.06498},
  year={2024},
  eprint={2409.06498},
  archivePrefix={arXiv},
  primaryClass={physics.chem-ph},
  url={https://arxiv.org/abs/2409.06498}
}`

export const VXC_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'vxc-hero', label: { zh: '01 · 概览与核心突破', en: '01 · Overview & Core Idea' } },
  { id: 'vxc-theory', label: { zh: '02 · 逆 DFT 与神经泛函理论', en: '02 · Inverse DFT & NN Theory' } },
  { id: 'vxc-potential-lab', label: { zh: '03 · 势能可积性与渐近实验室', en: '03 · Integrability & Exact v_xc Lab' } },
  { id: 'vxc-enhancement-lab', label: { zh: '04 · 增强因子与 UEG 极限实验室', en: '04 · Enhancement & UEG Limit Lab' } },
  { id: 'vxc-benchmarks', label: { zh: '05 · 基准结果与密度误差表', en: '05 · Benchmarks & Density Audit' } },
  { id: 'vxc-endmatter', label: { zh: '06 · 局限、Skala 对比与溯源', en: '06 · Limits, Skala Link & Provenance' } },
]

export const VXC_HERO_KPIS: ReadonlyArray<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '1.9 kcal/mol',
    label: { zh: 'G2 总能/原子 MAE（Fig. 5b）', en: 'G2 E_tot/atom MAE (Fig. 5b)' },
    note: { zh: '97 分子最优：优于 SCAN (2.5)、B3LYP (7.0) 与 PBE (14.9)', en: 'Best across 97 mols; beats SCAN (2.5), B3LYP (7.0), PBE (14.9)' },
  },
  {
    value: '7.6 / 7.7',
    label: { zh: 'G2 AE & BH76 MAE（kcal/mol）', en: 'G2 AE & BH76 MAE (kcal/mol)' },
    note: { zh: 'G2 147 分子 7.6 (vs SCAN 6.8)；BH76 60 反应 7.7 (vs SCAN 7.5)', en: '147 G2 mols 7.6 (SCAN 6.8); 60 BH76 barriers 7.7 (SCAN 7.5)' },
  },
  {
    value: '5.83 → 5.65',
    label: { zh: '平均场密度误差 MAE（Table 1）', en: 'Mean-field density MAE (Table 1)' },
    note: { zh: 'NNGGA / NNGGA-UEG 显著优于 PBE (8.36) 且逼近 B3LYP (5.28)', en: 'NNGGA / NNGGA-UEG beat PBE (8.36) and approach B3LYP (5.28)' },
  },
  {
    value: '5 atoms + 2 dimers',
    label: { zh: '极简精确势能训练集', en: 'Ultra-compact exact-v_xc dataset' },
    note: { zh: 'NNLDA 用 5 原子+2 分子；NNGGA 甚至省略 O 原子（+UEG 于 -UEG）', en: 'NNLDA uses 5 atoms+2 dimers; NNGGA omits O (+UEG in -UEG)' },
  },
]

export const VXC_HERO_COMPARISON: ReadonlyArray<{
  badge: Record<Lang, string>
  accent: string
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
}> = [
  {
    badge: { zh: '传统路径局限 · 能量/纯势能拟合', en: 'Prior Bottlenecks · Energy-Only vs Potential-Only' },
    accent:
      'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '纯能量缺双射、纯势能失可积性、SCF 训密度太昂贵',
      en: 'Energy lacks bijection, potential-only loses integrability, SCF-in-loop is costly',
    },
    verdict: {
      zh: '能量对密度没有一对一双射，DM21 等需上千分子才难勉强泛化；直接拟合 v_xc 而不连结能量泛函，则不同积分路径会算出不同 E_xc；而在训练循环中跑 SCF（Nagai 等）成本极高。',
      en: 'Density→energy is not bijective (requiring 1,141 molecules in DM21); fitting v_xc without an energy functional violates path-integral integrability; running SCF every epoch (Nagai et al.) scales poorly.',
    },
    points: {
      zh: [
        '高斯基组逆 DFT 易在核处与远场出现虚假振荡（缺少 Kato 尖端与指数衰减）',
        'e_xc(r) 本身不唯一（可任意加积分为零的规范项），不可直接充当逐点监督标签',
        '密度虽决定一切，但微小密度扰动可对应巨大 v_xc 变化，直接学势能判别力更强',
      ],
      en: [
        'Gaussian-basis inverse DFT suffers spurious oscillations from missing nuclear cusps & exponential decay',
        'Energy density e_xc(r) is gauge-ambiguous up to zero-integral terms, so no ground-truth e_xc(r) exists',
        'Small δρ produces large δv_xc, making v_xc(r) far more informative per training system than ρ(r)',
      ],
    },
  },
  {
    badge: { zh: '本文突破 · 逆 DFT + 可微势能损失', en: 'Core Method · Inverse DFT + Functional Derivative Loss' },
    accent:
      'border-blue-600/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    title: {
      zh: '有限元伴随逆 DFT 提取精确 v_xc，复合损失免 SCF 训练',
      en: 'Spectral finite-element inverse DFT + Eq. (7) composite loss without training SCF',
    },
    verdict: {
      zh: '先由 HBCI/cc-pCVQZ（CAS 参考至 (8e,8o)）算精确自旋密度，经四阶谱有限元逆 DFT（||ρ_CI−ρ_KS||_L2 < 10⁻⁴）解出精确 v_xc^σ 与 E_xc，再对神经能量密度 e_xc^NN 求泛函导数反向传播训练。',
      en: 'Extracts exact spin densities via HBCI/cc-pCVQZ, solves PDE-constrained inverse DFT on 4th-order spectral finite elements to < 10⁻⁴ L2 error, and trains e_xc^NN via backpropagated δe_xc^NN/δρ^σ.',
    },
    points: {
      zh: [
        'Eq. (7) 用 ρ_I^σ 加权势能差积分平方，统一两项量纲并加重高密度区权重',
        'v_xc^NN 由 e_xc^NN 泛函导数导出，天然满足保守场条件与路径积分唯一性',
        '以 PW92 / PBE 为基底 + ρ^(4/3) φ(ξ) 前因子，NNGGA-UEG 额外乘 tanh(s^1.5) 锁死 UEG 极限',
      ],
      en: [
        'Eq. (7) weights (v_xc − v_xc^NN) by ρ_I^σ inside the squared integral, matching energy² dimensions',
        'Deriving v_xc^NN = δe_xc^NN/δρ^σ via autograd guarantees strict integrability and zero SCF during training',
        'Rescales PW92/PBE via ρ^(4/3) φ(ξ); NNGGA-UEG multiplies by tanh(s^1.5) to enforce exact UEG behavior',
      ],
    },
  },
  {
    badge: { zh: '实证结果 · 跨阶跃精度与密度改进', en: 'Empirical Gains · Energies & Densities Together' },
    accent:
      'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '不依赖误差抵消：绝对总能、原子化能、能垒与密度同步变优',
      en: 'Not error cancellation: absolute E_tot, AE, barriers, and densities all improve',
    },
    verdict: {
      zh: '在 DFT-FE 自适应有限元自洽场实测中，NNGGA 在 G2 97 分子单原子总能拿下全场最佳 1.9 kcal/mol MAE，且在从未见过的原子化能与反应能垒上追平高一阶的 SCAN。',
      en: 'Evaluated self-consistently in DFT-FE, NNGGA sets the lowest G2 E_tot/atom MAE (1.9 kcal/mol) and rivals higher-rung SCAN on unseen G2 atomization energies and BH76 barrier heights.',
    },
    points: {
      zh: [
        'G2 总能/原子 MAE：PW92 146.1 → NNLDA 4.9；PBE 14.9 → NNGGA 1.9（优于 SCAN 2.5 / B3LYP 7.0）',
        'G2 147 分子 AE MAE：PW92 92.2 → NNLDA 23.1；PBE 19.4 → NNGGA 7.6（vs SCAN 6.8）',
        '8 体系平均场密度误差 ΔE_MF MAE：PBE 8.36 → NNGGA-UEG 5.65 / NNGGA 5.83（B3LYP 5.28）',
      ],
      en: [
        'G2 E_tot/atom MAE: PW92 146.1 → NNLDA 4.9; PBE 14.9 → NNGGA 1.9 (beats SCAN 2.5 & B3LYP 7.0)',
        'G2 147-mol AE MAE: PW92 92.2 → NNLDA 23.1; PBE 19.4 → NNGGA 7.6 (vs SCAN 6.8)',
        'Mean-field density error ΔE_MF MAE: PBE 8.36 → NNGGA-UEG 5.65 / NNGGA 5.83 (B3LYP 5.28)',
      ],
    },
  },
]

export type FunctionalKey = 'PW92' | 'PBE' | 'SCAN' | 'B3LYP' | 'NNLDA' | 'NNGGA' | 'NNGGA_UEG'

export interface BenchmarkBarEntry {
  key: FunctionalKey
  label: string
  rung: 'LDA' | 'GGA' | 'meta-GGA' | 'Hybrid' | 'NN-LDA' | 'NN-GGA'
  isNN: boolean
  /** Exact number printed above the bar in Fig. 5b (G2 E_tot/atom MAE, 97 mols, kcal/mol) */
  g2TotalEnergyPerAtomMae: number
  /** Exact number printed above the bar in Fig. 6a (G2 AE MAE, 147 mols, kcal/mol) */
  g2AtomizationMae: number
  /** Exact number printed above the bar in Fig. 7 (BH76 barrier MAE, 60 neutral rxns, kcal/mol) */
  bh76BarrierMae: number
  /** Exact MAE row printed in Table 1 (8 test systems, unit unprinted in paper) */
  table1MeanFieldMae: number
}

export const BENCHMARK_SUMMARY_BARS: readonly BenchmarkBarEntry[] = [
  {
    key: 'PW92',
    label: 'PW92',
    rung: 'LDA',
    isNN: false,
    g2TotalEnergyPerAtomMae: 146.1,
    g2AtomizationMae: 92.2,
    bh76BarrierMae: 15.1,
    table1MeanFieldMae: 28.13,
  },
  {
    key: 'PBE',
    label: 'PBE',
    rung: 'GGA',
    isNN: false,
    g2TotalEnergyPerAtomMae: 14.9,
    g2AtomizationMae: 19.4,
    bh76BarrierMae: 9.6,
    table1MeanFieldMae: 8.36,
  },
  {
    key: 'SCAN',
    label: 'SCAN',
    rung: 'meta-GGA',
    isNN: false,
    g2TotalEnergyPerAtomMae: 2.5,
    g2AtomizationMae: 6.8,
    bh76BarrierMae: 7.5,
    table1MeanFieldMae: 3.26,
  },
  {
    key: 'B3LYP',
    label: 'B3LYP',
    rung: 'Hybrid',
    isNN: false,
    g2TotalEnergyPerAtomMae: 7.0,
    g2AtomizationMae: 3.9,
    bh76BarrierMae: 4.9,
    table1MeanFieldMae: 5.28,
  },
  {
    key: 'NNLDA',
    label: 'NNLDA',
    rung: 'NN-LDA',
    isNN: true,
    g2TotalEnergyPerAtomMae: 4.9,
    g2AtomizationMae: 23.1,
    bh76BarrierMae: 21.3,
    table1MeanFieldMae: 14.52,
  },
  {
    key: 'NNGGA',
    label: 'NNGGA',
    rung: 'NN-GGA',
    isNN: true,
    g2TotalEnergyPerAtomMae: 1.9,
    g2AtomizationMae: 7.6,
    bh76BarrierMae: 7.7,
    table1MeanFieldMae: 5.83,
  },
  {
    key: 'NNGGA_UEG',
    label: 'NNGGA-UEG',
    rung: 'NN-GGA',
    isNN: true,
    g2TotalEnergyPerAtomMae: 3.5,
    g2AtomizationMae: 9.5,
    bh76BarrierMae: 8.5,
    table1MeanFieldMae: 5.65,
  },
]

export interface Table1Row {
  system: string
  note?: Record<Lang, string>
  PW92: number
  PBE: number
  SCAN: number
  B3LYP: number
  NNLDA: number
  NNGGA: number
  NNGGA_UEG: number
}

/**
 * Verbatim Table 1 (p. 13): Mean-field error ΔE_MF = E_MF[ρ_approx] − E_MF[ρ_exact].
 * Note: the paper does not print an energy unit in Table 1's caption, headers, or cells.
 */
export const TABLE1_MEAN_FIELD_ERRORS: readonly Table1Row[] = [
  { system: 'O', PW92: -42.88, PBE: -25.85, SCAN: 1.01, B3LYP: -6.17, NNLDA: 11.93, NNGGA: -8.76, NNGGA_UEG: -8.35 },
  { system: 'F', PW92: -49.07, PBE: -12.32, SCAN: 2.08, B3LYP: -3.99, NNLDA: 18.23, NNGGA: -11.01, NNGGA_UEG: -11.64 },
  {
    system: 'H₂(2eq)',
    note: { zh: '2 倍平衡键长伸展态（脚注 a）', en: 'at 2× equilibrium bond length (footnote a)' },
    PW92: -10.42,
    PBE: -5.31,
    SCAN: -5.23,
    B3LYP: -5.99,
    NNLDA: -6.34,
    NNGGA: -4.75,
    NNGGA_UEG: -4.56,
  },
  { system: 'BH', PW92: -14.11, PBE: 3.58, SCAN: 8.36, B3LYP: 6.77, NNLDA: 1.38, NNGGA: 5.48, NNGGA_UEG: 5.68 },
  { system: 'H₂O', PW92: -23.94, PBE: -5.62, SCAN: 2.35, B3LYP: -1.7, NNLDA: 11.23, NNGGA: -6.13, NNGGA_UEG: -4.06 },
  { system: 'CH₂ (triplet)', PW92: -24.87, PBE: -5.14, SCAN: 1.3, B3LYP: -5.31, NNLDA: 0.81, NNGGA: -2.56, NNGGA_UEG: -2.85 },
  { system: 'CH₂ (singlet)', PW92: -19.48, PBE: 0.1, SCAN: 5.32, B3LYP: 2.94, NNLDA: 1.1, NNGGA: 1.76, NNGGA_UEG: 2.27 },
  { system: 'CN', PW92: -40.26, PBE: -8.96, SCAN: -0.44, B3LYP: -9.36, NNLDA: 65.13, NNGGA: -6.19, NNGGA_UEG: -5.81 },
]

export const TABLE1_PRINTED_MAE: Omit<Table1Row, 'system' | 'note'> = {
  PW92: 28.13,
  PBE: 8.36,
  SCAN: 3.26,
  B3LYP: 5.28,
  NNLDA: 14.52,
  NNGGA: 5.83,
  NNGGA_UEG: 5.65,
}

export interface ModelTrainingSpec {
  id: 'NNLDA' | 'NNGGA' | 'NNGGA-UEG'
  baseFunctional: 'PW92' | 'PBE'
  inputs: string
  inputDim: number
  uegMultiplier: string
  trainingSystems: Record<Lang, string>
  hiddenSpec: string
  totalParams: number
}

export const MODEL_SPECS: readonly ModelTrainingSpec[] = [
  {
    id: 'NNLDA',
    baseFunctional: 'PW92',
    inputs: 'ρ(r), ξ(r)',
    inputDim: 2,
    uegMultiplier: '1',
    trainingSystems: {
      zh: '5 原子（Li, C, N, O, Ne）+ 2 分子（H₂, LiH）',
      en: '5 atoms (Li, C, N, O, Ne) + 2 molecules (H₂, LiH)',
    },
    hiddenSpec: '3 × 80 (ELU) + Linear(1)',
    totalParams: 13281,
  },
  {
    id: 'NNGGA',
    baseFunctional: 'PBE',
    inputs: 'ρ(r), ξ(r), s(r)',
    inputDim: 3,
    uegMultiplier: '1',
    trainingSystems: {
      zh: '4 原子（Li, C, N, Ne，不含 O）+ 2 分子（H₂, LiH）',
      en: '4 atoms (Li, C, N, Ne; omits O) + 2 molecules (H₂, LiH)',
    },
    hiddenSpec: '3 × 80 (ELU) + Linear(1)',
    totalParams: 13361,
  },
  {
    id: 'NNGGA-UEG',
    baseFunctional: 'PBE',
    inputs: 'ρ(r), ξ(r), s(r)',
    inputDim: 3,
    uegMultiplier: 'tanh(s^1.5)',
    trainingSystems: {
      zh: '4 原子（Li, C, N, Ne）+ 2 分子（H₂, LiH）+ 均匀电子气（UEG）',
      en: '4 atoms (Li, C, N, Ne) + 2 molecules (H₂, LiH) + UEG',
    },
    hiddenSpec: '3 × 80 (ELU) + Linear(1)',
    totalParams: 13361,
  },
]

export const METHOD_HYPERPARAMS: ReadonlyArray<{
  stage: Record<Lang, string>
  detail: Record<Lang, string>
}> = [
  {
    stage: { zh: 'CI 密度基准', en: 'CI Reference Densities' },
    detail: {
      zh: 'Q-Chem 开发版 HBCI / cc-pCVQZ，多参考 CAS 最高 (8e,8o)',
      en: 'HBCI in Q-Chem (dev) / cc-pCVQZ with up to CAS(8e,8o) reference',
    },
  },
  {
    stage: { zh: 'CI 能量外推', en: 'CBS Energy Extrapolation' },
    detail: {
      zh: 'cc-pCVTZ 与 cc-pCVQZ 两点 Riemann zeta 完全基组外推',
      en: 'Two-point Riemann zeta CBS extrapolation from cc-pCVTZ & cc-pCVQZ',
    },
  },
  {
    stage: { zh: '有限元逆 DFT', en: 'Finite-Element Inverse DFT' },
    detail: {
      zh: '四阶谱有限元（轨道/伴随）+ 线性元（v_xc）+ Chebyshev 滤波 + CG + L-BFGS，||ρ_CI−ρ_KS||_L2 < 10⁻⁴',
      en: '4th-order spectral FE (orbitals/adjoint), linear FE (v_xc), Chebyshev + CG + L-BFGS, ||ρ_CI−ρ_KS||_L2 < 10⁻⁴',
    },
  },
  {
    stage: { zh: '尖端与渐近修正', en: 'Cusp & Far-Field Fixes' },
    detail: {
      zh: '对高斯基组 CI 密度施以核尖端修正，并对 v_xc 施加 −1/r 远场边界条件',
      en: 'Small Kato-cusp correction to Gaussian CI densities + −1/r far-field BC on v_xc',
    },
  },
  {
    stage: { zh: 'NN 训练收敛', en: 'PyTorch Training' },
    detail: {
      zh: 'PyTorch，Adam (lr = 10⁻³)，连续 100 epoch RMSE 达到 10⁻³ 判停',
      en: 'PyTorch Adam (lr = 1e-3), converged when 100-epoch RMSE reaches 1e-3',
    },
  },
  {
    stage: { zh: '自洽场评估', en: 'SCF Evaluation' },
    detail: {
      zh: 'PW92 / PBE / NN 泛函于 DFT-FE（高阶自适应有限元，<1 kcal/mol）；SCAN / B3LYP 于 Q-Chem / cc-pV5Z',
      en: 'PW92/PBE/NN functionals in DFT-FE (<1 kcal/mol adaptive FE); SCAN/B3LYP in Q-Chem / cc-pV5Z',
    },
  },
]
