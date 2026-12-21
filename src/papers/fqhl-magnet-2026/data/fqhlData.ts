import type { PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export const FQHL_DOI = '10.1103/9qlr-jp6x'
export const FQHL_ARXIV = '2602.03927'

export const FQHL_META: PaperCatalogItem = {
  slug: 'fqhl-magnet-2026',
  category: 'quantum-information',
  categoryLabel: { zh: '量子信息', en: 'Quantum information' },
  categoryShortLabel: { zh: '量子信息', en: 'Quantum' },
  badge: 'PRXI',
  date: '2026-08-24',
  addedAt: '2026-12-21T22:56:00Z',
  venue: 'PRX Intelligence · arXiv:2602.03927v2',
  license: 'arXiv v2 preprint source',
  doi: FQHL_DOI,
  doiUrl: `https://doi.org/${FQHL_DOI}`,
  title: {
    zh: '第一性原理 AI 发现分数量子霍尔液体的晶化转变（MagNet）',
    en: 'First-principles AI finds crystallization of fractional quantum Hall liquids',
  },
  originalTitle: 'First-Principles AI finds crystallization of fractional quantum Hall liquids',
  authors: 'Ahmed Abouelkomsan & Liang Fu',
  affiliation: {
    zh: '麻省理工学院物理系（MIT）',
    en: 'Department of Physics, Massachusetts Institute of Technology',
  },
  summary: {
    zh: '强朗道能级（LL）混合下，拓扑分数量子霍尔（FQH）液体何时转变为电子晶体长期存在争议。MIT 团队提出基于环面磁平移对称性与修正 Weierstrass σ 函数的自注意力神经波函数 MagNet，将原本固定的零点 η 推广为依赖全体电子坐标的可学习多体函数，无需截断朗道能级、无需外部训练数据即从头最小化微观能量。在 ν=1/3 处，MagNet 发现长程晶体序在 κ=15（r_s≈37）与 κ=20（r_s≈49）之间涌现，而在稍偏离的 ν=0.3、κ=9 处即已晶化。',
    en: 'Under strong Landau-level (LL) mixing, when a topological fractional quantum Hall (FQH) liquid crystallizes remains controversial. Abouelkomsan and Fu introduce MagNet, a self-attention neural wavefunction on a hexagonal torus using modified Weierstrass σ-functions with learnable many-body zero maps η(r) — capturing arbitrary LL mixing without finite truncation or external training data. At ν=1/3, long-range crystalline order emerges between κ=15 (r_s≈37) and κ=20 (r_s≈49), while slight doping to ν=0.3 already crystallizes at κ=9.',
  },
  highlights: {
    zh: [
      '实时朗道能级混合参数 κ ↔ Wigner–Seitz 半径 r_s 换算器，横向对比 Price 1993、DMC 2018 与 MagNet 2026 晶化窗口',
      '环面磁平移边界相位 (-1)^(N_φ(mn+m+n)) 与拓扑绕数 W = N_z − N_z̄ = N_φ 交互核验',
      '完整收录 Appendix D（N=9, 12; κ=3..20）变分能量表，实时换算 E/(Nħω_c) 与库仑归一化 E/(NU)',
    ],
    en: [
      'Live LL-mixing κ ↔ r_s calculator comparing Price 1993, DMC 2018, and MagNet 2026 phase windows',
      'Interactive hexagonal-torus magnetic translation phase (-1)^(N_φ(mn+m+n)) and winding W = N_φ checker',
      'Complete Appendix D variational energies (N=9, 12; κ=3..20) converted to per-electron and Coulomb units',
    ],
  },
  metrics: [
    { value: { zh: 'κ = 15 → 20', en: 'κ = 15 → 20' }, label: { zh: 'ν=1/3 长程晶化窗口', en: 'ν=1/3 crystal window' } },
    { value: { zh: 'r_s ≈ 37 → 49', en: 'r_s ≈ 37 → 49' }, label: { zh: '对应 Wigner–Seitz 半径', en: 'Equivalent r_s window' } },
    { value: { zh: 'ν = 0.3, κ = 9', en: 'ν = 0.3, κ = 9' }, label: { zh: '略微偏离即晶化', en: 'Doped crystallization' } },
    { value: { zh: '3 扇区', en: '3 CM sectors' }, label: { zh: 'ν=1/3 拓扑简并度', en: 'Topological degeneracy' } },
  ],
}

export const FQHL_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'overview', label: { zh: '概览与更新核查', en: 'Overview' } },
  { id: 'magnet-ansatz', label: { zh: '磁平移与 MagNet 零点机制', en: 'Torus & MagNet' } },
  { id: 'phase-lab', label: { zh: 'κ ↔ r_s 相界对比实验', en: 'κ–r_s phase lab' } },
  { id: 'energies', label: { zh: 'Appendix D 能量表与局限', en: 'Energies & limits' } },
]

export const FQHL_BIBTEX = `@article{Abouelkomsan2026MagNet,
  author  = {Abouelkomsan, Ahmed and Fu, Liang},
  title   = {First-Principles AI finds crystallization of fractional quantum Hall liquids},
  journal = {PRX Intelligence},
  year    = {2026},
  doi     = {10.1103/9qlr-jp6x},
  eprint  = {2602.03927v2},
  archivePrefix = {arXiv}
}`

/** Verbatim Appendix D variational energies in units of hbar*omega_c (excl. Madelung constant) at nu = 1/3. */
export const APPENDIX_D_ENERGIES = [
  { kappa: 3, n9: -2.61141, n9Err: '0.00027', n12: -4.18057, n12Err: '0.00020', phase: { zh: 'FQH 液体（3 扇区简并）', en: 'FQH liquid (3 CM sectors)' } },
  { kappa: 9, n9: -17.24265, n9Err: '0.00011', n12: -25.06976, n12Err: '0.00021', phase: { zh: '均匀 FQH 液体', en: 'Homogeneous FQH liquid' } },
  { kappa: 12, n9: -24.680162, n9Err: '0.000089', n12: -35.66683, n12Err: '0.00021', phase: { zh: '至多初萌电荷序', en: 'At most incipient order' } },
  { kappa: 15, n9: -32.167333, n9Err: '0.000099', n12: -46.35916, n12Err: '0.00016', phase: { zh: '至多初萌电荷序', en: 'At most incipient order' } },
  { kappa: 20, n9: -44.753212, n9Err: '0.000087', n12: -64.29958, n12Err: '0.00012', phase: { zh: '长程晶化（S(K) ∝ N）', en: 'Long-range crystal (S(K) ∝ N)' } },
] as const

export const LITERATURE_NU_ONE_THIRD = [
  { label: 'Price, Platzman & He (1993)', kappa: 9, rs: 22, kind: 'transition' },
  { label: 'Zhao, Zhang & Jain DMC (2018)', kappa: 18, rs: 44, kind: 'no-crystal-bound' },
  { label: 'MagNet (Abouelkomsan & Fu 2026)', kappaLow: 15, kappaHigh: 20, rsLow: 37, rsHigh: 49, kind: 'window' },
] as const
