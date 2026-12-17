import type { Lang, PaperNavSection } from '@/data/paperTypes'

export const DFT_META = {
  slug: 'capelle-birds-eye-dft',
  category: 'electronic-structure',
  categoryLabel: {
    zh: '电子结构与第一性原理方法',
    en: 'Electronic Structure & First-Principles Theory',
  },
  categoryShortLabel: {
    zh: '电子结构',
    en: 'Electronic Structure',
  },
  badge: 'DFT',
  date: '2006-11-18',
  addedAt: '2026-12-17T00:10:00Z',
  venue: 'Brazilian J. Phys. (2006) · arXiv:cond-mat/0211443v5',
  license: 'arXiv Preprint · 5th Revision (v5)',
  doi: 'arXiv:cond-mat/0211443v5',
  doiUrl: 'https://arxiv.org/abs/cond-mat/0211443',
  title: {
    zh: '密度泛函理论鸟瞰：从 Hohenberg–Kohn 定理到 Kohn–Sham 方程与现代泛函',
    en: "A Bird's-Eye View of Density-Functional Theory",
  },
  originalTitle: "A Bird's-Eye View of Density-Functional Theory",
  subtitle: {
    zh: '全篇系统梳理非相对论库仑多体问题的降维主线：Hohenberg–Kohn 存在性与变分原理、Levy–Lieb 约束搜索、Kohn–Sham 辅助单粒子映射、导数不连续性与带隙难题、局部/半局部/轨道泛函阶梯及自旋/相对论/流/含时拓展。',
    en: 'A conceptual and formal synthesis of nonrelativistic Coulomb many-body theory: Hohenberg–Kohn uniqueness and variational bounds, Levy–Lieb constrained search, the Kohn–Sham auxiliary mapping, derivative discontinuity and the band-gap problem, local/semilocal/orbital functional ladders, and SDFT/RDFT/CDFT/TD-DFT extensions.',
  },
  authors: 'Klaus Capelle',
  affiliation: {
    zh: '巴西圣保罗大学圣卡洛斯物理研究所（IFSC–USP）物理与信息系',
    en: 'Departamento de Física e Informática, Instituto de Física de São Carlos, Universidade de São Paulo, Brazil',
  },
  summary: {
    zh: '这篇 69 页经典导论以统一视角打通物理与化学中的密度泛函理论（DFT）：所有非相对论库仑体系仅由外势 v(r) 区分，Hohenberg–Kohn 定理把 3N 维基态波函数等价压缩为三维电子密度 n₀(r)（N=10、每轴 20 网格点时存储比约 10³⁵×）。Kohn–Sham 方案进一步将相互作用多体问题映射为共享同一密度的无相互作用辅助单粒子方程，把全部多体复杂性封装进未知的交换关联泛函 Exc[n]。文中严谨剖析 N/v-可表示性、自旋/流 DFT 的势能非唯一性、导数不连续性 Δxc 导致的带隙低估、LDA 借助 xc 空穴求和规则 −1 实现的误差抵消，以及从 LDA/GEA/GGA 到 Meta-GGA、杂化泛函、PZ-SIC、OEP/EXX、ADA/WDA 与 TD-DFT 的全谱演进，并以 Ar 原子（Z=18）Table 1（GGA B88LYP 得 −527.551 a.u. 对标实验 −527.6 a.u.）作定量收束。',
    en: 'This 69-page monograph bridges physics and chemistry perspectives on density-functional theory (DFT): all nonrelativistic Coulomb systems differ only by v(r), and the Hohenberg–Kohn theorem maps the 3N-coordinate ground-state wave function onto the 3D electron density n₀(r) (an ≈10³⁵× mesh compression at N=10, M=20). Kohn–Sham theory maps the interacting problem onto a noninteracting auxiliary single-particle system sharing n(r), isolating all many-body physics in Exc[n]. Capelle examines N/v-representability, potential nonuniqueness in SDFT/CDFT, the derivative discontinuity Δxc behind the band-gap problem, systematic LDA error cancellation from the −1 xc-hole sum rule, and the functional ladder from Thomas–Fermi and LDA/GGA through Meta-GGA, hybrids, PZ-SIC, OEP/EXX, ADA/WDA, and TD-DFT, anchored by Table 1 for the Ar atom (Z=18, GGA B88LYP −527.551 a.u. vs experiment −527.6 a.u.).',
  },
  highlights: {
    zh: [
      '信息流与 Kato 尖点实验室：交互重建 Fig. 1（格林函数 / 密度矩阵 / HK & RG 逆映射），实时推演 Footnote 6 指数墙与 Eq. (19) STO/GTO 核尖点差异',
      '1D 实空间 Kohn–Sham 自洽求解器：在 Soft-Coulomb 与谐振势中拖动电子数、相互作用强度与混合步长，实时核对 Eq. (55) 与 Eq. (73) 双计修正等价性，并拆解 Fig. 3 六大工程旋钮',
      'Fig. 2 带隙解剖与 Dyson 对照：动态调节 I(N)、A_KS 与导数不连续性 Δxc，重现真实带隙 Δ = Δ_KS + Δ_xc 与 Hartree / HF / KS / Dyson 四方程谱学对比',
      '精确约束与 Ar (Z=18) Table 1 全表核验：实时验证 Levy–Perdew 坐标标度 Eqs. (59)–(61)、Lieb–Oxford 下界 Eq. (64)、单电子自相互作用与 Eq. (90) 勘误、自旋标度 Eq. (99) 及单位换算对比',
    ],
    en: [
      'Information-flow & Kato cusp lab: interactive Fig. 1 hierarchy (Green’s functions / density matrices / HK & RG), Footnote 6 exponential wall, and Eq. (19) STO vs GTO nuclear cusp visualizer',
      'Live 1D real-space Kohn–Sham SCF workbench: tune N, interaction strength, xc scale, and linear mixing to verify Eq. (55) = Eq. (73) double-counting identity alongside the Fig. 3 6-knob explorer',
      'Fig. 2 band-gap & Dyson comparator: vary I(N), A_KS, and Δxc to visualize Δ = Δ_KS + Δ_xc alongside Hartree, Hartree–Fock (Koopmans), Kohn–Sham, and Dyson self-energy equations',
      'Exact-constraint & Argon Table 1 verifier: live solvers for Levy–Perdew scaling Eqs. (59)–(61), Lieb–Oxford bound Eq. (64), 1-electron SIE & Eq. (90) erratum, spin scaling Eq. (99), and Ar Z=18 unit analysis',
    ],
  },
  metrics: [
    {
      value: { zh: '69 页 · 101 式', en: '69 pp · 101 Eqs' },
      label: { zh: 'v5 完整结构与公式体系', en: 'v5 Monograph Scope' },
    },
    {
      value: { zh: '≈ 10³⁵×', en: '≈ 10³⁵×' },
      label: { zh: 'N=10 波函数/密度存储比', en: 'Ψ vs n(r) Mesh Ratio (N=10)' },
    },
    {
      value: { zh: '−527.551 a.u.', en: '−527.551 a.u.' },
      label: { zh: 'Ar (Z=18) B88LYP vs −527.6 实验', en: 'Ar B88LYP vs −527.6 Expt' },
    },
    {
      value: { zh: '0.0434 eV', en: '0.0434 eV' },
      label: { zh: '化学精度 vs 100% 带隙极限误差', en: '1 kcal/mol vs 100% Gap Error' },
    },
  ],
} as const

export const DFT_BIBTEX = `@article{Capelle2006BirdsEyeDFT,
  author  = {Capelle, Klaus},
  title   = {A Bird's-Eye View of Density-Functional Theory},
  journal = {Brazilian Journal of Physics},
  year    = {2006},
  volume  = {36},
  number  = {4A},
  pages   = {1318--1343},
  eprint  = {cond-mat/0211443},
  archivePrefix = {arXiv},
  note    = {arXiv:cond-mat/0211443v5 (18 Nov 2006)}
}`

export const DFT_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'dft-hero', label: { zh: '概览与主线', en: 'Overview' } },
  { id: 'dft-many-body', label: { zh: '多体理论与 HK 定理', en: 'Many-Body & HK' } },
  { id: 'dft-ks-scf', label: { zh: 'KS 方程与自洽实验室', en: 'KS & SCF Lab' } },
  { id: 'dft-gaps-eigenvalues', label: { zh: '本征值、带隙与 Dyson', en: 'Gaps & Dyson' } },
  { id: 'dft-functionals', label: { zh: '泛函阶梯与 Ar 核验', en: 'Functionals & Ar' } },
  { id: 'dft-extensions', label: { zh: '拓展前沿与审读勘误', en: 'Extensions & Audit' } },
]

