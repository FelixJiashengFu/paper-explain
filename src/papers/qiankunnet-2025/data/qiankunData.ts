import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const QIANKUN_DOI = '10.1038/s41467-025-63219-2'
export const QIANKUN_FIGSHARE = 'https://doi.org/10.6084/m9.figshare.29483243'

export const QIANKUN_META: PaperCatalogItem = {
  slug: 'qiankunnet-2025',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'NComm',
  date: '2025-09-29',
  addedAt: '2026-12-21T22:55:00Z',
  venue: 'Nature Communications 16, 8464',
  license: 'CC BY-NC-ND 4.0',
  doi: QIANKUN_DOI,
  doiUrl: `https://doi.org/${QIANKUN_DOI}`,
  title: {
    zh: 'QiankunNet：用自回归 Transformer 在二次量子化 Fock 空间求解多电子方程',
    en: 'QiankunNet: Transformer-based neural quantum states in second quantization',
  },
  originalTitle: 'Solving the many-electron Schrödinger equation with a transformer-based framework',
  authors: 'Honghui Shang, Chu Guo, Yangjun Wu, Zhenyu Li & Jinlong Yang',
  affiliation: {
    zh: '中国科学技术大学精准智能化学全国重点实验室、合肥国家实验室',
    en: 'USTC State Key Lab of Precision & Intelligent Chemistry & Hefei National Laboratory',
  },
  summary: {
    zh: '不同于 FermiNet / Psiformer 在连续实空间构建 Slater 行列式，QiankunNet 采用二次量子化离散占据数比特串表示，由 Decoder-only Transformer（支持 KV 缓存，参数量与轨道数无关）预测幅值 P(x)、MLP 预测相位 φ(x)，配合无回溯 BFS/DFS 四叉树 MCTS 采样与电子数守恒剪枝。它最高扩展至单张 A100-80GB 上的 92 个自旋轨道，在 Li₂O 上比 NAQS 快 10 倍，并计算了芬顿反应 CAS(46e, 26o) 势垒（83 kcal/mol）。',
    en: 'Unlike continuous real-space FermiNet/Psiformer, QiankunNet operates in second-quantized Fock space over occupation bitstrings using a Decoder-only Transformer for amplitudes (with KV caching and system-size-independent weights), an MLP for phases, and backtracking-free BFS/DFS quaternary-tree sampling pruned by electron conservation. It scales to 92 spin-orbitals on a single A100-80GB GPU, runs 10× faster than NAQS on Li₂O, and evaluates a CAS(46e,26o) Fenton-reaction barrier (83 kcal/mol).',
  },
  highlights: {
    zh: [
      '实时四叉树 MCTS 电子数守恒剪枝实验台：对比全空间 2^(2N) vs 有效子空间 C(2N, N_e) 与逐层分支裁剪',
      '逐项核验 Li₂O (30q)、C₂H₄O (38q, 454 GB vs 80 GB)、N₂/cc-pVDZ (56q, 1.402×10¹² 组态) 与芬顿反应基准',
      '关键纠偏：明确区分二次量子化离散 Transformer 与实空间连续网络，并核查 3.3 mHa 与 1.6 mHa 化学精度标准',
    ],
    en: [
      'Live quaternary-tree MCTS electron-conservation pruner comparing 2^(2N) vs C(2N, N_e) and pruned branches',
      'Verified benchmarks: Li₂O (30q), C₂H₄O (38q, 454 GB vs 80 GB), N₂/cc-pVDZ (56q), and Fenton CAS(46e,26o)',
      'Key audit notes: clarifies discrete Fock-space paradigm and flags the 3.3 mHa vs 1.6 mHa chemical-accuracy standard',
    ],
  },
  metrics: [
    { value: { zh: '92 轨道', en: '92 spin-orbs' }, label: { zh: '单卡 A100-80GB 最大体系', en: 'Max on 1×A100-80GB' } },
    { value: { zh: '10×', en: '10×' }, label: { zh: 'Li₂O (30q) 较 NAQS 加速', en: 'Speedup vs NAQS (Li₂O)' } },
    { value: { zh: '3.3 mHa', en: '3.3 mHa' }, label: { zh: 'N₂/cc-pVDZ 距 DMRG 偏差', en: 'N₂/cc-pVDZ gap vs DMRG' } },
    { value: { zh: '83 kcal/mol', en: '83 kcal/mol' }, label: { zh: '芬顿 CAS(46e,26o) 能垒', en: 'Fenton CAS(46e,26o) barrier' } },
  ],
}

