import type { Lang, PaperCatalogItem, PaperNavSection } from '@/data/paperTypes'

export interface CiderMetaExtended extends PaperCatalogItem {
  subtitle: Record<Lang, string>
  codeUrl: string
  contactEmail: string
}

export const CIDER_META: CiderMetaExtended = {
  slug: 'cider23x-nonlocal-ml-exchange',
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
  date: '2024-08-19',
  addedAt: '2026-12-17T00:43:00Z',
  venue: 'arXiv:2303.00682v4 · Harvard SEAS & Robert Bosch RTC',
  license: 'arXiv Preprint',
  doi: 'arXiv:2303.00682',
  doiUrl: 'https://arxiv.org/abs/2303.00682',
  codeUrl: 'https://github.com/mir-group/CiderPressLite',
  contactEmail: '{kylebystrom,bkoz}@g.harvard.edu / bosch',
  title: {
    zh: 'CIDER23X：面向分子与固体的物理约束非局域机器学习交换泛函',
    en: 'CIDER23X: Nonlocal Machine-Learned Exchange Functional for Molecules and Solids',
  },
  subtitle: {
    zh: '将“轨道依赖动能密度（导数不连续性）+ 均匀缩放不变的高斯卷积非局域描述符”与稀疏高斯过程总能量训练相结合，借分子密拟合样条与固体 PAW+FFT 准线性算法以半局域 DFT 成本逼近杂化泛函精度',
    en: 'Combines orbital-dependent kinetic energy density (derivative discontinuity) with scale-invariant Gaussian-convolved nonlocal descriptors trained on total exchange energies via sparse GPs, reaching hybrid-DFT accuracy and improved solid-state band gaps at semi-local cost across PySCF and GPAW (PAW).',
  },
  originalTitle: 'Nonlocal Machine-Learned Exchange Functional for Molecules and Solids',
  authors: 'Kyle Bystrom, Boris Kozinsky',
  affiliation: {
    zh: '哈佛大学 John A. Paulson 工程与应用科学学院 · 罗伯特·博世研究院 (Cambridge, MA)',
    en: 'Harvard John A. Paulson School of Engineering and Applied Sciences · Robert Bosch LLC Research and Technology Center, Cambridge, MA',
  },
  summary: {
    zh: '杂化密度泛函因需计算非局域精确交换算符而在大尺度固体和平面波 DFT 中代价高昂。本文提出的 CIDER23X（推荐变体 NL-MGGA-DTR）同时融合半局域轨道依赖特征（s, α）与三个保持均匀坐标缩放不变的高斯卷积非局域密度特征（G₁, G₂, G₃），在分子（PySCF 密度拟合 + 三次样条）与固体（GPAW PAW 增广 + FFT Θ(N log N)）两套体系中高效自洽求解。代换入 PW6B95 后（PW6B95/NL-MGGA-DTR），无需任何实验或波函数训练数据，在 GMTKN55 全集取得 2.36 kcal/mol MoM 误差（超越 B3LYP 与 PBE0 并持平 ωB97X-V）；在仅含 9 个固体训练点的情况下将 255 个材料能隙 MAE 从 PBE 的 1.16 eV 与 r²SCAN 的 0.87 eV 降至 0.71 eV（α=0.35 时达 0.58 eV）；216 原子金刚石超胞比 ACE 加速的 Quantum ESPRESSO PBE0 快约 6.5 倍（137 s vs 897 s），并可高效弛豫 512 原子硅点缺陷带电转变能级。',
    en: 'Hybrid DFT offers accurate thermochemistry and band gaps but is bottlenecked in large periodic solids by exact Hartree–Fock exchange. CIDER23X (recommended variant NL-MGGA-DTR) unifies semilocal kinetic-energy dependence (s, α) with three uniform-scaling-invariant Gaussian-convolved nonlocal descriptors (G₁, G₂, G₃), trained via Nyström sparse Gaussian processes directly on exact-exchange total energy differences. Implemented via density fitting + cubic splines in PySCF and a Θ(N log N) PAW+FFT algorithm in GPAW (k-point independent), PW6B95/NL-MGGA-DTR reaches 2.36 kcal/mol GMTKN55 MoM (beating B3LYP and PBE0 and matching ωB97X-V) without experimental labels. Trained with only 9 solids, PBE0/NL-MGGA-DTR cuts the 255-solid band-gap MAE from 1.16 eV (PBE) and 0.87 eV (r²SCAN) to 0.71 eV (0.58 eV at α=0.35), runs ~6.5× faster than ACE-accelerated PBE0 on 216-atom diamond (137 s vs 897 s), and scales to 512-atom Si charged defect transition levels.',
  },
  highlights: {
    zh: [
      '理论与算法双突破：简化球谐并引入双位置依赖高斯指数 Φ(a(r₂), bᵢ(r₁), r₁₂)，建立分子 Θ(N_grid N_atom N_β l²_max) 辅助基展开与固体 PAW+FFT 准线性 Θ(N log N) 求解（力与应力解析完备）',
      '非局域性 × 导数不连续性的独立分工（Table I）：1 电子体系证明仅靠非局域特征才能分辨离域程度（NL-MGGA 1.1 vs SL-MGGA 4.8 kcal/mol）；2 电子 He 体系证明必须保留 τ 捕获整数电子导数不连续性',
      '实验室 1 & 2：实时验证均匀坐标缩放 invariance、S1/S2 特征指数、3D 非局域卷积核、高斯过程加性核与 PAW/辅助基正交展开误差',
      '全量基准与 512 原子应用：GMTKN55 55 子集（Table S1）、255/453 固体能隙（Tables III–IV, S2）、216 原子空位（Fig. 8a, Table V）、512 原子 Si 缺陷能级（Fig. 9–10, Table S13）及与 Skala-1.1 的跨代对比',
    ],
    en: [
      'Dual formulation & fast evaluation: replaces spherical harmonics with dual-exponent Gaussian kernels Φ(a(r₂), bᵢ(r₁), r₁₂), enabling molecular auxiliary-basis density fitting and a k-independent Θ(N log N) PAW+FFT plane-wave implementation with analytic forces & stress',
      'Nonlocality × derivative discontinuity disentangled (Table I): 1e systems prove nonlocal descriptors capture single-electron delocalization (NL-MGGA 1.1 vs SL-MGGA 4.8 kcal/mol), while 2e He ions prove τ is essential for integer-electron derivative discontinuity',
      'Interactive Labs 1 & 2: live 3D Gaussian-convolution uniform-scaling verifier, S1/S2 exponent explorer, auxiliary-basis kernel expansion solver, and additive GP / surrogate-hybrid mixing',
      'Complete benchmark & 512-atom defect audit: all 55 GMTKN55 subsets (Section S1), 255/453 solid band gaps (Tables III–IV, S2), 216-atom vacancies (Fig. 8a, Table V), 512-atom Si defects (Table S13), plus direct comparison with Skala-1.1',
    ],
  },
  metrics: [
    {
      value: { zh: '2.36 kcal/mol', en: '2.36 kcal/mol' },
      label: { zh: 'PW6B95/CIDER GMTKN55 MoM', en: 'PW6B95/CIDER GMTKN55 MoM' },
    },
    {
      value: { zh: '0.71 / 0.58 eV', en: '0.71 / 0.58 eV' },
      label: { zh: '255 固体能隙 MAE (α=0.25/0.35)', en: '255-Solid Gap MAE (α=0.25/0.35)' },
    },
    {
      value: { zh: '6.5× 加速', en: '6.5× Faster' },
      label: { zh: '216 原子金刚石 (137s vs QE 897s)', en: '216-Atom Diamond (137s vs 897s)' },
    },
    {
      value: { zh: '0 / 2462 未收敛', en: '0 / 2462 Failed' },
      label: { zh: 'NL-MGGA-DTR 全集 SCF 稳定收敛', en: 'NL-MGGA-DTR SCF Convergence' },
    },
  ],
}

export const CIDER_BIBTEX = `@misc{bystrom2024cider23x,
  title={Nonlocal Machine-Learned Exchange Functional for Molecules and Solids},
  author={Bystrom, Kyle and Kozinsky, Boris},
  year={2024},
  eprint={2303.00682},
  archivePrefix={arXiv},
  primaryClass={physics.chem-ph},
  url={https://arxiv.org/abs/2303.00682}
}`

export const CIDER_NAV_SECTIONS: readonly PaperNavSection[] = [
  { id: 'cider-hero', label: { zh: '01 · 概览与核心突破', en: '01 · Overview & Breakthrough' } },
  { id: 'cider-theory', label: { zh: '02 · 理论推导与双端算法', en: '02 · Theory & GTO/PAW Algorithms' } },
  { id: 'cider-descriptor-lab', label: { zh: '03 · 非局域核与缩放实验室', en: '03 · Nonlocal Kernel & Scaling Lab' } },
  { id: 'cider-gp-lab', label: { zh: '04 · 稀疏GP、辅助基与杂化实验室', en: '04 · Sparse GP, Aux Basis & Hybrid Lab' } },
  { id: 'cider-benchmarks', label: { zh: '05 · 分子、固体与512原子缺陷基准', en: '05 · Molecules, Solids & 512-Atom Defects' } },
  { id: 'cider-endmatter', label: { zh: '06 · 数值精度、局限与溯源', en: '06 · Precision, Limits & Provenance' } },
]

