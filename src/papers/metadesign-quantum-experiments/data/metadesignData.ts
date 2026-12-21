import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const METADESIGN_DOI = '10.1038/s42256-025-01153-0'
export const METADESIGN_ARXIV = '2406.02470'
export const METADESIGN_GITHUB = 'https://github.com/artificial-scientist-lab/metadesign'
export const METADESIGN_ZENODO_CODE = 'https://doi.org/10.5281/zenodo.17287889'
export const METADESIGN_ZENODO_DATA = 'https://doi.org/10.5281/zenodo.14899993'

export const METADESIGN_META: PaperCatalogItem = {
  slug: 'metadesign-quantum-experiments',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'NMI',
  date: '2026-02-19',
  addedAt: '2026-12-21T22:47:00Z',
  venue: 'Nature Machine Intelligence 8, 148–157',
  license: 'CC BY 4.0',
  doi: METADESIGN_DOI,
  doiUrl: `https://doi.org/${METADESIGN_DOI}`,
  title: {
    zh: '让语言模型写代码“元设计”整族量子实验',
    en: 'Meta-designing quantum experiments with language models',
  },
  originalTitle: 'Meta-designing quantum experiments with language models',
  authors: 'Sören Arlt, Haonan Duan, Felix Li, Sang Michael Xie, Yuhuai Wu & Mario Krenn',
  affiliation: {
    zh: '图宾根大学、马克斯·普朗克光学科学研究所、多伦多大学 / Vector 研究所、UC Berkeley、斯坦福大学、xAI',
    en: 'University of Tübingen, MPI for the Science of Light, Univ. of Toronto / Vector Institute, UC Berkeley, Stanford University & xAI',
  },
  summary: {
    zh: '传统 AI 只能针对单个目标量子态搜出一个难以推广的黑盒装置。作者利用正向模拟远易反向设计的算力不对称性，合成 5,600 万条「前三个量子态 → 参数化 Python 代码」样本，从零训练 1.33 亿参数 Transformer 输出可解释的元解。它在 20 类目标态中完美外推 6 类——除重现 GHZ、W 与 2d/3d-Bell 外，还首次发现光子系统中的通用 Spin-1/2 阻塞态与 Majumdar–Ghosh 链构造方法，并成功迁移至量子电路与图态设计。',
    en: 'Conventional AI finds isolated, hard-to-interpret setups for one target quantum state at a time. Exploiting the asymmetry between easy forward simulation and hard inverse design, the authors synthesize 56 million (first three states → parameterized Python code) pairs and train a 133M-parameter encoder–decoder Transformer from scratch to output readable meta-solutions. It extrapolates perfectly on 6 of 20 target classes—rediscovering GHZ, W, and 2d/3d-Bell while uncovering previously unknown photonic constructions for general spin-1/2 blockade states and Majumdar–Ghosh chains—and transfers to quantum circuits and graph states.',
  },
  highlights: {
    zh: [
      '实时 PyTheus 完美匹配模拟核验 Spin-½、Majumdar–Ghosh、GHZ（含 Fig. 1 笔误切换）与 Dyck 1 外推失效（10/14）',
      '可交互量子电路态矢量与 CZ 图态模拟器，逐门复现 Fig. 5 的 GHZ / AKLT / MG 电路与 Linear / Ring / Star 图态',
      'SI Eq. (4) 算力爆炸曲线、51-token 词表实时分词器、QLoRA 显存账本与 7 条审稿级数据核查批注',
    ],
    en: [
      'Live PyTheus-style perfect-matching simulator verifying Spin-1/2, Majumdar–Ghosh, GHZ (with Fig. 1 loop-color audit), and Dyck 1 failure (10/14)',
      'Interactive quantum circuit statevector and CZ graph-state simulators reproducing Fig. 5 GHZ/AKLT/MG circuits and Linear/Ring/Star graphs',
      'SI Eq. (4) FLOP scaling curve, live 51-token greedy tokenizer, QLoRA memory audit, and 7 referee-grade provenance notes',
    ],
  },
  metrics: [
    { value: { zh: '5,600 万', en: '56M' }, label: { zh: '合成训练样本 (≈5万 CPU·h)', en: 'Synthetic samples (~50k CPU h)' } },
    { value: { zh: '1.33 亿', en: '133M' }, label: { zh: '从零训练 Seq2Seq 参数', en: 'From-scratch Seq2Seq params' } },
    { value: { zh: '6 / 20', en: '6 / 20' }, label: { zh: '完美外推（2 项首次发现）', en: 'Exact extrapolations (2 novel)' } },
    { value: { zh: '2 × 10¹⁹', en: '2 × 10¹⁹' }, label: { zh: '20 粒子 qutrit 单次 Loss FLOPs', en: 'FLOPs per 20-qutrit loss eval' } },
  ],
}

