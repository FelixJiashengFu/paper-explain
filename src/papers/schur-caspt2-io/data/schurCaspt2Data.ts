import type { Lang, PaperNavSection } from '@/data/paperTypes'

export const SCHUR_META = {
  slug: 'schur-caspt2-io',
  category: 'electronic-structure',
  categoryLabel: {
    zh: '电子结构与第一性原理方法',
    en: 'Electronic Structure & First-Principles Theory',
  },
  categoryShortLabel: {
    zh: '电子结构',
    en: 'Electronic Structure',
  },
  badge: 'CASPT2',
  date: '2026-12-17',
  addedAt: '2026-12-17T19:00:00Z',
  venue: 'ChemRxiv (IJQC Preprint) · 17 Dec 2026',
  license: 'CC-BY 4.0 · ChemRxiv Preprint',
  doi: '10.26434/chemrxiv.15014200/v1',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15014200/v1',
  gitlabUrl: 'https://gitlab.com/Molcas/OpenMolcas',
  zenodoUrl: 'https://doi.org/10.5281/zenodo.25237280',
  contactEmail: 'roland.lindh@kemi.uu.se',
  funding: 'Carl Tryggers Stiftelse, Grant/Award Number: 23:2580',
  benchCommit: '3037703e9',
  openMolcasCommit: '0547cadeec (13 Dec 2026)',
  title: {
    zh: '用 Schur 补化解多组态微扰理论（CASPT2）的磁盘 I/O 瓶颈',
    en: 'A Schur Complement Eases the Disk Bottleneck of Multiconfigurational Perturbation Theory',
  },
  originalTitle:
    'A Schur Complement Eases the Disk Bottleneck of Multiconfigurational Perturbation Theory',
  subtitle: {
    zh: '针对二阶全活性空间微扰理论（CASPT2）中双非活性到双虚轨道激发类（Case H，占过渡金属体系 69–83% 振幅）引发的磁盘 I/O 瓶颈，作者提出利用 Case H 内部零阶哈密顿量严格对角且不进行矩阵求逆的 Schur 补精确消元，结合无盘化内存模式 HDIRect 与仅需四个标量积的 Eq. (6) 能量公式，在相同迭代次数与收敛精度下将 Fe(II) 卟吩磁盘读写压缩至不足 1/4，机械硬盘耗时从 37.8 分钟降至 8.9 分钟。',
    en: 'Because the doubly inactive to doubly virtual excitation class (Case H) accounts for 69–83% of all CASPT2 amplitudes in transition-metal complexes yet has a strictly diagonal zeroth-order Hamiltonian, Malmqvist and Lindh eliminate Case H exactly via a matrix-free Schur complement. Paired with in-memory HDIRect and four-scalar-product Eq. (6) downstream evaluation, Fe(II) porphine read/write traffic drops from 477/200 GB to 102/52 GB and HDD CASPT2 runtime drops from 37.8 to 8.9 min at identical convergence.',
  },
  authors: 'Per Åke Malmqvist, Roland Lindh',
  affiliation: {
    zh: '隆德大学化学系计算化学部 · 乌普萨拉大学化学系–LV（瑞典）',
    en: 'Division of Computational Chemistry, Lund University · Department of Chemistry–LV, Uppsala University (Sweden)',
  },
  summary: {
    zh: '在大分子 CASPT2 计算中，双非活性到双虚轨道的激发类 Case H（BJAI±）规模按 n_i² n_s² 增长，占据了 Fe(II) 卟吩 2.44 亿振幅中的 82.7%，令传统全盘 PCG 迭代沦为严重的 I/O 瓶颈。利用 Case H 内部无 Fock 耦合、Ĥ₀−E₀ 严格对角（Eq. 3）且仅与 D/E/G 三类耦合的结构性质，作者通过 Schur 补（Eqs. 4–5）将 Case H 从 PCG 向量操作中精确消去，并借助 Eq. (6) 将能量、变分修正与解析梯度响应方程所需的下游贡献化简为四个标量积，从而实现 Case H 零落盘（HDIRect）或可控分块（HDMAx / HDCHunks）。在 SS/MS/XMS-CASPT2 及实/虚/σ^p 能级移动下结果与标准求解器在收敛阈值内完全一致，Fe(II) 卟吩在机械硬盘上的耗时实现 4.2× 加速（37.8 → 8.9 min）。',
    en: 'In CASPT2 calculations with many inactive orbitals, doubly inactive to doubly virtual excitations (Case H, BJAI±) scale as n_i² n_s² and represent 82.7% of the 244M amplitudes in Fe(II) porphine, making disk-based PCG iterations severely I/O bound. Exploiting Case H’s strictly diagonal Ĥ₀−E₀ (Eq. 3) and sparse coupling exclusively to classes D, E, and G, the authors eliminate Case H exactly via a Schur complement (Eqs. 4–5) without matrix inversion, and reduce downstream energy and gradient needs via Eq. (6) to four scalar products so Case H never touches disk (HDIRect) or streams in batches (HDMAx/HDCHunks). Across SS/MS/XMS-CASPT2 and real/imaginary/σ^p shifts, energies and analytic gradients match the standard solver to convergence in the same iteration count, cutting FeP read/write from 477/200 to 102/52 GB and HDD runtime from 37.8 to 8.9 min (4.2× speedup).',
  },
  highlights: {
    zh: [
      '激发类与耦合拓扑实验室：交互拆解 A–H 共 13 个子类，定位 Case H 仅连向 D(F_ia)/E(F_ta)/G(F_it) 的稀疏结构，实时调节 (n_i, n_a, n_s) 验证 Table 1（68.8% vs 82.7%）与 n_i²n_s² 标度规律',
      'Schur 补推导与浏览器端实时 PCG 实验室：KaTeX 推演 Eqs. (1)–(6) 与无矩阵单遍 Sp 算子，可调能级移动（无/实/虚/σ^p）、耦合强度与入侵态分母，实时验证 SPD 保持、残差精确零化与梯度响应求解',
      '无盘化 HDIRect 与内存-I/O 权衡台：解析 Eq. (6) 四标量积恒等式、双拷贝生命周期与 OpenMolcas 关键字（FULLpcg / HDIRect / HDMAx / HDCHunks），交互对比 FeP 4/12 批分块帕累托曲线',
      '全表核验与慢盘实测工作台：完整收录 Table 1–3 与 §4.4 机械硬盘（115 MB/s，8 GB 上限）vs NVMe 实测（37.8 → 11.3 → 8.9 min），含解析梯度与 MKL_CBWR=COMPATIBLE 可复现性审计',
    ],
    en: [
      'Excitation-class & coupling topology lab: inspect all 8 classes (13 cases), isolate Case H’s diagonal D_H and Fock links exclusively to D(F_ia)/E(F_ta)/G(F_it), and vary (n_i, n_a, n_s) to reproduce Table 1 (68.8% & 82.7%)',
      'Schur math & live browser PCG lab: KaTeX walkthrough of Eqs. (1)–(6) and the one-sweep matrix-free Sp kernel, plus interactive shift/coupling/intruder sliders verifying SPD preservation, exact residual vanishing, and gradient λ response',
      'HDIRect & chunking trade-off bench: Eq. (6) four-scalar-product derivation, 2-copy lifecycle diagram, OpenMolcas keyword configurator (FULLpcg / HDIRect / HDMAx / HDCHunks), and FeP 4/12-batch Pareto plot',
      'Verified benchmarks & HDD study: interactive Table 1–3 explorers, §4.4 NVMe vs 115 MB/s HDD comparison (37.8 → 8.9 min, 4.2× speedup), analytic gradient benchmarks, and provenance/SGS outlook audit',
    ],
  },
  metrics: [
    {
      value: { zh: '477 → 102 GB', en: '477 → 102 GB' },
      label: { zh: 'FeP CASPT2 读取量（−78.7%）', en: 'FeP CASPT2 Read I/O (−78.7%)' },
    },
    {
      value: { zh: '37.8 → 8.9 min', en: '37.8 → 8.9 min' },
      label: { zh: 'FeP 机械硬盘耗时（4.2× 加速）', en: 'FeP HDD Wall Time (4.2× Speedup)' },
    },
    {
      value: { zh: '82.7%', en: '82.7%' },
      label: { zh: 'FeP 中 Case H 振幅占比（2.44 亿）', en: 'FeP Case H Share (244M Total)' },
    },
    {
      value: { zh: '1×10⁻¹⁷', en: '1×10⁻¹⁷' },
      label: { zh: 'HDIRect 复原 x_H 精度 · 零增迭代', en: 'HDIRect x_H Match · 0 Extra Iter.' },
    },
  ],
} as const