export const HERO_KPIS: ReadonlyArray<{
  value: string
  label: Record<Lang, string>
  note: Record<Lang, string>
}> = [
  {
    value: '2.36 kcal/mol',
    label: { zh: 'PW6B95/NL-MGGA-DTR MoM', en: 'PW6B95/NL-MGGA-DTR MoM' },
    note: { zh: 'GMTKN55 全集优于 B3LYP (2.93) 与 PBE0 (2.60)', en: 'Beats B3LYP (2.93) & PBE0 (2.60) on GMTKN55' },
  },
  {
    value: '0.71 → 0.58 eV',
    label: { zh: '255 固体带隙 MAE', en: '255-Solid Band Gap MAE' },
    note: { zh: 'α=0.25 优于 r²SCAN (0.87)；α=0.35 接近 HSE06 (0.53)', en: 'α=0.25 beats r²SCAN (0.87); α=0.35 nears HSE06 (0.53)' },
  },
  {
    value: '137 s vs 897 s',
    label: { zh: '216 原子金刚石超胞壁时', en: '216-Atom Diamond Wall Time' },
    note: { zh: 'GPAW CIDER 比 QE ACE-PBE0 快 ~6.5×，且与 k 点数无关', en: '~6.5× faster than QE ACE-PBE0; k-point independent' },
  },
  {
    value: '0 / 2,462',
    label: { zh: 'GMTKN55 SCF 异常数', en: 'GMTKN55 SCF Failures' },
    note: { zh: 'DTR 多样性划分+PBE 基线全部达到 10⁻⁴ E_h 轨道梯度收敛', en: 'All 2,462 SPs converge ≤10⁻⁴ E_h gradient with DTR' },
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
    badge: { zh: '核心矛盾 · 物理与效率', en: 'Core Dilemma · Physics vs Cost' },
    accent: 'border-amber-600/30 bg-amber-500/10 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
    title: {
      zh: '半局域的物理上限 vs 精确交换的平面波瓶颈',
      en: 'Semilocal Ceilings vs Plane-Wave Exact Exchange Bottleneck',
    },
    verdict: {
      zh: '传统 LDA/GGA 缺乏导数不连续性，meta-GGA 仍局限于局部信息而在能隙与结合能间顾此失彼；杂化泛函在固体平面波中代价高昂。',
      en: 'GGAs lack derivative discontinuity; semilocal meta-GGAs face trade-offs between band gaps and atomization energies; hybrids are prohibitive in large solids.',
    },
    points: {
      zh: [
        'Table I：1e 离域体系下，SL-MGGA 无法利用 α(≡0) 识别多中心离域（MAD 4.8 kcal/mol）',
        'Table I：2e He 体系下，纯密度 NL-GGA 缺乏 τ 导数不连续性（MAD 5.5 vs NL-MGGA 2.7）',
        '因此必须同时保留半局域动能密度 τ 与非局域密度特征 Gᵢ（非冗余互补）',
      ],
      en: [
        'Table I (1e): α≡0 on 1-electron densities leaves SL-MGGA blind to delocalization (4.8 kcal/mol MAD)',
        'Table I (2e): orbital-free NL-GGA misses integer-electron derivative discontinuity (5.5 vs 2.7)',
        'Combining semilocal τ and nonlocal density integrals Gᵢ provides non-redundant information',
      ],
    },
  },
  {
    badge: { zh: '数值突破 · 双端加速', en: 'Algorithmic Leap · GTO & PAW' },
    accent: 'border-blue-600/30 bg-blue-500/10 text-blue-800 dark:border-blue-400/30 dark:text-blue-300',
    title: {
      zh: '辅助基分解 + PAW 增广，把 O(N_grid²) 压到准线性',
      en: 'Auxiliary Expansion + PAW Augmentation Cuts O(N_grid²) to Θ(N log N)',
    },
    verdict: {
      zh: '沿用 Román-Pérez–Soler 可分离核展开，并首创 PAW 核区–伪特征双基拟合校正（gᵢᴬ, hⱼᴬ），使固体计算不依赖 k 点数且具备解析力与应力。',
      en: 'Adapts Román–Pérez–Soler kernel separation with a new PAW core/pseudo-feature regression (gᵢᴬ, hⱼᴬ), achieving k-independent Θ(N log N) scaling with exact forces & stress.',
    },
    points: {
      zh: [
        '分子 PySCF 辅助基与直接数值积分在 13 分子原子化能上 MAD 仅 0.60 meV（Table S15）',
        'PySCF 全电子与 GPAW PAW 偏差 0.045 eV，略低于 PBE 自身码间差异 0.052 eV（Table S16）',
        '训练后加性高斯过程（Eq. 59）映射为三维三次样条求和，推理脱离训练点数限制',
      ],
      en: [
        'PySCF auxiliary expansion matches direct numerical integration to 0.60 meV MAD (Table S15)',
        'PySCF vs GPAW PAW discrepancy is 0.045 eV—no larger than PBE’s 0.052 eV (Table S16)',
        'Post-training additive GP (Eq. 59) maps to a sum of 3D cubic splines for fast inference',
      ],
    },
  },
  {
    badge: { zh: '零实验标签 · 强迁移性', en: 'Ab Initio Labels · Transferable' },
    accent: 'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/30 dark:text-emerald-300',
    title: {
      zh: '仅拟合精确交换能差：仅 9 个固体即跨尺度迁移至 512 原子缺陷',
      en: 'Fit Only to Exact Exchange: 9 Solids Generalize to 512-Atom Si Defects',
    },
    verdict: {
      zh: '不依赖 CCSD(T) 或实验带隙，直接通过总能量差协方差矩阵（Nyström 稀疏 GP）拟合 PBE 轨道下的精确交换能差，代入杂化泛函即生效。',
      en: 'Trained solely on exact-exchange energy differences via Nyström sparse GP covariance without experimental gaps, directly serving as a drop-in HF-exchange surrogate.',
    },
    points: {
      zh: [
        'PW6B95/NL-MGGA-DTR 在 GMTKN55 上 WTMAD-2 = 6.29，MoM = 2.36 kcal/mol',
        '216 原子 C/Si 中性空位形成能偏差 PBE0 仅 0.18 / 0.23 eV（Table V）',
        '512 原子 Si 带电缺陷转变能级（P, B, S, Cu⁻/²⁻）与实验吻合至 ≤0.10 eV（Fig. 9）',
      ],
      en: [
        'PW6B95/NL-MGGA-DTR attains GMTKN55 WTMAD-2 = 6.29 and MoM = 2.36 kcal/mol',
        '216-atom C/Si neutral vacancy formation energies match PBE0 within 0.18 / 0.23 eV (Table V)',
        '512-atom Si defect levels (P, B, S, Cu⁻/²⁻) match experiment within ≤0.10 eV (Fig. 9)',
      ],
    },
  },
]

// Table I (p. 14): 1-electron and 2-electron test sets MAD vs Hartree-Fock (kcal/mol)
export interface Table1Row {
  model: 'SL-GGA' | 'NL-GGA' | 'SL-MGGA' | 'NL-MGGA'
  hasNonlocal: boolean
  hasTau: boolean
  mad1e: number
  mad2e: number
}

export const TABLE_I_MODEL_ABLATION: readonly Table1Row[] = [
  { model: 'SL-GGA', hasNonlocal: false, hasTau: false, mad1e: 2.9, mad2e: 8.7 },
  { model: 'NL-GGA', hasNonlocal: true, hasTau: false, mad1e: 2.5, mad2e: 5.5 },
  { model: 'SL-MGGA', hasNonlocal: false, hasTau: true, mad1e: 4.8, mad2e: 3.9 },
  { model: 'NL-MGGA', hasNonlocal: true, hasTau: true, mad1e: 1.1, mad2e: 2.7 },
]

// Table II (p. 15): Number of GMTKN55 systems failing tight SCF convergence (10^-8 Eh energy, 10^-4 Eh orbital gradient)
export const TABLE_II_SCF_CONVERGENCE: ReadonlyArray<{
  functional: string
  baseline: string
  trainingSplit: string
  unconvergedCount: number
}> = [
  { functional: 'SL-GGA', baseline: 'Chachiyo', trainingSplit: '12 subsets (280/163/1062)', unconvergedCount: 10 },
  { functional: 'NL-GGA', baseline: 'Chachiyo', trainingSplit: '12 subsets (280/163/1062)', unconvergedCount: 16 },
  { functional: 'SL-MGGA', baseline: 'Chachiyo', trainingSplit: '12 subsets (280/163/1062)', unconvergedCount: 5 },
  { functional: 'NL-MGGA', baseline: 'Chachiyo', trainingSplit: '12 subsets (280/163/1062)', unconvergedCount: 3 },
  { functional: 'NL-MGGA-PBE', baseline: 'PBE', trainingSplit: '12 subsets (280/163/1062)', unconvergedCount: 1 },
  { functional: 'NL-MGGA-DTR', baseline: 'PBE', trainingSplit: 'DTR pivoted (225/75/1205)', unconvergedCount: 0 },
]