export const METADESIGN_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览与核心思想', en: 'Overview' } },
  { id: 'cost', label: { zh: '算力爆炸与保真度', en: 'Scaling & fidelity' } },
  { id: 'pipeline', label: { zh: '合成数据与模型', en: 'Data & Transformer' } },
  { id: 'optics-lab', label: { zh: '量子光学元设计台', en: 'Optics meta-lab' } },
  { id: 'circuits-lab', label: { zh: '电路与图态实验室', en: 'Circuits & graphs' } },
  { id: 'results', label: { zh: '20 类目标态总览', en: '20-class benchmark' } },
  { id: 'audit', label: { zh: '审稿核查与局限', en: 'Audit & limits' } },
]

export const METADESIGN_BIBTEX = `@article{Arlt2026metadesign,
  author  = {Arlt, S{\\"o}ren and Duan, Haonan and Li, Felix and Xie, Sang Michael and Wu, Yuhuai and Krenn, Mario},
  title   = {Meta-designing quantum experiments with language models},
  journal = {Nature Machine Intelligence},
  volume  = {8},
  pages   = {148--157},
  year    = {2026},
  month   = feb,
  doi     = {10.1038/s42256-025-01153-0},
  url     = {https://doi.org/10.1038/s42256-025-01153-0}
}`

/** Exact 51-token shared vocabulary from SI Section 2.1 and GitHub data_main/tok.json */
export const MAIN_VOCAB: Readonly<Record<string, number>> = {
  '<PAD>': 0,
  '<SOS>': 1,
  '<EOS>': 2,
  '0': 3,
  '1': 4,
  '2': 5,
  '3': 6,
  '4': 7,
  '5': 8,
  '6': 9,
  '7': 10,
  '8': 11,
  '9': 12,
  ax: 13,
  bx: 14,
  cx: 15,
  dx: 16,
  ex: 17,
  fx: 18,
  gx: 19,
  hx: 20,
  ay: 21,
  by: 22,
  cy: 23,
  dy: 24,
  ey: 25,
  fy: 26,
  gy: 27,
  hy: 28,
  az: 29,
  bz: 30,
  cz: 31,
  dz: 32,
  ez: 33,
  fz: 34,
  gz: 35,
  hz: 36,
  '[': 37,
  ']': 38,
  '|': 39,
  '+': 40,
  '-': 41,
  '*': 42,
  'for ii in range(N):': 43,
  '\n': 44,
  '    ': 45,
  'e(': 46,
  ')': 47,
  ',': 48,
  N: 49,
  ii: 50,
}

export const HYPERPARAM_AXES = [
  {
    key: 'length',
    zh: '代码长度 (n₀, n₁)',
    en: 'Code length (n₀, n₁)',
    a: { zh: 'Short: 4≤n₀≤8, 2≤n₁≤6', en: 'Short: 4≤n₀≤8, 2≤n₁≤6' },
    b: { zh: 'Long: 4≤n₀≤12, 2≤n₁≤12', en: 'Long: 4≤n₀≤12, 2≤n₁≤12' },
  },
  {
    key: 'degree',
    zh: '图最小度数',
    en: 'Minimum graph degree',
    a: { zh: 'DEG1: 每探测器 ≥1 源', en: 'DEG1: ≥1 source/detector' },
    b: { zh: 'DEG2: 每探测器 ≥2 源', en: 'DEG2: ≥2 sources/detector' },
  },
  {
    key: 'dim',
    zh: '模式维度',
    en: 'Mode dimensionality',
    a: { zh: 'DIM2: 2 模式 (qubit)', en: 'DIM2: 2 modes (qubits)' },
    b: { zh: 'DIM3: 3 模式 (qutrit)', en: 'DIM3: 3 modes (qutrits)' },
  },
  {
    key: 'weight',
    zh: '权重 / 相位',
    en: 'Edge weights / phases',
    a: { zh: 'UNWEIGHTED: 仅 +1', en: 'UNWEIGHTED: +1 only' },
    b: { zh: 'WEIGHTED: {−1, +1}', en: 'WEIGHTED: {−1, +1}' },
  },
  {
    key: 'terms',
    zh: '态项数上限 (N=0,1,2)',
    en: 'Max state terms (N=0,1,2)',
    a: { zh: 'Short: 6, 6, 6 项', en: 'Short: 6, 6, 6 terms' },
    b: { zh: 'Long: 8, 16, 32 项', en: 'Long: 8, 16, 32 terms' },
  },
] as const

