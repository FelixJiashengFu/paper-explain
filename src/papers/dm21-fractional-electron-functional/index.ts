import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'dm21-fractional-electron-functional',
    category: 'quantum-chemistry',
    categoryLabel: {
      zh: '量子化学与机器学习',
      en: 'Quantum Chemistry & Machine Learning',
    },
    categoryShortLabel: {
      zh: '量子化学',
      en: 'Quantum Chem.',
    },
    badge: 'Science',
    date: '2021-12-10',
    addedAt: '2026-12-17T00:45:00Z',
    venue: 'Science 374(6573), 1385–1389 · 10 Dec 2021',
    license: 'AAAS · DM21 code Apache-2.0',
    doi: '10.1126/science.abj6511',
    doiUrl: 'https://doi.org/10.1126/science.abj6511',
    title: {
      zh: '用分数电子约束推进密度泛函前沿：DM21',
      en: 'Pushing the Frontiers of Density Functionals by Solving the Fractional Electron Problem',
    },
    originalTitle:
      'Pushing the frontiers of density functionals by solving the fractional electron problem',
    authors:
      'James Kirkpatrick, Brendan McMorrow, David H. P. Turban, Alexander L. Gaunt, James S. Spencer, Alexander G. D. G. Matthews, Annette Obika, Louis Thiry, Meire Fortunato, David Pfau, Lara Román Castellanos, Stig Petersen, Alexander W. R. Nelson, Pushmeet Kohli, Paula Mori-Sánchez, Demis Hassabis, Aron J. Cohen',
    affiliation: {
      zh: 'Google DeepMind（伦敦）· ENS / CNRS / PSL（巴黎）· 马德里自治大学 UAM · 马克斯·普朗克固体研究所（斯图加特）',
      en: 'Google DeepMind (London) · ENS / CNRS / PSL (Paris) · Universidad Autónoma de Madrid · Max Planck Institute for Solid State Research (Stuttgart)',
    },
    summary: {
      zh: '主流密度泛函近似系统性违反分数电子精确条件：凸的分数电荷（FC）误差让电荷离域，凹的分数自旋（FS）误差把拉伸闭壳层能量抬得过高。DM21 只学习交换–相关项——一个 MLP 在每个网格点读取 11 个局域/非局域占据轨道特征并输出 3 个增强因子（0 < fᵢ < 2），外挂 D3(BJ)——用 1,161 个分子反应能量与 1,074 个 H–Ar 原子 FC/FS 精确约束联合回归，并以二阶微扰的 SCF 能量变化 δE_SCF 正则化泛函导数。结果：GMTKN55 MoM 1.50（最佳传统杂化 1.98、双杂化 1.35）、BBB 13.20（传统泛函 52.90–70.28）、QM9 1.66 kcal/mol；并定性修正带电二聚体虚假结合、拉伸闭壳层、DNA 碱基对电荷离域、压缩氢链虚假自旋极化与双自由基势垒。论文同时披露 178 个反应与 GMTKN55 重叠、HOMO 能级仍平均偏离电离势 2.4 eV、中性键中段仍有“鼓包”。',
      en: 'Popular density-functional approximations systematically violate the exact fractional-electron conditions: a convex fractional-charge (FC) error delocalises charge, while a concave fractional-spin (FS) error pushes stretched closed-shell energies far too high. DM21 learns only exchange–correlation — an MLP reads 11 local/non-local occupied-orbital features per grid point and emits 3 enhancement factors (0 < fᵢ < 2), plus D3(BJ) — trained on 1,161 molecular reaction energies and 1,074 FC/FS exact constraints for H–Ar atoms, regularised by a second-order perturbation estimate of the SCF energy change δE_SCF. Results: GMTKN55 MoM 1.50 (best traditional hybrid 1.98, double hybrid 1.35), BBB 13.20 (traditional 52.90–70.28), QM9 1.66 kcal/mol, plus qualitative fixes for spurious charged-dimer binding, stretched closed shells, charge delocalisation in a DNA base pair, phantom spin polarisation in a compressed hydrogen chain and diradical barriers. The paper also discloses 178 reactions overlapping GMTKN55, HOMO eigenvalues still off the IP by 2.4 eV on average, and a residual mid-distance “hump” for neutral bonds.',
    },
    highlights: {
      zh: [
        '分数电子曲线实验室：FC 凸性 / FS 凹性滑杆 + 两站点带电二聚体模型，实时推导 δ* = 1/2 + ΔIP/(4κ) 与“只要 κ > |ΔIP|/2 就离域”的阈值',
        '键解离实验室：H₂⁺（FC 虚假结合）与 H₂（FS 过高渐近线 + DM21 鼓包与分数占据修复）曲线可拖，另附 DNA 碱基对、压缩 H₂₄、双环丁烷三个真实体系卡片',
        '架构与 SCF 正则化实验室：11 特征 → MLP → 3 增强因子管线、参数预算实时计数（398,595），以及 Eq. (S6) 二级微扰 vs 2×2 精确轨道旋转的对照',
        '基准与约束消融实验室：Fig. 4B 三大基准、Table S6 子集 12 列对照、FC/FS/UEG 约束开关映射四种变体、Table S4 双环丁烷误差、Table S3 偶极矩，并逐条标注原文内部不一致',
      ],
      en: [
        'Fractional-electron curve lab: FC convexity / FS concavity sliders plus a two-site charged-dimer model deriving δ* = 1/2 + ΔIP/(4κ) and the “any κ > |ΔIP|/2 delocalises” threshold live',
        'Bond-stretching lab: draggable H₂⁺ (FC spurious binding) and H₂ (FS asymptote error, DM21 hump and its fractional-occupation cure) curves, plus three real-system cards (DNA base pair, compressed H₂₄, bicyclobutane)',
        'Architecture & SCF-regularisation lab: 11-feature → MLP → 3-enhancement-factor pipeline, live parameter budget (398,595), and Eq. (S6) second-order perturbation against exact 2×2 orbital rotation',
        'Benchmark & constraint-ablation lab: Fig. 4B headline benchmarks, Table S6 subset matrix (12 columns), FC/FS/UEG toggles mapping to the four trained variants, Table S4 bicyclobutane errors, Table S3 dipoles — with every internal inconsistency of the paper flagged',
      ],
    },
    metrics: [
      { value: { zh: '1.50', en: '1.50' }, label: { zh: 'GMTKN55 MoM（kcal/mol）', en: 'GMTKN55 MoM (kcal/mol)' } },
      { value: { zh: '13.20', en: '13.20' }, label: { zh: 'BBB 键断裂基准（kcal/mol）', en: 'BBB bond-breaking (kcal/mol)' } },
      { value: { zh: '1.66', en: '1.66' }, label: { zh: 'QM9 异构化 MAE（kcal/mol）', en: 'QM9 isomerisation MAE (kcal/mol)' } },
      { value: { zh: '2,235', en: '2,235' }, label: { zh: '训练反应（1,161 分子 + 1,074 FC/FS）', en: 'Training reactions (1,161 + 1,074 FC/FS)' } },
    ],
  },
  loadPage: () =>
    import('./components/Dm21Page').then((m) => ({ default: m.Dm21Page })),
}

export default paperModule
