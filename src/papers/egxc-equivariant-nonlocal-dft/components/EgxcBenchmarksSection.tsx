import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import {
  MD17_50_TABLE,
  MD17_SCAN_TABLE,
  MD17_TABLE,
  PHYSICAL_CONSTRAINTS_MGGA_TABLE,
  QM9_COLUMNS,
  QM9_HEATMAP_ROWS,
  THREE_BPA_ABLATION_TABLE,
  THREE_BPA_ABS_TABLE,
  THREE_BPA_DELTA_ON_XC_TABLE,
  THREE_BPA_REL_TABLE,
} from '../data/egxcData'

type BenchTab = 'md17' | '3bpa' | 'qm9'

function getBestAndSecondIndices(vals: readonly number[]): { best: number; second: number } {
  const indexed = vals.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v)
  return { best: indexed[0].i, second: indexed[1].i }
}

export function EgxcBenchmarksSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [tab, setTab] = useState<BenchTab>('md17')
  const [md17LowData, setMd17LowData] = useState(false)
  const [show3bpaAbsolute, setShow3bpaAbsolute] = useState(false)

  const md17Rows = md17LowData ? MD17_50_TABLE : MD17_TABLE
  const bpaRows = show3bpaAbsolute ? THREE_BPA_ABS_TABLE : THREE_BPA_REL_TABLE

  return (
    <section id="egxc-benchmarks" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '05 · 全量实验核验 · Tables 1–3, 5–9 & Figure 3'
                : '05 · Complete Benchmark Explorer · Tables 1–3, 5–9 & Figure 3'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? 'CCSD(T) 轨迹插值（MD17）、构象外推与消融（3BPA）与重原子规模外推（QM9）'
                : 'MD17 CCSD(T) Interpolation, 3BPA Conformational Extrapolation & QM9 Size Scaling'}
            </h2>
          </div>

          <GlassTabs<BenchTab>
            aria-label="Benchmark dataset selector"
            size="sm"
            value={tab}
            onValueChange={setTab}
            options={[
              { value: 'md17', label: zh ? 'MD17 (Tables 1/5/6)' : 'MD17 (Tables 1/5/6)' },
              { value: '3bpa', label: zh ? '3BPA & 消融 (Tables 2/3/7/8/9)' : '3BPA & Ablation' },
              { value: 'qm9', label: zh ? 'QM9 尺寸外推 (Fig. 3)' : 'QM9 Size Scaling (Fig. 3)' },
            ]}
          />
        </div>

        {/* TAB 1: MD17 */}
        {tab === 'md17' && (
          <div className="mt-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-2xl text-sm text-slate-700 dark:text-slate-300">
                {md17LowData
                  ? zh
                    ? 'Table 5（p. 20）：仅用 50 个训练构型 + 10 个验证构型重训模型（mEₕ）。在最具挑战的阿司匹林上，EG-XC（1.23 mEₕ）是唯一仍满足化学精度（<1.6 mEₕ）的方法。'
                    : 'Table 5 (p. 20): Low-data regime with only 50 training + 10 validation structures (mEₕ). On Aspirin, EG-XC (1.23 mEₕ) is the sole model staying within chemical accuracy (<1.6 mEₕ).'
                  : zh
                    ? 'Table 1（p. 7）：修订版 MD17 CCSD(T) 轨迹（阿司匹林为 CCSD），每分子 950 训练 + 50 验证，仅以能量监督训练（单位 mEₕ；每行最佳绿色粗体，次佳下划线）。'
                    : 'Table 1 (p. 7): Revised MD17 CCSD(T) trajectories (CCSD for aspirin), 950 train / 50 val trained on energies alone (mEₕ; best bold emerald, second underlined).'}
              </p>
              <Switch
                checked={md17LowData}
                onChange={setMd17LowData}
                size="sm"
                label={zh ? '切换至 50 样本极小集 (Table 5)' : '50-Sample Regime (Table 5)'}
              />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 dark:border-white/10 dark:bg-white/[0.03]">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-black/10 text-[11px] text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
                    <th rowSpan={2} className="px-3 py-2.5">{zh ? '分子 (化学式)' : 'Molecule'}</th>
                    <th colSpan={3} className="border-b border-black/5 px-3 py-1.5 text-center dark:border-white/5">Force field</th>
                    <th colSpan={3} className="border-b border-black/5 px-3 py-1.5 text-center dark:border-white/5">Δ-ML (LDA/STO-6G)</th>
                    <th colSpan={2} className="border-b border-black/5 px-3 py-1.5 text-center dark:border-white/5">KS-DFT</th>
                  </tr>
                  <tr className="border-b border-black/10 font-mono-tech text-[11px] dark:border-white/10">
                    <th className="px-2.5 py-2 text-right">SchNet</th>
                    <th className="px-2.5 py-2 text-right">PaiNN</th>
                    <th className="px-2.5 py-2 text-right">NequIP</th>
                    <th className="px-2.5 py-2 text-right">SchNet</th>
                    <th className="px-2.5 py-2 text-right">PaiNN</th>
                    <th className="px-2.5 py-2 text-right">NequIP</th>
                    <th className="px-2.5 py-2 text-right">Dick</th>
                    <th className="px-3 py-2 text-right text-emerald-700 dark:text-emerald-300">EG-XC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 font-mono-tech dark:divide-white/5">
                  {md17Rows.map((r) => {
                    const vals = [
                      r.ff_schnet,
                      r.ff_painn,
                      r.ff_nequip,
                      r.delta_schnet,
                      r.delta_painn,
                      r.delta_nequip,
                      r.dft_dick,
                      r.dft_egxc,
                    ]
                    const { best, second } = getBestAndSecondIndices(vals)
                    return (
                      <tr key={r.molecule} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03]">
                        <td className="px-3 py-2.5 font-sans font-semibold text-slate-900 dark:text-slate-100">
                          {r.molecule}{' '}
                          <span className="font-mono-tech text-[10.5px] font-normal text-slate-500">
                            ({r.formula})
                          </span>
                        </td>
                        {vals.map((v, idx) => (
                          <td
                            key={idx}
                            className={`px-2.5 py-2.5 text-right ${
                              idx === best
                                ? 'font-bold text-emerald-700 dark:text-emerald-300'
                                : idx === second
                                  ? 'underline decoration-sky-500/70 underline-offset-4 text-slate-900 dark:text-slate-100'
                                  : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {v.toFixed(2)}
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Table 6 SCAN orthogonal note */}
            <div className="rounded-2xl border border-black/8 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.02]">
              <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                {zh
                  ? 'Table 6 (App. I, p. 20) · 改用高阶 SCAN/6-31G(d) 作 Δ-ML 基底（正交可叠加改进）'
                  : 'Table 6 (App. I, p. 20) · Δ-ML atop SCAN / 6-31G(d) Baseline (Orthogonal Gains)'}
              </h3>
              <div className="mt-2.5 overflow-x-auto">
                <table className="w-full min-w-[440px] border-collapse font-mono-tech text-xs">
                  <thead>
                    <tr className="border-b border-black/8 text-slate-500 dark:border-white/8 dark:text-slate-400">
                      <th className="py-1.5 text-left font-sans">Molecule</th>
                      <th className="py-1.5 text-right">Δ-SchNet</th>
                      <th className="py-1.5 text-right">Δ-PaiNN</th>
                      <th className="py-1.5 text-right">Δ-NequIP</th>
                      <th className="py-1.5 text-right">Pure SCAN (rel MAE)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 dark:divide-white/5">
                    {MD17_SCAN_TABLE.map((row) => (
                      <tr key={row.molecule}>
                        <td className="py-1.5 font-sans font-medium text-slate-800 dark:text-slate-200">{row.molecule}</td>
                        <td className="py-1.5 text-right">{row.delta_schnet.toFixed(2)}</td>
                        <td className="py-1.5 text-right">{row.delta_painn.toFixed(2)}</td>
                        <td className="py-1.5 text-right font-semibold text-blue-700 dark:text-blue-300">{row.delta_nequip.toFixed(2)}</td>
                        <td className="py-1.5 text-right text-slate-500">{row.scan_rel.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[11.5px] text-slate-600 dark:text-slate-400">
                {zh
                  ? '说明（App. I）：靠近平衡构型的 MD17 上用 SCAN 替换 LDA 基底可大幅降噪；且正如 Table 8 所示，Δ-ML 也可直接叠加在 EG-XC 之上获得正交增益。'
                  : 'App. I notes that improving the DFT baseline to SCAN boosts Δ-ML near equilibrium—and as shown in Table 8, Δ-ML can be stacked directly atop EG-XC as well.'}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: 3BPA & Ablations */}
        {tab === '3bpa' && (
          <div className="mt-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-2xl text-sm text-slate-700 dark:text-slate-300">
                {show3bpaAbsolute
                  ? zh
                    ? 'Table 7 (App. J, p. 20)：3BPA 绝对 MAE（mEₕ）。Δ-NequIP 在绝对值上最低，证明 EG-XC 与真实 ωB97X 能量面之间的残差主要是整体常数平移（在 1200K 下：4.39 − 1.39 = 3.00 mEₕ），不影响分子动力学所需的力与相对势垒！'
                    : 'Table 7 (App. J, p. 20): Absolute MAE on 3BPA (mEₕ). Comparing with Table 2 proves EG-XC’s remaining error is predominantly a constant global offset (4.39 − 1.39 = 3.00 mEₕ at 1200K) that leaves MD dynamics unaffected.'
                  : zh
                    ? 'Table 2（p. 8）：仅在 300K（500 样本）训练，测 300K/600K/1200K MD 及三条固定二面角 β=120°/150°/180° 切片的相对 MAE（扣除预测与真值残差中位数，mEₕ）。EG-XC 全线 6/6 第一。'
                    : 'Table 2 (p. 8): Relative MAE (mEₕ, subtracting median energy offset) across 300K/600K/1200K MD trajectories and 3 dihedral PES slices. EG-XC wins 6/6 splits.'}
              </p>
              <Switch
                checked={show3bpaAbsolute}
                onChange={setShow3bpaAbsolute}
                size="sm"
                label={zh ? '显示绝对 MAE (Table 7)' : 'Show Absolute MAE (Table 7)'}
              />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 dark:border-white/10 dark:bg-white/[0.03]">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-black/10 font-mono-tech text-[11px] text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
                    <th className="px-3 py-2.5 font-sans">Test set</th>
                    <th className="px-2 py-2.5 text-right">SchNet</th>
                    <th className="px-2 py-2.5 text-right">PaiNN</th>
                    <th className="px-2 py-2.5 text-right">NequIP</th>
                    <th className="px-2 py-2.5 text-right">Δ-SchNet</th>
                    <th className="px-2 py-2.5 text-right">Δ-PaiNN</th>
                    <th className="px-2 py-2.5 text-right">Δ-NequIP</th>
                    <th className="px-2 py-2.5 text-right">Dick</th>
                    <th className="px-3 py-2.5 text-right text-emerald-700 dark:text-emerald-300">EG-XC</th>
                    <th className="px-3 py-2.5 text-right">{zh ? '常数平移 (Abs−Rel)' : 'Offset Gap'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 font-mono-tech dark:divide-white/5">
                  {bpaRows.map((r, rowIdx) => {
                    const vals = [
                      r.ff_schnet,
                      r.ff_painn,
                      r.ff_nequip,
                      r.delta_schnet,
                      r.delta_painn,
                      r.delta_nequip,
                      r.dft_dick,
                      r.dft_egxc,
                    ]
                    const { best, second } = getBestAndSecondIndices(vals)
                    const offsetGap = THREE_BPA_ABS_TABLE[rowIdx].dft_egxc - THREE_BPA_REL_TABLE[rowIdx].dft_egxc
                    return (
                      <tr key={r.testSet} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03]">
                        <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{r.testSet}</td>
                        {vals.map((v, idx) => (
                          <td
                            key={idx}
                            className={`px-2 py-2.5 text-right ${
                              idx === best
                                ? 'font-bold text-emerald-700 dark:text-emerald-300'
                                : idx === second
                                  ? 'underline decoration-sky-500/70 underline-offset-4'
                                  : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {v.toFixed(2)}
                          </td>
                        ))}
                        <td className="px-3 py-2.5 text-right text-amber-700 dark:text-amber-300">
                          {offsetGap.toFixed(2)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Table 3 Ablation */}
              <div className="rounded-2xl border border-black/8 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.02]">
                <h3 className="text-xs font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Table 3 (p. 10) · EG-XC 消融实验（相对 MAE，mEₕ）' : 'Table 3 (p. 10) · Component Ablation on 3BPA (rel MAE, mEₕ)'}
                </h3>
                <div className="mt-2.5 overflow-x-auto">
                  <table className="w-full border-collapse font-mono-tech text-xs">
                    <thead>
                      <tr className="border-b border-black/8 text-slate-500 dark:border-white/8 dark:text-slate-400">
                        <th className="py-1.5 text-left font-sans">Variant</th>
                        <th className="py-1.5 text-right">300K</th>
                        <th className="py-1.5 text-right">600K</th>
                        <th className="py-1.5 text-right">1200K</th>
                        <th className="py-1.5 text-right">β=120°</th>
                        <th className="py-1.5 text-right">β=150°*</th>
                        <th className="py-1.5 text-right">β=180°*</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                      {THREE_BPA_ABLATION_TABLE.map((row, idx) => (
                        <tr key={idx} className={idx === 3 ? 'font-bold text-emerald-700 dark:text-emerald-300' : ''}>
                          <td className="py-1.5 font-sans">{row.variant[lang]}</td>
                          <td className="py-1.5 text-right">{row.k300.toFixed(2)}</td>
                          <td className="py-1.5 text-right">{row.k600.toFixed(2)}</td>
                          <td className="py-1.5 text-right">{row.k1200.toFixed(2)}</td>
                          <td className="py-1.5 text-right">{row.b120.toFixed(2)}</td>
                          <td className="py-1.5 text-right">{row.b150.toFixed(2)}</td>
                          <td className="py-1.5 text-right">{row.b180.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {zh
                    ? '* 注：原文 Table 3 表头末尾三列误均印为 β=120°，对应 Table 2 / Fig. 4–6 的 120°/150°/180°；移除 mGGA 主干会损失半局域基础而崩坏。'
                    : '* Manuscript Table 3 literally prints β=120° thrice (typo for 120°/150°/180°). Note removing mGGA spikes error >18×.'}
                </p>
              </div>

              {/* Table 8 + Table 9 */}
              <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.02]">
                <h3 className="text-xs font-semibold text-slate-950 dark:text-white">
                  {zh
                    ? 'Table 8 (p. 21) & Table 9 (p. 25) · Δ-ML on Learnable XC 与物理约束对照'
                    : 'Tables 8 & 9 · Δ-ML atop Learnable XC & App. O Constraints Check'}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse font-mono-tech text-[11.5px]">
                    <thead>
                      <tr className="border-b border-black/8 text-slate-500 dark:border-white/8 dark:text-slate-400">
                        <th className="py-1 text-left">Test</th>
                        <th className="py-1 text-right">Dick+ΔN</th>
                        <th className="py-1 text-right">EGXC+ΔP</th>
                        <th className="py-1 text-right">EGXC+ΔN</th>
                        <th className="py-1 text-right">Nagai(uncon)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                      {THREE_BPA_DELTA_ON_XC_TABLE.map((row, idx) => (
                        <tr key={row.testSet}>
                          <td className="py-1 font-medium">{row.testSet}</td>
                          <td className="py-1 text-right">{row.dick_nequip.toFixed(2)}</td>
                          <td className="py-1 text-right font-bold text-emerald-700 dark:text-emerald-300">
                            {row.egxc_painn.toFixed(2)}
                          </td>
                          <td className="py-1 text-right">{row.egxc_nequip.toFixed(2)}</td>
                          <td className="py-1 text-right text-slate-500">
                            {PHYSICAL_CONSTRAINTS_MGGA_TABLE[idx].nagai.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh
                    ? 'App. O（Table 9）：无硬物理约束的 Nagai(2020) 在高温 MD 上（2.09 vs 2.27）略胜 Dick(2021)，在二面角 PES 上略逊（0.85 vs 0.75），揭示精确约束并非普遍必然优胜。'
                    : 'App. O (Table 9): unconstrained Nagai(2020) beats constrained Dick(2021) at high-T MD (2.09 vs 2.27) yet trails on PES slices (0.85 vs 0.75).'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: QM9 Size Extrapolation Heatmap (Figure 3) */}
        {tab === 'qm9' && (
          <div className="mt-6 flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {zh
                ? 'Figure 3（p. 9）：QM9(S)（B3LYP/6-31G(2df,p)，剔除含氟分子）按最大重原子数 S ∈ {4, 5, 6, 7} 切分训练集并外推至其余更大分子（MAE, mEₕ）。仅用 776 条 ≤6 重原子分子训练的 EG-XC 在 9 重原子上取得 1.3 mEₕ，超越使用 5 倍样本量（3,884 条 ≤7 重原子）训练的全部竞争模型（最佳 Δ-NequIP 为 1.5 mEₕ）。'
                : 'Figure 3 (p. 9): QM9 (B3LYP/6-31G(2df,p), fluorine omitted) split by max heavy atoms S ∈ {4,5,6,7} in training and tested on larger unseen molecules (MAE in mEₕ). EG-XC trained on QM9(6) (776 mols) gets 1.3 mEₕ on 9 heavy atoms—beating every baseline on QM9(7) (3,884 mols, best 1.5 mEₕ).'}
            </p>

            <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <table className="w-full min-w-[780px] border-collapse font-mono-tech text-[11px]">
                <thead>
                  <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                    <th rowSpan={2} className="px-2 py-2 text-left font-sans">Method</th>
                    <th colSpan={5} className="border-b border-black/5 py-1 text-center dark:border-white/5">S=4 (48 train)</th>
                    <th colSpan={4} className="border-b border-black/5 py-1 text-center dark:border-white/5">S=5 (174 train)</th>
                    <th colSpan={3} className="border-b border-black/5 py-1 text-center dark:border-white/5">S=6 (776 train)</th>
                    <th colSpan={2} className="border-b border-black/5 py-1 text-center dark:border-white/5">S=7 (3,884)</th>
                  </tr>
                  <tr className="border-b border-black/10 text-slate-600 dark:border-white/10 dark:text-slate-300">
                    {QM9_COLUMNS.map((c, idx) => (
                      <th key={idx} className="px-1.5 py-1.5 text-center">
                        {c.testHeavy}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {QM9_HEATMAP_ROWS.map((row) => (
                    <tr key={row.method} className={row.method === 'EG-XC' ? 'font-bold' : ''}>
                      <td className="px-2 py-2 font-sans text-xs font-semibold text-slate-900 dark:text-white">
                        {row.method}
                      </td>
                      {row.values.map((val, cIdx) => {
                        const colMin = Math.min(...QM9_HEATMAP_ROWS.map((r) => r.values[cIdx]))
                        const isBest = val <= colMin + 1e-9
                        const t = Math.min(1, Math.log10(1 + val) / Math.log10(29))
                        const bgStyle = isBest
                          ? isDark
                            ? 'rgba(16,185,129,0.28)'
                            : 'rgba(16,185,129,0.22)'
                          : isDark
                            ? `rgba(244,63,94,${(t * 0.35).toFixed(2)})`
                            : `rgba(244,63,94,${(t * 0.25).toFixed(2)})`
                        return (
                          <td
                            key={cIdx}
                            style={{ backgroundColor: bgStyle }}
                            className={`border border-white/20 px-1.5 py-2 text-center dark:border-black/20 ${
                              isBest ? 'text-emerald-800 dark:text-emerald-200' : 'text-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {val.toFixed(1)}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              {zh
                ? '细粒度物理洞察：在极小的 QM9(4)（仅 48 条 ≤4 重原子分子）上，Dick(2021) 的严格物理约束（5.3 mEₕ）仍优于非局域自由度更大的 EG-XC（10.4 mEₕ）；从 QM9(5)（174 条）起 EG-XC 全面反超并在 QM9(6)/QM9(7) 将半局域误差腰斩 2× 以上。'
                : 'Insight: on ultra-tiny QM9(4) (48 mols), Dick’s hard exact constraints help prevent extrapolation drift (5.3 vs EG-XC 10.4 mEₕ); from QM9(5) (174 mols) upward, EG-XC sweeps almost every column and halves semi-local error.'}
            </p>
          </div>
        )}
      </GlassCard>
    </section>
  )
}