export const HERO_KPIS: Array<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '69 pp · 101 Eqs',
    label: { zh: '六章全景讲义', en: '6-Section Monograph' },
    note: {
      zh: '含 3 图、Table 1、56 条脚注、177 篇文献；2002 首版扩充约 50% 至 2006 v5',
      en: '3 figures, Table 1, 56 footnotes, 177 refs; v5 (2006) is ≈50% longer than 2002 v1',
    },
  },
  {
    value: '≈ 10³⁵×',
    label: { zh: 'N=10 网格压缩比', en: 'Mesh Ratio (N=10, M=20)' },
    note: {
      zh: 'Footnote 6：20³⁰/20³ ≈ 10³⁵（相对 KS 单粒子轨道集 20³⁰/(10×20³) ≈ 10³⁴）',
      en: 'Footnote 6: 20³⁰/20³ ≈ 10³⁵ vs n(r), and ≈ 10³⁴ vs 10 KS orbitals',
    },
  },
  {
    value: '−527.551 Ha',
    label: { zh: 'Ar 原子 GGA 基态能', en: 'Ar (Z=18) B88LYP Energy' },
    note: {
      zh: 'Table 1：最接近实验 −527.6 a.u.（TF 为 −625.7，HF 为 −526.818，VWN 为 −525.946）',
      en: 'Table 1: closest to expt −527.6 a.u. (TF −625.7, HF −526.818, VWN −525.946)',
    },
  },
  {
    value: '0.0434 eV / 100%',
    label: { zh: '精度两极反差', en: 'Accuracy Contrast' },
    note: {
      zh: '化学精度 1 kcal/mol = 0.04336 eV；而固体能隙在标准局域泛函下误差可达 100% (Fn. 7)',
      en: 'Chemical accuracy 1 kcal/mol = 0.04336 eV vs up to 100% error in solid gaps (Fn. 7)',
    },
  },
]

export const HERO_PILLARS: Array<{
  badge: Record<Lang, string>
  accent: string
  title: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
}> = [
  {
    badge: { zh: '第一重映射 · Sec. 3', en: 'Mapping I · Sec. 3' },
    accent: 'border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    title: {
      zh: '外势 v(r) ↔ 基态密度 n₀(r) ↔ 波函数 Ψ₀',
      en: 'Potential v(r) ↔ GS Density n₀(r) ↔ Ψ₀',
    },
    verdict: {
      zh: '在玻恩-奥本海默非相对论库仑体系中，动能 T̂ 与相互作用 Û 普适固定；Hohenberg–Kohn 定理将传统 v(r) → Ψ₀ 的正问题反演为 n₀(r) → Ψ₀ → v(r)。',
      en: 'In nonrelativistic Born–Oppenheimer Coulomb systems, T̂ and Û are universal; the HK theorem inverts v(r) → Ψ₀ into n₀(r) → Ψ₀ → v(r).',
    },
    points: {
      zh: [
        'Levy–Lieb 约束搜索：F[n] = min_{Ψ→n} ⟨Ψ|T̂+Û|Ψ⟩ 绕开相互作用 v-可表示性障碍',
        '强 HK 不等式 ∫ d³r Δn(r)Δv(r) < 0 与库仑尖点定理 Eq. (19) 揭示信息如何编码于密度',
        '边界警示：第 4 分支（唯一确定 v）在自旋 DFT 与流 DFT 中失效（势能非唯一性）',
      ],
      en: [
        'Levy–Lieb constrained search F[n] bypasses interacting v-representability assumptions',
        'Strong HK inequality ∫ Δn Δv < 0 and Kato cusp Eq. (19) expose how n₀ encodes Ĥ',
        'Caveat: HK statement (4) fails in spin-DFT and current-DFT (potential nonuniqueness)',
      ],
    },
  },
  {
    badge: { zh: '第二重映射 · Sec. 4', en: 'Mapping II · Sec. 4' },
    accent: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    title: {
      zh: '多体相互作用问题 → 等密度单粒子 Kohn–Sham 方程',
      en: 'Interacting System → Iso-Density Noninteracting KS',
    },
    verdict: {
      zh: '直接对 n 极小化难以处理动能（Thomas–Fermi 导致分子不稳定）。Kohn–Sham 把主导动能 Ts[{φi[n]}] 用辅助单粒子轨道精确表示，仅将余项打包入 Exc[n]。',
      en: 'Direct kinetic approximation (Thomas–Fermi) leaves molecules unbound. Kohn–Sham captures Ts[{φi[n]}] exactly via orbitals and isolates many-body terms inside Exc[n].',
    },
    points: {
      zh: [
        '精确分解 Eq. (55)：E[n] = Ts[{φi[n]}] + UH[n] + Exc[n] + V[n]，Tc = T − Ts 归入 Ec',
        '双计修正 Eq. (73)：总能不等于 ∑εi，需扣除 Hartree 与 ∫vxc n 并加回 Exc',
        '严格注意：除最高占据态 εN(N) = −I 外，其余 εi 为辅助量；真带隙 Δ = Δ_KS + Δ_xc',
      ],
      en: [
        'Exact split Eq. (55): E[n] = Ts + UH + Exc + V, absorbing kinetic correlation Tc = T − Ts into Ec',
        'Double-counting Eq. (73): E₀ ≠ ∑εi; subtract ½UH and ∫vxc n, then add Exc',
        'Rigorous meaning: only εN(N) = −I is exact; fundamental gap satisfies Δ = Δ_KS + Δ_xc',
      ],
    },
  },
  {
    badge: { zh: '第三重工程 · Sec. 5–6', en: 'Approximations · Sec. 5–6' },
    accent: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    title: {
      zh: '泛函阶梯、精确约束与六大现代拓展',
      en: 'Functional Ladder, Exact Constraints & Extensions',
    },
    verdict: {
      zh: '用均匀电子液的精确/QMC 物理搭桥，从局域 LDA、半局域 GEA/GGA 走向 Meta-GGA、杂化、SIC 与 OEP/EXX，并向自旋、相对论、流与含时体系拓展。',
      en: 'From homogeneous-electron-liquid physics in LDA through GEA/GGA to Meta-GGA, hybrids, PZ-SIC, OEP/EXX, and SDFT/RDFT/CDFT/TD-DFT extensions.',
    },
    points: {
      zh: [
        'LDA 并非巧合：xc 空穴求和规则 ∫ d³r′ n_xc(r,r′) = −1 强制正负误差系统性抵消',
        '精确标度与下界：Eqs. (59)–(64) 与单电子极限 Eqs. (62)–(63) 指导非经验泛函构造',
        '实践主力实为 SDFT（n↑, n↓），激发态则需 TD-DFT（Runge–Gross）或系综 DFT',
      ],
      en: [
        'LDA error cancellation is enforced by the exact xc-hole sum rule ∫ d³r′ n_xc(r,r′) = −1',
        'Scaling laws Eqs. (59)–(64) & 1-electron limit Eqs. (62)–(63) guide nonempirical functionals',
        'Practical DFT is almost always spin-DFT; excited states require TD-DFT or ensemble DFT',
      ],
    },
  },
]

export const UNIT_CONVERSIONS = {
  HA_TO_RY: 2,
  HA_TO_EV: 27.21,
  HA_TO_KCAL_MOL: 627.5,
  CHEMICAL_ACCURACY_KCAL_MOL: 1,
  CHEMICAL_ACCURACY_EV: 0.04336,
} as const

export type ArgonCategory =
  | 'orbital-free'
  | 'wavefunction'
  | 'local'
  | 'semilocal'
  | 'orbital'
  | 'nonlocal-integral'
  | 'experiment'

export interface ArgonTableRow {
  id: string
  method: string
  negEnergyHa: number
  category: ArgonCategory
  citation: string
  note: Record<Lang, string>
}

