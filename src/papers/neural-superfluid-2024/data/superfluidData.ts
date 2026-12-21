import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const SUPERFLUID_DOI = '10.1103/PhysRevX.14.021030'
export const SUPERFLUID_ARXIV = '2305.06989'

export const SUPERFLUID_META: PaperCatalogItem = {
  slug: 'neural-superfluid-2024',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'PRX',
  date: '2024-06-11',
  addedAt: '2026-12-21T22:54:00Z',
  venue: 'Physical Review X 14, 021030 · arXiv:2305.06989',
  license: 'CC BY 4.0',
  doi: SUPERFLUID_DOI,
  doiUrl: `https://doi.org/${SUPERFLUID_DOI}`,
  title: {
    zh: '神经网络超流体波函数：用 AGPs 行列式突破 FermiNet 配对瓶颈',
    en: 'Neural wave functions for superfluids',
  },
  originalTitle: 'Neural Wave Functions for Superfluids',
  authors: 'Wan Tong Lou, Halvard Sutterud, Gino Cassella, W. M. C. Foulkes, Johannes Knolle, David Pfau & James S. Spencer',
  affiliation: {
    zh: '帝国理工学院、慕尼黑工业大学 / MCQST、Google DeepMind',
    en: 'Imperial College London, TU Munich / MCQST & Google DeepMind',
  },
  summary: {
    zh: '常规块对角 Slater 行列式型 FermiNet 难以表达强关联费米超流体中的库珀对长程关联（N≳10 即丢失奇偶能量交错）。作者将反对称双粒子幂单态（AGPs）嵌入 FermiNet 双粒子流，利用 Cauchy–Binet 定理证明单个 AGPs 行列式严格等价于 C(M, p) 个 Slater 行列式乘积之和（M=200, p=20 时达 1.61×10²⁷！）。在幺正费米气体（UFG，N=4..66）上，它重现配对能隙 Δ=0.804 E_FG（紧贴 Gorkov 极限 0.815）与超流凝聚分数 c=0.52(1)，全面超越 FN-DMC（N>6）。',
    en: 'Standard block-diagonal Slater FermiNet loses odd-even pairing staggering for N≳10 in strongly interacting fermionic superfluids. Embedding the antisymmetrized geminal power singlet (AGPs) inside FermiNet gives a single determinant mathematically equal—via Cauchy–Binet—to a sum of C(M, p) Slater determinant products (1.61×10²⁷ at M=200, p=20). For the 3D unitary Fermi gas (N=4..66), AGPs FermiNet recovers pairing gap Δ=0.804 E_FG (vs Gorkov 0.815) and condensate fraction c=0.52(1), beating FN-DMC for all N>6.',
  },
  highlights: {
    zh: [
      '实时 Cauchy–Binet 行列式等价核验器：在浏览内精确验证 det[φ^↑T φ^↓] = Σ det[φ^↑_J] det[φ^↓_J] 与指数级膨胀 C(M,p)',
      'Pöschl–Teller 幺正相互作用势 U(r) = −2μ²/cosh²(μr) 探索器（复现 r_s=1 与 k_F=1 两组参数）',
      '原表 Table IV（Block/Dense/AGPs 配对能隙）与 Table I（超流凝聚分数 c vs FN-DMC/AFMC/实验）实时核验',
    ],
    en: [
      'Live Cauchy–Binet linear-algebra verifier checking det[φ↑ᵀφ↓] = Σ det[φ↑_J] det[φ↓_J] and C(M,p) scaling',
      'Pöschl–Teller unitary potential U(r) = −2μ²/cosh²(μr) explorer reproducing both paper regimes',
      'Verified Table IV pairing-gap calculator (Block/Dense/AGPs) and Table I condensate-fraction comparison',
    ],
  },
  metrics: [
    { value: { zh: '0.804(1)', en: '0.804(1)' }, label: { zh: 'AGPs 配对能隙 Δ/E_FG', en: 'AGPs gap Δ/E_FG' } },
    { value: { zh: '0.52(1)', en: '0.52(1)' }, label: { zh: '凝聚分数 (N=66, k_Fr_e=0.17)', en: 'Condensate (N=66)' } },
    { value: { zh: '1.61 × 10²⁷', en: '1.61 × 10²⁷' }, label: { zh: 'C(200, 20) 等价 Slater 项数', en: 'Slater terms C(200,20)' } },
    { value: { zh: 'N = 66', en: 'N = 66' }, label: { zh: '最大幺正费米气体体系', en: 'Largest UFG box' } },
  ],
}