export const SCHUR_BIBTEX = `@article{MalmqvistLindh2026SchurCASPT2,
  author  = {Malmqvist, Per {\\AA}ke and Lindh, Roland},
  title   = {A Schur Complement Eases the Disk Bottleneck of Multiconfigurational Perturbation Theory},
  journal = {ChemRxiv (Preprint for International Journal of Quantum Chemistry)},
  year    = {2026},
  month   = dec,
  doi     = {10.26434/chemrxiv.15014200/v1},
  url     = {https://doi.org/10.26434/chemrxiv.15014200/v1},
  note    = {CC-BY 4.0 preprint posted 17 December 2026; OpenMolcas master commit 0547cadeec}
}`

export const SCHUR_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'schur-hero', label: { zh: '概览与核心突破', en: 'Overview & Headlines' } },
  { id: 'schur-anatomy', label: { zh: '激发类与耦合拓扑', en: 'Classes & Coupling' } },
  { id: 'schur-math', label: { zh: 'Schur 补与在线 PCG', en: 'Schur & Live PCG' } },
  { id: 'schur-hdirect', label: { zh: '无盘化与分块权衡', en: 'HDIRect & Chunking' } },
  { id: 'schur-benchmarks', label: { zh: '基准与慢盘实测', en: 'Benchmarks & HDD' } },
  { id: 'schur-outlook', label: { zh: '并行展望与核查', en: 'Outlook & Audit' } },
]

export const HERO_KPIS = [
  {
    value: '476.9 → 101.5 GB',
    label: { zh: 'FeP CASPT2 读取量', en: 'FeP CASPT2 Read Volume' },
    note: {
      zh: '写入同步由 200.4 → 51.8 GB；物理设备写入 121.4 → 19.8 GB（Table 2）',
      en: 'Writes fall 200.4 → 51.8 GB; device writes fall 121.4 → 19.8 GB (Table 2)',
    },
  },
  {
    value: '4.7× (78 → 17 GB/it)',
    label: { zh: 'FeP 单步迭代 I/O 缩减', en: 'FeP Per-Iteration I/O Drop' },
    note: {
      zh: '8 步 PCG 总流量 623.6 → 133.3 GB；Case H 驻留 1.6 GB 内存草稿',
      en: '8 PCG steps drop 623.6 → 133.3 GB; Case H stays in 1.6 GB RAM scratch',
    },
  },
  {
    value: '37.8 → 8.9 min',
    label: { zh: '机械硬盘 4.2× 实测加速', en: 'HDD 4.2× Wall-Time Speedup' },
    note: {
      zh: '115 MB/s 桌面机械盘（8 GB 内存上限）；纯 Schur 亦达 11.3 min（3.3×）',
      en: '115 MB/s desktop HDD (8 GB RAM cap); disk-backed Schur already hits 11.3 min (3.3×)',
    },
  },
  {
    value: '0 额外迭代 · < 3×10⁻⁸ Eₕ',
    label: { zh: '严格代数等价性', en: 'Exact Algebraic Equivalence' },
    note: {
      zh: 'FeP / 二茂铁同为 8 / 5 步收敛；HDIRect 与盘基 Schur 复原 x_H 差 10⁻¹⁷',
      en: 'Same 8 / 5 iters on FeP / ferrocene; HDIRect matches disk Schur x_H to 10⁻¹⁷',
    },
  },
] as const