export const ARGON_TABLE_1: readonly ArgonTableRow[] = [
  {
    id: 'tf',
    method: 'Thomas-Fermi',
    negEnergyHa: 625.7,
    category: 'orbital-free',
    citation: 'Sec. 3.4 Eq. (35)',
    note: {
      zh: '纯密度动能 T_s^LDA + Hartree 排斥，严重高估结合能（绝对误差 98.1 a.u.）且分子不稳',
      en: 'Pure local kinetic T_s^LDA + UH; severely overbinds atoms (error −98.1 Ha) and fails to bind molecules',
    },
  },
  {
    id: 'hf',
    method: 'Hartree-Fock',
    negEnergyHa: 526.818,
    category: 'wavefunction',
    citation: 'Krieger et al. [120]',
    note: {
      zh: '精确 Fock 交换、完全忽略电子关联（差值约 0.78 Ha 即属于关联能与相对论效应）',
      en: 'Exact Fock exchange with zero correlation (≈0.78 Ha gap covers correlation + relativistic terms)',
    },
  },
  {
    id: 'oep-x',
    method: 'OEP (exchange only)',
    negEnergyHa: 526.812,
    category: 'orbital',
    citation: 'Krieger et al. [120]',
    note: {
      zh: '精确交换 EXX 在局域乘积势约束下几乎复现 Hartree-Fock（仅差 0.006 a.u.）',
      en: 'Exact-exchange OEP reproduces HF within 0.006 Ha under a common local KS potential',
    },
  },
  {
    id: 'lda-x',
    method: 'LDA (exchange only)',
    negEnergyHa: 524.517,
    category: 'local',
    citation: 'Eq. (83)',
    note: {
      zh: '单独局域交换低估交换能幅值约 2.30 Ha（−524.517 vs HF −526.818）',
      en: 'Exchange-only LDA underestimates |Ex| by ≈2.30 Ha relative to exact HF/OEP exchange',
    },
  },
  {
    id: 'lda-vwn',
    method: 'LDA (VWN)',
    negEnergyHa: 525.946,
    category: 'local',
    citation: 'Vosko–Wilk–Nusair [92]',
    note: {
      zh: 'Ceperley–Alder QMC 关联能参数化；与不同参数化 PW92 仅差 0.006 a.u.',
      en: 'QMC-parametrized correlation (VWN); agrees with PW92 within 0.006 Ha',
    },
  },
  {
    id: 'lda-pw92',
    method: 'LDA (PW92)',
    negEnergyHa: 525.94,
    category: 'local',
    citation: 'Perdew–Wang [94]',
    note: {
      zh: '不同 LDA QMC 参数化在标准体系上结果几乎不可区分',
      en: 'Modern QMC LDA parametrizations give nearly identical results across standard systems',
    },
  },
  {
    id: 'lda-sic',
    method: 'LDA-SIC(PZ)',
    negEnergyHa: 528.393,
    category: 'orbital',
    citation: 'Perdew–Zunger [93]',
    note: {
      zh: '加入逐轨道自相互作用修正后过修正约 0.79 a.u.（Sec. 5.3 亦指出热化学改善有限）',
      en: 'Orbital-by-orbital PZ self-interaction correction overshoots experiment by ≈0.79 Ha',
    },
  },
  {
    id: 'ada',
    method: 'ADA',
    negEnergyHa: 527.322,
    category: 'nonlocal-integral',
    citation: 'Gunnarsson et al. [129], [5]',
    note: {
      zh: '平均密度近似（显式非局域积分泛函 Eq. 92–95），显著优于局域 LDA',
      en: 'Average-density approximation (explicit nonlocal integral, Eqs. 92–95); beats LDA cleanly',
    },
  },
  {
    id: 'wda',
    method: 'WDA',
    negEnergyHa: 528.957,
    category: 'nonlocal-integral',
    citation: 'Gunnarsson et al. [129], [5]',
    note: {
      zh: '加权密度近似（Eq. 96），在本例原子总能上略有过束缚（−528.957 a.u.）',
      en: 'Weighted-density approximation (Eq. 96); slightly overbinds Ar total energy here',
    },
  },
  {
    id: 'gga-b88lyp',
    method: 'GGA (B88LYP)',
    negEnergyHa: 527.551,
    category: 'semilocal',
    citation: 'Becke [97] + LYP [98]',
    note: {
      zh: '全表最接近实验值：仅差 +0.049 a.u.（≈ 1.33 eV），较 LDA 缩减误差逾 30 倍',
      en: 'Closest entry in Table 1: within +0.049 Ha (≈1.33 eV) of experiment, >30× closer than LDA',
    },
  },
  {
    id: 'experiment',
    method: 'experiment',
    negEnergyHa: 527.6,
    category: 'experiment',
    citation: 'Veillard & Clementi (1968)',
    note: {
      zh: '表注说明：有效数字少于计算值，因实验自动包含相对论与 QED Lamb 位移效应',
      en: 'Table caption: fewer significant digits because relativistic & QED Lamb-shift effects enter experiment',
    },
  },
]

export interface HkStatementItem {
  id: number
  title: Record<Lang, string>
  eqLabel: string
  tex: string
  summary: Record<Lang, string>
  caveat: Record<Lang, string>
  status: 'exact' | 'conditional'
}

export const HK_STATEMENTS: readonly HkStatementItem[] = [
  {
    id: 1,
    title: {
      zh: '(1) 存在性 / 唯一映射定理（第一 HK 定理）',
      en: '(1) Existence & Unique Mapping (First HK Theorem)',
    },
    eqLabel: 'Eqs. (20)–(21)',
    tex: String.raw`\Psi_0(\mathbf{r}_1,\dots,\mathbf{r}_N)=\Psi[n_0(\mathbf{r})],\qquad O_0=O[n_0]=\langle\Psi[n_0]|\hat{O}|\Psi[n_0]\rangle`,
    summary: {
      zh: '非简并基态波函数 Ψ₀ 是基态密度 n₀(r) 的唯一泛函，因此基态下一切力学量的期望值均被 n₀(r) 唯一确定。',
      en: 'The nondegenerate ground-state wave function Ψ₀ is a unique functional of n₀(r); hence every ground-state observable expectation value is a functional of n₀(r).',
    },
    caveat: {
      zh: '脚注 12：若基态简并，多个波函数可给出同一密度，虽不再存在唯一 Ψ[n]，但它们能量相同，因此 Ev[n] 与普适泛函 F[n] 仍良定义。',
      en: 'Footnote 12: For degenerate ground states Ψ[n] is nonunique, yet all degenerate states share the same energy so Ev[n] and F[n] remain well-defined.',
    },
    status: 'exact',
  },
  {
    id: 2,
    title: {
      zh: '(2) 能量变分原理（第二 HK 定理）',
      en: '(2) Variational Principle (Second HK Theorem)',
    },
    eqLabel: 'Eqs. (22)–(25)',
    tex: String.raw`E_v[n_0]\le E_v[n'],\qquad \frac{\delta E_v[n]}{\delta n(\mathbf{r})}=\mu=\frac{\partial E}{\partial N}`,
    summary: {
      zh: '固定外势 v(r) 下，对任何满足 N-可表示性的试探密度 n′(r) 求泛函值绝不会低于真实基态能量 Ev,0；在粒数守恒约束下极小化导出化学势 μ。',
      en: 'For fixed v(r), evaluating Ev[n′] on any trial density never drops below Ev,0; constrained minimization with Lagrange multiplier μ yields the chemical potential.',
    },
    caveat: {
      zh: 'N-可表示性已彻底解决（任一非负可积函数均可由反对称波函数生成 [39,40]）；Levy–Lieb 约束搜索则免除了对相互作用 v-可表示性的先验依赖。',
      en: 'Single-particle N-representability is solved (any nonnegative function suffices [39,40]); Levy–Lieb constrained search removes any interacting v-representability prerequisite.',
    },
    status: 'exact',
  },
  {
    id: 3,
    title: {
      zh: '(3) 普适内能泛函分解',
      en: '(3) Universal Internal-Energy Decomposition',
    },
    eqLabel: 'Eqs. (17), (26)–(27)',
    tex: String.raw`E_v[n]=T[n]+U[n]+V[n]=F[n]+\int d^3r\,n(\mathbf{r})v(\mathbf{r})`,
    summary: {
      zh: '动能 T[n] 与库仑相互作用 U[n] 合称普适泛函 F[n] = min_{Ψ→n} ⟨Ψ|T̂+Û|Ψ⟩，与具体体系无关；体系差异仅通过显式已知的线性项 V[n] 进入。',
      en: 'Kinetic T[n] and Coulomb U[n] combine into the v-independent universal functional F[n]; system specificity enters exclusively via the explicit linear functional V[n].',
    },
    caveat: {
      zh: '这一分离使我们能够针对不同原子、分子和固体共用同一套 Exc[n] 近似（脚注 8）。',
      en: 'This separation allows the same approximate Exc[n] to transfer across atoms, molecules, and solids (Footnote 8).',
    },
    status: 'exact',
  },
  {
    id: 4,
    title: {
      zh: '(4) 势能与激发态的完全确定（含条件限制）',
      en: '(4) Full Potential & Spectrum Determination (Conditional)',
    },
    eqLabel: 'Eqs. (28)–(30)',
    tex: String.raw`\hat{V}=E_k-\frac{(\hat{T}+\hat{U})\Psi_k}{\Psi_k}\implies \Psi_k(\mathbf{r}_1,\dots,\mathbf{r}_N)=\Psi_k[n_0]`,
    summary: {
      zh: '若不固定 v(r)，仅电荷密度 n₀ 就能通过薛定谔方程反解出外势 V̂（差一常数），从而原则上决定完整哈密顿量及其全部激发态 Ψ_k[n₀]。',
      en: 'Without holding v fixed, charge density n₀ fixes V̂ up to an additive constant via the Schrödinger equation, thereby determining the full Hamiltonian and all excited states Ψ_k[n₀].',
    },
    caveat: {
      zh: 'Sec. 3.3 重大修正：Eschrig–Pickett [32] 与 Capelle–Vignale [33,34] 证明第 4 条仅适用于纯电荷 DFT；在自旋 DFT 或流 DFT 中存在“势能非唯一性”，密度可唯一决定 Ψ₀ 但不能唯一决定势场！',
      en: 'Sec. 3.3 critical exception: Eschrig–Pickett [32] and Capelle–Vignale [33,34] showed Statement (4) holds only in charge-only DFT; in SDFT and CDFT, densities determine Ψ₀ without uniquely fixing the potentials.',
    },
    status: 'conditional',
  },
]

