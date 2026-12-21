import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const NQS_DOI = '10.1126/science.aag2302'
export const NQS_ARXIV = '1606.02318'

export const NQS_META: PaperCatalogItem = {
  slug: 'nqs-rbm-2017',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'Sci',
  date: '2017-02-10',
  addedAt: '2026-12-21T22:52:00Z',
  venue: 'Science 355, 602–606 · arXiv:1606.02318',
  license: 'arXiv v1 preprint source',
  doi: NQS_DOI,
  doiUrl: `https://doi.org/${NQS_DOI}`,
  title: {
    zh: '开创神经网络量子态：用受限玻尔兹曼机求解量子多体问题',
    en: 'Solving the quantum many-body problem with artificial neural networks',
  },
  originalTitle: 'Solving the Quantum Many-Body Problem with Artificial Neural Networks',
  authors: 'Giuseppe Carleo & Matthias Troyer',
  affiliation: {
    zh: '苏黎世联邦理工学院（ETH Zurich）、微软研究院（Redmond / Station Q）',
    en: 'ETH Zurich & Microsoft Research (Redmond / Station Q)',
  },
  summary: {
    zh: '面对指数爆炸的希尔伯特空间（100 个自旋-1/2 粒子即达 1.27×10³⁰ 维），Carleo 与 Troyer 提出用受限玻尔兹曼机（RBM）紧凑参数化复数多体波函数 Ψ_M(S; W)，并结合随机重配置（SR）与含时变分蒙特卡洛（t-VMC）求解基态与淬火动力学。在一维临界横向场伊辛模型与一维/二维反铁磁海森堡模型上，该框架以远少于矩阵乘积态（约 3 个数量级）的参数实现了百万分之一级别的相对能量误差。',
    en: 'Confronting an exponentially large Hilbert space (2¹⁰⁰ ≈ 1.27×10³⁰ states for 100 spin-1/2 particles), Carleo and Troyer parameterized complex many-body wavefunctions with a restricted Boltzmann machine (RBM), trained via stochastic reconfiguration (SR) and time-dependent VMC (t-VMC). On the 1D transverse-field Ising model and 1D/2D antiferromagnetic Heisenberg models, NQS reached ~10⁻⁶ relative energy accuracy using roughly three orders of magnitude fewer parameters than MPS.',
  },
  highlights: {
    zh: [
      '实时浏览器端平移不变 RBM + 随机重配置（SR）训练器，直连 1D TFI 精确对角化基态（N=4/6/8）',
      '实时对比 SR（量子自然梯度）与普通梯度下降收敛速度，并可视化自学习卷积滤波器 W_j^(f)（对照 Fig. 2）',
      'Hilbert 空间维度 2^N 与 RBM 参数量对照计算器，严格区分论文正文定量陈述与不可读取曲线点',
    ],
    en: [
      'Live browser-side translation-invariant RBM trained with stochastic reconfiguration (SR) against exact diagonalization on 1D TFI (N=4/6/8)',
      'Toggle SR vs vanilla gradient descent and inspect learned filter maps W_j^(f) mirroring Fig. 2',
      'Hilbert-space 2^N vs RBM parameter calculator with strict provenance separating text claims from unread plot points',
    ],
  },
  metrics: [
    { value: { zh: '2¹⁰⁰ ≈ 1.27×10³⁰', en: '2¹⁰⁰ ≈ 1.27×10³⁰' }, label: { zh: '100 自旋希尔伯特维度', en: '100-spin Hilbert dim' } },
    { value: { zh: '~10⁻⁶', en: '~10⁻⁶' }, label: { zh: '1D 临界 TFI/AFH 精度', en: '1D critical rel. error' } },
    { value: { zh: '~10⁻³×', en: '~10⁻³×' }, label: { zh: '较 MPS (M~160) 参数量', en: 'Params vs MPS (M~160)' } },
    { value: { zh: '10 × 10', en: '10 × 10' }, label: { zh: '2D 海森堡最大晶格', en: 'Largest 2D AFH lattice' } },
  ],
}

export const NQS_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览与指数灾难', en: 'Overview & scaling' } },
  { id: 'ansatz', label: { zh: 'RBM 波函数与解析推导', en: 'RBM ansatz' } },
  { id: 'optimization', label: { zh: 'SR 与含时 t-VMC', en: 'SR & t-VMC' } },
  { id: 'rbm-lab', label: { zh: '实时 RBM-SR 训练台', en: 'Live RBM-SR lab' } },
  { id: 'benchmarks', label: { zh: '基准结果与核查边界', en: 'Benchmarks & limits' } },
]

export const NQS_BIBTEX = `@article{Carleo2017NQS,
  author  = {Carleo, Giuseppe and Troyer, Matthias},
  title   = {Solving the quantum many-body problem with artificial neural networks},
  journal = {Science},
  volume  = {355},
  number  = {6325},
  pages   = {602--606},
  year    = {2017},
  doi     = {10.1126/science.aag2302},
  eprint  = {1606.02318},
  archivePrefix = {arXiv}
}`

