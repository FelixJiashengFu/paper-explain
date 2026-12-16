import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'ni-co-mno2-lom-oer',
    category: 'electrocatalysis',
    categoryLabel: {
      zh: '电催化与能源材料',
      en: 'Electrocatalysis & Energy Materials',
    },
    categoryShortLabel: {
      zh: '电催化',
      en: 'Electrocatalysis',
    },
    badge: 'ChemRxiv',
    date: '2026-12-15',
    addedAt: '2026-12-16T03:18:23Z',
    venue: 'ChemRxiv Preprint · v2 · CC-BY-NC-ND 4.0',
    license: 'CC-BY-NC-ND 4.0',
    doi: '10.26434/chemrxiv.15013532/v2',
    doiUrl: 'https://doi.org/10.26434/chemrxiv.15013532/v2',
    title: {
      zh: 'Ni/Co 掺入同材异构 MnO₂：晶格氧机理与 Brønsted 酸性打破线性标度',
      en: 'Ni/Co in Isomaterial MnO₂: Lattice Oxygen Mechanism and Brønsted Acidity Breaking Scaling',
    },
    originalTitle:
      'Ni and Co incorporation in Isomaterially Heterostructured MnO2 Promotes activity via lattice oxygen mechanism and Brønsted acidity by breaking linear scaling for alkaline water splitting without compromising stability',
    authors: 'Mohammad Mazhar Sadiq, Anurag Jha, Raj Ganesh S. Pala',
    affiliation: {
      zh: '印度理工学院坎普尔分校化工系等（IIT Kanpur）',
      en: 'IIT Kanpur · Chemical Engineering · Materials Science & Engineering',
    },
    summary: {
      zh: '同材异构 γ/N-NN MnO₂ 中 N 相管稳定、NN 相管活性，水热掺入 10–20% 二价 Ni/Co 后无相偏析（XRD/Rietveld/HRTEM/XPS）：二价取代必然带来氧空位与部分 Mn⁴⁺→Mn³⁺（Eq. (2) AOS 从 3.89 降至最低 3.07 @Co15%），空位激活晶格氧机理（LOM）绕开 *OOH、低价取代位以 Brønsted 酸性把 H 交给桥氧，打破 ΔE_OOH–ΔE_OH 标度律（斜率 1.13）。DFT 复现方向：AEM 预测取代抬高 η（N-Ni 933 mV），LOM 却降至 298–440 mV 并吻合实验；Co₀.₁₅Mn₀.₈₅O₂ 取得 η₁₀ = 320 mV（降 80 mV）、Tafel 63 mV/dec、72 h 保持 98%，Ni₀.₁₅ 则把稳定 N 相富集到 48%——以第二路化学解耦活性–稳定性权衡，综合成本指数下降约 85%。',
      en: 'In isomaterial γ/N-NN MnO₂ the N polymorph secures stability while NN carries activity. Hydrothermal 10–20% divalent Ni/Co substitution incorporates without phase segregation (XRD/Rietveld/HRTEM/XPS): charge compensation forces oxygen vacancies and partial Mn⁴⁺→Mn³⁺ (Eq. (2) AOS falls from 3.89 to a minimum 3.07 for Co15%), vacancies switch on the lattice oxygen mechanism (LOM) that bypasses *OOH, and the low-valent site acts as a Brønsted acid handing H to a bridge oxygen, breaking the ΔE_OOH–ΔE_OH scaling (slope 1.13). DFT reproduces the direction: AEM predicts substitution raises η (N-Ni 933 mV) while LOM lowers it to 298–440 mV, matching experiment; Co₀.₁₅Mn₀.₈₅O₂ reaches η₁₀ = 320 mV (−80 mV), Tafel 63 mV/dec and 98% retention after 72 h, while Ni₀.₁₅ enriches the stable N phase to 48% — decoupling the activity–stability trade-off for an ≈85% lower cost index.',
    },
    highlights: {
      zh: [
        '火山图实验室：AEM/LOM 两套 DFT 过电位条形对照实验 η₁₀，拖动四步自由能阶梯复算 η = maxΔG − 1.23 并定位 PDS',
        'AOS 与缺陷化学实验室：Eq. (2) 滑杆复现 Table 4 全部 AOS，联动 Table 2 相分数条与 −2 有效电荷/氧空位账本',
        '机理精讲：AEM 四步 vs LOM 五步逐步拆解、标度律斜率 1.13/0.6 与两种破律路径（桥氧收 H / NN 偶极作用）',
        'Table 1–4 全表核验、72 h 稳定性与成本指数，并逐条标注 SI 未提供导致的未核验项',
      ],
      en: [
        'Volcano lab: AEM vs LOM DFT overpotential bars against experimental η₁₀, with a draggable 4-step free-energy ladder recomputing η = maxΔG − 1.23 and locating the PDS',
        'AOS & defect lab: an Eq. (2) slider reproducing every Table 4 AOS, linked Table 2 phase bars and the −2 effective-charge / oxygen-vacancy ledger',
        'Mechanism walkthrough: AEM 4-step vs LOM 5-step dissected step by step, scaling slopes 1.13/0.6 and both scaling-breaking routes (bridge-O proton capture / NN dipoles)',
        'Full Tables 1–4 verification, 72 h stability and cost indices, with every SI-missing item flagged as unverified',
      ],
    },
    metrics: [
      { value: { zh: '320 mV', en: '320 mV' }, label: { zh: 'Co₀.₁₅ 过电位 η₁₀', en: 'Co₀.₁₅ η₁₀ overpotential' } },
      { value: { zh: '−80 mV', en: '−80 mV' }, label: { zh: '相对原样降幅', en: 'Improvement vs pristine' } },
      { value: { zh: '63 mV/dec', en: '63 mV/dec' }, label: { zh: '最低 Tafel 斜率', en: 'Lowest Tafel slope' } },
      { value: { zh: '98% / 72 h', en: '98% / 72 h' }, label: { zh: 'Co₀.₁₅ 电流保持率', en: 'Co₀.₁₅ current retained' } },
    ],
  },
  loadPage: () =>
    import('./components/Mno2Page').then((m) => ({ default: m.Mno2Page })),
}

export default paperModule
