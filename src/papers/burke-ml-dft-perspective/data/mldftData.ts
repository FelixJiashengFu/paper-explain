import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface BurkeMetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  contactEmail: string
  funding: Record<Lang, string>
  pagesCount: number
}

export const BURKE_META: BurkeMetaExtended = {
  slug: 'burke-ml-dft-perspective',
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
  date: '2025-03-03',
  addedAt: '2026-12-17T00:41:00Z',
  venue: 'arXiv:2503.01709v1 · Springer Series in Solid-State Sciences (Submitted)',
  license: 'arXiv Preprint',
  doi: 'arXiv:2503.01709',
  doiUrl: 'https://arxiv.org/abs/2503.01709',
  contactEmail: 'akashi.ryosuke@qst.go.jp',
  pagesCount: 46,
  title: {
    zh: '机器能学会密度泛函吗？ML-DFT 的过去、现在与未来',
    en: 'Can Machines Learn Density Functionals? Past, Present, and Future of ML in DFT',
  },
  subtitle: {
    zh: 'Akashi、Sogal 与 Burke 对机器学习密度泛函理论的系统综述：剖析构型与组分泛化边界、DC-DFT 泛函/密度误差分解、物理约束与数据标度权衡、Kohn-Sham 正则化器及未来路线图',
    en: 'A comprehensive perspective by Akashi, Sogal, and Burke on machine learning in DFT: dissecting configurational vs. compositional generalization, functional- vs. density-driven error decomposition, exact constraints vs. data scaling, the Kohn–Sham regularizer, and the road ahead.',
  },
  originalTitle: 'Can machines learn density functionals? Past, present, and future of ML in DFT',
  authors: 'Ryosuke Akashi, Mihira Sogal, and Kieron Burke',
  affiliation: {
    zh: '日本量子科学技术研究开发机构（QST）· 加州大学尔湾分校（UC Irvine）',
    en: 'National Institutes for Quantum Science and Technology (QST) · University of California, Irvine',
  },
  funding: {
    zh: 'JSPS KAKENHI 23H04530 (R.A.) · NSF CHE-2154371 (M.S., K.B.)',
    en: 'JSPS KAKENHI Grant No. 23H04530 (R.A.) · NSF Grant CHE-2154371 (M.S., K.B.)',
  },
  summary: {
    zh: '自 Thomas–Fermi 与 Hohenberg–Kohn–Sham 奠基以来，密度泛函理论（DFT）凭借 O(M³) 标度成为分子与材料电子结构计算的基石，但其精度受限于动能泛函 Ts[n] 与交换关联泛函 Exc[n] 的近似形式。Akashi、Sogal 与 Burke 从百年 DFT 物理构造（LDA、PBE、B88、B3LYP）出发，系统梳理了 2012–2025 年 ML-DFT 的核心进展：区分基于纯密度 n(r)、外势 Vion(r) 与元素标签的三级 ML 介入方式；对比能量/势能直接拟合、Δ-ML 跨阶跃迁与通过自洽 KS 循环（DeePKS、KS 正则化器）反传学习；揭示均匀标度、分数电子线性与“物理约束神经网络”（pcNN 仅靠 3 个分子训练即可迁移至 144 个分子与 48 种固体）的作用与边界；最终以“构型泛化 vs. 组分泛化”和 DC-DFT“泛函驱动误差 vs. 密度驱动误差”框架总结成功与失败规律，提出用少量易算非局域密度特征突破 DM21 等全密度模型的泛化瓶颈。',
    en: 'From Thomas–Fermi and Hohenberg–Kohn–Sham to modern neural functionals, DFT balances accuracy and O(M³) computational cost via approximations to Ts[n] and Exc[n]. Akashi, Sogal, and Burke connect classical human functional design (LDA, PBE, B88, B3LYP) with a decade of ML-DFT advances: classifying three levels of ML integration (pure n(r), Vion(r), or atomic labels), comparing direct functional fitting, Δ-DFT ladder-skipping, and differentiable Kohn–Sham SCF learning (KS regularizer, DeePKS), and analyzing exact conditions—uniform scaling, fractional-N linearity, and physical constraints (pcNN generalizing from 3 training molecules to 144 molecules and 48 solids). Synthesizing lessons through configurational vs. compositional generalization and the DC-DFT decomposition into functional-driven and density-driven errors, they chart a roadmap beyond DM21’s convergence and cost limits toward compact, transferable non-local density descriptors.',
  },
  highlights: {
    zh: [
      '三层级 ML-DFT 与 Jacob 阶梯图谱（Sec. 4.1.3 & Fig. 1）：区分纯密度 n(r)、势泛函 Vion(r) 与元素描述符，并解析 Δ-DFT 如何以 GGA 成本跨三阶跃迁逼近 CCSD(T) 精度',
      'DC-DFT 误差分解实验室（Eq. 36 & Table 2）：实时求解变分密度，精确验证 ΔE = (Ẽ[n] − E[n]) + (Ẽ[ñ] − Ẽ[n])，直观对照泛函驱动误差、密度驱动误差与不同密度源的 RDE 信噪比',
      '物理约束与 KS 正则化器实验室（Eqs. 33–35）：真实运行一维 Kohn-Sham 自洽迭代，演示噪声泛函导数失稳与 KS 正则化平滑机制，并实时检验坐标均匀标度及分数粒子数线性条件',
      '实证表格与未来路线图（Tables 1–2 & Sec. 5–6）：完整转录 pcNN（3 分子→144 分子/48 固体）与 RDE 信噪比表，对照构型/组分泛化案例（Nagai 1D 相边界、丙二醛、DM21）及与后续 Skala-1.1 路线的对话',
    ],
    en: [
      '3-Level ML-DFT & Jacob’s Ladder paths (Sec. 4.1.3 & Fig. 1): distinguishes pure n(r), potential functional Vion(r), and elemental labels, plus Δ-DFT skipping three rungs toward CCSD(T)',
      'Live DC-DFT Error Decomposition Lab (Eq. 36 & Table 2): variationally solves radial trial densities to verify ΔE = (Ẽ[n] − E[n]) + (Ẽ[ñ] − Ẽ[n]) and inspect Table 2 RDE signal-to-noise scaling',
      'Exact Constraints & KS Regularizer Lab (Eqs. 33–35): runs a genuine 1D Kohn–Sham SCF cycle comparing noisy ML derivatives vs. KS regularization, uniform scaling invariance, and fractional-N linearity',
      'Verified Tables & Roadmap (Tables 1–2 & Secs. 5–6): transcribes Table 1 (pcNN 3-molecule generalization) and Table 2 (RDE scores), dissects configurational vs. compositional boundaries (Nagai 1D, malonaldehyde, DM21), and links forward to Skala-1.1',
    ],
  },
  metrics: [
    {
      value: { zh: '36 式 · 154 篇', en: '36 Eqs · 154 Refs' },
      label: { zh: '46 页综述与理论脉络', en: '46-page systematic perspective' },
    },
    {
      value: { zh: '3 → 144 + 48', en: '3 → 144 + 48' },
      label: { zh: 'Table 1 pcNN 3 分子迁移表现', en: 'Table 1 pcNN generalization' },
    },
    {
      value: { zh: '1196.6 → 375.0', en: '1196.6 → 375.0' },
      label: { zh: 'Table 2 密度降质 RDE 下降', en: 'Table 2 RDE SNR drop w/ n_SAD' },
    },
    {
      value: { zh: '< 1 kcal/mol', en: '< 1 kcal/mol' },
      label: { zh: '化学精度目标 @ O(M³) KS 标度', en: 'Chemical accuracy @ O(M³) KS' },
    },
  ],
}

