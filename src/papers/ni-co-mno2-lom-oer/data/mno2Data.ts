import type { Lang } from '@/data/papers'

export const MNO2_META = {
  title: {
    zh: 'Ni/Co 掺入同材异构 MnO₂：以晶格氧机理与 Brønsted 酸性打破线性标度',
    en: 'Ni and Co Incorporation in Isomaterially Heterostructured MnO₂: Lattice Oxygen Mechanism and Brønsted Acidity Breaking Linear Scaling',
  },
  subtitle: {
    zh: '稳定相与活性相同为 MnO₂ 却互为掺杂异构体（γ/N-NN）：原生相（N）管稳定、非原生相（NN）管活性；再把 10–20% 的 Mn 换成二价 Ni/Co，氧空位与 Mn⁴⁺→Mn³⁺ 随之而来，机理从 AEM 转向 LOM——Co₀.₁₅Mn₀.₈₅O₂ 在 10 mA/cm² 只需 320 mV 过电位（比原样低 80 mV），且 72 小时后仍保留 98% 电流。',
    en: 'The native (N) polymorph secures stability and the non-native (NN) polymorph carries OER activity inside one isomaterial γ/N-NN MnO₂ heterostructure. Replacing 10–20% of Mn with divalent Ni/Co brings oxygen vacancies and Mn⁴⁺→Mn³⁺ reduction, switches the mechanism from AEM to the lattice oxygen pathway, and cuts the overpotential by up to 80 mV — Co₀.₁₅Mn₀.₈₅O₂ needs only 320 mV at 10 mA/cm² and keeps 98% of its current after 72 h.',
  },
  authors: 'Mohammad Mazhar Sadiq#, Anurag Jha#, Raj Ganesh S. Pala*',
  affiliation: {
    zh: '印度理工学院坎普尔分校（IIT Kanpur）化工系 · 材料科学与工程系 · 材料科学计划 · 核工程与技术计划（# 共同一作，* 通讯作者 rpala@iitk.ac.in）',
    en: 'Dept. of Chemical Engineering · Materials Science & Engineering · Materials Science Programme · Nuclear Engineering & Technology Programme, IIT Kanpur (# equal contribution, * corresponding author rpala@iitk.ac.in)',
  },
  date: '2026-12-15',
  venue: 'ChemRxiv Preprint · v2',
  license: 'CC-BY-NC-ND 4.0',
  doi: '10.26434/chemrxiv.15013532/v2',
  doiUrl: 'https://doi.org/10.26434/chemrxiv.15013532/v2',
  contactEmail: 'rpala@iitk.ac.in',
} as const

export const MNO2_BIBTEX = `@article{sadiq2026nico,
  title   = {Ni and Co incorporation in Isomaterially Heterostructured MnO2 Promotes activity via lattice oxygen mechanism and Br\o{}nsted acidity by breaking linear scaling for alkaline water splitting without compromising stability},
  author  = {Sadiq, Mohammad Mazhar and Jha, Anurag and Pala, Raj Ganesh S.},
  journal = {ChemRxiv},
  year    = {2026},
  doi     = {10.26434/chemrxiv.15013532/v2},
  note    = {CC-BY-NC-ND 4.0 preprint, not peer reviewed; IIT Kanpur}
}`

export const MNO2_NAV_SECTIONS: Array<{ id: string; label: Record<Lang, string> }> = [
  { id: 'mno2-hero', label: { zh: '01 总览与核心命题', en: '01 Overview' } },
  { id: 'mno2-mechanism', label: { zh: '02 AEM → LOM 机理与标度律', en: '02 AEM→LOM & Scaling' } },
  { id: 'mno2-volcano', label: { zh: '03 火山图实验室（DFT 对实验）', en: '03 Volcano Lab' } },
  { id: 'mno2-defect', label: { zh: '04 AOS 与缺陷化学实验室', en: '04 AOS & Defect Lab' } },
  { id: 'mno2-tables', label: { zh: '05 Table 1–4 全表、成本与局限', en: '05 Tables, Cost & Limits' } },
]

/** Table 1 (p. 10) — η₁₀, ECSA, Tafel slope and ECSA-normalised specific activity. */
export interface CatalystRow {
  id: string
  label: string
  kind: 'pristine' | 'Ni' | 'Co'
  substituentFraction: number
  etaMv: number
  ecsaCm2: number
  tafelMvPerDec: number
  specificActivity: number
}