export interface ExcitationClassInfo {
  id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'
  casesLabel: string
  subcasesCount: number
  signature: { zh: string; en: string }
  openMolcasName: string
  partition: 'R' | 'H'
  couplesToH: boolean
  fockBlockToH: string | null
  scalingOrder: string
  notes: { zh: string; en: string }
}

export const EXCITATION_CLASSES: readonly ExcitationClassInfo[] = [
  {
    id: 'A',
    casesLabel: 'Case 1',
    subcasesCount: 1,
    signature: { zh: '1 非活性空穴 + 3 活性指标', en: '1 inactive hole + 3 active' },
    openMolcasName: 'VJTU / A',
    partition: 'R',
    couplesToH: false,
    fockBlockToH: null,
    scalingOrder: 'n_i n_a³',
    notes: {
      zh: '全含活性轨道，线性规模远小于 Case H；与 Case H 无直接广义 Fock 耦合。',
      en: 'Active-heavy excitation; scales linearly in n_i with zero direct Fock coupling to Case H.',
    },
  },
  {
    id: 'B',
    casesLabel: 'Cases 2–3 (±)',
    subcasesCount: 2,
    signature: { zh: '2 非活性空穴 + 2 活性粒子', en: '2 inactive holes + 2 active' },
    openMolcasName: 'VJTI± / B±',
    partition: 'R',
    couplesToH: false,
    fockBlockToH: null,
    scalingOrder: 'n_i² n_a²',
    notes: {
      zh: '包含对称/反对称组合（±）；无虚轨道指标，不直接耦合至 Case H。',
      en: 'Split into symmetric/antisymmetric (±) pairs; no virtual indices and uncoupled to Case H.',
    },
  },
  {
    id: 'C',
    casesLabel: 'Case 4',
    subcasesCount: 1,
    signature: { zh: '3 活性指标 + 1 虚轨道指标', en: '3 active + 1 secondary' },
    openMolcasName: 'ATVX / C',
    partition: 'R',
    couplesToH: false,
    fockBlockToH: null,
    scalingOrder: 'n_a³ n_s',
    notes: {
      zh: '仅含活性与虚轨道指标，与 Case H 相差两个非活性空穴，直接耦合为零。',
      en: 'Involves only active and secondary indices; differs from Case H by two inactive holes (zero coupling).',
    },
  },
  {
    id: 'D',
    casesLabel: 'Case 5',
    subcasesCount: 1,
    signature: { zh: '1 非活性 + 2 活性 + 1 虚轨道', en: '1 inactive + 2 active + 1 secondary' },
    openMolcasName: 'AIVX / D',
    partition: 'R',
    couplesToH: true,
    fockBlockToH: 'F_{ia}',
    scalingOrder: 'n_i n_a² n_s',
    notes: {
      zh: '通过非活性–虚轨道 Fock 元 F_{ia} 直接耦合至 Case H（论文 §2.2 明确点出 AIVX）。',
      en: 'Couples directly to Case H via inactive–secondary Fock matrix elements F_{ia} (§2.2, AIVX).',
    },
  },
  {
    id: 'E',
    casesLabel: 'Cases 6–7 (±)',
    subcasesCount: 2,
    signature: { zh: '2 非活性 + 1 活性 + 1 虚轨道', en: '2 inactive + 1 active + 1 secondary' },
    openMolcasName: 'VJAI± / E±',
    partition: 'R',
    couplesToH: true,
    fockBlockToH: 'F_{ta}',
    scalingOrder: 'n_i² n_a n_s',
    notes: {
      zh: '通过活性–虚轨道 Fock 元 F_{ta} 直接耦合至 Case H（论文 §2.2 明确点出 VJAI）。',
      en: 'Couples directly to Case H via active–secondary Fock matrix elements F_{ta} (§2.2, VJAI).',
    },
  },
  {
    id: 'F',
    casesLabel: 'Cases 8–9 (±)',
    subcasesCount: 2,
    signature: { zh: '2 活性空穴 + 2 虚轨道', en: '2 active holes + 2 secondary' },
    openMolcasName: 'ATVU± / F±',
    partition: 'R',
    couplesToH: false,
    fockBlockToH: null,
    scalingOrder: 'n_a² n_s²',
    notes: {
      zh: '无非活性指标，与 Case H 相差两个非活性空穴，不进入 A_HR 耦合块。',
      en: 'No inactive indices; zero direct Fock coupling to Case H.',
    },
  },
  {
    id: 'G',
    casesLabel: 'Cases 10–11 (±)',
    subcasesCount: 2,
    signature: { zh: '1 非活性 + 1 活性 + 2 虚轨道', en: '1 inactive + 1 active + 2 secondary' },
    openMolcasName: 'BJAT± / G±',
    partition: 'R',
    couplesToH: true,
    fockBlockToH: 'F_{it}',
    scalingOrder: 'n_i n_a n_s²',
    notes: {
      zh: '通过非活性–活性 Fock 元 F_{it} 直接耦合至 Case H（§2.2 BJAT）；也是 R 区最大类（Table 1 G⁺）。',
      en: 'Couples directly to Case H via inactive–active Fock elements F_{it} (§2.2 BJAT); largest class in R (G⁺ in Table 1).',
    },
  },
  {
    id: 'H',
    casesLabel: 'Cases 12–13 (±)',
    subcasesCount: 2,
    signature: { zh: '2 非活性 + 2 虚轨道（无活性指标）', en: '2 inactive + 2 secondary (0 active)' },
    openMolcasName: 'BJAI± / H±',
    partition: 'H',
    couplesToH: true,
    fockBlockToH: 'Diagonal D_H',
    scalingOrder: 'n_i² n_s²',
    notes: {
      zh: '全论文主角：无活性指标、基函数天然正交、准正则基下 Ĥ₀−E₀ 严格对角（Eq. 3），占 FeP 总振幅 82.7%（2.02 亿）。',
      en: 'Star of the paper: zero active indices, orthonormal functions, diagonal Ĥ₀−E₀ (Eq. 3); holds 82.7% of FeP amplitudes (202M).',
    },
  },
] as const