export const BURKE_BIBTEX = `@incollection{akashi2025machines,
  title={Can machines learn density functionals? Past, present, and future of ML in DFT},
  author={Akashi, Ryosuke and Sogal, Mihira and Burke, Kieron},
  booktitle={Machine Learning in Condensed Matter Physics - Significance, Challenges, and Future Directions},
  series={Springer Series in Solid-State Sciences},
  year={2025},
  eprint={2503.01709},
  archivePrefix={arXiv},
  primaryClass={physics.comp-ph},
  url={https://arxiv.org/abs/2503.01709}
}`

export const BURKE_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'burke-hero', label: { zh: '01 · 综述概览与核心脉络', en: '01 · Overview & Landscape' } },
  { id: 'burke-foundations', label: { zh: '02 · DFT 基础与 ML 三路径', en: '02 · DFT, Ladder & ML Paths' } },
  { id: 'burke-error-lab', label: { zh: '03 · 实验室 1 · DC-DFT 误差分解', en: '03 · Lab 1 · Error Decomposition' } },
  { id: 'burke-constraints-lab', label: { zh: '04 · 实验室 2 · 物理约束与 KS 正则', en: '04 · Lab 2 · Constraints & KS SCF' } },
  { id: 'burke-benchmarks', label: { zh: '05 · 实证数据表与路线图', en: '05 · Tables & Future Roadmap' } },
  { id: 'burke-endmatter', label: { zh: '06 · 局限剖析与实证溯源', en: '06 · Limits & Provenance' } },
]