export const TABLE1_CATALYSTS: readonly CatalystRow[] = [
  { id: 'pristine', label: 'γ/N-NN MnO₂', kind: 'pristine', substituentFraction: 0, etaMv: 400, ecsaCm2: 1927, tafelMvPerDec: 120, specificActivity: 3.34 },
  { id: 'Ni0.10', label: 'Ni₀.₁₀Mn₀.₉₀O₂', kind: 'Ni', substituentFraction: 0.1, etaMv: 350, ecsaCm2: 2455, tafelMvPerDec: 94, specificActivity: 6.52 },
  { id: 'Ni0.15', label: 'Ni₀.₁₅Mn₀.₈₅O₂', kind: 'Ni', substituentFraction: 0.15, etaMv: 330, ecsaCm2: 2625, tafelMvPerDec: 70, specificActivity: 8.99 },
  { id: 'Ni0.20', label: 'Ni₀.₂₀Mn₀.₈₀O₂', kind: 'Ni', substituentFraction: 0.2, etaMv: 350, ecsaCm2: 2398, tafelMvPerDec: 96, specificActivity: 6.74 },
  { id: 'Co0.10', label: 'Co₀.₁₀Mn₀.₉₀O₂', kind: 'Co', substituentFraction: 0.1, etaMv: 340, ecsaCm2: 2623, tafelMvPerDec: 75, specificActivity: 5.13 },
  { id: 'Co0.15', label: 'Co₀.₁₅Mn₀.₈₅O₂', kind: 'Co', substituentFraction: 0.15, etaMv: 320, ecsaCm2: 3000, tafelMvPerDec: 63, specificActivity: 12.9 },
  { id: 'Co0.20', label: 'Co₀.₂₀Mn₀.₈₀O₂', kind: 'Co', substituentFraction: 0.2, etaMv: 350, ecsaCm2: 2800, tafelMvPerDec: 68, specificActivity: 9.95 },
]

/** Table 2 (p. 18) — Rietveld two-phase refinement, MAUD; Rwp of fit. */
export interface PhaseRow {
  id: string
  label: string
  /** β/N-MnO₂ has the native (stable) structure in the paper's two-phase model */
  nativePct: number
  nonNativePct: number
  rwp: number
}

export const TABLE2_PHASES: readonly PhaseRow[] = [
  { id: 'pristine', label: 'γ/N-NN MnO₂', nativePct: 18.94, nonNativePct: 81.05, rwp: 5.18 },
  { id: 'Ni0.10', label: 'Ni₀.₁₀Mn₀.₉₀O₂', nativePct: 27.03, nonNativePct: 72.96, rwp: 9.73 },
  { id: 'Ni0.15', label: 'Ni₀.₁₅Mn₀.₈₅O₂', nativePct: 48.36, nonNativePct: 51.63, rwp: 3.7 },
  { id: 'Ni0.20', label: 'Ni₀.₂₀Mn₀.₈₀O₂', nativePct: 34.44, nonNativePct: 65.55, rwp: 4.21 },
  { id: 'Co0.10', label: 'Co₀.₁₀Mn₀.₉₀O₂', nativePct: 7.13, nonNativePct: 92.87, rwp: 3.58 },
  { id: 'Co0.15', label: 'Co₀.₁₅Mn₀.₈₅O₂', nativePct: 24.04, nonNativePct: 75.96, rwp: 4.03 },
  { id: 'Co0.20', label: 'Co₀.₂₀Mn₀.₈₀O₂', nativePct: 11.55, nonNativePct: 88.44, rwp: 5.57 },
]

/** Table 4 (p. 25) — Mn 3s splitting and AOS from Eq. (2). */
export interface AosRow {
  id: string
  label: string
  deltaE3s: number
  aos: number
}

export const TABLE4_AOS: readonly AosRow[] = [
  { id: 'pristine', label: 'γ/N-NN MnO₂', deltaE3s: 4.47, aos: 3.89 },
  { id: 'Ni0.10', label: 'Ni₀.₁₀Mn₀.₉₀O₂', deltaE3s: 4.55, aos: 3.8 },
  { id: 'Ni0.15', label: 'Ni₀.₁₅Mn₀.₈₅O₂', deltaE3s: 4.56, aos: 3.79 },
  { id: 'Ni0.20', label: 'Ni₀.₂₀Mn₀.₈₀O₂', deltaE3s: 4.67, aos: 3.67 },
  { id: 'Co0.10', label: 'Co₀.₁₀Mn₀.₉₀O₂', deltaE3s: 4.74, aos: 3.59 },
  { id: 'Co0.15', label: 'Co₀.₁₅Mn₀.₈₅O₂', deltaE3s: 5.2, aos: 3.07 },
  { id: 'Co0.20', label: 'Co₀.₂₀Mn₀.₈₀O₂', deltaE3s: 4.8, aos: 3.52 },
]