export interface Table1SystemRow {
  id: 'ferrocene' | 'fep'
  name: { zh: string; en: string }
  spinState: { zh: string; en: string }
  basis: string
  activeSpace: string
  nBas: number
  fro: number
  inact: number
  act: number
  sec: number
  amplitudes: number
  caseHPct: number
  largestOther: number
  largestOtherLabel: string
}

export const TABLE1_SYSTEMS: readonly Table1SystemRow[] = [
  {
    id: 'ferrocene',
    name: { zh: '二茂铁（Ferrocene）', en: 'Ferrocene' },
    spinState: { zh: '重叠构象 · 单重态', en: 'Eclipsed · Singlet' },
    basis: 'ANO-RCC-VDZP / acCD RI',
    activeSpace: 'CAS(6,5) Fe 3d',
    nBas: 224,
    fro: 16,
    inact: 29,
    act: 5,
    sec: 174,
    amplitudes: 18501159,
    caseHPct: 68.8,
    largestOther: 2207625,
    largestOtherLabel: 'G+',
  },
  {
    id: 'fep',
    name: { zh: 'Fe(II) 卟吩（FeP）', en: 'Fe(II) Porphine (FeP)' },
    spinState: { zh: '理想几何 · 三重态', en: 'Idealized · Triplet' },
    basis: 'ANO-RCC-VDZP / acCD RI',
    activeSpace: 'CAS(6,5) Fe 3d',
    nBas: 430,
    fro: 30,
    inact: 60,
    act: 5,
    sec: 335,
    amplitudes: 244193365,
    caseHPct: 82.7,
    largestOther: 16884000,
    largestOtherLabel: 'G+',
  },
] as const

export interface Table2BenchmarkRow {
  id: string
  systemId: 'ferrocene' | 'fep'
  systemLabel: { zh: string; en: string }
  solverKey: 'standard' | 'schur' | 'hdirect' | 'hdirect-4' | 'hdirect-12'
  solverLabel: { zh: string; en: string }
  e2Eh: number
  e2Str: string
  iterations: number
  readGB: number
  writtenGB: number
  deviceWriteGB: number
  rssGB: number
  timeSec: number
}

export const TABLE2_BENCHMARKS: readonly Table2BenchmarkRow[] = [
  {
    id: 'ferrocene-standard',
    systemId: 'ferrocene',
    systemLabel: { zh: '二茂铁 (ferrocene)', en: 'ferrocene' },
    solverKey: 'standard',
    solverLabel: { zh: '标准 PCG (standard)', en: 'standard' },
    e2Eh: -1.9295448164,
    e2Str: '−1.9295448164',
    iterations: 5,
    readGB: 26.7,
    writtenGB: 11.6,
    deviceWriteGB: 1.6,
    rssGB: 0.38,
    timeSec: 22,
  },
  {
    id: 'ferrocene-schur',
    systemId: 'ferrocene',
    systemLabel: { zh: '二茂铁 (ferrocene)', en: 'ferrocene' },
    solverKey: 'schur',
    solverLabel: { zh: 'Schur（Case H 在盘）', en: 'Schur' },
    e2Eh: -1.9295448177,
    e2Str: '−1.9295448177',
    iterations: 5,
    readGB: 13.0,
    writtenGB: 6.9,
    deviceWriteGB: 1.5,
    rssGB: 0.38,
    timeSec: 17,
  },
  {
    id: 'ferrocene-hdirect',
    systemId: 'ferrocene',
    systemLabel: { zh: '二茂铁 (ferrocene)', en: 'ferrocene' },
    solverKey: 'hdirect',
    solverLabel: { zh: 'Schur, HDIRect（全内存）', en: 'Schur, HDIRect' },
    e2Eh: -1.9295448177,
    e2Str: '−1.9295448177',
    iterations: 5,
    readGB: 10.1,
    writtenGB: 5.1,
    deviceWriteGB: 1.0,
    rssGB: 0.55,
    timeSec: 15,
  },
  {
    id: 'fep-standard',
    systemId: 'fep',
    systemLabel: { zh: 'Fe(II) 卟吩 (FeP)', en: 'FeP' },
    solverKey: 'standard',
    solverLabel: { zh: '标准 PCG (standard)', en: 'standard' },
    e2Eh: -3.8321132606,
    e2Str: '−3.8321132606',
    iterations: 8,
    readGB: 476.9,
    writtenGB: 200.4,
    deviceWriteGB: 121.4,
    rssGB: 4.29,
    timeSec: 576,
  },
  {
    id: 'fep-schur',
    systemId: 'fep',
    systemLabel: { zh: 'Fe(II) 卟吩 (FeP)', en: 'FeP' },
    solverKey: 'schur',
    solverLabel: { zh: 'Schur（Case H 在盘）', en: 'Schur' },
    e2Eh: -3.8321132892,
    e2Str: '−3.8321132892',
    iterations: 8,
    readGB: 147.4,
    writtenGB: 79.6,
    deviceWriteGB: 31.1,
    rssGB: 4.29,
    timeSec: 450,
  },
  {
    id: 'fep-hdirect',
    systemId: 'fep',
    systemLabel: { zh: 'Fe(II) 卟吩 (FeP)', en: 'FeP' },
    solverKey: 'hdirect',
    solverLabel: { zh: 'Schur, HDIRect（双拷贝内存）', en: 'Schur, HDIRect' },
    e2Eh: -3.8321132892,
    e2Str: '−3.8321132892',
    iterations: 8,
    readGB: 101.5,
    writtenGB: 51.8,
    deviceWriteGB: 19.8,
    rssGB: 7.07,
    timeSec: 406,
  },
  {
    id: 'fep-hdirect-4',
    systemId: 'fep',
    systemLabel: { zh: 'Fe(II) 卟吩 (FeP)', en: 'FeP' },
    solverKey: 'hdirect-4',
    solverLabel: { zh: 'HDIRect, 4 批分块 (HDMAx)', en: 'HDIRect, 4 batches' },
    e2Eh: -3.8321132892,
    e2Str: '−3.8321132892',
    iterations: 8,
    readGB: 126.1,
    writtenGB: 62.6,
    deviceWriteGB: 18.5,
    rssGB: 3.94,
    timeSec: 455,
  },
  {
    id: 'fep-hdirect-12',
    systemId: 'fep',
    systemLabel: { zh: 'Fe(II) 卟吩 (FeP)', en: 'FeP' },
    solverKey: 'hdirect-12',
    solverLabel: { zh: 'HDIRect, 12 批分块 (HDMAx)', en: 'HDIRect, 12 batches' },
    e2Eh: -3.8321132892,
    e2Str: '−3.8321132892',
    iterations: 8,
    readGB: 189.4,
    writtenGB: 91.3,
    deviceWriteGB: 20.7,
    rssGB: 2.55,
    timeSec: 487,
  },
] as const

