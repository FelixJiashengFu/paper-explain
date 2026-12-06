import { GlassButtonGroup, GlassButtonGroupItem, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/papers'
import { TEMPERATURES_K, type TempIndex } from '../data/thermochemistry'
import type { CircuitSolution, SolverParams } from '../engine/nucleationSolver'
import { formatSci } from '../utils/format'

export interface LiveSimulatorDeckProps {
  lang: Lang
  isDark: boolean
  params: SolverParams
  solution: CircuitSolution
  onChangeParams: (patch: Partial<SolverParams>) => void
}

export function LiveSimulatorDeck({
  lang,
  isDark,
  params,
  solution,
  onChangeParams,
}: LiveSimulatorDeckProps) {
  const logCA = Math.log10(params.CA)
  const logCB = Math.log10(params.CB)
  const logS0 = params.s0 > 0 ? Math.log10(params.s0) : -3

  // Build acid-first route for Fig. 3(c): (1,1), (2,1), (2,2), (3,2), ..., (9,9)
  const acidRoute = []
  for (let n = 1; n <= 9; n++) {
    acidRoute.push(solution.clusterById[`(${n},${n})`])
    if (n < 9) acidRoute.push(solution.clusterById[`(${n + 1},${n})`])
  }

  const twoNStar = 2 * solution.nStar
  const xMin = 2 - twoNStar
  const xMax = 18 - twoNStar
  const allC = acidRoute.flatMap((c) => [c.Ceq, Math.max(1e-30, c.C)])
  const logCMin = Math.max(-12, Math.floor(Math.min(...allC.map((v) => Math.log10(Math.max(1e-30, v)))) - 0.5))
  const logCMax = Math.min(18, Math.ceil(Math.max(...allC.map((v) => Math.log10(Math.max(1e-30, v)))) + 0.5))

  const svgW = 540
  const svgH = 270
  const padL = 54
  const padR = 20
  const padT = 20
  const padB = 40
  const pW = svgW - padL - padR
  const pH = svgH - padT - padB
  const xMap = (dx: number) => padL + ((dx - xMin) / Math.max(1, xMax - xMin)) * pW
  const yMap = (logV: number) => padT + ((logCMax - logV) / Math.max(1, logCMax - logCMin)) * pH

  const eqPoints = acidRoute
    .map((c) => `${xMap(c.a + c.b - twoNStar).toFixed(1)},${yMap(Math.max(logCMin, Math.log10(Math.max(1e-30, c.Ceq)))).toFixed(1)}`)
    .join(' ')
  const ssPoints = acidRoute
    .map((c) => `${xMap(c.a + c.b - twoNStar).toFixed(1)},${yMap(Math.max(logCMin, Math.log10(Math.max(1e-30, c.C)))).toFixed(1)}`)
    .join(' ')

  return (
    <section id="sec-simulator" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.58 : 0.78} className="rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          {/* Header & Presets */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                {lang === 'zh' ? '模块 04 · 实时电路成核实验台 (Table S1 全量实算)' : 'Module 04 · Live Binary Nucleation Simulator (Table S1)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '调节浓度、温度、非谐与清扫损失，观察稳态浓度偏离与逃逸概率'
                  : 'Tune Concentrations, Temperature, Anharmonicity & Losses in Real Time'}
              </h2>
            </div>

            <GlassButtonGroup
              aria-label="Simulation presets"
              size="sm"
              material="clear"
            >
              <GlassButtonGroupItem
                onClick={() =>
                  onChangeParams({ tempIndex: 3, CA: 1e7, CB: 1e8, s0: 1e-3, eta: 3, anharmonic: true })
                }
              >
                {lang === 'zh' ? 'Fig. 3c 基准 (278 K)' : 'Fig. 3c Base (278 K)'}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                onClick={() =>
                  onChangeParams({ tempIndex: 0, CA: 1e6, CB: 1e8, s0: 1e-4, eta: 3, anharmonic: true })
                }
              >
                {lang === 'zh' ? '上对流层 (208 K)' : 'Upper Trop. (208 K)'}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                onClick={() =>
                  onChangeParams({ tempIndex: 4, CA: 1e8, CB: 1e8, s0: 1e-3, eta: 3, anharmonic: true })
                }
              >
                {lang === 'zh' ? '室温 CLOUD (292 K)' : 'CLOUD 292 K'}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                onClick={() =>
                  onChangeParams({ tempIndex: 3, CA: 1e6, CB: 1e8, s0: 1e-2, eta: 1, anharmonic: true })
                }
              >
                {lang === 'zh' ? '强清扫 s₀=10⁻²' : 'High Loss s₀=10⁻²'}
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>

          {/* Temperature Tabs + Switches */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/8 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                {lang === 'zh' ? 'CLOUD 标称温度 T (Table S1)' : 'CLOUD Nominal Temperature T (Table S1)'}
              </span>
              <GlassTabs<string>
                aria-label="Temperature selector"
                size="sm"
                value={String(params.tempIndex)}
                onValueChange={(v) => onChangeParams({ tempIndex: Number(v) as TempIndex })}
                options={TEMPERATURES_K.map((t, idx) => ({
                  value: String(idx),
                  label: `${t} K`,
                }))}
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <Switch
                size="sm"
                theme={isDark ? 'dark' : 'light'}
                color="#0284c7"
                checked={params.anharmonic}
                onChange={(v) => onChangeParams({ anharmonic: v })}
                label={lang === 'zh' ? '非谐修正' : 'Anharmonic'}
              />
              <Switch
                size="sm"
                theme={isDark ? 'dark' : 'light'}
                color="#d97706"
                checked={params.s0 > 0}
                onChange={(v) => onChangeParams({ s0: v ? 1e-3 : 0 })}
                label={lang === 'zh' ? '清扫损失' : 'Losses'}
              />
            </div>
          </div>

          {/* RangeSliders */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {lang === 'zh' ? '硫酸单体浓度 CA' : 'Sulfuric Acid CA'}
                </span>
                <span className="font-mono-tech font-semibold text-sky-700 dark:text-sky-300">
                  10^{logCA.toFixed(1)} cm⁻³
                </span>
              </div>
              <RangeSlider
                aria-label="Log10 sulfuric acid concentration"
                label=""
                showValue={false}
                size="sm"
                theme={isDark ? 'dark' : 'light'}
                color="#0284c7"
                min={5}
                max={10}
                step={0.1}
                value={Number(logCA.toFixed(1))}
                onChange={(v) => onChangeParams({ CA: Math.pow(10, v) })}
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {lang === 'zh' ? '氨气单体浓度 CB' : 'Ammonia CB'}
                </span>
                <span className="font-mono-tech font-semibold text-teal-700 dark:text-teal-300">
                  10^{logCB.toFixed(1)} cm⁻³
                </span>
              </div>
              <RangeSlider
                aria-label="Log10 ammonia concentration"
                label=""
                showValue={false}
                size="sm"
                theme={isDark ? 'dark' : 'light'}
                color="#0d9488"
                min={5}
                max={11}
                step={0.1}
                value={Number(logCB.toFixed(1))}
                onChange={(v) => onChangeParams({ CB: Math.pow(10, v) })}
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {lang === 'zh' ? '清扫损失率 s₀' : 'Loss Rate s₀'}
                </span>
                <span className="font-mono-tech font-semibold text-amber-700 dark:text-amber-300">
                  {params.s0 === 0 ? '0 (off)' : `10^${logS0.toFixed(1)} s⁻¹`}
                </span>
              </div>
              <RangeSlider
                aria-label="Log10 scavenging loss rate s0"
                label=""
                showValue={false}
                size="sm"
                theme={isDark ? 'dark' : 'light'}
                color="#d97706"
                min={-5}
                max={-1}
                step={0.25}
                value={Number(logS0.toFixed(2))}
                onChange={(v) => onChangeParams({ s0: Math.pow(10, v) })}
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  {lang === 'zh' ? '碰撞增强因子 η' : 'Collision Factor η'}
                </span>
                <span className="font-mono-tech font-semibold text-slate-800 dark:text-slate-200">
                  η = {params.eta.toFixed(1)}
                </span>
              </div>
              <RangeSlider
                aria-label="Collision enhancement factor eta"
                label=""
                showValue={false}
                size="sm"
                theme={isDark ? 'dark' : 'light'}
                color="#475569"
                min={1}
                max={4}
                step={0.5}
                value={params.eta}
                onChange={(v) => onChangeParams({ eta: v })}
              />
            </div>
          </div>

          {/* Live Readout KPI Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {[
              { k: 'J (outgrowth)', v: `${formatSci(solution.J, 2)}`, unit: 'cm⁻³s⁻¹', accent: 'text-sky-700 dark:text-sky-300' },
              { k: 'J* (barrier)', v: `${formatSci(solution.Jstar, 2)}`, unit: 'cm⁻³s⁻¹', accent: 'text-amber-700 dark:text-amber-300' },
              { k: 'Psurv = J/J*', v: `${(solution.Psurv * 100).toFixed(1)}%`, unit: `ln=${Math.log(Math.max(1, solution.Jstar / solution.J)).toFixed(2)}`, accent: 'text-teal-700 dark:text-teal-300' },
              { k: 'Thermo (n*,n*)', v: `(${solution.nStar},${solution.nStar})`, unit: `${twoNStar} mol.`, accent: 'text-slate-900 dark:text-white' },
              { k: 'Barrier W*', v: `${solution.Wstar_kT.toFixed(1)}`, unit: 'kBT', accent: 'text-slate-900 dark:text-white' },
              { k: 'Kinetic a*+b*', v: `${(solution.aStar + solution.bStar).toFixed(2)}`, unit: `a*=${solution.aStar.toFixed(1)}, b*=${solution.bStar.toFixed(1)}`, accent: 'text-slate-900 dark:text-white' },
              { k: 'NT Slope Size', v: `${solution.ntSlopeSize.toFixed(2)}`, unit: `Eq.9=${solution.eq9ApproxSize.toFixed(2)}`, accent: 'text-rose-700 dark:text-rose-300' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-black/8 bg-white/50 px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{item.k}</div>
                <div className={`font-mono-tech text-base font-semibold ${item.accent}`}>{item.v}</div>
                <div className="font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">{item.unit}</div>
              </div>
            ))}
          </div>

          {/* Live Charts: Fig. 3(c) + Potential & Current Decay */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Fig. 3(c) Concentration profile */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-slate-950/35">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'zh' ? 'Fig. 3(c) 沿先酸路径的平衡态 vs 稳态团簇浓度' : 'Fig. 3(c) Equilibrium Ceq vs Steady State φCeq (Acid-First Route)'}
                </span>
                <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  x = a + b − 2n*
                </span>
              </div>
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full select-none" role="img" aria-label="Cluster concentrations Ceq and steady-state phi Ceq">
                {/* Barrier line at 0 */}
                <line
                  x1={xMap(0)}
                  x2={xMap(0)}
                  y1={padT}
                  y2={svgH - padB}
                  stroke="#0d9488"
                  strokeOpacity={0.45}
                  strokeDasharray="4 3"
                />
                <text x={xMap(0) + 4} y={padT + 12} className="fill-teal-700 font-mono-tech text-[10px] dark:fill-teal-300">
                  barrier (0)
                </text>

                {/* Y ticks */}
                {Array.from({ length: 6 }, (_, i) => Math.round(logCMin + (i / 5) * (logCMax - logCMin))).map((lv) => (
                  <g key={lv}>
                    <line x1={padL} x2={svgW - padR} y1={yMap(lv)} y2={yMap(lv)} stroke="currentColor" strokeOpacity={0.1} />
                    <text x={padL - 6} y={yMap(lv) + 4} textAnchor="end" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                      10^{lv}
                    </text>
                  </g>
                ))}

                {/* Axes */}
                <line x1={padL} x2={padL} y1={padT} y2={svgH - padB} stroke="currentColor" strokeOpacity={0.35} />
                <line x1={padL} x2={svgW - padR} y1={svgH - padB} y2={svgH - padB} stroke="currentColor" strokeOpacity={0.35} />

                <text x={padL + pW / 2} y={svgH - 8} textAnchor="middle" className="fill-slate-700 font-mono-tech text-[11px] dark:fill-slate-300">
                  a + b − 2n*
                </text>

                <polyline fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 4" points={eqPoints} />
                <polyline fill="none" stroke="#0284c7" strokeWidth="2.6" points={ssPoints} />

                {acidRoute.map((c) => {
                  const cx = xMap(c.a + c.b - twoNStar)
                  const cy = yMap(Math.max(logCMin, Math.log10(Math.max(1e-30, c.C))))
                  const isDiag = c.a === c.b
                  return (
                    <circle
                      key={c.id}
                      cx={cx}
                      cy={cy}
                      r={isDiag ? 4.5 : 2.8}
                      fill={isDiag ? '#0284c7' : '#d97706'}
                      stroke="#ffffff"
                      strokeWidth="1"
                    />
                  )
                })}
              </svg>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                <span>
                  {lang === 'zh'
                    ? '灰色虚线: 平衡分布 Ceq · 蓝色实线: 稳态 φCeq（圆点为对角团簇 (n,n)）'
                    : 'Dashed: Equilibrium Ceq · Solid blue: Steady-state φCeq (circles = diagonal (n,n))'}
                </span>
              </div>
            </div>

            {/* Right Plot: Potential phi(n,n) & Post-barrier survival In/In* */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-slate-950/35">
              <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh' ? '梯形电势 φ(n,n) 与过垒后存活通量 In/Iₙ*' : 'Ladder Potential φ(n,n) & Post-Barrier Survival'}
              </div>
              <svg viewBox="0 0 380 270" className="w-full select-none" role="img" aria-label="Potential phi and post-barrier current survival along diagonal clusters">
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const y = 20 + (1 - t) * 210
                  return (
                    <g key={t}>
                      <line x1={42} x2={360} y1={y} y2={y} stroke="currentColor" strokeOpacity={t === 0.5 ? 0.35 : 0.1} strokeDasharray={t === 0.5 ? '3 3' : undefined} />
                      <text x={36} y={y + 4} textAnchor="end" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                        {t.toFixed(2)}
                      </text>
                    </g>
                  )
                })}
                <line x1={42} x2={42} y1={20} y2={230} stroke="currentColor" strokeOpacity={0.35} />
                <line x1={42} x2={360} y1={230} y2={230} stroke="currentColor" strokeOpacity={0.35} />

                <polyline
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  points={[1, 2, 3, 4, 5, 6, 7, 8, 9]
                    .map((n) => {
                      const x = 42 + ((n - 1) / 8) * 318
                      const y = 20 + (1 - solution.clusterById[`(${n},${n})`].phi) * 210
                      return `${x.toFixed(1)},${y.toFixed(1)}`
                    })
                    .join(' ')}
                />
                {(() => {
                  const refFlux = solution.InList[solution.nStar] || solution.Jstar || 1
                  const postNs = Array.from(
                    { length: 9 - solution.nStar + 1 },
                    (_, i) => solution.nStar + i,
                  )
                  const pts = postNs
                    .map((n) => {
                      const x = 42 + ((n - 1) / 8) * 318
                      const ratio = refFlux > 0 ? Math.min(1, solution.InList[n] / refFlux) : 1
                      const y = 20 + (1 - ratio) * 210
                      return `${x.toFixed(1)},${y.toFixed(1)}`
                    })
                    .join(' ')
                  return (
                    <polyline
                      fill="none"
                      stroke="#d97706"
                      strokeWidth="2.4"
                      strokeDasharray="5 3"
                      points={pts}
                    />
                  )
                })()}

                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                  const x = 42 + ((n - 1) / 8) * 318
                  const phi = solution.clusterById[`(${n},${n})`].phi
                  const refFlux = solution.InList[solution.nStar] || solution.Jstar || 1
                  const survY =
                    n >= solution.nStar
                      ? 20 + (1 - Math.min(1, solution.InList[n] / refFlux)) * 210
                      : null
                  return (
                    <g key={n}>
                      <circle cx={x} cy={20 + (1 - phi) * 210} r={n === solution.nStar ? 5 : 3.5} fill={n === solution.nStar ? '#0d9488' : '#0284c7'} />
                      {survY !== null && <circle cx={x} cy={survY} r={3.2} fill="#d97706" />}
                      <text x={x} y={248} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                        {n}
                      </text>
                    </g>
                  )
                })}
                <text x={200} y={264} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                  pair count n
                </text>
              </svg>
              <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? `蓝线 φ(n,n): 逃逸概率（临界垒顶 n*=${solution.nStar} 处 φ ≈ 0.5）；橙虚线 In/Iₙ*: 过垒后到 n=9 的净存活比例（末端 ≈ ${(solution.Psurv * 100).toFixed(1)}%）。`
                  : `Blue φ(n,n): escape probability (≈0.5 at n*=${solution.nStar}); Amber dashed: post-barrier survival In/Iₙ* down to n=9 (≈${(solution.Psurv * 100).toFixed(1)}%).`}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