/** Table 3 (p. 20) — DFT formation enthalpies per stoichiometric unit (eV). */
export interface FormationRow {
  id: string
  label: string
  dhfN: number
  dhfNN: number
  preferenceEv: number
}

export const TABLE3_FORMATION: readonly FormationRow[] = [
  { id: 'pristine', label: 'MnO₂（纯相）', dhfN: -5.39, dhfNN: -5.24, preferenceEv: -0.15 },
  { id: 'Co0.20', label: 'Co₀.₂Mn₀.₈O₂', dhfN: -4.96, dhfNN: -4.8, preferenceEv: -0.16 },
  { id: 'Ni0.20', label: 'Ni₀.₂Mn₀.₈O₂', dhfN: -4.85, dhfNN: -4.64, preferenceEv: -0.21 },
]

/**
 * DFT overpotentials (mV) from §3.1.1 / Fig. 2 PES analysis.
 * AEM (4-step): NN 328, NN-Co 446, N-Co 493, N 833, NN-Ni 719, N-Ni 933.
 * LOM (5-step): NN 311, NN-Co 298, NN-Ni 345, N-Ni 440, N-Co 422, N 992.
 * (The introduction rounds NN-AEM to 330 mV; the §3.1.1 value 328 mV is used.)
 */
export const DFT_AEM_OVERPOTENTIALS = {
  'N': 833,
  'N-Ni': 933,
  'N-Co': 493,
  'NN': 328,
  'NN-Ni': 719,
  'NN-Co': 446,
} as const

export const DFT_LOM_OVERPOTENTIALS = {
  'N': 992,
  'N-Ni': 440,
  'N-Co': 422,
  'NN': 311,
  'NN-Ni': 345,
  'NN-Co': 298,
} as const

/** PDS arrow labels printed in Fig. 2 (eV): key = `<mechanism>:<system>`. */
export const FIGURE2_PDS_ARROWS_EV: Readonly<Record<string, number>> = {
  'AEM:N': 2.06,
  'AEM:N-Co': 1.72,
  'AEM:N-Ni': 2.16,
  'AEM:NN': 1.56,
  'AEM:NN-Co': 1.68,
  'AEM:NN-Ni': 1.95,
  'LOM:N': 2.22,
  'LOM:N-Co': 1.65,
  'LOM:N-Ni': 1.67,
  'LOM:NN': 1.54,
  'LOM:NN-Co': 1.53,
  'LOM:NN-Ni': 1.58,
}

export type DftSystemKey = keyof typeof DFT_AEM_OVERPOTENTIALS

export const DFT_SYSTEMS: ReadonlyArray<{
  key: DftSystemKey
  label: string
  phase: 'N' | 'NN'
  substituent: 'none' | 'Ni' | 'Co'
}> = [
  { key: 'N', label: 'N-MnO₂（原生相）', phase: 'N', substituent: 'none' },
  { key: 'N-Ni', label: 'N-Ni（N 相Ni取代）', phase: 'N', substituent: 'Ni' },
  { key: 'N-Co', label: 'N-Co（N 相Co取代）', phase: 'N', substituent: 'Co' },
  { key: 'NN', label: 'NN-MnO₂（非原生相）', phase: 'NN', substituent: 'none' },
  { key: 'NN-Ni', label: 'NN-Ni（NN 相Ni取代）', phase: 'NN', substituent: 'Ni' },
  { key: 'NN-Co', label: 'NN-Co（NN 相Co取代）', phase: 'NN', substituent: 'Co' },
]

