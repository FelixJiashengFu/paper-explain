import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'

export function Tae25EndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  const limitations: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
    {
      title: {
        zh: '1. 仅限纯电子、非相对论、≤5 重原子、闭壳层单参考平衡态构型',
        en: '1. Restricted to Nonrelativistic Electronic PES, ≤5 Heavy Atoms, Closed-Shell Single-Ref Minima',
      },
      body: {
        zh: '为专注电子势能面精度，W1-F12 未计算标量相对论、自旋轨道耦合、对角 Born–Oppenheimer 修正（DBOC）与零点振动能（ZPVE）；同时自由基、三重态基态（~5%）、强静态相关（%TAE[(T)] > 6%，另 ~5%，包括 F₂）与非平衡态扭曲/过渡态均不在本集内，而 5 重原子分子仅按算力预算分层抽样。',
        en: 'Scalar relativistic, spin-orbit, DBOC, and ZPVE terms are omitted to isolate the nonrelativistic electronic PES. Open-shell species, triplet ground states (~5%), multireference molecules (%TAE[(T)] > 6%, ~5%, including F₂), and non-equilibrium geometries are excluded; 5-heavy-atom species are subsampled rather than exhaustive.',
      },
    },
    {
      title: {
        zh: '2. 图规则与几何优化对特殊成键及对称鞍点的固有漏损（W4-17 缺失 5 例）',
        en: '2. Graph Rule & Harmonic Minimum Filters Miss Unusual Bridges and Saddle Points (5 W4-17 Cases)',
      },
      body: {
        zh: '如第 7 页检验所示，B₂H₆ 的三中心二电子氢桥键无法由标准双原子价键 SMILES 枚举构造；而 H₂O₂、CH₃CHO 与 N₂H₄ 虽生成了图，却在 B3LYP-D3(BJ)/def2-TZVPP 几何优化中落入虚频鞍点而被剔除，C₄H₄ 也因不稳定未入选（但保留了 ~24 种其他异构体）。',
        en: 'As audited on p. 7, B₂H₆’s 3c-2e bridging bonds cannot be expressed by standard pairwise SMILES graph rules; H₂O₂, CH₃CHO, and N₂H₄ graphs converged to saddle points rather than real-frequency minima at B3LYP-D3(BJ)/def2-TZVPP; C₄H₄ was lost to instability (though ~24 other isomers remain).',
      },
    },
    {
      title: {
        zh: '3. 商业软件依赖与自下而上 SMILES 生成代码的边界',
        en: '3. Commercial Software Dependencies (ORCA / Molpro) & Pipeline Details',
      },
      body: {
        zh: 'OpenBabel 与 xtb 开源，但 DFT 级联优化与 W1-F12 标签分别依赖商业软件 ORCA 与 Molpro 2024.1。原文 Code availability 说明 SMILES 生成算法伪代码已随 Zenodo 数据集发布，未提供额外独立软件仓库；所有作者申报了数据生成系统相关专利申请。',
        en: 'While OpenBabel and xtb are open-source, DFT refinement and W1-F12 labeling used commercial ORCA and Molpro 2024.1. Graph-generation pseudocode accompanies the Zenodo release, while authors declare a filed patent application on the data generation system.',
      },
    },
  ]

  const auditLedger: Array<{ item: Record<Lang, string>; finding: Record<Lang, string>; tag: string }> = [
    {
      tag: 'AUDIT · FIG. 5b',
      item: {
        zh: 'Fig. 5b 图注与正文第 8 页关于 B3LYP 单重态–三重态能隙方向完全相反（已核对原图）',
        en: 'Fig. 5b caption contradicts p. 8 main text on B3LYP S₀–T₁ gap bias (verified on PDF p. 8)',
      },
      finding: {
        zh: '核查原 PDF 第 8 页 Fig. 5b 坐标轴：横轴为 S₀–T₁ gap [eV] @ B3LYP/tzvp，纵轴为 S₀–T₁ gap [eV] @ W1w，所有数据点均位于 y = x 对角线上方（且 B3LYP ≈ 0 的插图样本在 W1w 下为 0.0–0.4 eV）。由此实证：B3LYP 严格“低估”能隙（与正文一致），Fig. 5b 图注中的 “only overestimated by B3LYP, never underestimated” 系预印本反义笔误。',
        en: 'Inspecting Fig. 5b on PDF p. 8 directly: x = B3LYP/tzvp, y = W1w, and every point lies on or above the y = x diagonal (inset at B3LYP ≈ 0 shows W1w = 0.0–0.4 eV). Thus B3LYP strictly underestimates the gap (matching the main text); the Fig. 5b caption wording “overestimated” is a preprint typo.',
      },
    },
    {
      tag: 'AUDIT · FIG. 5a',
      item: {
        zh: '第 8 页“false negatives / false positives”术语表述小瑕疵',
        en: 'Terminology wording note on “false negatives” vs “false positives” (p. 8)',
      },
      finding: {
        zh: '正文写到“may result in some ‘false negatives’ (i.e., erroneously flagging well-behaved molecules as having multireference character)”——将良性分子错判为多参考实为多参考检测的“假阳性”，而图 5a 显示小基组 < W4 的实际效果恰恰是几乎不误杀良性分子（左上象限几乎空白），只产生少量由 W1-F12 兜底拦截的漏判。',
        en: 'Text p. 8 defines “false negatives” parenthetically as erroneously flagging well-behaved molecules; in Fig. 5a (x = W4, y = 6-31G*), points lie below the diagonal so well-behaved molecules (x < 6) are virtually never flagged (y > 6 is empty), while W1-F12 later catches the few x > 6, y ≤ 6 misses.',
      },
    },
    {
      tag: 'AUDIT · P. 3 VALENCY',
      item: {
        zh: '第 3 页最高价态列表对 F 的字面规则与化学实际之别',
        en: 'Literal p. 3 max-valency clause for F vs chemical behavior',
      },
      finding: {
        zh: '第 3 页原文逐字写明：“1 for Li and Na; 2 for Be, O, and Mg; 4 for B, C, N, and Cl; and 6 for every other element”。按字面“其余元素”会把 F 也落入 6 价，本页数据表严格如实标注原文规则并加注说明。',
        en: 'Page 3 states literally: “1 for Li and Na; 2 for Be, O, and Mg; 4 for B, C, N, and Cl; and 6 for every other element.” Our element table preserves the literal rule while noting fluorine’s standard chemical behavior.',
      },
    },
    {
      tag: 'UNPRINTED DATA',
      item: {
        zh: 'Fig. 6 非插图泛函数值、Fig. 2b 各元素精确计数及 73,040 逐分子记录',
        en: 'Unprinted Fig. 6 μ/σ for non-inset functionals & per-element raw counts',
      },
      finding: {
        zh: 'PDF 第 9 页 Fig. 6 仅在右侧三个对数直方图插图中印刷了 μ 与 σ（ωB97X(2)/QZ、ωB97M-V/QZ、B97M-V/QZ）；其余泛函与 SV/TZ 基组为小提琴图展示。Fig. 2c 形状占比 0.6% + 15.2% + 84.3% = 100.1% 系原文保留 1 位小数四舍五入所致。完整 73,040 条 QCSchema 数据存放于 Zenodo（10.5281/zenodo.15387279）。',
        en: 'Only the 3 right-hand insets in Fig. 6 print exact μ and σ values; remaining functionals/basis sets appear as violin distributions. Fig. 2c shape shares (0.6 + 15.2 + 84.3 = 100.1%) reflect 1-decimal rounding. Full 73,040 per-molecule records live on Zenodo (10.5281/zenodo.15387279).',
      },
    },
  ]

  return (
    <section id="tae25-endmatter" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 科学局限性、审读勘误与实证溯源台账' : '06 · Scientific Limitations, Editorial Errata & Provenance Ledger'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '适用边界声明与逐页核验发现（含 Fig. 5b 原文笔误勘误）'
            : 'Dataset Scope Boundaries & Page-Verified Audit Notes (Including Fig. 5b Erratum)'}
        </h2>

        <div className="mt-5 flex flex-col gap-3">
          {limitations.map((lim) => (
            <div key={lim.title.en} className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{lim.title[lang]}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{lim.body[lang]}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '实证溯源与不可核实/勘误清单' : 'Provenance, Errata & Unprinted-Data Ledger'}
        </h3>
        <div className="mt-2 flex flex-col gap-3">
          {auditLedger.map((entry) => (
            <div
              key={entry.tag}
              className="rounded-2xl border border-amber-600/25 bg-amber-500/[0.07] p-4 dark:border-amber-400/25 dark:bg-amber-400/[0.05]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-950 dark:text-white">{entry.item[lang]}</h4>
                <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-amber-900 dark:text-amber-200">
                  {entry.tag}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{entry.finding[lang]}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