export interface Fig1NodeInfo {
  id: string
  branch: 'td' | 'static'
  label: string
  eqRef: string
  variables: Record<Lang, string>
  lostOrKept: Record<Lang, string>
  tex: string
}

export const FIG1_NODES: readonly Fig1NodeInfo[] = [
  {
    id: 'psi-td',
    branch: 'td',
    label: 'Ψ(x₁,x₂,…,x_N; t)',
    eqRef: 'Sec. 3.5 / Fig. 1',
    variables: { zh: '3N 空间 + N 自旋 + 时间变量 t', en: '3N spatial + N spin + time t' },
    lostOrKept: {
      zh: '含时多体纯态波函数，蕴含系统一切演化与关联信息，但高维空间无法直接计算。',
      en: 'Full time-dependent many-body wave function holding all information, yet computationally intractable.',
    },
    tex: String.raw`i\hbar\frac{\partial}{\partial t}\Psi(x_1,\dots,x_N;t)=\hat{H}(t)\Psi(x_1,\dots,x_N;t)`,
  },
  {
    id: 'g-n',
    branch: 'td',
    label: 'G(x₁,x₂,…,x_N; t)',
    eqRef: 'Sec. 3.5.1',
    variables: { zh: 'N-粒子格林函数', en: 'N-particle Green’s function' },
    lostOrKept: {
      zh: '把含时波函数编码进传播子层次结构；通过方程链（Eq. 37）连接两体与单粒子传播子。',
      en: 'Encodes time-dependent wave function into many-body propagators linked via equations of motion (Eq. 37).',
    },
    tex: String.raw`\left[i\hbar\partial_t + \frac{\hbar^2\nabla^2}{2m}-v\right]G = \hbar\delta - i\int d^3x\,U\,G^{(2)}`,
  },
  {
    id: 'g-1',
    branch: 'td',
    label: 'G(x₁,x₂; t)',
    eqRef: 'Eqs. (38)–(39)',
    variables: { zh: '单粒子格林函数（含动力学信息）', en: 'Single-particle Green’s function' },
    lostOrKept: {
      zh: '满足非线性 Dyson 方程（自能 Σ），仍可精确表达所有单体算符与总能 Ĥ 的期望值，并通过 Sham–Schlüter 方程 (39) 与 v_xc 相连。',
      en: 'Solves nonlinear Dyson equation with Σ; retains exact expectations of single-body operators and Ĥ, and links to v_xc via Sham–Schlüter Eq. (39).',
    },
    tex: String.raw`G = G^{(0)} + G^{(0)}\Sigma G,\qquad \gamma(x,x') = -i\lim_{t'\to t}G(x,x';t-t')`,
  },
  {
    id: 'n-td',
    branch: 'td',
    label: 'n(x₁; t)',
    eqRef: 'Footnote 25 / Sec. 6',
    variables: { zh: '1 组空间-自旋坐标 + 时间 t', en: 'Single x₁ coordinate + time t' },
    lostOrKept: {
      zh: '取 G 的等时对角元。看似丢失传播信息，但 Runge–Gross 定理保证 n(r,t)（给定初始态）唯一决定含时势与 Ψ(t)！',
      en: 'Equal-time diagonal limit. Despite integration, the Runge–Gross theorem guarantees n(r,t) uniquely determines Ψ(t) given Ψ(0).',
    },
    tex: String.raw`n(\mathbf{r},t)\;\stackrel{\text{Runge--Gross}}{\Longrightarrow}\;\Psi(\mathbf{r}_1,\dots,\mathbf{r}_N;t)`,
  },
  {
    id: 'psi-static',
    branch: 'static',
    label: 'Ψ(x₁,x₂,…,x_N)',
    eqRef: 'Eqs. (2), (42)–(43)',
    variables: { zh: '3N 空间 + N 自旋（零温纯态）', en: '3N spatial + N spin (T=0 pure state)' },
    lostOrKept: {
      zh: '非相对论定态多体波函数。N=100 粒子即有 300 空间与 100 自旋变量（p. 19）。',
      en: 'Time-independent many-body wave function; for N=100 particles, 300 spatial + 100 spin variables (p. 19).',
    },
    tex: String.raw`\hat{\gamma}=\frac{e^{-\beta\hat{H}}}{\mathrm{Tr}[e^{-\beta\hat{H}}]}\;\xrightarrow{T\to 0}\;|\Psi_0\rangle\langle\Psi_0|`,
  },
  {
    id: 'gamma-n',
    branch: 'static',
    label: 'γ(x₁,…,x_N; x′₁,…,x′_N)',
    eqRef: 'Eqs. (43)–(45)',
    variables: { zh: 'N-粒子密度矩阵（对角元即可求乘性算符）', en: 'N-particle density matrix' },
    lostOrKept: {
      zh: '由 Eq. (45) 积掉 N−2 个粒子自由度可得约化两体密度矩阵 γ₂，决定相互作用能与 xc 空穴。',
      en: 'Integrating out N−2 particles (Eq. 45) gives reduced 2-RDM γ₂, determining Û and the xc hole.',
    },
    tex: String.raw`\gamma_2(x_1,x_2;x'_1,x'_2)=\frac{N(N-1)}{2}\int dx_3\cdots dx_N\,\Psi^*\Psi`,
  },
  {
    id: 'gamma-1',
    branch: 'static',
    label: 'γ(x₁,x₂)',
    eqRef: 'Eqs. (46)–(51)',
    variables: { zh: '约化单粒子密度矩阵（1-RDM）', en: 'Reduced 1-particle density matrix' },
    lostOrKept: {
      zh: '可精确求一切单体算符（对角元求乘性势能，全矩阵求含导数的动能，Fn. 22），但无法显式写出两体能，且丢失了 G 中的动力学。',
      en: 'Gives all 1-body operators (diagonal for local v, full γ for kinetic T, Fn. 22), but loses explicit 2-body formulas and dynamics in G.',
    },
    tex: String.raw`\gamma(x_1,x'_1)=N\int dx_2\cdots dx_N\,\Psi^*(x_1,\dots)\Psi(x'_1,\dots),\quad \langle\hat{A}\rangle=\int dx\,a(x)\gamma(x,x)`,
  },
  {
    id: 'n-static',
    branch: 'static',
    label: 'n(x₁) / n(r)',
    eqRef: 'Eqs. (8), (52), HK',
    variables: { zh: '仅 3 个实空间坐标！', en: 'Only 3 real-space coordinates!' },
    lostOrKept: {
      zh: '仅保留显式对角自旋求和，却在基态下通过 Hohenberg–Kohn 定理隐式保留了完整 Ψ₀ 的全部信息！',
      en: 'Diagonal spin-summed density: explicit coordinates are integrated out, yet HK guarantees all ground-state Ψ₀ information remains implicitly intact.',
    },
    tex: String.raw`n(\mathbf{r})=\sum_s \gamma(\mathbf{r}s,\mathbf{r}s)\;\stackrel{\text{HK}}{\Longrightarrow}\;\Psi_0(\mathbf{r}_1,\dots,\mathbf{r}_N)`,
  },
]

export interface Fig3ChoiceItem {
  id: string
  token: string
  title: Record<Lang, string>
  summary: Record<Lang, string>
  details: Record<Lang, string[]>
}

