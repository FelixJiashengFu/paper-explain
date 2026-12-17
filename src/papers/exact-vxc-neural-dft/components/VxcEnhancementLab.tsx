import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  enhancementFactorFromExc,
  neuralXcEnergyDensity,
  pbeEnergyDensity,
  pw92EnergyDensity,
  uegEnvelopeAndSlope,
} from '../engine/vxcEngine'

type EnhTab = 'gga-ueg' | 'lda-pw92'

export function VxcEnhancementLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [tab, setTab] = useState<EnhTab>('gga-ueg')
  const [xi, setXi] = useState(0.0)
  const [rhoChoice, setRhoChoice] = useState<0.01 | 1 | 100>(1)
  const [gProbe, setGProbe] = useState(0.12)
  const [dipStrength, setDipStrength] = useState(0.08)
  const [probeS, setProbeS] = useState(0.05)

  const envInfo = useMemo(() => uegEnvelopeAndSlope(probeS), [probeS])

  // Compute F_xc(s) curves for PBE (exact), NNGGA (Eq. 6 probe), NNGGA-UEG (Eq. 8 probe)
  const ggaCurves = useMemo(() => {
    const sVals = Array.from({ length: 71 }, (_, i) => (i / 70) * 3.5)
    const densities: Array<{ rho: 0.01 | 1 | 100; color: string; label: string }> = [
      { rho: 0.01, color: '#9333ea', label: 'ρ = 0.01' },
      { rho: 1, color: '#059669', label: 'ρ = 1' },
      { rho: 100, color: '#0284c7', label: 'ρ = 100' },
    ]
    const yMin = xi > 0.5 ? 1.15 : 0.95
    const yMax = xi > 0.5 ? 2.15 : 1.85
    const xMap = (s: number) => 48 + (s / 3.5) * 336
    const yMap = (f: number) => {
      const c = Math.max(yMin, Math.min(yMax, f))
      return 184 - ((c - yMin) / (yMax - yMin)) * 156
    }

    // Parametric probe illustrating Eq. (6) low-s non-UEG offset/dip vs Eq. (8) tanh(s^1.5) clamping
    const gFunc = (s: number) => gProbe * (1 - Math.exp(-1.4 * s)) + dipStrength * Math.exp(-7 * s * s) - 0.5 * dipStrength * Math.exp(-4 * Math.pow(s - 0.35, 2))

    const pbeSeries = densities.map((d) => {
      const pts = sVals.map((s) => {
        const f = enhancementFactorFromExc(pbeEnergyDensity(d.rho, xi, s), d.rho)
        return `${xMap(s).toFixed(1)},${yMap(f).toFixed(1)}`
      })
      return { ...d, d: `M ${pts.join(' L ')}` }
    })

    const activeModSeries = (variant: 'NNGGA' | 'NNGGA-UEG') => {
      const pts = sVals.map((s) => {
        const exc = neuralXcEnergyDensity(variant, rhoChoice, xi, s, gFunc(s))
        const f = enhancementFactorFromExc(exc, rhoChoice)
        return `${xMap(s).toFixed(1)},${yMap(f).toFixed(1)}`
      })
      return `M ${pts.join(' L ')}`
    }

    const pbeAtProbe = enhancementFactorFromExc(pbeEnergyDensity(rhoChoice, xi, probeS), rhoChoice)
    const nnggaAtProbe = enhancementFactorFromExc(
      neuralXcEnergyDensity('NNGGA', rhoChoice, xi, probeS, gFunc(probeS)),
      rhoChoice,
    )
    const nnggaUegAtProbe = enhancementFactorFromExc(
      neuralXcEnergyDensity('NNGGA-UEG', rhoChoice, xi, probeS, gFunc(probeS)),
      rhoChoice,
    )

    return {
      yMin,
      yMax,
      xMap,
      yMap,
      pbeSeries,
      dNngga: activeModSeries('NNGGA'),
      dNnggaUeg: activeModSeries('NNGGA-UEG'),
      pbeAtProbe,
      nnggaAtProbe,
      nnggaUegAtProbe,
    }
  }, [xi, rhoChoice, gProbe, dipStrength, probeS])

  // Compute F_xc(rho) curves for PW92 (exact, Fig. 2) and NNLDA (Eq. 5 probe)
  const ldaCurves = useMemo(() => {
    const rhoVals = Array.from({ length: 80 }, (_, i) => 0.1 + (i / 79) * 99.9)
    const xMap = (r: number) => 48 + (r / 100) * 336
    const yMin = 1.0
    const yMax = 1.65
    const yMap = (f: number) => 184 - ((Math.max(yMin, Math.min(yMax, f)) - yMin) / (yMax - yMin)) * 156

    const makeSeries = (spinXi: number, isNN: boolean) => {
      const pts = rhoVals.map((r) => {
        const exc = isNN
          ? neuralXcEnergyDensity('NNLDA', r, spinXi, 0, gProbe)
          : pw92EnergyDensity(0.5 * r * (1 + spinXi), 0.5 * r * (1 - spinXi))
        const f = enhancementFactorFromExc(exc, r)
        return `${xMap(r).toFixed(1)},${yMap(f).toFixed(1)}`
      })
      return `M ${pts.join(' L ')}`
    }

    return {
      xMap,
      yMap,
      pw92Xi0: makeSeries(0, false),
      pw92Xi1: makeSeries(1, false),
      nnldaXi0: makeSeries(0, true),
      nnldaXi1: makeSeries(1, true),
    }
  }, [gProbe])

  const handleReset = () => {
    setXi(0.0)
    setRhoChoice(1)
    setGProbe(0.12)
    setDipStrength(0.08)
    setProbeS(0.05)
  }

  return (
    <section id="vxc-enhancement-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '04 · 交互实验室 2 · 增强因子 F_xc 与 UEG 极限分析（Figs. 2–4）'
                : '04 · Interactive Lab 2 · Enhancement Factors & s → 0 UEG Limit (Figs. 2–4)'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '为何 NNGGA 在固体中会 SCF 不收敛，而 Eq. (8) tanh(s^1.5) 如何驯服 s → 0 极限'
                : 'Why NNGGA Steepness at s → 0 Hurts Solids—and How tanh(s^1.5) Restores the UEG Limit'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <GlassTabs<EnhTab>
              aria-label="Enhancement factor mode"
              size="sm"
              value={tab}
              onValueChange={setTab}
              options={[
                { value: 'gga-ueg', label: zh ? 'GGA & UEG 极限 (Figs. 3–4)' : 'GGA & UEG (Figs. 3–4)' },
                { value: 'lda-pw92', label: zh ? 'LDA 增强因子 (Fig. 2)' : 'LDA vs PW92 (Fig. 2)' },
              ]}
            />
            <GlassButton size="sm" icon={<RotateCcw />} onClick={handleReset}>
              {zh ? '重置' : 'Reset'}
            </GlassButton>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
          {zh
            ? '实证口径声明：虚线 PW92 与 PBE 曲线为 100% 精确解析计算；由于已训练神经网络权重存放在外部 GitHub 仓库（论文未印刷网络权重数值），下方 NNLDA / NNGGA / NNGGA-UEG 实线为基于 Eqs. (5), (6), (8) 精确数学结构与可控调制参数 (G₀, γ_s) 的实时结构演练，用于忠实揭示 s → 0 行为差异。'
            : 'Provenance clarity: Dashed PW92 & PBE curves are 100% exact analytical functionals. Because trained PyTorch weights live in the external GitHub repo (not printed in the PDF), solid NNLDA/NNGGA/NNGGA-UEG curves evaluate Eqs. (5), (6), and (8) parametrically via (G₀, γ_s) to demonstrate exact s → 0 structural mechanics.'}
        </div>

        {tab === 'gga-ueg' ? (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'F_xc(ρ, ξ, s) 随约化梯度 s 的演化（对照 Figs. 3–4）' : 'F_xc(ρ, ξ, s) Across Reduced Gradient s (cf. Figs. 3–4)'}
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[11px]">
                  {([0.01, 1, 100] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRhoChoice(r)}
                      className={`rounded-lg px-2 py-0.5 transition ${
                        rhoChoice === r
                          ? 'bg-slate-900 text-white dark:bg-blue-600'
                          : 'bg-black/[0.05] text-slate-700 hover:bg-black/10 dark:bg-white/[0.06] dark:text-slate-300'
                      }`}
                    >
                      ρ = {r}
                    </button>
                  ))}
                </div>
              </div>

              <svg
                viewBox="0 0 410 210"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                role="img"
                aria-label="Enhancement factor F_xc vs reduced gradient s"
              >
                {(xi > 0.5 ? [1.2, 1.4, 1.6, 1.8, 2.0] : [1.0, 1.2, 1.4, 1.6, 1.8]).map((fTick) => {
                  const y = ggaCurves.yMap(fTick)
                  return (
                    <g key={fTick}>
                      <line x1={48} y1={y} x2={384} y2={y} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={43} y={y + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="8.5" fontFamily="var(--font-mono)">
                        {fTick.toFixed(1)}
                      </text>
                    </g>
                  )
                })}
                {[0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5].map((sTick) => {
                  const x = ggaCurves.xMap(sTick)
                  return (
                    <g key={sTick}>
                      <line x1={x} y1={22} x2={x} y2={184} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={x} y={198} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                        {sTick}
                      </text>
                    </g>
                  )
                })}
                <line x1={48} y1={184} x2={384} y2={184} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <line x1={48} y1={22} x2={48} y2={184} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <text x={15} y={102} textAnchor="middle" transform="rotate(-90 15 102)" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
                  F_xc = e_xc / e_x^UEG
                </text>

                {/* Probe s vertical cursor */}
                <line
                  x1={ggaCurves.xMap(probeS)}
                  y1={22}
                  x2={ggaCurves.xMap(probeS)}
                  y2={184}
                  stroke="#f59e0b"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />

                {/* Exact PBE curves across all 3 densities */}
                {ggaCurves.pbeSeries.map((ser) => (
                  <path
                    key={ser.rho}
                    d={ser.d}
                    fill="none"
                    stroke={ser.color}
                    strokeWidth={ser.rho === rhoChoice ? 2.1 : 1.2}
                    strokeOpacity={ser.rho === rhoChoice ? 0.95 : 0.45}
                    strokeDasharray="5 3"
                  />
                ))}

                {/* Active density NNGGA (Eq. 6) and NNGGA-UEG (Eq. 8) */}
                <path d={ggaCurves.dNngga} fill="none" stroke="#e11d48" strokeWidth="2.2" />
                <path d={ggaCurves.dNnggaUeg} fill="none" stroke="#2563eb" strokeWidth="2.2" />

                <text x={378} y={34} textAnchor="end" fill="#e11d48" fontSize="9.5" fontFamily="var(--font-mono)">
                  NNGGA Eq. (6) · ρ={rhoChoice}
                </text>
                <text x={378} y={47} textAnchor="end" fill="#2563eb" fontSize="9.5" fontFamily="var(--font-mono)">
                  NNGGA-UEG Eq. (8) · tanh(s^1.5)
                </text>
                <text x={378} y={60} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                  Dashed: exact PBE (ρ=0.01, 1, 100)
                </text>
              </svg>

              <div className="grid grid-cols-3 gap-2 rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
                <div>
                  <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                    {ggaCurves.pbeAtProbe.toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-500">Exact PBE @ s={probeS.toFixed(2)}</div>
                </div>
                <div>
                  <div className="font-mono-tech text-sm font-semibold text-rose-700 dark:text-rose-300">
                    {ggaCurves.nnggaAtProbe.toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-500">NNGGA (Eq. 6)</div>
                </div>
                <div>
                  <div className="font-mono-tech text-sm font-semibold text-blue-700 dark:text-blue-300">
                    {ggaCurves.nnggaUegAtProbe.toFixed(4)}
                  </div>
                  <div className="text-[11px] text-slate-500">NNGGA-UEG (Eq. 8)</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '参数控制与 s → 0⁺ 极限解析诊断' : 'Controls & Analytical s → 0⁺ Limit Check'}
                </h3>

                <RangeSlider
                  label={`${zh ? '相对自旋极化度 ξ' : 'Spin polarization ξ'} = ${xi.toFixed(2)}`}
                  value={xi}
                  onChange={setXi}
                  min={0}
                  max={1}
                  step={0.05}
                  size="sm"
                  showValue={false}
                  color="#7c3aed"
                />
                <RangeSlider
                  label={`${zh ? '探测约化梯度 s' : 'Probe reduced gradient s'} = ${probeS.toFixed(2)}`}
                  value={probeS}
                  onChange={setProbeS}
                  min={0}
                  max={3.5}
                  step={0.05}
                  size="sm"
                  showValue={false}
                  color="#f59e0b"
                />
                <RangeSlider
                  label={`${zh ? '大梯度神经增益幅值 G₀' : 'Asymptotic NN gain G₀'} = ${gProbe.toFixed(2)}`}
                  value={gProbe}
                  onChange={setGProbe}
                  min={-0.15}
                  max={0.25}
                  step={0.01}
                  size="sm"
                  showValue={false}
                  color="#2563eb"
                />
                <RangeSlider
                  label={`${zh ? 'NNGGA 低 s 陡度扰动 γ_s' : 'Low-s NNGGA steepness γ_s'} = ${dipStrength.toFixed(2)}`}
                  value={dipStrength}
                  onChange={setDipStrength}
                  min={0}
                  max={0.20}
                  step={0.01}
                  size="sm"
                  showValue={false}
                  color="#e11d48"
                />
              </div>

              <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span className="text-slate-600 dark:text-slate-400">tanh(s^1.5) @ s={probeS.toFixed(2)}:</span>
                  <strong className="text-blue-700 dark:text-blue-300">{envInfo.value.toFixed(5)}</strong>
                </div>
                <div className="mt-1 flex items-center justify-between font-mono-tech text-xs">
                  <span className="text-slate-600 dark:text-slate-400">d/ds [tanh(s^1.5)]:</span>
                  <strong className="text-slate-950 dark:text-white">{envInfo.dValueDs.toFixed(5)}</strong>
                </div>
                <MathFormula
                  display
                  tex={String.raw`\lim_{s\to 0^+}\tanh(s^{1.5}) = 0,\quad \lim_{s\to 0^+}\frac{d}{ds}\tanh(s^{1.5}) = \lim_{s\to 0^+}\frac{3}{2}\sqrt{s}\,\operatorname{sech}^2(s^{1.5}) = 0`}
                />
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '因分子中极少出现 s → 0（UEG 极限），NNGGA 在低 s 区会出现陡峭凹陷或偏离，导致固体块体 SCF 难收敛；Eq. (8) 乘以 tanh(s^1.5) 使残差与斜率在 s → 0⁺ 同时严格归零，平滑回归 PBE。'
                    : 'Because molecules rarely sample s → 0, NNGGA develops steep low-s gradients (Fig. 3) that can stall solid-state SCF. Multiplying by tanh(s^1.5) in Eq. (8) drives both value offset and s-slope strictly to 0 at s → 0⁺.'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'Fig. 2 对照 · F_xc(ρ) 随电子密度 ρ 的单调演化（ξ = 0 vs ξ = 1）' : 'Fig. 2 Comparison · F_xc(ρ) Across ρ ∈ (0, 100] (ξ = 0 vs ξ = 1)'}
              </h3>

              <svg
                viewBox="0 0 410 210"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                role="img"
                aria-label="NNLDA vs PW92 enhancement factor over density"
              >
                {[1.0, 1.2, 1.4, 1.6].map((fTick) => {
                  const y = ldaCurves.yMap(fTick)
                  return (
                    <g key={fTick}>
                      <line x1={48} y1={y} x2={384} y2={y} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={43} y={y + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="8.5" fontFamily="var(--font-mono)">
                        {fTick.toFixed(1)}
                      </text>
                    </g>
                  )
                })}
                {[0, 20, 40, 60, 80, 100].map((rTick) => {
                  const x = ldaCurves.xMap(rTick)
                  return (
                    <g key={rTick}>
                      <line x1={x} y1={22} x2={x} y2={184} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={x} y={198} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                        {rTick}
                      </text>
                    </g>
                  )
                })}
                <line x1={48} y1={184} x2={384} y2={184} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <line x1={48} y1={22} x2={48} y2={184} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <text x={15} y={102} textAnchor="middle" transform="rotate(-90 15 102)" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
                  F_xc(ρ)
                </text>

                <path d={ldaCurves.pw92Xi0} fill="none" stroke="#9333ea" strokeWidth="1.8" strokeDasharray="5 3" />
                <path d={ldaCurves.pw92Xi1} fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="5 3" />
                <path d={ldaCurves.nnldaXi0} fill="none" stroke="#9333ea" strokeWidth="2.3" />
                <path d={ldaCurves.nnldaXi1} fill="none" stroke="#059669" strokeWidth="2.3" />

                <text x={378} y={34} textAnchor="end" fill="#059669" fontSize="9.5" fontFamily="var(--font-mono)">
                  ξ = 1 (solid: NNLDA, dashed: PW92)
                </text>
                <text x={378} y={48} textAnchor="end" fill="#9333ea" fontSize="9.5" fontFamily="var(--font-mono)">
                  ξ = 0 (solid: NNLDA, dashed: PW92)
                </text>
              </svg>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Eq. (5) 神经 LDA 调制与原子/分子拟合差异' : 'Eq. (5) NNLDA Residual & UEG vs Atomic Fitting'}
                </h3>
                <RangeSlider
                  label={`${zh ? 'NNLDA 残差幅值 G₀' : 'NNLDA residual G₀'} = ${gProbe.toFixed(2)}`}
                  value={gProbe}
                  onChange={setGProbe}
                  min={-0.15}
                  max={0.25}
                  step={0.01}
                  size="sm"
                  showValue={false}
                  color="#9333ea"
                />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '原文 Fig. 2 显示，NNLDA 在 ρ ∈ (0, 100] 全域均给出高于 PW92 的增强因子（ξ=1 约 1.56→1.365，ξ=0 约 1.38→1.065），反映了在有限原子/分子上的经验势能拟合与基于理想均匀电子气（UEG）参数化的 PW92 之间的物理差异。'
                    : 'In Fig. 2 of the manuscript, NNLDA sits consistently above PW92 across ρ ∈ (0, 100] (ξ=1: ~1.56→1.365; ξ=0: ~1.38→1.065), reflecting finite-atom/molecule potential fitting relative to UEG-fitted PW92.'}
                </p>
              </div>
              <MathFormula
                display
                tex={String.raw`F_{\mathrm{xc}}^{\mathrm{NNLDA}}(\rho,\xi) = F_{\mathrm{xc}}^{\mathrm{PW92}}(\rho,\xi) + \phi(\xi)\,G^{\mathrm{NNLDA}}(\rho,\xi)`}
              />
            </div>
          </div>
        )}
      </GlassCard>
    </section>
  )
}
