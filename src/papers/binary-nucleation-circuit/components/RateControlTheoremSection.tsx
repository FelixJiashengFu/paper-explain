import { useMemo } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  computeFig5aData,
  computeFig5bData,
  type CircuitSolution,
} from '../engine/nucleationSolver'

export function RateControlTheoremSection({
  lang,
  isDark,
  solution,
}: {
  lang: Lang
  isDark: boolean
  solution: CircuitSolution
}) {
  const fig5a = useMemo(() => computeFig5aData(), [])
  const fig5b = useMemo(() => computeFig5bData(), [])

  // Top positive steps and top negative loss terms from current solver state
  const topControls = useMemo(() => {
    const pos = solution.stepControls
      .filter((s) => s.kind !== 'loss' && Math.abs(s.chi) > 0.004)
      .sort((a, b) => b.chi - a.chi)
      .slice(0, 8)
    const neg = solution.stepControls
      .filter((s) => s.kind === 'loss' && Math.abs(s.chi) > 0.004)
      .sort((a, b) => a.chi - b.chi)
      .slice(0, 5)
    return { pos, neg }
  }, [solution])

  const maxAbsChi = Math.max(
    0.2,
    ...topControls.pos.map((c) => Math.abs(c.chi)),
    ...topControls.neg.map((c) => Math.abs(c.chi)),
  )

  return (
    <section id="sec-theorem" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
              {lang === 'zh' ? '模块 06 · 速率控制度 χ 与含损失成核定理' : 'Module 06 · Degree of Rate Control χ & Nucleation Theorem'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '为什么实验“斜率”总是高估真实临界尺寸？答案就在过垒后的 ln(J*/J)'
                : 'Why Measured Rate Slopes Overestimate Critical Size—and the Exact ln(J*/J) Correction'}
            </h2>
          </div>

          {/* Equations 7, 8, 9 */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'zh' ? 'Eq. (7) & (15) 速率控制度 χ' : 'Eq. (7) & (15) Degree of Rate Control χ'}
              </div>
              <MathFormula
                display
                tex={String.raw`\chi_{j\to k} = -\frac{\partial\ln J}{\partial\ln R_{j\to k}}, \quad \sum \chi = 1`}
              />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '衡量单独微调某一步电阻时 ln J 的相对变化。由欧拉齐次定理（J 对所有电阻呈 −1 次齐次），全网生长步与接地损失步的 χ 之和严格等于 1。'
                  : 'Measures the relative sensitivity of ln J to each step or loss resistor. By Euler’s theorem for degree −1 homogeneity, all growth and loss χ sum strictly to 1.'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'zh' ? 'Eq. (8) 网络动力学成核定理' : 'Eq. (8) Exact Kinetic Nucleation Theorem'}
              </div>
              <MathFormula
                display
                tex={String.raw`\begin{gathered} \frac{\partial\ln J}{\partial\ln C_{\mathrm{A}}} = a^* + f_{\mathrm{A}} \\[4pt] \frac{\partial\ln J}{\partial\ln C_{\mathrm{B}}} = b^* + f_{\mathrm{B}} \end{gathered}`}
              />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '以 χ 为权重平均的动力学临界团簇 (a*, b*) 在浓度改变时平滑连续过渡，无损失时紧紧跟随热力学 2n*（中位差 +0.1 分子）。'
                  : 'Weighted by χ, the kinetic critical cluster (a*, b*) varies continuously across n* transitions and closely tracks 2n* (+0.1 molecules median without losses).'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'zh' ? 'Eq. (9) 含清扫损失的精确表观斜率' : 'Eq. (9) Apparent Slope with Scavenging Losses'}
              </div>
              <MathFormula
                display
                tex={String.raw`\frac{\partial\ln J}{\partial\ln C} - 1 \approx a_0^* + b_0^* + \ln\frac{J^*}{J}`}
              />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '过垒前损失会与其前置生长步相互抵消；但过垒后生长等待时间 τi ∝ 1/C，提高浓度既加速生长又降低损失，因此存活率 Psurv 为实验斜率额外叠加 ln(J*/J) ≈ +1.6 分子。'
                  : 'Pre-barrier losses cancel against feeding steps, whereas post-barrier survival rises with concentration (τi ∝ 1/C), inflating the measured slope by ln(J*/J) ≈ +1.6 molecules.'}
              </p>
            </div>
          </div>

          {/* Live χ breakdown from current simulator state */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-slate-950/35">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh'
                  ? `当前模拟态速率控制度分解 (T=${solution.T} K, n*=${solution.nStar})`
                  : `Live Degree of Rate Control χ Breakdown (T=${solution.T} K, n*=${solution.nStar})`}
              </div>
              <div className="flex flex-wrap gap-2 font-mono-tech text-[11px]">
                <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-sky-800 dark:text-sky-200">
                  ∑χ = {solution.sumChi.toFixed(5)} (Euler = 1)
                </span>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-amber-800 dark:text-amber-200">
                  a*+b* = {(solution.aStar + solution.bStar).toFixed(2)}
                </span>
                <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-rose-700 dark:text-rose-300">
                  δ_loss = {solution.deltaLoss.toFixed(3)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'zh' ? '主要正控速步骤 (χ > 0 · 集中在能垒顶部)' : 'Top Bottleneck Growth Steps (χ > 0)'}
                </div>
                {topControls.pos.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 text-xs">
                    <span className="w-40 shrink-0 truncate font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                      {item.label}
                    </span>
                    <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-sky-600 dark:bg-sky-400"
                        style={{ width: `${Math.min(100, (item.chi / maxAbsChi) * 100)}%` }}
                      />
                    </div>
                    <span className="w-14 text-right font-mono-tech text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                      +{(item.chi * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'zh' ? '接地清扫负控制项 (χ_loss < 0 · 过垒后主导斜率膨胀)' : 'Scavenging Loss Controls (χ_loss < 0)'}
                </div>
                {topControls.neg.length === 0 ? (
                  <div className="rounded-xl bg-black/[0.03] p-3 text-xs text-slate-500 dark:bg-white/[0.04] dark:text-slate-400">
                    {lang === 'zh'
                      ? '当前损耗非常小或已关闭（s₀ = 0），全部 χ_loss ≈ 0。试着提高 s₀ 到 10⁻³ 或 10⁻² s⁻¹ 观察负控制项！'
                      : 'Negligible or zero losses in current state. Raise s₀ to 10⁻³ or 10⁻² s⁻¹ to reveal post-barrier negative χ_loss!'}
                  </div>
                ) : (
                  topControls.neg.map((item) => (
                    <div key={item.id} className="flex items-center gap-2 text-xs">
                      <span className="w-32 shrink-0 truncate font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                        {item.label}
                      </span>
                      <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-rose-500"
                          style={{ width: `${Math.min(100, (Math.abs(item.chi) / maxAbsChi) * 100)}%` }}
                        />
                      </div>
                      <span className="w-14 text-right font-mono-tech text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                        {(item.chi * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Fig. 5(a) & Fig. 5(b) live SVG charts */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Fig. 5(a) */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-slate-950/35">
              <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh'
                  ? 'Fig. 5(a) 临界团簇分子数随 CA 的变化 (278 K, CB = 10⁸ cm⁻³)'
                  : 'Fig. 5(a) Critical Size vs Acid Concentration (278 K, CB = 10⁸ cm⁻³)'}
              </div>
              <svg viewBox="0 0 460 250" className="w-full select-none" role="img" aria-label="Critical size vs CA with and without losses">
                {[0, 3, 6, 9, 12].map((yVal) => {
                  const y = 18 + ((12 - yVal) / 12) * 190
                  return (
                    <g key={yVal}>
                      <line x1={42} x2={440} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.1} />
                      <text x={36} y={y + 4} textAnchor="end" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                        {yVal}
                      </text>
                    </g>
                  )
                })}
                {[4, 6, 8, 10].map((lx) => {
                  const x = 42 + ((lx - 4) / 7) * 398
                  return (
                    <text key={lx} x={x} y={224} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                      10^{lx}
                    </text>
                  )
                })}
                <line x1={42} x2={42} y1={18} y2={208} stroke="currentColor" strokeOpacity={0.35} />
                <line x1={42} x2={440} y1={208} y2={208} stroke="currentColor" strokeOpacity={0.35} />

                {(['thermo2nStar', 'lossFree', 's1e4', 's1e3', 's1e2'] as const).map((key, idx) => {
                  const colors = ['#e11d48', '#0284c7', '#0d9488', '#d97706', '#64748b']
                  const dashes = [undefined, undefined, '5 3', '3 3', '2 2']
                  const pts = fig5a
                    .map((p) => {
                      const x = 42 + ((p.logCA - 4) / 7) * 398
                      const y = 18 + ((12 - Math.min(12, Math.max(0, p[key]))) / 12) * 190
                      return `${x.toFixed(1)},${y.toFixed(1)}`
                    })
                    .join(' ')
                  return (
                    <polyline
                      key={key}
                      fill="none"
                      stroke={colors[idx]}
                      strokeWidth={idx < 2 ? 2.3 : 1.7}
                      strokeDasharray={dashes[idx]}
                      points={pts}
                    />
                  )
                })}
                <text x={240} y={242} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                  CA (cm⁻³)
                </text>
              </svg>
              <div className="mt-1 flex flex-wrap gap-3 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                <span className="text-rose-600">■ 2n* (thermo)</span>
                <span className="text-sky-600">■ s₀=0 (a*+b*)</span>
                <span className="text-teal-600">┈ s₀=10⁻⁴</span>
                <span className="text-amber-600">┈ s₀=10⁻³</span>
                <span className="text-slate-500">┈ s₀=10⁻² s⁻¹</span>
              </div>
            </div>

            {/* Fig. 5(b) */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-slate-950/35">
              <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh'
                  ? 'Fig. 5(b) 损失率 s₀ 导致的表观斜率尺寸膨胀 vs Eq. (9)'
                  : 'Fig. 5(b) Apparent Size vs Loss Rate s₀: Exact vs Eq. (9)'}
              </div>
              <svg viewBox="0 0 460 250" className="w-full select-none" role="img" aria-label="Nucleation theorem size vs loss rate s0">
                {[3, 6, 9, 12].map((yVal) => {
                  const y = 18 + ((12 - yVal) / 10) * 190
                  return (
                    <g key={yVal}>
                      <line x1={42} x2={440} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.1} />
                      <text x={36} y={y + 4} textAnchor="end" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                        {yVal}
                      </text>
                    </g>
                  )
                })}
                {[-5, -4, -3, -2, -1].map((ls) => {
                  const x = 42 + ((ls + 5) / 4) * 398
                  return (
                    <text key={ls} x={x} y={224} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                      10^{ls}
                    </text>
                  )
                })}
                <line x1={42} x2={42} y1={18} y2={208} stroke="currentColor" strokeOpacity={0.35} />
                <line x1={42} x2={440} y1={208} y2={208} stroke="currentColor" strokeOpacity={0.35} />

                {(
                  [
                    { key: 'exactCA6', color: '#0284c7', dash: undefined },
                    { key: 'approxCA6', color: '#0284c7', dash: '5 4' },
                    { key: 'exactCA9', color: '#d97706', dash: undefined },
                    { key: 'approxCA9', color: '#d97706', dash: '5 4' },
                  ] as const
                ).map((cfg) => {
                  const pts = fig5b
                    .map((p) => {
                      const x = 42 + ((p.logS0 + 5) / 4) * 398
                      const y = 18 + ((12 - Math.min(12, Math.max(2, p[cfg.key]))) / 10) * 190
                      return `${x.toFixed(1)},${y.toFixed(1)}`
                    })
                    .join(' ')
                  return (
                    <polyline
                      key={cfg.key}
                      fill="none"
                      stroke={cfg.color}
                      strokeWidth={cfg.dash ? 1.8 : 2.5}
                      strokeDasharray={cfg.dash}
                      points={pts}
                    />
                  )
                })}

                <text x={240} y={242} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                  loss rate s₀ (s⁻¹)
                </text>
              </svg>
              <div className="mt-1 flex flex-wrap gap-3 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                <span className="text-sky-600">■ CA=10⁶ exact</span>
                <span className="text-amber-600">■ CA=10⁹ exact</span>
                <span>┈ Eq. (9): a₀*+b₀*+ln(J*/J)</span>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