export const HERO_KPIS: ReadonlyArray<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '36 Eqs · 154 Refs',
    label: { zh: '46 页全书章综述', en: '46-page chapter perspective' },
    note: { zh: '覆盖 1927 Thomas–Fermi 至 2025 深度泛函', en: 'Spans 1927 Thomas–Fermi to 2025 ML-DFT' },
  },
  {
    value: '3.6 kcal/mol',
    label: { zh: 'Table 1 pcNN 分子 MAE', en: 'Table 1 pcNN molecule MAE' },
    note: { zh: '仅 3 个训练分子 → 144 分子 (优于 SCAN 6.2)', en: 'Trained on 3 molecules → 144 test (vs SCAN 6.2)' },
  },
  {
    value: '19.1 mÅ',
    label: { zh: 'Table 1 pcNN 固体晶格 MAE', en: 'Table 1 pcNN solid lattice MAE' },
    note: { zh: '48 种未见固体全收敛；无约束 NN 有 6 例不收敛', en: '48 solids all converged; unconstrained NN failed 6' },
  },
  {
    value: '4335.9 → 375.0',
    label: { zh: 'Table 2 密度信噪比跨度', en: 'Table 2 RDE density SNR span' },
    note: { zh: '准确 Kohn–Sham 密度比 SAD 携带更高维有效信号', en: 'Accurate KS densities carry far stronger signal' },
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
    badge: { zh: '核心二分法 · 泛化类型', en: 'Core Dichotomy · Generalization' },
    accent:
      'border-blue-600/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    title: {
      zh: '构型泛化已近成熟，组分泛化才是 DFT 圣杯',
      en: 'Configurational generalization thrives; compositional generalization is DFT’s true goal',
    },
    verdict: {
      zh: '固定体系的构型泛化（Δ-DFT 分子动力学）已能在 GGA 算力下达 CCSD(T) 精度；但跨未知元素与化合物的组分泛化仍面临“越界相变”与数据饥渴。',
      en: 'Configurational generalization within fixed molecules (Δ-DFT MD) already hits <1 kcal/mol CC accuracy at GGA cost, whereas compositional transfer across unseen chemistry faces severe phase-boundary and data bottlenecks.',
    },
    points: {
      zh: [
        '构型代表：Bogojeski 等 [101] 水/乙醇/间苯二酚 Δ-DFT (<1 kcal/mol)；Dick 等 [95] 水三聚体→96 分子液态 RDF',
        '潜空间惊喜：Brockherde 等 [62] 丙二醛未见质子转移态却在 MD 中外推成功',
        '明确失效：Nagai 等 [84] 1D 势阱仅在 1 电子区训练时完全无法跨过相边界预测 2 电子态',
      ],
      en: [
        'Configurational wins: Bogojeski et al. [101] Δ-DFT (<1 kcal/mol); Dick et al. [95] H₂O trimer → 96-molecule MD RDF',
        'Latent surprise: Brockherde et al. [62] captured malonaldehyde proton transfer despite omitting barrier geometries',
        'Sharp failure: Nagai et al. [84] 1D potential trained on 1 bound electron fails across the 2-electron boundary',
      ],
    },
  },
  {
    badge: { zh: '误差解剖 · DC-DFT 框架', en: 'Error Anatomy · DC-DFT' },
    accent:
      'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '区分泛函驱动误差与密度驱动误差：密度究竟有多重要？',
      en: 'Functional-driven vs. density-driven error: how accurate must n(r) be?',
    },
    verdict: {
      zh: 'Eq. (36) 将总能量误差严格拆为“在精确密度上的泛函近似误差”与“因密度自洽偏差导致的误差”；当后者主导时，非自洽 HF-DFT 或 Δ-DFT 可直击病灶。',
      en: 'Eq. (36) splits ΔE = (Ẽ[n] − E[n]) + (Ẽ[ñ] − Ẽ[n]). While functional-driven error dominates most chemistry, density-driven error controls radicals and charge transfer—making density quality pivotal.',
    },
    points: {
      zh: [
        'Table 2（Ref. [101]）：随输入密度从 n_DFT 退化到 n_SAD，CCS(T) 学习的相关维信噪分数从 1208.05 跌至 623.38',
        'Brockherde 等 [62] 证实先学 ML-HK 映射 Vext→n 再学 n→E 比直学 Vext→E 更易降误差',
        'Tsubaki & Mizoguchi [134] 表明即使训练不直接监督 n(r)，嵌入 KS 轨道-密度结构也能自发学出合理密度',
      ],
      en: [
        'Table 2 (Ref. [101]): RDE SNR drops from 1208.05 (n_DFT) to 623.38 (n_SAD) for CCSD(T) energies',
        'Brockherde et al. [62] found Vext → n → E outperforms direct Vext → E learning',
        'Tsubaki & Mizoguchi [134] recovered plausible intermediate n(r) purely by embedding the orbital-to-density map',
      ],
    },
  },
  {
    badge: { zh: '正则与前瞻 · Sec. 4.4 & 6', en: 'Constraints & Future · Secs. 4.4 & 6' },
    accent:
      'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '精确约束与 KS 正则化挽救 SCF，超越全密度与 DM21 困局',
      en: 'Exact constraints + KS regularizer tame SCF, pointing past DM21’s bottleneck',
    },
    verdict: {
      zh: '仅拟合能量的 ML 模型在求解 KS 导数 δF/δn 时易受高维噪声污染；把未收敛 SCF 步纳入损失并强加均匀标度、渐近与分数电荷约束，是通往通用 ML-DFT 的必由之路。',
      en: 'Energy-fitted ML functionals suffer noisy functional derivatives δF/δn. Backpropagating through unconverged KS steps (KS regularizer) plus exact scaling/asymptotic constraints prevents SCF blow-ups and out-of-domain drift.',
    },
    points: {
      zh: [
        'DM21 启示：纳入 1074 个分数电荷/自旋原子克服断键难题，但推理极慢、SCF 极难收敛且在水团簇/过渡金属外推失灵',
        'pcNN 启示（Table 1）：嵌入 SCAN 物理渐近约束后，分子/固体误差均低于 SCAN 且 48 个固体 100% 收敛',
        'Sec. 6 路线图：既不死守传统半局域形式，也不直接输入全空间 n(r)，而应寻找少量捕捉局域化（如核周电子数）的廉价非局域特征',
      ],
      en: [
        'DM21 lesson: 1,074 fractional-atom systems fixed dissociation curves, yet high cost, poor SCF convergence, and water/TM failures stalled adoption',
        'pcNN lesson (Table 1): enforcing SCAN asymptotic norms beats SCAN across 144 molecules & 48 solids with zero SCF failures',
        'Sec. 6 roadmap: move beyond full-grid n(r) toward a compact set of cheap non-local descriptors (e.g., electron counts near nuclei)',
      ],
    },
  },
]