/** 72 h chronoamperometry at 1.63 V vs RHE (Fig. 4, §3.1). */
export const STABILITY_72H = {
  potentialV: 1.63,
  hours: 72,
  retained: [
    { id: 'Ni0.15', label: 'Ni₀.₁₅Mn₀.₈₅O₂', retainedPct: 96, nativePct: 48.36 },
    { id: 'Co0.15', label: 'Co₀.₁₅Mn₀.₈₅O₂', retainedPct: 98, nativePct: 24.04 },
  ],
  pristineNote: {
    zh: '原样 γ/N-NN MnO₂ 在最初数小时内电流密度即下降（正文未给保留率数字）',
    en: 'Pristine γ/N-NN MnO₂ loses current density within the first hours (no retention number is given in the main text)',
  },
} as const

/**
 * Cost analysis (§1 end, SI §2 / Fig. S1 — SI not supplied with the PDF,
 * so these are the main-text reported indices only, not recomputed):
 * cost-to-activity Ni₀.₁₅ 0.90, Co₀.₁₅ 1.12; catalyst performance index
 * Ni₀.₁₅ 0.40, Co₀.₁₅ 0.44; overall ≈85% decrease vs pristine; raw-material
 * costs 2.6× and 4.2× higher (listed in the same Ni-then-Co order, the
 * per-metal assignment is not spelled out in the main text).
 */
export const COST_ANALYSIS = {
  costToActivity: [
    { id: 'Ni0.15', label: 'Ni₀.₁₅Mn₀.₈₅O₂', value: 0.9 },
    { id: 'Co0.15', label: 'Co₀.₁₅Mn₀.₈₅O₂', value: 1.12 },
  ],
  performanceIndex: [
    { id: 'Ni0.15', label: 'Ni₀.₁₅Mn₀.₈₅O₂', value: 0.4 },
    { id: 'Co0.15', label: 'Co₀.₁₅Mn₀.₈₅O₂', value: 0.44 },
  ],
  overallDecreasePct: 85,
  rawMaterialCostMultipliers: '2.6× / 4.2×',
  stabilityFactor: '7.5×',
} as const

export const HERO_KPIS = [
  { value: '−80 mV', label: { zh: '过电位降幅（Co₀.₁₅，10 mA/cm²）', en: 'η₁₀ cut (Co₀.₁₅ at 10 mA/cm²)' }, note: { zh: '400 → 320 mV，Table 1', en: '400 → 320 mV, Table 1' } },
  { value: '63 mV/dec', label: { zh: '最低 Tafel 斜率（Co₀.₁₅）', en: 'Lowest Tafel slope (Co₀.₁₅)' }, note: { zh: '取代系列 63–96 mV/dec；原样 120 mV/dec', en: 'Substituted span 63–96; pristine 120 mV/dec' } },
  { value: '98%', label: { zh: '72 h 后电流保持率（Co₀.₁₅）', en: 'Current retained after 72 h (Co₀.₁₅)' }, note: { zh: 'Ni₀.₁₅ 为 96%；1.63 V vs RHE 恒电位', en: 'Ni₀.₁₅: 96%; held at 1.63 V vs RHE' } },
  { value: '298 mV', label: { zh: 'DFT LOM 最低过电位（NN-Co）', en: 'Lowest DFT-LOM η (NN-Co)' }, note: { zh: '同体系 AEM 为 446 mV，§3.1.1', en: 'Same system under AEM: 446 mV, §3.1.1' } },
]

