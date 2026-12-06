import { useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import type { CircuitSolution, SolverParams } from '../engine/nucleationSolver'
import { formatSci } from '../utils/format'

type CircuitViewMode = 'cluster-mesh' | 'resistor-mesh' | 'y-delta-ladder'

export interface ResistorCircuitExplorerProps {
  lang: Lang
  isDark: boolean
  params: SolverParams
  solution: CircuitSolution
  onToggleLosses: (enabled: boolean) => void
}

function phiColor(phi: number, isDark: boolean): string {
  // 1.0 -> bright sky blue; 0.5 -> amber barrier; 0.0 -> muted teal/slate
  if (phi > 0.72) return isDark ? '#38bdf8' : '#0284c7'
  if (phi > 0.28) return isDark ? '#fbbf24' : '#d97706'
  return isDark ? '#2dd4bf' : '#0f766e'
}

export function ResistorCircuitExplorer({
  lang,
  isDark,
  params,
  solution,
  onToggleLosses,
}: ResistorCircuitExplorerProps) {
  const [viewMode, setViewMode] = useState<CircuitViewMode>('resistor-mesh')
  const [diamondIdx, setDiamondIdx] = useState<number>(3) // 1..8 (default 3 around critical cluster)
  const [selectedClusterId, setSelectedClusterId] = useState<string>('(3,3)')

  const lossesOn = params.s0 > 0
  const safeDiamond = Math.min(8, Math.max(1, diamondIdx))
  const d = solution.diamonds[safeDiamond - 1]
  const inspectedNode =
    solution.clusterById[selectedClusterId] ?? solution.clusterById[`(${solution.nStar},${solution.nStar})`]

  // Shown window of 3 consecutive diamonds around diamondIdx (or clipped to 1..6)
  const startN = Math.min(6, Math.max(1, safeDiamond - 1))

  return (
    <section id="sec-circuit" className="scroll-mt-24">
      <GlassCard blur={5} tint={isDark ? 0.56 : 0.76} className="rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                {lang === 'zh' ? '模块 03 · Becker–Döring 电路映射与星-三角化简' : 'Module 03 · Resistor Circuit Mapping & Y–Δ Collapse'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '从生灭方程到基尔霍夫电路：含清扫损失的精确闭式解'
                  : 'From Birth–Death Kinetics to Kirchhoff’s Laws: Exact Closed Form with Losses'}
              </h2>
            </div>

            <Switch
              size="md"
              theme={isDark ? 'dark' : 'light'}
              color="#d97706"
              checked={lossesOn}
              onChange={onToggleLosses}
              label={lang === 'zh' ? '支路清扫损失 Rs' : 'Scavenging Losses Rs'}
              description={
                lossesOn
                  ? `s₀ = ${params.s0.toExponential(0)} s⁻¹`
                  : lang === 'zh'
                    ? '无损失极限 (Rs = ∞)'
                    : 'Loss-free limit (Rs = ∞)'
              }
            />
          </div>

          {/* Equations 4 & 5 */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'zh' ? 'Eq. (4) 成核步骤的欧姆定律' : 'Eq. (4) Ohm’s Law for Each Cluster Step'}
              </div>
              <MathFormula
                display
                tex={String.raw`I_{j\to k} = \frac{\Delta\varphi_{j\to k}}{R_{j\to k}}, \quad \varphi_i = \frac{C_i}{C_i^{\mathrm{eq}}}, \quad R_{j\to k} = \frac{1}{\beta_{X,j} C_X C_j^{\mathrm{eq}}}`}
              />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '细致平衡保证净通量正比于偏离平衡度之差 Δφ = φj − φk。单体为电源（φ=1），生长出集合为接地（φ=0），稳态生灭方程等价于基尔霍夫电流定律；清扫损失 siCi = φi / Rsi 等价于节点对地并联接地电阻 Rsi = 1/(si Ceq_i)。'
                  : 'Detailed balance turns net flux into Ohm’s law with potential φi = Ci/Ceq_i. Monomers form the source (φ=1), outgrowth is ground (φ=0), and scavenging siCi = φi/Rsi acts as a shunt resistor Rsi = 1/(si Ceq_i) to ground.'}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/45 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'zh' ? 'Eq. (5) 无损失串并联菱形网络闭式解' : 'Eq. (5) Loss-Free Series-Parallel Diamond Closed Form'}
              </div>
              <MathFormula
                display
                tex={String.raw`\begin{gathered} J = \left(R_0 + \sum_{n=1}^{K-1} R_n + R_K\right)^{-1} \\[4pt] \frac{1}{R_n} = \frac{1}{R_{\mathrm{A}}(n)+R_{\mathrm{B}}(n)} + \frac{1}{R'_{\mathrm{B}}(n)+R'_{\mathrm{A}}(n)} \end{gathered}`}
              />
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '每个菱形由“先加酸 (n+1,n)”和“先加碱 (n,n+1)”两条并联支路组成；引入接地损失后，利用星-三角（Y–Δ）变换将中间体消除，仍精确化简为对角线梯形电路（Eqs. 10–13）。'
                  : 'Each diamond pairs an acid-first (n+1,n) branch and a base-first (n,n+1) branch in parallel. With ground losses, a star–triangle (Y–Δ) collapse folds every intermediate node into an exact diagonal ladder (Eqs. 10–13).'}
              </p>
            </div>
          </div>

          {/* Interactive Circuit View Mode + Diamond Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <GlassTabs<CircuitViewMode>
              aria-label="Circuit diagram view"
              size="sm"
              value={viewMode}
              onValueChange={setViewMode}
              options={[
                { value: 'cluster-mesh', label: lang === 'zh' ? 'Fig. 2(a) 分子团簇网' : 'Fig. 2(a) Cluster Mesh' },
                { value: 'resistor-mesh', label: lang === 'zh' ? 'Fig. 2(b) 等效电阻网' : 'Fig. 2(b) Resistor Mesh' },
                { value: 'y-delta-ladder', label: lang === 'zh' ? 'Fig. 6 Y-Δ 梯形化简' : 'Fig. 6 Y-Δ Ladder' },
              ]}
            />

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                {lang === 'zh' ? '焦点菱形 n:' : 'Focus diamond n:'}
              </span>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <GlassButton
                  key={n}
                  size="sm"
                  material={safeDiamond === n ? 'tinted' : 'clear'}
                  className={
                    safeDiamond === n
                      ? 'h-7 min-w-8 bg-sky-600 px-2.5 text-xs text-white'
                      : 'h-7 min-w-8 px-2.5 text-xs'
                  }
                  onClick={() => {
                    setDiamondIdx(n)
                    setSelectedClusterId(`(${n},${n})`)
                  }}
                >
                  {n}
                </GlassButton>
              ))}
            </div>
          </div>

          {/* Interactive SVG Diagram + Side Inspector */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-8 dark:border-white/10 dark:bg-slate-950/35">
              {viewMode !== 'y-delta-ladder' ? (
                <svg
                  viewBox="0 0 760 320"
                  className="w-full select-none"
                  role="img"
                  aria-label="Interactive binary cluster and resistor circuit"
                >
                  {/* Source & pair R0 */}
                  <g className="cursor-pointer" onClick={() => setSelectedClusterId('(1,1)')}>
                    <circle cx="48" cy="145" r="18" fill={isDark ? '#0284c7' : '#0369a1'} />
                    <text x="48" y="149" textAnchor="middle" className="fill-white font-mono-tech text-[11px] font-semibold">
                      φ=1
                    </text>
                    <text x="48" y="178" textAnchor="middle" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                      A + B
                    </text>
                  </g>

                  {/* R0 branch */}
                  <line x1="66" y1="145" x2="145" y2="145" stroke="currentColor" strokeOpacity={0.5} strokeWidth="2" />
                  <rect
                    x="86"
                    y="135"
                    width="38"
                    height="20"
                    rx="6"
                    fill={isDark ? '#0f172a' : '#f8fafc'}
                    stroke="#0284c7"
                    strokeWidth="1.5"
                  />
                  <text x="105" y="149" textAnchor="middle" className="fill-sky-700 font-mono-tech text-[10px] font-semibold dark:fill-sky-300">
                    R₀
                  </text>

                  {/* Diamonds window: 3 diamonds starting at startN */}
                  {[0, 1, 2].map((offset) => {
                    const n = startN + offset
                    const xLeft = 165 + offset * 170
                    const xMid = xLeft + 85
                    const xRight = xLeft + 170
                    const yMid = 145
                    const yTop = 62
                    const yBot = 228

                    const diagNode = solution.clusterById[`(${n},${n})`]
                    const acidNode = solution.clusterById[`(${n + 1},${n})`]
                    const baseNode = solution.clusterById[`(${n},${n + 1})`]
                    const isFocus = n === safeDiamond

                    return (
                      <g key={n}>
                        {/* Diamond highlight halo */}
                        {isFocus && (
                          <polygon
                            points={`${xLeft - 14},${yMid} ${xMid},${yTop - 16} ${xRight + 14},${yMid} ${xMid},${yBot + 16}`}
                            fill="#0284c7"
                            fillOpacity="0.06"
                            stroke="#0284c7"
                            strokeOpacity="0.35"
                            strokeDasharray="4 3"
                          />
                        )}

                        {/* Upper acid-first edges */}
                        <line x1={xLeft} y1={yMid} x2={xMid} y2={yTop} stroke="#d97706" strokeWidth="2" strokeOpacity="0.75" />
                        <line x1={xMid} y1={yTop} x2={xRight} y2={yMid} stroke="#0d9488" strokeWidth="2" strokeOpacity="0.75" />

                        {/* Lower base-first edges */}
                        <line x1={xLeft} y1={yMid} x2={xMid} y2={yBot} stroke="#0d9488" strokeWidth="2" strokeOpacity="0.75" />
                        <line x1={xMid} y1={yBot} x2={xRight} y2={yMid} stroke="#d97706" strokeWidth="2" strokeOpacity="0.75" />

                        {/* Edge labels */}
                        <text x={(xLeft + xMid) / 2 - 12} y={(yMid + yTop) / 2 - 6} className="fill-amber-700 font-mono-tech text-[10px] font-semibold dark:fill-amber-300">
                          {viewMode === 'cluster-mesh' ? '+A' : `RA(${n})`}
                        </text>
                        <text x={(xMid + xRight) / 2 + 8} y={(yMid + yTop) / 2 - 6} className="fill-teal-700 font-mono-tech text-[10px] font-semibold dark:fill-teal-300">
                          {viewMode === 'cluster-mesh' ? '+B' : `RB(${n})`}
                        </text>
                        <text x={(xLeft + xMid) / 2 - 14} y={(yMid + yBot) / 2 + 12} className="fill-teal-700 font-mono-tech text-[10px] font-semibold dark:fill-teal-300">
                          {viewMode === 'cluster-mesh' ? '+B' : `R'B(${n})`}
                        </text>
                        <text x={(xMid + xRight) / 2 + 8} y={(yMid + yBot) / 2 + 12} className="fill-amber-700 font-mono-tech text-[10px] font-semibold dark:fill-amber-300">
                          {viewMode === 'cluster-mesh' ? '+A' : `R'A(${n})`}
                        </text>

                        {/* Shunt ground lines when lossesOn */}
                        {lossesOn && (
                          <>
                            <line x1={xLeft} y1={yMid + 16} x2={xLeft} y2={yMid + 50} stroke="#e11d48" strokeOpacity="0.55" strokeDasharray="3 2" />
                            <text x={xLeft} y={yMid + 62} textAnchor="middle" className="fill-rose-600 font-mono-tech text-[9px] dark:fill-rose-400">
                              Rs⏚
                            </text>
                            <line x1={xMid} y1={yTop + 14} x2={xMid} y2={yTop + 36} stroke="#e11d48" strokeOpacity="0.45" strokeDasharray="3 2" />
                            <line x1={xMid} y1={yBot + 14} x2={xMid} y2={yBot + 36} stroke="#e11d48" strokeOpacity="0.45" strokeDasharray="3 2" />
                          </>
                        )}

                        {/* Diagonal Node (n,n) */}
                        <g
                          className="cursor-pointer"
                          onClick={() => {
                            setSelectedClusterId(diagNode.id)
                            setDiamondIdx(n)
                          }}
                        >
                          <circle
                            cx={xLeft}
                            cy={yMid}
                            r={selectedClusterId === diagNode.id ? 21 : 17}
                            fill={phiColor(diagNode.phi, isDark)}
                            stroke={n === solution.nStar ? '#ffffff' : 'rgba(255,255,255,0.6)'}
                            strokeWidth={n === solution.nStar ? 3 : 1.5}
                          />
                          <text x={xLeft} y={yMid + 3} textAnchor="middle" className="fill-white font-mono-tech text-[10px] font-semibold">
                            {diagNode.id}
                          </text>
                          <text x={xLeft} y={yMid - 23} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[9px] dark:fill-slate-400">
                            φ={diagNode.phi.toFixed(2)}
                          </text>
                        </g>

                        {/* Acid-rich Node (n+1, n) */}
                        <g className="cursor-pointer" onClick={() => setSelectedClusterId(acidNode.id)}>
                          <circle
                            cx={xMid}
                            cy={yTop}
                            r={selectedClusterId === acidNode.id ? 19 : 15}
                            fill={phiColor(acidNode.phi, isDark)}
                            stroke="#ffffff"
                            strokeWidth={selectedClusterId === acidNode.id ? 2.5 : 1.2}
                          />
                          <text x={xMid} y={yTop + 3} textAnchor="middle" className="fill-white font-mono-tech text-[9px] font-semibold">
                            {acidNode.id}
                          </text>
                          <text x={xMid} y={yTop - 20} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[9px] dark:fill-slate-400">
                            φ={acidNode.phi.toFixed(2)}
                          </text>
                        </g>

                        {/* Base-rich Node (n, n+1) */}
                        <g className="cursor-pointer" onClick={() => setSelectedClusterId(baseNode.id)}>
                          <circle
                            cx={xMid}
                            cy={yBot}
                            r={selectedClusterId === baseNode.id ? 19 : 15}
                            fill={phiColor(baseNode.phi, isDark)}
                            stroke="#ffffff"
                            strokeWidth={selectedClusterId === baseNode.id ? 2.5 : 1.2}
                          />
                          <text x={xMid} y={yBot + 3} textAnchor="middle" className="fill-white font-mono-tech text-[9px] font-semibold">
                            {baseNode.id}
                          </text>
                          <text x={xMid} y={yBot + 26} textAnchor="middle" className="fill-slate-600 font-mono-tech text-[9px] dark:fill-slate-400">
                            φ={baseNode.phi.toFixed(2)}
                          </text>
                        </g>
                      </g>
                    )
                  })}

                  {/* End diagonal node (startN + 3) + RK to ground */}
                  {(() => {
                    const nEnd = startN + 3
                    const endNode = solution.clusterById[`(${nEnd},${nEnd})`]
                    const xEnd = 165 + 3 * 170
                    return (
                      <g>
                        <g className="cursor-pointer" onClick={() => setSelectedClusterId(endNode.id)}>
                          <circle
                            cx={xEnd}
                            cy={145}
                            r={selectedClusterId === endNode.id ? 21 : 17}
                            fill={phiColor(endNode.phi, isDark)}
                            stroke="#ffffff"
                            strokeWidth="2"
                          />
                          <text x={xEnd} y={148} textAnchor="middle" className="fill-white font-mono-tech text-[10px] font-semibold">
                            {endNode.id}
                          </text>
                        </g>
                        <line x1={xEnd + 17} y1={145} x2={735} y2={145} stroke="currentColor" strokeOpacity={0.5} strokeWidth="2" />
                        <text x={735} y={135} textAnchor="end" className="fill-slate-600 font-mono-tech text-[10px] dark:fill-slate-400">
                          ··· → (9,9) → φ=0
                        </text>
                      </g>
                    )
                  })()}

                  {/* Legend */}
                  <text x="20" y="305" className="fill-slate-500 text-[11px] dark:fill-slate-400">
                    {lang === 'zh'
                      ? `点击任意团簇节点查看实时参数 · 白色加粗外环表示当前热力学临界团簇 (${solution.nStar},${solution.nStar})`
                      : `Click any cluster node to inspect live values · Bold rim highlights critical cluster (${solution.nStar},${solution.nStar})`}
                  </text>
                </svg>
              ) : (
                /* Fig. 6 Y-Delta Star-Triangle + Ladder diagram */
                <svg
                  viewBox="0 0 760 320"
                  className="w-full select-none"
                  role="img"
                  aria-label="Star-triangle transformation and diagonal ladder circuit"
                >
                  {/* Left: Star (Y) */}
                  <text x="155" y="26" textAnchor="middle" className="fill-slate-800 text-xs font-semibold dark:fill-slate-200">
                    {lang === 'zh' ? `Step 3a: 星形支路 (n=${safeDiamond})` : `Step 3a: Star Branch (n=${safeDiamond})`}
                  </text>
                  <line x1="60" y1="88" x2="155" y2="88" stroke="#d97706" strokeWidth="2.5" />
                  <line x1="155" y1="88" x2="250" y2="88" stroke="#0d9488" strokeWidth="2.5" />
                  <line x1="155" y1="88" x2="155" y2="150" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 3" />

                  <circle cx="60" cy="88" r="17" fill="#0284c7" />
                  <text x="60" y="92" textAnchor="middle" className="fill-white font-mono-tech text-[10px]">
                    ({safeDiamond},{safeDiamond})
                  </text>
                  <circle cx="155" cy="88" r="17" fill="#d97706" />
                  <text x="155" y="92" textAnchor="middle" className="fill-white font-mono-tech text-[9px]">
                    ({safeDiamond + 1},{safeDiamond})
                  </text>
                  <circle cx="250" cy="88" r="17" fill="#0f766e" />
                  <text x="250" y="92" textAnchor="middle" className="fill-white font-mono-tech text-[9px]">
                    ({safeDiamond + 1},{safeDiamond + 1})
                  </text>
                  <text x="108" y="76" textAnchor="middle" className="fill-amber-700 font-mono-tech text-[10px] dark:fill-amber-300">
                    RA={formatSci(d.RA, 1)}
                  </text>
                  <text x="203" y="76" textAnchor="middle" className="fill-teal-700 font-mono-tech text-[10px] dark:fill-teal-300">
                    RB={formatSci(d.RB, 1)}
                  </text>
                  <text x="155" y="166" textAnchor="middle" className="fill-rose-600 font-mono-tech text-[10px] dark:fill-rose-400">
                    Rs = {formatSci(solution.clusterById[`(${safeDiamond + 1},${safeDiamond})`].Rs_i, 1)}
                  </text>

                  {/* Equivalence arrow */}
                  <text x="335" y="94" textAnchor="middle" className="fill-sky-600 text-2xl font-bold dark:fill-sky-400">
                    ⟺
                  </text>
                  <text x="335" y="114" textAnchor="middle" className="fill-slate-500 font-mono-tech text-[10px] dark:fill-slate-400">
                    Y → Δ (Eq. 10)
                  </text>

                  {/* Right: Triangle (Delta) */}
                  <text x="555" y="26" textAnchor="middle" className="fill-slate-800 text-xs font-semibold dark:fill-slate-200">
                    {lang === 'zh' ? 'Step 3b: 等效直通与并联接地' : 'Step 3b: Equivalent Direct + Shunts'}
                  </text>
                  <line x1="435" y1="88" x2="675" y2="88" stroke="#0284c7" strokeWidth="3" />
                  <line x1="435" y1="88" x2="435" y2="150" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="675" y1="88" x2="675" y2="150" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 3" />
                  <circle cx="435" cy="88" r="17" fill="#0284c7" />
                  <text x="435" y="92" textAnchor="middle" className="fill-white font-mono-tech text-[10px]">
                    ({safeDiamond},{safeDiamond})
                  </text>
                  <circle cx="675" cy="88" r="17" fill="#0f766e" />
                  <text x="675" y="92" textAnchor="middle" className="fill-white font-mono-tech text-[9px]">
                    ({safeDiamond + 1},{safeDiamond + 1})
                  </text>
                  <text x="555" y="75" textAnchor="middle" className="fill-sky-700 font-mono-tech text-[11px] font-semibold dark:fill-sky-300">
                    RAB({safeDiamond}) = {formatSci(d.RAB, 1)}
                  </text>
                  <text x="435" y="166" textAnchor="middle" className="fill-rose-600 font-mono-tech text-[10px] dark:fill-rose-400">
                    Rs_in = {formatSci(d.Rs_in, 1)}
                  </text>
                  <text x="675" y="166" textAnchor="middle" className="fill-rose-600 font-mono-tech text-[10px] dark:fill-rose-400">
                    Rs_out = {formatSci(d.Rs_out, 1)}
                  </text>

                  {/* Bottom: Step 4 & 5 Full Ladder */}
                  <line x1="30" y1="205" x2="730" y2="205" stroke="currentColor" strokeOpacity={0.12} />
                  <text x="40" y="232" className="fill-slate-800 text-xs font-semibold dark:fill-slate-200">
                    {lang === 'zh'
                      ? 'Step 4–5: 对角梯形链从右端 R̄K = RK 向左逐级折叠 (Eqs. 11–13)'
                      : 'Step 4–5: Diagonal Ladder Folded Backward from R̄K = RK (Eqs. 11–13)'}
                  </text>
                  <line x1="60" y1="265" x2="690" y2="265" stroke="#0284c7" strokeWidth="2.5" />
                  {[0, 1, 2, 3, 4].map((idx) => {
                    const x = 110 + idx * 135
                    const labels = ['φ=1', '(1,1)', `(${safeDiamond},${safeDiamond})`, `(${safeDiamond + 1},${safeDiamond + 1})`, '(9,9) → J']
                    const vals = [
                      `R̄₀=${formatSci(solution.Rbar0, 1)}`,
                      `I₁=${formatSci(solution.InList[1], 1)}`,
                      `R̄${safeDiamond}=${formatSci(d.Rbar_n, 1)}`,
                      `I${safeDiamond}=${formatSci(d.In, 1)}`,
                      `J=${formatSci(solution.J, 1)}`,
                    ]
                    return (
                      <g key={idx}>
                        <circle cx={x} cy="265" r="14" fill={idx === 2 ? '#d97706' : '#0284c7'} />
                        <text x={x} y="244" textAnchor="middle" className="fill-slate-700 font-mono-tech text-[10px] font-semibold dark:fill-slate-300">
                          {labels[idx]}
                        </text>
                        <text x={x} y="302" textAnchor="middle" className="fill-sky-700 font-mono-tech text-[10px] dark:fill-sky-300">
                          {vals[idx]}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              )}
            </div>

            {/* Live Node & Diamond Inspector */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/50 p-4 lg:col-span-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold text-sky-700 uppercase dark:text-sky-300">
                    {lang === 'zh' ? '节点实时探针' : 'Node Inspector'}
                  </span>
                  <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-mono-tech text-xs font-semibold text-sky-800 dark:text-sky-200">
                    {inspectedNode.id}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">W / kBT</div>
                    <div className="font-mono-tech text-sm font-semibold text-slate-900 dark:text-white">
                      {inspectedNode.W_kT.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">φ = C / Ceq</div>
                    <div className="font-mono-tech text-sm font-semibold text-slate-900 dark:text-white">
                      {inspectedNode.phi.toFixed(4)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">Ceq (cm⁻³)</div>
                    <div className="font-mono-tech text-sm font-semibold text-slate-900 dark:text-white">
                      {formatSci(inspectedNode.Ceq, 2)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">C (cm⁻³)</div>
                    <div className="font-mono-tech text-sm font-semibold text-slate-900 dark:text-white">
                      {formatSci(inspectedNode.C, 2)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">Rs (cm³·s)</div>
                    <div className="font-mono-tech text-sm font-semibold text-slate-900 dark:text-white">
                      {formatSci(inspectedNode.Rs_i, 1)}
                    </div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-2.5 dark:bg-white/[0.05]">
                    <div className="text-slate-500 dark:text-slate-400">χ_loss</div>
                    <div className="font-mono-tech text-sm font-semibold text-rose-600 dark:text-rose-400">
                      {inspectedNode.chiLoss.toFixed(4)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-black/8 pt-3 text-xs dark:border-white/10">
                <div className="mb-1.5 font-semibold text-slate-700 dark:text-slate-300">
                  {lang === 'zh' ? `菱形 n=${d.n} 等效参数` : `Diamond n=${d.n} Summary`}
                </div>
                <div className="space-y-1 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                  <div>
                    Rn = {formatSci(d.Rn, 2)} · Rns = {formatSci(d.Rsn, 2)}
                  </div>
                  <div>
                    R̄n = {formatSci(d.Rbar_n, 2)} · In = {formatSci(d.In, 2)} cm⁻³s⁻¹
                  </div>
                  <div>
                    {lang === 'zh' ? '先酸分流:' : 'Acid-first share:'}{' '}
                    {d.In > 0 ? (((d.fluxA) / (d.fluxA + d.fluxpB)) * 100).toFixed(1) : '0'}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