export interface JacobRungRow {
  rung: number
  name: Record<Lang, string>
  ingredients: string
  examples: string
  scaling: string
  mlRole: Record<Lang, string>
}

export const JACOB_LADDER_RUNGS: readonly JacobRungRow[] = [
  {
    rung: 0,
    name: { zh: 'Hartree 世界（基准线）', en: 'Hartree World (Baseline)' },
    ingredients: 'n(r) only (no XC)',
    examples: 'Hartree',
    scaling: 'O(M³)',
    mlRole: {
      zh: '无轨道 DFT（OF-DFT）则需用 ML 直接近似全部 Ts[n]（如 Snyder 2012 KRR、Zhang 2024 Transformer）',
      en: 'Orbital-free DFT bypasses orbitals altogether by learning Ts[n] directly (Snyder 2012 KRR, Zhang 2024 Transformer)',
    },
  },
  {
    rung: 1,
    name: { zh: '第 1 阶 · 局域 (自旋) 密度近似 L(S)DA', en: 'Rung 1 · Local (Spin) Density L(S)DA' },
    ingredients: 'n↑(r), n↓(r)',
    examples: 'Dirac x + VWN / PZ / PW92 c',
    scaling: 'O(M³)',
    mlRole: {
      zh: 'Tozer 等 (1996) 首度用 NN 从 CCSD 密度反演势优化 LDA；跨元素匿名性天然最强',
      en: 'Tozer et al. (1996) first trained an NN LDA against CCSD inverted KS potentials; inherently species-agnostic',
    },
  },
  {
    rung: 2,
    name: { zh: '第 2 阶 · 广义梯度近似 GGA', en: 'Rung 2 · Generalized Gradient GGA' },
    ingredients: 'n(r), |∇n(r)|',
    examples: 'PBE, B88, RPBE, revPBE, PBEsol',
    scaling: 'O(M³)',
    mlRole: {
      zh: 'Δ-DFT 常以 GGA 为低成本基线 n_b(r)，用 ML 修正能量差（Fig. 1 跨三阶直接跃迁至 CC 精度）',
      en: 'Frequent baseline theory in Δ-DFT: compute cheap GGA n_b(r), then ML-correct directly to CCSD(T) (Fig. 1 shortcut)',
    },
  },
  {
    rung: 3,
    name: { zh: '第 3 阶 · meta-GGA 与非局域分支', en: 'Rung 3 · meta-GGA & Non-local Forks' },
    ingredients: 'n(r), ∇n(r), ∇²n(r), τ(r), ϱ(r)=∫w·n',
    examples: 'SCAN, pcNN, CIDER, NXC-W01',
    scaling: 'O(M³)',
    mlRole: {
      zh: 'Sec. 4.2.2 重点分叉路径：在半局域输入旁叠加卷积非局域描述符 ϱ(r)（Eq. 30），以 O(M³) 逼近杂化精度',
      en: 'Major fork from the ladder (Sec. 4.2.2): add convolutional weighted-density descriptors ϱ(r) (Eq. 30) to rival hybrids at O(M³)',
    },
  },
  {
    rung: 4,
    name: { zh: '第 4 阶 · 杂化泛函 (Hybrid / gKS)', en: 'Rung 4 · Hybrid Functionals (gKS)' },
    ingredients: 'Occupied KS orbitals {φ_a} (Fock x)',
    examples: 'B3PW91, B3LYP, ωB97M-V, DM21',
    scaling: 'O(M⁴)',
    mlRole: {
      zh: 'DM21 将局域 HF 交换能量密度纳入输入并在 B3LYP 密度上训练；广义 KS（Eqs. 15–17）改善能隙与轨道谱',
      en: 'DM21 feeds local HF exchange density with B3LYP descriptors; generalized KS (Eqs. 15–17) justifies non-local orbital operators',
    },
  },
  {
    rung: 5,
    name: { zh: '第 5 阶 · 双杂化 / RPA（近化学精度）', en: 'Rung 5 · Double Hybrids / RPA (Heaven)' },
    ingredients: 'Occupied + Unoccupied {φ_a}',
    examples: 'MP2/RPA correlation, Polak et al. [99]',
    scaling: 'O(M⁵)+',
    mlRole: {
      zh: '传统通往化学精度（~1 kcal/mol）的高成本顶层；Polak 等 [99] 亦尝试以未占态人工密度作 ML 特征',
      en: 'Expensive traditional frontier near chemical accuracy (~1 kcal/mol); Polak et al. [99] also build ML features from virtual orbitals',
    },
  },
]

