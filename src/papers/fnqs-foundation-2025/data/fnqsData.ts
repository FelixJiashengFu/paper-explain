import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const FNQS_DOI = '10.1038/s41467-025-62098-x'
export const FNQS_HF_URL = 'https://huggingface.co/nqs-models'

export const FNQS_META: PaperCatalogItem = {
  slug: 'fnqs-foundation-2025',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'NComm',
  date: '2025-08-05',
  addedAt: '2026-12-21T22:53:00Z',
  venue: 'Nature Communications 16, 7213',
  license: 'CC BY 4.0',
  doi: FNQS_DOI,
  doiUrl: `https://doi.org/${FNQS_DOI}`,
  title: {
    zh: '基础神经量子态 FNQS：用一套参数统一求解一整族哈密顿量',
    en: 'Foundation neural-network quantum states as a unified Ansatz for multiple Hamiltonians',
  },
  originalTitle: 'Foundation neural-networks quantum states as a unified Ansatz for multiple hamiltonians',
  authors: 'Riccardo Rende, Luciano Loris Viteritti, Federico Becca, Antonello Scardicchio, Alessandro Laio & Giuseppe Carleo',
  affiliation: {
    zh: 'SISSA、EPFL、的里雅斯特大学、ICTP / INFN（意大利 / 瑞士）',
    en: 'SISSA, EPFL, University of Trieste, Abdus Salam ICTP & INFN',
  },
  summary: {
    zh: '传统 NQS 每改一次耦合参数都要从头重新优化。FNQS 将哈密顿量耦合参数 γ 作为条件输入多模态 Vision Transformer，在固定总采样预算 M 下跨 R 个体系联合执行多系统 SR（用 P(γ) 加权平均 QGT），学会统一波函数 ψ_θ(σ | γ)。它不仅在 1D TFIM（R 从 5 到 2000 几乎不增加开销）、2D 10×10 J₁-J₂-J₃ 海森堡链与 1D 随机无序 TFIM 上实现零样本泛化，还能直接对耦合 γ 自动微分算出广义保真度磁化率矩阵 χ_ij(γ)，无监督描绘量子相边界。',
    en: 'Instead of re-optimizing a separate NQS for every coupling point, FNQS conditions a multimodal Vision Transformer directly on Hamiltonian couplings γ and minimizes the ensemble energy across R systems under a fixed batch budget M using P(γ)-weighted multi-system SR. It generalizes zero-shot across clean and disordered 1D TFIMs (up to N=100) and the 2D 10×10 J₁-J₂-J₃ Heisenberg model, and computes the generalized fidelity susceptibility χ_ij(γ) via exact autodiff with respect to γ to map phase boundaries unsupervisedly.',
  },
  highlights: {
    zh: [
      '实时 1D TFIM 精确 Jordan–Wigner 求解器：重算 E₀(h)、m²(h)、保真度磁化率 χ(h) 并交互调节有限尺寸标度坍缩 (h_c=1.00, ν=1.00)',
      '1D 随机无序 TFIM 临界幂律关联 C_av(r) ∝ r^(−η)（η=(3−√5)/2 ≈ 0.382）实时复算器',
      '固定总预算 M=10,000 下多系统 SR 的 P(γ) 加权 vs 无加权方差比较，及 J₂L=J₂R 分布外（OOD）误差实测曲线',
    ],
    en: [
      'Live exact Jordan–Wigner 1D TFIM solver reproducing E₀(h), m²(h), fidelity susceptibility χ(h), and finite-size collapse (h_c=1.00, ν=1.00)',
      'Disordered 1D RTFIM correlation decay vs exact critical exponent η=(3−√5)/2 ≈ 0.382',
      'Fixed-budget M=10,000 SR variance comparison (P(γ)-weighted vs unweighted) plus exact J₂L=J₂R OOD error curve',
    ],
  },
  metrics: [
    { value: { zh: 'N = 100', en: 'N = 100' }, label: { zh: '1D TFIM 与 10×10 2D 晶格', en: '1D TFIM & 10×10 2D lattice' } },
    { value: { zh: 'R ≤ 6,000', en: 'R ≤ 6,000' }, label: { zh: '单模型联合训练哈密顿量数', en: 'Jointly trained Hamiltonians' } },
    { value: { zh: '1.00(1) / 1.00(2)', en: '1.00(1) / 1.00(2)' }, label: { zh: '坍缩提取 h_c/J 与指数 ν', en: 'Collapse h_c/J and ν' } },
    { value: { zh: '0.382', en: '0.382' }, label: { zh: 'RTFIM 临界指数 η=(3−√5)/2', en: 'RTFIM critical η' } },
  ],
}

