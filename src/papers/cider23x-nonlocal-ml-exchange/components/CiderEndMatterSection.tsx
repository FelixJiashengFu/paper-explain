import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { PRECISION_SUMMARY } from '../data/ciderData'

export function CiderEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  const limitations: Array<{ title: Record<Lang, string>; body: Record<Lang, string> }> = [
    {
      title: {
        zh: '仅拟合交换能（不含关联/范德华色散），小能差 WTMAD-2 与孤立原子 SCF 仍存短板',
        en: 'Exchange-only training omits learned correlation/vdW; small-energy WTMAD-2 sensitivity remains',
      },
      body: {
        zh: '文中明确强调（Sec. II.D & Sec. S2.B）：尽管借用了 vdW-DF 的可分离核算法，CIDER23X 仅训练精确交换 E_x，因此不描述范德华关联而依赖外加 D4 校正。在对小反应能差高权重的 WTMAD-2 上，PW6B95/NL-MGGA-DTR 为 6.29（优于 r²SCAN 7.19 与 PBE0/SL-MGGA 7.86，但仍落后 PW6B95 5.39 与 ωB97M-V 3.13）。',
        en: 'As noted in Sec. II.D & §S2.B, CIDER23X fits exact exchange only and relies on external D4 dispersion. Under WTMAD-2 (which heavily weights tiny NCI energies), PW6B95/NL-MGGA-DTR scores 6.29 (beating r²SCAN 7.19 yet trailing PW6B95 5.39 and ωB97M-V 3.13).',
      },
    },
    {
      title: {
        zh: '极少数高难体系的轨道梯度震荡与 PAW 特征投影器数值收敛障碍（ReSe₂）',
        en: 'Residual orbital-gradient oscillations on isolated ions & PAW convergence issue on ReSe₂',
      },
      body: {
        zh: '在 GMTKN55 中，虽然 NL-MGGA-DTR 全部 2,462 个单点均可收敛至 10⁻⁴ E_h，但仍有 10 个体系未能达到 10⁻⁹ E_h 极严苛阈值（Appendix A9 指出孤立原子/离子与碱金属体系轨道梯度会在 ~10⁻³ E_h 附近轻微震荡，部分体系需以 PBE 轨道启动）。固体带隙中 ReSe₂ 在 α=0.35 下 PAW 校正未收敛，须改用 SG15 模守恒赝势（NCPP）求解（Appendix A11）。',
        en: 'In GMTKN55, 2,452/2,462 single points with NL-MGGA-DTR converge to 10⁻⁹ E_h while 10 stop at 10⁻⁸/10⁻⁴ E_h (some isolated atoms/alkalis require PBE orbital initialization, Appendix A9). In solids, ReSe₂ failed PAW convergence at α=0.35 and required SG15 NCPP (Appendix A11).',
      },
    },
    {
      title: {
        zh: '重碱金属与碱土金属晶格常数严重欠结合（Table S11: Rb, K, Ba）',
        en: 'Severe lattice-constant underbinding in heavy alkali and alkaline-earth metals (Table S11)',
      },
      body: {
        zh: '在 SOL62 晶格常数测试中（Table S11），PBE0/NL-MGGA-DTR 的整体 MAE（0.048 Å）略优于 PBE（0.057 Å），但不如 r²SCAN（0.031 Å）和 HSE06（0.036 Å）；尤其对 Rb（5.834 vs 实测 5.585 Å，最大误差 0.249 Å）、K（5.406 vs 5.225 Å）与 Ba（5.221 vs 5.007 Å）出现显著膨胀，致使整体 RMSE（0.070 Å）仅与 PBE（0.071 Å）相当。',
        en: 'On SOL62 lattice constants (Table S11), PBE0/NL-MGGA-DTR achieves 0.048 Å MAE (slightly below PBE 0.057 Å, above r²SCAN 0.031 Å and HSE06 0.036 Å), but severely overestimates Rb (5.834 vs 5.585 Å, max error 0.249 Å), K, and Ba, pushing overall RMSE to 0.070 Å.',
      },
    },
    {
      title: {
        zh: 'Si 中 Cu_Si +/0 缺陷能级偏差与未验证材料域边界',
        en: 'Cu_Si +/0 defect transition discrepancy & untested materials/non-equilibrium regimes',
      },
      body: {
        zh: 'Fig. 9 中 CIDER 几乎所有 512 原子缺陷能级相对实验误差均 ≤0.10 eV，唯独 Cu_Si +/0 为 0.02 eV（Freysoldt）vs 实验 0.21 eV；Table S14 揭示文献中 64 原子 HSE06 的 0.21 eV 实际上未在 k 点网格上收敛（4×4×4 Γ 降至 0.10 eV，CIDER 同网为 0.14 eV）。此外正文明确提醒：目前测试几乎不含非平衡构型、三元/四元复杂材料、无序相、弹性模量与声子振动性质。',
        en: 'While 512-atom Si defects agree within ≤0.10 eV, Cu_Si +/0 drops to 0.02 eV vs 0.21 eV Expt.; Table S14 shows the prior 64-atom HSE06 value (0.21 eV) was unconverged with k-mesh (falling to 0.10 eV at 4×4×4 Γ vs 0.14 eV CIDER). Non-equilibrium structures, ternaries/quaternaries, disordered phases, elastic constants, and phonons remain untested.',
      },
    },
  ]

  return (
    <section id="cider-endmatter" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 数值精度验证、审稿级局限与严格实证溯源' : '06 · Numerical Precision Audit, Limitations & Provenance Ledger'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? 'PySCF/GPAW 跨代码一致性（Tables S15–S17）、晶格常数表现与未印刷项透明清单'
            : 'Cross-Code Precision (Tables S15–S17), SOL62 Lattices & Explicit Unprinted-Data Audit'}
        </h2>

        {/* Numerical precision summary cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
              Tables S15–S17 (pp. 47, 51) · {zh ? '数值近似精度汇总' : 'Approximation Error Audits'}
            </div>
            <table className="w-full text-xs">
              <thead className="bg-white/40 dark:bg-white/[0.02]">
                <tr>
                  <th className={thCls}>{zh ? '一致性对照项' : 'Consistency Check'}</th>
                  <th className={thCls}>{zh ? '轻分子 (H₂–H₂O)' : 'Rows 1–2'}</th>
                  <th className={thCls}>{zh ? '全集误差' : 'Overall'}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-1.5 text-slate-800 dark:text-slate-200">
                    {zh ? 'Table S15 · PySCF 辅助基 vs 直接积分' : 'Table S15 · PySCF Aux vs Numerical'}
                  </td>
                  <td className={tdCls}>MAD 0.27 meV</td>
                  <td className={tdCls}>MAD 0.60 meV · RMSD 0.89 meV</td>
                </tr>
                <tr className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-1.5 text-slate-800 dark:text-slate-200">
                    {zh ? 'Table S16 · PySCF 全电子 vs GPAW PAW (CIDER)' : 'Table S16 · PySCF vs GPAW PAW (CIDER)'}
                  </td>
                  <td className={tdCls}>MAD {PRECISION_SUMMARY.pyscfVsGpaw.ciderMadFirstTwoRowsEv.toFixed(3)} eV</td>
                  <td className={tdCls}>
                    MAD {PRECISION_SUMMARY.pyscfVsGpaw.ciderMadAllEv.toFixed(3)} eV (PBE {PRECISION_SUMMARY.pyscfVsGpaw.pbeMadAllEv.toFixed(3)} eV)
                  </td>
                </tr>
                <tr className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-1.5 text-slate-800 dark:text-slate-200">
                    {zh ? 'Table S17 · Nyström tol 10⁻³ / 10⁻⁸ vs 10⁻⁵' : 'Table S17 · Nyström tol 10⁻³ / 10⁻⁸ vs 10⁻⁵'}
                  </td>
                  <td className={tdCls}>SOL62: 3.92 / 0.24 meV</td>
                  <td className={tdCls}>
                    MoM: {PRECISION_SUMMARY.nystromTableS17Mev.momLargeTol1e3} / {PRECISION_SUMMARY.nystromTableS17Mev.momSmallTol1e8} meV
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
              Table S11 (p. 44) · {zh ? 'SOL62 晶格常数相对实验误差汇总 (Å)' : 'SOL62 Lattice Constant Errors vs Expt. (Å)'}
            </div>
            <table className="w-full text-xs">
              <thead className="bg-white/40 dark:bg-white/[0.02]">
                <tr>
                  <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                  <th className={thCls}>Train / Val / Test MAE</th>
                  <th className={thCls}>All MAE / RMSE</th>
                  <th className={thCls}>MAXE (Sys)</th>
                </tr>
              </thead>
              <tbody>
                {(Object.entries(PRECISION_SUMMARY.sol62LatticeConstantsMaeA) as Array<[string, typeof PRECISION_SUMMARY.sol62LatticeConstantsMaeA.PBE]>).map(
                  ([fn, stats]) => (
                    <tr key={fn} className={`border-t border-black/8 dark:border-white/10 ${fn === 'CIDER' ? 'bg-amber-500/10' : ''}`}>
                      <td className={`${tdCls} font-semibold`}>{fn === 'CIDER' ? 'PBE0/DTR' : fn}</td>
                      <td className={tdCls}>
                        {stats.train.toFixed(3)} / {stats.val.toFixed(3)} / {stats.test.toFixed(3)}
                      </td>
                      <td className={tdCls}>
                        {stats.all.toFixed(3)} / {stats.rmse.toFixed(3)}
                      </td>
                      <td className={tdCls}>
                        {stats.maxErr.toFixed(3)} ({stats.maxSys})
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Critical Limitations */}
        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '关键局限性与工程使用边界' : 'Critical Limitations & Scope Boundaries'}
        </h3>
        <div className="mt-2 flex flex-col gap-3">
          {limitations.map((lim, idx) => (
            <div key={idx} className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                {idx + 1}. {lim.title[lang]}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{lim.body[lang]}</p>
            </div>
          ))}
        </div>

        {/* Explicit Provenance / Unverified Ledger */}
        <div className="mt-6 rounded-2xl border border-amber-600/30 bg-amber-500/10 p-4 dark:border-amber-400/25">
          <h3 className="text-sm font-semibold text-amber-950 dark:text-amber-200">
            {zh ? '不可核实 / 未印刷原始明细与公式审计清单（严格防伪边界）' : 'Unverified / Non-Tabulated Artifacts & Equation Audit Ledger'}
          </h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
            <li>
              •{' '}
              {zh
                ? 'Eq. (18) 归一化前因子审读发现：正文印刷为 ((Bᵢ+B₀)/2)^(3/2) 并声明 UEG 处 Gᵢ=2，但直接代入 Eqs. (19)–(23) 精确积分得 1/√2；使 Gᵢ^UEG=2 与 x_{i+2}(UEG)=0 成立的相容归一化为 (Bᵢ+B₀)^(3/2)（差 2^(3/2) 倍），本页面保持公式原貌并在实验引擎中显式对比两种口径。'
                : 'Eq. (18) UEG normalization audit: verbatim prefactor ((Bᵢ+B₀)/2)^(3/2) combined with Eqs. (19)–(23) integrates to 1/√2 on an unpolarized UEG rather than the stated Gᵢ=2 (needed for x_{i+2}=0 on p. 6); (Bᵢ+B₀)^(3/2) yields Gᵢ=2 identically. Both are exposed transparently in ciderEngine.ts.'}
            </li>
            <li>
              •{' '}
              {zh
                ? '未印刷逐项数值的柱状图：Fig. 1（相对 PBE0 的 GMTKN55 MoM）、Fig. 2（SOL62 相对 PBE0 的逐划分子图，正文仅给 NL-MGGA 三变体总体 MAD = 0.13 eV/atom）、Fig. 4、Fig. 8(b)（216 原子 2×2×2 k 点空位壁时柱高，正文仅给出 NL-MGGA-DTR 相对 r²SCAN 约慢 25% 和 50%）与 Fig. S1，因原文献未提供数据表，本页拒绝通过像素目测反推伪造表格。'
                : 'Figures without printed per-bar tables: Fig. 1 (MoM vs PBE0), Fig. 2 (SOL62 split bars; text gives only 0.13 eV/atom overall MAD vs PBE0), Fig. 4, Fig. 8(b) (2×2×2 k-mesh vacancy wall times; text states only ~25% C and ~50% Si slowdown vs r²SCAN), and Fig. S1. No pixel-estimated numbers are fabricated here.'}
            </li>
            <li>
              •{' '}
              {zh
                ? '训练好的稀疏 GP/样条具体权重矩阵（{αₐ} 与控制点集合 {x̃ₐ}）及代码许可证字符串：正文仅提供 GitHub 下载仓库 mir-group/CiderPressLite（Sec. V）而未在 PDF 中写明开源许可证名称与控制点数值表，故元数据如实标为 arXiv Preprint，交互实验采用解析两中心密度与示范残差核做真实微积分/矩阵求解。'
                : 'Trained GP control points {x̃ₐ}, spline coefficient weights {αₐ}, and explicit code license name are hosted externally at mir-group/CiderPressLite (Sec. V) and not printed in the PDF; metadata records “arXiv Preprint” and interactive labs use exact analytic densities and real linear algebra rather than fabricated spline weights.'}
            </li>
          </ul>
        </div>
      </GlassCard>
    </section>
  )
}