export const QIANKUN_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览与范式纠偏', en: 'Overview & paradigm' } },
  { id: 'arch', label: { zh: '自回归幅值-相位架构', en: 'Architecture' } },
  { id: 'tree-lab', label: { zh: '四叉树守恒剪枝实验台', en: 'MCTS pruning lab' } },
  { id: 'benchmarks', label: { zh: '实测基准与审稿核查', en: 'Benchmarks & audit' } },
]

export const QIANKUN_BIBTEX = `@article{Shang2025QiankunNet,
  author  = {Shang, Honghui and Guo, Chu and Wu, Yangjun and Li, Zhenyu and Yang, Jinlong},
  title   = {Solving the many-electron Schr{\\"o}dinger equation with a transformer-based framework},
  journal = {Nature Communications},
  volume  = {16},
  pages   = {8464},
  year    = {2025},
  doi     = {10.1038/s41467-025-63219-2}
}`

export const QIANKUN_BENCHMARKS = [
  {
    system: '16 molecules (STO-3G)',
    size: 'Table 1 summary',
    metric: {
      zh: '相关能恢复 99.9% FCI（逐分子行在外部网页表格，未在本地文本中）。',
      en: 'Recovers 99.9% of FCI correlation energy (per-row Table 1 hosted externally).',
    },
  },
  {
    system: 'Li₂O',
    size: '30 spin-orbitals',
    metric: {
      zh: '比 NAQS 快 10×；相关能恢复 99.9% vs NAQS 98.1%。',
      en: '10× faster than NAQS; 99.9% vs 98.1% correlation energy recovered.',
    },
  },
  {
    system: 'C₂H₄O (ethylene oxide)',
    size: '38 spin-orbitals',
    metric: {
      zh: 'NAQS 需 454 GB 显存（爆 80 GB A100）；QiankunNet 得 −151.1228 Ha，比 MADE (−151.12048 Ha) 低 2.32 mHa。',
      en: 'NAQS needs 454 GB VRAM (>80 GB A100); QiankunNet reaches −151.1228 Ha, 2.32 mHa below MADE (−151.12048 Ha).',
    },
  },
  {
    system: 'N₂ / cc-pVDZ (R=2.118 Bohr)',
    size: '56 qubits, 14e, 1.402×10¹² configs',
    metric: {
      zh: 'RHF 轨道下得 −109.2788 Ha，距 DMRG (−109.2821 Ha, Chan 2004) 差 3.3 mHa（详见审稿注：标准化学精度为 1.6 mHa）。',
      en: 'RHF basis yields −109.2788 Ha vs DMRG −109.2821 Ha (Δ=3.3 mHa; note standard chemical accuracy is 1.6 mHa).',
    },
  },
  {
    system: 'Fenton [Fe(H₂O)₅H₂O₂]²⁺',
    size: 'CAS(46e, 26o) · 52 spin-orbs · cc-pVTZ',
    metric: {
      zh: 'AVAS 选 Fe 3d + O 2s/2p；O–O 均裂能垒 83 kcal/mol（旧 CAS(20e,13o) 为 65 kcal/mol；未含相对论与溶剂化效应）。',
      en: 'AVAS (Fe 3d + O 2s/2p); O–O barrier 83 kcal/mol vs prior CAS(20e,13o) 65 kcal/mol (no relativity/solvation).',
    },
  },
  {
    system: 'H₂O MCTS vs MCMC',
    size: 'N_s = 10⁵ samples',
    metric: {
      zh: 'MCTS 1,500 步内达化学精度且耗时随 N_s 近乎恒定；同条件下 MCMC 难以收敛。',
      en: 'MCTS hits chemical accuracy within 1,500 steps at nearly flat runtime vs N_s; MCMC fails to converge.',
    },
  },
] as const