export const HERO_COMPARISON: Array<{
  title: Record<Lang, string>
  badge: Record<Lang, string>
  verdict: Record<Lang, string>
  points: Record<Lang, string[]>
  accent: string
}> = [
  {
    title: { zh: '原样 γ/N-NN MnO₂：二选一困境', en: 'Pristine γ/N-NN MnO₂: either/or dilemma' },
    badge: { zh: 'N 18.9% · η₁₀ 400 mV', en: 'N 18.9% · η₁₀ 400 mV' },
    verdict: {
      zh: 'N 相（紧密、稳定）与 NN 相（2×1 沟道、活性高）在同一异构体里共生，但火山图上 N 偏左腿强结合、NN 近峰顶：单靠调相比例只能在活性与稳定性之间二选一。',
      en: 'The stable native (N) and active non-native (NN, 2×1 tunnel) polymorphs coexist in one heterostructure, yet N sits on the strong-binding left leg of the volcano while NN is near the apex — retuning the phase ratio only trades activity against stability.',
    },
    points: {
      zh: ['η₁₀ = 400 mV，Tafel 120 mV/dec（RDS 前 M–OH 生成主导）', 'DFT：N-AEM η = 833 mV，全场最强过结合', '72 h 恒电位下最初数小时即衰减'],
      en: ['η₁₀ = 400 mV, Tafel 120 mV/dec (pre-RDS M–OH formation dominates)', 'DFT: N-AEM η = 833 mV — the strongest over-binding in the set', 'Current decays within the first hours of the 72 h hold'],
    },
    accent: 'border-slate-500/25 bg-slate-500/[0.06] text-slate-700 dark:text-slate-300',
  },
  {
    title: { zh: '只按 AEM（吸附质演化机制）设计：预测全错', en: 'Designing on AEM alone: every prediction fails' },
    badge: { zh: '四步 · *OOH 必经', en: '4-step · *OOH mandatory' },
    verdict: {
      zh: 'AEM 下 Ni/Co 取代反而抬高理论过电位（N-Ni 933 mV、NN-Ni 719 mV），与实验降低 40–80 mV 方向完全相反——说明主导机理不是 AEM。',
      en: 'Under AEM, Ni/Co substitution raises the computed overpotential (N-Ni 933 mV, NN-Ni 719 mV), opposite to the measured 40–80 mV improvement — so AEM cannot be the dominant pathway.',
    },
    points: {
      zh: ['标度律 ΔE_OOH–ΔE_OH 斜率 1.13，*OOH 步被锁死', '唯有 Co-N 从 833 → 493 mV 与实验同向', 'PDS 为 *OOH 脱附为 O₂，热力学门槛高'],
      en: ['Scaling ΔE_OOH–ΔE_OH slope 1.13 locks the *OOH step', 'Only Co-N improves with the experiment (833 → 493 mV)', 'PDS is *OOH desorption to O₂ — a high thermodynamic barrier'],
    },
    accent: 'border-rose-700/25 bg-rose-700/[0.06] text-rose-800 dark:text-rose-300',
  },
  {
    title: { zh: '本文解法：掺杂激活 LOM + Brønsted 酸破局', en: 'This work: doping switches on LOM + Brønsted acidity' },
    badge: { zh: '五步 · 晶格氧直接成 O₂', en: '5-step · lattice O forms O₂' },
    verdict: {
      zh: '二价 Ni/Co 取代 Mn⁴⁺ 必然生成氧空位并把部分 Mn⁴⁺ 还原为 Mn³⁺：空位让晶格氧参与成 O₂（LOM 绕开 *OOH），低氧化态取代位让 *OH 更易把 H 交给邻近桥氧（Brønsted 酸性破标度律），Bader 电荷下降使 *O 结合脱离过强区。',
      en: 'Divalent Ni/Co on Mn⁴⁺ sites forces oxygen vacancies and partial Mn⁴⁺→Mn³⁺ reduction: vacancies let lattice oxygen form O₂ directly (LOM bypasses *OOH), the low-valent site makes *OH donate its proton to a neighbouring bridge oxygen (Brønsted acidity breaks scaling), and lower Bader charge on *O weakens over-binding.',
    },
    points: {
      zh: ['LOM 的 η 与实验定量吻合（Co-NN 298 mV 最低）', 'η₁₀ 降 40–80 mV，比表面积仅次要贡献（本征活性 ×3.9）', 'Ni 提高 N 相分数（→48%）稳结构，Co 保 NN 分数（76%）冲活性'],
      en: ['LOM overpotentials match experiment (Co-NN lowest at 298 mV)', 'η₁₀ drops 40–80 mV; area is secondary (intrinsic activity ×3.9)', 'Ni enriches the stable N phase (→48%); Co keeps NN at 76% for activity'],
    },
    accent: 'border-blue-700/30 bg-blue-700/[0.08] text-blue-800 dark:text-blue-300',
  },
]