export interface Table3PhaseRow {
  id: string
  phase: { zh: string; en: string }
  standard: { read: number; write: number }
  schur: { read: number | null; write: number | null }
  hdirect: { read: number | null; write: number | null }
  isIterationPhase?: boolean
}

export const TABLE3_FEP_PHASES: readonly Table3PhaseRow[] = [
  {
    id: 'integrals',
    phase: { zh: '积分变换与 Fock 矩阵', en: 'integral transformation, Fock matrices' },
    standard: { read: 3.4, write: 0.4 },
    schur: { read: 3.4, write: 0.4 },
    hdirect: { read: 3.4, write: 0.4 },
  },
  {
    id: 'rhs-sr',
    phase: { zh: '右端项与 SR 基变换', en: 'right-hand side, transformation to SR basis' },
    standard: { read: 5.1, write: 5.9 },
    schur: { read: 5.1, write: 5.9 },
    hdirect: { read: 1.8, write: 1.0 },
  },
  {
    id: 'schur-setup',
    phase: { zh: 'Schur 初始化（约化右端项）', en: 'Schur setup (reduced right-hand side)' },
    standard: { read: 0, write: 0 },
    schur: { read: 9.4, write: 4.6 },
    hdirect: { read: 1.3, write: 1.3 },
  },
  {
    id: 'iterations',
    phase: { zh: '求解器迭代（8 步 PCG）', en: 'solver iterations' },
    standard: { read: 439.0, write: 184.6 },
    schur: { read: 87.7, write: 45.6 },
    hdirect: { read: 87.7, write: 45.6 },
    isIterationPhase: true,
  },
  {
    id: 'back-sub',
    phase: { zh: '回代步（Eq. 5 恢复 x_H）', en: 'back substitution' },
    standard: { read: 0, write: 0 },
    schur: { read: 12.3, write: 13.6 },
    hdirect: { read: 1.0, write: 0.7 },
  },
  {
    id: 'e2-var',
    phase: { zh: 'E2 与变分 E2 评估', en: 'E2 and variational E2' },
    standard: { read: 25.5, write: 9.5 },
    schur: { read: 25.5, write: 9.5 },
    hdirect: { read: 5.4, write: 2.7 },
  },
  {
    id: 'denom-report',
    phase: { zh: '分母诊断报告', en: 'denominator report' },
    standard: { read: 4.0, write: 0.0 },
    schur: { read: 4.0, write: 0.0 },
    hdirect: { read: 0.7, write: 0.0 },
  },
] as const

export const STORAGE_BENCHMARK_DATA = {
  fepEnergyComparison: [
    {
      solver: 'standard',
      label: { zh: '标准 PCG', en: 'Standard PCG' },
      nvmeMin: 9.6,
      hddMin: 37.8,
      hddRange: '34–52 min',
      hddDeviceReadGB: '82–90',
      hddDeviceWriteGB: '196',
      speedupVsStandardHDD: 1.0,
    },
    {
      solver: 'schur',
      label: { zh: 'Schur（Case H 在盘）', en: 'Schur (H on disk)' },
      nvmeMin: 7.5,
      hddMin: 11.3,
      hddRange: '±10%',
      hddDeviceReadGB: '5',
      hddDeviceWriteGB: '55',
      speedupVsStandardHDD: 3.3,
    },
    {
      solver: 'hdirect',
      label: { zh: 'Schur + HDIRect', en: 'Schur + HDIRect' },
      nvmeMin: 6.8,
      hddMin: 8.9,
      hddRange: '±10%',
      hddDeviceReadGB: '0.8',
      hddDeviceWriteGB: '30',
      speedupVsStandardHDD: 4.2,
    },
  ],
  pageCacheStressNote: {
    zh: '在 NVMe 上将 FeP 解析梯度作业内存限制到仅剩 1.5–3 GB 页缓存时：Case H 放磁盘慢了 5.5%（设备实读 20.5 GB），而 HDIRect 无可测慢化（设备实读仅 1.7 GB）。',
    en: 'On NVMe when job memory is capped leaving only 1.5–3 GB page cache for the FeP gradient: disk-backed Case H slows by 5.5% (20.5 GB device read), while HDIRect shows no measurable slowdown (1.7 GB device read).',
  },
  fepGradientHighlights: {
    readBeforeGB: 332,
    writeBeforeGB: 160,
    readAfterGB: 205,
    writeAfterGB: 102,
    timeBeforeMin: 18.7,
    timeAfterMin: 17.6,
    rssBeforeGB: 6.4,
    rssPeakRawGB: 9.4,
    rssPeakOptimizedGB: 8.0,
    hdChunksSlowdownRange: '50% – 64%',
    ferroceneAgreeDefault: '2 × 10⁻⁸ Eₕ/bohr',
    ferroceneAgreeTight: '4.8 × 10⁻¹² Eₕ/bohr',
    fepAgreeTight: '4.7 × 10⁻¹³ Eₕ/bohr',
  },
} as const