export const FIG3_KS_CHOICES: readonly Fig3ChoiceItem[] = [
  {
    id: 'kinetic',
    token: '−∇²/2m',
    title: { zh: '动能算符与相对论级别', en: 'Kinetic Operator & Relativity' },
    summary: {
      zh: '可在非相对论薛定谔、标量相对论（忽略自旋-轨道耦合）或全相对论狄拉克方程之间选择。',
      en: 'Choose nonrelativistic Schrödinger, scalar relativistic (no spin-orbit coupling), or full relativistic Dirac.',
    },
    details: {
      zh: [
        '非相对论：标准 −ℏ²∇²/(2m)，适用于轻元素与常规分子/固体（Eq. 71）。',
        '标量相对论：保留相对论动能与 Darwin 项修正，保持单分量形式（Fig. 3）。',
        '全相对论 Dirac：大原子序数重元素必需，含自旋-轨道耦合（Fn. 3 & Sec. 6 RDFT）。',
      ],
      en: [
        'Nonrelativistic: standard −ℏ²∇²/(2m) for light elements (Eq. 71).',
        'Scalar relativistic: includes mass-velocity/Darwin corrections without spin-orbit coupling.',
        'Relativistic Dirac: required for high-Z atoms, including spin-orbit coupling (Fn. 3 & RDFT).',
      ],
    },
  },
  {
    id: 'vext',
    token: 'v_ext(r)',
    title: { zh: '全电子裸核势 vs 赝势 (PP)', en: 'All-Electron Nuclei vs Pseudopotential' },
    summary: {
      zh: '全电子计算显式处理所有内壳层；赝势将冻结芯电子与裸核打包为光滑势 v_ext^PP，只自洽求解价电子。',
      en: 'All-electron treats core states explicitly; pseudopotentials replace nuclei + inert core with smooth v_ext^PP for valence-only SCF.',
    },
    details: {
      zh: [
        'vs(r) 处理电子-电子相互作用，PP 处理芯电子密度，两者概念正交可叠加（Fn. 43）。',
        '去屏蔽（unscreening, Fn. 44）：v_ext^PP = v_s^PP − v_H[n_v^at] − v_xc[n_v^at]，因 xc 呈非线性故仅 Hartree 严格可加。',
        '代表方案：BHS [82]、Kleinman–Bylander [83]、Vanderbilt 超软 [84]、Troullier–Martins [85]，使数万电子体系平面波计算成为可能。',
      ],
      en: [
        'vs handles e–e interaction while PP handles core density—conceptually distinct (Fn. 43).',
        'Unscreening (Fn. 44): subtract valence Hartree & xc from atomic PP; nonlinear xc makes core-valence split approximate.',
        'Smooth PP enables plane-wave calculations up to tens of thousands of electrons (BHS, KB, Vanderbilt, Troullier–Martins).',
      ],
    },
  },
  {
    id: 'vh',
    token: 'v_H(r)',
    title: { zh: 'Hartree 势：积分法 vs 泊松方程', en: 'Hartree Potential: Integral vs Poisson' },
    summary: {
      zh: '既可直接做三维静电库仑积分 Eq. (11)，也可求解等价的泊松微分方程 ∇²v_H = −4πq²n(r)。',
      en: 'Compute via direct 3D Coulomb integral Eq. (11) or by solving Poisson’s differential equation.',
    },
    details: {
      zh: [
        '有限分子常用基组解析积分（尤其 GTO 高斯乘积定理）。',
        '周期性固体/平面波网格通常用 FFT 求解倒空间泊松方程以达到 O(M log M) 复杂度。',
      ],
      en: [
        'Molecular GTO codes evaluate analytical two-electron Coulomb integrals.',
        'Plane-wave/grid codes solve Poisson’s equation in reciprocal space via FFT.',
      ],
    },
  },
  {
    id: 'vxc',
    token: 'v_xc(r)',
    title: { zh: '交换关联近似家族', en: 'Exchange-Correlation Family' },
    summary: {
      zh: '整个 KS 方案唯一本质近似所在：L(S)DA → GGA → Meta-GGA → 杂化泛函 / OEP / SIC。',
      en: 'The core physical approximation of practical KS-DFT: L(S)DA → GGA → Meta-GGA → Hybrids / OEP / SIC.',
    },
    details: {
      zh: [
        '显式密度泛函（LDA, GGA）：直接求 δExc/δn 得到局域乘积势 v_xc(r)。',
        '隐式轨道泛函（Meta-GGA, EXX, SIC）：严格求 v_xc 需经链式法则与 OEP 积分方程 Eq. (91)，或退而使用广义 KS 轨道变分。',
      ],
      en: [
        'Explicit functionals (LDA, GGA) yield v_xc(r) directly via Eq. (14).',
        'Orbital functionals require OEP/KLI Eq. (91) for a multiplicative potential or generalized-KS orbital derivatives.',
      ],
    },
  },
  {
    id: 'orbitals',
    token: 'φ_n(r)',
    title: { zh: '辅助轨道展开与物理/化学基组', en: 'KS Orbitals & Basis Expansions' },
    summary: {
      zh: '轨道严格意义仅用于重构密度 n = ∑ f_i |φ_i|²，数值上可采用网格、物理基组或化学基组展开。',
      en: 'Strictly auxiliary functions generating n(r); numerically expanded on real-space meshes or physics/chemistry basis sets.',
    },
    details: {
      zh: [
        '固体物理固定基组：平面波 (PW)、紧束缚 / LCAO、OPW。',
        '固体物理能量依赖与线性化基组：APW、KKR → 线性化 LMTO 与 LAPW [75,76]。',
        '量子化学径向基组：STO（符合核尖点 Eq. 19）vs GTO（高斯乘积仍为高斯，便于多中心积分），折衷为收缩高斯 (CGTO) 如 Dunning [79] 基组。',
      ],
      en: [
        'Solid-state fixed bases: Plane Waves (PW), tight-binding / LCAO, OPW.',
        'Energy-dependent & linearized bases: APW, KKR → LMTO and LAPW [75,76].',
        'Quantum chemistry: STOs satisfy Kato cusp Eq. (19); GTOs enable closed-form products; contracted GTOs (Dunning [79]) balance both.',
      ],
    },
  },
  {
    id: 'eigenvalues',
    token: 'ε_n',
    title: { zh: '本征值身份：拉格朗日乘子 vs 能带近似', en: 'Eigenvalues: Lagrange Multipliers vs Bands' },
    summary: {
      zh: '形式上仅是正交归一约束的拉格朗日乘子，实证上常作固体准粒子能带零阶近似（但带隙低估 Δ_xc）。',
      en: 'Formally Lagrange multipliers; empirically used as zero-order band structures (missing Δ_xc in the gap).',
    },
    details: {
      zh: [
        '严格定理：在精确泛函下 ε_N(N) = −I，ε_{N+1}(N+1) = −A（Janak/Perdew–Levy）。',
        '总能 E₀ ≠ ∑ε_i，差值为双计修正项（Eq. 73，Fn. 36 & 37）。',
        '更严谨激发谱需用含时 TD-DFT 或多体 GW 自能近似（Eq. 78，Fn. 39）。',
      ],
      en: [
        'Exact theorem: for exact Exc, ε_N(N) = −I and ε_{N+1}(N+1) = −A.',
        'Total energy is not ∑ε_i: Eq. (73) subtracts double counting.',
        'Rigorous excitation spectra require TD-DFT or GW Dyson self-energy (Eq. 78, Fn. 39).',
      ],
    },
  },
]

export interface SingleParticleEqRow {
  id: string
  name: Record<Lang, string>
  eqRef: string
  tex: string
  operatorNature: Record<Lang, string>
  exchange: Record<Lang, string>
  correlation: Record<Lang, string>
  eigenvalueMeaning: Record<Lang, string>
}

