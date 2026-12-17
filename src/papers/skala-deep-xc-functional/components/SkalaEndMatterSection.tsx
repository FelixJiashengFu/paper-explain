import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { SPIN_SYMMETRY_CASES, TABLE6_EXTREMES } from '../data/skalaData'

export function SkalaEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  const limitations: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
    {
      title: {
        zh: '强多参考体系与自相互作用误差（SIE4x4 / W4-17 Multi-ref）仍依赖自旋破缺或新参考数据',
        en: 'Multi-reference & self-interaction regimes remain challenging (SIE4x4 = 12.68, W4-17 MR = 4.61)',
      },
      body: {
        zh: 'Skala 训练集在 W1-F12/W1w 构造阶段主动剔除了 %TAE[(T)] > 6% 的强静态相关分子，因此 W4-17 单参考子集达到 0.92 kcal/mol 化学精度，但 17 个多参考分子 MAE 仍有 4.61 kcal/mol；通过随机扰动初始 1RDM 触发自旋对称破缺（Sec. E.1），¹BN、B₂ 与 C₂ 的原子化能误差明显改善。',
        en: 'Training generation filters out %TAE[(T)] > 6%, yielding 0.92 kcal/mol on single-reference W4-17 vs 4.61 kcal/mol on the 17 multi-reference cases. Perturbing the initial 1RDM (Sec. E.1) finds broken-spin solutions for ¹BN, B₂, and C₂ that visibly improve TAE errors (Fig. 12, Table 5).',
      },
    },
    {
      title: {
        zh: '长程色散目前未由神经网络显式学习，依赖固定 D3(BJ) 校正',
        en: 'Very long-range dispersion relies on a fixed B3LYP-parameterized D3(BJ) correction',
      },
      body: {
        zh: '径向基高斯衰减 exp(−r² / 2s_c²) 最大尺度为 2.192 a₀，天然聚焦化学键及中短程非共价区（Sec. A.4）；极长程色散仍通过 D3(BJ) 叠加，把色散本身纳入神经网络学习被明确列为未来工作。',
        en: 'Because Eq. (18) Gaussian radial envelopes decay with maximum s_c = 2.192 a₀, the non-local branch focuses on bonding and medium-range interactions; very long-range dispersion relies on fixed D3(BJ) (future work).',
      },
    },
    {
      title: {
        zh: '格点收敛略逊于传统解析泛函，但仍保持亚 0.03 kcal/mol 量级可控变化',
        en: 'Grid convergence is slightly less smooth than analytical functionals yet stays within < 0.03 kcal/mol',
      },
      body: {
        zh: 'Fig. 13（p. 45）对比 PySCF grid level 3–5 相对 level 6 的 MAE：Skala-1.1 在 level 3 偏差约 0.028 kcal/mol，随网格加密至 level 5 单调降至 ~0.012 kcal/mol（Diet GMTKN55）/ ~0.004 kcal/mol（W4-17），足以支持稳定使用。',
        en: 'Fig. 13 shows MAE vs grid level 6 drops from ~0.028 kcal/mol at level 3 down to ~0.012 (Diet GMTKN55) and ~0.004 kcal/mol (W4-17) at level 5—slightly less smooth than analytic functionals, well inside chemical tolerances.',
      },
    },
    {
      title: {
        zh: '公开边界与不可独立复核项声明（严格实证溯源）',
        en: 'Transparency & Unverified-Artifacts Ledger (Strict Provenance Audit)',
      },
      body: {
        zh: 'MSR-ACC/TAE25、模型权重（MIT）及评估基准集均公开；但 MSR-ACC 中的 Conf / PA / IP / EA / Distortion / NCI / Reactions 子集暂未开源。同时正文未印刷 Fig. 4a 各分子的原始毫秒数表、Fig. 2a/8c/14 逐种子散点表及自研训练管线细节（已申请专利），本页均如实标明来源边界而未臆造。',
        en: 'While Skala weights/code (MIT) and MSR-ACC/TAE25 are public, MSR-ACC/Conf, PA, IP, EA, Distortion, NCI, and Reactions remain proprietary. Raw Fig. 4a wall-clock tables, per-seed point arrays in Figs. 2a/8c/14, and patented pipeline scripts are not tabulated in the PDF and are never fabricated here.',
      },
    },
  ]

  return (
    <section id="skala-endmatter" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '07 · 极端误差审计、自旋对称破缺与局限溯源' : '07 · Extreme Errors Audit, Spin Symmetry Breaking & Provenance'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '看清赢在哪里、输在哪里（Table 6 & Table 5），并画清实证边界'
            : 'Inspecting Extreme Wins/Losses (Table 6 & Table 5) Alongside Explicit Scope Limits'}
        </h2>

        {/* Table 6 Extremes */}
        <h3 className="mt-5 text-sm font-semibold text-slate-950 dark:text-white">
          Table 6 (p. 46) · {zh ? 'GMTKN55 中 Skala-1.1 与 ωB97M-V 预测误差差异最大的代表性反应（kcal/mol）' : 'Representative GMTKN55 Reactions with Largest Accuracy Divergence Between Skala and ωB97M-V'}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[700px] text-xs">
            <thead className="bg-white/60 dark:bg-white/[0.04]">
              <tr>
                <th className={thCls}>{zh ? '胜出方 / 子集' : 'Winner / Subset'}</th>
                <th className={thCls}>{zh ? '反应式' : 'Reaction'}</th>
                <th className={thCls}>Ref ΔE</th>
                <th className={thCls}>Skala err (a)</th>
                <th className={thCls}>ωB97M-V err (b)</th>
                <th className={thCls}>{zh ? '原表末列（注：符号为 |a|−|b|）' : 'Table col (|a|−|b|)'}</th>
              </tr>
            </thead>
            <tbody>
              {TABLE6_EXTREMES.map((r, i) => (
                <tr key={i} className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-1.5 font-mono-tech font-semibold">
                    <span className={r.winner === 'skala' ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}>
                      {r.winner === 'skala' ? 'Skala' : 'ωB97M-V'}
                    </span>{' '}
                    <span className="text-slate-500">({r.subset})</span>
                  </td>
                  <td className="px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-800 dark:text-slate-200">{r.reaction}</td>
                  <td className={tdCls}>{r.refEnergy.toFixed(2)}</td>
                  <td className={tdCls}>{r.skalaErr.toFixed(2)}</td>
                  <td className={tdCls}>{r.wb97mvErr.toFixed(2)}</td>
                  <td className={tdCls}>{r.printedDiffCol.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
          {zh
            ? '审读勘误注记：原文 Table 6 表头将最末列印为 “|b| − |a|”，但表内数值实为 |a| − |b|（例如第一行 |4.30| − |56.33| = −52.03 ≈ −52.04，末行 |−67.61| − |−7.25| = +60.36 ≈ +60.35）。同时最差单点 ²H₆N₂⁺ → H₃N + ²H₃N⁺（sie4x4）充分暴露了无 HF 精确交换在自相互作用离域电荷转移体系中的典型风险。'
            : 'Editorial audit note: Table 6’s header prints “|b| − |a|”, whereas the printed values follow |a| − |b| (e.g., row 1: |4.30| − |56.33| ≈ −52.04; bottom row: |−67.61| − |−7.25| ≈ +60.35). Meanwhile, ²H₆N₂⁺ dissociation (−67.61 kcal/mol error) highlights the classic delocalization/self-interaction error risk when omitting exact exchange.'}
        </p>

        {/* Table 5 Spin Symmetry Breaking */}
        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          Table 5 & Sec. E.1 (p. 43–44) · {zh ? '多参考分子自旋对称破缺（50 种子随机扰动 1RDM 极小值聚类）' : 'Spin-Symmetry Broken SCF Solutions on Multi-Reference W4-17 (50 Perturbed Seeds)'}
        </h3>
        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SPIN_SYMMETRY_CASES.map((c) => (
            <div key={c.molecule} className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">{c.molecule}</div>
              <div className="mt-1 space-y-0.5 font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                <div>B3LYP ⟨S²⟩: {c.b3lypS2}</div>
                <div>ωB97M-V ⟨S²⟩: {c.wb97mvS2}</div>
                <div className="font-semibold text-blue-700 dark:text-blue-300">Skala-1.1 ⟨S²⟩: {c.skalaS2}</div>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{c.note[lang]}</p>
            </div>
          ))}
        </div>

        {/* Limitations & Provenance */}
        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '审稿级局限性分析与溯源核查清单' : 'Critical Limitations & Provenance Audit'}
        </h3>
        <div className="mt-2 flex flex-col gap-3">
          {limitations.map((lim, i) => (
            <div key={i} className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                {i + 1}. {lim.title[lang]}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{lim.body[lang]}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
