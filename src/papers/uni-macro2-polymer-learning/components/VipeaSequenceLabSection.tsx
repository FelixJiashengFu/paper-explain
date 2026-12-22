import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import {
  FIG2A_COLUMNS,
  FIG2A_SEQUENCE_DELTA,
  FIG2B_OCTAMER_EDGES,
  FIG2B_OCTAMER_NODES,
  FIG2D_VERIFIED_EXAMPLES,
  OCTAMER_SCREENING_SUMMARY,
  TABLE1_VIPEA,
} from '../data/uniMacro2Data'
import {
  calibrateIpeaXtbBoltzmann,
  countHeterojunctions,
  enumerateOctamerCombinatorics,
} from '../engine/uniMacro2Engine'

export function VipeaSequenceLabSection({
  lang,
  isDark,
}: {
  lang: Lang
  isDark: boolean
}) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('s3_mid')
  const [collapseOtherModels, setCollapseOtherModels] = useState<boolean>(false)
  const [showMathPathNote, setShowMathPathNote] = useState<boolean>(false)

  // Interactive Wilbraham IPEA-xTB calibration & Boltzmann conformer sliders
  const [rawEaScaled, setRawEaScaled] = useState<number>(360) // 3.60 eV
  const [rawIpScaled, setRawIpScaled] = useState<number>(920) // 9.20 eV
  const [energySpreadScaled, setEnergySpreadScaled] = useState<number>(120) // 1.20 kcal/mol across 8 conformers

  const combAudit = useMemo(() => enumerateOctamerCombinatorics(), [])
  const selectedNode = useMemo(
    () => FIG2B_OCTAMER_NODES.find((n) => n.id === selectedNodeId) ?? FIG2B_OCTAMER_NODES[5],
    [selectedNodeId],
  )

  const nodeById = useMemo(
    () => new Map(FIG2B_OCTAMER_NODES.map((n) => [n.id, n])),
    [],
  )

  // Build 8 illustrative conformers spaced linearly in energy up to spread, with linear EA/IP drift
  const boltzmannRes = useMemo(() => {
    const rawEa0 = rawEaScaled / 100
    const rawIp0 = rawIpScaled / 100
    const spread = energySpreadScaled / 100
    const conformers = Array.from({ length: 8 }, (_, k) => ({
      relEnergyKcalMol: (spread * k) / 7,
      rawEaEv: rawEa0 - 0.03 * k,
      rawIpEv: rawIp0 + 0.04 * k,
    }))
    return calibrateIpeaXtbBoltzmann(conformers, 298.15)
  }, [rawEaScaled, rawIpScaled, energySpreadScaled])

  const [subTab, setSubTab] = useState<'table1' | 'fig2a'>('table1')

  // Helper: divergent red–blue color matching Figure 2c (EA - mean EA over 11 intermediates, [-150, +150] meV)
  const divergentFill = (eaMeV: number, role: 'block' | 'intermediate' | 'alternating') => {
    if (collapseOtherModels && role === 'intermediate') {
      return isDark ? '#64748b' : '#cbd5e1'
    }
    const diff = eaMeV - combAudit.fig2bIntermediateMeanMeV
    const clamped = Math.max(-150, Math.min(150, diff)) / 150
    if (clamped >= 0) {
      // Higher EA (less negative, closer to Block) -> warm red
      const r = Math.round(240 - 15 * (1 - clamped))
      const gb = Math.round(240 * (1 - clamped * 0.85))
      return `rgb(${r}, ${gb}, ${gb})`
    }
    // Lower EA (more negative, closer to Alternating) -> cool blue
    const mag = -clamped
    const b = Math.round(235 - 15 * (1 - mag))
    const rg = Math.round(240 * (1 - mag * 0.82))
    return `rgb(${rg}, ${Math.round(rg * 1.04)}, ${b})`
  }

  return (
    <section id="um2-vipea-seq" className="flex scroll-mt-24 flex-col gap-6">
      {/* Card 1: Table 1 & Figure 2a (Offset Cancellation Paradox) */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {lang === 'zh' ? 'VIPEA 电子性质基准 · Table 1 & Fig. 2a' : 'VIPEA Benchmark · Table 1 & Fig. 2a'}
            </span>
            <h2 className="mt-1 font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '50.91 meV 新纪录与“固定组成序列差分”抵消悖论'
                : '50.91 meV SOTA & the Fixed-Composition Offset-Cancellation Paradox'}
            </h2>
          </div>
          <GlassTabs
            aria-label="VIPEA Table view"
            size="sm"
            value={subTab}
            onValueChange={setSubTab}
            options={[
              { value: 'table1', label: lang === 'zh' ? 'Table 1 绝对精度' : 'Table 1 Absolute' },
              { value: 'fig2a', label: lang === 'zh' ? 'Fig. 2a 序列差分热图' : 'Fig. 2a ΔEA / ΔIP' },
            ]}
          />
        </div>

        <p className="mb-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {subTab === 'table1'
            ? lang === 'zh'
              ? 'VIPEA 含超 40,000 条共聚物样本（覆盖嵌段、无规、交替三类序列与 >6,000 化学单体对），采用 9 折留一 A 单体交叉验证（每折 4,774 训练 / 682 验证 / 682 测试有序对 × 7 构型）。Uni-Macro2 仅用 0.28 M 参数、不经预训练即在 EA 与 IP 上全面夺冠，平均 RMSE 50.91 meV 较最强外部基线 IC-wD-MPNN (81.15 meV) 降低 37.3%。'
              : 'VIPEA spans >40,000 copolymer records across block, random, and alternating classes (>6,000 pairs) under 9-fold leave-A-out CV (4,774 train / 682 val / 682 test ordered pairs × 7 configs). With 0.28 M parameters and no pretraining, Uni-Macro2 achieves 50.91 meV mean RMSE—37.3% below IC-wD-MPNN (81.15 meV).'
            : lang === 'zh'
              ? '在 6,130 组不同单体对的固定组成下评估“仅改变序列”带来的 ΔEA 与 ΔIP 变化（MAE，meV）：Uni-Macro2 在 10 项比较中赢得 9 项（仅 ΔEA B–R 2:6 以 33.5 略高于 PerioGT 的 33.1）。值得注意的是：IC-wD-MPNN 绝对预测优于 Uni-Macro 与 PerioGT，但在序列差分上反而误差更大——因为同一化学对共享的系统偏移会在相减时抵消，暴露出未建模序列相互作用的模型短板。'
              : 'Evaluating sequence-induced ΔEA and ΔIP shifts at fixed composition across 6,130 distinct pairs (MAE in meV): Uni-Macro2 wins 9 of 10 comparisons (trailing PerioGT only on ΔEA B–R 2:6: 33.5 vs 33.1). Remarkably, IC-wD-MPNN beats PerioGT and Uni-Macro on absolute RMSE yet loses on ΔEA/ΔIP—shared pair-level offsets cancel upon differencing.'}
        </p>

        {subTab === 'table1' ? (
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[660px] text-left text-xs">
              <thead className="bg-black/[0.04] font-mono-tech text-[11px] text-slate-600 uppercase dark:bg-white/[0.05] dark:text-slate-300">
                <tr>
                  <th className="px-3.5 py-2.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="px-3 py-2.5">EA RMSE (meV) ↓</th>
                  <th className="px-3 py-2.5">EA R² ↑</th>
                  <th className="px-3 py-2.5">IP RMSE (meV) ↓</th>
                  <th className="px-3 py-2.5">IP R² ↑</th>
                  <th className="px-3.5 py-2.5">Mean RMSE ↓</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                {TABLE1_VIPEA.map((row) => (
                  <tr
                    key={row.model}
                    className={
                      row.highlight
                        ? 'bg-teal-500/12 font-semibold text-slate-950 dark:bg-teal-400/15 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span>{row.model}</span>
                        {row.pretraining && (
                          <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono-tech text-[9.5px] text-violet-700 dark:text-violet-300">
                            PT
                          </span>
                        )}
                        {row.explicitChain && (
                          <span className="rounded bg-teal-500/15 px-1.5 py-0.5 font-mono-tech text-[9.5px] text-teal-800 dark:text-teal-300">
                            Chain
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 font-mono-tech">
                      {row.eaRmse.toFixed(2)}±{row.eaRmseSd.toFixed(2)}
                    </td>
                    <td className="px-3 py-2.5 font-mono-tech">
                      {row.eaR2.toFixed(4)}±{row.eaR2Sd.toFixed(4)}
                    </td>
                    <td className="px-3 py-2.5 font-mono-tech">
                      {row.ipRmse.toFixed(2)}±{row.ipRmseSd.toFixed(2)}
                    </td>
                    <td className="px-3 py-2.5 font-mono-tech">
                      {row.ipR2.toFixed(4)}±{row.ipR2Sd.toFixed(4)}
                    </td>
                    <td className="px-3.5 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-12 font-mono-tech">{row.meanRmse.toFixed(2)}</span>
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-black/8 dark:bg-white/10">
                          <div
                            className={`h-full rounded-full ${
                              row.highlight ? 'bg-teal-600 dark:bg-teal-400' : 'bg-slate-400 dark:bg-slate-500'
                            }`}
                            style={{ width: `${Math.min(100, (row.meanRmse / 260) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[740px] text-center text-[11px]">
              <thead className="bg-black/[0.04] font-mono-tech text-slate-600 dark:bg-white/[0.05] dark:text-slate-300">
                <tr>
                  <th rowSpan={2} className="px-3 py-2 text-left">
                    {lang === 'zh' ? '模型' : 'Model'}
                  </th>
                  <th colSpan={5} className="border-b border-black/8 py-1.5 dark:border-white/10">
                    ΔEA MAE (meV) ↓
                  </th>
                  <th colSpan={5} className="border-b border-black/8 py-1.5 dark:border-white/10">
                    ΔIP MAE (meV) ↓
                  </th>
                </tr>
                <tr>
                  {FIG2A_COLUMNS.map((c) => (
                    <th key={c.key} className="px-2 py-1.5 font-normal">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                {FIG2A_SEQUENCE_DELTA.map((row) => (
                  <tr key={row.model}>
                    <td className="px-3 py-2 text-left font-semibold text-slate-900 dark:text-slate-100">
                      {row.model}
                    </td>
                    {row.values.map((val, colIdx) => {
                      const colMin = Math.min(...FIG2A_SEQUENCE_DELTA.map((r) => r.values[colIdx]))
                      const isBest = val === colMin
                      const intensity = Math.min(1, Math.max(0, (val - 20) / 105))
                      const bg = isDark
                        ? `rgba(59, 130, 246, ${(0.08 + intensity * 0.55).toFixed(2)})`
                        : `rgba(37, 99, 235, ${(0.06 + intensity * 0.45).toFixed(2)})`
                      return (
                        <td
                          key={colIdx}
                          style={{ backgroundColor: bg }}
                          className={`px-2 py-2 font-mono-tech ${
                            isBest
                              ? 'font-bold text-slate-950 ring-1 ring-inset ring-teal-600 dark:text-white dark:ring-teal-400'
                              : 'text-slate-800 dark:text-slate-200'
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
        )}
      </GlassCard>

      {/* Card 2: Interactive Lab 2 — 4A:4B Octamer Combinatorics, Fig. 2b–c Exchange Lattice & Screening */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '交互实验室 2 · Figure 2b–d 序列分辨与筛选' : 'Interactive Lab 2 · Fig. 2b–d Sequence Resolution'}
            </span>
            <h3 className="mt-1 font-editorial text-xl text-slate-950 sm:text-2xl dark:text-white">
              {lang === 'zh'
                ? '4A:4B 八聚体邻位交换格网与系综内单序列定向设计'
                : '4A:4B Octamer Exchange Lattice & Sequence-Guided Design Inside the Random Class'}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Switch
              checked={collapseOtherModels}
              onChange={setCollapseOtherModels}
              size="sm"
              color="#64748b"
              label={
                lang === 'zh'
                  ? '切换“其余 5 模型视角”'
                  : 'View “Other 5 Models”'
              }
            />
            <Switch
              checked={showMathPathNote}
              onChange={setShowMathPathNote}
              size="sm"
              color="#0f766e"
              label={lang === 'zh' ? '显示 16→12 路径验算' : 'Show 16→12 Path Audit'}
            />
          </div>
        </div>

        {/* Live Combinatorics Formula Strip */}
        <div className="mb-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-lg font-bold text-slate-950 dark:text-white">
              {combAudit.totalArrangements} → {combAudit.distinctUnderReversal}
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? `C(8,4)=70 经首尾翻转对称（${combAudit.palindromes} 回文 + ${combAudit.reversePairs} 对）`
                : `C(8,4)=70 under reversal (${combAudit.palindromes} palindromes + ${combAudit.reversePairs} pairs)`}
            </div>
          </div>
          <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-lg font-bold text-teal-700 dark:text-teal-300">
              {combAudit.intermediatesExcludingEndpoints}
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '去除嵌段/交替后的随机类候选序列' : 'Random-class intermediates per pair'}
            </div>
          </div>
          <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-lg font-bold text-rose-700 dark:text-rose-400">
              {combAudit.step3SpreadMeV} meV
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? 'A5–B422 第 3 步三异构体 EA 跨度' : 'A5–B422 Step-3 isomer EA span'}
            </div>
          </div>
          <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-mono-tech text-lg font-bold text-blue-700 dark:text-blue-300">
              22 / 43 / 4.88
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '52 体系命中 #1 / Top-5 / 均秩' : '52 pairs: Rank-1 / Top-5 / Mean rank'}
            </div>
          </div>
        </div>

        {/* Interactive Figure 2b–c SVG Lattice */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/65 p-4 lg:col-span-8 dark:border-white/10 dark:bg-slate-950/45">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh'
                  ? 'A5–B422 十二条邻位交换路径（点击任意节点检视序列与精确 IPEA-xTB EA）'
                  : 'A5–B422 12 Adjacent-Swap Paths (click any node to inspect sequence & exact IPEA-xTB EA)'}
              </span>
              <span className="font-mono-tech text-[10.5px] text-slate-500 dark:text-slate-400">
                {collapseOtherModels
                  ? lang === 'zh'
                    ? '其余 5 模型：11 个中间态全部预测为同一均值（无分辨力）'
                    : 'Other 5 models: all 11 intermediates collapse to one identical value'
                  : lang === 'zh'
                    ? `颜色 = EA − 11 中间态均值 (${combAudit.fig2bIntermediateMeanMeV.toFixed(0)} meV)`
                    : `Color = EA − 11-intermediate mean (${combAudit.fig2bIntermediateMeanMeV.toFixed(0)} meV)`}
              </span>
            </div>

            <svg viewBox="0 0 620 230" className="w-full select-none">
              {/* Column step labels */}
              {[0, 1, 2, 3, 4, 5, 6].map((step) => {
                const x = 44 + step * 88
                return (
                  <text
                    key={`step-${step}`}
                    x={x}
                    y="16"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fill={isDark ? '#94a3b8' : '#64748b'}
                  >
                    {step === 0
                      ? 'Block'
                      : step === 6
                        ? 'Alt'
                        : lang === 'zh'
                          ? `${step} 步`
                          : `Step ${step}`}
                  </text>
                )
              })}

              {/* Edges */}
              {FIG2B_OCTAMER_EDGES.map(([uId, vId], idx) => {
                const u = nodeById.get(uId)!
                const v = nodeById.get(vId)!
                const ux = 44 + u.step * 88
                const uy = 54 + u.row * 74
                const vx = 44 + v.step * 88
                const vy = 54 + v.row * 74
                const active = uId === selectedNode.id || vId === selectedNode.id
                return (
                  <line
                    key={`e-${idx}`}
                    x1={ux}
                    y1={uy}
                    x2={vx}
                    y2={vy}
                    stroke={
                      active
                        ? isDark
                          ? '#2dd4bf'
                          : '#0f766e'
                        : isDark
                          ? 'rgba(148,163,184,0.3)'
                          : 'rgba(100,116,139,0.35)'
                    }
                    strokeWidth={active ? 2.4 : 1.3}
                  />
                )
              })}

              {/* Nodes */}
              {FIG2B_OCTAMER_NODES.map((node) => {
                const cx = 44 + node.step * 88
                const cy = 54 + node.row * 74
                const selected = node.id === selectedNode.id
                const ringColor =
                  node.role === 'block'
                    ? '#dc2626'
                    : node.role === 'alternating'
                      ? '#2563eb'
                      : selected
                        ? isDark
                          ? '#2dd4bf'
                          : '#0f766e'
                        : isDark
                          ? 'rgba(255,255,255,0.28)'
                          : 'rgba(15,23,42,0.25)'
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={selected ? 18 : 15}
                      fill={divergentFill(node.eaMeV, node.role)}
                      stroke={ringColor}
                      strokeWidth={selected || node.role !== 'intermediate' ? 2.8 : 1.5}
                    />
                    <text
                      x={cx}
                      y={cy + 3.5}
                      textAnchor="middle"
                      fontSize="8.2"
                      fontFamily="monospace"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {collapseOtherModels && node.role === 'intermediate'
                        ? 'tied'
                        : node.eaMeV}
                    </text>
                  </g>
                )
              })}

              {/* Optional dashed ghost of mathematically omitted 12th minimal intermediate AABBAABB */}
              {showMathPathNote && (
                <g opacity="0.88">
                  <circle
                    cx={44 + 4 * 88}
                    cy={54 + 1 * 74}
                    r="14"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeDasharray="3 2"
                  />
                  <text
                    x={44 + 4 * 88}
                    y={54 + 1 * 74 + 3}
                    textAnchor="middle"
                    fontSize="7"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#d97706"
                  >
                    A₂B₂A₂B₂
                  </text>
                </g>
              )}
            </svg>

            {showMathPathNote && (
              <div className="mt-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed text-amber-900 dark:text-amber-200">
                {lang === 'zh'
                  ? `审读组合核验：由 Block (AAAABBBB) 到 Alternating (ABABABAB) 最短需 ${combAudit.blockToAltInversionDistance} 次邻位交换，数学上共有 ${combAudit.allMinInversionPaths} 条最短路径与 ${combAudit.allMinInversionIntermediates} 个中间态；图 2b 展示的是其中不含对称二聚体嵌段 ${combAudit.omittedMinimalIntermediate}（虚线圆位置）的 ${combAudit.fig2bDisplayedPaths} 条路径与 ${combAudit.fig2bDisplayedIntermediates} 个中间态（与图注“Twelve paths / 11 intermediates”严格一致）。`
                  : `Combinatorial audit: ${combAudit.allMinInversionPaths} minimum-inversion (6-swap) paths through ${combAudit.allMinInversionIntermediates} intermediates exist from AAAABBBB to ABABABAB. Fig. 2b displays the ${combAudit.fig2bDisplayedPaths}-path / ${combAudit.fig2bDisplayedIntermediates}-intermediate subset omitting ${combAudit.omittedMinimalIntermediate} (dashed ring), matching its caption verbatim.`}
              </div>
            )}
          </div>

          {/* Selected Node Inspector */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/65 p-4 lg:col-span-4 dark:border-white/10 dark:bg-slate-950/45">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] font-semibold text-teal-700 uppercase dark:text-teal-300">
                  {lang === 'zh' ? '当前选中八聚体' : 'Selected Octamer'}
                </span>
                <span className="rounded-full bg-black/6 px-2 py-0.5 font-mono-tech text-[10px] text-slate-700 dark:bg-white/10 dark:text-slate-300">
                  {lang === 'zh' ? `交换步数 = ${selectedNode.step}` : `Swaps = ${selectedNode.step}`}
                </span>
              </div>

              {/* 8-bead visual strip */}
              <div className="flex items-center justify-between gap-1 rounded-xl border border-black/8 bg-white/80 px-3 py-2.5 dark:border-white/10 dark:bg-slate-900/70">
                {selectedNode.seq.split('').map((ch, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <span
                      className={`size-5 rounded-full shadow-xs ${
                        ch === 'A' ? 'bg-blue-600' : 'bg-orange-500'
                      }`}
                    />
                    <span className="font-mono-tech text-[10px] font-bold text-slate-700 dark:text-slate-300">
                      {ch}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-black/[0.04] p-2.5 dark:bg-white/[0.05]">
                  <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
                    IPEA-xTB EA
                  </div>
                  <div className="font-mono-tech text-base font-bold text-slate-950 dark:text-white">
                    {selectedNode.eaMeV} meV
                  </div>
                </div>
                <div className="rounded-xl bg-black/[0.04] p-2.5 dark:bg-white/[0.05]">
                  <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
                    {lang === 'zh' ? 'A–B 异质结数' : 'A–B Junctions'}
                  </div>
                  <div className="font-mono-tech text-base font-bold text-teal-700 dark:text-teal-300">
                    {countHeterojunctions(selectedNode.seq)} / 7
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? `相对 11 个中间态均值 (${combAudit.fig2bIntermediateMeanMeV.toFixed(1)} meV) 偏移 ${(selectedNode.eaMeV - combAudit.fig2bIntermediateMeanMeV >= 0 ? '+' : '') + (selectedNode.eaMeV - combAudit.fig2bIntermediateMeanMeV).toFixed(1)} meV。注意第 3 步中 ABAAABBB (−1732 meV，3 个 A–B 结) 与 AABABABB (−1917 meV，5 个 A–B 结) 相差达 185 meV——说明仅知“随机类标签”会丢失巨大电子性质梯度。`
                  : `Offset vs 11-intermediate mean (${combAudit.fig2bIntermediateMeanMeV.toFixed(1)} meV): ${(selectedNode.eaMeV - combAudit.fig2bIntermediateMeanMeV >= 0 ? '+' : '') + (selectedNode.eaMeV - combAudit.fig2bIntermediateMeanMeV).toFixed(1)} meV. At step 3 alone, ABAAABBB (−1732 meV, 3 A–B bonds) vs AABABABB (−1917 meV, 5 A–B bonds) span 185 meV.`}
              </p>
            </div>

            {/* Fig 2d Verified Examples */}
            <div className="space-y-1.5 border-t border-black/8 pt-3 dark:border-white/10">
              <div className="font-mono-tech text-[10.5px] font-semibold text-slate-500 uppercase dark:text-slate-400">
                {lang === 'zh' ? '图 2d 三例 36 选 1 筛选排名' : 'Fig. 2d 36-Candidate Screening Ranks'}
              </div>
              {FIG2D_VERIFIED_EXAMPLES.map((ex) => (
                <div
                  key={ex.pair}
                  className="flex items-center justify-between rounded-lg bg-black/[0.03] px-2.5 py-1.5 font-mono-tech text-[11px] dark:bg-white/[0.04]"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{ex.pair}</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {ex.eaLowMeV}~{ex.eaHighMeV}
                  </span>
                  <span>
                    <strong className="text-teal-700 dark:text-teal-300">#{ex.um2Rank}</strong>
                    <span className="mx-1 text-slate-400">vs</span>
                    <span className="text-rose-600 dark:text-rose-400">#{ex.sagcnRank}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 52-System Summary Table + Wilbraham IPEA-xTB Calibrator */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2.5 text-xs font-semibold text-slate-900 dark:text-white">
              {lang === 'zh'
                ? '52 组八聚体体系序列定向筛选汇总（Pages 6–7）'
                : '52-System Sequence-Guided Design Summary (Pages 6–7)'}
            </div>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-black/8 font-mono-tech text-[10.5px] text-slate-500 uppercase dark:border-white/10 dark:text-slate-400">
                <tr>
                  <th className="py-1.5">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="py-1.5">{lang === 'zh' ? '居中 RMSE 最优' : 'Best cRMSE'}</th>
                  <th className="py-1.5">Rank 1 / Top-5</th>
                  <th className="py-1.5">{lang === 'zh' ? '均秩 ↓' : 'Mean Rank ↓'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                {OCTAMER_SCREENING_SUMMARY.map((row) => (
                  <tr key={row.model}>
                    <td className="py-2 font-semibold text-slate-900 dark:text-slate-100">
                      {row.model}
                    </td>
                    <td className="py-2 font-mono-tech text-slate-700 dark:text-slate-300">
                      {row.bestCenteredRmseCount}
                    </td>
                    <td className="py-2 font-mono-tech text-slate-700 dark:text-slate-300">
                      {row.rank1Count} · {row.top5Count}
                    </td>
                    <td className="py-2 font-mono-tech font-bold text-teal-700 dark:text-teal-300">
                      {row.meanRank.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '虽仅以随机类系综均值标签训练，Uni-Macro2 借助显式连接图即可零额外监督分辨单个中间序列，使高通量电子结构预筛选成为可能。'
                : 'Trained solely on ensemble-averaged random-class labels, Uni-Macro2 resolves individual intermediates without sequence-level labels, enabling rapid pre-screening before quantum chemistry.'}
            </p>
          </div>

          {/* Page 13 IPEA-xTB Linear Calibration & Boltzmann Conformer Calculator */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {lang === 'zh'
                ? 'Page 13 IPEA-xTB 线性校准与 8 构象玻尔兹曼平均器'
                : 'Page 13 IPEA-xTB Calibration & 8-Conformer Boltzmann Averager'}
            </div>
            <MathFormula
              tex="\mathrm{EA}_{\mathrm{cal}} = 0.92(\mathrm{EA}_{\mathrm{raw}} - 4.44) - 1.05,\quad \mathrm{IP}_{\mathrm{cal}} = 0.91(\mathrm{IP}_{\mathrm{raw}} - 4.44) + 0.15\;\mathrm{eV}"
              className="my-1.5 text-[11px]"
            />

            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600 dark:text-slate-400">EA_raw (eV)</span>
                  <span className="font-mono-tech font-semibold">{(rawEaScaled / 100).toFixed(2)}</span>
                </div>
                <RangeSlider
                  label=""
                  showValue={false}
                  min={200}
                  max={550}
                  step={5}
                  value={rawEaScaled}
                  onChange={setRawEaScaled}
                  size="sm"
                  color="#2563eb"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600 dark:text-slate-400">IP_raw (eV)</span>
                  <span className="font-mono-tech font-semibold">{(rawIpScaled / 100).toFixed(2)}</span>
                </div>
                <RangeSlider
                  label=""
                  showValue={false}
                  min={650}
                  max={1150}
                  step={5}
                  value={rawIpScaled}
                  onChange={setRawIpScaled}
                  size="sm"
                  color="#0f766e"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-600 dark:text-slate-400">ΔE (kcal/mol)</span>
                  <span className="font-mono-tech font-semibold">{(energySpreadScaled / 100).toFixed(2)}</span>
                </div>
                <RangeSlider
                  label=""
                  showValue={false}
                  min={0}
                  max={350}
                  step={10}
                  value={energySpreadScaled}
                  onChange={setEnergySpreadScaled}
                  size="sm"
                  color="#ea580c"
                />
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/[0.04] px-3 py-2 font-mono-tech text-xs dark:bg-white/[0.05]">
              <span>
                EA_cal = <strong className="text-blue-700 dark:text-blue-300">{boltzmannRes.eaCalMeV.toFixed(0)} meV</strong>
              </span>
              <span>
                IP_cal = <strong className="text-teal-700 dark:text-teal-300">{boltzmannRes.ipCalMeV.toFixed(0)} meV</strong>
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                w₁ = {(boltzmannRes.conformerWeights[0] * 100).toFixed(1)}% (298.15 K)
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