export interface ExactnessRow {
  molecule: { zh: string; en: string }
  setup: { zh: string; en: string }
  energyAgreement: { zh: string; en: string }
  gradientAgreement: { zh: string; en: string }
}

export const EXACTNESS_TESTS: readonly ExactnessRow[] = [
  {
    molecule: { zh: 'H₂O', en: 'H₂O' },
    setup: {
      zh: 'C₂v, CAS(4,4), cc-pVTZ；无/虚 0.1/实 0.2/σ^p 0.1 能级移动，紧收敛',
      en: 'C₂v, CAS(4,4), cc-pVTZ; no, imag 0.1, real 0.2, σ^p 0.1 shifts, tight conv.',
    },
    energyAgreement: { zh: '一致至收敛阈值（含全测试集 7×10⁻¹⁰ Eₕ 复核）', en: 'Matches to threshold (7×10⁻¹⁰ Eₕ tight suite check)' },
    gradientAgreement: { zh: '4 × 10⁻¹³ Eₕ/bohr（虚能级移动）', en: '4 × 10⁻¹³ Eₕ/bohr (imaginary shift)' },
  },
  {
    molecule: { zh: 'N₂', en: 'N₂' },
    setup: { zh: 'D₂h, CAS(6,6)', en: 'D₂h, CAS(6,6)' },
    energyAgreement: { zh: '一致至收敛阈值', en: 'Matches to convergence threshold' },
    gradientAgreement: { zh: '未单独列报梯度测试', en: 'Energy test only reported' },
  },
  {
    molecule: { zh: '甲醛 (Formaldehyde)', en: 'Formaldehyde' },
    setup: {
      zh: '3 根态平均 SA；MS / XMS / RMS / XDW-CASPT2（含虚能级移动）',
      en: 'State-averaged (3 roots); MS / XMS / RMS / XDW-CASPT2 with imaginary shift',
    },
    energyAgreement: { zh: 'MS / XMS 一致至收敛阈值', en: 'MS / XMS agree to convergence threshold' },
    gradientAgreement: { zh: '1 × 10⁻¹¹ Eₕ/bohr（与重复运行涨落同量级）', en: '1 × 10⁻¹¹ Eₕ/bohr (run-to-run noise level)' },
  },
  {
    molecule: { zh: '丙烯醛 (Acrolein) & 苯', en: 'Acrolein & Benzene' },
    setup: { zh: '丙烯醛 C₁ + RI；苯 D₂h + RI', en: 'Acrolein (C₁, RI) & Benzene (D₂h, RI)' },
    energyAgreement: { zh: '常规与 RI 积分均一致至收敛阈值', en: 'Conventional & RI agree to convergence threshold' },
    gradientAgreement: { zh: '丙烯醛参与梯度对照测试（与基准一致）', en: 'Acrolein gradient verified against standard solver' },
  },
  {
    molecule: { zh: '二茂铁 (Ferrocene)', en: 'Ferrocene' },
    setup: { zh: 'ANO-RCC-VDZP, acCD RI, CAS(6,5), 无对称性', en: 'ANO-RCC-VDZP, acCD RI, CAS(6,5), C₁' },
    energyAgreement: { zh: 'ΔE₂ = 1.3 × 10⁻⁹ Eₕ；8 位有效数字完全一致', en: 'ΔE₂ = 1.3 × 10⁻⁹ Eₕ; 8 printed decimals match' },
    gradientAgreement: {
      zh: '默认 2×10⁻⁸；MKL_CBWR=COMPATIBLE + 轨道响应 10⁻¹⁰ 下达 4.8×10⁻¹² Eₕ/bohr',
      en: '2×10⁻⁸ default; 4.8×10⁻¹² Eₕ/bohr with MKL_CBWR=COMPATIBLE & 10⁻¹⁰ response',
    },
  },
  {
    molecule: { zh: 'Fe(II) 卟吩 (FeP)', en: 'Fe(II) Porphine (FeP)' },
    setup: { zh: 'ANO-RCC-VDZP, acCD RI, CAS(6,5) 三重态, 无对称性', en: 'ANO-RCC-VDZP, acCD RI, CAS(6,5) triplet, C₁' },
    energyAgreement: { zh: 'ΔE₂ = 3 × 10⁻⁸ Eₕ；HDIRect 复原 x_H 差 10⁻¹⁷', en: 'ΔE₂ = 3 × 10⁻⁸ Eₕ; HDIRect x_H agrees to 1×10⁻¹⁷' },
    gradientAgreement: { zh: 'MKL_CBWR=COMPATIBLE 下 HDIRect 与盘基 Schur 一致至 4.7×10⁻¹³ Eₕ/bohr', en: '4.7×10⁻¹³ Eₕ/bohr (HDIRect vs disk Schur under MKL_CBWR=COMPATIBLE)' },
  },
] as const

export interface OpenMolcasModePreset {
  key: 'standard' | 'schur' | 'hdirect' | 'hdirect-4' | 'hdirect-12' | 'hdchunks'
  keyword: string
  label: { zh: string; en: string }
  caseHPlacement: { zh: string; en: string }
  inputSnippet: string
  summary: { zh: string; en: string }
  fepRowId: Table2BenchmarkRow['id'] | null
  gradientSupport: { zh: string; en: string }
}