export interface MainTargetRow {
  id: string
  name: string
  group: 'solved' | 'unexpected' | 'partial2' | 'partial1'
  correctStates: number | 'inf'
  known: boolean
  dim: 2 | 3
  ancillaNote?: { zh: string; en: string }
  sample4p: string
  physicalNote: { zh: string; en: string }
}

/** Complete 20 main-task quantum state classes verified against SI Tables 3–5 (pp. 9–11). */
export const MAIN_TARGET_CLASSES: readonly MainTargetRow[] = [
  {
    id: 'spin-half',
    name: 'Spin 1/2',
    group: 'solved',
    correctStates: 'inf',
    known: false,
    dim: 2,
    ancillaNote: { zh: '含 1/2/3 个 x 辅助光子', en: '1/2/3 trailing x ancillas' },
    sample4p: '+1[xxxx] +1[xxyx] +1[xyxx] +1[yxxx] +1[yxyx]',
    physicalNote: { zh: 'Rydberg 阻塞态（无相邻自旋向上），项数为斐波那契数 5, 8, 13, 21…', en: 'Rydberg-blockade motif (no adjacent 1s); Fibonacci term counts 5, 8, 13, 21…' },
  },
  {
    id: 'mg',
    name: 'Majumdar–Ghosh',
    group: 'solved',
    correctStates: 'inf',
    known: false,
    dim: 2,
    sample4p: '-1[xxyy] +2[xyxy] -1[xyyx] -1[yxxy] +2[yxyx] -1[yyxx]',
    physicalNote: { zh: '一维周期自旋-1/2 海森堡链（J₂ = J₁/2）基态，MPS 迹表示。', en: '1D periodic spin-1/2 Heisenberg chain (J₂ = J₁/2) ground state via MPS trace.' },
  },
  {
    id: 'bell-2d',
    name: 'Bell pairs 2d',
    group: 'solved',
    correctStates: 'inf',
    known: true,
    dim: 2,
    sample4p: '+1[xxxx] +1[xxyy] +1[yyxx] +1[yyyy]',
    physicalNote: { zh: 'N+2 对二维贝尔态直积。', en: 'Tensor product of N+2 qubit Bell pairs.' },
  },
  {
    id: 'bell-3d',
    name: 'Bell pairs 3d',
    group: 'solved',
    correctStates: 'inf',
    known: true,
    dim: 3,
    ancillaNote: { zh: '含 2 个 x 辅助光子', en: '2 trailing x ancillas' },
    sample4p: '+1[xxxx] +1[yyxx] +1[zzxx]',
    physicalNote: { zh: '三维高维贝尔对直积（主表 N=0 为 3 项，SI Table 3 逐字）。', en: 'Product of qutrit Bell pairs (SI Table 3 verbatim, 3 terms at 4p).' },
  },
  {
    id: 'ghz',
    name: 'GHZ',
    group: 'solved',
    correctStates: 'inf',
    known: true,
    dim: 2,
    sample4p: '+1[xxxx] +1[yyyy]',
    physicalNote: { zh: '经典全 0 加全 1 纠缠态；论文 Fig. 1 演示案例。', en: 'Canonical all-0 plus all-1 entanglement; Fig. 1 showcase.' },
  },
  {
    id: 'w',
    name: 'W',
    group: 'solved',
    correctStates: 'inf',
    known: true,
    dim: 2,
    sample4p: '+1[xxxy] +1[xxyx] +1[xyxx] +1[yxxx]',
    physicalNote: { zh: '单激发均匀叠加态，对单光子丢失具鲁棒性。', en: 'Single-excitation uniform superposition; robust to single-photon loss.' },
  },
  {
    id: 'ghz-w',
    name: 'GHZ × W',
    group: 'unexpected',
    correctStates: 3,
    known: false,
    dim: 2,
    sample4p: '+1[xxxy] +1[xxyx] +1[yyxy] +1[yyyx]',
    physicalNote: { zh: '前 3 态匹配（N=0,1,2），N≥3 发生偏离。', en: 'Matches N=0,1,2 exactly; diverges for N≥3.' },
  },
  {
    id: 'w-w',
    name: 'W × W',
    group: 'unexpected',
    correctStates: 3,
    known: false,
    dim: 2,
    sample4p: '+1[xyxy] +1[xyyx] +1[yxxy] +1[yxyx]',
    physicalNote: { zh: '双 W 态直积；前 3 态匹配，N≥3 偏离。', en: 'Product of two W states; matches N=0,1,2, diverges at N≥3.' },
  },
  {
    id: 'dicke-2',
    name: 'Dicke 2',
    group: 'unexpected',
    correctStates: 3,
    known: false,
    dim: 3,
    ancillaNote: { zh: '4p/6p/8p 分别含 1/2/3 个 x', en: 'Trailing x ancillas' },
    sample4p: '+1[xzzx] +1[zxzx] +1[zzxx]',
    physicalNote: { zh: '含 2 个 z 激发的对称态；前 3 态匹配。', en: '2-excitation symmetric state (mode z); matches N=0,1,2.' },
  },
  {
    id: 'ghz-ghz',
    name: 'GHZ × GHZ',
    group: 'unexpected',
    correctStates: 3,
    known: false,
    dim: 2,
    sample4p: '+1[xxxx] +1[xxyy] +1[yyxx] +1[yyyy]',
    physicalNote: { zh: '双 GHZ 直积；前 3 态匹配（光学主任务），电路任务中已完全解出。', en: 'Product of two GHZ states; matches N=0,1,2 in optics (solved in circuits).' },
  },
  {
    id: 'dyck-2',
    name: 'Dyck 2',
    group: 'unexpected',
    correctStates: 3,
    known: false,
    dim: 3,
    sample4p: '+1[yyzz] +1[yzyz]',
    physicalNote: { zh: '无辅助光子 Dyck 括号词态；项数为卡特兰数 2, 5, 14…', en: 'Full-length Dyck word state; Catalan counts 2, 5, 14…' },
  },
  {
    id: 'dyck-1',
    name: 'Dyck 1',
    group: 'unexpected',
    correctStates: 3,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 2 个 x 辅助光子', en: '2 trailing x ancillas' },
    sample4p: '+1[yzxx]',
    physicalNote: { zh: 'Fig. 4 下行失效案例：N=3 实算仅 10/14 项（F=0.7143）。', en: 'Fig. 4 bottom failure case: 10/14 kets at N=3 (F=0.7143).' },
  },
  {
    id: 'dicke-1',
    name: 'Dicke 1',
    group: 'partial2',
    correctStates: 2,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 2 个 x 辅助光子', en: '2 trailing x ancillas' },
    sample4p: '+1[xzxx] +1[zxxx]',
    physicalNote: { zh: '仅前 2 态匹配（N=0,1）。', en: 'Matches first 2 states (N=0,1).' },
  },
  {
    id: 'dicke-5',
    name: 'Dicke 5',
    group: 'partial2',
    correctStates: 2,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 1/2/3 个 x 辅助光子', en: '1/2/3 trailing x ancillas' },
    sample4p: '+1[zzzx]',
    physicalNote: { zh: '含 3 个 z 激发的对称态（SI Table 4）；仅前 2 态匹配。', en: '3-excitation symmetric state (SI Table 4); matches N=0,1.' },
  },
  {
    id: 'aklt',
    name: 'AKLT',
    group: 'partial2',
    correctStates: 2,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 2/3/4 个 x 辅助光子', en: 'Trailing x ancillas' },
    sample4p: '-1[xzxx] +1[yyxx] -1[zxxx]',
    physicalNote: { zh: '自旋-1 qutrit 链 MPS 态；光学任务匹配 N=0,1。', en: 'Spin-1 qutrit MPS chain; matches N=0,1 in optics.' },
  },
  {
    id: 'motzkin-small',
    name: 'Motzkin small',
    group: 'partial2',
    correctStates: 2,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 2/3/4 个 x 辅助光子', en: 'Trailing x ancillas' },
    sample4p: '+1[xyxx] +1[zzxx]',
    physicalNote: { zh: '较短 Motzkin 路径词态；匹配 N=0,1。', en: 'Shorter Motzkin path state; matches N=0,1.' },
  },
  {
    id: 'dicke-3',
    name: 'Dicke 3',
    group: 'partial1',
    correctStates: 1,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 1/2/3 个 x 辅助光子', en: '1/2/3 trailing x ancillas' },
    sample4p: '+1[xyzx] +1[xzyx] +1[yxzx] +1[yzxx] +1[zxyx] +1[zyxx]',
    physicalNote: { zh: '单 y + 单 z 三模式 Dicke 态；仅 N=0 匹配。', en: 'Single-y, single-z 3-mode Dicke state; N=0 only.' },
  },
  {
    id: 'dicke-4',
    name: 'Dicke 4',
    group: 'partial1',
    correctStates: 1,
    known: false,
    dim: 2,
    sample4p: '+1[xxyy] +1[xyxy] +1[xyyx] +1[yxxy] +1[yxyx] +1[yyxx]',
    physicalNote: { zh: '半激发二维 Dicke 态（N+2 选 2）；仅 N=0 匹配。', en: '2-excitation qubit Dicke state; N=0 only.' },
  },
  {
    id: 'ghz3d-ghz3d',
    name: 'GHZ 3d × GHZ 3d',
    group: 'partial1',
    correctStates: 1,
    known: false,
    dim: 3,
    sample4p: '+1[xxxx] +1[xxyy] +1[xxzz] +1[yyxx] +1[yyyy] +1[yyzz] +1[zzxx] +1[zzyy] +1[zzzz]',
    physicalNote: { zh: '正文核实：6 粒子无额外辅助光子时物理上不可实现！', en: 'Verified unachievable at 6 particles without extra ancilla photons!' },
  },
  {
    id: 'motzkin',
    name: 'Motzkin',
    group: 'partial1',
    correctStates: 1,
    known: false,
    dim: 3,
    ancillaNote: { zh: '含 1/2/3 个 x 辅助光子', en: '1/2/3 trailing x ancillas' },
    sample4p: '+1[xyzx] +1[xzyx] +1[zxyx] +1[zzzx]',
    physicalNote: { zh: '完整 Motzkin 路径词态；仅 N=0 匹配。', en: 'Full Motzkin path state; N=0 only.' },
  },
]

