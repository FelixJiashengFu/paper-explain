import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  ciderKernelPhi,
  computeFeatureExponentConstants,
  computeNonlocalFeatures3D,
  evaluateTwoCenterDensity,
  evaluateUegNonlocalFeature,
  exponentNLGGA,
  exponentNLMGGA,
  type ExponentScheme,
} from '../engine/ciderEngine'

export function NonlocalDescriptorLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  const [scheme, setScheme] = useState<ExponentScheme>('S1')
  const [paramA, setParamA] = useState(1.0)
  const [paramD, setParamD] = useState(1.0)
  const [useNLMGGA, setUseNLMGGA] = useState(true)
  const [separationR, setSeparationR] = useState(1.4)
  const [scaleLambda, setScaleLambda] = useState(1.5)
  const [probeZ, setProbeZ] = useState(0.35)
  const [multiOrbital, setMultiOrbital] = useState(false)

  const constants = useMemo(() => computeFeatureExponentConstants(scheme, paramA, paramD), [scheme, paramA, paramD])
  const tauFactor = multiOrbital ? 0.35 : 0

  // Evaluate both unscaled density at lambda * r1 and scaled density n_lambda at r1
  const scalingComparison = useMemo(() => {
    const baseSpec = { zeta: 0.85, separationBohr: separationR, lambda: 1.0, tauPerturbationFactor: tauFactor }
    const scaledSpec = { zeta: 0.85, separationBohr: separationR, lambda: scaleLambda, tauPerturbationFactor: tauFactor }

    const unscaledAtLamR = computeNonlocalFeatures3D(
      0.25 * scaleLambda,
      probeZ * scaleLambda,
      baseSpec,
      constants,
      useNLMGGA,
      true,
    )
    const scaledAtR = computeNonlocalFeatures3D(0.25, probeZ, scaledSpec, constants, useNLMGGA, true)
    const atomicLimit = computeNonlocalFeatures3D(
      0.25,
      probeZ,
      { ...scaledSpec, separationBohr: 0 },
      constants,
      useNLMGGA,
      true,
    )

    const maxGDiff = Math.max(
      Math.abs(scaledAtR.G[0] - unscaledAtLamR.G[0]),
      Math.abs(scaledAtR.G[1] - unscaledAtLamR.G[1]),
      Math.abs(scaledAtR.G[2] - unscaledAtLamR.G[2]),
    )
    const expRatio = scaledAtR.aProbe / Math.max(1e-18, scaleLambda * scaleLambda * unscaledAtLamR.aProbe)

    return { unscaledAtLamR, scaledAtR, atomicLimit, maxGDiff, expRatio }
  }, [separationR, scaleLambda, probeZ, tauFactor, constants, useNLMGGA])

  const uegAudit = useMemo(
    () => evaluateUegNonlocalFeature(constants.B0, constants.B2, 0.3),
    [constants.B0, constants.B2],
  )

  // Generate 1D slice along z in [-3.2, 3.2] for the density and three kernel weights Phi(a(z2), b_i(z1), |z1-z2|)
  const plotData = useMemo(() => {
    const spec = { zeta: 0.85, separationBohr: separationR, lambda: scaleLambda, tauPerturbationFactor: tauFactor }
    const zMin = -3.2
    const zMax = 3.2
    const nPts = 96
    const zArr = Array.from({ length: nPts }, (_, i) => zMin + (i / (nPts - 1)) * (zMax - zMin))

    const b1 = scalingComparison.scaledAtR.bValues[0]
    const b2 = scalingComparison.scaledAtR.bValues[1]
    const b3 = scalingComparison.scaledAtR.bValues[2]

    const samples = zArr.map((z) => {
      const pt = evaluateTwoCenterDensity(0.25, 0, z, spec)
      const a2 = useNLMGGA
        ? exponentNLMGGA(pt.n, pt.tau, constants.B0, constants.C0)
        : exponentNLGGA(pt.n, pt.gradNorm, constants.B0, constants.C0)
      const dz = Math.hypot(0.25 - 0.25, z - probeZ)
      return {
        z,
        n: pt.n,
        phi1: ciderKernelPhi(a2, b1, dz),
        phi2: ciderKernelPhi(a2, b2, dz),
        phi3: ciderKernelPhi(a2, b3, dz),
      }
    })

    const maxN = Math.max(1e-6, ...samples.map((s) => s.n))
    const toX = (z: number) => 46 + ((z - zMin) / (zMax - zMin)) * 524
    const toY = (val: number) => 176 - Math.min(1.05, val) * 142

    const pathOf = (vals: number[]) =>
      `M ${vals.map((v, idx) => `${toX(samples[idx].z).toFixed(1)},${toY(v).toFixed(1)}`).join(' L ')}`

    return {
      toX,
      densityPath: pathOf(samples.map((s) => s.n / maxN)),
      phi1Path: pathOf(samples.map((s) => s.phi1)),
      phi2Path: pathOf(samples.map((s) => s.phi2)),
      phi3Path: pathOf(samples.map((s) => s.phi3)),
      maxN,
    }
  }, [separationR, scaleLambda, tauFactor, probeZ, constants, useNLMGGA, scalingComparison.scaledAtR.bValues])

  return (
    <section id="cider-descriptor-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '03 · 交互实验室 1 · 非局域高斯卷积核与均匀缩放不变性' : '03 · Interactive Lab 1 · Nonlocal Gaussian Kernels & Uniform Scaling'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '实时三维积分检验 Eqs. (8), (17)–(23)：核区阻尼、单电子离域响应与 S1/S2 指数族'
                : 'Live 3D Quadrature for Eqs. (8), (17)–(23): Core Damping, 1e Delocalization & S1/S2 Schemes'}
            </h2>
          </div>

          <GlassButton
            size="sm"
            icon={<RotateCcw />}
            onClick={() => {
              setScheme('S1')
              setParamA(1.0)
              setParamD(1.0)
              setUseNLMGGA(true)
              setSeparationR(1.4)
              setScaleLambda(1.5)
              setProbeZ(0.35)
              setMultiOrbital(false)
            }}
          >
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="flex flex-col gap-3.5 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                {zh ? '指数参数化方案 (Eqs. A9–A12)' : 'Exponent Scheme (Eqs. A9–A12)'}
              </span>
              <GlassTabs<ExponentScheme>
                aria-label="Exponent scheme"
                size="sm"
                value={scheme}
                onValueChange={setScheme}
                options={[
                  { value: 'S1', label: 'S1 (NL-MGGA-DTR)' },
                  { value: 'S2', label: 'S2 (C₂=B₂)' },
                ]}
              />
            </div>

            <RangeSlider
              label={`${zh ? '间距/主尺度参数 A' : 'Scale control A'} = ${paramA.toFixed(1)} (B₂=${constants.B2.toFixed(2)}, C₂=${constants.C2.toFixed(3)})`}
              value={paramA}
              onChange={setParamA}
              min={0.5}
              max={8.0}
              step={0.5}
              showValue={false}
              size="sm"
              color="#059669"
            />

            <RangeSlider
              label={`${zh ? '核区指数调节 D' : 'Core exponent ratio D'} = ${paramD.toFixed(1)} (B₀=${constants.B0.toFixed(2)}, C₀=${constants.C0.toFixed(3)})`}
              value={paramD}
              onChange={setParamD}
              min={0.5}
              max={8.0}
              step={0.5}
              showValue={false}
              size="sm"
              color="#0284c7"
            />

            <RangeSlider
              label={`${zh ? '双中心核间距 R' : 'Two-center separation R'} = ${separationR.toFixed(2)} a₀ (${separationR < 0.1 ? (zh ? '孤立原子极限' : 'atom limit') : (zh ? '离域二聚体' : 'delocalized')})`}
              value={separationR}
              onChange={setSeparationR}
              min={0.0}
              max={2.6}
              step={0.1}
              showValue={false}
              size="sm"
              color="#7c3aed"
            />

            <RangeSlider
              label={`${zh ? '均匀坐标缩放因子 λ' : 'Uniform scaling factor λ'} = ${scaleLambda.toFixed(2)} (n_λ(r) = λ³ n(λr))`}
              value={scaleLambda}
              onChange={setScaleLambda}
              min={0.5}
              max={2.0}
              step={0.05}
              showValue={false}
              size="sm"
              color="#d97706"
            />

            <RangeSlider
              label={`${zh ? '探针纵坐标 z₁' : 'Probe coordinate z₁'} = ${probeZ.toFixed(2)} a₀`}
              value={probeZ}
              onChange={setProbeZ}
              min={-1.5}
              max={1.5}
              step={0.05}
              showValue={false}
              size="sm"
              color="#e11d48"
            />

            <div className="flex flex-col gap-2.5 rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <Switch
                checked={useNLMGGA}
                onChange={setUseNLMGGA}
                size="sm"
                label={useNLMGGA ? (zh ? 'NL-MGGA 指数 (Eqs. 22–23 含 τ)' : 'NL-MGGA Exponents (Eqs. 22–23 w/ τ)') : (zh ? 'NL-GGA 指数 (Eqs. 20–21 纯密度)' : 'NL-GGA Exponents (Eqs. 20–21)')}
              />
              <Switch
                checked={multiOrbital}
                onChange={setMultiOrbital}
                size="sm"
                label={multiOrbital ? (zh ? '多轨道体系 (τ = τ_W + 0.35 τ₀, α > 0)' : 'Multi-orbital (τ = τ_W + 0.35 τ₀, α > 0)') : (zh ? '单电子体系 (τ = τ_W, α ≡ 0)' : '1-Electron Density (τ = τ_W, α ≡ 0)')}
              />
            </div>
          </div>

          {/* Live SVG + Numerical Verification Column */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {zh
                    ? '一维切片：归一化密度 n(z) 与三个多尺度高斯核权 Φ(a(z₂), bᵢ(z₁), r₁₂)'
                    : '1D Slice: Normalized Density n(z) & Three Multi-Scale Kernels Φ(a(z₂), bᵢ(z₁), r₁₂)'}
                </span>
                <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  z₁ = {probeZ.toFixed(2)} a₀ · R/λ = {(separationR / scaleLambda).toFixed(2)} a₀
                </span>
              </div>

              <svg
                viewBox="0 0 600 202"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                role="img"
                aria-label="Density slice and three CIDER Gaussian kernels"
              >
                {[-3, -2, -1, 0, 1, 2, 3].map((zt) => {
                  const x = plotData.toX(zt)
                  return (
                    <g key={zt}>
                      <line x1={x} y1={18} x2={x} y2={176} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={x} y={192} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                        {zt}
                      </text>
                    </g>
                  )
                })}
                <line x1={46} y1={176} x2={570} y2={176} stroke={isDark ? '#64748b' : '#94a3b8'} />

                {/* Proton markers at ±R/(2*lambda) */}
                {[-1, 1].map((sgn) => {
                  const px = plotData.toX((sgn * separationR) / (2 * scaleLambda))
                  return (
                    <line
                      key={sgn}
                      x1={px}
                      y1={20}
                      x2={px}
                      y2={176}
                      stroke={isDark ? 'rgba(167,139,250,0.45)' : 'rgba(124,58,237,0.35)'}
                      strokeDasharray="2 3"
                    />
                  )
                })}

                {/* Probe z1 line */}
                <line
                  x1={plotData.toX(probeZ)}
                  y1={18}
                  x2={plotData.toX(probeZ)}
                  y2={176}
                  stroke="#e11d48"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />

                <path d={plotData.densityPath} fill="none" stroke={isDark ? '#94a3b8' : '#334155'} strokeWidth="2.2" />
                <path d={plotData.phi1Path} fill="none" stroke="#10b981" strokeWidth="1.8" />
                <path d={plotData.phi2Path} fill="none" stroke="#3b82f6" strokeWidth="1.8" />
                <path d={plotData.phi3Path} fill="none" stroke="#f59e0b" strokeWidth="1.8" />

                <text x={564} y={28} textAnchor="end" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
                  — n/n_max · — Φ₁(宽) · — Φ₂(中) · — Φ₃(窄)
                </text>
              </svg>

              {/* Live 3D Integration & Scaling Invariance Readouts */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-black/8 bg-white/65 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                    {scalingComparison.scaledAtR.probe.alpha.toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    α = (τ−τ_W)/τ₀ {!multiOrbital && '(≡ 0!)'}
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/65 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {scalingComparison.scaledAtR.G[0].toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    G₁ (atom: {scalingComparison.atomicLimit.G[0].toFixed(3)})
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/65 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-300">
                    {scalingComparison.scaledAtR.G[1].toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    G₂ (atom: {scalingComparison.atomicLimit.G[1].toFixed(3)})
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/65 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-sm font-bold text-amber-700 dark:text-amber-300">
                    {scalingComparison.scaledAtR.G[2].toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    G₃ (atom: {scalingComparison.atomicLimit.G[2].toFixed(3)})
                  </div>
                </div>
              </div>
            </div>

            {/* Uniform Scaling Invariance & UEG Audit */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-600/25 bg-emerald-500/10 p-3.5 dark:border-emerald-400/25">
                <div className="text-xs font-semibold text-emerald-950 dark:text-emerald-200">
                  {zh ? '三维实时均匀缩放校验 (Eqs. 8, 17)' : 'Live 3D Uniform Scaling Check (Eqs. 8, 17)'}
                </div>
                <div className="mt-1.5 space-y-1 font-mono-tech text-xs text-slate-800 dark:text-slate-200">
                  <div>
                    a[n_λ](r) / (λ² a[n](λr)) = <strong>{scalingComparison.expRatio.toFixed(6)}</strong>
                  </div>
                  <div>
                    max |Gᵢ[n_λ](r) − Gᵢ[n](λr)| = <strong>{scalingComparison.maxGDiff.toExponential(2)}</strong>
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-300">
                  {zh
                    ? '关闭“多轨道”开关并拖动 R：即使单电子体系 α 恒为 0（SL-MGGA 退化为 GGA），G₁–G₃ 仍清晰区分原子 (R=0) 与离域二聚体。'
                    : 'With 1-electron density (α ≡ 0, where SL-MGGA collapses to GGA), dragging R clearly shifts G₁–G₃ while preserving exact λ-scaling.'}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-600/25 bg-amber-500/10 p-3.5 dark:border-amber-400/25">
                <div className="text-xs font-semibold text-amber-950 dark:text-amber-200">
                  {zh ? 'UEG 归一化审读核查 (Eq. 18 & p. 4)' : 'UEG Normalization Audit (Eq. 18 & p. 4)'}
                </div>
                <div className="mt-1.5 space-y-1 font-mono-tech text-xs text-slate-800 dark:text-slate-200">
                  <div>
                    (B₂+B₀)^(3/2) ∫Φn₀ = <strong>{uegAudit.gConsistentUEG.toFixed(4)}</strong> → x₄ = 0
                  </div>
                  <div>
                    {zh ? '原文印刷' : 'Printed'} ((B₂+B₀)/2)^(3/2) = <strong>{uegAudit.gVerbatimPrinted.toFixed(4)}</strong> (1/√2)
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-700 dark:text-slate-300">
                  {zh
                    ? '当密度恒定且 τ=τ₀ 时，积分贡献 (Bᵢ+B₀)⁻³/²·2，因而使 Gᵢ=2、xᵢ₊₂=0 所需的精确前因子为 (Bᵢ+B₀)³/²。'
                    : 'Exact Gaussian integration of Φ = exp(-(a+b)r²) n₀ gives 2/(Bᵢ+B₀)^(3/2), so Gᵢ^UEG = 2 requires (Bᵢ+B₀)^(3/2) rather than ((Bᵢ+B₀)/2)^(3/2).'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/50 px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.02]">
              <MathFormula
                display
                tex={String.raw`x_1=\frac{\gamma s^2}{1+\gamma s^2}\;(\gamma=0.243),\quad x_2=\frac{2}{1+\alpha^2}-1,\quad x_{i+2}=\frac{G_i}{2+G_i}-\frac{1}{2}\in\left[-\frac{1}{2},\frac{1}{2}\right]`}
              />
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
