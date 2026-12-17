import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface Tae25MetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  zenodoDoi: string
  zenodoUrl: string
  contactEmail: string
}

export const TAE25_META: Tae25MetaExtended = {
  slug: 'msr-acc-tae25',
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
  date: '2026-02-16',
  addedAt: '2026-12-17T00:45:00Z',
  venue: 'arXiv:2506.14492v5 [physics.chem-ph] · Microsoft Research AI for Science',
  license: 'arXiv Preprint · Data CDLA Permissive 2.0',
  doi: 'arXiv:2506.14492',
  doiUrl: 'https://arxiv.org/abs/2506.14492',
  zenodoDoi: '10.5281/zenodo.15387279',
  zenodoUrl: 'https://doi.org/10.5281/zenodo.15387279',
  contactEmail: '{sehlert,jan.hermann}@microsoft.com · amir.karton@une.edu.au',
  title: {
    zh: 'MSR-ACC/TAE25：面向广域化学空间的耦合簇原子化能基石数据集',
    en: 'MSR-ACC/TAE25: Coupled Cluster Atomization Energies Across Broad Chemical Space',
  },
  subtitle: {
    zh: '用穷举图生成 + 级联结构优化 + 保守单参考/基态过滤，在 W1-F12（CCSD(T)/CBS）精度下构建 73,040 个 H–Ar（除惰性气体）闭壳层中性分子总原子化能基准集',
    en: 'Exhaustive graph enumeration, multi-rung 3D optimization, and conservative single-reference / singlet filtering yield 73,040 W1-F12 (CCSD(T)/CBS) total atomization energies across H–Ar closed-shell neutral chemistry.',
  },
  originalTitle: 'Accurate Chemistry Collection: Coupled cluster atomization energies for broad chemical space',
  authors:
    'Sebastian Ehlert†*, Jan Hermann†*, Thijs Vogels, Victor Garcia Satorras, Stephanie Lanius, Marwin Segler, Klaas J. H. Giesbertz, Derk P. Kooi, Kenji Takeda, Chin-Wei Huang, Giulia Luise, Rianne van den Berg, Paola Gori-Giorgi, Amir Karton*',
  affiliation: {
    zh: '微软研究院 AI4Science（MSR AI4Science）· 微软加速器 · 澳大利亚新英格兰大学',
    en: 'Microsoft Research AI for Science · Microsoft Research Accelerator · University of New England',
  },
  summary: {
    zh: '总原子化能（TAE）位于热化学反应层级的最极端一端——几乎没有任何化学环境误差抵消，因而是检验电子结构理论与训练神经泛函最严苛的试金石。针对现有亚化学精度数据集（如 W4-17 样本偏小、GDB9-G4MP2 局限于 CHNOF 有机分子且含经验修正、VQM24/DMC 精度约 3 kcal/mol 且缺第 1/2/13 族）的空白，微软研究院团队推出 MSR-ACC 首个公开子集 MSR-ACC/TAE25（CDLA Permissive 2.0 协议，QCSchema 格式）。通过暴力穷举（≤4 非氢原子）、度序列采样（隐式/显式氢）与 GPT-2 SMILES 生成器（对 5 非氢原子贡献 ~20% 结构）生成分子图，经 UFF → GFN2-xTB → r²SCAN-3c → B3LYP-D3(BJ)/def2-TZVPP 全实频优化，再经 GFN-FF + 共价半径连通性、S₀–T₁ > 0（B3LYP）及 %TAE[(T)] ≤ 6%（6-31G* 预筛 + W1-F12 复验）三重过滤，最终以 Molpro 2024.1 计算 73,040 个 W1-F12 全电子非相对论 CCSD(T)/CBS 原子化能（有机 45.1%、无机 54.9%、跨 2/3 周期混杂约 75%），直接支撑了 Skala-1.1 突破 Jacob 阶梯。',
    en: 'Total atomization energies (TAEs) sit at the hardest extreme of the thermochemical reaction hierarchy—with zero chemical-environment error cancellation—providing strict upper-bound error tests for quantum chemistry. Existing benchmarks either lack scale (W4-17), restrict to organic CHNOF with empirical corrections (GDB9-G4MP2), or omit groups 1/2/13 at ~3 kcal/mol accuracy (VQM24/DMC). MSR-ACC/TAE25 fills this gap with 73,040 W1-F12 (all-electron nonrelativistic CCSD(T)/CBS) TAEs released on Zenodo (CDLA Permissive 2.0, QCSchema) with canonical 99%/1% de-leaked splits against W4-17 and GMTKN55. Combining combinatorial enumeration (≤4 heavy atoms), degree-sequence sampling, and a GPT-2 SMILES generator (~20% of 5-heavy structures), followed by UFF → GFN2-xTB → r²SCAN-3c → B3LYP-D3(BJ)/def2-TZVPP harmonic equilibrium optimization and conservative filtering (single GFN-FF/covalent-radius graph, B3LYP S₀–T₁ > 0, and %TAE[(T)] ≤ 6%), the dataset balances organic (45.1%) and inorganic (54.9%) species across H–Ar (excluding noble gases) and serves as the foundational TAE corpus for Skala-1.1.',
  },
  highlights: {
    zh: [
      '实验室 1 · W1-F12 两点 CBS 外推与分量分解：交互演练 HF(α=5)、ΔCCSD-F12b(α=3.67)、Δ(T)(α=3.22) 与 ΔCV 叠加及 Fig. 4c 真实分量边界',
      '实验室 2 · 化合价图枚举与三重筛选门控：实时计算 %TAE[(T)] ≤ 6% 诊断、GFN-FF/共价半径连通性重建及 0-based QCSchema 图索引',
      '化学空间全景与三维对比：45.1% 有机 / 54.9% 无机、~75% 二三周期混杂、287k 非氢化学键，逐项对比 W4-17、GDB-9 与 VQM24/DMC',
      'Fig. 6 高斯误差拟合与审稿级勘误台账：定量解析 ωB97X(2)/ωB97M-V/B97M-V 化学精度占比，并实证指出原文 Fig. 5b 图注与正文的笔误',
    ],
    en: [
      'Lab 1 · W1-F12 Two-Point CBS Extrapolation & Decomposition: live α = 5 / 3.67 / 3.22 extrapolation plus Fig. 4c component spans',
      'Lab 2 · Graph Valency Enumeration & Screening Gates: real-time %TAE[(T)] ≤ 6% check, covalent-radius bond graph, and 0-based QCSchema indices',
      'Chemical Space & Cross-Dataset Audit: 45.1% organic / 54.9% inorganic, ~75% mixed period 2/3, 287k heavy bonds vs W4-17, GDB-9, and VQM24/DMC',
      'Fig. 6 Gaussian Error Fits & Provenance Ledger: exact ±1 kcal/mol fractions and transparent audit of the Fig. 5b caption/text discrepancy',
    ],
  },
  metrics: [
    {
      value: { zh: '73,040', en: '73,040' },
      label: { zh: 'W1-F12 CCSD(T)/CBS 分子数', en: 'W1-F12 CCSD(T)/CBS TAEs' },
    },
    {
      value: { zh: '15 元素 (H–Ar)', en: '15 Elements (H–Ar)' },
      label: { zh: '不含惰性气体 · ≤5 非氢原子', en: 'Excl. noble gases · ≤5 heavy' },
    },
    {
      value: { zh: '45.1% / 54.9%', en: '45.1% / 54.9%' },
      label: { zh: '有机 / 无机均衡覆盖', en: 'Organic / Inorganic split' },
    },
    {
      value: { zh: '0.51 / 0.32 kcal/mol', en: '0.51 / 0.32 kcal/mol' },
      label: { zh: 'W1-F12 对 W4-11 基准 MAD', en: 'W1-F12 vs W4-11 MAD' },
    },
  ],
}

