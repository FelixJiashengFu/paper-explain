import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG3_KS_CHOICES } from '../data/dftData'
import { solve1DKohnShamScf, type PotentialType } from '../engine/dftEngine'

export function KohnShamScfLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [potentialType, setPotentialType] = useState<PotentialType>('soft-coulomb')
  const [electrons, setElectrons] = useState<number>(2)
  const [interactionGamma, setInteractionGamma] = useState<number>(0.8)
  const [xcScale, setXcScale] = useState<number>(1.0)
  const [mixingBeta, setMixingBeta] = useState<number>(0.35)
  const [activeChoiceId, setActiveChoiceId] = useState<string>('vxc')

  const scf = useMemo(
    () =>
      solve1DKohnShamScf({
        electrons,
        interactionGamma,
        xcScale,
        mixingBeta,
        potentialType,
      }),
    [electrons, interactionGamma, xcScale, mixingBeta, potentialType],
  )

  const activeChoice = FIG3_KS_CHOICES.find((c) => c.id === activeChoiceId) ?? FIG3_KS_CHOICES[3]

  // Plot geometry helpers
  const svgW = 460
  const svgH = 220
  const pad = { l: 44, r: 16, t: 18, b: 30 }
  const innerW = svgW - pad.l - pad.r
  const innerH = svgH - pad.t - pad.b
  const xMin = scf.xGrid[0]
  const xMax = scf.xGrid[scf.xGrid.length - 1]
  const toSvgX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * innerW

  const allPots = [...scf.vExt, ...scf.vEff, ...scf.vHartree, ...scf.vXc]
  const potMinRaw = Math.min(...allPots, -0.5)
  const potMaxRaw = Math.max(...allPots, 0.5)
  const potSpan = Math.max(1e-3, potMaxRaw - potMinRaw)
  const potLow = potMinRaw - 0.08 * potSpan
  const potHigh = potMaxRaw + 0.08 * potSpan
  const toPotY = (v: number) => pad.t + innerH - ((v - potLow) / (potHigh - potLow)) * innerH

  const densMax = Math.max(...scf.density, 0.25) * 1.15
  const toDensY = (d: number) => pad.t + innerH - (d / densMax) * innerH

  const buildPath = (ys: readonly number[], yMapper: (v: number) => number) =>
    scf.xGrid
      .map((x, i) => `${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${yMapper(ys[i]).toFixed(1)}`)
      .join(' ')

  const gridStroke = isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.11)'
  const axisStroke = isDark ? '#94a3b8' : '#334155'
  const labelFill = isDark ? '#cbd5e1' : '#334155'

  return (
    <section id="dft-ks-scf" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '第 4.1–4.3 章 · 交互实验室 1：Kohn–Sham 自洽工作台' : 'Sections 4.1–4.3 · Interactive Lab 1: Kohn–Sham SCF'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '用无相互作用辅助单粒子系统复现真实密度，并把双计修正算清楚'
            : 'Reproducing the Interacting Density with Auxiliary Orbitals & Auditing Double Counting'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '直接极小化 E[n] 需知动能泛函 T[n]（Thomas–Fermi 用局域密度近似导致分子不稳定，Sec. 3.4）。Kohn–Sham 的妙招是将非相互作用动能 Ts[{φᵢ[n]}] 用轨道精确写出，将相互作用动能关联 Tc = T − Ts 与非经典库仑部分 U − UH 一并收入未知的 Exc[n]（Eqs. 53–55），再通过等密度有效势 vs = v + vH + vxc（Eq. 70）转化为非线性自洽方程。'
            : 'Direct density minimization fails when T[n] is approximated locally (Thomas–Fermi leaves molecules unbound, Sec. 3.4). Kohn–Sham isolates noninteracting orbital kinetic energy Ts[{φᵢ[n]}], packs kinetic correlation Tc = T − Ts and U − UH into Exc[n] (Eqs. 53–55), and maps the problem onto noninteracting orbitals in vs = v + vH + vxc (Eq. 70).'}
        </p>

        {/* Equations 55 & 73 */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-400">
              {zh ? '精确总能泛函分裂 · Eq. (55)' : 'Exact Kohn–Sham Functional Split · Eq. (55)'}
            </div>
            <MathFormula
              display
              tex={String.raw`E[n]=T_s[\{\phi_i[n]\}]+U_H[n]+E_{xc}[n]+V[n],\quad T_c=T-T_s\subset E_c`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '重要提醒（Sec. 4.1.2）：关联能不仅来自库仑排斥让电子相互避让与量子密度涨落 δn̂_fluc（Eq. 57），还包含动能差 Tc ≥ 0；而且无论用变分、概率、平均场外涨落还是 xc 空穴（∫ n_xc = −1，Eq. 58）理解，恒有 Exc[n] ≤ 0。'
                : 'Key takeaway (Sec. 4.1.2): correlation covers both Coulomb mutual avoidance / quantum fluctuations δn̂_fluc (Eq. 57) and kinetic correlation Tc = T − Ts; the xc-hole sum rule ∫ n_xc = −1 (Eq. 58) guarantees Exc[n] ≤ 0.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              {zh ? 'Kohn–Sham 方程与双计修正 · Eqs. (71)–(73)' : 'KS Equation & Double-Counting Energy · Eqs. (71)–(73)'}
            </div>
            <MathFormula
              display
              tex={String.raw`E_0=\sum_{i=1}^N \epsilon_i-\frac{q^2}{2}\!\iint\!\frac{n_0(\mathbf{r})n_0(\mathbf{r}')}{|\mathbf{r}-\mathbf{r}'|}-\int d^3r\,v_{xc}(\mathbf{r})n_0(\mathbf{r})+E_{xc}[n_0]`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '因为辅助本征值之和 ∑εᵢ = Ts + Vs 把 Hartree 排斥算了两遍（且用线性 ∫ v_xc n 替代了非线性 Exc），必须扣除双计项才能回到真实基态总能 E₀（Fn. 36–37）。'
                : 'Because ∑εᵢ = Ts + Vs double-counts Hartree repulsion and substitutes ∫ v_xc n for Exc, Eq. (73) subtracts double-counting corrections to match Eq. (55) exactly.'}
            </p>
          </div>
        </div>

        {/* Live 1D Pedagogical SCF Simulator */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                  {zh ? '审读自建 1D 教学求解器 · 实时自洽迭代' : 'Pedagogical 1D SCF Solver · Live'}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold ${
                    scf.converged
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {scf.converged
                    ? zh
                      ? `✓ 已收敛 (${scf.iterations} 步)`
                      : `✓ Converged (${scf.iterations} iters)`
                    : zh
                      ? `× 未在 ${scf.iterations} 步内收敛（尝试减小混合系数 β）`
                      : `× Did not converge in ${scf.iterations} iters (lower β)`}
                </span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '实空间 1D Kohn–Sham 自洽循环：势能分解、电子密度与 Eq. (55) ≡ Eq. (73) 核验'
                  : '1D Real-Space SCF Loop: Potential Decomposition, Density & Eq. (55) ≡ Eq. (73) Audit'}
              </h3>
            </div>

            <GlassTabs<PotentialType>
              aria-label="1D potential preset"
              size="sm"
              value={potentialType}
              onValueChange={setPotentialType}
              options={[
                { value: 'soft-coulomb', label: zh ? 'Soft-Coulomb 原子势' : 'Soft-Coulomb Atom' },
                { value: 'harmonic', label: zh ? '谐振量子点势' : 'Harmonic Quantum Dot' },
              ]}
            />
          </div>

          {/* Sliders + Quick Action presets */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <RangeSlider
              label={`${zh ? '电子数 N' : 'Electrons N'} = ${electrons}`}
              value={electrons}
              onChange={setElectrons}
              min={1}
              max={6}
              step={1}
              size="sm"
              color="#2563eb"
              theme={isDark ? 'dark' : 'light'}
            />
            <RangeSlider
              label={`${zh ? '相互作用强度 γ' : 'Interaction γ'} = ${interactionGamma.toFixed(2)}`}
              value={interactionGamma}
              onChange={setInteractionGamma}
              min={0}
              max={1.4}
              step={0.05}
              size="sm"
              color="#d97706"
              theme={isDark ? 'dark' : 'light'}
            />
            <RangeSlider
              label={`${zh ? 'xc 权重 α_xc' : 'xc scale α_xc'} = ${xcScale.toFixed(2)}`}
              value={xcScale}
              onChange={setXcScale}
              min={0}
              max={1.4}
              step={0.05}
              size="sm"
              color="#059669"
              theme={isDark ? 'dark' : 'light'}
            />
            <RangeSlider
              label={`${zh ? '线性混合 β' : 'Mixing β'} = ${mixingBeta.toFixed(2)}`}
              value={mixingBeta}
              onChange={setMixingBeta}
              min={0.1}
              max={0.95}
              step={0.05}
              size="sm"
              color="#7c3aed"
              theme={isDark ? 'dark' : 'light'}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <GlassButton
              size="sm"
              onClick={() => {
                setPotentialType('soft-coulomb')
                setElectrons(2)
                setInteractionGamma(0)
                setXcScale(1.0)
                setMixingBeta(0.5)
              }}
            >
              {zh ? '无相互作用极限 (γ=0 → E₀ = ∑εᵢ)' : 'Noninteracting Limit (γ=0 → E₀ = ∑εᵢ)'}
            </GlassButton>
            <GlassButton
              size="sm"
              onClick={() => {
                setPotentialType('soft-coulomb')
                setElectrons(4)
                setInteractionGamma(0.9)
                setXcScale(1.0)
                setMixingBeta(0.35)
              }}
            >
              {zh ? '4 电子屏蔽原子 (γ=0.9)' : '4-Electron Screened Atom (γ=0.9)'}
            </GlassButton>
            <GlassButton
              size="sm"
              onClick={() => {
                setPotentialType('harmonic')
                setElectrons(6)
                setInteractionGamma(1.2)
                setXcScale(1.0)
                setMixingBeta(0.95)
              }}
            >
              {zh ? '激进混合 β=0.95 (观察振荡/变慢)' : 'Aggressive Mixing β=0.95'}
            </GlassButton>
          </div>

          {/* Two side-by-side SVG Charts */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Potentials */}
            <div className="rounded-xl border border-black/8 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>{zh ? '有效势能拆解 Eq. (70)' : 'Effective Potential Split Eq. (70)'}</span>
                <span className="font-mono-tech text-[11px] text-slate-500">v_s = v_ext + v_H + v_xc</span>
              </div>
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full">
                <line x1={pad.l} y1={toPotY(0)} x2={svgW - pad.r} y2={toPotY(0)} stroke={gridStroke} strokeDasharray="3 3" />
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={svgH - pad.b} stroke={axisStroke} strokeWidth="1.1" />
                <line x1={pad.l} y1={svgH - pad.b} x2={svgW - pad.r} y2={svgH - pad.b} stroke={axisStroke} strokeWidth="1.1" />

                <path d={buildPath(scf.vExt, toPotY)} fill="none" stroke="#64748b" strokeWidth="1.7" strokeDasharray="4 3" />
                <path d={buildPath(scf.vHartree, toPotY)} fill="none" stroke="#d97706" strokeWidth="1.9" />
                <path d={buildPath(scf.vXc, toPotY)} fill="none" stroke="#059669" strokeWidth="1.9" />
                <path d={buildPath(scf.vEff, toPotY)} fill="none" stroke="#2563eb" strokeWidth="2.4" />

                <text x={pad.l - 5} y={toPotY(potHigh) + 10} textAnchor="end" fontSize="9.5" fill={labelFill}>
                  {potHigh.toFixed(1)}
                </text>
                <text x={pad.l - 5} y={toPotY(potLow)} textAnchor="end" fontSize="9.5" fill={labelFill}>
                  {potLow.toFixed(1)}
                </text>
                <text x={svgW / 2} y={svgH - 8} textAnchor="middle" fontSize="10" fill={labelFill}>
                  x (a.u.) ∈ [−6, 6]
                </text>
              </svg>
              <div className="mt-1.5 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 bg-blue-600" /> v_s(x)</span>
                <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-slate-500" /> v_ext</span>
                <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 bg-amber-600" /> v_H (≥0)</span>
                <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 bg-emerald-600" /> v_xc (≤0)</span>
              </div>
            </div>

            {/* Density & Orbitals */}
            <div className="rounded-xl border border-black/8 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>{zh ? '收敛电子密度 n(x) 与积分检验' : 'Converged Density n(x) & Integral'}</span>
                <span className="font-mono-tech text-[11px] text-emerald-700 dark:text-emerald-300">
                  ∫n dx = {scf.totalElectrons.toFixed(6)}
                </span>
              </div>
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full">
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={svgH - pad.b} stroke={axisStroke} strokeWidth="1.1" />
                <line x1={pad.l} y1={svgH - pad.b} x2={svgW - pad.r} y2={svgH - pad.b} stroke={axisStroke} strokeWidth="1.1" />
                <path
                  d={`${buildPath(scf.density, toDensY)} L ${toSvgX(xMax).toFixed(1)} ${toDensY(0).toFixed(1)} L ${toSvgX(xMin).toFixed(1)} ${toDensY(0).toFixed(1)} Z`}
                  fill="rgba(37,99,235,0.18)"
                />
                <path d={buildPath(scf.density, toDensY)} fill="none" stroke="#2563eb" strokeWidth="2.4" />
                {scf.orbitals.slice(0, 2).map((orb, idx) => {
                  const orbSq = orb.map((v) => v * v * (scf.occupations[idx] || 1))
                  return (
                    <path
                      key={idx}
                      d={buildPath(orbSq, toDensY)}
                      fill="none"
                      stroke={idx === 0 ? '#059669' : '#d97706'}
                      strokeWidth="1.6"
                      strokeDasharray="4 3"
                    />
                  )
                })}
                <text x={pad.l - 5} y={pad.t + 8} textAnchor="end" fontSize="9.5" fill={labelFill}>
                  {densMax.toFixed(2)}
                </text>
                <text x={pad.l - 5} y={svgH - pad.b} textAnchor="end" fontSize="9.5" fill={labelFill}>
                  0
                </text>
                <text x={svgW / 2} y={svgH - 8} textAnchor="middle" fontSize="10" fill={labelFill}>
                  x (a.u.) ∈ [−6, 6]
                </text>
              </svg>
              <div className="mt-1.5 flex flex-wrap gap-3 text-[11px] text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 bg-blue-600" /> n(x) = ∑ fᵢ|φᵢ|²</span>
                <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-emerald-600" /> f₁|φ₁|²</span>
                {scf.occupations[1] > 0 && (
                  <span className="flex items-center gap-1"><span className="inline-block h-0.5 w-3.5 border-t-2 border-dashed border-amber-600" /> f₂|φ₂|²</span>
                )}
              </div>
            </div>
          </div>

          {/* Exact Energy Accounting Ledger */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? 'Eq. (55) 直接总能' : 'Eq. (55) Direct Total E₀'}
              </div>
              <div className="mt-0.5 font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                {scf.energyEq55.toFixed(6)}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-slate-500">
                Ts={scf.ts.toFixed(3)} · UH={scf.uHartree.toFixed(3)} · Exc={scf.excEnergy.toFixed(3)}
              </div>
            </div>
            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? 'Eq. (73) 双计修正总能' : 'Eq. (73) Double-Count E₀'}
              </div>
              <div className="mt-0.5 font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                {scf.energyEq73.toFixed(6)}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-emerald-700 dark:text-emerald-400">
                |Δ(55−73)| = {scf.doubleCountingDiscrepancy.toExponential(2)}
              </div>
            </div>
            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? '本征值直接求和 ∑ fᵢεᵢ' : 'Naive Eigenvalue Sum ∑ fᵢεᵢ'}
              </div>
              <div className="mt-0.5 font-mono-tech text-base font-semibold text-amber-700 dark:text-amber-300">
                {scf.sumEigenvalues.toFixed(6)}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-slate-500">
                {zh ? '与 E₀ 差值：' : 'Offset vs E₀: '}
                {(scf.sumEigenvalues - scf.energyEq55).toFixed(4)}
              </div>
            </div>
            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? '占据 KS 本征值 εᵢ' : 'Occupied KS Levels εᵢ'}
              </div>
              <div className="mt-0.5 font-mono-tech text-xs font-semibold text-slate-900 dark:text-slate-100">
                {scf.eigenvalues
                  .slice(0, Math.ceil(electrons / 2))
                  .map((ev, i) => `ε${i + 1}=${ev.toFixed(3)}`)
                  .join(' · ')}
              </div>
              <div className="mt-0.5 font-mono-tech text-[10px] text-slate-500">
                {zh ? `收敛历史 ${scf.trace.length} 步` : `${scf.trace.length} SCF steps`}
              </div>
            </div>
          </div>
        </div>

        {/* Fig. 3 Practical KS Choices Anatomy */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {zh
              ? '图 3 交互拆解：一次实用 Kohn–Sham 计算必须拍板的六大选择（Sec. 4.3, p. 42）'
              : 'Interactive Fig. 3: Six Engineering Choices Inside Any Practical KS Calculation (p. 42)'}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {zh
              ? '点击公式中的任意算符或符号，展开对应的物理/化学数值策略与赝势“去屏蔽”细节。'
              : 'Click any piece of the Kohn–Sham equation below to inspect physics/chemistry basis sets and pseudopotential unscreening.'}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-black/8 bg-slate-900/5 px-3 py-4 dark:border-white/10 dark:bg-white/[0.03]">
            <span className="font-mono-tech text-lg text-slate-500">[</span>
            {FIG3_KS_CHOICES.slice(0, 4).map((choice, idx) => {
              const active = choice.id === activeChoiceId
              return (
                <div key={choice.id} className="flex items-center gap-2">
                  {idx > 0 && <span className="font-mono-tech text-sm text-slate-500">+</span>}
                  <GlassButton
                    size="sm"
                    material={active ? 'tinted' : 'clear'}
                    className={active ? 'bg-blue-600 text-white' : undefined}
                    onClick={() => setActiveChoiceId(choice.id)}
                  >
                    <span className="font-mono-tech">{choice.token}</span>
                  </GlassButton>
                </div>
              )
            })}
            <span className="font-mono-tech text-lg text-slate-500">]</span>
            <GlassButton
              size="sm"
              material={activeChoiceId === 'orbitals' ? 'tinted' : 'clear'}
              className={activeChoiceId === 'orbitals' ? 'bg-blue-600 text-white' : undefined}
              onClick={() => setActiveChoiceId('orbitals')}
            >
              <span className="font-mono-tech">φ_n(r)</span>
            </GlassButton>
            <span className="font-mono-tech text-sm text-slate-500">=</span>
            <GlassButton
              size="sm"
              material={activeChoiceId === 'eigenvalues' ? 'tinted' : 'clear'}
              className={activeChoiceId === 'eigenvalues' ? 'bg-blue-600 text-white' : undefined}
              onClick={() => setActiveChoiceId('eigenvalues')}
            >
              <span className="font-mono-tech">ε_n</span>
            </GlassButton>
            <span className="font-mono-tech text-sm text-slate-500">φ_n(r)</span>
          </div>

          <div className="mt-4 rounded-xl border border-black/8 bg-white/75 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-500/15 px-2 py-0.5 font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-300">
                {activeChoice.token}
              </span>
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                {activeChoice.title[lang]}
              </h4>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {activeChoice.summary[lang]}
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {activeChoice.details[lang].map((d, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-blue-500" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