export interface MlIntegrationLevel {
  level: 'Level (i)' | 'Level (ii)' | 'Level (iii)'
  title: Record<Lang, string>
  inputs: string
  framework: Record<Lang, string>
  pros: Record<Lang, string>
  cons: Record<Lang, string>
}

export const ML_INTEGRATION_LEVELS: readonly MlIntegrationLevel[] = [
  {
    level: 'Level (i)',
    title: { zh: '纯密度泛函路径（严格守恒 DFT）', en: 'Pure Density Functional (Strict DFT)' },
    inputs: 'n(r) (or semilocal / convolutional functionals of n)',
    framework: {
      zh: '严格保留 Hohenberg–Kohn 映射 n(r) → f[n]，完全不引入原子核坐标或元素种类',
      en: 'Preserves the rigorous HK mapping n(r) → f[n] with zero explicit dependence on atomic numbers or positions',
    },
    pros: {
      zh: '原子在物理上“匿名”（anonymized），泛化潜力最高，原则上跨元素可迁移（如 LDA、pcNN）',
      en: 'Atoms are anonymized via n(r), enabling true species-agnostic compositional generalization (e.g., LDA, pcNN)',
    },
    cons: {
      zh: '3D 空间直接表征全密度 n(r) 维度灾难严重；微小的远端密度扰动可能导致 ML 能量剧烈失真',
      en: 'Representing full 3D n(r) directly demands prohibitive data; tiny changes anywhere in n(r) can destabilize non-local ML outputs',
    },
  },
  {
    level: 'Level (ii)',
    title: { zh: '势泛函对偶路径（Vion(r) 替换/补充）', en: 'Potential Functional Dual (Vion(r))' },
    inputs: 'Vion(r) (external ionic potential) + optional n(r)',
    framework: {
      zh: '基于 Lieb 势泛函对偶理论 [11, 56]：Vion(r) 与基态 n(r) 一一对应，直接或两步学出 E[Vion]',
      en: 'Grounded in potential functional theory [11, 56] (formal dual of DFT): maps Vion(r) → n(r) → E or Vion(r) → E',
    },
    pros: {
      zh: '规避 KS 自洽循环或辅助跳过 Ts[n]（如 Brockherde 等 ML-HK 映射 Vext → n → E）',
      en: 'Bypasses KS self-consistency and avoids explicit Ts[n] derivatives (e.g., Brockherde’s ML-HK Vext → n → E map)',
    },
    cons: {
      zh: '对外部原子核几何构型和势参数范围敏感，通常更适合固定组分体系的构型泛化',
      en: 'Tied to external potential parameterizations; generally stronger for configurational than compositional transfer',
    },
  },
  {
    level: 'Level (iii)',
    title: { zh: '原子标签与元素描述符路径', en: 'Atomic Labels & Element Descriptors' },
    inputs: 'n(r) + atomic species {Z_I}, nuclear coordinates {R_I}',
    framework: {
      zh: '将密度投影到以原子 R_I 为中心的局域基组（SOAP/原子分解），或让混合参数随原子序数自适应',
      en: 'Decomposes n(r) onto atom-centered basis sets around R_I or conditions functional mixing coefficients on nuclear labels',
    },
    pros: {
      zh: '相对平面波极其稀疏高效，非常适合液态/有机分子构型动力学与 Δ-ML 高效拟合',
      en: 'Much sparser than real-space grids; highly sample-efficient for Δ-DFT force fields and specific chemical families',
    },
    cons: {
      zh: '偏离严格密度-势泛函框架，存储原子标签会削弱跨未知元素种类的天然外推能力',
      en: 'Departs from strict DFT universality; memorizing species labels can curb generalization to unseen elements unless encoded carefully',
    },
  },
]