export const SINGLE_PARTICLE_EQUATIONS: readonly SingleParticleEqRow[] = [
  {
    id: 'hartree',
    name: { zh: 'Hartree 方程', en: 'Hartree Equation' },
    eqRef: 'Eq. (76)',
    tex: String.raw`\left[-\frac{\hbar^2\nabla^2}{2m}+v(\mathbf{r})+v_H(\mathbf{r})\right]\phi_i^H(\mathbf{r})=\epsilon_i^H\phi_i^H(\mathbf{r})`,
    operatorNature: { zh: '局域乘积势，不含反对称性', en: 'Local multiplicative; simple product Ψ' },
    exchange: { zh: '忽略（包含未抵消的自相互作用）', en: 'Neglected (uncorrected self-interaction)' },
    correlation: { zh: '忽略', en: 'Neglected' },
    eigenvalueMeaning: { zh: '独立电子平均场单粒子能级', en: 'Mean-field product-state levels' },
  },
  {
    id: 'hf',
    name: { zh: 'Hartree–Fock 方程', en: 'Hartree–Fock Equation' },
    eqRef: 'Eq. (77)',
    tex: String.raw`\left[-\frac{\hbar^2\nabla^2}{2m}+v+v_H\right]\phi_i^{HF}(\mathbf{r})-q^2\int d^3r'\frac{\gamma(\mathbf{r},\mathbf{r}')}{|\mathbf{r}-\mathbf{r}'|}\phi_i^{HF}(\mathbf{r}')=\epsilon_i^{HF}\phi_i^{HF}(\mathbf{r})`,
    operatorNature: { zh: '含非局域积分算符（计算代价高于 KS）', en: 'Nonlocal integral Fock operator (harder than KS)' },
    exchange: { zh: '精确（单 Slater 行列式）', en: 'Exact (single Slater determinant)' },
    correlation: { zh: '完全忽略（定义 quantum chemistry Ec）', en: 'Completely neglected' },
    eigenvalueMeaning: {
      zh: 'Koopmans 定理：未弛豫的电离能（忽略移除电子后其余电子重排）',
      en: 'Koopmans theorem: unrelaxed electron-removal energies (neglecting orbital relaxation)',
    },
  },
  {
    id: 'ks',
    name: { zh: 'Kohn–Sham 方程', en: 'Kohn–Sham Equation' },
    eqRef: 'Eq. (71)',
    tex: String.raw`\left[-\frac{\hbar^2\nabla^2}{2m}+v(\mathbf{r})+v_H(\mathbf{r})+v_{xc}(\mathbf{r})\right]\phi_i(\mathbf{r})=\epsilon_i\phi_i(\mathbf{r})`,
    operatorNature: { zh: '局域、不依赖能量的有效乘积势 vs(r)', en: 'Local, energy-independent multiplicative vs(r)' },
    exchange: { zh: '打包在 v_xc 中（可近似或用 OEP-EXX 精确处理）', en: 'Inside v_xc (approximated or exact via OEP-EXX)' },
    correlation: { zh: '同时包含势能与动能关联 Tc = T − Ts', en: 'Included (both U−UH and kinetic Tc = T−Ts)' },
    eigenvalueMeaning: {
      zh: '辅助拉格朗日乘子；仅 ε_N(N)=−I 严格（含弛豫效应！），其余仅作能带零阶近似',
      en: 'Auxiliary multipliers; only ε_N(N)=−I is exact (with relaxation!); others approximate bands',
    },
  },
  {
    id: 'dyson',
    name: { zh: 'Dyson 单粒子准粒子方程', en: 'Dyson Quasiparticle Equation' },
    eqRef: 'Eq. (78)',
    tex: String.raw`\left(-\frac{\hbar^2\nabla^2}{2m}+v(\mathbf{r})\right)\psi_k(\mathbf{r})+\int d^3r'\,\Sigma(\mathbf{r},\mathbf{r}',E_k)\psi_k(\mathbf{r}')=E_k\psi_k(\mathbf{r})`,
    operatorNature: { zh: '非局域且依赖能量 E_k 的不可约自能 Σ', en: 'Nonlocal, energy-dependent irreducible self-energy Σ' },
    exchange: { zh: '严格含于 Σ（例如 GW 近似以 KS 为输入）', en: 'Rigorous inside Σ (GW builds on KS input)' },
    correlation: { zh: '严格多体动力学关联与屏蔽效应', en: 'Full many-body dynamical correlation & screening' },
    eigenvalueMeaning: {
      zh: '多体系统真实的准电子增减（电离/亲和）能量 E_k',
      en: 'True quasiparticle electron addition and removal energies E_k',
    },
  },
]

export interface FunctionalLadderItem {
  id: 'local' | 'semilocal' | 'nonlocal'
  tabLabel: Record<Lang, string>
  title: Record<Lang, string>
  eqRefs: string
  tex: string
  summary: Record<Lang, string>
  highlights: Record<Lang, string[]>
  limitations: Record<Lang, string[]>
}

export const FUNCTIONAL_LADDER_DATA: readonly FunctionalLadderItem[] = [
  {
    id: 'local',
    tabLabel: { zh: '局域近似 · TF / LDA', en: 'Local · TF / LDA' },
    title: { zh: 'Thomas–Fermi 与局域密度近似 (LDA / LSDA)', en: 'Thomas–Fermi & Local-Density Approximation (LDA)' },
    eqRefs: 'Eqs. (32)–(35), (79)–(85)',
    tex: String.raw`E_{xc}^{LDA}[n]=\int d^3r\,e_{xc}^{hom}(n(\mathbf{r})),\qquad e_x^{hom}(n)=-\frac{3q^2}{4}\left(\frac{3}{\pi}\right)^{1/3}n^{4/3}`,
    summary: {
      zh: '把空间非均匀体系微分为无数小胞元，每点用同密度均匀电子液的体积能量密度拼接。TF 连动能都局域化因而分子不稳；KS-LDA 只近似较小的 Exc，借助精确 xc 空穴求和规则 −1 在固体晶格与结构预测上取得惊人成功。',
      en: 'Treats each infinitesimal cell as a uniform electron liquid of density n(r). Thomas–Fermi applies this to Ts (leaving molecules unbound), whereas KS-LDA restricts it to Exc—where the exact −1 xc-hole sum rule enforces systematic error cancellation.',
    },
    highlights: {
      zh: [
        '交换密度 e_x^hom 精确已知（Eq. 82），关联密度 e_c^hom 由 Ceperley–Alder QMC 精确参数化（VWN [92]、PZ81 [93]、PW92 [94]）',
        '单电子均恒密度下无自相互作用，固体几何与晶格常数误差常小于 0.005 nm（Fn. 7）',
      ],
      en: [
        'Exact uniform exchange Eq. (82); correlation parametrized from Ceperley–Alder QMC (VWN, PZ81, PW92)',
        'Exact for uniform gas; solid lattice constants typically accurate within < 0.005 nm (Fn. 7)',
      ],
    },
    limitations: {
      zh: [
        '渐近有效势呈指数衰减而非 −1/r，导致负离子（电子亲和势）束缚过弱甚至不束缚（Fn. 15）',
        '通常高估结合能并低估化学反应势垒，难以达到化学精度 1 kcal/mol = 0.04336 eV/particle（p. 45）',
        'Δ_xc = 0 导致固体基本带隙严重低估，强关联过渡金属氧化物尤为突出',
      ],
      en: [
        'Exponential asymptotic decay (not −1/r) makes anions too weakly bound or unbound (Fn. 15)',
        'Typically overbinds molecules, missing 1 kcal/mol = 0.04336 eV/particle chemical accuracy (p. 45)',
        'Predicts Δ_xc = 0, severely underestimating fundamental gaps (up to 100%, Fn. 7)',
      ],
    },
  },
  {
    id: 'semilocal',
    tabLabel: { zh: '半局域 · GEA / GGA', en: 'Semilocal · GEA / GGA' },
    title: { zh: '梯度展开 (GEA) 到广义梯度近似 (GGA)', en: 'Gradient Expansion (GEA) to Generalized-Gradient (GGA)' },
    eqRefs: 'Eqs. (86)–(88)',
    tex: String.raw`E_{xc}^{GGA}[n]=\int d^3r\,f(n(\mathbf{r}),\nabla n(\mathbf{r})),\qquad E_x^{GEA(2)}[n]=E_x^{LDA}[n]-\frac{10q^2}{432\pi(3\pi^2)^{1/3}}\int d^3r\,\frac{|\nabla n|^2}{n^{4/3}}`,
    summary: {
      zh: '系统梯度展开 GEA 往往破坏 xc 空穴归一化反而比 LDA 更差；80 年代重大突破是放弃逐阶幂级数，构造一般函数 f(n, ∇n) 并强制空穴截断与精确约束。PBE（物理重约束）与 BLYP（化学重拟合）成为 DFT 主力。',
      en: 'Systematic power-series gradient expansions (GEA) violate hole sum rules and often worsen LDA. GGA replaces series expansion with general f(n, ∇n) forms—most famously constraint-based PBE in physics and fitted BLYP in chemistry.',
    },
    highlights: {
      zh: [
        'Footnote 49 巧证：由量纲分析即可唯一锁定二阶交换梯度项必正比于 |∇n|²/n^(4/3)',
        '对共价键、离子键、金属键及氢键均能给出可靠描述，显著修复分子热化学误差（Table 1 Ar 达 −527.551 a.u.）',
      ],
      en: [
        'Footnote 49: dimensional analysis alone forces the 2nd-order exchange gradient term ∝ |∇n|²/n^(4/3)',
        'Reliable across covalent, ionic, metallic, and H-bonds; B88LYP hits −527.551 Ha for Ar (expt −527.6)',
      ],
    },
    limitations: {
      zh: [
        '仍为半局域近似，无法描述长程色散 / 范德华相互作用（Fn. 50 仅 PBE/TPSS 在平衡近程偶有表现）',
        '仍不满足单电子无自相互作用，且对整数电子数跨界处依然光滑、缺少导数不连续性 Δ_xc',
      ],
      en: [
        'Fails to capture long-range asymptotic van der Waals dispersion interactions (Fn. 50)',
        'Retains self-interaction error and predicts Δ_xc = 0 across integer electron numbers',
      ],
    },
  },
  {
    id: 'nonlocal',
    tabLabel: { zh: '非局域与轨道 · Meta / Hybrid / SIC / OEP / ADA', en: 'Nonlocal · Meta / Hybrid / SIC / OEP / ADA' },
    title: { zh: '轨道泛函、自相互作用修正、OEP 与显式积分非局域泛函', en: 'Orbital Functionals, PZ-SIC, OEP/EXX & ADA/WDA' },
    eqRefs: 'Eqs. (89)–(96)',
    tex: String.raw`\tau(\mathbf{r})=\frac{\hbar^2}{2m}\sum_i |\nabla\phi_i|^2,\qquad v_{xc}(\mathbf{r})=\int d^3r' d^3r''\sum_i\left[\frac{\delta E_{xc}^{orb}}{\delta \phi_i(\mathbf{r}')}\frac{\delta \phi_i(\mathbf{r}')}{\delta v_s(\mathbf{r}'')}\frac{\delta v_s(\mathbf{r}'')}{\delta n(\mathbf{r})}+\text{c.c.}\right]`,
    summary: {
      zh: '通过引入动能密度 τ(r)（Meta-GGA）、混合一定比例精确 Fock 交换（杂化泛函如 B3LYP）、逐轨道扣除自相互作用（PZ-SIC）或用链式法则 OEP/KLI 反求共同局域势，突破半局域极限；另一条显式路径是 ADA/WDA 双重点积分泛函。',
      en: 'Incorporates KS kinetic-energy density τ(r) (Meta-GGAs), exact Fock exchange fractions (hybrids like B3LYP), orbital self-interaction correction (PZ-SIC), or OEP/KLI chain-rule inversion; explicitly nonlocal ADA/WDA integrate density over finite spatial regions.',
    },
    highlights: {
      zh: [
        'B3LYP（B3 + LYP）长期统治量子化学热化学计算；TPSS Meta-GGA 满足四阶梯度展开与核处有限交换势 [2]',
        'OEP–EXX 与 KLI 近似将精确交换写入严格乘积势 Kohn–Sham 方程，可消除轨道自相互作用误差',
        'ADA/WDA 在低维体系 [114,130] 与体相硅 [131] 中超越局域与半局域近似',
      ],
      en: [
        'B3LYP dominates quantum chemistry; TPSS Meta-GGA satisfies 4th-order gradient limits & finite nuclear exchange potential',
        'OEP-EXX (+ KLI approximation) keeps multiplicative v_xc while handling exact orbital exchange',
        'ADA/WDA outperform LDA/GGAs in low-dimensional systems [114,130] and bulk silicon [131]',
      ],
    },
    limitations: {
      zh: [
        'PZ-SIC 直接对轨道变分导致每个轨道拥有不同有效势；OEP 积分方程计算代价高（常用 post-GGA 或轨道自洽折衷）',
        'ADA/WDA 双重空间积分成本显著高于 GGA，普及度较低；杂化系数带一定经验性',
      ],
      en: [
        'Direct PZ-SIC yields orbital-dependent potentials; full OEP integral equations are computationally heavy',
        'ADA/WDA 3D convolution integrals are costly; hybrid weights introduce empirical parameters',
      ],
    },
  },
]