export const NQS_BENCHMARKS = [
  {
    model: { zh: '1D TFI (PBC, N=80)', en: '1D TFI (PBC, N=80)' },
    params: 'h = 0.5, 1, 2 · α = 1, 2, 4',
    claim: {
      zh: '临界点 h=1 最难；正文称适中 α 达“百万分之一”（~10⁻⁶）；Fig. 3 纵轴 10⁻⁸–10⁻²（逐点坐标未从 PDF 文本读出）。',
      en: 'Hardest at critical point h=1; text reports "one part per million" (~10⁻⁶) at modest α; Fig. 3 y-axis 10⁻⁸–10⁻² (exact point values unread from preprint text).',
    },
  },
  {
    model: { zh: '1D AFH (PBC, N=80)', en: '1D AFH (PBC, N=80)' },
    params: 'α = 1, 2, 4',
    claim: {
      zh: 'α=4 时达与临界 TFI 相当的高精度（~10⁻⁶），优于 spin-Jastrow 数个量级；同等精度 DMRG/MPS 需键维 M~160（参数多约 3 个量级）。',
      en: 'α=4 matches critical TFI accuracy (~10⁻⁶), improving over spin-Jastrow by orders of magnitude; DMRG/MPS requires M~160 (~10³× more parameters).',
    },
  },
  {
    model: { zh: '2D AFH (10×10, N=100, PBC)', en: '2D AFH (10×10, N=100, PBC)' },
    params: 'α = 1, 2, 4, 8, 16, 32',
    claim: {
      zh: 'α~4 追平 EPS 与 PEPS；更大 α 刷新当时该有限晶格上最佳变分结果（对照 Sandvik 1997 QMC）。Fig. 3 逐点值标为未核实。',
      en: 'α~4 matches EPS and PEPS; larger α sets the best finite-lattice variational result reported at the time (vs Sandvik 1997 QMC). Exact curve values unverified from text.',
    },
  },
  {
    model: { zh: '1D TFI / AFH 淬火动力学 (t-VMC)', en: '1D TFI / AFH quench (t-VMC)' },
    params: 'α = 4 · TFI h: 4→2, 0.5→1 · AFH Jz: 1→2, 1→0.5',
    claim: {
      zh: 'TFI 精确费米化对比 t∈[0,2]；AFH (OBC) 对照 ALPS t-DMRG t∈[0,3]；Fig. 6 用 N=40 追踪相对残差 r²(t)。',
      en: 'TFI compared against exact fermionization for t∈[0,2]; AFH (OBC) vs ALPS t-DMRG for t∈[0,3]; Fig. 6 tracks residual r²(t) at N=40.',
    },
  },
] as const

export const NQS_LIMITATIONS = [
  {
    zh: '二维强纠缠更难收敛：2D 系统随 α 的收敛速度慢于 1D（p. 4）。',
    en: 'Harder 2D convergence: higher entanglement slows accuracy gain with α compared to 1D (p. 4).',
  },
  {
    zh: '仅探索单隐层 RBM：深层网络是否能带来更高表达能力留待后续工作（p. 5）。',
    en: 'Shallow RBM only: expressive power of deep neural architectures is deferred to future work (p. 5).',
  },
  {
    zh: '尚未覆盖费米子体系：二维相互作用费米子在 Outlook 中被列为开放目标，正是后续 FermiNet / 超流体 NQS / MagNet 攻克的主战场（p. 5）。',
    en: 'Fermions deferred: 2D interacting fermions are listed as future work—later tackled by FermiNet, superfluid NQS, and MagNet (p. 5).',
  },
  {
    zh: 'S 矩阵病态与正则化：SR 可用衰减对角位移 λ(p)=max(100·0.9^p, 10⁻⁴)，但含时 t-VMC 通常不能加对角位移，需 Moore–Penrose 伪逆（MINRES-QLP）（Appendices A, B, D）。',
    en: 'Ill-conditioned S matrix: SR uses decaying diagonal shift λ(p)=max(100·0.9^p, 10⁻⁴), whereas t-VMC requires Moore–Penrose pseudo-inversion (MINRES-QLP) (Appendices A, B, D).',
  },
  {
    zh: '核查说明：本页依据 arXiv:1606.02318v1（2016-06-07，含 Appendices A–E）编写；Science 正式版卷页/DOI 已在元数据标注，正文未直接给出各曲线的数值表格。',
    en: 'Provenance note: derivations and Appendix formulas come verbatim from arXiv:1606.02318v1 (2016-06-07, Appendices A–E); exact curve coordinates on log plots are not tabulated in the preprint text.',
  },
] as const