export const TAE25_BIBTEX = `@misc{ehlert2026msr_acc_tae25,
  title={Accurate Chemistry Collection: Coupled cluster atomization energies for broad chemical space},
  author={Ehlert, Sebastian and Hermann, Jan and Vogels, Thijs and Garcia Satorras, Victor and Lanius, Stephanie and Segler, Marwin and Giesbertz, Klaas J. H. and Kooi, Derk P. and Takeda, Kenji and Huang, Chin-Wei and Luise, Giulia and van den Berg, Rianne and Gori-Giorgi, Paola and Karton, Amir},
  year={2026},
  eprint={2506.14492},
  archivePrefix={arXiv},
  primaryClass={physics.chem-ph},
  url={https://arxiv.org/abs/2506.14492},
  note={Dataset on Zenodo: doi:10.5281/zenodo.15387279 (CDLA Permissive 2.0)}
}`

export const TAE25_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'tae25-hero', label: { zh: '01 · 概览与核心动机', en: '01 · Overview & Gap' } },
  { id: 'tae25-pipeline', label: { zh: '02 · 图枚举与级联管线', en: '02 · Graph & 3D Pipeline' } },
  { id: 'tae25-w1f12-lab', label: { zh: '03 · 实验室 1 · W1-F12 外推', en: '03 · Lab 1 · W1-F12 CBS' } },
  { id: 'tae25-screening-lab', label: { zh: '04 · 实验室 2 · 筛选与连通图', en: '04 · Lab 2 · Screening & Graph' } },
  { id: 'tae25-coverage', label: { zh: '05 · 化学空间与 DFT 评估', en: '05 · Space & DFT Errors' } },
  { id: 'tae25-endmatter', label: { zh: '06 · 局限、勘误与溯源', en: '06 · Limits & Errata' } },
]