export const FNQS_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览与条件化思想', en: 'Overview' } },
  { id: 'equations', label: { zh: '多系统 SR 与广义磁化率', en: 'Multi-system SR & χ' } },
  { id: 'tfim-lab', label: { zh: 'TFIM 标度坍缩与无序实验', en: 'TFIM & RTFIM lab' } },
  { id: 'ood', label: { zh: 'OOD 误差曲线与局限', en: 'OOD errors & limits' } },
]

export const FNQS_BIBTEX = `@article{Rende2025FNQS,
  author  = {Rende, Riccardo and Viteritti, Luciano Loris and Becca, Federico and Scardicchio, Antonello and Laio, Alessandro and Carleo, Giuseppe},
  title   = {Foundation neural-networks quantum states as a unified Ansatz for multiple hamiltonians},
  journal = {Nature Communications},
  volume  = {16},
  pages   = {7213},
  year    = {2025},
  doi     = {10.1038/s41467-025-62098-x}
}`

/** Exact OOD relative energy error orders reported verbatim on 6×6 J1-J2L-J2R diagonal (J2L=J2R=J2). */
export const FNQS_OOD_POINTS = [
  { j2: 0.1, relErrOrder: 1e-5, label: 'O(10⁻⁵)' },
  { j2: 0.3, relErrOrder: 1e-4, label: 'O(10⁻⁴)' },
  { j2: 0.5, relErrOrder: 1e-2, label: 'O(10⁻²)' },
  { j2: 0.6, relErrOrder: 1e-1, label: 'O(10⁻¹)' },
] as const

export const FNQS_BENCHMARK_SUMMARY = [
  {
    model: '1D TFIM (PBC, N=40, 80, 100)',
    setup: 'R=5..6000, M=10,000 fixed',
    result: {
      zh: '固定 M=10,000 时 R∈[5,2000] 总能量相对误差基本恒定；仅 R=2 训练即可零样本内插 m²(h)；χ 标度坍缩提取 h_c/J=1.00(1), ν=1.00(2)。',
      en: 'Roughly constant energy error across R∈[5,2000] at fixed M=10,000; R=2 interpolates m²(h) zero-shot; collapse extracts h_c/J=1.00(1), ν=1.00(2).',
    },
  },
  {
    model: '2D J₁-J₂-J₃ Heisenberg (10×10, PBC)',
    setup: 'R=4000, J₂∈[0,1], J₃∈[0,0.6]',
    result: {
      zh: '2×2 磁化率矩阵 χ_ij(γ) 主本征值/方向无监督区分 Néel / Stripe / VBS 三相，并区分连续与一级相变；6×6 对齐 ED，10×10 对齐 QMC 与单点 ViT。',
      en: '2×2 χ_ij(γ) separates Néel, Stripe, and VBS phases unsupervisedly and distinguishes continuous vs 1st-order transitions; matches ED (6×6), QMC, and single-point ViT (10×10).',
    },
  },
  {
    model: '1D Random TFIM (N=16, 32, 64)',
    setup: 'h_i~U[0,h₀], J=1/e, R=1000',
    result: {
      zh: '1,000 个未见无序种子零样本误差与训练种子同量级；h₀=1 临界平均关联重现 η=(3−√5)/2≈0.382；N=32 m² 分布尾部吻合自由费米子精确解。',
      en: 'Zero-shot error on 1,000 unseen disorder seeds matches training magnitude; C_av(r) reproduces η=(3−√5)/2≈0.382; m² tails match free fermions.',
    },
  },
  {
    model: '2D J₁-J₂L-J₂R OOD (6×6, PBC)',
    setup: 'Trained strictly on axes (J₂L,0)/(0,J₂R)',
    result: {
      zh: '沿未见对角线 J₂L=J₂R 误差从 0.1 的 O(10⁻⁵) 增至 0.3 的 O(10⁻⁴)、0.5 的 O(10⁻²)、0.6 的 O(10⁻¹)——揭示典型 OOD 衰减边界。',
      en: 'Along unseen diagonal J₂L=J₂R, error degrades from O(10⁻⁵) at 0.1 to O(10⁻⁴) at 0.3, O(10⁻²) at 0.5, and O(10⁻¹) at 0.6.',
    },
  },
] as const