// Table S7 & Table VI (p. 26 & p. 42): Selected model hyperparameters
export const CIDER_HYPERPARAMS_TABLE: ReadonlyArray<{
  nameInPaper: string
  codeName: string
  baseline: 'Chachiyo' | 'PBE'
  R1: number
  R2: number
  scheme: 'S1' | '–'
  A: number | null
  D: number | null
  valLoss: number | null
}> = [
  { nameInPaper: 'SL-GGA', codeName: 'SL_GGA_VC_000', baseline: 'Chachiyo', R1: 8, R2: 0.5, scheme: '–', A: null, D: null, valLoss: 7.035046 },
  { nameInPaper: 'NL-GGA', codeName: 'NL_GGA_VC_004', baseline: 'Chachiyo', R1: 20.0, R2: 1.0, scheme: 'S1', A: 1, D: 0.5, valLoss: 3.904467 },
  { nameInPaper: 'SL-MGGA', codeName: 'SL_MGGA_VC_006', baseline: 'Chachiyo', R1: 64, R2: 0.5, scheme: '–', A: null, D: null, valLoss: 3.218994 },
  { nameInPaper: 'NL-MGGA', codeName: 'NL_MGGA_VC_005', baseline: 'Chachiyo', R1: 1.0, R2: 1.0, scheme: 'S1', A: 1, D: 1, valLoss: 1.895010 },
  { nameInPaper: 'NL-MGGA-PBE', codeName: 'NL_MGGA_VP_007', baseline: 'PBE', R1: 0.05, R2: 1.0, scheme: 'S1', A: 1, D: 1, valLoss: 1.930917 },
  { nameInPaper: 'NL-MGGA-DTR', codeName: 'NL_MGGA_VP_DTR', baseline: 'PBE', R1: 0.1, R2: 1.0, scheme: 'S1', A: 1, D: 1, valLoss: null },
]

// Supplemental Section S1 & Fig. 5 (pp. 15, 36-39): Aggregate GMTKN55 metrics (kcal/mol)
export interface GmtknSummaryModel {
  key:
    | 'PBE'
    | 'revPBE'
    | 'r2SCAN'
    | 'B97M_V'
    | 'B3LYP'
    | 'PBE0'
    | 'wB97X_V'
    | 'PW6B95'
    | 'wB97M_V'
    | 'PBE0_SL_GGA'
    | 'PBE0_NL_GGA'
    | 'PBE0_SL_MGGA'
    | 'PW6B95_SL_MGGA'
    | 'PBE0_NL_MGGA'
    | 'PBE0_NL_MGGA_PBE'
    | 'PW6B95_NL_MGGA_PBE'
    | 'PBE0_NL_MGGA_DTR'
    | 'PW6B95_NL_MGGA_DTR'
  label: string
  family: 'Semilocal' | 'Hybrid' | 'CIDER-PBE0' | 'CIDER-PW6B95'
  wt2All: number
  momAll: number
  madAll: number
  madDtrTest: number
  wt2DtrTest: number
}

export const GMTKN55_BENCHMARK_SUMMARY: readonly GmtknSummaryModel[] = [
  { key: 'PBE', label: 'PBE', family: 'Semilocal', wt2All: 10.02, momAll: 4.16, madAll: 4.92, madDtrTest: 5.54, wt2DtrTest: 11.41 },
  { key: 'revPBE', label: 'revPBE', family: 'Semilocal', wt2All: 8.46, momAll: 3.73, madAll: 3.95, madDtrTest: 4.24, wt2DtrTest: 9.43 },
  { key: 'r2SCAN', label: 'r²SCAN', family: 'Semilocal', wt2All: 7.19, momAll: 3.03, madAll: 2.91, madDtrTest: 3.14, wt2DtrTest: 7.98 },
  { key: 'B97M_V', label: 'B97M-V', family: 'Semilocal', wt2All: 5.56, momAll: 2.67, madAll: 2.83, madDtrTest: 2.91, wt2DtrTest: 6.04 },
  { key: 'B3LYP', label: 'B3LYP', family: 'Hybrid', wt2All: 6.24, momAll: 2.93, madAll: 2.91, madDtrTest: 3.07, wt2DtrTest: 6.89 },
  { key: 'PBE0', label: 'PBE0', family: 'Hybrid', wt2All: 6.16, momAll: 2.60, madAll: 2.56, madDtrTest: 2.79, wt2DtrTest: 6.97 },
  { key: 'wB97X_V', label: 'ωB97X-V', family: 'Hybrid', wt2All: 3.88, momAll: 2.47, madAll: 2.51, madDtrTest: 2.57, wt2DtrTest: 4.06 },
  { key: 'PW6B95', label: 'PW6B95', family: 'Hybrid', wt2All: 5.39, momAll: 1.92, madAll: 1.83, madDtrTest: 1.97, wt2DtrTest: 6.01 },
  { key: 'wB97M_V', label: 'ωB97M-V', family: 'Hybrid', wt2All: 3.13, momAll: 1.78, madAll: 1.59, madDtrTest: 1.60, wt2DtrTest: 3.27 },
  { key: 'PBE0_SL_GGA', label: 'PBE0/SL-GGA', family: 'CIDER-PBE0', wt2All: 10.82, momAll: 4.15, madAll: 4.08, madDtrTest: 4.46, wt2DtrTest: 12.17 },
  { key: 'PBE0_NL_GGA', label: 'PBE0/NL-GGA', family: 'CIDER-PBE0', wt2All: 9.88, momAll: 3.48, madAll: 3.39, madDtrTest: 3.68, wt2DtrTest: 10.88 },
  { key: 'PBE0_SL_MGGA', label: 'PBE0/SL-MGGA', family: 'CIDER-PBE0', wt2All: 7.86, momAll: 3.30, madAll: 3.12, madDtrTest: 3.36, wt2DtrTest: 8.68 },
  { key: 'PW6B95_SL_MGGA', label: 'PW6B95/SL-MGGA', family: 'CIDER-PW6B95', wt2All: 7.99, momAll: 2.81, madAll: 2.56, madDtrTest: 2.75, wt2DtrTest: 8.82 },
  { key: 'PBE0_NL_MGGA', label: 'PBE0/NL-MGGA', family: 'CIDER-PBE0', wt2All: 6.59, momAll: 2.71, madAll: 2.67, madDtrTest: 2.83, wt2DtrTest: 7.32 },
  { key: 'PBE0_NL_MGGA_PBE', label: 'PBE0/NL-MGGA-PBE', family: 'CIDER-PBE0', wt2All: 6.62, momAll: 2.70, madAll: 2.67, madDtrTest: 2.83, wt2DtrTest: 7.37 },
  { key: 'PW6B95_NL_MGGA_PBE', label: 'PW6B95/NL-MGGA-PBE', family: 'CIDER-PW6B95', wt2All: 6.58, momAll: 2.28, madAll: 2.06, madDtrTest: 2.19, wt2DtrTest: 7.25 },
  { key: 'PBE0_NL_MGGA_DTR', label: 'PBE0/NL-MGGA-DTR', family: 'CIDER-PBE0', wt2All: 7.32, momAll: 3.03, madAll: 3.03, madDtrTest: 3.31, wt2DtrTest: 8.31 },
  { key: 'PW6B95_NL_MGGA_DTR', label: 'PW6B95/NL-MGGA-DTR', family: 'CIDER-PW6B95', wt2All: 6.29, momAll: 2.36, madAll: 2.31, madDtrTest: 2.55, wt2DtrTest: 7.07 },
]

export type CiderGmtknCategory = 'small' | 'big' | 'barrier' | 'inter-nci' | 'intra-nci'

export interface CiderGmtknSubsetRow {
  code: string
  category: CiderGmtknCategory
  PBE: number
  r2SCAN: number
  B97M_V: number
  PBE0: number
  PW6B95: number
  wB97X_V: number
  wB97M_V: number
  PBE0_SL_MGGA: number
  PBE0_NL_MGGA: number
  PBE0_NL_MGGA_DTR: number
  PW6B95_NL_MGGA_DTR: number
}