export const HERO_KPIS: ReadonlyArray<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '73,040',
    label: { zh: 'CCSD(T)/CBS 总原子化能', en: 'CCSD(T)/CBS TAE labels' },
    note: { zh: 'Molpro 2024.1 W1-F12；≤4 重原子全覆盖 + 5 重原子抽样', en: 'Molpro 2024.1 W1-F12; all found ≤4 heavy + subsampled 5-heavy' },
  },
  {
    value: '20.1 – 1560',
    label: { zh: 'TAE 跨度 (kcal/mol)', en: 'TAE span (kcal/mol)' },
    note: { zh: '从 LiNa (20.1) 到异戊烷 C₅H₁₂ (1560, 17 原子)', en: 'From LiNa (20.1) to isopentane C₅H₁₂ (1560, 17 total atoms)' },
  },
  {
    value: '287k 化学键',
    label: { zh: '非氢原子间共价键总数', en: 'Heavy–heavy covalent bonds' },
    note: { zh: '覆盖前两周期除 F–F 外全部双元素组合（F₂ 因 %TAE[(T)]>6% 剔除）', en: 'Covers every row 1–2 pair except F–F (%TAE[(T)] > 6%)' },
  },
  {
    value: '0.51 / 0.32',
    label: { zh: 'W1-F12 相对 W4-11 MAD', en: 'W1-F12 vs W4-11 MAD' },
    note: { zh: '全集 0.51 kcal/mol；剔除后 CCSD(T) 项降至 0.32 kcal/mol', en: '0.51 kcal/mol overall; 0.32 kcal/mol after removing post-CCSD(T)' },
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
    badge: { zh: '既有数据集缺口', en: 'Prior Dataset Gaps' },
    accent:
      'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '要么极精准但极小，要么大而偏科或依赖经验修正',
      en: 'High accuracy lacked scale, while large sets skewed organic or lower precision',
    },
    verdict: {
      zh: '既有 TAE 库在规模、元素多样性与 CCSD(T)/CBS 非经验精度三者间长期不可兼得。',
      en: 'Earlier datasets forced a trade-off between chemical breadth, dataset size, and sub-chemical ab initio rigor.',
    },
    points: {
      zh: [
        'W4-17（约 200 分子）：FCI/CBS 金标准含强多参考，但样本太少难以训练神经泛函',
        'GDB9-G4MP2（13.3 万）：仅限 H,C,N,O,F 药物类有机分子，且 G4(MP2) 依赖经验 HLC 修正',
        'VQM24/DMC（1 万子集）：缺第 1/2/13 族元素，且单行列式 DMC 在 G1 上 MAE 约 3 kcal/mol',
      ],
      en: [
        'W4-17 (~200 species): gold-standard FCI/CBS including multireference, but too small for deep training',
        'GDB9-G4MP2 (133k): restricted to drug-like H,C,N,O,F organics and relies on empirical G4(MP2) HLC',
        'VQM24/DMC (10k subset): omits groups 1, 2, and 13; single-det DMC has ~3 kcal/mol MAE on G1',
      ],
    },
  },
  {
    badge: { zh: 'MSR-ACC/TAE25 设计范式', en: 'MSR-ACC/TAE25 Design' },
    accent:
      'border-blue-600/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    title: {
      zh: '自下而上松弛价态穷举 + 保守物理门控',
      en: 'Bottom-Up Loose-Valency Enumeration + Conservative Physical Gates',
    },
    verdict: {
      zh: '仅以偶数电子、零电荷与元素最高价态约束分子图，配合多级构型优化与保守单参考筛选。',
      en: 'Constrains graphs only by even electrons, zero charge, and max valency—refined via DFT cascades and strict conservative screens.',
    },
    points: {
      zh: [
        '图生成三管齐下：暴力穷举（≤4 重原子）+ 隐/显氢度序列采样 + GPT-2 SMILES 生成（~6M 训练，1.5M 采样，85% 新颖率）',
        '~100 万 3D 平衡态结构经三维分层抽样选出 73,040 个分子执行 Molpro W1-F12 标记',
        '单连通图 + S₀–T₁ > 0（剔除 ~5%）+ %TAE[(T)] ≤ 6%（再剔 ~5%）保障单参考可靠性',
      ],
      en: [
        'Three-pronged graph engine: brute force (≤4 heavy) + implicit/explicit H degree sampling + GPT-2 SMILES (~6M train, ~1.5M sampled, 85% novel)',
        '~1M unique 3D equilibrium structures subsampled along size, s-block, and 3rd-period axes down to 73,040 W1-F12 labels',
        'Single connected graph + S₀–T₁ > 0 (~5% removed) + %TAE[(T)] ≤ 6% (~5% removed) guards CCSD(T) trust',
      ],
    },
  },
  {
    badge: { zh: '对下一代计算化学的意义', en: 'Downstream Impact (Skala-1.1)' },
    accent:
      'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '直接催生突破 Jacob 阶梯的深度学习泛函 Skala-1.1',
      en: 'Directly Powers Skala-1.1 and Out-of-Distribution Generalization Tests',
    },
    verdict: {
      zh: '公开 QCSchema 记录含 W1-F12 四大能量分量与多类 DFT 基准值，并附带脱漏后的 99%/1% 训练验证划分。',
      en: 'Open QCSchema records bundle W1-F12 components, DFT TAEs, and canonical 99%/1% splits de-leaked against W4-17 and GMTKN55.',
    },
    points: {
      zh: [
        '与 W4-17 / GMTKN55 按分子图反应去重后发布 99% 训练与 1% 验证子集',
        '仅含 ~10³ 个第一近邻局部环境的 H–Ar 广域分布（HCNOF 子集独特环境仍为 GDB-9 的 2–3 倍）',
        '在 Skala-1.1 中贡献 118,485 条训练标签（含衍生构象共 ~121k），1% 留出集 MAE 低至 0.36 kcal/mol（ωB97M-V 为 4.34）',
      ],
      en: [
        'De-leaked canonical 99%/1% train/val splits remove graph-matched overlaps with W4-17 and GMTKN55',
        '~1,000 unique 1st-neighbor environments per heavy element; HCNOF subset still holds 2–3× more local environments than GDB-9',
        'Supplies 118,485 training labels to Skala-1.1, which reaches 0.36 kcal/mol MAE on the 730-molecule holdout (vs 4.34 for ωB97M-V)',
      ],
    },
  },
]

