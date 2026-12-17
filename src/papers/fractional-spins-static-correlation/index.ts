import type { PaperModule } from '@/data/paperTypes'

export const paperModule: PaperModule = {
  meta: {
    slug: 'fractional-spins-static-correlation',
    category: 'electronic-structure-theory',
    categoryLabel: {
      zh: '电子结构与量子化学理论',
      en: 'Electronic Structure & Quantum Chemistry Theory',
    },
    categoryShortLabel: {
      zh: '电子结构',
      en: 'Electronic Structure',
    },
    badge: 'JCP',
    date: '2008-09-26',
    addedAt: '2026-12-17T00:30:00Z',
    venue: 'J. Chem. Phys. 129, 121104 (2008) · arXiv:0805.1724v1',
    license: '© 2008 AIP Publishing (J. Chem. Phys.) · arXiv:0805.1724v1',
    doi: '10.1063/1.2987202',
    doiUrl: 'https://doi.org/10.1063/1.2987202',
    title: {
      zh: '分数自旋与密度泛函理论中的静态相关误差',
      en: 'Fractional Spins and Static Correlation Error in Density Functional Theory',
    },
    originalTitle: 'Fractional Spins and Static Correlation Error in Density Functional Theory',
    authors: 'Aron J. Cohen, Paula Mori-Sánchez, Weitao Yang',
    affiliation: {
      zh: '杜克大学 化学系（Durham, North Carolina 27708, USA）',
      en: 'Department of Chemistry, Duke University, Durham, North Carolina 27708, USA',
    },
    summary: {
      zh: '把 DFT 的“分数电荷直线条件”平行地搬到自旋上：把简并基态按任意权重混合成分数自旋态 ρ_fs(S,γ)，精确泛函的能量必须对 γ 恒定（YZA 定理的直接推论，Eq. 3/7/10）。所有常见泛函都严重违背这一恒定性——单原子误差可达 185.7（H，HF）乃至 1327.7（Cr，HF）kcal/mol——且误差随键级增大，正好对应 H₂、C₂、N₂、Cr₂ 解离能的高估。作者由此定义静态相关误差 SCE = E[ρ_fs(S,0)] − E[ρ(S,S)]（Eq. 8），并用 B 原子的空间简并（Eq. 11）与 Appendix A 的变分证明给出机制与边界。',
      en: 'Transplants DFT’s fractional-charge straight-line condition onto spin: mixing degenerate ground states into a fractional-spin state ρ_fs(S,γ), the exact functional must return an energy constant in γ (a direct corollary of the YZA theorem, Eqs. 3/7/10). Every common functional violates that constancy badly — single-atom errors reach 185.7 (H, HF) and 1327.7 (Cr, HF) kcal/mol — and the error grows with bond order, matching the overestimation of H₂, C₂, N₂ and Cr₂ dissociation energies. The authors define the static correlation error SCE = E[ρ_fs(S,0)] − E[ρ(S,S)] (Eq. 8), with the B-atom spatial degeneracy (Eq. 11) and the Appendix A variational proof supplying mechanism and scope.',
    },
    highlights: {
      zh: [
        '分数自旋态构造器：选 S ∈ {½, 1, 3/2, 3}、拖动 γ/(2S)，实时看到 2S 个简并 HOMO 上 n_HOMO^α = ½ + γ/2S、n_HOMO^β = ½ − γ/2S 的分数占据与净自旋 ⟨S_z⟩ = 2γ（Eq. 2、4、6）',
        'H₂ 解离与 H 原子分数自旋实验室（Fig. 1）：拖动 R 与 γ，对比 HF / B3LYP / LDA 的结合曲线与原子误差曲线，并量化“原子峰值 vs 解离平台”的 6–14% 偏差',
        'C₂ / N₂ / Cr₂ 多重键实验室（Fig. 2）：S = 1、3/2、3 对应 2、3、6 个简并 HOMO，观察 HF 高估、B3LYP 交叉、Cr₂ 六重键的剧烈误差',
        '静态相关误差 SCE 仪表盘（Eq. 8）：切换 H/C/N/Cr 与泛函，扫描 γ 看误差如何从 0 涨到 γ = 0 峰值；Cr 原子在 HF 下达 1327.7 kcal/mol',
        'B 原子空间简并实验室（Fig. 3、Eq. 11）：δ = 2/3 球对称时 ρ_fs = (δ/2)(ρ₁+ρ₂) + (1−δ)ρ₃ 给出最高误差 74.5（HF）/ 19.3（B3LYP）/ 1.5（LDA）kcal/mol',
        '变分原理实验室（Appendix A，Eq. A3–A6）：自由调节各激发态权重 C_i，验证 Tr(Γ̃Ĥ) ≥ E₀ 与极小值 E₀ 与混合系数无关，并提示“分数占据 KS 表示”尚未证明的边界',
        '泛函图鉴（Fig. 4）：11 个泛函按 γ = 0 误差排序（HF 185.7 → LDA 43.6），揭示 MCY3 / rCAMB3LYP 修好 DE 却仍名列前茅；附 12 条正文数值核验表',
      ],
      en: [
        'Fractional-spin builder: pick S ∈ {½, 1, 3/2, 3} and drag γ/(2S) to watch the 2S degenerate HOMOs fill with n_HOMO^α = ½ + γ/2S and n_HOMO^β = ½ − γ/2S, with net spin ⟨S_z⟩ = 2γ (Eqs. 2, 4, 6)',
        'H₂ dissociation & H-atom fractional-spin lab (Fig. 1): drag R and γ to compare HF / B3LYP / LDA binding curves with atomic error curves, and quantify the 6–14% atom-peak vs dissociation-plateau offset',
        'C₂ / N₂ / Cr₂ multiple-bond lab (Fig. 2): S = 1, 3/2, 3 means 2, 3, 6 degenerate HOMOs — watch HF overestimate, the B3LYP crossing, and Cr₂’s violent sextuple-bond error',
        'Static correlation error dashboard (Eq. 8): switch H/C/N/Cr and functional, scan γ to see the error rise from 0 to its γ = 0 peak — 1327.7 kcal/mol for Cr at HF',
        'B-atom spatial degeneracy lab (Fig. 3, Eq. 11): at the spherical δ = 2/3, ρ_fs = (δ/2)(ρ₁+ρ₂) + (1−δ)ρ₃ peaks at 74.5 (HF) / 19.3 (B3LYP) / 1.5 (LDA) kcal/mol',
        'Variational-principle lab (Appendix A, Eqs. A3–A6): freely tune excited-state weights C_i and verify Tr(Γ̃Ĥ) ≥ E₀ with the minimum independent of mixing, plus the caveat that the fractional-occupation KS representation is not yet proved',
        'Functional zoo (Fig. 4): 11 functionals ranked by γ = 0 error (HF 185.7 → LDA 43.6), showing MCY3 / rCAMB3LYP fix DE yet stay near the top; plus a 12-row verification table against the text',
      ],
    },
    metrics: [
      { value: { zh: '185.7', en: '185.7' }, label: { zh: 'HF 对 H 原子分数自旋误差（kcal/mol）', en: 'HF fractional-spin error on H (kcal/mol)' } },
      { value: { zh: '43.6', en: '43.6' }, label: { zh: 'LDA 分数自旋误差，11 个泛函中最小', en: 'LDA fractional-spin error, smallest of 11' } },
      { value: { zh: '1327.7', en: '1327.7' }, label: { zh: 'Cr 原子分数自旋误差（HF，kcal/mol）', en: 'Cr fractional-spin error (HF, kcal/mol)' } },
      { value: { zh: '0', en: '0' }, label: { zh: '精确泛函的恒定性偏差（Eq. 7）', en: 'Constancy deviation of the exact functional (Eq. 7)' } },
    ],
  },
  loadPage: () =>
    import('./components/FspinPage').then((m) => ({ default: m.FspinPage })),
}

export default paperModule