// Verbatim Section S1 (pp. 35-38): All 55 GMTKN55 subsets (kcal/mol MAD, def2-QZVPPD + D4 / VV10).
export const GMTKN55_ALL_55_SUBSETS: readonly CiderGmtknSubsetRow[] = [
  // small (18)
  { code: 'W4-11', category: 'small', PBE: 15.67, r2SCAN: 3.87, B97M_V: 2.88, PBE0: 3.47, PW6B95: 2.37, wB97X_V: 2.84, wB97M_V: 2.11, PBE0_SL_MGGA: 3.79, PBE0_NL_MGGA: 3.42, PBE0_NL_MGGA_DTR: 3.97, PW6B95_NL_MGGA_DTR: 3.39 },
  { code: 'G21EA', category: 'small', PBE: 2.34, r2SCAN: 3.83, B97M_V: 2.06, PBE0: 2.81, PW6B95: 1.98, wB97X_V: 2.54, wB97M_V: 2.24, PBE0_SL_MGGA: 3.53, PBE0_NL_MGGA: 3.45, PBE0_NL_MGGA_DTR: 3.32, PW6B95_NL_MGGA_DTR: 2.46 },
  { code: 'G21IP', category: 'small', PBE: 3.73, r2SCAN: 4.66, B97M_V: 3.04, PBE0: 3.64, PW6B95: 2.78, wB97X_V: 3.06, wB97M_V: 2.90, PBE0_SL_MGGA: 4.51, PBE0_NL_MGGA: 3.88, PBE0_NL_MGGA_DTR: 4.01, PW6B95_NL_MGGA_DTR: 2.75 },
  { code: 'DIPCS10', category: 'small', PBE: 4.23, r2SCAN: 5.14, B97M_V: 4.60, PBE0: 2.93, PW6B95: 2.79, wB97X_V: 4.06, wB97M_V: 5.09, PBE0_SL_MGGA: 5.29, PBE0_NL_MGGA: 3.22, PBE0_NL_MGGA_DTR: 3.81, PW6B95_NL_MGGA_DTR: 3.26 },
  { code: 'PA26', category: 'small', PBE: 1.82, r2SCAN: 2.40, B97M_V: 3.24, PBE0: 2.29, PW6B95: 2.04, wB97X_V: 2.54, wB97M_V: 1.50, PBE0_SL_MGGA: 4.43, PBE0_NL_MGGA: 2.83, PBE0_NL_MGGA_DTR: 3.60, PW6B95_NL_MGGA_DTR: 3.54 },
  { code: 'SIE4x4', category: 'small', PBE: 23.42, r2SCAN: 18.02, B97M_V: 16.15, PBE0: 14.18, PW6B95: 15.23, wB97X_V: 11.38, wB97M_V: 10.62, PBE0_SL_MGGA: 17.07, PBE0_NL_MGGA: 15.83, PBE0_NL_MGGA_DTR: 17.17, PW6B95_NL_MGGA_DTR: 18.66 },
  { code: 'ALKBDE10', category: 'small', PBE: 6.45, r2SCAN: 5.02, B97M_V: 4.04, PBE0: 5.55, PW6B95: 3.82, wB97X_V: 4.06, wB97M_V: 3.73, PBE0_SL_MGGA: 6.70, PBE0_NL_MGGA: 5.85, PBE0_NL_MGGA_DTR: 5.59, PW6B95_NL_MGGA_DTR: 4.03 },
  { code: 'YBDE18', category: 'small', PBE: 4.92, r2SCAN: 3.37, B97M_V: 4.41, PBE0: 0.96, PW6B95: 2.97, wB97X_V: 2.06, wB97M_V: 2.98, PBE0_SL_MGGA: 3.17, PBE0_NL_MGGA: 1.04, PBE0_NL_MGGA_DTR: 1.55, PW6B95_NL_MGGA_DTR: 3.64 },
  { code: 'AL2X6', category: 'small', PBE: 1.60, r2SCAN: 1.58, B97M_V: 1.53, PBE0: 1.32, PW6B95: 0.60, wB97X_V: 1.21, wB97M_V: 1.31, PBE0_SL_MGGA: 1.38, PBE0_NL_MGGA: 1.48, PBE0_NL_MGGA_DTR: 1.32, PW6B95_NL_MGGA_DTR: 0.94 },
  { code: 'HEAVYSB11', category: 'small', PBE: 3.37, r2SCAN: 3.31, B97M_V: 2.18, PBE0: 1.75, PW6B95: 2.26, wB97X_V: 1.44, wB97M_V: 2.70, PBE0_SL_MGGA: 2.23, PBE0_NL_MGGA: 2.01, PBE0_NL_MGGA_DTR: 1.72, PW6B95_NL_MGGA_DTR: 2.21 },
  { code: 'NBPRC', category: 'small', PBE: 2.37, r2SCAN: 1.52, B97M_V: 1.78, PBE0: 3.07, PW6B95: 1.41, wB97X_V: 1.49, wB97M_V: 0.94, PBE0_SL_MGGA: 2.17, PBE0_NL_MGGA: 2.97, PBE0_NL_MGGA_DTR: 3.09, PW6B95_NL_MGGA_DTR: 1.60 },
  { code: 'ALK8', category: 'small', PBE: 2.26, r2SCAN: 2.87, B97M_V: 2.65, PBE0: 2.41, PW6B95: 2.43, wB97X_V: 0.92, wB97M_V: 2.50, PBE0_SL_MGGA: 5.06, PBE0_NL_MGGA: 3.22, PBE0_NL_MGGA_DTR: 2.92, PW6B95_NL_MGGA_DTR: 2.42 },
  { code: 'RC21', category: 'small', PBE: 6.68, r2SCAN: 4.98, B97M_V: 3.47, PBE0: 5.48, PW6B95: 3.13, wB97X_V: 3.50, wB97M_V: 1.82, PBE0_SL_MGGA: 5.70, PBE0_NL_MGGA: 5.86, PBE0_NL_MGGA_DTR: 6.65, PW6B95_NL_MGGA_DTR: 4.43 },
  { code: 'G2RC', category: 'small', PBE: 6.77, r2SCAN: 5.55, B97M_V: 4.44, PBE0: 6.62, PW6B95: 3.10, wB97X_V: 3.85, wB97M_V: 2.02, PBE0_SL_MGGA: 6.88, PBE0_NL_MGGA: 6.69, PBE0_NL_MGGA_DTR: 7.54, PW6B95_NL_MGGA_DTR: 4.01 },
  { code: 'BH76RC', category: 'small', PBE: 4.20, r2SCAN: 2.98, B97M_V: 2.02, PBE0: 2.18, PW6B95: 1.19, wB97X_V: 1.50, wB97M_V: 0.86, PBE0_SL_MGGA: 2.78, PBE0_NL_MGGA: 2.27, PBE0_NL_MGGA_DTR: 2.77, PW6B95_NL_MGGA_DTR: 1.59 },
  { code: 'FH51', category: 'small', PBE: 3.06, r2SCAN: 2.16, B97M_V: 2.17, PBE0: 2.71, PW6B95: 1.48, wB97X_V: 2.22, wB97M_V: 0.95, PBE0_SL_MGGA: 2.83, PBE0_NL_MGGA: 2.95, PBE0_NL_MGGA_DTR: 3.23, PW6B95_NL_MGGA_DTR: 1.81 },
  { code: 'TAUT15', category: 'small', PBE: 1.80, r2SCAN: 1.57, B97M_V: 0.89, PBE0: 1.13, PW6B95: 0.92, wB97X_V: 0.71, wB97M_V: 0.33, PBE0_SL_MGGA: 1.64, PBE0_NL_MGGA: 1.49, PBE0_NL_MGGA_DTR: 1.52, PW6B95_NL_MGGA_DTR: 1.38 },
  { code: 'DC13', category: 'small', PBE: 8.99, r2SCAN: 7.71, B97M_V: 5.20, PBE0: 8.32, PW6B95: 6.40, wB97X_V: 6.47, wB97M_V: 5.30, PBE0_SL_MGGA: 8.14, PBE0_NL_MGGA: 9.84, PBE0_NL_MGGA_DTR: 8.10, PW6B95_NL_MGGA_DTR: 6.25 },
  // big (9)
  { code: 'MB16-43', category: 'big', PBE: 24.88, r2SCAN: 14.12, B97M_V: 36.76, PBE0: 15.75, PW6B95: 9.30, wB97X_V: 33.98, wB97M_V: 15.35, PBE0_SL_MGGA: 16.53, PBE0_NL_MGGA: 17.29, PBE0_NL_MGGA_DTR: 18.88, PW6B95_NL_MGGA_DTR: 12.00 },
  { code: 'DARC', category: 'big', PBE: 3.13, r2SCAN: 2.70, B97M_V: 3.50, PBE0: 3.93, PW6B95: 2.73, wB97X_V: 4.31, wB97M_V: 0.71, PBE0_SL_MGGA: 3.36, PBE0_NL_MGGA: 4.18, PBE0_NL_MGGA_DTR: 3.94, PW6B95_NL_MGGA_DTR: 3.23 },
  { code: 'RSE43', category: 'big', PBE: 3.00, r2SCAN: 1.54, B97M_V: 2.13, PBE0: 1.50, PW6B95: 2.16, wB97X_V: 0.99, wB97M_V: 0.79, PBE0_SL_MGGA: 1.38, PBE0_NL_MGGA: 1.50, PBE0_NL_MGGA_DTR: 1.60, PW6B95_NL_MGGA_DTR: 2.34 },
  { code: 'BSR36', category: 'big', PBE: 2.30, r2SCAN: 0.46, B97M_V: 0.21, PBE0: 2.76, PW6B95: 2.07, wB97X_V: 2.02, wB97M_V: 0.43, PBE0_SL_MGGA: 4.08, PBE0_NL_MGGA: 0.65, PBE0_NL_MGGA_DTR: 2.59, PW6B95_NL_MGGA_DTR: 2.03 },
  { code: 'CDIE20', category: 'big', PBE: 1.69, r2SCAN: 1.61, B97M_V: 1.62, PBE0: 1.28, PW6B95: 1.11, wB97X_V: 0.62, wB97M_V: 0.59, PBE0_SL_MGGA: 1.67, PBE0_NL_MGGA: 1.53, PBE0_NL_MGGA_DTR: 1.68, PW6B95_NL_MGGA_DTR: 1.56 },
  { code: 'ISO34', category: 'big', PBE: 1.48, r2SCAN: 1.29, B97M_V: 1.45, PBE0: 1.43, PW6B95: 1.19, wB97X_V: 1.16, wB97M_V: 0.62, PBE0_SL_MGGA: 1.53, PBE0_NL_MGGA: 1.49, PBE0_NL_MGGA_DTR: 1.53, PW6B95_NL_MGGA_DTR: 1.27 },
  { code: 'ISOL24', category: 'big', PBE: 4.17, r2SCAN: 4.02, B97M_V: 4.09, PBE0: 2.07, PW6B95: 3.22, wB97X_V: 2.97, wB97M_V: 1.59, PBE0_SL_MGGA: 2.62, PBE0_NL_MGGA: 2.89, PBE0_NL_MGGA_DTR: 2.57, PW6B95_NL_MGGA_DTR: 3.94 },
  { code: 'C60ISO', category: 'big', PBE: 11.35, r2SCAN: 5.65, B97M_V: 4.89, PBE0: 2.32, PW6B95: 2.30, wB97X_V: 13.65, wB97M_V: 11.82, PBE0_SL_MGGA: 6.79, PBE0_NL_MGGA: 5.35, PBE0_NL_MGGA_DTR: 5.23, PW6B95_NL_MGGA_DTR: 5.60 },
  { code: 'PArel', category: 'big', PBE: 1.77, r2SCAN: 1.54, B97M_V: 1.36, PBE0: 1.19, PW6B95: 0.94, wB97X_V: 0.63, wB97M_V: 0.59, PBE0_SL_MGGA: 1.58, PBE0_NL_MGGA: 1.47, PBE0_NL_MGGA_DTR: 1.50, PW6B95_NL_MGGA_DTR: 1.25 },
  // barrier (7)
  { code: 'BH76', category: 'barrier', PBE: 9.28, r2SCAN: 6.99, B97M_V: 4.16, PBE0: 4.19, PW6B95: 3.31, wB97X_V: 1.68, wB97M_V: 1.33, PBE0_SL_MGGA: 6.28, PBE0_NL_MGGA: 4.68, PBE0_NL_MGGA_DTR: 5.53, PW6B95_NL_MGGA_DTR: 4.91 },
  { code: 'BHPERI', category: 'barrier', PBE: 6.79, r2SCAN: 4.65, B97M_V: 1.16, PBE0: 3.27, PW6B95: 1.31, wB97X_V: 2.11, wB97M_V: 1.14, PBE0_SL_MGGA: 5.44, PBE0_NL_MGGA: 3.02, PBE0_NL_MGGA_DTR: 4.44, PW6B95_NL_MGGA_DTR: 2.35 },
  { code: 'BHDIV10', category: 'barrier', PBE: 8.89, r2SCAN: 6.11, B97M_V: 2.90, PBE0: 4.81, PW6B95: 2.84, wB97X_V: 0.87, wB97M_V: 1.28, PBE0_SL_MGGA: 7.06, PBE0_NL_MGGA: 4.41, PBE0_NL_MGGA_DTR: 5.65, PW6B95_NL_MGGA_DTR: 3.82 },
  { code: 'INV24', category: 'barrier', PBE: 2.95, r2SCAN: 2.12, B97M_V: 1.87, PBE0: 1.13, PW6B95: 1.28, wB97X_V: 1.63, wB97M_V: 1.24, PBE0_SL_MGGA: 2.47, PBE0_NL_MGGA: 2.16, PBE0_NL_MGGA_DTR: 2.01, PW6B95_NL_MGGA_DTR: 1.82 },
  { code: 'BHROT27', category: 'barrier', PBE: 0.47, r2SCAN: 0.76, B97M_V: 0.69, PBE0: 0.58, PW6B95: 0.57, wB97X_V: 0.31, wB97M_V: 0.22, PBE0_SL_MGGA: 0.64, PBE0_NL_MGGA: 0.94, PBE0_NL_MGGA_DTR: 0.80, PW6B95_NL_MGGA_DTR: 0.82 },
  { code: 'PX13', category: 'barrier', PBE: 11.78, r2SCAN: 8.81, B97M_V: 1.15, PBE0: 6.38, PW6B95: 1.53, wB97X_V: 2.43, wB97M_V: 1.74, PBE0_SL_MGGA: 9.36, PBE0_NL_MGGA: 1.71, PBE0_NL_MGGA_DTR: 4.90, PW6B95_NL_MGGA_DTR: 1.44 },
  { code: 'WCPT18', category: 'barrier', PBE: 9.08, r2SCAN: 5.99, B97M_V: 1.42, PBE0: 4.17, PW6B95: 1.50, wB97X_V: 1.58, wB97M_V: 1.23, PBE0_SL_MGGA: 6.60, PBE0_NL_MGGA: 3.20, PBE0_NL_MGGA_DTR: 4.80, PW6B95_NL_MGGA_DTR: 2.22 },
  // inter-nci (12)
  { code: 'RG18', category: 'inter-nci', PBE: 0.23, r2SCAN: 0.16, B97M_V: 0.07, PBE0: 0.07, PW6B95: 0.22, wB97X_V: 0.07, wB97M_V: 0.06, PBE0_SL_MGGA: 0.14, PBE0_NL_MGGA: 0.12, PBE0_NL_MGGA_DTR: 0.08, PW6B95_NL_MGGA_DTR: 0.17 },
  { code: 'ADIM6', category: 'inter-nci', PBE: 0.10, r2SCAN: 0.34, B97M_V: 0.16, PBE0: 0.16, PW6B95: 0.36, wB97X_V: 0.13, wB97M_V: 0.11, PBE0_SL_MGGA: 0.99, PBE0_NL_MGGA: 0.47, PBE0_NL_MGGA_DTR: 0.16, PW6B95_NL_MGGA_DTR: 0.49 },
  { code: 'S22', category: 'inter-nci', PBE: 0.37, r2SCAN: 0.24, B97M_V: 0.24, PBE0: 0.38, PW6B95: 0.22, wB97X_V: 0.21, wB97M_V: 0.22, PBE0_SL_MGGA: 0.40, PBE0_NL_MGGA: 0.44, PBE0_NL_MGGA_DTR: 0.43, PW6B95_NL_MGGA_DTR: 0.22 },
  { code: 'S66', category: 'inter-nci', PBE: 0.32, r2SCAN: 0.26, B97M_V: 0.14, PBE0: 0.31, PW6B95: 0.14, wB97X_V: 0.09, wB97M_V: 0.09, PBE0_SL_MGGA: 0.42, PBE0_NL_MGGA: 0.42, PBE0_NL_MGGA_DTR: 0.36, PW6B95_NL_MGGA_DTR: 0.15 },
  { code: 'HEAVY28', category: 'inter-nci', PBE: 0.23, r2SCAN: 0.33, B97M_V: 0.21, PBE0: 0.18, PW6B95: 0.29, wB97X_V: 0.17, wB97M_V: 0.18, PBE0_SL_MGGA: 0.49, PBE0_NL_MGGA: 0.28, PBE0_NL_MGGA_DTR: 0.20, PW6B95_NL_MGGA_DTR: 0.33 },
  { code: 'WATER27', category: 'inter-nci', PBE: 7.59, r2SCAN: 6.30, B97M_V: 1.22, PBE0: 4.92, PW6B95: 1.58, wB97X_V: 1.04, wB97M_V: 0.57, PBE0_SL_MGGA: 4.26, PBE0_NL_MGGA: 4.30, PBE0_NL_MGGA_DTR: 5.67, PW6B95_NL_MGGA_DTR: 1.19 },
  { code: 'CARBHB12', category: 'inter-nci', PBE: 1.70, r2SCAN: 1.06, B97M_V: 0.28, PBE0: 1.26, PW6B95: 0.33, wB97X_V: 0.30, wB97M_V: 0.19, PBE0_SL_MGGA: 1.12, PBE0_NL_MGGA: 0.99, PBE0_NL_MGGA_DTR: 1.20, PW6B95_NL_MGGA_DTR: 0.38 },
  { code: 'PNICO23', category: 'inter-nci', PBE: 1.24, r2SCAN: 0.76, B97M_V: 0.21, PBE0: 0.82, PW6B95: 0.31, wB97X_V: 0.19, wB97M_V: 0.23, PBE0_SL_MGGA: 0.60, PBE0_NL_MGGA: 0.75, PBE0_NL_MGGA_DTR: 0.79, PW6B95_NL_MGGA_DTR: 0.35 },
  { code: 'HAL59', category: 'inter-nci', PBE: 1.19, r2SCAN: 0.80, B97M_V: 0.46, PBE0: 0.55, PW6B95: 0.35, wB97X_V: 0.30, wB97M_V: 0.28, PBE0_SL_MGGA: 0.82, PBE0_NL_MGGA: 0.73, PBE0_NL_MGGA_DTR: 0.87, PW6B95_NL_MGGA_DTR: 0.62 },
  { code: 'AHB21', category: 'inter-nci', PBE: 1.19, r2SCAN: 1.27, B97M_V: 0.57, PBE0: 1.28, PW6B95: 0.35, wB97X_V: 0.34, wB97M_V: 0.31, PBE0_SL_MGGA: 1.32, PBE0_NL_MGGA: 0.99, PBE0_NL_MGGA_DTR: 1.18, PW6B95_NL_MGGA_DTR: 0.36 },
  { code: 'CHB6', category: 'inter-nci', PBE: 0.53, r2SCAN: 0.52, B97M_V: 0.90, PBE0: 0.98, PW6B95: 1.14, wB97X_V: 0.73, wB97M_V: 0.78, PBE0_SL_MGGA: 1.03, PBE0_NL_MGGA: 0.84, PBE0_NL_MGGA_DTR: 0.99, PW6B95_NL_MGGA_DTR: 1.14 },
  { code: 'IL16', category: 'inter-nci', PBE: 0.90, r2SCAN: 0.64, B97M_V: 0.50, PBE0: 0.47, PW6B95: 0.72, wB97X_V: 1.00, wB97M_V: 0.89, PBE0_SL_MGGA: 0.70, PBE0_NL_MGGA: 0.84, PBE0_NL_MGGA_DTR: 0.69, PW6B95_NL_MGGA_DTR: 0.51 },
  // intra-nci (9)
  { code: 'IDISP', category: 'intra-nci', PBE: 2.55, r2SCAN: 2.59, B97M_V: 3.19, PBE0: 1.51, PW6B95: 2.22, wB97X_V: 2.59, wB97M_V: 1.63, PBE0_SL_MGGA: 1.96, PBE0_NL_MGGA: 0.88, PBE0_NL_MGGA_DTR: 1.78, PW6B95_NL_MGGA_DTR: 2.29 },
  { code: 'ICONF', category: 'intra-nci', PBE: 0.31, r2SCAN: 0.29, B97M_V: 0.29, PBE0: 0.27, PW6B95: 0.20, wB97X_V: 0.26, wB97M_V: 0.14, PBE0_SL_MGGA: 0.39, PBE0_NL_MGGA: 0.23, PBE0_NL_MGGA_DTR: 0.23, PW6B95_NL_MGGA_DTR: 0.17 },
  { code: 'ACONF', category: 'intra-nci', PBE: 0.08, r2SCAN: 0.18, B97M_V: 0.14, PBE0: 0.06, PW6B95: 0.22, wB97X_V: 0.02, wB97M_V: 0.05, PBE0_SL_MGGA: 0.05, PBE0_NL_MGGA: 0.03, PBE0_NL_MGGA_DTR: 0.11, PW6B95_NL_MGGA_DTR: 0.15 },
  { code: 'Amino20x4', category: 'intra-nci', PBE: 0.33, r2SCAN: 0.19, B97M_V: 0.23, PBE0: 0.25, PW6B95: 0.29, wB97X_V: 0.18, wB97M_V: 0.19, PBE0_SL_MGGA: 0.31, PBE0_NL_MGGA: 0.29, PBE0_NL_MGGA_DTR: 0.28, PW6B95_NL_MGGA_DTR: 0.29 },
  { code: 'PCONF21', category: 'intra-nci', PBE: 1.01, r2SCAN: 0.41, B97M_V: 0.80, PBE0: 0.75, PW6B95: 0.53, wB97X_V: 0.29, wB97M_V: 0.58, PBE0_SL_MGGA: 0.66, PBE0_NL_MGGA: 0.56, PBE0_NL_MGGA_DTR: 0.74, PW6B95_NL_MGGA_DTR: 0.45 },
  { code: 'MCONF', category: 'intra-nci', PBE: 0.48, r2SCAN: 0.45, B97M_V: 0.34, PBE0: 0.27, PW6B95: 0.39, wB97X_V: 0.23, wB97M_V: 0.35, PBE0_SL_MGGA: 0.35, PBE0_NL_MGGA: 0.41, PBE0_NL_MGGA_DTR: 0.39, PW6B95_NL_MGGA_DTR: 0.50 },
  { code: 'SCONF', category: 'intra-nci', PBE: 0.82, r2SCAN: 0.51, B97M_V: 0.21, PBE0: 0.28, PW6B95: 0.26, wB97X_V: 0.16, wB97M_V: 0.13, PBE0_SL_MGGA: 0.24, PBE0_NL_MGGA: 0.16, PBE0_NL_MGGA_DTR: 0.27, PW6B95_NL_MGGA_DTR: 0.24 },
  { code: 'UPU23', category: 'intra-nci', PBE: 0.53, r2SCAN: 0.39, B97M_V: 0.45, PBE0: 0.54, PW6B95: 0.72, wB97X_V: 0.53, wB97M_V: 0.45, PBE0_SL_MGGA: 0.51, PBE0_NL_MGGA: 0.38, PBE0_NL_MGGA_DTR: 0.39, PW6B95_NL_MGGA_DTR: 0.57 },
  { code: 'BUT14DIOL', category: 'intra-nci', PBE: 0.50, r2SCAN: 0.21, B97M_V: 0.19, PBE0: 0.25, PW6B95: 0.28, wB97X_V: 0.04, wB97M_V: 0.04, PBE0_SL_MGGA: 0.18, PBE0_NL_MGGA: 0.25, PBE0_NL_MGGA_DTR: 0.34, PW6B95_NL_MGGA_DTR: 0.18 },
]