// Page 1: Thermochemical reaction hierarchy
export const REACTION_HIERARCHY: ReadonlyArray<{
  rank: number
  name: Record<Lang, string>
  cancellation: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    rank: 1,
    name: { zh: '原子化反应 (Atomization / TAE)', en: 'Atomization (TAE)' },
    cancellation: { zh: '零环境抵消 · 误差上界', en: 'Zero cancellation · Upper-bound error' },
    note: { zh: '将分子彻底解离为气相孤立原子，成键与电子相关环境完全丧失', en: 'Breaks molecule into isolated gas-phase atoms; no bonding conservation' },
  },
  {
    rank: 2,
    name: { zh: '等自旋反应 (Isogyric)', en: 'Isogyric' },
    cancellation: { zh: '仅守恒未成对电子数', en: 'Conserves unpaired electrons only' },
    note: { zh: '保证反应物与产物总自旋配对数一致', en: 'Conserves number of electron pairs across reactants and products' },
  },
  {
    rank: 3,
    name: { zh: '等键反应 (Isodesmic)', en: 'Isodesmic' },
    cancellation: { zh: '守恒正式化学键数量与类型', en: 'Conserves formal bond-type counts' },
    note: { zh: '如 C–C、C–H 键数不变，抵消大部分动力学相关误差', en: 'Matches formal bond counts across both sides' },
  },
  {
    rank: 4,
    name: { zh: '次同素等键 (Hypohomodesmotic)', en: 'Hypohomodesmotic' },
    cancellation: { zh: '进一步匹配碳杂化/键类型', en: 'Conserves hybridization-typed bonds' },
    note: { zh: '细化单/双/三键两端杂化状态配对', en: 'Matches bond types with carbon hybridization states' },
  },
  {
    rank: 5,
    name: { zh: '同素等键 (Homodesmotic)', en: 'Homodesmotic' },
    cancellation: { zh: '匹配键 + CHn 基团数', en: 'Conserves bonds + H-attached groups' },
    note: { zh: '同时守恒碳–碳键类型与带氢原子团计数', en: 'Balances both bond types and CHn fragment populations' },
  },
  {
    rank: 6,
    name: { zh: '超同素等键 (Hyperhomodesmotic)', en: 'Hyperhomodesmotic' },
    cancellation: { zh: '最高环境守恒 · 最小残差', en: 'Maximal conservation · Smallest DFT error' },
    note: { zh: '连同次近邻成键微环境一并保持不变', en: 'Conserves extended local bonding neighborhoods' },
  },
]

// Page 3: Verbatim max valency table (note literal rule from p. 3 + chemistry note for H and F)
export interface ElementSpec {
  z: number
  symbol: string
  period: 1 | 2 | 3
  groupBlock: 's' | 'p' | 'H' | 'noble'
  included: boolean
  literalPaperMaxValency: number | null
  paperRuleNote: Record<Lang, string>
  rankOrderNote?: number // 1..14 among non-H elements from p. 5 ordering
}

