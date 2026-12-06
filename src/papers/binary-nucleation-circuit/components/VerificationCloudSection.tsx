import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/papers'
import {
  CLOUD_SUMMARY_STATS,
  CLOUD_TEMPS_META,
  type TempIndex,
} from '../data/thermochemistry'
import {
  evalDunneParameterization,
  pptvToCm3,
  solveNucleationCircuit,
} from '../engine/nucleationSolver'

export function VerificationCloudSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [tempIdx, setTempIdx] = useState<TempIndex>(3)
  const [showHarmonic, setShowHarmonic] = useState(true)
  const [showDunne, setShowDunne] = useState(true)

  const meta = CLOUD_TEMPS_META[tempIdx]

  // Compute exact Fig. 4 rate curves across logCA for each NH3 pptv group
  const curveData = useMemo(() => {
    const [caMin, caMax] = meta.caRange
    const logMin = Math.log10(caMin)
    const logMax = Math.log10(caMax)
    const steps = 16
    const logCAs = Array.from({ length: steps + 1 }, (_, i) => logMin + (i / steps) * (logMax - logMin))

    const palette = ['#64748b', '#0d9488', '#0284c7', '#d97706']
    const groups = meta.nh3GroupsPptv.map((pptv, gIdx) => {
      const CB = pptvToCm3(pptv, meta.T)
      const anharmPts = logCAs.map((lca) => {
        const CA = Math.pow(10, lca)
        const sol = solveNucleationCircuit({
          tempIndex: tempIdx,
          CA,
          CB,
          s0: 1e-3,
          eta: 3,
          anharmonic: true,
        })
        // Uncertainty band: acid -33%/+50% and NH3 factor of 10 (<1 pptv), 2 (1-100 pptv), ±20% (>100 pptv)
        const nh3Factor = pptv < 1 ? 10 : pptv <= 100 ? 2 : 1.2
        const solLo = solveNucleationCircuit({
          tempIndex: tempIdx,
          CA: CA * 0.67,
          CB: CB / nh3Factor,
          s0: 1e-3,
          eta: 3,
          anharmonic: true,
        })
        const solHi = solveNucleationCircuit({
          tempIndex: tempIdx,
          CA: CA * 1.5,
          CB: CB * nh3Factor,
          s0: 1e-3,
          eta: 3,
          anharmonic: true,
        })
        const harmSol = solveNucleationCircuit({
          tempIndex: tempIdx,
          CA,
          CB,
          s0: 1e-3,
          eta: 3,
          anharmonic: false,
        })
        const dunneJ = evalDunneParameterization(meta.T, CA, CB)
        return {
          logCA: lca,
          logJ: Math.log10(Math.max(1e-12, sol.J)),
          logJLo: Math.log10(Math.max(1e-12, solLo.J)),
          logJHi: Math.log10(Math.max(1e-12, solHi.J)),
          logJHarm: Math.log10(Math.max(1e-12, harmSol.J)),
          logJDunne: Math.log10(Math.max(1e-12, dunneJ)),
        }
      })

      return {
        pptv,
        label: gIdx === 0 ? `${pptv} pptv (bg)` : `${pptv} pptv`,
        color: palette[gIdx % palette.length],
        pts: anharmPts,
      }
    })

    return { logMin, logMax, groups }
  }, [tempIdx, meta])

  const svgW = 620
  const svgH = 310
  const padL = 56
  const padR = 24
  const padT = 20
  const padB = 42
  const pW = svgW - padL - padR
  const pH = svgH - padT - padB
  const yLogMin = -6
  const yLogMax = 4
  const xOf = (lca: number) =>
    padL + ((lca - curveData.logMin) / (curveData.logMax - curveData.logMin)) * pW
  const yOf = (lj: number) =>
    padT + ((yLogMax - Math.min(yLogMax, Math.max(yLogMin, lj))) / (yLogMax - yLogMin)) * pH

  return (
    <section id="sec-cloud" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
              {lang === 'zh' ? '模块 05 · ACDC 数值验证与 CERN CLOUD 实验对拍' : 'Module 05 · ACDC Verification & CERN CLOUD Validation'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '横跨 160 个数量级的数值严格验证，以及 208–292 K 无拟合命中 CLOUD 实验'
                : 'Exact Across 160 Orders of Magnitude & Parameter-Free Fit to CERN CLOUD (208–292 K)'}
            </h2>
          </div>

          {/* ACDC Verification Summary Strip */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="font-mono-tech text-xs font-semibold text-sky-700 dark:text-sky-300">
                {lang === 'zh' ? 'ACDC 纯单体对拍 (2060 工况)' : 'ACDC Monomer-Only (2060 Runs)'}
              </div>
              <div className="mt-1 font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">
                4×10⁻⁵ median · 6×10⁻⁴ max
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? `关闭团簇间碰撞后，速率跨越 160 个数量级（10⁻¹⁴³ 到 10¹⁷ cm⁻³s⁻¹）及 51,500 个稳态浓度均与数值积分精确吻合。`
                  : 'With cluster–cluster collisions disabled, closed-form J and all 51,500 steady-state concentrations match ACDC ode15s within 4×10⁻⁵ median across 160 orders.'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="font-mono-tech text-xs font-semibold text-amber-700 dark:text-amber-300">
                {lang === 'zh' ? '含全团簇碰撞 (n* ≥ 2)' : 'Full Collisions Included (n* ≥ 2)'}
              </div>
              <div className="mt-1 font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">
                {CLOUD_SUMMARY_STATS.acdcVerification.allCollisionsMedianGe2} median ·{' '}
                {CLOUD_SUMMARY_STATS.acdcVerification.allCollisions95Ge2} (95%)
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '仅当临界团簇退化到最小二聚体 (1,1) 且能垒极低时，团簇间相互合并才会引起中位 ~50% 偏差；文中工况没有 n*=6（因 (5,5)→(6,6) 比 (6,6)→(7,7) 更有利）。'
                  : 'Only when the critical cluster shrinks to the (1,1) pair over a low barrier do cluster–cluster mergers reach 50% median deviation. No run has n*=6 because (5,5)→(6,6) is more favorable than (6,6)→(7,7).'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="font-mono-tech text-xs font-semibold text-teal-700 dark:text-teal-300">
                {lang === 'zh' ? '亚洲季风上对流层对比 (Fig. S3)' : 'Asian Monsoon Upper Troposphere (Fig. S3)'}
              </div>
              <div className="mt-1 font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">
                96% within 10× (s₀ = 10⁻⁴ s⁻¹)
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '在 208–248 K、CA = 0.05–0.5 pptv、NH₃ = 10–60 pptv 的清洁上对流层，本解析理论中位对数差仅 +0.3，可直接替代气候模式拟合式。'
                  : 'At 208–248 K, 0.05–0.5 pptv acid and 10–60 pptv NH3, the closed form matches Dunne et al. within a factor of 10 in 96% of conditions (median +0.3) without fitting.'}
              </p>
            </div>
          </div>

          {/* Interactive Fig. 4 & Fig. S1 Comparison */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-8 dark:border-white/10 dark:bg-slate-950/35">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <GlassTabs<string>
                  aria-label="CLOUD temperature panel"
                  size="sm"
                  value={String(tempIdx)}
                  onValueChange={(v) => setTempIdx(Number(v) as TempIndex)}
                  options={CLOUD_TEMPS_META.map((m) => ({
                    value: String(m.tempIndex),
                    label: `${m.T} K (${m.runCount})`,
                  }))}
                />

                <div className="flex flex-wrap items-center gap-4">
                  <Switch
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#64748b"
                    checked={showHarmonic}
                    onChange={setShowHarmonic}
                    label={lang === 'zh' ? '谐振对比' : 'Harmonic'}
                  />
                  <Switch
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#d97706"
                    checked={showDunne}
                    onChange={setShowDunne}
                    label={lang === 'zh' ? 'Dunne 拟合' : 'Dunne Fit'}
                  />
                </div>
              </div>

              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full select-none"
                role="img"
                aria-label="Predicted sulfuric acid-ammonia formation rates at CLOUD temperature"
              >
                {/* Y Grid */}
                {[-6, -4, -2, 0, 2, 4].map((ly) => (
                  <g key={ly}>
                    <line x1={padL} x2={svgW - padR} y1={yOf(ly)} y2={yOf(ly)} stroke="currentColor" strokeOpacity={0.1} />
                    <text x={padL - 8} y={yOf(ly) + 4} textAnchor="end" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                      10^{ly}
                    </text>
                  </g>
                ))}

                {/* X ticks */}
                {Array.from(
                  { length: Math.floor(curveData.logMax) - Math.ceil(curveData.logMin) + 1 },
                  (_, i) => Math.ceil(curveData.logMin) + i,
                ).map((lx) => (
                  <g key={lx}>
                    <line x1={xOf(lx)} x2={xOf(lx)} y1={padT} y2={svgH - padB} stroke="currentColor" strokeOpacity={0.08} />
                    <text x={xOf(lx)} y={svgH - padB + 16} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                      10^{lx}
                    </text>
                  </g>
                ))}

                <line x1={padL} x2={padL} y1={padT} y2={svgH - padB} stroke="currentColor" strokeOpacity={0.35} />
                <line x1={padL} x2={svgW - padR} y1={svgH - padB} y2={svgH - padB} stroke="currentColor" strokeOpacity={0.35} />

                <text
                  x={14}
                  y={padT + pH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 14 ${padT + pH / 2})`}
                  className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
                >
                  J (cm⁻³ s⁻¹)
                </text>
                <text x={padL + pW / 2} y={svgH - 8} textAnchor="middle" className="fill-slate-700 font-mono-tech text-[11px] dark:fill-slate-300">
                  CA (cm⁻³) · T = {meta.T} K (η = 3, s₀ = 10⁻³ s⁻¹)
                </text>

                {/* Shaded bands & lines for each NH3 group */}
                {curveData.groups.map((grp) => {
                  const upper = grp.pts.map((p) => `${xOf(p.logCA).toFixed(1)},${yOf(p.logJHi).toFixed(1)}`)
                  const lower = [...grp.pts].reverse().map((p) => `${xOf(p.logCA).toFixed(1)},${yOf(p.logJLo).toFixed(1)}`)
                  const bandPoly = [...upper, ...lower].join(' ')
                  const mainLine = grp.pts
                    .map((p) => `${xOf(p.logCA).toFixed(1)},${yOf(p.logJ).toFixed(1)}`)
                    .join(' ')
                  const harmLine = grp.pts
                    .map((p) => `${xOf(p.logCA).toFixed(1)},${yOf(p.logJHarm).toFixed(1)}`)
                    .join(' ')
                  const dunneLine = grp.pts
                    .map((p) => `${xOf(p.logCA).toFixed(1)},${yOf(p.logJDunne).toFixed(1)}`)
                    .join(' ')

                  return (
                    <g key={grp.pptv}>
                      <polygon points={bandPoly} fill={grp.color} fillOpacity={0.12} />
                      {showHarmonic && (
                        <polyline
                          fill="none"
                          stroke={grp.color}
                          strokeOpacity={0.55}
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          points={harmLine}
                        />
                      )}
                      {showDunne && (
                        <polyline
                          fill="none"
                          stroke="#ea580c"
                          strokeOpacity={0.65}
                          strokeWidth="1.5"
                          strokeDasharray="2 3"
                          points={dunneLine}
                        />
                      )}
                      <polyline fill="none" stroke={grp.color} strokeWidth="2.4" points={mainLine} />
                    </g>
                  )
                })}
              </svg>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-3">
                  {curveData.groups.map((g) => (
                    <span key={g.pptv} className="inline-flex items-center gap-1.5 font-mono-tech">
                      <span className="size-2.5 rounded-full" style={{ backgroundColor: g.color }} />
                      {g.label}
                    </span>
                  ))}
                </div>
                <span className="font-mono-tech">
                  {lang === 'zh'
                    ? '实线+阴影: 非谐误差带 · 虚线: 谐振 · 点线: Dunne (2016)'
                    : 'Solid+band: Anharmonic · Dashed: Harmonic · Dotted: Dunne'}
                </span>
              </div>
            </div>

            {/* Scorecard & Outliers */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/50 p-4 lg:col-span-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-3">
                <div className="font-mono-tech text-xs font-semibold text-sky-700 uppercase dark:text-sky-300">
                  {lang === 'zh' ? '125 组 CLOUD 实验评分卡' : '125 CLOUD Runs Scorecard'}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono-tech text-[11px]">
                    <thead>
                      <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                        <th className="py-1.5">T (K)</th>
                        <th className="py-1.5">n</th>
                        <th className="py-1.5">Anharm</th>
                        <th className="py-1.5">Harm</th>
                        <th className="py-1.5">Dunne</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5 dark:divide-white/5">
                      {CLOUD_TEMPS_META.map((row) => (
                        <tr
                          key={row.T}
                          className={
                            row.tempIndex === tempIdx
                              ? 'bg-sky-500/12 font-semibold text-slate-950 dark:text-white'
                              : 'text-slate-700 dark:text-slate-300'
                          }
                        >
                          <td className="py-1.5">{row.T}</td>
                          <td className="py-1.5">{row.runCount}</td>
                          <td className="py-1.5 text-sky-700 dark:text-sky-300">
                            {row.medianLogAnharm > 0 ? `+${row.medianLogAnharm}` : row.medianLogAnharm}
                          </td>
                          <td className="py-1.5 text-rose-600 dark:text-rose-400">{row.medianLogHarm}</td>
                          <td className="py-1.5 text-amber-700 dark:text-amber-300">+{row.medianLogDunne}</td>
                        </tr>
                      ))}
                      <tr className="border-t border-black/15 font-semibold text-slate-950 dark:border-white/15 dark:text-white">
                        <td className="py-1.5">All</td>
                        <td className="py-1.5">125</td>
                        <td className="py-1.5 text-sky-700 dark:text-sky-300">+0.1</td>
                        <td className="py-1.5 text-rose-600 dark:text-rose-400">−2.1</td>
                        <td className="py-1.5 text-amber-700 dark:text-amber-300">+0.9</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <div className="font-semibold text-amber-800 dark:text-amber-300">
                  {lang === 'zh' ? '两类最大偏离实验的物理真相' : 'Why Two Run Groups Deviate'}
                </div>
                <p>
                  {lang === 'zh'
                    ? '① 208 K 与 223 K 无加氨工况：表列 NH₃ (0.012 / 0.05 pptv) 为估算背景值而非实测，纳入 10 倍不确定度后理论完全落入误差棒。② 292 K 低加氨工况：质谱检测到痕量污染胺（≤0.1 pptv），哪怕其百分之一（低于检测限）即可按碰撞极限主导成核。'
                    : '① 208/223 K unadded runs use estimated (not measured) background NH3; within its 10× uncertainty the theory reaches all error bars. ② 292 K runs carried trace contaminant amines (≤0.1 pptv) that nucleate near the collision limit.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