export interface Table1MoleculeRow {
  xc: string
  mae: number
  me: number
  sd: number
  note?: Record<Lang, string>
}

export interface Table1SolidRow {
  xc: string
  mae: number
  me: number
  sd: number
  inParentheses: boolean
  note?: Record<Lang, string>
}

// Verbatim Table 1 (p. 24), data taken from Ref. [116] (Nagai, Akashi, Sugino, PRR 2022).
export const TABLE1_PCNN_MOLECULES: readonly Table1MoleculeRow[] = [
  { xc: 'PBE', mae: 17.3, me: 16.2, sd: 13.1 },
  { xc: 'SCAN', mae: 6.2, me: -4.5, sd: 5.7 },
  {
    xc: 'NN-based',
    mae: 4.8,
    me: 1.8,
    sd: 6.3,
    note: { zh: '无物理约束 NN [88]，仅 3 个分子训练', en: 'Unconstrained NN [88], trained on 3 molecules' },
  },
  {
    xc: 'pcNN-based',
    mae: 3.6,
    me: 0.3,
    sd: 4.5,
    note: { zh: '嵌入 SCAN 物理约束与渐近行为 [116]，仍仅 3 个分子训练', en: 'Constrained NN [116] w/ UEG & SCAN norms, still 3 training molecules' },
  },
]

export const TABLE1_PCNN_SOLIDS: readonly Table1SolidRow[] = [
  { xc: 'PBE', mae: 38.1, me: 33.9, sd: 44.2, inParentheses: false },
  { xc: 'SCAN', mae: 22.3, me: -7.5, sd: 28.5, inParentheses: false },
  {
    xc: 'NN-based',
    mae: 22.9,
    me: 0.8,
    sd: 32.0,
    inParentheses: true,
    note: {
      zh: '原文加括号：48 个固体中有 6 个因 KS 自洽循环病态不收敛而被剔除',
      en: 'Parentheses in original: 6 of 48 solids excluded due to ill convergence of KS cycle',
    },
  },
  {
    xc: 'pcNN-based',
    mae: 19.1,
    me: -2.5,
    sd: 26.5,
    inParentheses: false,
    note: {
      zh: '48 个固体全部稳定收敛，且晶格常数 MAE 优于 SCAN (22.3 mÅ)',
      en: 'All 48 solids converged cleanly; beats SCAN (22.3 mÅ) despite molecule-only training',
    },
  },
]

export interface Table2RdeRow {
  densityLabel: string
  densityFormula: string
  eDftSml: number | null
  eCcSml: number | null
  eCcSaDft: number | null
  eSadSa: number | null
  eCcSaSad: number | null
}

// Verbatim Table 2 (p. 30): Relevant dimension estimation (SNR) of approximate densities, from Ref. [101].
export const TABLE2_RDE_SCORES: readonly Table2RdeRow[] = [
  {
    densityLabel: 'n^DFT',
    densityFormula: 'Self-consistent DFT density',
    eDftSml: 1196.56,
    eCcSml: 1208.05,
    eCcSaDft: 4335.93,
    eSadSa: null,
    eCcSaSad: null,
  },
  {
    densityLabel: 'n_s^DFT',
    densityFormula: 'KRR-predicted DFT density (ML-HK)',
    eDftSml: 1162.68,
    eCcSml: 1161.95,
    eCcSaDft: 4010.18,
    eSadSa: null,
    eCcSaSad: null,
  },
  {
    densityLabel: 'n^SAD',
    densityFormula: 'Superposition of atomic densities',
    eDftSml: 661.39,
    eCcSml: 623.38,
    eCcSaDft: 3639.97,
    eSadSa: 677.66,
    eCcSaSad: 374.98,
  },
]