export const PERIOD1_3_ELEMENTS: readonly ElementSpec[] = [
  { z: 1, symbol: 'H', period: 1, groupBlock: 'H', included: true, literalPaperMaxValency: 1, paperRuleNote: { zh: '出现在 97.6% 分子中；默认单价饱和/显式度采样', en: 'Present in 97.6% of molecules; valence-1 H saturation/sampling' } },
  { z: 2, symbol: 'He', period: 1, groupBlock: 'noble', included: false, literalPaperMaxValency: null, paperRuleNote: { zh: '惰性气体，先验剔除（不成共价键）', en: 'Rare gas, excluded a priori' } },
  { z: 3, symbol: 'Li', period: 2, groupBlock: 's', included: true, literalPaperMaxValency: 1, paperRuleNote: { zh: '原文明确规定最高价态 = 1', en: 'Explicitly capped at max valency 1' }, rankOrderNote: 11 },
  { z: 4, symbol: 'Be', period: 2, groupBlock: 's', included: true, literalPaperMaxValency: 2, paperRuleNote: { zh: '原文明确规定最高价态 = 2', en: 'Explicitly capped at max valency 2' }, rankOrderNote: 9 },
  { z: 5, symbol: 'B', period: 2, groupBlock: 'p', included: true, literalPaperMaxValency: 4, paperRuleNote: { zh: '原文明确规定最高价态 = 4', en: 'Explicitly capped at max valency 4' }, rankOrderNote: 4 },
  { z: 6, symbol: 'C', period: 2, groupBlock: 'p', included: true, literalPaperMaxValency: 4, paperRuleNote: { zh: '最高频重元素（Rank 1）；最高价态 = 4', en: 'Most frequent heavy element; max valency 4' }, rankOrderNote: 1 },
  { z: 7, symbol: 'N', period: 2, groupBlock: 'p', included: true, literalPaperMaxValency: 4, paperRuleNote: { zh: '高相关代表；最高价态 = 4', en: 'High ΔCCSD/Δ(T) species; max valency 4' }, rankOrderNote: 2 },
  { z: 8, symbol: 'O', period: 2, groupBlock: 'p', included: true, literalPaperMaxValency: 2, paperRuleNote: { zh: '原文明确规定最高价态 = 2', en: 'Explicitly capped at max valency 2' }, rankOrderNote: 8 },
  { z: 9, symbol: 'F', period: 2, groupBlock: 'p', included: true, literalPaperMaxValency: 6, paperRuleNote: { zh: '按原文“其余元素 = 6”字面归类（实际主成单键且 F₂ 因 %TAE[(T)]>6% 被剔除）', en: 'Falls under literal “every other element = 6” rule (chemically monovalent; F–F absent)' }, rankOrderNote: 13 },
  { z: 10, symbol: 'Ne', period: 2, groupBlock: 'noble', included: false, literalPaperMaxValency: null, paperRuleNote: { zh: '惰性气体，先验剔除', en: 'Rare gas, excluded a priori' } },
  { z: 11, symbol: 'Na', period: 3, groupBlock: 's', included: true, literalPaperMaxValency: 1, paperRuleNote: { zh: '原文明确规定最高价态 = 1', en: 'Explicitly capped at max valency 1' }, rankOrderNote: 12 },
  { z: 12, symbol: 'Mg', period: 3, groupBlock: 's', included: true, literalPaperMaxValency: 2, paperRuleNote: { zh: '原文明确规定最高价态 = 2', en: 'Explicitly capped at max valency 2' }, rankOrderNote: 10 },
  { z: 13, symbol: 'Al', period: 3, groupBlock: 'p', included: true, literalPaperMaxValency: 6, paperRuleNote: { zh: '其余元素最高价态 = 6；负 ΔCV 主力元素', en: 'Max valency 6; key driver of negative ΔCV' }, rankOrderNote: 7 },
  { z: 14, symbol: 'Si', period: 3, groupBlock: 'p', included: true, literalPaperMaxValency: 6, paperRuleNote: { zh: '并列第 2 高频重元素（与 N 同级）；最高价态 = 6', en: 'Tied 2nd heavy frequency; max valency 6; drives negative ΔCV' }, rankOrderNote: 3 },
  { z: 15, symbol: 'P', period: 3, groupBlock: 'p', included: true, literalPaperMaxValency: 6, paperRuleNote: { zh: '并列第 4（与 B 同级）；最高价态 = 6', en: 'Max valency 6; phosphorus sulfides noted as DFT test case' }, rankOrderNote: 5 },
  { z: 16, symbol: 'S', period: 3, groupBlock: 'p', included: true, literalPaperMaxValency: 6, paperRuleNote: { zh: '并列第 6（与 Al 同级）；最高价态 = 6', en: 'Max valency 6; supports hypervalent S compounds' }, rankOrderNote: 6 },
  { z: 17, symbol: 'Cl', period: 3, groupBlock: 'p', included: true, literalPaperMaxValency: 4, paperRuleNote: { zh: '原文明确规定最高价态 = 4（可形成高氯氧氟态等）', en: 'Explicitly capped at max valency 4' }, rankOrderNote: 14 },
  { z: 18, symbol: 'Ar', period: 3, groupBlock: 'noble', included: false, literalPaperMaxValency: null, paperRuleNote: { zh: '惰性气体，先验剔除', en: 'Rare gas, excluded a priori' } },
]

// Page 4-5: W1-F12 composite protocol details
export interface W1F12ComponentSpec {
  id: 'hf' | 'ccsd' | 'triples' | 'cv_ccsd' | 'cv_t'
  label: string
  basisLow: string
  basisHigh: string
  alpha: number | null
  ansatzNote: Record<Lang, string>
  rangeKcal: [number, number]
  physicsNote: Record<Lang, string>
}