export interface ExtensionCardItem {
  id: string
  acronym: string
  title: Record<Lang, string>
  conjugateVars: Record<Lang, string>
  eqRefs: string
  tex: string
  summary: Record<Lang, string>
  milestone: Record<Lang, string>
}

export const EXTENSIONS_DATA: readonly ExtensionCardItem[] = [
  {
    id: 'sdft',
    acronym: 'SDFT',
    title: { zh: '自旋密度泛函理论与非共线磁性', en: 'Spin-DFT (SDFT) & Noncollinear Magnetism' },
    conjugateVars: { zh: '共轭变量：(n↑, n↓) ↔ (vs,↑, vs,↓) 或 (n, m)', en: 'Variables: (n↑, n↓) ↔ (vs,↑, vs,↓)' },
    eqRefs: 'Eqs. (97)–(101), Fn. 52–56',
    tex: String.raw`E_x^{SDFT}[n_\uparrow,n_\downarrow]=\frac{1}{2}\big(E_x^{DFT}[2n_\uparrow]+E_x^{DFT}[2n_\downarrow]\big),\qquad v_{xc,\downarrow}-v_{xc,\uparrow}=\mu_0 B_{xc}`,
    summary: {
      zh: '实用计算中绝大多数所谓“DFT”实质都是 SDFT（Fn. 55）。在塞曼磁场或自发铁磁体系中分别演化自旋上/下 Kohn–Sham 方程；交换满足严格自旋标度 Eq. (99)，若自旋方向空间扭曲则升级为矢量 m(r) 非共线 SDFT。',
      en: 'Almost all practical DFT calculations are actually SDFT (Fn. 55). Separate spin-up/down KS equations reproduce n and magnetization m; exchange obeys exact spin-scaling Eq. (99), and spatially twisting spins require vector m(r) noncollinear SDFT.',
    },
    milestone: {
      zh: 'von Barth–Hedin [89] 与 Vosko–Wilk–Nusair [92] 插值方案奠定 LSDA；内部磁场 Bxc 是过渡金属铁磁性起源。',
      en: 'von Barth–Hedin [89] & VWN [92] spin interpolation; internal exchange-correlation field Bxc drives itinerant ferromagnetism.',
    },
  },
  {
    id: 'rdft',
    acronym: 'RDFT',
    title: { zh: '相对论密度泛函理论', en: 'Relativistic DFT (RDFT)' },
    conjugateVars: { zh: '基本变量：四维相对论流密度 j^μ', en: 'Variable: 4-current density j^μ' },
    eqRefs: 'Sec. 6, p. 56',
    tex: String.raw`\text{KS Equation}\;\longrightarrow\;\text{Single-Particle Dirac Equation}\;\big(\text{includes spin-orbit coupling}\big)`,
    summary: {
      zh: '当重元素核电荷 Z 很大、电子趋近相对论速度时（Fn. 3），标准非相对论 DFT/SDFT 无法自洽包含自旋-轨道耦合与轨道流交互作用，需改写为以四维流 j^μ 为变量的狄拉克型 Kohn–Sham 方程。',
      en: 'For heavy-Z atoms and spin-orbit coupling, Schrödinger KS equations are replaced by single-particle Dirac KS equations built on the four-current j^μ.',
    },
    milestone: {
      zh: '需仔细处理负能海（Dirac sea）下的重整化与变分边界问题（Engel [10,19], Eschrig [18], Strange [28]）。',
      en: 'Involves subtle QED renormalization and variational treatment in the presence of negative-energy states.',
    },
  },
  {
    id: 'cdft',
    acronym: 'CDFT',
    title: { zh: '非相对论流密度泛函理论', en: 'Nonrelativistic Current-DFT (CDFT)' },
    conjugateVars: { zh: '共轭变量：nσ(r) 与顺磁流密度矢量 j_p(r)', en: 'Variables: spin density nσ(r) & paramagnetic current j_p(r)' },
    eqRefs: 'Sec. 6, p. 56',
    tex: String.raw`\big(n(\mathbf{r}),\,\mathbf{j}_p(\mathbf{r})\big)\;\longrightarrow\;\text{NMR shielding, Quantum Hall, Spin currents [140--148]}`,
    summary: {
      zh: 'RDFT 在流版本上极复杂且常用仅保留自旋的版本而丢失流信息。Vignale 与 Rasolt [140,141] 建立非相对论流 DFT，显式追踪顺磁流 j_p(r) 以耦合外磁场，直接服务核磁共振 (NMR) 与量子霍尔效应。',
      en: 'Formulated by Vignale & Rasolt [140,141] to capture magnetic orbital currents j_p(r) cleanly without full Dirac machinery—vital for NMR and quantum Hall physics.',
    },
    milestone: {
      zh: 'Capelle 与 Gross [146] 证明自旋流存在使 SDFT 与 CDFT 的 xc 泛函之间存在类似 Eq. (99) 的精确联系。',
      en: 'Capelle & Gross [146] established an exact link between SDFT and CDFT xc functionals via spin currents.',
    },
  },
  {
    id: 'tddft',
    acronym: 'TD-DFT',
    title: { zh: '激发态与含时密度泛函理论', en: 'Excited States & Time-Dependent DFT (TD-DFT)' },
    conjugateVars: { zh: '核心定理：Runge–Gross 定理 [51] · 含时密度 n(r,t)', en: 'Foundation: Runge–Gross Theorem [51] · n(r,t)' },
    eqRefs: 'Fn. 25, Fig. 1, Sec. 6 p. 57',
    tex: String.raw`n(\mathbf{r},t)\;\stackrel{\text{Runge--Gross}}{\Longrightarrow}\;v(\mathbf{r},t)\;\text{(up to }c(t)\text{)}\;\Longrightarrow\;\Psi(\mathbf{r}_1,\dots,\mathbf{r}_N;t)`,
    summary: {
      zh: '标准 HK 为基态理论，不可直接照搬证明含时情形；Runge–Gross 证明给定初始态下 n(r,t) 决定含时外势。通过线性响应提取光学激发能与振子强度已成为量子化学标准激发态工具，也可模拟强激光场下超快动力学。',
      en: 'Cannot be proved via HK ground-state energy minimization; Runge–Gross relates n(r,t) to v(r,t) for fixed initial Ψ(0). Linear-response TD-DFT powers molecular excitations and strong-field dynamics.',
    },
    milestone: {
      zh: '并列替代路径：Theophilou/Gross–Oliveira–Kohn 系综 DFT [26,156]、对称性依赖泛函 [90,154] 及多体 GW/BSE [70]。',
      en: 'Complementary excited-state frameworks include symmetry-dependent functionals [90,154] and ensemble DFT [26,156].',
    },
  },
  {
    id: 'models',
    acronym: 'Model DFT',
    title: { zh: '模型哈密顿量 DFT（Hubbard / Heisenberg）', en: 'DFT for Model Hamiltonians' },
    conjugateVars: { zh: '局域格点密度变量：如格点占据数 n_i', en: 'Variable: lattice site occupation n_i' },
    eqRefs: 'Sec. 6, pp. 57–58',
    tex: String.raw`\text{Ab initio }H \;\longrightarrow\; \text{Hubbard / }\delta\text{-interaction / Heisenberg }\xrightarrow{\text{BETHE + LDA}} E_{xc}^{\text{lattice}}`,
    summary: {
      zh: '反其道而行之：不是增加项让从头算哈密顿量更复杂，而是将 DFT 思想移植到 Hubbard [171]、δ-相互作用 [172] 与 Heisenberg [173] 简化强关联模型，用 Bethe Ansatz 精确解充当格点“均匀参照系”。',
      en: 'Applies DFT to simplified strongly correlated lattice Hamiltonians (Hubbard, delta-interaction, Heisenberg), replacing the uniform electron gas with exact Bethe-ansatz uniform reference solutions.',
    },
    milestone: {
      zh: 'Capelle 团队（Lima, Oliveira 等 [171,173,174]）用 BALDA 精密刻画了一维强关联格点系统相变与局域矩。',
      en: 'Gunnarsson–Schönhammer [170] and Lima–Oliveira–Capelle [171] demonstrated high-accuracy BALDA on inhomogeneous Hubbard chains.',
    },
  },
  {
    id: 'conceptual',
    acronym: 'CDFT-Chem',
    title: { zh: '概念化学 DFT：反应性指数体系', en: 'Conceptual DFT: Chemical Reactivity Indices' },
    conjugateVars: { zh: '基本泛函导数：μ = ∂E/∂N，硬度 η，Fukui 函数 f(r)', en: 'Derivatives: μ = ∂E/∂N, hardness η, Fukui f(r)' },
    eqRefs: 'Eq. (25) & Sec. 6 p. 58',
    tex: String.raw`\mu=\left(\frac{\partial E}{\partial N}\right)_v=-\chi,\qquad f(\mathbf{r})=\left(\frac{\partial n(\mathbf{r})}{\partial N}\right)_v=\left(\frac{\delta \mu}{\delta v(\mathbf{r})}\right)_N`,
    summary: {
      zh: '不依赖直接求解近似 KS 方程，而是利用总能泛函 E[N, v] 对电子数 N 与外势 v(r) 的各级响应导数，为电负性、化学硬度/软度、Fukui 函数与芳香性提供严格量子力学定量定义 [6,175,176]。',
      en: 'Quantifies classical chemical concepts—electronegativity, hardness, softness, Fukui functions, and aromaticity—directly from functional derivatives of E[N, v] [6,175,176].',
    },
    milestone: {
      zh: '将定性有机与无机反应选择性规则与 Hohenberg–Kohn 变分方程 Eq. (25) 直接挂钩。',
      en: 'Connects qualitative chemical reactivity rules directly back to the HK Euler–Lagrange chemical potential Eq. (25).',
    },
  },
]