/** Summary of the 14 quantum-circuit target classes (SI Tables 6–7, pp. 12–13). */
export const CIRCUIT_TARGET_CLASSES = [
  { name: 'GHZ', correctStates: 'inf', known: true },
  { name: 'GHZ × GHZ', correctStates: 'inf', known: true },
  { name: 'Bell pairs 2d', correctStates: 'inf', known: true },
  { name: 'Majumdar–Ghosh', correctStates: 'inf', known: false },
  { name: 'AKLT', correctStates: 'inf', known: false },
  { name: 'Dicke 1', correctStates: 2, known: false },
  { name: 'GHZ × W', correctStates: 2, known: false },
  { name: 'W × W', correctStates: 2, known: false },
  { name: 'Dyck 2', correctStates: 2, known: false },
  { name: 'Dyck 1', correctStates: 2, known: false },
  { name: 'W', correctStates: 1, known: true },
  { name: 'Dicke 4', correctStates: 1, known: false },
  { name: 'Dicke 2', correctStates: 1, known: false },
  { name: 'Spin 1/2', correctStates: 0, known: false },
] as const

export const GRAPH_TARGET_CLASSES = [
  { name: 'Linear', correctStates: 'inf', note: { zh: '路径图 0–1–…–(2NN+1)', en: 'Path graph 0–1–…–(2NN+1)' } },
  { name: 'Ring', correctStates: 'inf', note: { zh: 'NN=0 时双边抵消成空图，NN≥1 成环', en: 'Cancels to empty graph at NN=0; cycle for NN≥1' } },
  { name: 'Star', correctStates: 'inf', note: { zh: '以量子比特 0 为中心连向其余全部节点', en: 'Hub qubit 0 linked to every other qubit' } },
] as const