// Table III (p. 17) & Table S2 (p. 40): Solid-state band gap statistics (eV / relative)
export const TABLE_III_BANDGAPS_255: ReadonlyArray<{
  metric: string
  desc: Record<Lang, string>
  PBE: number
  r2SCAN: number
  SL_MGGA_025: number
  NL_MGGA_DTR_025: number
  NL_MGGA_DTR_035: number
  HSE06: number
  PBE0: number
}> = [
  { metric: 'ME (eV)', desc: { zh: '平均误差', en: 'Mean error' }, PBE: -1.14, r2SCAN: -0.81, SL_MGGA_025: -0.74, NL_MGGA_DTR_025: -0.61, NL_MGGA_DTR_035: -0.38, HSE06: -0.17, PBE0: 0.40 },
  { metric: 'MAE (eV)', desc: { zh: '平均绝对误差', en: 'Mean absolute error' }, PBE: 1.16, r2SCAN: 0.87, SL_MGGA_025: 0.82, NL_MGGA_DTR_025: 0.71, NL_MGGA_DTR_035: 0.58, HSE06: 0.53, PBE0: 0.73 },
  { metric: 'RMSE (eV)', desc: { zh: '均方根误差', en: 'Root mean square error' }, PBE: 1.50, r2SCAN: 1.18, SL_MGGA_025: 1.10, NL_MGGA_DTR_025: 1.02, NL_MGGA_DTR_035: 0.86, HSE06: 0.80, PBE0: 0.90 },
  { metric: 'MARE', desc: { zh: '平均绝对相对误差', en: 'Mean absolute relative error' }, PBE: 0.53, r2SCAN: 0.41, SL_MGGA_025: 0.41, NL_MGGA_DTR_025: 0.35, NL_MGGA_DTR_035: 0.33, HSE06: 0.33, PBE0: 0.67 },
]

