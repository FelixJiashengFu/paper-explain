import { Compass, Layers, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  LANDMARK_STUDIES,
  SKALA_CONNECTION_POINTS,
  TABLE1_PCNN_MOLECULES,
  TABLE1_PCNN_SOLIDS,
  TABLE2_RDE_SCORES,
} from '../data/mldftData'
import { computePcNnImprovements } from '../engine/mldftEngine'

type StudyFilter = 'all' | 'configurational' | 'compositional'

export function BenchmarksAndRoadmapSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [studyFilter, setStudyFilter] = useState<StudyFilter>('all')

  const filteredStudies = LANDMARK_STUDIES.filter((s) =>
    studyFilter === 'all' ? true : s.generalization === studyFilter,
  )

  const imp = computePcNnImprovements(6.2, 3.6, 22.3, 19.1)

  const thCls =
    'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="burke-benchmarks" className="flex scroll-mt-24 flex-col gap-6">
      {/* Verbatim Tables 1 & 2 */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh
            ? '05 · 实证数据核验（Tables 1–2）与泛化路线图（Secs. 5.1, 6）'
            : '05 · Verified Benchmarks (Tables 1–2) & Generalization Roadmap (Secs. 5.1, 6)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '物理约束神经网络（pcNN）以 3 个分子迁移固体，及密度信噪比 RDE 全表'
            : 'Table 1 (pcNN 3-Molecule Transfer to Solids) & Table 2 (Density RDE Scores)'}
        </h2>

        {/* Table 1 */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Table 1a: Molecules */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                Table 1(a) · {zh ? '144 个未见分子原子化能（kcal/mol）' : '144 Untrained Molecules Atomization Energies (kcal/mol)'}
              </h3>
              <span className="font-mono-tech text-[11px] text-emerald-700 dark:text-emerald-300">
                pcNN −{imp.moleculeImprovementPct.toFixed(1)}% vs SCAN
              </span>
            </div>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-black/8 dark:border-white/10">
              <table className="w-full text-xs">
                <thead className="bg-white/60 dark:bg-white/[0.04]">
                  <tr>
                    <th className={thCls}>XC</th>
                    <th className={thCls}>MAE</th>
                    <th className={thCls}>ME</th>
                    <th className={thCls}>SD</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE1_PCNN_MOLECULES.map((row) => {
                    const isBest = row.xc === 'pcNN-based'
                    return (
                      <tr
                        key={row.xc}
                        className={`border-t border-black/8 dark:border-white/10 ${
                          isBest ? 'bg-emerald-500/10 dark:bg-emerald-400/10' : ''
                        }`}
                      >
                        <td className="px-2.5 py-1.5 font-mono-tech text-xs font-semibold text-slate-950 dark:text-white">
                          {row.xc}
                        </td>
                        <td className={`${tdCls} ${isBest ? 'font-bold text-emerald-700 dark:text-emerald-300' : ''}`}>
                          {row.mae.toFixed(1)}
                        </td>
                        <td className={tdCls}>{row.me.toFixed(1)}</td>
                        <td className={tdCls}>{row.sd.toFixed(1)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 1b: Solids */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                Table 1(b) · {zh ? '48 种固体优化晶格常数（mÅ）' : '48 Solids Optimized Lattice Constants (mÅ)'}
              </h3>
              <span className="font-mono-tech text-[11px] text-emerald-700 dark:text-emerald-300">
                pcNN −{imp.solidImprovementPct.toFixed(1)}% vs SCAN
              </span>
            </div>
            <div className="mt-2.5 overflow-x-auto rounded-xl border border-black/8 dark:border-white/10">
              <table className="w-full text-xs">
                <thead className="bg-white/60 dark:bg-white/[0.04]">
                  <tr>
                    <th className={thCls}>XC</th>
                    <th className={thCls}>MAE</th>
                    <th className={thCls}>ME</th>
                    <th className={thCls}>SD</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE1_PCNN_SOLIDS.map((row) => {
                    const isBest = row.xc === 'pcNN-based'
                    const fmt = (v: number) => (row.inParentheses ? `(${v.toFixed(1)})` : v.toFixed(1))
                    return (
                      <tr
                        key={row.xc}
                        className={`border-t border-black/8 dark:border-white/10 ${
                          isBest ? 'bg-emerald-500/10 dark:bg-emerald-400/10' : ''
                        }`}
                      >
                        <td className="px-2.5 py-1.5 font-mono-tech text-xs font-semibold text-slate-950 dark:text-white">
                          {row.xc}
                        </td>
                        <td className={`${tdCls} ${isBest ? 'font-bold text-emerald-700 dark:text-emerald-300' : ''}`}>
                          {fmt(row.mae)}
                        </td>
                        <td className={tdCls}>{fmt(row.me)}</td>
                        <td className={tdCls}>{fmt(row.sd)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {zh
            ? '原文 Table 1（p. 24，引自 Nagai, Akashi & Sugino [116]）注记：NN-based 与 pcNN-based 均仅在 3 个分子上训练；NN-based 在固体表中括号数值表示 48 个固体中有 6 个因 KS 自洽循环病态不收敛被排除，而嵌入 UEG 与 SCAN 渐近物理约束的 pcNN 全部稳定收敛并超越 SCAN。'
            : 'Verbatim Table 1 (p. 24, from Ref. [116]): both NN-based and pcNN-based were trained on just 3 molecules. Parentheses on NN-based solids denote that 6 of 48 solids were excluded due to ill convergence of the KS cycle; enforcing UEG & SCAN constraints in pcNN restores full convergence and outperforms SCAN.'}
        </p>

        {/* Table 2 */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            Table 2 (p. 30, Ref. [101]) ·{' '}
            {zh
              ? '不同近似电子密度描述能量的相关维估计（Relevant Dimension Estimation, RDE 信噪分值，越高越优）'
              : 'Relevant Dimension Estimation (RDE) SNR of Approximate Densities for Predicting Energies'}
          </h3>
          <div className="mt-2.5 overflow-x-auto rounded-xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[620px] text-xs">
              <thead className="bg-white/60 dark:bg-white/[0.04]">
                <tr>
                  <th className={thCls}>{zh ? '输入密度 / 目标能量' : 'Density / Energy'}</th>
                  <th className={thCls}>E^DFT_SML</th>
                  <th className={thCls}>E^CC_SML</th>
                  <th className={thCls}>E^CC_SA-DFT</th>
                  <th className={thCls}>E^SAD_SA</th>
                  <th className={thCls}>E^CC_SA-SAD</th>
                </tr>
              </thead>
              <tbody>
                {TABLE2_RDE_SCORES.map((row) => (
                  <tr key={row.densityLabel} className="border-t border-black/8 dark:border-white/10">
                    <td className="px-2.5 py-1.5">
                      <span className="font-mono-tech text-xs font-semibold text-slate-950 dark:text-white">
                        {row.densityLabel}
                      </span>{' '}
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        ({row.densityFormula})
                      </span>
                    </td>
                    <td className={tdCls}>{row.eDftSml !== null ? row.eDftSml.toFixed(2) : 'n/d'}</td>
                    <td className={tdCls}>{row.eCcSml !== null ? row.eCcSml.toFixed(2) : 'n/d'}</td>
                    <td className={tdCls}>{row.eCcSaDft !== null ? row.eCcSaDft.toFixed(2) : 'n/d'}</td>
                    <td className={tdCls}>{row.eSadSa !== null ? row.eSadSa.toFixed(2) : 'n/d'}</td>
                    <td className={tdCls}>{row.eCcSaSad !== null ? row.eCcSaSad.toFixed(2) : 'n/d'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? 'n/d = 未测定（原文标注 not determined）。KRR 预测密度 n_s^DFT 几乎保留了真实自洽 n^DFT 的全部信噪能力，而粗糙原子密度叠加 n^SAD 则引发剧烈噪声退化。'
              : 'n/d = not determined (verbatim). The KRR-predicted DFT density n_s^DFT retains nearly all SNR of true self-consistent n^DFT, whereas crude superposition of atomic densities (n^SAD) severely degrades signal quality.'}
          </p>
        </div>
      </GlassCard>

      {/* Generalization Case Matrix + Future Roadmap & Skala-1.1 Connection */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '构型 vs. 组分泛化代表性研究（Secs. 4.2–5.1, Figs. 2 & 4）' : 'Configurational vs. Compositional Studies (Secs. 4.2–5.1, Figs. 2 & 4)'}
            </p>
            <h3 className="font-editorial mt-1 text-xl text-slate-950 sm:text-2xl dark:text-white">
              {zh
                ? '从成功插值到相边界失灵：ML-DFT 十年核心实证纵览'
                : 'From Surprising Interpolation to Phase-Boundary Failure: Landmark ML-DFT Lessons'}
            </h3>
          </div>

          <GlassTabs<StudyFilter>
            aria-label={zh ? '按泛化类型筛选研究' : 'Filter studies by generalization mode'}
            value={studyFilter}
            onValueChange={setStudyFilter}
            size="sm"
            options={[
              { value: 'all', label: zh ? '全部 (9)' : 'All (9)' },
              { value: 'configurational', label: zh ? '构型泛化' : 'Configurational' },
              { value: 'compositional', label: zh ? '组分泛化' : 'Compositional' },
            ]}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((st) => (
            <div
              key={`${st.year}-${st.authors}`}
              className="flex flex-col justify-between gap-2 rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">
                    {st.year} · {st.refNum}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      st.generalization === 'configurational'
                        ? 'bg-blue-500/12 text-blue-700 dark:text-blue-300'
                        : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {st.generalization === 'configurational'
                      ? zh
                        ? '构型泛化'
                        : 'Configurational'
                      : zh
                        ? '组分泛化'
                        : 'Compositional'}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {st.authors}
                </div>
                <div className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                  {st.target}
                </div>
              </div>
              <p className="border-t border-black/8 pt-2 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:text-slate-300">
                {st.keyLesson[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Sec. 6 Future Roadmap & Post-2025 Skala-1.1 Dialogue */}
        <div className="mt-6 rounded-2xl border border-blue-600/20 bg-blue-500/[0.06] p-5 dark:border-blue-400/20 dark:bg-blue-400/[0.06]">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
            <Compass className="size-4 text-blue-700 dark:text-blue-300" />
            <span>
              {zh
                ? 'Sec. 6 未来路线图（2025-03）与站内后续进展 Skala-1.1（2025-06 / 2026-04）的理论呼应'
                : 'Sec. 6 Future Roadmap (Mar 2025) & Conceptual Bridge to Subsequent Skala-1.1'}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '原文 Sec. 6（pp. 32–33）指出：机器学习势函数（MLP）虽已实现 180 亿碳原子冲击波模拟 [152] 及覆盖元素周期表的基础模型 [153]，但 DFT 仍将长期承担“生成训练数据、校验 MLP 失效区与局部微调”三重基石角色；而直接改进 E_xc[n] 需解决两大核心难题。下表对照标注原文路线图与本精讲合集另一篇《Skala-1.1》（arXiv:2506.14665，发表于本综述三个月后）的对应演进（外部互参，非本篇综述所引）：'
              : 'Section 6 (pp. 32–33) notes that while MLPs already scale to 18B-atom carbon shockwaves [152] and periodic-table foundation models [153], DFT remains indispensable for data generation, validating MLP failures, and fine-tuning. Below we pair Burke et al.’s March 2025 open challenges with how the subsequent Skala-1.1 architecture (arXiv:2506.14665, also featured in this collection; explicitly an external cross-reference not cited in this March 2025 paper) addresses them:'}
          </p>

          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
            {SKALA_CONNECTION_POINTS.map((pt, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-2.5 rounded-xl border border-black/8 bg-white/70 p-3.5 dark:border-white/10 dark:bg-slate-950/40"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[10px] text-slate-500 uppercase dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="size-3" /> {pt.burkeRef}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-950 dark:text-white">
                    {pt.burkeChallenge[lang]}
                  </h4>
                </div>
                <div className="border-t border-black/8 pt-2 text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-300">
                    <Sparkles className="size-3" /> {zh ? '后续演进对照（Skala-1.1）：' : 'Subsequent Bridge (Skala-1.1):'}
                  </span>{' '}
                  {pt.skalaBridge[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
