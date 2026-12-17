import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  evaluateFractionalLinearity,
  evaluateUniformScaling,
  runKsRegularizerSimulation,
} from '../engine/mldftEngine'

type ConstraintTab = 'scaling' | 'fractional'

export function ConstraintsAndKsLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Panel A: Real 1D KS SCF & KS Regularizer
  const [noiseAmp, setNoiseAmp] = useState(0.75)
  const [ksReg, setKsReg] = useState(0.85)
  const [mixAlpha, setMixAlpha] = useState(0.45)
  const [showRefDensity, setShowRefDensity] = useState(true)

  // Panel B: Exact Conditions (Uniform Scaling vs Fractional-N Linearity)
  const [constraintTab, setConstraintTab] = useState<ConstraintTab>('scaling')
  const [gamma, setGamma] = useState(1.6)
  const [dimerR, setDimerR] = useState(6.0)
  const [mlPenaltyWeight, setMlPenaltyWeight] = useState(0.88)
  const [probeDeltaN, setProbeDeltaN] = useState(-0.5)

  const ksUnreg = useMemo(
    () =>
      runKsRegularizerSimulation({
        derivativeNoiseAmp: noiseAmp,
        ksRegularizerStrength: 0,
        mixingAlpha: mixAlpha,
        maxIterations: 16,
      }),
    [noiseAmp, mixAlpha],
  )

  const ksActive = useMemo(
    () =>
      runKsRegularizerSimulation({
        derivativeNoiseAmp: noiseAmp,
        ksRegularizerStrength: ksReg,
        mixingAlpha: mixAlpha,
        maxIterations: 16,
      }),
    [noiseAmp, ksReg, mixAlpha],
  )

  const scalingRes = useMemo(() => evaluateUniformScaling(gamma, dimerR), [gamma, dimerR])
  const fracRes = useMemo(
    () =>
      evaluateFractionalLinearity({
        mlPenaltyWeight,
        probeDeltaN,
      }),
    [mlPenaltyWeight, probeDeltaN],
  )

  // Density SVG helpers (viewBox 380 x 172)
  const maxDens = Math.max(
    0.8,
    ...ksActive.finalDensity,
    ...ksActive.referenceDensity,
    ...ksUnreg.finalDensity,
  )
  const dToX = (x: number) => 38 + ((x + 4.0) / 8.0) * 322
  const dToY = (nVal: number) => 146 - (nVal / maxDens) * 116

  const activeDensityPath = `M ${ksActive.gridX
    .map((x, i) => `${dToX(x).toFixed(1)},${dToY(ksActive.finalDensity[i]).toFixed(1)}`)
    .join(' L ')}`
  const refDensityPath = `M ${ksActive.gridX
    .map((x, i) => `${dToX(x).toFixed(1)},${dToY(ksActive.referenceDensity[i]).toFixed(1)}`)
    .join(' L ')}`

  // SCF Residual log10 SVG helpers (viewBox 380 x 172)
  const logToY = (resVal: number) => {
    const clampedLog = Math.max(-5, Math.min(0.5, Math.log10(Math.max(1e-6, resVal))))
    return 18 + ((0.5 - clampedLog) / 5.5) * 126
  }
  const stepToX = (step: number) => 44 + ((step - 1) / 15) * 318
  const unregTracePath = `M ${ksUnreg.trace
    .map((t) => `${stepToX(t.step).toFixed(1)},${logToY(t.densityResidualL1).toFixed(1)}`)
    .join(' L ')}`
  const regTracePath = `M ${ksActive.trace
    .map((t) => `${stepToX(t.step).toFixed(1)},${logToY(t.densityResidualL1).toFixed(1)}`)
    .join(' L ')}`

  // Fractional-N SVG helpers (viewBox 420 x 186)
  const allFracE = fracRes.points.flatMap((p) => [
    p.eExact,
    p.eSemilocalConvex,
    p.eHartreeFockConcave,
    p.eMlRegularized,
  ])
  const fMin = Math.min(...allFracE)
  const fMax = Math.max(...allFracE)
  const fSpan = Math.max(1, fMax - fMin)
  const fToX = (dn: number) => 52 + ((dn + 1) / 2) * 340
  const fToY = (eVal: number) => 20 + ((fMax - eVal) / fSpan) * 134

  return (
    <section id="burke-constraints-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '04 · 交互实验室 2 · 物理约束与可微 Kohn–Sham 正则化器（Secs. 4.3–4.4）'
                : '04 · Interactive Lab 2 · Exact Conditions & KS Regularizer (Secs. 4.3–4.4)'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '驯服自洽导数噪声，并实证检验均匀标度、尺寸一致性与分数电子线性'
                : 'Taming SCF Derivative Noise Alongside Uniform Scaling & Fractional-N Linearity'}
            </h2>
          </div>

          <GlassButton
            size="sm"
            icon={<RotateCcw />}
            onClick={() => {
              setNoiseAmp(0.75)
              setKsReg(0.85)
              setMixAlpha(0.45)
              setShowRefDensity(true)
              setGamma(1.6)
              setDimerR(6.0)
              setMlPenaltyWeight(0.88)
              setProbeDeltaN(-0.5)
            }}
          >
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        {/* Panel A: Live 1D KS SCF Regularizer */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh
                ? 'A. 实时一维 Kohn–Sham 自洽迭代与 KS 正则化器（Eqs. 8–14, 33–34 · Fig. 3）'
                : 'A. Live 1D Soft-Coulomb Kohn–Sham SCF Cycle & KS Regularizer (Eqs. 8–14, 33–34)'}
            </h3>
            <span className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
              21-point grid · ∫n dx = {ksActive.electronNorm.toFixed(3)} · ε₀ = {ksActive.lowestEigenvalueHa.toFixed(3)} Ha
            </span>
          </div>

          <MathFormula
            display
            tex={String.raw`\min_{\omega} \sum_{i=1}^{N_{\text{data}}} \left[ E_{\text{data}}^{(i)} - E_{\text{KS}}^{(i)}(\omega) \right], \qquad \text{KS regularizer: backpropagate }\frac{\partial L}{\partial \omega}\text{ through unconverged SCF steps [106]}`}
          />

          <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Density Plot */}
            <svg
              viewBox="0 0 380 172"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label={zh ? '一维 KS 电子密度分布' : '1D Kohn-Sham converged electron density'}
            >
              <line x1={38} y1={146} x2={360} y2={146} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={199} y1={18} x2={199} y2={146} stroke={isDark ? 'rgba(148,163,184,0.2)' : 'rgba(15,23,42,0.1)'} strokeDasharray="3 3" />
              {showRefDensity && (
                <path
                  d={refDensityPath}
                  fill="none"
                  stroke={isDark ? '#94a3b8' : '#64748b'}
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                />
              )}
              <path
                d={activeDensityPath}
                fill="none"
                stroke={isDark ? '#34d399' : '#059669'}
                strokeWidth="2.4"
              />
              <text x={199} y={163} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
                x ∈ [−4, 4] Bohr · {zh ? '实线：正则化密度 n(x)  虚线：无噪声参考' : 'Solid: regularized n(x) · Dashed: clean ref'}
              </text>
              <text x={356} y={24} textAnchor="end" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="10" fontFamily="var(--font-mono)">
                E_GS = {ksActive.finalEnergyHa.toFixed(3)} Ha
              </text>
            </svg>

            {/* Residual Convergence Plot */}
            <svg
              viewBox="0 0 380 172"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label={zh ? 'SCF 自洽残差收敛曲线' : 'SCF L1 density residual convergence trace'}
            >
              {[-4, -2, 0].map((lg) => {
                const y = logToY(Math.pow(10, lg))
                return (
                  <g key={lg}>
                    <line x1={44} y1={y} x2={362} y2={y} stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)'} strokeDasharray="3 3" />
                    <text x={38} y={y + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9" fontFamily="var(--font-mono)">
                      10^{lg}
                    </text>
                  </g>
                )
              })}
              <line x1={44} y1={144} x2={362} y2={144} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <path d={unregTracePath} fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 2" />
              <path d={regTracePath} fill="none" stroke={isDark ? '#60a5fa' : '#2563eb'} strokeWidth="2.4" />
              <text x={203} y={163} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
                {zh ? 'SCF 迭代步 k=1..16 · 红虚线：无正则噪声失稳  蓝线：KS 正则收敛' : 'SCF step k=1..16 · Red: unregularized noise · Blue: KS regularizer'}
              </text>
              <text x={356} y={22} textAnchor="end" fill={ksActive.converged ? (isDark ? '#60a5fa' : '#1d4ed8') : '#e11d48'} fontSize="10" fontFamily="var(--font-mono)">
                ‖Δn‖₁ = {ksActive.finalResidualL1.toExponential(2)} ({ksActive.converged ? 'Converged' : 'Stalled'})
              </text>
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-3 md:grid-cols-2 lg:grid-cols-4">
            <RangeSlider
              label={`${zh ? 'ML 导数噪声幅值' : 'ML δE/δn Noise'} = ${noiseAmp.toFixed(2)} Ha`}
              value={noiseAmp}
              onChange={setNoiseAmp}
              min={0}
              max={1.2}
              step={0.05}
              size="sm"
              color="#e11d48"
            />
            <RangeSlider
              label={`${zh ? 'KS 正则化强度' : 'KS Regularizer'} = ${(ksReg * 100).toFixed(0)}%`}
              value={ksReg}
              onChange={setKsReg}
              min={0}
              max={1}
              step={0.05}
              size="sm"
              color="#2563eb"
            />
            <RangeSlider
              label={`${zh ? '线性混合系数 α' : 'SCF Mixing α'} = ${mixAlpha.toFixed(2)}`}
              value={mixAlpha}
              onChange={setMixAlpha}
              min={0.2}
              max={0.65}
              step={0.05}
              size="sm"
              color="#059669"
            />
            <Switch
              checked={showRefDensity}
              onChange={setShowRefDensity}
              size="sm"
              label={zh ? '显示无噪声参考密度' : 'Show clean reference n(x)'}
            />
          </div>
        </div>

        {/* Panel B: Exact Conditions (Uniform Scaling vs Fractional-N Linearity) */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh
                ? 'B. 精确物理约束实时核验（Sec. 4.4）：均匀坐标缩放 vs. 分数粒子数线性'
                : 'B. Exact Conditions Verifier (Sec. 4.4): Uniform Scaling vs. Fractional-N Linearity'}
            </h3>
            <GlassTabs<ConstraintTab>
              aria-label={zh ? '物理约束子实验' : 'Exact constraint experiments'}
              value={constraintTab}
              onValueChange={setConstraintTab}
              size="sm"
              options={[
                { value: 'scaling', label: zh ? '均匀标度与尺寸一致性 Eq. (35)' : 'Uniform Scaling Eq. (35)' },
                { value: 'fractional', label: zh ? '分数粒子数线性与 DM21' : 'Fractional-N Linearity' },
              ]}
            />
          </div>

          {constraintTab === 'scaling' ? (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-6">
                <MathFormula
                  display
                  tex={String.raw`n_\gamma(\mathbf{r}) = \gamma^D n(\gamma \mathbf{r}) \;\Longrightarrow\; T_s[n_\gamma] = \gamma^2 T_s[n],\quad E_{\text{x}}[n_\gamma] = \gamma E_{\text{x}}[n]`}
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <RangeSlider
                    label={`${zh ? '缩放因子 γ' : 'Scaling Factor γ'} = ${gamma.toFixed(2)}`}
                    value={gamma}
                    onChange={setGamma}
                    min={0.4}
                    max={3.2}
                    step={0.05}
                    size="sm"
                    color="#2563eb"
                  />
                  <RangeSlider
                    label={`${zh ? '双原子分离距离 R' : 'Dimer Separation R'} = ${dimerR.toFixed(1)} a₀`}
                    value={dimerR}
                    onChange={setDimerR}
                    min={1.5}
                    max={11.0}
                    step={0.5}
                    size="sm"
                    color="#f59e0b"
                  />
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? 'Hollingsworth 等 [118] 揭示了一项关键约束陷阱：将密度预处理缩放到固定标准尺度 n → ñ（Sec. 4.4 p. 26）虽大幅提升单中心 Hooke 原子表现，却在拉伸一维 H₂ 上失效——因为全局缩放把碎裂分子间距离 R 与单原子轨道尺度混在一起，破坏了尺寸一致性！'
                    : 'Hollingsworth et al. [118] uncovered a key constraint subtlety: global density rescaling n → ñ improves Hooke’s atom yet fails on stretched 1D H₂ because global normalization mixes inter-fragment separation R with monomer scale, breaking size consistency!'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 lg:col-span-6">
                <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                    {scalingRes.electronCount.toFixed(4)}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {zh ? '总电子数守恒 ∫n_γ d³r (≡2)' : 'Electron Conservation ∫n_γ d³r'}
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-blue-700 dark:text-blue-300">
                    {scalingRes.tsRatio.toFixed(4)} <span className="text-xs text-slate-500">(γ²={scalingRes.expectedTsRatio.toFixed(2)})</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    T_s[n_γ] / T_s[n]
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-emerald-700 dark:text-emerald-300">
                    {scalingRes.exRatio.toFixed(4)} <span className="text-xs text-slate-500">(γ={scalingRes.expectedExRatio.toFixed(2)})</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    E_x[n_γ] / E_x[n]
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-amber-700 dark:text-amber-300">
                    {(scalingRes.globalRescaleSizeError * 627.509).toFixed(1)} kcal/mol
                  </div>
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {zh ? '全局缩放尺寸一致偏差 @ R' : 'Global Rescale Size Error @ R'}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <svg
                  viewBox="0 0 420 186"
                  className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                  role="img"
                  aria-label={zh ? '分数电子数 E(N) 分段线性曲线' : 'Piecewise linear fractional particle number energy curves'}
                >
                  {[-1, 0, 1].map((dn) => {
                    const x = fToX(dn)
                    return (
                      <g key={dn}>
                        <line x1={x} y1={18} x2={x} y2={156} stroke={isDark ? 'rgba(148,163,184,0.2)' : 'rgba(15,23,42,0.1)'} strokeDasharray="3 3" />
                        <text x={x} y={172} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                          N₀{dn === 0 ? '' : dn > 0 ? '+1' : '−1'}
                        </text>
                      </g>
                    )
                  })}
                  {/* Exact piecewise linear */}
                  <path
                    d={`M ${fracRes.points.map((p) => `${fToX(p.deltaN).toFixed(1)},${fToY(p.eExact).toFixed(1)}`).join(' L ')}`}
                    fill="none"
                    stroke={isDark ? '#f8fafc' : '#0f172a'}
                    strokeWidth="2.2"
                  />
                  {/* Semilocal convex */}
                  <path
                    d={`M ${fracRes.points.map((p) => `${fToX(p.deltaN).toFixed(1)},${fToY(p.eSemilocalConvex).toFixed(1)}`).join(' L ')}`}
                    fill="none"
                    stroke="#e11d48"
                    strokeWidth="1.8"
                    strokeDasharray="4 2"
                  />
                  {/* HF concave */}
                  <path
                    d={`M ${fracRes.points.map((p) => `${fToX(p.deltaN).toFixed(1)},${fToY(p.eHartreeFockConcave).toFixed(1)}`).join(' L ')}`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="1.8"
                    strokeDasharray="2 2"
                  />
                  {/* ML regularized */}
                  <path
                    d={`M ${fracRes.points.map((p) => `${fToX(p.deltaN).toFixed(1)},${fToY(p.eMlRegularized).toFixed(1)}`).join(' L ')}`}
                    fill="none"
                    stroke={isDark ? '#34d399' : '#059669'}
                    strokeWidth="2.2"
                  />
                  {/* Probe marker */}
                  <circle
                    cx={fToX(probeDeltaN)}
                    cy={fToY(
                      (probeDeltaN < 0 ? -fracRes.ionizationPotentialEv * probeDeltaN : -fracRes.electronAffinityEv * probeDeltaN) +
                        fracRes.selectedDeviationMlEv,
                    )}
                    r={4.5}
                    fill={isDark ? '#34d399' : '#059669'}
                  />
                  <text x={56} y={14} fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="9.5" fontWeight="600">
                    — Exact PPLB · <tspan fill="#e11d48">Semilocal (Convex)</tspan> · <tspan fill="#d97706">HF (Concave)</tspan> ·{' '}
                    <tspan fill={isDark ? '#34d399' : '#059669'}>ML Regularized</tspan>
                  </text>
                </svg>
              </div>

              <div className="flex flex-col justify-between gap-3 lg:col-span-5">
                <RangeSlider
                  label={`${zh ? 'DM21 式分数线性惩罚权重' : 'Fractional Penalty Weight'} = ${(mlPenaltyWeight * 100).toFixed(0)}%`}
                  value={mlPenaltyWeight}
                  onChange={setMlPenaltyWeight}
                  min={0}
                  max={1}
                  step={0.02}
                  size="sm"
                  color="#059669"
                />
                <RangeSlider
                  label={`${zh ? '探测电子数偏移 δN' : 'Probe Offset δN'} = ${probeDeltaN.toFixed(2)}`}
                  value={probeDeltaN}
                  onChange={setProbeDeltaN}
                  min={-1}
                  max={1}
                  step={0.05}
                  size="sm"
                  color="#2563eb"
                />
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                      {fracRes.derivativeDiscontinuityEv.toFixed(2)} eV
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      Δ_xc = I − A ({zh ? '整数导数不连续' : 'Derivative jump'})
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-base font-semibold text-emerald-700 dark:text-emerald-300">
                      {fracRes.selectedDeviationMlEv.toFixed(2)} eV
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? 'ML 曲线于 δN 处曲率偏差' : 'ML curvature error at δN'}
                    </div>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '整数粒子数间的能量分段线性（Perdew–Parr–Levy–Balduz [122]）决定电荷转移与化学键解离；DM21 [96] 通过纳入 1,074 个分数电荷/自旋原子显式惩罚凸弯曲，成功修好解离曲线。'
                    : 'Piecewise linearity between integer N [122] governs charge transfer and bond dissociation; DM21 [96] trained on 1,074 fractional atoms to suppress convex curvature.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  )
}
