import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { TABLE2_RDE_SCORES } from '../data/mldftData'
import { evaluateDcDftDecomposition } from '../engine/mldftEngine'

type DcPreset = 'density-driven' | 'functional-driven' | 'balanced'

export function ErrorDecompositionLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [preset, setPreset] = useState<DcPreset>('density-driven')
  const [nuclearZ, setNuclearZ] = useState(1.0)
  const [delocBias, setDelocBias] = useState(0.32)
  const [funcBias, setFuncBias] = useState(0.0)
  const [showHfDft, setShowHfDft] = useState(true)

  const applyPreset = (next: DcPreset) => {
    setPreset(next)
    if (next === 'density-driven') {
      setNuclearZ(1.0)
      setDelocBias(0.32)
      setFuncBias(0.0)
    } else if (next === 'functional-driven') {
      setNuclearZ(2.5)
      setDelocBias(0.04)
      setFuncBias(-0.055)
    } else {
      setNuclearZ(2.0)
      setDelocBias(0.15)
      setFuncBias(-0.025)
    }
  }

  const res = useMemo(
    () =>
      evaluateDcDftDecomposition({
        nuclearChargeZ: nuclearZ,
        delocalizationBias: delocBias,
        functionalBiasHa: funcBias,
      }),
    [nuclearZ, delocBias, funcBias],
  )

  // Map curve onto SVG coordinates (viewBox 440 x 232)
  const zMin = res.curve[0]?.zeta ?? 0.2
  const zMax = res.curve[res.curve.length - 1]?.zeta ?? 3.0
  const allEnergies = res.curve.flatMap((p) => [p.eExactHa, p.eApproxHa])
  const eMin = Math.min(...allEnergies)
  const eMax = Math.max(...allEnergies)
  const eSpan = Math.max(0.05, eMax - eMin)

  const toX = (zeta: number) => 56 + ((zeta - zMin) / Math.max(1e-6, zMax - zMin)) * 356
  const toY = (eHa: number) => 24 + ((eMax - eHa) / eSpan) * 168

  const exactPath = `M ${res.curve
    .map((p) => `${toX(p.zeta).toFixed(1)},${toY(p.eExactHa).toFixed(1)}`)
    .join(' L ')}`
  const approxPath = `M ${res.curve
    .map((p) => `${toX(p.zeta).toFixed(1)},${toY(p.eApproxHa).toFixed(1)}`)
    .join(' L ')}`

  // Bar scale for error breakdown SVG (viewBox 340 x 196)
  const maxErrAbs = Math.max(
    5,
    Math.abs(res.totalErrorKcal),
    Math.abs(res.functionalDrivenKcal),
    Math.abs(res.densityDrivenKcal),
    Math.abs(res.hfDftErrorKcal),
  )
  const barScale = (val: number) => (val / maxErrAbs) * 98

  const regimeBadge =
    res.dominantRegime === 'density-driven'
      ? {
          cls: 'border-rose-600/30 bg-rose-500/12 text-rose-700 dark:border-rose-400/30 dark:text-rose-300',
          label: zh ? '密度驱动误差主导（DC-DFT / HF-DFT 有效）' : 'Density-Driven Dominated (DC-DFT Effective)',
        }
      : res.dominantRegime === 'functional-driven'
        ? {
            cls: 'border-blue-600/30 bg-blue-500/12 text-blue-700 dark:border-blue-400/30 dark:text-blue-300',
            label: zh ? '泛函驱动误差主导（需 Δ-ML 或新泛函）' : 'Functional-Driven Dominated (Needs Δ-ML / Better Exc)',
          }
        : {
            cls: 'border-amber-600/30 bg-amber-500/12 text-amber-800 dark:border-amber-400/30 dark:text-amber-300',
            label: zh ? '混合误差区（泛函与密度误差相当）' : 'Balanced Regime (Both Errors Comparable)',
          }

  return (
    <section id="burke-error-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '03 · 交互实验室 1 · DC-DFT 误差分解与 Δ-ML 密度敏感度（Sec. 5.2, Eqs. 31 & 36）'
                : '03 · Interactive Lab 1 · Functional vs. Density-Driven Error (Sec. 5.2, Eqs. 31 & 36)'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '为什么“准确的电子密度”对机器学习泛函至关重要？'
                : 'When Does Density Accuracy Decide Total Energy Error?'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <GlassTabs<DcPreset>
              aria-label={zh ? '误差机制预设' : 'Error regime presets'}
              value={preset}
              onValueChange={applyPreset}
              size="sm"
              options={[
                { value: 'density-driven', label: zh ? '密度驱动区' : 'Density-Driven' },
                { value: 'functional-driven', label: zh ? '泛函驱动区' : 'Functional-Driven' },
                { value: 'balanced', label: zh ? '混合误差区' : 'Balanced' },
              ]}
            />
            <GlassButton size="sm" icon={<RotateCcw />} onClick={() => applyPreset('density-driven')}>
              {zh ? '重置' : 'Reset'}
            </GlassButton>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex={String.raw`\Delta E = \tilde{E}[\tilde{n}] - E[n] = \underbrace{\left(\tilde{E}[n] - E[n]\right)}_{\Delta E_F\text{ (functional-driven)}} + \underbrace{\left(\tilde{E}[\tilde{n}] - \tilde{E}[n]\right)}_{\Delta E_D\text{ (density-driven)} \le 0}, \qquad P_t(\mathbf{d}_t) \approx P_b(\mathbf{d}_b) + \Delta P(\mathbf{d}_b)`}
          />
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '以下实验室在浏览器中实时求解一个两电子径向 Slater 变分密度模型 n_ζ(r) = 2(ζ³/π)e^(−2ζr)：由于自洽密度 ñ 极小化近似能量 Ẽ，变分原理恒保证密度驱动误差 ΔE_D ≤ 0。在低核电荷扩散体系（如阴离子/自由基）叠加自相互作用离域偏差时，ΔE_D 可反客为主；此时用高质量非自洽密度（如 HF-DFT）即可大幅削减误差。'
              : 'This lab solves a live variational two-electron radial model n_ζ(r) = 2(ζ³/π)e^(−2ζr). Because ñ minimizes Ẽ, the variational principle guarantees ΔE_D ≤ 0. In diffuse small-Z regimes with delocalization bias, ΔE_D dominates and non-self-consistent density correction (HF-DFT) slashes the error; elsewhere ΔE_F dominates, requiring Δ-ML or better functionals.'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Variational E(zeta) Plot + Sliders */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'A. 变分能量曲线 E(ζ) vs. Ẽ(ζ) 与精确误差拆解路径' : 'A. Variational Energy Landscape E(ζ) vs. Ẽ(ζ)'}
              </h3>
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${regimeBadge.cls}`}>
                {regimeBadge.label}
              </span>
            </div>

            <svg
              viewBox="0 0 440 232"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label={zh ? '变分能量 E(ζ) 误差拆解曲线' : 'Variational E(zeta) DC-DFT decomposition plot'}
            >
              {/* Grid lines */}
              {[0.25, 0.5, 0.75].map((frac) => {
                const y = 24 + frac * 168
                return (
                  <line
                    key={frac}
                    x1={56}
                    y1={y}
                    x2={412}
                    y2={y}
                    stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'}
                    strokeDasharray="3 3"
                  />
                )
              })}
              <line x1={56} y1={192} x2={412} y2={192} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={56} y1={24} x2={56} y2={192} stroke={isDark ? '#64748b' : '#94a3b8'} />

              {/* Curves */}
              <path
                d={exactPath}
                fill="none"
                stroke={isDark ? '#34d399' : '#059669'}
                strokeWidth="2.3"
              />
              <path
                d={approxPath}
                fill="none"
                stroke={isDark ? '#60a5fa' : '#2563eb'}
                strokeWidth="2.3"
              />

              {/* Vertical jump for Delta E_F at zetaExact */}
              <line
                x1={toX(res.zetaExact)}
                y1={toY(res.eExactHa)}
                x2={toX(res.zetaExact)}
                y2={toY(res.eApproxOnExactHa)}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="3 2"
              />

              {/* Horizontal/curved projection from E_tilde[n] to E_tilde[n_tilde] */}
              <line
                x1={toX(res.zetaExact)}
                y1={toY(res.eApproxOnExactHa)}
                x2={toX(res.zetaApprox)}
                y2={toY(res.eApproxScfHa)}
                stroke="#e11d48"
                strokeWidth="2"
                strokeDasharray="3 2"
              />

              {/* Points */}
              <circle cx={toX(res.zetaExact)} cy={toY(res.eExactHa)} r={5} fill={isDark ? '#34d399' : '#059669'} />
              <circle cx={toX(res.zetaExact)} cy={toY(res.eApproxOnExactHa)} r={4.5} fill="#f59e0b" />
              <circle cx={toX(res.zetaApprox)} cy={toY(res.eApproxScfHa)} r={5} fill="#e11d48" />
              {showHfDft && (
                <circle
                  cx={toX(res.zetaHf)}
                  cy={toY(res.eHfDftHa)}
                  r={4.5}
                  fill="none"
                  stroke={isDark ? '#c084fc' : '#7c3aed'}
                  strokeWidth="2.2"
                />
              )}

              {/* Axis labels */}
              <text x={234} y={214} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5">
                {zh ? '轨道紧致度指数 ζ (a₀⁻¹) · 左移 = 电子云过度离域' : 'Orbital Exponent ζ (a₀⁻¹) · Left = Over-Delocalization'}
              </text>
              <text x={18} y={110} textAnchor="middle" transform="rotate(-90 18 110)" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5">
                Energy (Ha)
              </text>

              {/* Legend */}
              <text x={66} y={20} fill={isDark ? '#34d399' : '#047857'} fontSize="10" fontWeight="600">
                ● E[n] ({res.zetaExact.toFixed(2)})
              </text>
              <text x={162} y={20} fill="#d97706" fontSize="10" fontWeight="600">
                ● Ẽ[n] (ΔE_F)
              </text>
              <text x={252} y={20} fill="#e11d48" fontSize="10" fontWeight="600">
                ● Ẽ[ñ] ({res.zetaApprox.toFixed(2)}, ΔE_D)
              </text>
              {showHfDft && (
                <text x={364} y={20} fill={isDark ? '#c084fc' : '#7c3aed'} fontSize="10" fontWeight="600">
                  ○ HF-DFT
                </text>
              )}
            </svg>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <RangeSlider
                label={`${zh ? '核电荷 Z' : 'Nuclear Charge Z'} = ${nuclearZ.toFixed(2)}`}
                value={nuclearZ}
                onChange={setNuclearZ}
                min={0.85}
                max={3.5}
                step={0.05}
                size="sm"
                color="#059669"
              />
              <RangeSlider
                label={`${zh ? '离域 / SIE 偏差' : 'Delocalization / SIE Bias'} = ${delocBias.toFixed(2)}`}
                value={delocBias}
                onChange={setDelocBias}
                min={-0.15}
                max={0.4}
                step={0.01}
                size="sm"
                color="#e11d48"
              />
            </div>
            <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
              <RangeSlider
                label={`${zh ? '泛函相关偏差 δ_F' : 'Functional Bias δ_F'} = ${(funcBias * 1000).toFixed(1)} mHa`}
                value={funcBias}
                onChange={setFuncBias}
                min={-0.07}
                max={0.07}
                step={0.005}
                size="sm"
                color="#2563eb"
              />
              <Switch
                checked={showHfDft}
                onChange={setShowHfDft}
                size="sm"
                label={zh ? '叠加 HF-DFT 密度校正点' : 'Overlay HF-DFT density correction'}
              />
            </div>
          </div>

          {/* Right: Signed Decomposition Bar Chart + Metrics + Table 2 SNR Mini-View */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'B. Eq. (36) 误差分项读数（kcal/mol）与密度 L¹ 偏差' : 'B. Eq. (36) Error Budget (kcal/mol) & Density L¹ Shift'}
            </h3>

            <svg
              viewBox="0 0 340 166"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label={zh ? '泛函驱动误差与密度驱动误差柱状分解图' : 'Bar chart of functional vs density-driven error'}
            >
              <line x1={180} y1={14} x2={180} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} strokeWidth="1.2" />
              {[
                { label: zh ? '总误差 ΔE' : 'Total ΔE', val: res.totalErrorKcal, y: 26, color: isDark ? '#94a3b8' : '#334155' },
                { label: zh ? '泛函 ΔE_F' : 'Func ΔE_F', val: res.functionalDrivenKcal, y: 58, color: '#f59e0b' },
                { label: zh ? '密度 ΔE_D' : 'Dens ΔE_D', val: res.densityDrivenKcal, y: 90, color: '#e11d48' },
                { label: 'HF-DFT', val: res.hfDftErrorKcal, y: 122, color: isDark ? '#c084fc' : '#7c3aed' },
              ].map((row) => {
                const w = barScale(Math.abs(row.val))
                const x = row.val >= 0 ? 180 : 180 - w
                return (
                  <g key={row.label}>
                    <text x={8} y={row.y + 13} fill={isDark ? '#e2e8f0' : '#0f172a'} fontSize="10.5" fontWeight="600">
                      {row.label}
                    </text>
                    <rect x={x} y={row.y} width={Math.max(2, w)} height={18} rx={4} fill={row.color} fillOpacity={0.85} />
                    <text
                      x={row.val >= 0 ? Math.min(332, x + w + 6) : Math.max(76, x - 6)}
                      y={row.y + 13}
                      textAnchor={row.val >= 0 ? 'start' : 'end'}
                      fill={isDark ? '#f8fafc' : '#0f172a'}
                      fontSize="10"
                      fontFamily="var(--font-mono)"
                    >
                      {row.val >= 0 ? '+' : ''}
                      {row.val.toFixed(2)}
                    </text>
                  </g>
                )
              })}
            </svg>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                  {res.densityL1Error.toFixed(4)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? '∫|ñ−n| d³r (密度 L¹ 偏差)' : '∫|ñ−n| d³r (Density L¹)'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-base font-semibold text-emerald-700 dark:text-emerald-300">
                  {(res.functionalDrivenKcal + res.densityDrivenKcal - res.totalErrorKcal).toExponential(1)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? 'Eq. (36) 恒等式残差 (kcal/mol)' : 'Eq. (36) identity residual'}
                </div>
              </div>
            </div>

            {/* Table 2 RDE SNR quick link */}
            <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                <span>{zh ? 'Table 2 (p. 30) · 密度质量与 RDE 信噪比 [101]' : 'Table 2 (p. 30) · Density Fidelity vs. RDE SNR [101]'}</span>
                <span className="font-mono-tech text-slate-500">E_SML^CC</span>
              </div>
              <div className="mt-2 space-y-1.5">
                {TABLE2_RDE_SCORES.map((row) => {
                  const val = row.eCcSml ?? 0
                  const pct = (val / 1208.05) * 100
                  return (
                    <div key={row.densityLabel} className="space-y-0.5">
                      <div className="flex justify-between font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                        <span>{row.densityLabel}</span>
                        <span>{val.toFixed(2)}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                        <div className="h-full rounded-full bg-blue-600 dark:bg-blue-400" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                {zh
                  ? '输入密度越不准确（n^DFT → n^SAD），CCSD(T) 学习中的输入–输出噪声越大，有效信息维分值跌去近一半。'
                  : 'As n(r) degrades from n^DFT to n^SAD, RDE SNR drops by ~48%, proving accurate densities carry stronger signal for Δ-DFT.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