export interface LandmarkStudyRow {
  year: number
  authors: string
  refNum: string
  target: string
  generalization: 'configurational' | 'compositional' | 'both'
  keyLesson: Record<Lang, string>
}

export const LANDMARK_STUDIES: readonly LandmarkStudyRow[] = [
  {
    year: 1996,
    authors: 'Tozer, Ingamells & Handy',
    refNum: '[79]',
    target: 'Exc (NN LDA from CCSD inverted KS Vxc)',
    generalization: 'compositional',
    keyLesson: {
      zh: '开创 ML-DFT 范式：用 CCSD 密度反演精确 KS 势来拟合 NN-LDA，改善第一/二周期小分子电离能',
      en: 'Established the modern ML-DFT template: inverted CCSD densities to Vxc, trained NN-LDA, and improved 2nd-row IPs',
    },
  },
  {
    year: 2012,
    authors: 'Snyder, Rupp, Hansen, Müller & Burke',
    refNum: '[58, 59]',
    target: '1D Ts[n] (KRR on real-space grid)',
    generalization: 'configurational',
    keyLesson: {
      zh: '首次证明纯非局域泛函可由 KRR 高精复现，同时暴露出高维特征空间外导数 δTs/δn 噪声导致变分不稳问题',
      en: 'First proof of fully non-local ML Ts[n] in 1D; exposed functional-derivative noise during Euler minimization',
    },
  },
  {
    year: 2017,
    authors: 'Brockherde et al.',
    refNum: '[62]',
    target: 'Vext → n(r) → E (3D ML-HK + ML-KS)',
    generalization: 'configurational',
    keyLesson: {
      zh: '用 KRR 绕过显式 Ts[n]；丙二醛分子动力学在未包含过渡态训练集下意外泛化出质子转移（Fig. 4b）',
      en: 'Bypassed Ts[n] via Vext → n → E; malonaldehyde MD generalized to unseen proton-transfer geometries (Fig. 4b)',
    },
  },
  {
    year: 2018,
    authors: 'Nagai, Akashi, Sasaki & Tsuneyuki',
    refNum: '[84]',
    target: '1D non-local Vxc[n] (grid NN)',
    generalization: 'configurational',
    keyLesson: {
      zh: '警示性反例（Fig. 4a）：仅在单电子束缚势区训练的模型无法跨过束缚态相变边界预测双电子区域',
      en: 'Landmark negative result (Fig. 4a): training solely in the 1-electron binding phase completely fails beyond the 2-electron phase boundary',
    },
  },
  {
    year: 2020,
    authors: 'Bogojeski, Vogt-Maranto, Tuckerman, Müller & Burke',
    refNum: '[101]',
    target: 'Δ-DFT: E_CC − E_GGA from n_DFT',
    generalization: 'configurational',
    keyLesson: {
      zh: '以 GGA 成本跨 3 阶达 CCSD(T) 化学精度 (<1 kcal/mol)；提出 Table 2 RDE 量化不同质量密度对能量的信息量',
      en: 'Achieved CCSD(T) <1 kcal/mol accuracy at GGA cost (Fig. 2); Table 2 RDE showed higher-accuracy n(r) boosts SNR',
    },
  },
  {
    year: 2021,
    authors: 'Li, Hoyer, Pederson, Sun, Cubuk, Riley & Burke',
    refNum: '[106]',
    target: 'Differentiable KS regularizer',
    generalization: 'configurational',
    keyLesson: {
      zh: '把整个 KS 自洽迭代做成可微计算图并把未收敛步纳入损失（Fig. 3），同时学准能量与收敛电子密度',
      en: 'Made the entire KS SCF cycle differentiable and penalized unconverged steps (Fig. 3), stabilizing self-consistency',
    },
  },
  {
    year: 2021,
    authors: 'Kirkpatrick et al. (DeepMind)',
    refNum: '[96]',
    target: 'DM21 (hybrid-rung NN + fractional N/spin)',
    generalization: 'compositional',
    keyLesson: {
      zh: '用 1161 反应 + 1074 分数电荷/自旋原子学出线性条件与解离曲线，达双杂化精度；但水团簇/过渡金属外推失灵且难收敛',
      en: 'Trained on 1,161 reactions + 1,074 fractional atoms to reach double-hybrid accuracy; hampered by high cost, SCF issues & TM/water gaps',
    },
  },
  {
    year: 2022,
    authors: 'Nagai, Akashi & Sugino',
    refNum: '[116]',
    target: 'pcNN-based meta-GGA (SCAN constraints)',
    generalization: 'compositional',
    keyLesson: {
      zh: 'Table 1 核心实证：硬编码 SCAN 渐近与均匀电子气约束后，仅靠 3 个训练分子就在 144 分子与 48 固体上超越 SCAN',
      en: 'Table 1 centerpiece: embedding SCAN asymptotic/UEG constraints lets 3 molecules generalize to 144 molecules & 48 solids',
    },
  },
  {
    year: 2024,
    authors: 'Zhang et al.',
    refNum: '[71]',
    target: '3D OF-DFT Ts[n] (atom-centered + Transformer)',
    generalization: 'compositional',
    keyLesson: {
      zh: '结合原子中心密度描述符与 Transformer 架构，宣称在广泛未见分子上相对 KS-DFT 达到化学精度，重燃 OF-DFT 希望',
      en: 'Combined atom-centered density descriptors with Transformers to approach chemical accuracy vs. KS-DFT across unseen molecules',
    },
  },
]