export const OPENMOLCAS_MODES: readonly OpenMolcasModePreset[] = [
  {
    key: 'standard',
    keyword: 'FULLpcg',
    label: { zh: 'FULLpcg（旧版全盘 PCG）', en: 'FULLpcg (Legacy Standard)' },
    caseHPlacement: { zh: '全盘读写（所有迭代向量与残差）', en: 'On disk (all vectors, residuals, search dirs)' },
    inputSnippet: `&CASPT2\n  FULLpcg\nEnd of Input`,
    summary: {
      zh: '显式回退旧版全向量 PCG 求解器；σ 步代码模块化后其结果与重构前比特级完全一致。',
      en: 'Selects the legacy full-vector PCG solver; results remain bit-identical to pre-refactoring code.',
    },
    fepRowId: 'fep-standard',
    gradientSupport: { zh: '支持全部变体，但 I/O 最高（FeP 读 332 / 写 160 GB）', en: 'All variants supported; highest I/O (FeP 332 / 160 GB)' },
  },
  {
    key: 'schur',
    keyword: 'Default (Schur)',
    label: { zh: '默认 Schur（Case H 在盘）', en: 'Default Schur (H on Disk)' },
    caseHPlacement: { zh: '迭代中仅内存草稿 A_HR p；其余阶段在盘', en: 'A_HR p scratch in RAM during PCG; setup/backsub on disk' },
    inputSnippet: `&CASPT2\n  * Schur complement solver is active by default\nEnd of Input`,
    summary: {
      zh: 'OpenMolcas 开发版默认模式（commit 0547cadeec 起）：迭代期跳过 Case H 向量读写，内存占用与标准版完全持平（4.29 GB）。',
      en: 'Default in OpenMolcas dev branch (from commit 0547cadeec): Case H skipped in PCG vector ops at identical peak RSS (4.29 GB).',
    },
    fepRowId: 'fep-schur',
    gradientSupport: { zh: '全支持 SS / MS / XMS / RMS / XDW 梯度与耦合', en: 'Full SS / MS / XMS / RMS / XDW gradients & NACs' },
  },
  {
    key: 'hdirect',
    keyword: 'HDIRect',
    label: { zh: 'HDIRect（Case H 零落盘）', en: 'HDIRect (Disk-Free Case H)' },
    caseHPlacement: { zh: '双拷贝常驻内存（FeP 需 3.2 GB，总 RSS 7.07 GB）', en: 'Two whole-block copies in RAM (3.2 GB for FeP; 7.07 GB RSS)' },
    inputSnippet: `&CASPT2\n  HDIRect\nEnd of Input`,
    summary: {
      zh: 'Case H 从不写入磁盘（日志计数必为 0）；右端项直入内存，通过 Eq. (6) 四标量积计算能量，将盘外读写再压缩 1.5×。',
      en: 'Case H never hits disk (verified 0-block counter in output); uses Eq. (6) scalar products to cut non-iteration I/O another 1.5×.',
    },
    fepRowId: 'fep-hdirect',
    gradientSupport: { zh: '全支持单态/多态梯度（读/写降至 205/102 GB，优化后 RSS 8.0 GB）', en: 'Full SS/MS/XMS gradients (205/102 GB I/O, 8.0 GB RSS)' },
  },
  {
    key: 'hdirect-4',
    keyword: 'HDIRect + HDMAx (4 batches)',
    label: { zh: 'HDMAx · 4 批流式分块', en: 'HDMAx (4 Batches)' },
    caseHPlacement: { zh: '按列范围分 4 批现算现用，峰值 RSS 降至 3.94 GB', en: 'Column-range chunks in 4 batches; RSS drops to 3.94 GB' },
    inputSnippet: `&CASPT2\n  HDIRect\n  HDMAx = <MB_limit_for_4_batches>\nEnd of Input`,
    summary: {
      zh: '内存吃紧时用 HDMAx 限制 Case H 内存上限：按 4 批由 Cholesky 矢量即时重建 b_H，峰值内存已低于盘基 Schur，仅比全内存慢 49 s。',
      en: 'HDMAx caps Case H memory by rebuilding b_H blocks on the fly in 4 batches from Cholesky vectors; RSS beats disk Schur (3.94 GB).',
    },
    fepRowId: 'fep-hdirect-4',
    gradientSupport: { zh: '能量直接分块；梯度需改用 HDCHunks', en: 'Chunked energy mode; gradients use HDCHunks' },
  },
  {
    key: 'hdirect-12',
    keyword: 'HDIRect + HDMAx (12 batches)',
    label: { zh: 'HDMAx · 12 批极简内存', en: 'HDMAx (12 Batches)' },
    caseHPlacement: { zh: '12 批极小内存切片，峰值 RSS 仅 2.55 GB', en: '12-batch minimal RAM footprint; RSS drops to 2.55 GB' },
    inputSnippet: `&CASPT2\n  HDIRect\n  HDMAx = <MB_limit_for_12_batches>\nEnd of Input`,
    summary: {
      zh: '极端内存受限场景：每批都要多扫一次耦合类 D/E/G，I/O 随批数回升至 189.4/91.3 GB，仍远低于标准 PCG 的 476.9/200.4 GB。',
      en: 'Extreme low-RAM trade-off: RSS halves to 2.55 GB while re-sweeping D/E/G raises I/O to 189.4/91.3 GB (still 2.5× less than standard).',
    },
    fepRowId: 'fep-hdirect-12',
    gradientSupport: { zh: '若连单列块都装不下，自动附带提示回退到磁盘 Case H', en: 'Falls back to disk Case H with a message if 1 column does not fit' },
  },
  {
    key: 'hdchunks',
    keyword: 'HDCHunks',
    label: { zh: 'HDCHunks（梯度分块模式）', en: 'HDCHunks (Chunked Gradients)' },
    caseHPlacement: { zh: '梯度消费者全程按批即时重算，不留整块双拷贝', en: 'All gradient/NAC consumers recompute batches without 2 full copies' },
    inputSnippet: `&CASPT2\n  HDIRect\n  HDCHunks\nEnd of Input`,
    summary: {
      zh: '覆盖单态、多态梯度与非绝热耦合（NAC）；因各梯度消费者需多次重算批次，在 FeP 上比 Case H 放磁盘慢 50%–64%，故仅为低内存备用选项而非默认。',
      en: 'Supports SS/MS gradients and NACs without 2 copies, but recomputing batches is 50%–64% slower on FeP than disk Case H (opt-in only).',
    },
    fepRowId: null,
    gradientSupport: { zh: '覆盖单态/多态梯度与非绝热耦合，慢于盘基 50–64%', en: 'Covers SS/MS gradients & NACs; 50–64% slower than disk' },
  },
] as const

