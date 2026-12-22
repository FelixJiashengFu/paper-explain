import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  FIG4_EFFICIENCY,
  TABLE5_BCDB,
  TABLE6_POLYOMICS,
  TABLE7_PSMILES,
} from '../data/uniMacro2Data'

export function EfficiencyAndBoundarySection({
  lang,
  isDark,
}: {
  lang: Lang
  isDark: boolean
}) {
  const [paretoTask, setParetoTask] = useState<'vipea' | 'md'>('vipea')
  const [boundaryTab, setBoundaryTab] = useState<'bcdb' | 'polyomics' | 'psmiles'>('bcdb')

  // Log2 mapping for x-axis: 0.125 M (-3) to 128 M (+7) => span 10
  const mapLog2X = (paramsM: number) => {
    const t = (Math.log2(paramsM) - -3) / 10
    return 56 + t * 340
  }

  // Linear Y mapping for VIPEA (40..270 meV) or MD Window B (0.28..0.58 NMSE)
  const mapY = (val: number) => {
    if (paretoTask === 'vipea') {
      const t = (val - 35) / (270 - 35)
      return 205 - t * 175
    }
    const t = (val - 0.28) / (0.58 - 0.28)
    return 205 - t * 175
  }

  const logBarPct = (val: number, minVal: number, maxVal: number) => {
    const t = (Math.log10(val) - Math.log10(minVal)) / (Math.log10(maxVal) - Math.log10(minVal))
    return Math.max(4, Math.min(100, t * 100))
  }

  return (
    <section id="um2-efficiency" className="flex scroll-mt-24 flex-col gap-6">
      {/* Card 1: Figure 4 — Computational Cost & Accuracy Pareto */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {lang === 'zh'
                ? '算力效率与精度帕累托 · Figure 4（GTX 1080 Ti FP32）'
                : 'Efficiency vs Accuracy Pareto · Figure 4 (GTX 1080 Ti FP32)'}
            </span>
            <h2 className="mt-1 font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '0.28 M 参数撬动帕累托左下角：13.3–14.8× 提速与百倍显存压缩'
                : '0.28 M Parameters at the Pareto Corner: 13.3–14.8× Faster & Up to 102× Less VRAM'}
            </h2>
          </div>
          <GlassTabs
            aria-label="Pareto task selector"
            size="sm"
            value={paretoTask}
            onValueChange={setParetoTask}
            options={[
              { value: 'vipea', label: 'VIPEA (batch 28)' },
              { value: 'md', label: 'MD Win B (batch 16)' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left SVG Pareto Scatter (Fig 4a/b) */}
          <div className="rounded-2xl border border-black/8 bg-white/65 p-4 lg:col-span-6 dark:border-white/10 dark:bg-slate-950/45">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {paretoTask === 'vipea'
                  ? lang === 'zh'
                    ? 'Fig. 4a · VIPEA 平均 RMSE (meV) vs 参数量 (M, log₂)'
                    : 'Fig. 4a · VIPEA Mean RMSE (meV) vs Parameters (M, log₂)'
                  : lang === 'zh'
                    ? 'Fig. 4b · MD 窗口 B NMSE vs 参数量 (M, log₂)'
                    : 'Fig. 4b · MD Window B NMSE vs Parameters (M, log₂)'}
              </span>
              <span className="font-mono-tech text-[10px] text-slate-500">
                {lang === 'zh' ? '左下角 = 更小且更准' : 'Bottom-left = smaller & better'}
              </span>
            </div>

            <svg viewBox="0 0 420 245" className="w-full">
              {/* Grid lines */}
              {[0.125, 0.5, 2, 8, 32, 128].map((p) => {
                const x = mapLog2X(p)
                return (
                  <g key={p}>
                    <line
                      x1={x}
                      y1="26"
                      x2={x}
                      y2="208"
                      stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'}
                    />
                    <text
                      x={x}
                      y="222"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fill={isDark ? '#94a3b8' : '#64748b'}
                    >
                      {p}M
                    </text>
                  </g>
                )
              })}

              {(paretoTask === 'vipea' ? [50, 100, 150, 200, 250] : [0.3, 0.35, 0.4, 0.45, 0.5, 0.55]).map(
                (yv) => {
                  const y = mapY(yv)
                  return (
                    <g key={yv}>
                      <line
                        x1="50"
                        y1={y}
                        x2="404"
                        y2={y}
                        stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'}
                      />
                      <text
                        x="45"
                        y={y + 3}
                        textAnchor="end"
                        fontSize="8.5"
                        fontFamily="monospace"
                        fill={isDark ? '#94a3b8' : '#64748b'}
                      >
                        {paretoTask === 'vipea' ? yv : yv.toFixed(2)}
                      </text>
                    </g>
                  )
                },
              )}

              {/* Axes border */}
              <rect
                x="50"
                y="26"
                width="354"
                height="182"
                fill="none"
                stroke={isDark ? 'rgba(148,163,184,0.35)' : 'rgba(15,23,42,0.25)'}
              />

              {/* Points */}
              {FIG4_EFFICIENCY.map((m) => {
                const cx = mapLog2X(m.paramsM)
                const val = paretoTask === 'vipea' ? m.vipeaMeanRmse : m.mdWinBNmse
                const cy = mapY(val)
                const labelLeft = m.paramsM > 20
                return (
                  <g key={m.model}>
                    {m.highlight && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="12"
                        fill="rgba(15,118,110,0.18)"
                        stroke="#0f766e"
                        strokeWidth="1.4"
                        strokeDasharray="2 2"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={m.highlight ? 6.5 : 4.8}
                      fill={m.color}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      x={labelLeft ? cx - 9 : cx + 9}
                      y={
                        m.model === 'PerioGT' && paretoTask === 'vipea'
                          ? cy + 12
                          : m.model === 'IC-wD-MPNN' && paretoTask === 'md'
                            ? cy + 10
                            : cy + 3
                      }
                      textAnchor={labelLeft ? 'end' : 'start'}
                      fontSize="9"
                      fontWeight={m.highlight ? '700' : '500'}
                      fill={m.highlight ? (isDark ? '#5eead4' : '#0f766e') : isDark ? '#e2e8f0' : '#334155'}
                    >
                      {m.model} ({m.paramsExact ? `${m.paramsM}M` : `~${m.paramsM}M`})
                    </text>
                  </g>
                )
              })}

              <text
                x="227"
                y="239"
                textAnchor="middle"
                fontSize="9"
                fill={isDark ? '#94a3b8' : '#64748b'}
              >
                {lang === 'zh'
                  ? '参数量 (M, 对数刻度 · 基线标“~”为图 4a/b 轴读约值)'
                  : 'Parameters (M, log₂ · “~” marks Fig. 4a/b axis readings for baselines)'}
              </text>
            </svg>
          </div>

          {/* Right Exact Peak GPU Memory & Inference Latency Bars (Fig 4c/d) */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/65 p-4 lg:col-span-6 dark:border-white/10 dark:bg-slate-950/45">
            <div>
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'zh'
                    ? `Fig. 4c–d 精确实测：${paretoTask === 'vipea' ? 'VIPEA' : 'MD 窗口 B'} 峰值显存与单条延迟（对数条）`
                    : `Fig. 4c–d Exact Measurements (${paretoTask === 'vipea' ? 'VIPEA' : 'MD Win B'}, log bars)`}
                </span>
              </div>

              <div className="space-y-2.5">
                {FIG4_EFFICIENCY.map((m) => {
                  const vram = paretoTask === 'vipea' ? m.vramVipeaMiB : m.vramMdMiB
                  const ms = paretoTask === 'vipea' ? m.timeVipeaMs : m.timeMdMs
                  return (
                    <div
                      key={m.model}
                      className={`rounded-xl px-2.5 py-2 ${
                        m.highlight
                          ? 'bg-teal-500/12 ring-1 ring-teal-600/30 dark:bg-teal-400/15'
                          : 'bg-black/[0.025] dark:bg-white/[0.03]'
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {m.model}
                        </span>
                        <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                          {vram.toLocaleString('en-US')} MiB · {ms.toFixed(3)} ms
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-1.5 overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${logBarPct(vram, 10, 3000)}%`,
                              backgroundColor: m.color,
                            }}
                          />
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
                          <div
                            className="h-full rounded-full opacity-75"
                            style={{
                              width: `${logBarPct(ms, 0.1, 20)}%`,
                              backgroundColor: m.color,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '虽然纯图卷积基线 SA-GCN 推理延迟更低（0.174 / 0.343 ms），但 Uni-Macro2 在单条 0.612 / 1.143 ms、仅 16.85 / 23.55 MiB 显存开销下，换来 VIPEA −45.5% 与 MD −15.1% 的大幅精度跃升。'
                : 'While simpler GNNs like SA-GCN run faster (0.174 / 0.343 ms), Uni-Macro2 stays under 1.15 ms and 24 MiB VRAM while slashing VIPEA error by 45.5% and MD NMSE by 15.1% over SA-GCN.'}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Card 2: Honest Boundary of Connectivity-Based Cross-Scale Modeling (Tables 5, 6, 7) */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-amber-700 uppercase dark:text-amber-400">
              {lang === 'zh'
                ? '连接感知建模的诚实边界 · Tables 5, 6 & 7'
                : 'Honest Boundary of Connectivity-Based Modeling · Tables 5, 6 & 7'}
            </span>
            <h2 className="mt-1 font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '何时应该用 Uni-Macro2，何时单用 Stage-1 反而更优？'
                : 'When Cross-Scale Connectivity Helps—and When Monomer-Centric Stage-1 Wins'}
            </h2>
          </div>
          <GlassTabs
            aria-label="Boundary benchmark tabs"
            size="sm"
            value={boundaryTab}
            onValueChange={setBoundaryTab}
            options={[
              { value: 'bcdb', label: lang === 'zh' ? 'Table 5 · BCDB 相态' : 'Table 5 · BCDB' },
              { value: 'polyomics', label: lang === 'zh' ? 'Table 6 · 线性均聚物' : 'Table 6 · PolyOmics' },
              { value: 'psmiles', label: lang === 'zh' ? 'Table 7 · pSMILES' : 'Table 7 · pSMILES' },
            ]}
          />
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {boundaryTab === 'bcdb'
            ? lang === 'zh'
              ? 'BCDB 涵盖 5,368 条线性二嵌段共聚物相态记录（44 个命名对归并为 39 个编码化学对，按对分组 5 折交叉验证，5 路 sigmoid 允许多相共存）。在此任务上，不含链图的 Stage-1 Only（Macro-AP 0.427 / Macro-AUC 0.735）在 5 类形貌中 4 类领先，显著击败完整 Uni-Macro2（0.316 / 0.608）——因为简单二嵌段的链连接可由单体化学、体积分数与聚合度直接重构，额外链编码器在有限化学对数（39 对）上更容易过拟合。'
              : 'On BCDB (5,368 linear diblock morphology records across 39 encoded chemical pairs, 5-fold group CV), monomer-centric Stage-1 Only (0.427 Macro-AP / 0.735 Macro-AUC) beats Uni-Macro2 (0.316 / 0.608) on 4 of 5 morphologies: diblock connectivity is already determined by monomer chemistry, volume fractions, and DP.'
            : boundaryTab === 'polyomics'
              ? lang === 'zh'
                ? 'PolyOmics 包含 372 种线性均聚物（按规范重复单元归为 323 组，5 折交叉验证）。Stage-2 Only 因缺少原子编码对未见单体彻底失效（NMSE 1.0252）；而 Stage-1 Only（NMSE 0.3997）与完整 Uni-Macro2（0.3897）几乎并驾齐驱，且在密度（0.0218 vs 0.0249）与回转半径 R_g（1.959 vs 1.987）上更优。'
                : 'On PolyOmics (372 linear homopolymers, 323 canonical groups, 5-fold CV), Stage-2 Only collapses (NMSE 1.0252) on unseen repeat units, whereas Stage-1 Only (0.3997) nearly matches Uni-Macro2 (0.3897) and leads Density and Rg.'
              : lang === 'zh'
                ? '在仅提供 pSMILES（无任何显式链结构信息）的 7 项经典聚合物基准上，仅含 218,460 参数、未经预训练的 Stage-1 Only 单体编码器即可在 Eat（0.0859 vs 0.0976）、EPS（0.5738 vs 0.6447）与 Nc（0.1058 vs 0.1149）上超越 ~86M 预训练语言模型 TransPolymer，并与 ~90–105M 的 PerioGT / Uni-Macro 在 Nc、Xc、EPS 上保持可比精度。'
                : 'On seven pSMILES-only benchmarks, the 218,460-parameter, pretraining-free Stage-1 Only encoder outperforms ~86M pretrained TransPolymer on Eat, EPS, and Nc, and stays competitive with ~90–105M PerioGT and Uni-Macro on Nc, Xc, and EPS.'}
        </p>

        {boundaryTab === 'bcdb' && (
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="bg-black/[0.04] font-mono-tech text-[10.5px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="px-2.5 py-2.5">Lamellar ↑</th>
                  <th className="px-2.5 py-2.5">Cylinder ↑</th>
                  <th className="px-2.5 py-2.5">Gyroid ↑</th>
                  <th className="px-2.5 py-2.5">Disordered ↑</th>
                  <th className="px-2.5 py-2.5">Sphere ↑</th>
                  <th className="px-2.5 py-2.5">Macro-AP ↑</th>
                  <th className="px-2.5 py-2.5">Macro-AUC ↑</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                {TABLE5_BCDB.map((row) => (
                  <tr
                    key={row.model}
                    className={
                      row.best
                        ? 'bg-amber-500/12 font-bold text-slate-950 dark:bg-amber-400/15 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2.5 font-sans font-semibold">{row.model}</td>
                    <td className="px-2.5 py-2.5">{row.lamellar.toFixed(3)}±{row.lamellarSd.toFixed(3)}</td>
                    <td className="px-2.5 py-2.5">{row.cylinder.toFixed(3)}±{row.cylinderSd.toFixed(3)}</td>
                    <td className="px-2.5 py-2.5">{row.gyroid.toFixed(3)}±{row.gyroidSd.toFixed(3)}</td>
                    <td className="px-2.5 py-2.5">{row.disordered.toFixed(3)}±{row.disorderedSd.toFixed(3)}</td>
                    <td className="px-2.5 py-2.5">{row.sphere.toFixed(3)}±{row.sphereSd.toFixed(3)}</td>
                    <td className="px-2.5 py-2.5">{row.macroAp.toFixed(3)}±{row.macroApSd.toFixed(3)}</td>
                    <td className="px-2.5 py-2.5">{row.macroAuc.toFixed(3)}±{row.macroAucSd.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {boundaryTab === 'polyomics' && (
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="bg-black/[0.04] font-mono-tech text-[10.5px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="px-2.5 py-2.5">Density ↓</th>
                  <th className="px-2.5 py-2.5">Rg ↓</th>
                  <th className="px-2.5 py-2.5">Cp ↓</th>
                  <th className="px-2.5 py-2.5">N. order ↓</th>
                  <th className="px-2.5 py-2.5">EPS ↓</th>
                  <th className="px-2.5 py-2.5">RI ↓</th>
                  <th className="px-2.5 py-2.5">NMSE ↓</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                {TABLE6_POLYOMICS.map((row) => (
                  <tr
                    key={row.model}
                    className={
                      row.model === 'Stage-2 Only'
                        ? 'bg-rose-500/8 text-rose-800 dark:text-rose-300'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2.5 font-sans font-semibold text-slate-950 dark:text-white">
                      {row.model}
                    </td>
                    <td className="px-2.5 py-2.5">{row.density}</td>
                    <td className="px-2.5 py-2.5">{row.rg}</td>
                    <td className="px-2.5 py-2.5">{row.cp}</td>
                    <td className="px-2.5 py-2.5">{row.nOrder}</td>
                    <td className="px-2.5 py-2.5">{row.eps}</td>
                    <td className="px-2.5 py-2.5">{row.ri}</td>
                    <td className="px-2.5 py-2.5 font-bold">{row.nmse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {boundaryTab === 'psmiles' && (
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[740px] text-left text-xs">
              <thead className="bg-black/[0.04] font-mono-tech text-[10.5px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="px-2.5 py-2.5">Egb (eV)</th>
                  <th className="px-2.5 py-2.5">Eea (eV)</th>
                  <th className="px-2.5 py-2.5">Eat (eV/atom)</th>
                  <th className="px-2.5 py-2.5">Ei (eV)</th>
                  <th className="px-2.5 py-2.5">EPS</th>
                  <th className="px-2.5 py-2.5">Xc (%)</th>
                  <th className="px-2.5 py-2.5">Nc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 font-mono-tech dark:divide-white/8">
                {TABLE7_PSMILES.map((row) => (
                  <tr
                    key={row.model}
                    className={
                      row.model === 'Stage-1 Only'
                        ? 'bg-teal-500/10 font-semibold text-slate-950 dark:bg-teal-400/15 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3 py-2.5 font-sans font-semibold">{row.model}</td>
                    <td className="px-2.5 py-2.5">{row.egb}</td>
                    <td className="px-2.5 py-2.5">{row.eea}</td>
                    <td className="px-2.5 py-2.5">{row.eat}</td>
                    <td className="px-2.5 py-2.5">{row.ei}</td>
                    <td className="px-2.5 py-2.5">{row.eps}</td>
                    <td className="px-2.5 py-2.5">{row.xc}</td>
                    <td className="px-2.5 py-2.5">{row.nc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Decision Matrix Strip */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-teal-600/25 bg-teal-500/8 p-4">
            <div className="text-xs font-bold text-teal-900 dark:text-teal-300">
              {lang === 'zh' ? '✓ 选用完整 Uni-Macro2（跨尺度显式链图）' : '✓ Use Full Uni-Macro2 (Explicit Chain Graph)'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {lang === 'zh'
                ? '多组分序列敏感共聚物（VIPEA 嵌段/无规/交替、八聚体定向排序）与复杂非线性拓扑体系（环状、支化、梳状、星形、梯度/节点富集）——此时单体化学与组成无法唯一决定链结构。'
                : 'Sequence-sensitive copolymers (VIPEA block/random/alternating, octamer design) and complex topologies (cyclic, branched, comb, star, gradient/junction-enriched) where monomers + fractions leave structural ambiguity.'}
            </p>
          </div>
          <div className="rounded-2xl border border-amber-600/25 bg-amber-500/8 p-4">
            <div className="text-xs font-bold text-amber-900 dark:text-amber-300">
              {lang === 'zh' ? '✓ 选用 Stage-1 Only（218k 轻量单体编码器）' : '✓ Use Stage-1 Only (218k Monomer Encoder)'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {lang === 'zh'
                ? '简单线性均聚物（PolyOmics）、标准线性二嵌段相态（BCDB）或仅有 pSMILES 输入的筛选任务——链拓扑已被单体化学、体积分数与聚合度唯一确定。'
                : 'Simple linear homopolymers (PolyOmics), canonical linear diblocks (BCDB), or pSMILES-only tasks where chain connectivity is already fully determined by monomer chemistry, fractions, and DP.'}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