export const SKALA_CONNECTION_POINTS: ReadonlyArray<{
  burkeChallenge: Record<Lang, string>
  burkeRef: string
  skalaBridge: Record<Lang, string>
}> = [
  {
    burkeChallenge: {
      zh: '挑战 1 · 寻找“少量易算的非局域密度特征”，避免直接输入全空间 n(r) 导致物种过拟合与泛化灾难',
      en: 'Challenge 1 · Find a compact set of cheap non-local density features instead of feeding raw full-space n(r)',
    },
    burkeRef: 'Sec. 6, p. 33 (2025-03-03)',
    skalaBridge: {
      zh: '后续工作 Skala-1.1（arXiv:2506.14665，本站另有专题精讲）以 7 个半局域特征出发，借助原子中心粗粒化点与 16 尺度径向基+球谐（ℓ≤3, ν=3）构成 O(N) 可微非局域特征，以半局域代价学出 53.7% 等效非局域交换。',
      en: 'Subsequent work Skala-1.1 (arXiv:2506.14665, also walked through in this collection) builds an O(N) non-local operator from 7 semi-local inputs via atom-centered coarse points (16 radial scales × ℓ≤3 harmonics, ν=3), learning ~53.7% effective non-local exchange at semi-local cost.',
    },
  },
  {
    burkeChallenge: {
      zh: '挑战 2 · 克服 DM21 高算力消耗与 SCF 不收敛痛点（“希望被高成本和收敛困难打折扣”）',
      en: 'Challenge 2 · Overcome DM21’s prohibitive evaluation cost and SCF convergence failures',
    },
    burkeRef: 'Sec. 6, p. 32 (2025-03-03)',
    skalaBridge: {
      zh: 'Skala-1.1 弃用昂贵的局域精确交换特征（保持 O(N³) 标度，A100 上仅比 r²SCAN 慢 ≤30%），并用包络定理在线 SCF 微调 + 核区 exp(−ρ) 阻尼与 Grassmannian 回退保证跨分子自洽稳定收敛。',
      en: 'Skala-1.1 drops expensive local HF exchange descriptors (staying O(N³), within +30% of r²SCAN on A100) and pairs on-the-fly SCF fine-tuning (via envelope theorem) with near-core exp(−ρ) damping to ensure robust SCF convergence.',
    },
  },
  {
    burkeChallenge: {
      zh: '挑战 3 · 精确条件约束 vs. 大规模高精数据的互补（如何平衡硬编码约束与数据驱动涌现）',
      en: 'Challenge 3 · Reconcile hard-coded exact constraints vs. large-scale CCSD(T) data scaling',
    },
    burkeRef: 'Secs. 4.4 & 6 (2025-03-03)',
    skalaBridge: {
      zh: 'Burke 等展示了极小数据（3 分子）下 pcNN 必须依赖硬约束；而 Skala 证明当数据扩至 ~40.9 万条 W1-F12/W1w 级标签后，即使仅硬编码自旋对称/Lieb-Oxford/尺寸一致性，动能相关正性 Tc > 0 等物理约束也能随数据涌现——印证了“数据规模与物理正则”的双轮驱动。',
      en: 'Burke et al. showed that in tiny-data regimes (3 molecules), pcNN relies critically on hard constraints; Skala later demonstrated that scaling to ~409k CCSD(T)/CBS energy differences allows subtle exact conditions like Tc > 0 to emerge even when only spin symmetry, Lieb–Oxford, and size consistency are enforced.',
    },
  },
]