export const SYNTHESIS_AND_MODEL = [
  { label: { zh: '合成路线', en: 'Synthesis' }, value: { zh: '水热法：MnSO₄·H₂O + (NH₄)₂S₂O₈（质量比 3:4）溶于 40 mL 去离子水，90 °C 24 h，100 °C 干燥过夜 “§1.1”', en: 'Hydrothermal: MnSO₄·H₂O + (NH₄)₂S₂O₈ (3:4 wt) in 40 mL DI water, 90 °C 24 h, dried 100 °C overnight (§1.1)' } },
  { label: { zh: '取代前驱盐', en: 'Dopant salts' }, value: { zh: 'NiSO₄·6H₂O / CoSO₄·7H₂O 按化学计量加入，目标 Ni/Co 摩尔分数 0.10 / 0.15 / 0.20', en: 'NiSO₄·6H₂O / CoSO₄·7H₂O dosed stoichiometrically; target Ni/Co mole fractions 0.10 / 0.15 / 0.20' } },
  { label: { zh: '电极与电解液', en: 'Electrode & electrolyte' }, value: { zh: '催化剂墨水（10 mg / 1 mL，5% Nafion + IPA + 水）滴涂碳纸；1 M KOH，Ag/AgCl 参比，结果换算 RHE 并做 iR 补偿', en: 'Ink (10 mg/mL, 5% Nafion in IPA/water) drop-cast on carbon paper; 1 M KOH, Ag/AgCl reference, iR-compensated vs RHE' } },
  { label: { zh: 'DFT 模型', en: 'DFT models' }, value: { zh: 'N(110) 与 NN(201) 平板各 7 个 MnO₂ 化学式单元，法向真空约 20 Å，下 4 层固定；能量归一化到 28 个化学式单元比较 “§2”', en: 'Slabs of 7 MnO₂ units on N(110) and NN(201), ~20 Å vacuum, bottom 4 layers fixed; energies normalised to 28 formula units (§2)' } },
  { label: { zh: '异构体模型', en: 'Heterostructure model' }, value: { zh: '显式 N/NN 界面按报道取向关系构建，比较取代原子在体相 / 界面 / 表面三处的形成焓（SI §6.1）', en: 'Explicit N/NN interface from the reported orientation relation; formation enthalpies for bulk / interface / surface sites (SI §6.1)' } },
  { label: { zh: '关键对照实验', en: 'Key controls' }, value: { zh: 'XRD + Rietveld（MAUD 两相精修）、SEM/HRTEM/SAED/STEM-EDS、XPS（Mn 3s → AOS）、Raman、72 h 恒电位与 EIS', en: 'XRD + Rietveld (two-phase MAUD), SEM/HRTEM/SAED/STEM-EDS, XPS (Mn 3s → AOS), Raman, 72 h holds and EIS' } },
]