export interface AuditNote {
  id: string
  tag: 'erratum' | 'arithmetic' | 'si-anomaly' | 'insight'
  title: { zh: string; en: string }
  detail: { zh: string; en: string }
}

export const AUDIT_NOTES: readonly AuditNote[] = [
  {
    id: 'fig1-ghz-colors',
    tag: 'erratum',
    title: { zh: 'Fig. 1 印刷 GHZ 循环边色号笔误', en: 'Fig. 1 printed GHZ loop-color typo' },
    detail: {
      zh: '按 Fig. 1 原图逐字执行循环 C(1+2*ii,2+2*ii,0,0,1) 与 C(2+2*ii,3+2*ii,1,1,1)，N=0 时输出 +1[xxxx]+1[yyyy]（F=1），但 N=1 时因与外框 C(0,1,0,0,1) 撞色而输出 +1[xxyyxx]+1[yxxyyy]（相对 GHZ 的 F=0，仅相差中间两光子的局域 X 翻转）。将循环两行边色号对调为 (1,1) 与 (0,0) 后，任意 N 均精确 F=1.000。',
      en: 'Executing Fig. 1 verbatim gives +1[xxxx]+1[yyyy] (F=1) at N=0, but +1[xxyyxx]+1[yxxyyy] (F=0 vs GHZ, differing by local X flips on inner qubits) at N=1 because (0,0) collides with C(0,1,0,0,1). Swapping the loop edge colors to (1,1) and (0,0) restores exact F=1.000 for all N.',
    },
  },
  {
    id: 'epochs-arithmetic',
    tag: 'arithmetic',
    title: { zh: '训练步数与 epoch 算术核查', en: 'Training steps vs epoch count arithmetic' },
    detail: {
      zh: '正文 p. 3 报告 750,000 steps、batch size = 256 约等于 56M 样本的 2.5 个 epochs；但按字面计算 750,000 × 256 / 56,000,000 ≈ 3.43 epochs。对照官方仓库 ckpt_main/config.py，其中记录 max_iters = 500,000、单卡 batch_size = 64（4×A100 总 batch = 256），500,000 × 256 / 56M ≈ 2.29 epochs，推断正文 2.5 可能沿用了较早配置或存在训练集划分。',
      en: 'Main text (p. 3) quotes 750,000 steps at batch 256 as "~2.5 epochs on 56M samples", whereas 750,000 × 256 / 56,000,000 = 3.43 epochs. The official ckpt_main/config.py instead lists max_iters = 500,000 and per-GPU batch_size = 64 (4×A100 = 256), which is 2.29 epochs.',
    },
  },
  {
    id: 'flop-rounding',
    tag: 'arithmetic',
    title: { zh: 'Fig. 1 右侧 4×10² 与 SI Eq. (4) 486 的差异', en: 'Fig. 1 "4 × 10²" vs SI Eq. (4) 486' },
    detail: {
      zh: 'k=3、N=4 时，近似式 k^N · (N/2) · (N−1)!! = 81 × 2 × 3 = 486；若按 SI 同页扣除每个振幅少一次加法的 −1，精确操作数为 81 × (2×3 − 1) = 405，恰好四舍五入为 Fig. 1 标注的 4×10²。N=6, 8, 20 时两者均一致圆整至 3×10⁴、3×10⁶、2×10¹⁹。',
      en: 'At k=3, N=4, the approximate formula k^N·(N/2)·(N−1)!! yields 486, whereas subtracting the −1 addition per amplitude gives 81×(6−1) = 405, matching Fig. 1’s "4 × 10²". At N=6, 8, and 20 both expressions round to 3×10⁴, 3×10⁶, and 2×10¹⁹.',
    },
  },
  {
    id: 'si-table7-aklt-mg',
    tag: 'si-anomaly',
    title: { zh: 'SI Table 7 中电路版 AKLT 与 MG 态串完全相同', en: 'Identical AKLT and MG strings in SI Table 7' },
    detail: {
      zh: '量子电路任务仅允许 2 能级量子比特（无自旋-1 qutrit）。SI Table 7 中 Majumdar–Ghosh 与 AKLT 列出了逐字相同的二聚化单态直积 (|XY⟩−|YX⟩)^⊗(NN+1)，而主任务（SI Tables 3–4）中 MG 是 3 维 MPS 迹得到的周期海森堡链基态，AKLT 是含 z 模式的自旋-1 态。两者不能混同为同一物理态。',
      en: 'Because the circuit task only uses qubits, SI Table 7 lists the identical dimerized singlet product (|XY⟩−|YX⟩)^⊗(NN+1) for both Majumdar–Ghosh and AKLT. In the main optical task (SI Tables 3–4), MG is the 1D periodic spin-1/2 Heisenberg ground state and AKLT is a spin-1 qutrit chain.',
    },
  },
  {
    id: 'dyck1-anatomy',
    tag: 'insight',
    title: { zh: 'Dyck 1（Fig. 4）外推失效的精确解剖', en: 'Exact anatomy of Dyck 1 failure (Fig. 4)' },
    detail: {
      zh: '本页实算复现了 Fig. 4 下行代码：N=0,1,2 精确给出 C₁=1、C₂=2、C₃=5 项（F=1.000）；N=3 仅产生 10/14 项（F=5/7≈0.7143，与 Fig. 3 蓝点吻合），N=4 仅产生 24/42 项（F=4/7≈0.5714），且没有任何多余非法项。缺失项恰为 yyyyzzzzxx、yyyzyzzzxx、yyzyyzzzxx、yzyyyzzzxx 等深度 ≥3 的特定子集。',
      en: 'Simulating Fig. 4’s bottom code reproduces exact Catalan sets for N=0,1,2 (1/1, 2/2, 5/5; F=1.000), then drops to 10/14 (F=5/7≈0.7143, matching Fig. 3) at N=3 and 24/42 (F=4/7≈0.5714) at N=4 with zero spurious terms—missing yyyyzzzzxx, yyyzyzzzxx, yyzyyzzzxx, and yzyyyzzzxx.',
    },
  },
  {
    id: 'param-count-audit',
    tag: 'arithmetic',
    title: { zh: 'Transformer 参数量与 Ring NN=0 核验', en: 'Transformer parameter count & Ring NN=0 check' },
    detail: {
      zh: '按正文 n_emb=512, n_layer=18, n_head=8, V=51, T=640 独立核算编码器-解码器参数量为 132.90M（无偏置）/ 133.14M（含偏置），与“≈133M”吻合；附加任务 12 层为 88.82M（图态 T_src=1792 为 89.41M），与“89M”吻合。另外 Fig. 5b 的 Ring 在 NN=0 时 6 次作用 qCZ(1,0) 抵消成空图（与 SI Table 8 一致）。',
      en: 'Independent parameter count for n_emb=512, n_layer=18, n_head=8, V=51, T=640 yields 132.90M (bias=False) / 133.14M (bias=True), matching "~133M"; the 12-layer auxiliary models total 88.82M–89.41M, matching "89M". In Fig. 5b, Ring cancels six qCZ(1,0) calls to 0 edges at NN=0, matching SI Table 8.',
    },
  },
  {
    id: 'pdf-token-tags',
    tag: 'si-anomaly',
    title: { zh: 'PDF 正文第 3 页尖括号特殊 token 排版缺失', en: 'Missing angle-bracket tokens in PDF p. 3 prose' },
    detail: {
      zh: 'Nature PDF 第 3 页正文中“and are the start-of-sequence and end-of-sequence tokens, respectively, and is a separation token”漏印了 <SOS>、<EOS> 与分隔符（主任务 SI Section 2.1 用 |，电路/图态 SI Section 2.2 用 <SEP>）。本页分词器严格遵循官方仓库 data_main/tok.json。',
      en: 'Typesetting in Nature PDF p. 3 dropped the angle-bracketed <SOS>, <EOS>, and separator glyphs ("|" in main task SI 2.1; "<SEP>" in circuit/graph tasks SI 2.2). Our tokenizer matches the official data_main/tok.json verbatim.',
    },
  },
]