export const SUPERFLUID_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览与纠错提示', en: 'Overview' } },
  { id: 'cauchy-binet', label: { zh: 'AGPs 与 Cauchy–Binet 实验', en: 'Cauchy–Binet lab' } },
  { id: 'potential', label: { zh: 'Pöschl–Teller 幺正势', en: 'Pöschl–Teller potential' } },
  { id: 'tables', label: { zh: '能隙与凝聚分数核验', en: 'Table IV & Table I' } },
]

export const SUPERFLUID_BIBTEX = `@article{Lou2024Superfluids,
  author  = {Lou, Wan Tong and Sutterud, Halvard and Cassella, Gino and Foulkes, W. M. C. and Knolle, Johannes and Pfau, David and Spencer, James S.},
  title   = {Neural Wave Functions for Superfluids},
  journal = {Physical Review X},
  volume  = {14},
  pages   = {021030},
  year    = {2024},
  doi     = {10.1103/PhysRevX.14.021030},
  eprint  = {2305.06989},
  archivePrefix = {arXiv}
}`

/** Verbatim Table IV (p. 17): Total energies [E_FG] and pairing gap [E_FG] at r_s = 1, mu = 12. */
export const TABLE_IV_ENERGIES = [
  { id: 'block', label: { zh: 'Block Slater FermiNet', en: 'Block Slater FermiNet' }, e36: 17.8523, e37: 18.2032, e38: 18.3131, err: '0.0005–6', gapReported: 0.121, gapErr: '0.002' },
  { id: 'dense', label: { zh: 'Dense Slater FermiNet', en: 'Dense Slater FermiNet' }, e36: 17.7027, e37: 18.1601, e38: 18.2570, err: '0.0005', gapReported: 0.180, gapErr: '0.002' },
  { id: 'agps', label: { zh: 'AGPs FermiNet (本文)', en: 'AGPs FermiNet (this work)' }, e36: 14.6059, e37: 15.8060, e38: 15.3975, err: '0.0004–5', gapReported: 0.804, gapErr: '0.001' },
] as const

/** Verbatim Table I (p. 10): Superfluid condensate fraction c at unitarity. */
export const TABLE_I_CONDENSATE = [
  { label: 'AGPs FermiNet (N=38, k_Fr_e=0.32)', value: 0.44, err: 0.01, group: 'ours' },
  { label: 'AGPs FermiNet (N=66, k_Fr_e=0.32)', value: 0.42, err: 0.01, group: 'ours' },
  { label: 'AGPs FermiNet (N=66, k_Fr_e=0.17)', value: 0.52, err: 0.01, group: 'ours' },
  { label: 'FN-DMC (N=38, k_Fr_e=0.03) [66]', value: 0.61, err: 0.02, group: 'qmc' },
  { label: 'FN-DMC (N=66, k_Fr_e=0.03) [66]', value: 0.57, err: 0.02, group: 'qmc' },
  { label: 'FN-DMC (N=128 extrap., k_Fr_e=0.32) [18]', value: 0.51, err: 0, group: 'qmc' },
  { label: 'FN-DMC (N=66, k_Fr_e→0) [67]', value: 0.56, err: 0.01, group: 'qmc' },
  { label: 'AFMC (N=66, k_Fr_e→0) [22]', value: 0.43, err: 0.02, group: 'qmc' },
  { label: 'Experiment · Zwierlein 2005 [68]', value: 0.46, err: 0.07, group: 'exp' },
  { label: 'Experiment · Kwon 2020 [69]', value: 0.47, err: 0.07, group: 'exp' },
] as const