export interface ProvenanceItem {
  tag: 'paper' | 'derivation' | 'unverified'
  title: { zh: string; en: string }
  detail: { zh: string; en: string }
}

export const PROVENANCE_AUDIT: readonly ProvenanceItem[] = [
  {
    tag: 'paper',
    title: { zh: 'ChemRxiv 预印本原文数据与版本链', en: 'ChemRxiv Preprint & OpenMolcas Commits' },
    detail: {
      zh: '文中所有表格（Table 1–3）、测试体系（H₂O, N₂, 甲醛, 丙烯醛, 苯, 二茂铁, FeP）、关键字（FULLpcg, HDIRect, HDMAx, HDCHunks）及加速比均取自 2026-12-17 公开的 10 页预印本；基准测试使用 OpenMolcas 3037703e9，合入主干自 0547cadeec 起提供。',
      en: 'All tables (Table 1–3), exactness systems, keywords, and speedups come verbatim from the 10-page CC-BY 4.0 preprint posted 17 Dec 2026; benchmarks ran on commit 3037703e9 and features live on OpenMolcas master from commit 0547cadeec.',
    },
  },
  {
    tag: 'paper',
    title: { zh: '尚待同行评审与 AI 辅助声明', en: 'Preprint Status & AI-Tool Disclosure' },
    detail: {
      zh: '原文页脚声明该稿件尚未经过同行评审。作者专门设立“Use of AI tools”一节披露：由 R. Lindh 指导并审查，Claude Opus 5.5（Claude Code, 2026 年 11–12 月）协助编写与修改 Fortran 实现、测试及数据提取脚本，每项修改由独立 AI 实例交叉复审并获 OpenMolcas 维护者合入。',
      en: 'The cover footer notes the preprint has not yet been peer-reviewed. A dedicated “Use of AI tools” section discloses that Claude Opus 5.5 via Claude Code (Nov–Dec 2026) wrote/tested Fortran code under R. Lindh’s direction, reviewed by a second AI instance and OpenMolcas maintainers.',
    },
  },
  {
    tag: 'paper',
    title: { zh: '计时波动与 FLOP 边界诚实披露', en: 'Timing Variance & Compute-Bound Boundary' },
    detail: {
      zh: '在拥有 62 GB 页缓存的 NVMe 上，计算主要受 σ 运算浮点吞吐限制，故仅加速 22–30%；首轮运行因同机其他作业干扰出现最高 16% 波动。而在桌面机械盘（~115 MB/s，8 GB 内存限制）上，标准求解器耗时波动达 34–52 min（中位数 37.8 min），作者坦承未能定位该波动具体诱因。',
      en: 'On fast NVMe with 62 GB RAM page cache, runtime is largely FLOP-bound (22–30% speedup), with up to 16% variance in round 1 from co-scheduled jobs. On the 115 MB/s HDD (8 GB cap), standard PCG varied from 34 to 52 min (median 37.8 min) at identical device traffic for reasons the authors note they could not identify.',
    },
  },
  {
    tag: 'derivation',
    title: { zh: '浏览器端独立数值核验与 Eq. (6) 化简推导', en: 'Independent Browser Solver & Eq. (6) Derivation' },
    detail: {
      zh: '本页第三、四节的 Schur-PCG 求解器、SPD Cholesky 检验与 Eq. (6) 无存储变分能量验证均为基于原文 Eqs. (2)–(6) 在前端独立实现的等价数值验证，用于严格核验“无矩阵逆消元、残差精确零化、四标量积封闭性”，并非运行在 OpenMolcas Fortran 积分后端上。',
      en: 'The interactive Schur-PCG solver, Cholesky SPD check, and Eq. (6) variational identity verifier in Sections 3–4 are independent browser-side TypeScript implementations of Eqs. (2)–(6) rather than live OpenMolcas integral runs.',
    },
  },
  {
    tag: 'unverified',
    title: { zh: '外部支撑材料与大规模并行性能实测待补', en: 'External SI, Zenodo & Parallel Scaling Measurements' },
    detail: {
      zh: 'Zenodo 存档（10.5281/zenodo.25237280）与支撑材料 PDF（含几何构型、二茂铁分相 I/O 与梯度分相表）未附在本 PDF 内，本页未作推断或补填。此外，多节点并行 CASPT2 虽已验证 2–3 进程与串行结果一致，但跨节点通信加速（预期 FeP 约 5×）尚未实测。',
      en: 'The external Supporting Information PDF and Zenodo archive (ferrocene per-phase I/O, gradient phase tables, geometries) are not bundled here and are not fabricated. Parallel CASPT2 correctness on 2–3 processes is verified, while multi-node speedup measurements (~5× expected for FeP) remain future work.',
    },
  },
] as const