export const TABLE_S2_BANDGAPS_453: ReadonlyArray<{
  metric: string
  PBE: number
  r2SCAN: number
  SL_MGGA_025: number
  NL_MGGA_DTR_025: number
  NL_MGGA_DTR_035: number
  HSE06: number
  PBE0: number
}> = [
  { metric: 'ME (eV)', PBE: -1.03, r2SCAN: -0.68, SL_MGGA_025: -0.61, NL_MGGA_DTR_025: -0.51, NL_MGGA_DTR_035: -0.27, HSE06: -0.10, PBE0: 0.47 },
  { metric: 'MAE (eV)', PBE: 1.05, r2SCAN: 0.77, SL_MGGA_025: 0.74, NL_MGGA_DTR_025: 0.66, NL_MGGA_DTR_035: 0.57, HSE06: 0.53, PBE0: 0.78 },
  { metric: 'RMSE (eV)', PBE: 1.46, r2SCAN: 1.15, SL_MGGA_025: 1.10, NL_MGGA_DTR_025: 1.04, NL_MGGA_DTR_035: 0.93, HSE06: 0.86, PBE0: 0.99 },
  { metric: 'MRE', PBE: -0.42, r2SCAN: -0.22, SL_MGGA_025: -0.18, NL_MGGA_DTR_025: -0.13, NL_MGGA_DTR_035: 0.02, HSE06: 0.10, PBE0: 0.54 },
  { metric: 'MARE', PBE: 0.47, r2SCAN: 0.36, SL_MGGA_025: 0.35, NL_MGGA_DTR_025: 0.32, NL_MGGA_DTR_035: 0.33, HSE06: 0.31, PBE0: 0.62 },
  { metric: 'RMSRE', PBE: 0.55, r2SCAN: 0.52, SL_MGGA_025: 0.51, NL_MGGA_DTR_025: 0.51, NL_MGGA_DTR_035: 0.62, HSE06: 0.67, PBE0: 1.29 },
]

