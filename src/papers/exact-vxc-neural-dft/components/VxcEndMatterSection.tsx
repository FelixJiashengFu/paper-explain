import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'

export function VxcEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  const limitations: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
    {
      title: {
        zh: '1. NNLDA 在拉伸键能垒上退步（BH76: 21.3 vs PW92 15.1）',
        en: '1. NNLDA degrades on stretched transition-state barriers (BH76: 21.3 vs PW92 15.1)',
      },
      body: {
        zh: '尽管 NNLDA 将 G2 总能/原子误差从 146.1 压低到 4.9 kcal/mol 并将 G2 原子化能从 92.2 降至 23.1 kcal/mol，但在 BH76 反应能垒上却比 PW92 更差（21.3 vs 15.1）。作者指出 NNLDA 仅使用平衡态分子与孤立原子训练且缺乏梯度输入 s(r)，无法有效泛化至键大幅拉伸的过渡态密度。',
        en: 'While NNLDA cuts G2 E_tot/atom MAE (146.1 → 4.9) and AE MAE (92.2 → 23.1), it worsens BH76 barrier heights (21.3 vs 15.1). Trained on atoms and equilibrium dimers without gradient descriptors, LDA-level NNLDA struggles with stretched transition-state bonds (pp. 12–13).',
      },
    },
    {
      title: {
        zh: '2. 分子热化学精度 vs 固体 UEG 极限在 GGA 阶仍存在不可兼得权衡',
        en: '2. Thermochemistry vs solid-state UEG trade-off persists at the GGA rung',
      },
      body: {
        zh: 'NNGGA 虽打破总能与能垒记录，但在 s → 0 处不满足均匀电子气极限且斜率陡峭，易引发固体 SCF 不收敛（p. 8）。强制加入 tanh(s^1.5) 与 UEG 数据的 NNGGA-UEG 修复了 UEG 极限，却在三项分子基准上全面略逊于 NNGGA（G2 E_tot: 3.5 vs 1.9；G2 AE: 9.5 vs 7.6；BH76: 8.5 vs 7.7），显式暴露 GGA 表达力的物理权衡。',
        en: 'NNGGA violates the UEG limit with sharp low-s slopes that can stall SCF in solids (p. 8). Enforcing UEG via tanh(s^1.5) in NNGGA-UEG restores smooth s → 0 behavior, yet slightly degrades all molecular errors (E_tot/atom: 3.5 vs 1.9; AE: 9.5 vs 7.6; BH76: 8.5 vs 7.7), reflecting classic GGA expressivity limits.',
      },
    },
    {
      title: {
        zh: '3. 局域/半局域架构尚未解决自相互作用、长程电荷转移与强关联解离',
        en: '3. Semi-local rungs cannot solve self-interaction, charge transfer, or bond dissociation',
      },
      body: {
        zh: '作者在讨论中坦承：本工作仅探索至 GGA 层级；要攻克自相互作用误差（SIE）、精确电荷转移与强关联键解离，后续必须依托同一逆 DFT 势能监督框架向 meta-GGA 与非局域（non-local）泛函阶梯推进，并扩充固体周期性体系训练数据（p. 16）。',
        en: 'The authors note (p. 16) that severe DFT failures—self-interaction, charge transfer, and bond dissociation—require extending this inverse-DFT v_xc training paradigm to meta-GGA and non-local rungs, plus adding periodic solid-state reference data.',
      },
    },
    {
      title: {
        zh: '4. 与 Skala-1.1（arXiv:2506.14665）的学术脉络关联对比',
        en: '4. Conceptual Bridge to Skala-1.1 (arXiv:2506.14665)',
      },
      body: {
        zh: '本工作（2024）证明了“精确势能 v_xc(r) 监督”带来惊人的小样本泛化效率（仅 4–5 原子 + 2 分子、1.33 万参数即达 SCAN 级 GGA 精度），但依赖昂贵的有限元逆 DFT 提取训练势能；而后续微软 AI4Science 的 Skala-1.1（2025–2026）走出了互补路线——通过 40.9 万高精波函数反应能差 + 包络定理在线 SCF 微调 + 38.5 万参数原子中心非局域 meta-GGA，以更高数据与非局域表达力突破至超越杂化泛函的精度。两条路线共同揭示了“势能空间局域约束”与“非局域结构缩放”在深层密度泛函中的互补价值。',
        en: 'Kanungo et al. (2024) show that exact v_xc(r) supervision yields extraordinary sample efficiency (just 4–5 atoms + 2 dimers, 13.3k params reaching SCAN-like GGA accuracy), gated by inverse-DFT cost. By contrast, Microsoft’s Skala-1.1 (2025–2026) scales to 409k CCSD(T)/CBS reaction energies, envelope-theorem SCF fine-tuning, and a 385k-param non-local coarse-point meta-GGA to surpass hybrids—highlighting the complementarity between potential-level supervision and non-local expressivity.',
      },
    },
    {
      title: {
        zh: '5. 严格溯源与不可核实项声明（Provenance & Unverified Items Ledger）',
        en: '5. Explicit Provenance & Unverified-Items Ledger',
      },
      body: {
        zh: '• 外部数据与权重：论文正文未印刷已训练 PyTorch 权重、Eq. (7) 损失权重超参 c 的具体数值、Table 1 的能量单位，以及各单分子误差明细（Fig. 5a / Fig. 6b / Fig. S1–S2 原始数据存放在外部附件 TE_AE_BH.xlsx、G2_geom.json、BH76_geom.json 与 github.com/bikashkanungo/mlxc）。\n• 校验边界：本页所有柱状图数值（Fig. 5b / Fig. 6a / Fig. 7）与 Table 1 全表均直接读取并交叉核对自 27 页 PDF 原文；Lab 1 与 Lab 2 中的 PW92 / PBE 曲线、氢原子逆 DFT 与路径积分检验均为真实数学解析解，而 NNLDA/NNGGA/NNGGA-UEG 曲线调制则采用显式标明的示教参数化以展示 Eqs. (5)–(8) 的严格数学行为，绝不伪造未公开权重。',
        en: '• Unprinted / external items: trained PyTorch weights, numerical value of loss weight c in Eq. (7), explicit energy unit for Table 1, and per-molecule numeric arrays behind Figs. 5a/6b/S1/S2 (archived externally in TE_AE_BH.xlsx, G2_geom.json, BH76_geom.json, and github.com/bikashkanungo/mlxc).\n• Verification scope: all bar chart MAEs (Figs. 5b, 6a, 7) and Table 1 entries are verified verbatim against the 27-page PDF. Labs 1 & 2 run exact analytical PW92/PBE, H-atom inverse DFT, and path-integral integrability checks, while NN enhancement curves use explicitly labeled parametric probes of Eqs. (5)–(8) without fabricating external weights.',
      },
    },
  ]

  return (
    <section id="vxc-endmatter" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 审稿级局限、Skala 脉络与溯源声明' : '06 · Critical Limits, Skala Bridge & Provenance Audit'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '边界审读：权衡、数学细节与严格实证可核查清单'
            : 'Critical Assessment: Trade-Offs, Mathematical Audit & Provenance Ledger'}
        </h2>

        <div className="mt-5 flex flex-col gap-3">
          {limitations.map((item) => (
            <div
              key={item.title.en}
              className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {item.title[lang]}
              </h3>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {item.body[lang]}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
