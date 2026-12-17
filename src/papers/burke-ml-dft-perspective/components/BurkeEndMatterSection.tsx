import { AlertTriangle, FileCheck2 } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'

export function BurkeEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  const limitations: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
    {
      title: {
        zh: '全密度表征的维度灾难与极小非局域敏感性（Sec. 6）',
        en: 'Curse of dimensionality & delicate non-local sensitivity of full-density n(r) models',
      },
      body: {
        zh: '作者坦承：尽管理论上直接以全空间 n(r) 为输入可逼近 Hohenberg–Kohn 精确泛函，但在实践中任何微小远端密度扰动都可能剧烈改变 ML 预测能量，所需化学空间训练数据量极其庞大，致使跨物种组分泛化极为脆弱。',
        en: 'Feeding the entire 3D density n(r) theoretically enables learning the exact HK functional, yet tiny changes anywhere in n(r) can sharply perturb the ML energy—making training data demands for compositional transfer across elements daunting.',
      },
    },
    {
      title: {
        zh: 'DM21 的警钟：推理代价高企、SCF 收敛困难与局域外推失灵',
        en: 'DM21’s cautionary tale: high cost, SCF convergence struggles & out-of-domain drops',
      },
      body: {
        zh: '尽管 DM21 [96] 在 GMTKN55 与 QM9 上以杂化成本逼近双杂化精度并解决分数电子断键问题，综述明确指出“DM21 的希望已被高昂计算成本和自洽收敛困难打破”（p. 32），且后续独立测试揭示其在水团簇 [144] 与过渡金属化学 [145] 中精度明显滑坡。',
        en: 'Although DM21 [96] reached double-hybrid accuracy on GMTKN55/QM9 and cured fractional-charge dissociation curves, Akashi et al. warn (p. 32) that “the hopes of DM21 have been dashed by its high computational cost and difficulties with convergence,” alongside later failures on water clusters [144] and transition metals [145].',
      },
    },
    {
      title: {
        zh: '综述自身范围边界：非相对论无自旋显式写法、无统一自测跑分表与激发态简略',
        en: 'Perspective scope boundaries: spin-suppressed notation, no unified benchmark suite, brief excited-state coverage',
      },
      body: {
        zh: '为清晰阐释理论脉络，全文公式采用原子单位、非相对论且抑制了自旋与磁自由度（Sec. 2.1 注记）；作为领域综述专章，本文未自行执行全泛函横评跑分，所有数值均直接转引自原始文献（如 Table 1 引自 [116]，Table 2 引自 [101]）；含时 TDDFT 与激发态仅在 Sec. 4.2.5 简要提及。',
        en: 'Equations adopt atomic units, non-relativistic Hamiltonians, and suppressed spin notation for clarity (Sec. 2.1). As a synthesis chapter, the paper aggregates figures and tables from source publications (Table 1 from [116], Table 2 from [101]) rather than running a new unified benchmark; excited states and TDDFT are touched only briefly in Sec. 4.2.5.',
      },
    },
  ]

  const provenanceLedger: Array<{
    item: Record<Lang, string>
    status: Record<Lang, string>
    source: string
  }> = [
    {
      item: {
        zh: '元数据（标题、作者、机构、2025-03-03 日期、Springer 投稿信息、经费编号）',
        en: 'Metadata (title, authors, affiliations, 2025-03-03 date, Springer series, funding)',
      },
      status: { zh: '原文逐字核验', en: 'Verbatim Verified' },
      source: 'p. 1, p. 33 (Sec. 7)',
    },
    {
      item: {
        zh: '全部 36 条编号公式（HK/KS/gKS Eqs. 1–17、LDA/PBE/B3PW91 Eqs. 18–26、ML/Δ-ML/KS Reg Eqs. 27–35、DC-DFT Eq. 36）',
        en: 'All 36 numbered equations (HK/KS/gKS Eqs. 1–17, LDA/PBE/B3PW91 Eqs. 18–26, ML/KS Reg Eqs. 27–35, DC-DFT Eq. 36)',
      },
      status: { zh: '原文核验 + KaTeX String.raw 渲染', en: 'Verbatim Verified + KaTeX' },
      source: 'pp. 5–31',
    },
    {
      item: {
        zh: 'Table 1（pcNN 144 分子 & 48 固体含括号注释）与 Table 2（RDE 信噪比含 n/d 项）',
        en: 'Table 1 (pcNN 144 molecules & 48 solids w/ parenthetical note) and Table 2 (RDE SNR w/ n/d)',
      },
      status: { zh: '原文逐行逐格核验', en: 'Verbatim Tabulated' },
      source: 'p. 24 (Ref. [116]), p. 30 (Ref. [101])',
    },
    {
      item: {
        zh: '实验室 1（Slater 径向变分 DC-DFT 模型）与实验室 2（一维软库仑 KS 有限差分 SCF 求解器）',
        en: 'Lab 1 (radial Slater variational DC-DFT model) & Lab 2 (1D soft-Coulomb KS finite-difference SCF)',
      },
      status: { zh: '独立教学物理求解器（非正文印刷原始网格数据）', en: 'Pedagogical Real Physics Simulators' },
      source: 'Engine verified against Eqs. (8)–(14), (33)–(36)',
    },
    {
      item: {
        zh: 'Fig. 1（ML 双路径示意图）及 Fig. 2 / Fig. 4 转引原文献散点数组',
        en: 'Fig. 1 schematic & raw external curve points in Figs. 2, 3, 4, 5',
      },
      status: { zh: 'Fig. 1 为概念重绘；原图未印刷原始坐标数组，本页不臆造数值', en: 'Fig. 1 schematic; raw external arrays not printed in PDF' },
      source: 'p. 15, pp. 20, 23, 29–30',
    },
    {
      item: {
        zh: 'Sec. 5 表格中“后续 Skala-1.1 演进对照”栏',
        en: '“Subsequent Bridge (Skala-1.1)” column in Sec. 5',
      },
      status: { zh: '站内跨论文互参（Skala 发表在后，本综述未引用）', en: 'Cross-module reference (post-Mar 2025; not cited by Burke et al.)' },
      source: 'Sibling module arXiv:2506.14665',
    },
  ]

  return (
    <section id="burke-endmatter" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 批判性审读、局限边界与实证溯源清单' : '06 · Critical Limitations & Provenance Audit'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '边界意识与严格核查：哪些来自原文实证，哪些属于数学推演或互参'
            : 'Scope Discipline: Separating Verbatim Paper Evidence, Engine Models & External Bridges'}
        </h2>

        <div className="mt-5 flex flex-col gap-3">
          {limitations.map((lim, i) => (
            <div
              key={i}
              className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                <AlertTriangle className="size-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  {i + 1}. {lim.title[lang]}
                </span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {lim.body[lang]}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
          <FileCheck2 className="size-4 text-emerald-600 dark:text-emerald-400" />
          <span>{zh ? '实证溯源与未核实项审计账本' : 'Provenance & Verification Audit Ledger'}</span>
        </h3>
        <div className="mt-2.5 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[660px] text-xs">
            <thead className="bg-white/60 dark:bg-white/[0.04]">
              <tr>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                  {zh ? '内容单元' : 'Artifact / Claim'}
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                  {zh ? '核验状态' : 'Verification Status'}
                </th>
                <th className="px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                  {zh ? '依据位置' : 'Source Anchor'}
                </th>
              </tr>
            </thead>
            <tbody>
              {provenanceLedger.map((row, idx) => (
                <tr key={idx} className="border-t border-black/8 dark:border-white/10">
                  <td className="px-3 py-2 text-slate-800 dark:text-slate-200">{row.item[lang]}</td>
                  <td className="px-3 py-2 font-medium text-emerald-700 dark:text-emerald-300">
                    {row.status[lang]}
                  </td>
                  <td className="px-3 py-2 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                    {row.source}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}