// Table IV (p. 17): 17 iconic solids band gaps (eV)
export interface Table4BandGapRow {
  solid: string
  PBE: number
  r2SCAN: number
  CIDER: number // PBE0/NL-MGGA-DTR
  HSE06: number
  Expt: number
}

export const TABLE_IV_BANDGAPS_17: readonly Table4BandGapRow[] = [
  { solid: 'Si', PBE: 0.57, r2SCAN: 0.76, CIDER: 1.05, HSE06: 1.15, Expt: 1.17 },
  { solid: 'Ge', PBE: 0.12, r2SCAN: 0.48, CIDER: 0.71, HSE06: 0.81, Expt: 0.74 },
  { solid: 'InP', PBE: 0.69, r2SCAN: 1.12, CIDER: 1.47, HSE06: 1.52, Expt: 1.42 },
  { solid: 'GaAs', PBE: 0.59, r2SCAN: 1.08, CIDER: 1.36, HSE06: 1.43, Expt: 1.52 },
  { solid: 'CdSe', PBE: 0.71, r2SCAN: 1.19, CIDER: 1.48, HSE06: 1.69, Expt: 1.74 },
  { solid: 'BP', PBE: 1.25, r2SCAN: 1.42, CIDER: 1.71, HSE06: 1.98, Expt: 2.10 },
  { solid: 'GaP', PBE: 1.61, r2SCAN: 1.88, CIDER: 2.09, HSE06: 2.29, Expt: 2.35 },
  { solid: 'CdS', PBE: 1.20, r2SCAN: 1.65, CIDER: 2.02, HSE06: 2.27, Expt: 2.48 },
  { solid: 'GaN', PBE: 1.88, r2SCAN: 2.33, CIDER: 2.65, HSE06: 3.18, Expt: 3.50 },
  { solid: 'ZnS', PBE: 2.13, r2SCAN: 2.69, CIDER: 3.04, HSE06: 3.37, Expt: 3.72 },
  { solid: 'C', PBE: 4.13, r2SCAN: 4.34, CIDER: 4.70, HSE06: 5.33, Expt: 5.50 },
  { solid: 'BN', PBE: 4.21, r2SCAN: 4.79, CIDER: 5.08, HSE06: 5.63, Expt: 5.96 },
  { solid: 'CaO', PBE: 3.68, r2SCAN: 4.23, CIDER: 4.53, HSE06: 5.32, Expt: 6.88 },
  { solid: 'MgO', PBE: 4.73, r2SCAN: 5.63, CIDER: 6.11, HSE06: 6.42, Expt: 7.67 },
  { solid: 'NaCl', PBE: 5.11, r2SCAN: 5.90, CIDER: 6.32, HSE06: 6.45, Expt: 8.75 },
  { solid: 'LiF', PBE: 9.07, r2SCAN: 10.05, CIDER: 10.40, HSE06: 11.39, Expt: 13.60 },
  { solid: 'Ar', PBE: 8.71, r2SCAN: 9.61, CIDER: 9.71, HSE06: 10.36, Expt: 14.15 },
]

export const TABLE_IV_SUMMARY = {
  ME: { PBE: -1.93, r2SCAN: -1.42, CIDER: -1.11, HSE06: -0.74 },
  MAE: { PBE: 1.93, r2SCAN: 1.42, CIDER: 1.11, HSE06: 0.76 },
  RMSE: { PBE: 2.41, r2SCAN: 1.88, CIDER: 1.66, HSE06: 1.31 },
  MARE: { PBE: 0.45, r2SCAN: 0.29, CIDER: 0.18, HSE06: 0.11 },
} as const

// Fig. 8a (p. 18): 216-atom diamond Γ-point SCF wall times (s) on 1× 64-core Intel Ice Lake node
export const FIG8A_WALL_TIMES: ReadonlyArray<{
  functional: string
  code: 'GPAW' | 'QE'
  category: 'semilocal' | 'cider' | 'hybrid'
  wallTimeSec: number
}> = [
  { functional: 'PBE', code: 'GPAW', category: 'semilocal', wallTimeSec: 60 },
  { functional: 'r²SCAN', code: 'GPAW', category: 'semilocal', wallTimeSec: 79 },
  { functional: 'SL-GGA', code: 'GPAW', category: 'cider', wallTimeSec: 54 },
  { functional: 'NL-GGA', code: 'GPAW', category: 'cider', wallTimeSec: 136 },
  { functional: 'SL-MGGA', code: 'GPAW', category: 'cider', wallTimeSec: 105 },
  { functional: 'NL-MGGA', code: 'GPAW', category: 'cider', wallTimeSec: 167 },
  { functional: 'NL-MGGA-PBE', code: 'GPAW', category: 'cider', wallTimeSec: 166 },
  { functional: 'NL-MGGA-DTR', code: 'GPAW', category: 'cider', wallTimeSec: 137 },
  { functional: 'PBE (QE)', code: 'QE', category: 'semilocal', wallTimeSec: 21 },
  { functional: 'PBE0 (QE ACE)', code: 'QE', category: 'hybrid', wallTimeSec: 897 },
]

// Table V (p. 18): Neutral vacancy formation energies in 216-atom diamond & silicon supercells (eV)
export const TABLE_V_VACANCIES: ReadonlyArray<{
  functional: string
  diamondC: number
  siliconSi: number
}> = [
  { functional: 'PBE', diamondC: 6.47, siliconSi: 3.61 },
  { functional: 'r²SCAN', diamondC: 6.36, siliconSi: 4.19 },
  { functional: 'PBE0/SL-GGA', diamondC: 6.11, siliconSi: 3.48 },
  { functional: 'PBE0/NL-GGA', diamondC: 6.73, siliconSi: 3.50 },
  { functional: 'PBE0/SL-MGGA', diamondC: 6.66, siliconSi: 4.16 },
  { functional: 'PBE0/NL-MGGA', diamondC: 6.77, siliconSi: 4.58 },
  { functional: 'PBE0/NL-MGGA-PBE', diamondC: 6.77, siliconSi: 4.58 },
  { functional: 'PBE0/NL-MGGA-DTR', diamondC: 6.79, siliconSi: 4.42 },
  { functional: 'HSE06 (VASP)', diamondC: 6.96, siliconSi: 4.54 },
  { functional: 'PBE0 (VASP)', diamondC: 6.97, siliconSi: 4.65 },
]

// Table S12 & S13 (p. 45): 512-atom Si charged defect transition levels (eV above VBM)
export const TABLE_S12_SI_BULK: ReadonlyArray<{
  functional: string
  latticeConstA: number
  bandGapEv: number
}> = [
  { functional: 'PBE', latticeConstA: 5.475, bandGapEv: 0.61 },
  { functional: 'PBE0/NL-MGGA-DTR (α=0.25)', latticeConstA: 5.457, bandGapEv: 1.08 },
  { functional: 'PBE0(0.3)/NL-MGGA-DTR', latticeConstA: 5.454, bandGapEv: 1.17 },
  { functional: 'Experimental', latticeConstA: 5.430, bandGapEv: 1.17 },
]

export const TABLE_S13_SI_DEFECTS: ReadonlyArray<{
  defect: string
  level: string
  pbeFr: number
  pbePot: number
  cider025Fr: number
  cider025Pot: number
  cider030Fr: number
  cider030Pot: number
  expt: number | null
}> = [
  { defect: 'Vac_Si', level: '++/+', pbeFr: -0.09, pbePot: 0.06, cider025Fr: -0.01, cider025Pot: 0.14, cider030Fr: -0.01, cider030Pot: 0.14, expt: 0.13 },
  { defect: 'Vac_Si', level: '+/0', pbeFr: -0.04, pbePot: 0.01, cider025Fr: 0.05, cider025Pot: 0.10, cider030Fr: 0.08, cider030Pot: 0.13, expt: 0.05 },
  { defect: 'Vac_Si', level: '++/0', pbeFr: -0.06, pbePot: 0.04, cider025Fr: 0.02, cider025Pot: 0.12, cider030Fr: 0.03, cider030Pot: 0.13, expt: 0.09 },
  { defect: 'Vac_Si', level: '0/-', pbeFr: 0.46, pbePot: 0.41, cider025Fr: 0.71, cider025Pot: 0.66, cider030Fr: 0.76, cider030Pot: 0.71, expt: null },
  { defect: 'Vac_Si', level: '-/--', pbeFr: 0.50, pbePot: 0.35, cider025Fr: 0.84, cider025Pot: 0.69, cider030Fr: 0.92, cider030Pot: 0.77, expt: null },
  { defect: 'Vac_Si', level: '0/--', pbeFr: 0.48, pbePot: 0.38, cider025Fr: 0.77, cider025Pot: 0.68, cider030Fr: 0.84, cider030Pot: 0.74, expt: null },
  { defect: 'P_Si', level: '+/0', pbeFr: 0.53, pbePot: 0.58, cider025Fr: 0.99, cider025Pot: 1.03, cider030Fr: 1.08, cider030Pot: 1.13, expt: 1.12 },
  { defect: 'B_Si', level: '0/-', pbeFr: 0.07, pbePot: 0.02, cider025Fr: 0.07, cider025Pot: 0.02, cider030Fr: 0.08, cider030Pot: 0.03, expt: 0.04 },
  { defect: 'Cu_Si', level: '+/0', pbeFr: 0.04, pbePot: 0.09, cider025Fr: 0.03, cider025Pot: 0.07, cider030Fr: 0.02, cider030Pot: 0.07, expt: 0.21 },
  { defect: 'Cu_Si', level: '0/-', pbeFr: 0.24, pbePot: 0.19, cider025Fr: 0.53, cider025Pot: 0.48, cider030Fr: 0.58, cider030Pot: 0.53, expt: 0.48 },
  { defect: 'Cu_Si', level: '-/--', pbeFr: 0.66, pbePot: 0.52, cider025Fr: 0.91, cider025Pot: 0.76, cider030Fr: 0.97, cider030Pot: 0.82, expt: 1.00 },
  { defect: 'S_Si', level: '++/+', pbeFr: 0.12, pbePot: 0.27, cider025Fr: 0.47, cider025Pot: 0.61, cider030Fr: 0.54, cider030Pot: 0.69, expt: 0.58 },
  { defect: 'S_Si', level: '+/0', pbeFr: 0.41, pbePot: 0.46, cider025Fr: 0.83, cider025Pot: 0.88, cider030Fr: 0.92, cider030Pot: 0.97, expt: 0.85 },
]