export const W1F12_PROTOCOL_COMPONENTS: readonly W1F12ComponentSpec[] = [
  {
    id: 'hf',
    label: 'E_HF + CABS singles',
    basisLow: 'cc-pVDZ-F12',
    basisHigh: 'cc-pVTZ-F12',
    alpha: 5.0,
    ansatzNote: { zh: '含互补辅助基组 CABS 单激发微扰校正', en: 'Includes CABS singles correction' },
    rangeKcal: [1.3, 1238.8],
    physicsNote: {
      zh: '< 32.5 kcal/mol 仅 12 例（Li 与 Na/Be/Mg 成键）；> 1000 共 38 例（多含 3–4 碳）；与总原子数 R² = 0.757，与非氢原子数无明显相关',
      en: 'Only 12 systems < 32.5 (Li–Na/Be/Mg); 38 > 1000 (mostly 3–4 C); R² = 0.757 vs total atoms (no clear link to heavy count)',
    },
  },
  {
    id: 'ccsd',
    label: 'ΔCCSD-F12b',
    basisLow: 'cc-pVDZ-F12',
    basisHigh: 'cc-pVTZ-F12',
    alpha: 3.67,
    ansatzNote: { zh: '固定振幅对角 3C(FIX) + CCSD-F12b + OptRI RI', en: 'Fixed-amplitude diagonal 3C(FIX), CCSD-F12b, OptRI RI' },
    rangeKcal: [18.4, 358.1],
    physicsNote: {
      zh: '跨度约 340 kcal/mol；最大 40 例位于 327–358.1（富氮体系）；最小由 Be 化合物主导；与价电子数 R² = 0.613',
      en: 'Spans 340 kcal/mol; top 40 (327–358.1) are N-rich; smallest Be-dominated; R² = 0.613 vs valence electron count',
    },
  },
  {
    id: 'triples',
    label: 'Δ(T)',
    basisLow: 'jul-cc-pV(D+d)Z',
    basisHigh: 'jul-cc-pV(T+d)Z',
    alpha: 3.22,
    ansatzNote: { zh: '同 W1w：标准 CCSD(T) 价层微扰三激发外推', en: 'Same as W1w: standard valence (T) extrapolation' },
    rangeKcal: [0.0, 35.3],
    physicsNote: {
      zh: '2 价电子体系（H₂, HLi, HNa, LiNa）严格为 0；其余最低 40 例为 0.0–1.8（23 例含 Li/Na）；最大仍为富氮体系',
      en: 'Exact 0 for 2-valence-electron H₂, HLi, HNa, LiNa; next lowest 40 span 0.0–1.8 (23 contain Li/Na); largest N-rich',
    },
  },
  {
    id: 'cv_ccsd',
    label: 'ΔCV (CCSD)',
    basisLow: 'cc-pwCVTZ (single-point)',
    basisHigh: 'all-electron minus frozen-core',
    alpha: null,
    ansatzNote: { zh: 'Peterson–Dunning 芯–价加权相关一致基组', en: 'Core-valence weighted cc-pwCVTZ' },
    rangeKcal: [-4.2, 7.9],
    physicsNote: {
      zh: '总 ΔCV（CCSD + (T)）分布于 −4.2 至 +7.9 kcal/mol：12% 为负、88% 为正；87.5% 负值体系含 Al 或 Si',
      en: 'Combined ΔCV spans −4.2 to +7.9 kcal/mol: 12% negative, 88% positive; 87.5% of negative ΔCV contain Al, Si, or both',
    },
  },
  {
    id: 'cv_t',
    label: 'ΔCV[(T)]',
    basisLow: 'cc-pwCVTZ (no f)',
    basisHigh: 'all-electron minus frozen-core',
    alpha: null,
    ansatzNote: { zh: '去掉 f 函数的 cc-pwCVTZ 基组计算内壳层 (T)', en: 'cc-pwCVTZ without f functions for inner-shell (T)' },
    rangeKcal: [-4.2, 7.9],
    physicsNote: {
      zh: '与 ΔCV(CCSD) 共同构成全电子关联修正；未计入标量相对论、自旋轨道与 DBOC（留作与实验对标时外加）',
      en: 'Pairs with ΔCV(CCSD) for all-electron CCSD(T)/CBS; scalar rel., spin-orbit, DBOC, and ZPVE are intentionally omitted',
    },
  },
]

// Page 5, Table 1 verbatim
export const TABLE1_QCSCHEMA_EXTRAS: ReadonlyArray<{
  key: string
  description: Record<Lang, string>
  unit: string
}> = [
  { key: 'graph:all', description: { zh: '全部原子的连接拓扑（邻接表）', en: 'Connectivity of all atoms' }, unit: 'list of indices (0-based)' },
  { key: 'graph:non-h', description: { zh: '全部非氢（重）原子的连接拓扑', en: 'Connectivity of all non-hydrogen atoms' }, unit: 'list of indices (0-based)' },
  { key: 'tae@{method}', description: { zh: '各电子结构方法下的总原子化能', en: 'Total atomization energy' }, unit: 'hartree' },
  { key: 'tae:frac[(T)]@{method}', description: { zh: '%TAE[(T)] 诊断比例（小数形式，非百分数）', en: '%TAE[(T)] as a fraction' }, unit: '1' },
  { key: 'singlet-triplet-gap-s0-t1@{method}', description: { zh: '垂直单重态–三重态能隙 S₀–T₁', en: 'Singlet–triplet gap S0–T1' }, unit: 'hartree' },
  { key: 'tae[{component}]@w1-f12', description: { zh: 'W1-F12 四大总原子化能分量（HF, ΔCCSD, Δ(T), ΔCV）', en: 'Component of the W1-F12 TAE' }, unit: 'hartree' },
]

// Page 5-6: Dataset comparisons
export interface DatasetComparisonRow {
  name: string
  size: string
  method: string
  maxHeavy: string
  elements: string
  scopeNote: Record<Lang, string>
  bondEnvNote: Record<Lang, string>
}