export interface AuditErratumItem {
  id: string
  location: string
  printedText: string
  auditFinding: Record<Lang, string>
  verifiedFixTex: string
}

export const CRITICAL_ERRATA: readonly AuditErratumItem[] = [
  {
    id: 'eq90-sign',
    location: 'Eq. (90), p. 50',
    printedText: 'E_xc^{SIC} = E_xc^{approx} − ∑ (E_H[n_{iσ}] − E_xc^{approx}[n_{iσ}, 0])',
    auditFinding: {
      zh: '括号内印刷为减号（−）属明显排印笔误：若代入单电子体系 (N=1)，按印刷式算出 2 E_xc[n^(1),0] − E_H[n^(1)] ≠ −E_H[n^(1)]，反而加倍了 xc 误差。依据 Perdew–Zunger [93] 原式应为加号（+），减去“单电子 Hartree 与 xc 之和”才精确归零！',
      en: 'Sign typo inside parentheses (− instead of +): plugging a 1-electron density into the printed expression yields 2 E_xc[n^(1),0] − E_H[n^(1)] ≠ −E_H[n^(1)]. Perdew–Zunger [93] uses (+), subtracting (E_H + E_xc) so the 1-electron limit cancels exactly.',
    },
    verifiedFixTex: String.raw`E_{xc}^{approx,SIC}[n_\uparrow,n_\downarrow]=E_{xc}^{approx}[n_\uparrow,n_\downarrow]-\sum_{i,\sigma}\Big(E_H[n_{i\sigma}]+E_{xc}^{approx}[n_{i\sigma},0]\Big)`,
  },
  {
    id: 'eq39-typos',
    location: 'Eq. (39), p. 21',
    printedText: '∫ d³r′ v_xc(r) ∫ ω G_s(r,r′;ω) G(r′,r;ω) = … G(yr′′, r; ω)',
    auditFinding: {
      zh: 'Sham–Schlüter 方程存在三处印刷瑕疵：右侧末尾 G(yr′′, r; ω) 多出字符 y；两侧频率积分 ∫ ω 缺微分符号 d；左侧势能应为 v_xc(r′) 置于 ∫ d³r′ 积分号内（因积分遍历中间点 r′）。',
      en: 'Three print slips in the Sham–Schlüter equation: stray letter y in G(yr′′, r; ω), missing d in ∫ dω on both sides, and LHS v_xc(r) sits outside its coordinate argument r′ under ∫ d³r′.',
    },
    verifiedFixTex: String.raw`\int d^3r'\,v_{xc}(\mathbf{r}')\int d\omega\,G_s(\mathbf{r},\mathbf{r}';\omega)G(\mathbf{r}',\mathbf{r};\omega)=\int d^3r'\int d^3r''\int d\omega\,G_s(\mathbf{r},\mathbf{r}';\omega)\Sigma_{xc}(\mathbf{r}',\mathbf{r}'';\omega)G(\mathbf{r}'',\mathbf{r};\omega)`,
  },
  {
    id: 'eq42-index',
    location: 'Eq. (42), p. 22',
    printedText: 'γ̂ = |Ψ_i⟩⟨Ψ_i| (at zero temperature)',
    auditFinding: {
      zh: '原文紧承 Eq. (41) 的激发态求和写“零温只有基态贡献”，但 Eq. (42) 误沿用了求和哑指标 i 而非基态指标 0（非简并基态下应为 |Ψ₀⟩⟨Ψ₀|）。',
      en: 'Immediately after saying only the ground state survives at T=0, Eq. (42) retains dummy index i from Eq. (41) instead of ground-state index 0 (|Ψ₀⟩⟨Ψ₀|).',
    },
    verifiedFixTex: String.raw`\hat{\gamma}\xrightarrow{T\to 0}|\Psi_0\rangle\langle\Psi_0|`,
  },
  {
    id: 'p45-cancellation',
    location: 'p. 45 & Table 1 (p. 48)',
    printedText: '“typically, LDA underestimates E_c but overestimates E_x”',
    auditFinding: {
      zh: '符号约定易引起初学者困惑：因 E_x < 0、E_c < 0，按有符号数值确有 E_x^LDA > E_x^exact（−524.517 > −526.818，即代数“高估”）和 E_c^LDA < E_c^exact（代数“低估”）；但按物理幅值大小，LDA 实际是低估交换能幅值 |E_x|、高估关联能幅值 |E_c|。两者正负相反从而系统抵消。',
      en: 'Sign convention nuance: because Ex, Ec < 0, LDA algebraically overestimates Ex (−524.517 > −526.818) and underestimates Ec, which means in magnitude LDA underestimates |Ex| and overestimates |Ec|—opposite errors that cancel.',
    },
    verifiedFixTex: String.raw`\underbrace{E_x^{LDA}-E_x^{exact}}_{>0,\;\approx +2.30\text{ Ha on Ar}}+\underbrace{E_c^{LDA}-E_c^{exact}}_{<0}\approx 0\quad(\text{sum rule }\int d^3r'\,n_{xc}^{LDA}=-1)`,
  },
]