// Fig. 10 (p. 21): Defect charge localization metrics within 5 Å sphere
export const FIG10_CHARGE_LOC: ReadonlyArray<{
  defectTransition: string
  pbeMaxDispA: number
  pbeLoc5A: number
  ciderMaxDispA: number
  ciderLoc5A: number
}> = [
  { defectTransition: 'Vac_Si ++/0', pbeMaxDispA: 0.39, pbeLoc5A: 1.03, ciderMaxDispA: 0.46, ciderLoc5A: 1.15 },
  { defectTransition: 'Cu_Si +/0', pbeMaxDispA: 0.01, pbeLoc5A: 0.18, ciderMaxDispA: 0.01, ciderLoc5A: 0.25 },
  { defectTransition: 'Cu_Si 0/-', pbeMaxDispA: 0.16, pbeLoc5A: 0.54, ciderMaxDispA: 0.10, ciderLoc5A: 0.58 },
  { defectTransition: 'Cu_Si -/--', pbeMaxDispA: 0.07, pbeLoc5A: 0.45, ciderMaxDispA: 0.10, ciderLoc5A: 0.56 },
]

// Tables S15 & S16 (p. 47): Numerical precision & code consistency summary (eV)
export const PRECISION_SUMMARY = {
  auxVsNumerical: {
    madFirstTwoRowsEv: 0.00027,
    madHeavyRowEv: 0.00113,
    madAllEv: 0.0006,
    rmsdAllEv: 0.00089,
  },
  pyscfVsGpaw: {
    pbeMadFirstTwoRowsEv: 0.02,
    ciderMadFirstTwoRowsEv: 0.02,
    pbeMadHeavyEv: 0.103,
    ciderMadHeavyEv: 0.086,
    pbeMadAllEv: 0.052,
    ciderMadAllEv: 0.045,
    pbeRmsdAllEv: 0.085,
    ciderRmsdAllEv: 0.071,
  },
  nystromTableS17Mev: {
    momLargeTol1e3: 2.92,
    momSmallTol1e8: 0.15,
    sol62LargeTol1e3: 3.92,
    sol62SmallTol1e8: 0.24,
  },
  sol62LatticeConstantsMaeA: {
    PBE: { train: 0.050, val: 0.057, test: 0.058, all: 0.057, rmse: 0.071, maxErr: 0.159, maxSys: 'Sn' },
    r2SCAN: { train: 0.020, val: 0.029, test: 0.036, all: 0.031, rmse: 0.046, maxErr: 0.165, maxSys: 'Ba' },
    CIDER: { train: 0.031, val: 0.050, test: 0.052, all: 0.048, rmse: 0.070, maxErr: 0.249, maxSys: 'Rb' },
    HSE06: { train: 0.022, val: 0.039, test: 0.038, all: 0.036, rmse: 0.050, maxErr: 0.171, maxSys: 'Rb' },
  },
} as const

// Verbatim structural comparison between CIDER23X (arXiv:2303.00682v4) and Skala-1.1 (arXiv:2506.14665v6)
export const CIDER_VS_SKALA_COMPARISON: ReadonlyArray<{
  dimension: Record<Lang, string>
  cider23x: Record<Lang, string>
  skala11: Record<Lang, string>
}> = [
  {
    dimension: { zh: '学习目标与物理分解', en: 'Target & XC Formulation' },
    cider23x: {
      zh: '仅学习精确交换泛函 E_x，按 α 分数代换入 PBE0/PW6B95（+ D4 色散）',
      en: 'Learns exact exchange E_x only; substituted at fraction α into PBE0/PW6B95 (+ D4)',
    },
    skala11: {
      zh: '直接学习全量交换关联泛函 E_xc = E_x + E_c（仅固定 D3(BJ) 长程色散）',
      en: 'Learns full exchange-correlation E_xc directly (fixed B3LYP-parameterized D3(BJ))',
    },
  },
  {
    dimension: { zh: '非局域特征构造', en: 'Nonlocal Representation' },
    cider23x: {
      zh: '3 个解析尺度不变高斯卷积积分 G₁, G₂, G₃（Eq. 18），内嵌精确均匀缩放不变性',
      en: '3 analytic scale-invariant Gaussian density convolutions G₁–G₃ (Eq. 18), exact uniform scaling',
    },
    skala11: {
      zh: '以原子核为粗粒化中心的多极矩球谐 (ℓ≤3) + 16 尺度径向基 + ν=3 ACE 对称缩并（3 层消息传递）',
      en: 'Atom-centered coarse-point multipoles (ℓ≤3) + 16 radial scales + ν=3 ACE symmetric contraction (3 layers)',
    },
  },
  {
    dimension: { zh: '模型与推理结构', en: 'Model & Inference' },
    cider23x: {
      zh: 'Nyström 稀疏高斯过程 + 加性核（Eq. 59），推理映射到 3D 三次样条求和',
      en: 'Nyström sparse GP with additive kernel (Eq. 59), mapped to sums of 3D cubic splines for inference',
    },
    skala11: {
      zh: '385,217 参数端到端深度等变网络（局域 331,265 + 非局域 53,952）',
      en: '385,217-parameter end-to-end neural network (331,265 local + 53,952 nonlocal)',
    },
  },
  {
    dimension: { zh: '训练数据与规模', en: 'Training Labels' },
    cider23x: {
      zh: '零实验/波函数标签：仅 PBE 轨道下精确交换能差（GMTKN55 子集 + 9 固体 + 6 团簇 + H–Kr 原子）',
      en: 'Zero experimental/WFT labels: E_x^exact differences from PBE orbitals (GMTKN55 subsets + 9 solids + 6 clusters + H–Kr)',
    },
    skala11: {
      zh: '409,424 条 CCSD(T)/CBS (W1-F12/W1w) 高精波函数反应能差，先固定密度预训练再 SCF 微调',
      en: '409,424 CCSD(T)/CBS (W1-F12/W1w) energy differences via 2-stage fixed-density + SCF fine-tuning',
    },
  },
  {
    dimension: { zh: '代码载体与周期性固体支持', en: 'Codes & Periodic Solids' },
    cider23x: {
      zh: '分子 GTO（PySCF 辅助基）+ 周期性平面波 PAW（GPAW Θ(N log N)）；支持能隙、晶格常数与 512 原子硅缺陷',
      en: 'Molecular GTO (PySCF auxiliary basis) + periodic plane-wave PAW (GPAW Θ(N log N)); band gaps, lattices & 512-atom defects',
    },
    skala11: {
      zh: '分子 GTO（PySCF / GauXC GPU 加速）；聚焦主族化学、W4-17、偶极矩密度与分子几何，暂未覆盖周期性固体能带',
      en: 'Molecular GTO (PySCF / GPU GauXC); focuses on main-group thermochemistry, W4-17, dipoles & geometries (no periodic solids yet)',
    },
  },
  {
    dimension: { zh: 'GMTKN55 WTMAD-2（跨基组口径对照）', en: 'GMTKN55 WTMAD-2 (Cross-Paper Context)' },
    cider23x: {
      zh: 'PW6B95/NL-MGGA-DTR = 6.29 kcal/mol（def2-QZVPPD + D4，与同表 ωB97M-V 3.13 / r²SCAN 7.19 同口径）',
      en: 'PW6B95/NL-MGGA-DTR = 6.29 kcal/mol (def2-QZVPPD + D4, same setup as ωB97M-V 3.13 / r²SCAN 7.19)',
    },
    skala11: {
      zh: 'Skala-1.1 = 2.80 kcal/mol（def2-QZVP/ma-def2-QZVP + D3(BJ)，超越同表 ωB97M-V 3.23 / r²SCAN 7.25）',
      en: 'Skala-1.1 = 2.80 kcal/mol (def2-QZVP/ma-def2-QZVP + D3(BJ), outperforming ωB97M-V 3.23 / r²SCAN 7.25)',
    },
  },
]