export const DATASET_COMPARISON_TABLE: readonly DatasetComparisonRow[] = [
  {
    name: 'MSR-ACC/TAE25',
    size: '73,040',
    method: 'W1-F12 (CCSD(T)/CBS)',
    maxHeavy: '≤ 5 (≤4 full, 5 sampled)',
    elements: 'H, Li–F, Na–Cl (15)',
    scopeNote: {
      zh: '闭壳层中性平衡态；45.1% 有机 / 54.9% 无机；99%/1% 脱漏划分',
      en: 'Closed-shell neutral minima; 45.1% org / 54.9% inorg; 99%/1% de-leaked',
    },
    bondEnvNote: {
      zh: '287k 非氢键；覆盖第 1/2 行除 F–F 外所有元素对；每元素 ~1000 局部环境（H/卤素 ~100）',
      en: '287k heavy bonds; all row 1–2 pairs except F–F; ~1000 1st-neighbor envs (~100 for H/X)',
    },
  },
  {
    name: 'W4-17',
    size: '~200',
    method: 'W4 (FCI/CBS)',
    maxHeavy: 'Small compounds',
    elements: 'H, B, C, N, O, F, Al, Si, P, S, Cl',
    scopeNote: {
      zh: '含强多参考体系，近实验精度（W4 vs ATcT MAD 0.065 kcal/mol）',
      en: 'Includes strong multireference species (W4 vs ATcT MAD 0.065 kcal/mol)',
    },
    bondEnvNote: {
      zh: '≤4 重原子闭壳层单参考仅 5 个未入 TAE25（B₂H₆, C₄H₄, H₂O₂, CH₃CHO, N₂H₄）',
      en: 'Only 5 closed-shell SR ≤4-heavy W4-17 molecules absent in TAE25',
    },
  },
  {
    name: 'GDB9-G4MP2 (QM9)',
    size: '~133k / ~134k',
    method: 'G4(MP2) (empirical HLC)',
    maxHeavy: '≤ 9',
    elements: 'H, C, N, O, F (5)',
    scopeNote: {
      zh: '聚焦药物类有机分子；G4(MP2) 依赖 G3/05 经验高阶修正 HLC',
      en: 'Drug-like organic focus; G4(MP2) relies on empirical HLC calibrated on G3/05',
    },
    bondEnvNote: {
      zh: '仅 6 种非氢键对（C–C, C–N, C–O, C–F, N–N, N–O）；在 HCNOF 空间局域环境仅及 TAE25 的 1/3–1/2',
      en: 'Only 6 heavy bond pairs (C–C/N/O/F, N–N/O); 2–3× fewer 1st-neighbor envs than TAE25 HCNOF',
    },
  },
  {
    name: 'VQM24/DMC',
    size: '~10k–11k (of 836k)',
    method: 'Single-det Slater–Jastrow DMC',
    maxHeavy: '≤ 4 (DMC subset)',
    elements: 'H, C, N, O, F, Si, P, S, Cl, Br',
    scopeNote: {
      zh: '省略第 1、2、13 族（Li, Na, Be, Mg, B, Al），补充了 Br；G1 上 DMC MAE ~3 kcal/mol',
      en: 'Omits groups 1, 2, 13 (Li, Na, Be, Mg, B, Al) and adds Br; DMC MAE ~3 kcal/mol on G1',
    },
    bondEnvNote: {
      zh: '剔除 1/2/13 族后，TAE25 局部环境数降约半个数量级并与 VQM24/DMC 分布高度一致',
      en: 'Excluding groups 1/2/13 makes TAE25 local environment counts closely match VQM24/DMC',
    },
  },
]

// Page 7: 5 W4-17 missing molecules (<=4 heavy, closed-shell, single-reference)
export const W417_MISSING_MOLECULES: ReadonlyArray<{
  formula: string
  name: Record<Lang, string>
  reasonCategory: Record<Lang, string>
  detail: Record<Lang, string>
}> = [
  {
    formula: 'B₂H₆',
    name: { zh: '乙硼烷 (Diborane)', en: 'Diborane (B₂H₆)' },
    reasonCategory: { zh: '图构造拓扑限制', en: 'Graph construction limitation' },
    detail: {
      zh: '含 3 中心 2 电子氢桥键（B–H–B），标准双原子共享键 SMILES 枚举无法构造该非常规桥键图',
      en: 'Unique 3-center 2-electron bridging hydrogen bonds cannot be constructed by standard pairwise molecular graph rules',
    },
  },
  {
    formula: 'C₄H₄',
    name: { zh: '环丁二烯 (Cyclobutadiene)', en: 'Cyclobutadiene (C₄H₄)' },
    reasonCategory: { zh: '化学不稳定性 / 多参考', en: 'Instability / isomer competition' },
    detail: {
      zh: '原文指出可能因自身不稳定（且具反芳香性），虽然结构生成确实找到了约 24 个 C₄H₄ 其他同分异构体',
      en: 'Likely omitted due to electronic/structural instability, even though two dozen other C₄H₄ isomers were found',
    },
  },
  {
    formula: 'H₂O₂',
    name: { zh: '过氧化氢 (Hydrogen peroxide)', en: 'Hydrogen peroxide (H₂O₂)' },
    reasonCategory: { zh: '优化落入鞍点（虚频）', en: 'Saddle point in 3D refinement' },
    detail: {
      zh: '分子图成功生成，但在 B3LYP-D3(BJ)/def2-TZVPP 构型优化与谐频检验中落入平面/对称鞍点而被过滤',
      en: 'Molecular graph was generated, but 3D optimization converged to a saddle point rather than a true minimum and was filtered out',
    },
  },
  {
    formula: 'CH₃CHO',
    name: { zh: '乙醛 (Acetaldehyde)', en: 'Acetaldehyde (CH₃CHO)' },
    reasonCategory: { zh: '优化落入鞍点（虚频）', en: 'Saddle point in 3D refinement' },
    detail: {
      zh: '图成功生成，但优化构型出现非全实谐频（鞍点，如甲基旋转过渡态或对称性未破缺），被平衡态校验剔除',
      en: 'Graph was generated, but 3D structure optimization yielded an imaginary harmonic frequency (saddle point) and was filtered out',
    },
  },
  {
    formula: 'N₂H₄',
    name: { zh: '肼 (Hydrazine)', en: 'Hydrazine (N₂H₄)' },
    reasonCategory: { zh: '优化落入鞍点（虚频）', en: 'Saddle point in 3D refinement' },
    detail: {
      zh: '图成功生成，但优化落入一阶鞍点而非局部极小值而被全实频条件过滤',
      en: 'Graph was generated, but 3D refinement landed on a saddle point rather than an equilibrium minimum',
    },
  },
]