export const LIMITATIONS: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
  {
    title: { zh: '预印本未经同行评审，SI 未随稿提供', en: 'Preprint not peer reviewed; SI not supplied' },
    body: {
      zh: '本文基于 ChemRxiv v2 正文（35 页）精讲。成本分析（SI §2 / Fig. S1）、EIS 等效电路、Boltzmann 占据概率（Table S5）、Bader 电荷数值（Fig. S30）、晶胞体积逐点值（Table S3）都在未提供的 SI 里，本页只引用正文报告的指数并明确标注未独立复算。',
      en: 'This walkthrough is built from the ChemRxiv v2 main text (35 pp.). The cost analysis (SI §2 / Fig. S1), EIS equivalent circuits, Boltzmann occupation probabilities (Table S5), numerical Bader charges (Fig. S30) and per-point cell volumes (Table S3) live in the SI, which was not supplied; this page quotes only the main-text indices and flags them as not independently recomputed.',
    },
  },
  {
    title: { zh: 'AOS 与氧空位是“趋势证据”而非绝对定量', en: 'AOS and oxygen vacancies are trend evidence, not absolutes' },
    body: {
      zh: '作者明言 Mn 3s 反推的 AOS 是近表面半定量值，只解读趋势、不读绝对值（如 Co₀.₁₅ 的 3.07）。O 1s 非原位 XPS 不能单独证明氧空位（所引 Idriss 2021），531 eV 组分同时含羟基与吸附物种；作者承认缺少 OER 原位 XPS。',
      en: 'The authors state the Mn 3s-derived AOS is a semi-quantitative near-surface value — trends only, not absolutes (e.g. 3.07 for Co₀.₁₅). Ex-situ O 1s alone cannot prove oxygen vacancies (citing Idriss 2021); the 531 eV component also contains hydroxyl/adsorbed species, and no in-situ OER XPS was performed.',
    },
  },
  {
    title: { zh: 'DFT 模型无空位、仅化学计量比', en: 'DFT models are stoichiometric and vacancy-free' },
    body: {
      zh: '理论计算用的是理想化学计量平板（形式上四价取代、无氧空位），因此晶胞体积预测单调收缩、与含空位实测的非单调趋势（−0.1…+2.5%）不一致——作者将其归因于实测材料中的空位。单原子取代形成焓还显示取代偏好体相而非表面，与“表面活性位被取代”的 AEM/LOM 参数化之间存在张力，论文以系综平均处理。',
      en: 'The calculations use ideal stoichiometric slabs (formally tetravalent substituents, no vacancies), so they predict monotonic cell contraction versus the measured non-monotonic −0.1…+2.5% — attributed by the authors to vacancies in the real materials. Single-substituent formation enthalpies also prefer bulk over surface sites, in tension with the surface-substituted AEM/LOM parametrisation, which the paper handles by ensemble averaging.',
    },
  },
  {
    title: { zh: '只能做“否定 AEM”，机理确证仍有限', en: 'AEM is ruled out; positive LOM proof is limited' },
    body: {
      zh: '核心论证是排除法：AEM 预测方向与实验相反、LOM 定量吻合。但正文没有给出同位素标记（如 ¹⁸O DEMS）或原位谱学对晶格氧参与的直接证据；Co 取代 N 相 *OOH 在 CUS 位不稳定，连 NEB 都做不了（只有 Ni 位垒低于纯 N 相）。桥氧辅助去质子化机理被留待将来工作。',
      en: 'The core argument is eliminative: AEM predicts the wrong direction while LOM matches quantitatively. Yet the main text offers no direct lattice-oxygen evidence such as ¹⁸O labelling/DEMS or operando spectroscopy; *OOH on Co-substituted N cus sites is unstable so even NEB was impossible there (only the Ni barrier came out below pure N). Bridge-oxygen-assisted deprotonation is deferred to future work.',
    },
  },
  {
    title: { zh: 'Co 非单调相变只是假说', en: 'The non-monotonic Co phase behaviour is a hypothesis' },
    body: {
      zh: 'Co 的 N 相分数随掺量 7.1% → 24.0% → 11.6% 非单调变化，作者用“界面动力学陷阱”解释（Co 先在界面/NN 相聚集、慢扩散入体相），但明言验证超出本文范围。Ni 则单调富集 N 相（最高 48.4% @15%）。这也意味着两相为何一稳一活不能只看相分数。',
      en: 'Co’s N fraction swings non-monotonically (7.1% → 24.0% → 11.6% with loading); the authors explain it by kinetically trapped interfacial distribution but state that testing it is beyond this work’s scope. Ni instead enriches N monotonically (up to 48.4% at 15%) — so phase fraction alone cannot explain the stability split.',
    },
  },
  {
    title: { zh: '距顶级活性仍有差距：二价而非 LDH 三价', en: 'Below LDH-level activity: divalent, not trivalent LDH' },
    body: {
      zh: 'Ni/Co 在催化剂中是 +2 价、没有形成 β-NiOOH / β-CoOOH 层状双氢氧化物相（其 η₁₀ 约 288 / 270 mV，正文所引），也没有 XRD 可见的 <5 nm 偏析相证据盲区之外的新相。因此 Co₀.₁₅ 的 320 mV 是“把廉价 MnO₂ 推近火山峰”的工程最优，而非超越贵金属/LDH 的记录。',
      en: 'Ni/Co sit in the +2 state with no β-NiOOH/β-CoOOH layered double hydroxide phase (η₁₀ ≈ 288/270 mV as cited) and no XRD-visible (<5 nm blind spot) segregated phase. Co₀.₁₅ at 320 mV is therefore an engineering optimum for cheap MnO₂ near the volcano apex, not a record over noble-metal/LDH benchmarks.',
    },
  },
  {
    title: { zh: '成本指数不可从正文独立复算', en: 'Cost indices cannot be recomputed from the main text' },
    body: {
      zh: '“综合下降约 85%、稳定性因子 7.5×、原料成本 2.6×/4.2×（正文按 Ni、Co 顺序并列，未逐一对应说明）”来自 SI §2 的成本模型；正文只给出 cost-to-activity（0.90 / 1.12）与性能指数（0.40 / 0.44）。本页原样引用、不自行配平。',
      en: '“≈85% overall decrease, 7.5× stability factor, 2.6×/4.2× raw-material costs (listed Ni-then-Co without explicit per-metal assignment)” come from the SI §2 cost model; the main text gives only cost-to-activity (0.90 / 1.12) and performance indices (0.40 / 0.44), quoted here verbatim without recomputation.',
    },
  },
]
