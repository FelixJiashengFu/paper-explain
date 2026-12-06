import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { solveNucleationCircuit, type CircuitSolution, type SolverParams } from '../engine/nucleationSolver'

type Fig1Tab = 'w-vs-dg' | 'anharm-vs-harm'

export interface WorkOfFormationLabProps {
  lang: Lang
  isDark: boolean
  params: SolverParams
  solution: CircuitSolution
  onToggleAnharmonic: (next: boolean) => void
}

export function WorkOfFormationLab({
  lang,
  isDark,
  params,
  solution,
  onToggleAnharmonic,
}: WorkOfFormationLabProps) {
  const [tab, setTab] = useState<Fig1Tab>('anharm-vs-harm')
  const [hoverN, setHoverN] = useState<number | null>(null)

  const bothSolutions = useMemo(() => {
    const anharm = params.anharmonic
      ? solution
      : solveNucleationCircuit({ ...params, anharmonic: true })
    const harm = !params.anharmonic
      ? solution
      : solveNucleationCircuit({ ...params, anharmonic: false })
    return { anharm, harm }
  }, [params, solution])

  const diagPoints = useMemo(() => {
    const rows = []
    for (let n = 1; n <= 9; n++) {
      const id = `(${n},${n})`
      const aNode = bothSolutions.anharm.clusterById[id]
      const hNode = bothSolutions.harm.clusterById[id]
      rows.push({
        n,
        W_anharm: aNode.W_kT,
        dG_anharm: aNode.dG_kT,
        W_harm: hNode.W_kT,
      })
    }
    return rows
  }, [bothSolutions])

  const allY = diagPoints.flatMap((p) =>
    tab === 'w-vs-dg' ? [p.W_anharm, p.dG_anharm] : [p.W_anharm, p.W_harm],
  )
  const yMin = Math.floor(Math.min(...allY, -25) / 10) * 10
  const yMax = Math.ceil(Math.max(...allY, 45) / 10) * 10

  const svgW = 560
  const svgH = 310
  const padL = 52
  const padR = 24
  const padT = 22
  const padB = 44
  const plotW = svgW - padL - padR
  const plotH = svgH - padT - padB
  const xOf = (n: number) => padL + ((n - 1) / 8) * plotW
  const yOf = (v: number) => padT + ((yMax - v) / (yMax - yMin)) * plotH

  const polyline = (vals: number[]) =>
    vals.map((v, i) => `${xOf(i + 1).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ')

  const activePoint = hoverN !== null ? diagPoints[hoverN - 1] : diagPoints[solution.nStar - 1]

  return (
    <section id="sec-thermo" className="scroll-mt-24">
      <GlassCard blur={5} tint={isDark ? 0.56 : 0.76} className="rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                {lang === 'zh' ? '模块 02 · 热力学与自洽形成功' : 'Module 02 · Thermochemistry & Self-Consistent Work'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '为什么 ΔG 不是形成功，非谐修正如何把能垒拉低 9 kBT？'
                  : 'Why ΔG Is Not the Work of Formation—and How Anharmonicity Lowers the Barrier'}
              </h2>
            </div>

            <Switch
              size="md"
              theme={isDark ? 'dark' : 'light'}
              color="#0284c7"
              checked={params.anharmonic}
              onChange={onToggleAnharmonic}
              label={lang === 'zh' ? '非谐配分函数修正' : 'Anharmonic Correction'}
              description={
                lang === 'zh'
                  ? '−(3/2)(a+b−1) kBT（每分子间模式 kB/4）'
                  : '−(3/2)(a+b−1) kBT (kB/4 per mode)'
              }
            />
          </div>

          {/* Theory derivation cards + Live Interactive Fig. 1 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Equations & Physics Prose */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{lang === 'zh' ? 'Eq. (1) 自洽二元形成功 W' : 'Eq. (1) Self-Consistent Work W'}</span>
                  <span className="font-mono-tech text-[11px] text-sky-700 dark:text-sky-300">
                    W(1,0) = W(0,1) = 0
                  </span>
                </div>
                <MathFormula
                  display
                  tex={String.raw`\frac{W_{(a,b)}}{k_{\mathrm{B}}T} = \frac{\Delta G^{\circ}_{(a,b)}}{k_{\mathrm{B}}T} - \frac{a+b-1}{a+b}\ln\!\left[\left(\frac{C_{\mathrm{A}}}{C^{\circ}}\right)^a\left(\frac{C_{\mathrm{B}}}{C^{\circ}}\right)^b\right]`}
                />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? 'Wilemski & Wyslouzil / Halonen 自洽定义：采用组分加权几何平均单体浓度作归一化，保证单体处的形成功严格为零，同时满足质量作用定律。'
                    : 'Using the composition-weighted geometric mean of monomer concentrations ensures W vanishes for monomers while strictly obeying the law of mass action.'}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {lang === 'zh'
                    ? 'Eq. (2) & (3) 平衡浓度与标准气相自由能 ΔG'
                    : 'Eq. (2) & (3) Equilibrium Concentration & ΔG'}
                </div>
                <MathFormula
                  display
                  tex={String.raw`C_{(a,b)}^{\mathrm{eq}} = C_{\mathrm{A}}^{\frac{a}{a+b}} C_{\mathrm{B}}^{\frac{b}{a+b}} \exp\!\left(-\frac{W_{(a,b)}}{k_{\mathrm{B}}T}\right)`}
                />
                <MathFormula
                  display
                  tex={String.raw`\frac{\Delta G_{(a,b)}}{k_{\mathrm{B}}T} = \frac{\Delta G^{\circ}_{(a,b)}}{k_{\mathrm{B}}T} - \ln\!\left[\left(\frac{C_{\mathrm{A}}}{C^{\circ}}\right)^a\left(\frac{C_{\mathrm{B}}}{C^{\circ}}\right)^b\right]`}
                />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '分子团簇共有 6(a+b−1) 个弱分子间振动模式，当构象势垒低于 ~2 kBT 时，非谐配分函数为每个模式额外贡献熵 kB/4，总计 ΔG° 下降 (3/2)(a+b−1)kBT。在 278 K 标准条件（CA=10⁷, CB=10⁸ cm⁻³）下，能垒从谐振的 33 kBT 降至 24 kBT，临界团簇从 (4,4) 缩为 (3,3)。'
                    : 'A cluster has 6(a+b−1) intermolecular modes; each adds kB/4 of anharmonic entropy, lowering ΔG° by (3/2)(a+b−1)kBT. At 278 K (CA=10⁷, CB=10⁸ cm⁻³), the barrier drops from 33 to 24 kBT and the critical cluster shifts from (4,4) to (3,3).'}
                </p>
              </div>
            </div>

            {/* Interactive Fig. 1 SVG Chart */}
            <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-slate-950/35">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <GlassTabs<Fig1Tab>
                  aria-label="Figure 1 comparison mode"
                  size="sm"
                  value={tab}
                  onValueChange={setTab}
                  options={[
                    { value: 'anharm-vs-harm', label: lang === 'zh' ? 'Fig. 1(b) 非谐 vs 谐振' : 'Fig. 1(b) Anharm vs Harm' },
                    { value: 'w-vs-dg', label: lang === 'zh' ? 'Fig. 1(a) W vs ΔG' : 'Fig. 1(a) W vs ΔG' },
                  ]}
                />

                <div className="font-mono-tech text-xs text-slate-600 dark:text-slate-300">
                  T = {solution.T} K · n* = ({solution.nStar},{solution.nStar}) · W* ={' '}
                  {solution.Wstar_kT.toFixed(1)} kBT
                </div>
              </div>

              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full overflow-visible select-none"
                role="img"
                aria-label="Free energy and work of formation along diagonal clusters (n,n)"
              >
                {/* Gridlines */}
                {[-20, 0, 20, 40, 60].map((tick) => {
                  if (tick < yMin || tick > yMax) return null
                  const y = yOf(tick)
                  return (
                    <g key={tick}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke={tick === 0 ? 'currentColor' : 'currentColor'}
                        strokeOpacity={tick === 0 ? 0.35 : 0.1}
                        strokeDasharray={tick === 0 ? '4 3' : undefined}
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-600 font-mono-tech text-[11px] dark:fill-slate-400"
                      >
                        {tick}
                      </text>
                    </g>
                  )
                })}

                {/* Axes */}
                <line x1={padL} x2={padL} y1={padT} y2={svgH - padB} stroke="currentColor" strokeOpacity={0.35} />
                <line
                  x1={padL}
                  x2={svgW - padR}
                  y1={svgH - padB}
                  y2={svgH - padB}
                  stroke="currentColor"
                  strokeOpacity={0.35}
                />

                {/* Y Label */}
                <text
                  x={14}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 14 ${padT + plotH / 2})`}
                  className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
                >
                  {tab === 'w-vs-dg' ? 'free energy / kBT' : 'W / kBT'}
                </text>

                {/* X ticks */}
                {diagPoints.map((p) => (
                  <g key={p.n}>
                    <line
                      x1={xOf(p.n)}
                      x2={xOf(p.n)}
                      y1={svgH - padB}
                      y2={svgH - padB + 4}
                      stroke="currentColor"
                      strokeOpacity={0.4}
                    />
                    <text
                      x={xOf(p.n)}
                      y={svgH - padB + 17}
                      textAnchor="middle"
                      className="fill-slate-600 font-mono-tech text-[11px] dark:fill-slate-400"
                    >
                      {p.n}
                    </text>
                  </g>
                ))}
                <text
                  x={padL + plotW / 2}
                  y={svgH - 8}
                  textAnchor="middle"
                  className="fill-slate-700 text-[11px] font-medium dark:fill-slate-300"
                >
                  {lang === 'zh' ? '对角团簇对数 n  [(n, n)]' : 'pair count n  [(n, n)]'}
                </text>

                {/* Curves */}
                {tab === 'w-vs-dg' ? (
                  <>
                    <polyline
                      fill="none"
                      stroke="#d97706"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      points={polyline(diagPoints.map((p) => p.dG_anharm))}
                    />
                    <polyline
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth="2.75"
                      points={polyline(diagPoints.map((p) => p.W_anharm))}
                    />
                  </>
                ) : (
                  <>
                    <polyline
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="2.2"
                      strokeDasharray="5 4"
                      points={polyline(diagPoints.map((p) => p.W_harm))}
                    />
                    <polyline
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth="2.75"
                      points={polyline(diagPoints.map((p) => p.W_anharm))}
                    />
                  </>
                )}

                {/* Highlight critical cluster n* */}
                <line
                  x1={xOf(solution.nStar)}
                  x2={xOf(solution.nStar)}
                  y1={padT}
                  y2={svgH - padB}
                  stroke="#0d9488"
                  strokeOpacity={0.45}
                  strokeDasharray="3 3"
                />

                {/* Data Points & Hit Targets */}
                {diagPoints.map((p) => {
                  const yPrimary = p.W_anharm
                  const ySecondary = tab === 'w-vs-dg' ? p.dG_anharm : p.W_harm
                  const isCrit = p.n === solution.nStar
                  return (
                    <g
                      key={p.n}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoverN(p.n)}
                      onMouseLeave={() => setHoverN(null)}
                    >
                      <rect
                        x={xOf(p.n) - 18}
                        y={padT}
                        width={36}
                        height={plotH}
                        fill="transparent"
                      />
                      <circle
                        cx={xOf(p.n)}
                        cy={yOf(ySecondary)}
                        r={hoverN === p.n ? 5 : 4}
                        fill={tab === 'w-vs-dg' ? '#d97706' : '#94a3b8'}
                      />
                      <circle
                        cx={xOf(p.n)}
                        cy={yOf(yPrimary)}
                        r={isCrit || hoverN === p.n ? 6 : 4.5}
                        fill={isCrit ? '#0d9488' : '#0284c7'}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </g>
                  )
                })}
              </svg>

              {/* Legend & Active Readout */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-black/[0.035] px-3.5 py-2 text-xs dark:bg-white/[0.04]">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                    <span className="size-2.5 rounded-full bg-sky-600" />
                    W (anharm.)
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                    <span
                      className={`size-2.5 rounded-full ${
                        tab === 'w-vs-dg' ? 'bg-amber-600' : 'bg-slate-400'
                      }`}
                    />
                    {tab === 'w-vs-dg' ? 'ΔG (anharm.)' : 'W (harmonic)'}
                  </span>
                </div>

                {activePoint && (
                  <div className="font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                    ({activePoint.n},{activePoint.n}): W_anh = {activePoint.W_anharm.toFixed(1)} · W_harm ={' '}
                    {activePoint.W_harm.toFixed(1)} · ΔG = {activePoint.dG_anharm.toFixed(1)} kBT
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