// Page 9, Fig. 6 inset Gaussian fits & evaluated functionals
export interface Fig6GaussianFit {
  method: string
  rung: 'Double Hybrid' | 'Hybrid' | 'meta-GGA'
  mu: number
  sigma: number
  color: string
  note: Record<Lang, string>
}

export const FIG6_GAUSSIAN_FITS: readonly Fig6GaussianFit[] = [
  {
    method: 'ωB97X(2)/def2-QZVP',
    rung: 'Double Hybrid',
    mu: 1.5,
    sigma: 2.8,
    color: '#64748b',
    note: {
      zh: '双杂化泛函整体最窄，轻度正偏（μ = +1.5 kcal/mol），分布高度贴近高斯形状',
      en: 'Narrowest among the three Fig. 6 insets with slight positive bias (μ = +1.5 kcal/mol)',
    },
  },
  {
    method: 'ωB97M-V/def2-QZVP',
    rung: 'Hybrid',
    mu: -2.8,
    sigma: 4.4,
    color: '#7c3aed',
    note: {
      zh: '顶级范围分离杂化泛函呈现轻度负系统偏差（低估 TAE）与中等展宽（σ = 4.4）',
      en: 'Leading range-separated hybrid exhibits slight underbinding bias (μ = −2.8) and σ = 4.4 kcal/mol',
    },
  },
  {
    method: 'B97M-V/def2-QZVP',
    rung: 'meta-GGA',
    mu: -9.7,
    sigma: 6.3,
    color: '#d97706',
    note: {
      zh: '半局域 meta-GGA 显著系统低估原子化能（μ = −9.7 kcal/mol），仅极小尾部落在 ±1 kcal/mol 窗口内',
      en: 'Semi-local meta-GGA shows strong systematic bias (μ = −9.7 kcal/mol) and broader σ = 6.3 spread',
    },
  },
]

export const EVALUATED_FUNCTIONALS_LIST: ReadonlyArray<{
  rung: Record<Lang, string>
  methods: string
  basisInfo: Record<Lang, string>
}> = [
  {
    rung: { zh: '半经验方法', en: 'Semi-empirical' },
    methods: 'GFN1-xTB, GFN2-xTB',
    basisInfo: { zh: '极小价基紧束缚模型', en: 'Minimal valence tight-binding' },
  },
  {
    rung: { zh: '复合小基组 DFT ("3c")', en: 'Composite DFT ("3c")' },
    methods: 'PBEh-3c, B97-3c, r²SCAN-3c',
    basisInfo: { zh: '内置几何/gCP/D3-D4 校正基组', en: 'Fixed composite basis sets' },
  },
  {
    rung: { zh: '半局域 meta-GGA', en: 'Semi-local meta-GGA' },
    methods: 'r²SCAN-D3(BJ), B97M-V',
    basisInfo: { zh: 'def2-SVP / def2-TZVP / def2-QZVP', en: 'def2-SVP / def2-TZVP / def2-QZVP' },
  },
  {
    rung: { zh: '（范围分离）杂化泛函', en: '(Range-separated) Hybrids' },
    methods: 'B3LYP-D3(BJ), M06-2X-D3(0), ωB97X-V, ωB97M-V',
    basisInfo: { zh: 'def2-SVP / def2-TZVP / def2-QZVP', en: 'def2-SVP / def2-TZVP / def2-QZVP' },
  },
  {
    rung: { zh: '双杂化泛函', en: 'Double Hybrids' },
    methods: 'revDSD-PBEP86-D3(BJ), ωB97X-2 (Fig. 6: ωB97X(2))',
    basisInfo: { zh: 'def2-SVP / def2-TZVP / def2-QZVP', en: 'def2-SVP / def2-TZVP / def2-QZVP' },
  },
]

export const DISTRIBUTION_STATS = {
  totalMolecules: 73040,
  totalAtomsMin: 2,
  totalAtomsMax: 17,
  heavyAtomsMin: 0,
  heavyAtomsMax: 5,
  hydrogenPresencePct: 97.6,
  organicPct: 45.1,
  inorganicPct: 54.9,
  mixedPeriod23Pct: 75,
  purePeriod2Pct: 17,
  purePeriod3Pct: 8,
  shapeLinearPct: 0.6,
  shapePlanarPct: 15.2,
  shapeBlobPct: 84.3,
  heavyBondsApprox: 287000,
  outlierHHCount: 1,
  outlierHHalogenCount: 20,
  outlierClHalogenCount: 7,
  outlierFFCount: 0,
  negativeCvPct: 12,
  positiveCvPct: 88,
  negativeCvAlSiPct: 87.5,
  s0t1FilteredPct: 5,
  taeTFilteredPct: 5,
  gptTrainCountApprox: 6_000_000,
  gptSampleCountApprox: 1_500_000,
  gptNoveltyRatePct: 85,
  gptShareIn5HeavyPct: 20,
  w1f12VsW411Mad: 0.51,
  w1f12VsW411Rmsd: 0.74,
  w1f12VsW411NoPostMad: 0.32,
  w1f12VsW411NoPostRmsd: 0.65,
  w4VsAtctMad: 0.065,
  w4VsAtctRmsd: 0.085,
} as const
