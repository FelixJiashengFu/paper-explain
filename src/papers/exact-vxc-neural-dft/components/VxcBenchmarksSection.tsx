import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  BENCHMARK_SUMMARY_BARS,
  METHOD_HYPERPARAMS,
  TABLE1_MEAN_FIELD_ERRORS,
  TABLE1_PRINTED_MAE,
  type FunctionalKey,
} from '../data/vxcData'
import { computeBenchmarkReductions, computeTable1Maes } from '../engine/vxcEngine'

type BenchTab = 'summary' | 'density-table1' | 'methods'

export function VxcBenchmarksSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [tab, setTab] = useState<BenchTab>('summary')
  const [focusFn, setFocusFn] = useState<FunctionalKey>('NNGGA')

  const reductions = useMemo(() => computeBenchmarkReductions(), [])
  const recomputedTable1Maes = useMemo(() => computeTable1Maes(), [])

  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="vxc-benchmarks" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '05 · 全量基准结果与密度质量核验' : '05 · Benchmarks & Self-Consistent Density Verification'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '零样本泛化 G2 总能 / 原子化能、BH76 能垒与 Table 1 平均场密度误差'
                : 'Zero-Shot G2 Total & Atomization Energies, BH76 Barriers, and Table 1 Density Audit'}
            </h2>
          </div>

          <GlassTabs<BenchTab>
            aria-label="Benchmark view tabs"
            size="sm"
            value={tab}
            onValueChange={setTab}
            options={[
              { value: 'summary', label: zh ? 'Figs. 5b–7 汇总' : 'Figs. 5b–7 Summary' },
              { value: 'density-table1', label: zh ? 'Table 1 密度误差' : 'Table 1 Density' },
              { value: 'methods', label: zh ? '第 3 节计算设定' : 'Sec. 3 Setup' },
            ]}
          />
        </div>

        {tab === 'summary' && (
          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-bold text-rose-700 dark:text-rose-300">
                  −{reductions.nnggaVsPbeG2TotalPct.toFixed(1)}%
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {zh ? 'NNGGA vs PBE（G2 总能/原子）' : 'NNGGA vs PBE (G2 E_tot/atom)'}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  14.9 → 1.9 kcal/mol (97 mols)
                </div>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-bold text-blue-700 dark:text-blue-300">
                  −{reductions.nnldaVsPw92G2TotalPct.toFixed(1)}%
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {zh ? 'NNLDA vs PW92（G2 总能/原子）' : 'NNLDA vs PW92 (G2 E_tot/atom)'}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  146.1 → 4.9 kcal/mol (97 mols)
                </div>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-bold text-emerald-700 dark:text-emerald-300">
                  −{reductions.nnggaVsPbeAePct.toFixed(1)}%
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {zh ? 'NNGGA vs PBE（G2 原子化能）' : 'NNGGA vs PBE (G2 AE, 147 mols)'}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  19.4 → 7.6 kcal/mol (SCAN: 6.8)
                </div>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-bold text-slate-950 dark:text-white">
                  −{reductions.nnggaVsPbeBarrierPct.toFixed(1)}%
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {zh ? 'NNGGA vs PBE（BH76 能垒）' : 'NNGGA vs PBE (BH76, 60 rxns)'}
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  9.6 → 7.7 kcal/mol (SCAN: 7.5)
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[680px] text-xs">
                <thead className="bg-white/65 dark:bg-white/[0.04]">
                  <tr>
                    <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                    <th className={thCls}>{zh ? '阶梯' : 'Rung'}</th>
                    <th className={thCls}>G2 E_tot/atom (97, Fig. 5b)</th>
                    <th className={thCls}>G2 AE (147, Fig. 6a)</th>
                    <th className={thCls}>BH76 (60, Fig. 7)</th>
                    <th className={thCls}>ΔE_MF MAE (Table 1*)</th>
                  </tr>
                </thead>
                <tbody>
                  {BENCHMARK_SUMMARY_BARS.map((row) => (
                    <tr
                      key={row.key}
                      className={`border-t border-black/8 dark:border-white/10 ${
                        row.key === 'NNGGA'
                          ? 'bg-rose-500/10 font-semibold'
                          : row.isNN
                            ? 'bg-blue-500/[0.05]'
                            : ''
                      }`}
                    >
                      <td className="px-2.5 py-2 font-mono-tech font-bold text-slate-950 dark:text-white">
                        {row.label}
                      </td>
                      <td className="px-2.5 py-2 text-slate-600 dark:text-slate-300">{row.rung}</td>
                      <td className={tdCls}>{row.g2TotalEnergyPerAtomMae.toFixed(1)} kcal/mol</td>
                      <td className={tdCls}>{row.g2AtomizationMae.toFixed(1)} kcal/mol</td>
                      <td className={tdCls}>{row.bh76BarrierMae.toFixed(1)} kcal/mol</td>
                      <td className={tdCls}>{row.table1MeanFieldMae.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '为何单原子总能（E_tot = Σ n_A E_A − AE）的改善尤为关键？传统泛函在原子化能或反应能中常依靠单原子与分子系统误差相互抵消；NNGGA 直接在绝对单原子总能上拿下 1.9 kcal/mol（逼近 1 kcal/mol 化学精度，胜过 SCAN 2.5 与 B3LYP 7.0），证明相对能量改善源于单体系统与势能本身更准确，而非巧合抵消。*Table 1 原始表未标注能量单位。'
                : 'Why absolute E_tot/atom (via E_tot = Σ n_A E_A − AE across 97 second-row G2 molecules) matters: many DFT functionals rely on systematic cancellation between molecules and free atoms. Reaching 1.9 kcal/mol MAE on E_tot/atom (ahead of SCAN 2.5 and B3LYP 7.0) shows relative energy gains stem from genuinely accurate individual energies and potentials rather than error cancellation. *Table 1 omits an explicit unit.'}
            </p>
          </div>
        )}

        {tab === 'density-table1' && (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '为剥离能量泛函误差、纯测自洽电子密度质量，作者采用 Gould (2023) 的平均场误差 ΔE_MF = E_MF[ρ_approx] − E_MF[ρ_exact]（其中非相互作用动能 T_s[ρ] 通过逆 DFT 求得），测试 8 个全部位于训练集之外的体系。'
                  : 'To isolate density quality from XC functional errors, the authors compute the mean-field error ΔE_MF = E_MF[ρ_approx] − E_MF[ρ_exact] (recovering T_s[ρ] via inverse DFT) across 8 out-of-training systems.'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(['PW92', 'PBE', 'SCAN', 'B3LYP', 'NNLDA', 'NNGGA', 'NNGGA_UEG'] as FunctionalKey[]).map((fn) => (
                  <button
                    key={fn}
                    type="button"
                    onClick={() => setFocusFn(fn)}
                    className={`rounded-lg px-2 py-1 font-mono-tech text-[11px] font-semibold transition ${
                      focusFn === fn
                        ? 'bg-slate-900 text-white dark:bg-blue-600'
                        : 'bg-black/[0.05] text-slate-700 dark:bg-white/[0.06] dark:text-slate-300'
                    }`}
                  >
                    {fn === 'NNGGA_UEG' ? 'NNGGA-UEG' : fn}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[700px] text-xs">
                <thead className="bg-white/65 dark:bg-white/[0.04]">
                  <tr>
                    <th className={thCls}>{zh ? '测试体系' : 'System'}</th>
                    {(['PW92', 'PBE', 'SCAN', 'B3LYP', 'NNLDA', 'NNGGA', 'NNGGA_UEG'] as FunctionalKey[]).map((fn) => (
                      <th
                        key={fn}
                        className={`${thCls} ${focusFn === fn ? 'text-blue-700 dark:text-blue-300' : ''}`}
                      >
                        {fn === 'NNGGA_UEG' ? 'NNGGA-UEG' : fn}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE1_MEAN_FIELD_ERRORS.map((row) => (
                    <tr key={row.system} className="border-t border-black/8 dark:border-white/10">
                      <td className="px-2.5 py-1.5 font-mono-tech font-semibold text-slate-950 dark:text-white">
                        {row.system}
                        {row.note && (
                          <div className="font-sans text-[10px] font-normal text-slate-500">
                            {row.note[lang]}
                          </div>
                        )}
                      </td>
                      {(['PW92', 'PBE', 'SCAN', 'B3LYP', 'NNLDA', 'NNGGA', 'NNGGA_UEG'] as FunctionalKey[]).map((fn) => (
                        <td
                          key={fn}
                          className={`${tdCls} ${
                            focusFn === fn ? 'bg-blue-500/10 font-bold text-slate-950 dark:text-white' : ''
                          }`}
                        >
                          {row[fn]}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t-2 border-black/15 bg-slate-900/[0.04] font-bold dark:border-white/20 dark:bg-white/[0.05]">
                    <td className="px-2.5 py-2 font-mono-tech text-slate-950 dark:text-white">
                      MAE ({zh ? '原表 / 复算一致' : 'Printed / Verified'})
                    </td>
                    {(['PW92', 'PBE', 'SCAN', 'B3LYP', 'NNLDA', 'NNGGA', 'NNGGA_UEG'] as FunctionalKey[]).map((fn) => (
                      <td
                        key={fn}
                        className={`${tdCls} ${
                          focusFn === fn ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300' : ''
                        }`}
                      >
                        {TABLE1_PRINTED_MAE[fn].toFixed(2)} ({recomputedTable1Maes[fn].toFixed(2)})
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
              {zh
                ? '严谨核查注记：原文 Table 1 标题、表头与脚注均未印刷数值单位（按领域文献惯例通常为 mHa 或 kcal/mol，此处如实留白而不臆测补单位）。注意 CN（65.13）在 NNLDA 下误差异常偏高，而 NNGGA（5.83）与 NNGGA-UEG（5.65）整体稳健超越 PBE（8.36）并接近 B3LYP（5.28）。'
                : 'Audit note: Table 1 prints no explicit unit in its caption, headers, or footnote (so none is assumed here). Note NNLDA spikes on CN (65.13), whereas NNGGA (5.83) and NNGGA-UEG (5.65) robustly improve over PBE (8.36) and approach B3LYP (5.28).'}
            </div>
          </div>
        )}

        {tab === 'methods' && (
          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {METHOD_HYPERPARAMS.map((item) => (
              <div
                key={item.stage.en}
                className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="text-xs font-bold tracking-wide text-slate-950 uppercase dark:text-white">
                  {item.stage[lang]}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </section>
  )
}
