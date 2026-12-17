import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  RADIAL_SCALES_BOHR,
  computeCoordinateScalingCheck,
  integrateRadialBasis3D,
  nearCoreDamping,
  radialBasisPeak,
  radialBasisPhi,
  scaledSigmoid,
  spinSymmetrizedFeature,
  verifyTheorem1SO3Invariance,
  xcEnergyIntegrand,
  type CoordinateScalingMode,
} from '../engine/skalaEngine'

export function NonLocalKernelLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Panel A: Radial basis Eq. (18), near-core exp(-rho) Eq. (17), and scaled sigmoid Eq. (10-11)
  const [channelIdx, setChannelIdx] = useState(5)
  const [rhoTotal, setRhoTotal] = useState(0.45)
  const [logitZ, setLogitZ] = useState(0.0)

  // Panel B: Theorem 1 SO(3) rotation invariance & spin swap
  const [alphaDeg, setAlphaDeg] = useState(42)
  const [betaDeg, setBetaDeg] = useState(65)
  const [gammaDeg, setGammaDeg] = useState(118)
  const [swapSpins, setSwapSpins] = useState(false)

  // Panel C: Uniform coordinate scaling Eqs. (39)-(45)
  const [scaleGamma, setScaleGamma] = useState(1.0)
  const [tcMode, setTcMode] = useState<CoordinateScalingMode>('full-trained')

  const sSelected = RADIAL_SCALES_BOHR[channelIdx]
  const peakR = radialBasisPeak(sSelected)
  const norm3d = useMemo(() => integrateRadialBasis3D(sSelected, 1200), [sSelected])
  const dampingFactor = nearCoreDamping(rhoTotal)
  const fEnh = scaledSigmoid(logitZ)
  const rhoUpDemo = swapSpins ? 0.14 : 0.36
  const rhoDownDemo = swapSpins ? 0.36 : 0.14
  const eXcPoint = xcEnergyIntegrand(rhoUpDemo, rhoDownDemo, logitZ)

  const toySpinMlp = (x: readonly number[]) => [
    Math.tanh(0.65 * x[0] - 0.35 * x[1] + 0.28 * x[2] - 0.12 * x[4] + 0.18 * x[6]),
    Math.sin(0.48 * x[1] + 0.72 * x[3] - 0.55 * x[5] + 0.15 * x[6]),
    Math.cos(0.32 * x[0] + 0.25 * x[3] - 0.4 * x[4] + 0.22 * x[6]),
  ]
  const hSym = useMemo(
    () =>
      spinSymmetrizedFeature(
        {
          rhoUp: rhoUpDemo,
          rhoDown: rhoDownDemo,
          gradSqUp: swapSpins ? 0.03 : 0.11,
          gradSqDown: swapSpins ? 0.11 : 0.03,
          tauUp: swapSpins ? 0.05 : 0.22,
          tauDown: swapSpins ? 0.22 : 0.05,
          gradSqTot: 0.24,
        },
        toySpinMlp,
      ),
    [rhoUpDemo, rhoDownDemo, swapSpins],
  )

  const theorem1Res = useMemo(
    () => verifyTheorem1SO3Invariance(alphaDeg, betaDeg, gammaDeg, 50000),
    [alphaDeg, betaDeg, gammaDeg],
  )

  const scalingRes = useMemo(
    () => computeCoordinateScalingCheck(scaleGamma, tcMode),
    [scaleGamma, tcMode],
  )

  // Precompute SVG paths for 16 radial basis envelopes (weighted by 4*pi*r^2 so all curves share [0, 1.5] probability-density amplitude)
  const rGrid = useMemo(() => Array.from({ length: 85 }, (_, i) => (i / 84) * 7.2), [])
  const radialCurves = useMemo(() => {
    return RADIAL_SCALES_BOHR.map((s, idx) => {
      const pts = rGrid.map((r) => {
        const yVal = 4 * Math.PI * r * r * radialBasisPhi(r, s)
        const xPx = 42 + (r / 7.2) * 320
        const yPx = 148 - Math.min(1.3, yVal) * 96
        return `${xPx.toFixed(1)},${yPx.toFixed(1)}`
      })
      return { idx, s, d: `M ${pts.join(' L ')}` }
    })
  }, [rGrid])

  return (
    <section id="skala-nonlocal-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '03 · 交互实验室 1 · 非局域算子与物理约束校验' : '03 · Interactive Lab 1 · Non-Local Kernel & Exact Constraints'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '径向基覆盖成键区、SO(3) 旋转不变性证明与 Tc > 0 涌现校验'
                : 'Bonding-Focused Radial Basis, Live Theorem 1 SO(3) Check & Coordinate Scaling'}
            </h2>
          </div>

          <GlassButton
            size="sm"
            icon={<RotateCcw />}
            onClick={() => {
              setChannelIdx(5)
              setRhoTotal(0.45)
              setLogitZ(0.0)
              setAlphaDeg(42)
              setBetaDeg(65)
              setGammaDeg(118)
              setSwapSpins(false)
              setScaleGamma(1.0)
              setTcMode('full-trained')
            }}
          >
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        {/* Row 1: Panel A (Radial Basis & Output Head) + Panel B (Theorem 1 SO(3) & Spin Symmetry) */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Panel A */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'A. 16 尺度径向基 Eq. (18)、核区抑制 Eq. (17) 与输出头' : 'A. 16-Scale Radial Basis (Eq. 18), Core Damping & Output Head'}
            </h3>

            <svg viewBox="0 0 385 178" className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]" role="img" aria-label="16 radial basis functions">
              {[0, 2, 4, 6].map((rVal) => {
                const x = 42 + (rVal / 7.2) * 320
                return (
                  <g key={rVal}>
                    <line x1={x} y1={16} x2={x} y2={148} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                    <text x={x} y={163} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                      {rVal} a₀
                    </text>
                  </g>
                )
              })}
              <line x1={42} y1={148} x2={362} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={42} y1={16} x2={42} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <text x={14} y={84} textAnchor="middle" transform="rotate(-90 14 84)" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
                4πr² φ_c(r)
              </text>

              {radialCurves.map((c) => {
                const active = c.idx === channelIdx
                return (
                  <path
                    key={c.idx}
                    d={c.d}
                    fill="none"
                    stroke={active ? '#e11d48' : isDark ? 'rgba(96,165,250,0.28)' : 'rgba(37,99,235,0.25)'}
                    strokeWidth={active ? 2.4 : 1.0}
                  />
                )
              })}
              <line
                x1={42 + (peakR / 7.2) * 320}
                y1={20}
                x2={42 + (peakR / 7.2) * 320}
                y2={148}
                stroke="#e11d48"
                strokeDasharray="3 3"
                strokeWidth="1.1"
              />
              <text x={358} y={28} textAnchor="end" fill="#e11d48" fontSize="10" fontFamily="var(--font-mono)">
                c={channelIdx + 1}/16 · s_c={sSelected.toFixed(3)} a₀ · peak=√2 s_c={peakR.toFixed(2)} a₀
              </text>
            </svg>

            <RangeSlider
              label={`${zh ? '径向通道 c' : 'Radial channel c'} = ${channelIdx + 1} (s_c = ${sSelected.toFixed(3)} a₀, 2s_c = ${(2 * sSelected).toFixed(2)} a₀)`}
              value={channelIdx}
              onChange={(v) => setChannelIdx(Math.round(v))}
              min={0}
              max={15}
              step={1}
              size="sm"
              color="#e11d48"
            />

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
              <div>
                <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                  {radialBasisPhi(0, sSelected).toFixed(4)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">φ_c(0) {zh ? '核心归零' : 'core cusp=0'}</div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                  {norm3d.toFixed(5)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">∫4πr²φ_c dr (≡1)</div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                  {dampingFactor.toFixed(3)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">exp(−ρ) @ ρ={rhoTotal.toFixed(2)}</div>
              </div>
            </div>

            <RangeSlider
              label={`${zh ? '格点总密度 ρ_i' : 'Grid total density ρ_i'} = ${rhoTotal.toFixed(2)} → exp(−ρ_i) = ${dampingFactor.toFixed(3)}`}
              value={rhoTotal}
              onChange={setRhoTotal}
              min={0}
              max={6}
              step={0.05}
              size="sm"
              color="#2563eb"
            />

            <RangeSlider
              label={`${zh ? '输出 head logit z_i' : 'Output logit z_i'} = ${logitZ.toFixed(2)} → f_θ = ${fEnh.toFixed(3)}, e_xc = ${eXcPoint.toFixed(4)}`}
              value={logitZ}
              onChange={setLogitZ}
              min={-6}
              max={6}
              step={0.1}
              size="sm"
              color="#059669"
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 's_c 在 [0.3023, 2.192] a₀ 均匀分布，使 2σ 覆盖从 H 到 Cs 等所有单键共价半径（Pyykkö & Atsumi）；r² 因子让 φ_c(0)=0 自动避开原子核附近高密度区，把表示容量留给化学成键区域。'
                : 'Sixteen s_c values span [0.3023, 2.192] a₀ so 2σ reaches the smallest to largest covalent radii (Pyykkö & Atsumi). Multiplying by r² forces φ_c(0)=0, suppressing nuclear cusps to focus on bonding regions.'}
            </p>
          </div>

          {/* Panel B: Theorem 1 SO(3) + Spin-swap */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'B. Theorem 1 实时 SO(3) 旋转不变性与自旋对称校验' : 'B. Live Theorem 1 SO(3) Rotation & Spin-Swap Invariance Verifier'}
            </h3>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '在浏览器中对 6 个三维格点（ℓ = 0,1,2,3 实球谐 + Eq. 18 径向基）真实执行下采样 Eq. (13) → 等变线性混合 Eq. (14) → 上采样 Eq. (15)，同时用 Z-Y-Z 欧拉角 (α,β,γ) 旋转所有格点与原子粗粒化中心 R_j：'
                : 'Executes Eqs. (13)–(15) in real time on a 6-point cloud around an atom (ℓ = 0..3 real spherical harmonics + Eq. 18 radial basis), rotating both grid points and coarse center R_j by Euler angles (α, β, γ):'}
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <RangeSlider label={`α = ${alphaDeg}°`} value={alphaDeg} onChange={(v) => setAlphaDeg(Math.round(v))} min={0} max={360} step={1} size="sm" color="#2563eb" />
              <RangeSlider label={`β = ${betaDeg}°`} value={betaDeg} onChange={(v) => setBetaDeg(Math.round(v))} min={0} max={180} step={1} size="sm" color="#2563eb" />
              <RangeSlider label={`γ = ${gammaDeg}°`} value={gammaDeg} onChange={(v) => setGammaDeg(Math.round(v))} min={0} max={360} step={1} size="sm" color="#2563eb" />
            </div>

            <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-3 dark:border-emerald-400/25">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                  {zh ? '旋转前后格点特征最大绝对偏差 max |h′(Qr) − h′(r)|' : 'Max |h′(Qr) − h′(r)| across all grid points & channels'}
                </span>
                <span className="font-mono-tech text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  {theorem1Res.maxAbsDiff.toExponential(2)} (≡ 0)
                </span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                <div>Pt 0 (rot=0): [{theorem1Res.unrotated[0].map((v) => v.toFixed(4)).join(', ')}]</div>
                <div>Pt 0 (rot=Q): [{theorem1Res.rotated[0].map((v) => v.toFixed(4)).join(', ')}]</div>
                <div>
                  {zh ? 'G=50k 消息数比：' : 'G=50k msg ratio: '}
                  {theorem1Res.speedupFactor.toLocaleString()}× ({zh ? '对比全连接' : 'vs O(G²)'})
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <Switch
                checked={swapSpins}
                onChange={setSwapSpins}
                size="sm"
                label={zh ? '交换输入自旋通道 (↑ ↔ ↓)' : 'Swap spin channels (↑ ↔ ↓)'}
                description={zh ? `当前输入 ρ=(${rhoUpDemo}, ${rhoDownDemo})` : `Current ρ=(${rhoUpDemo}, ${rhoDownDemo})`}
              />
              <div className="font-mono-tech text-xs text-slate-800 dark:text-slate-200">
                h_sym[0..2] = [{hSym.map((v) => v.toFixed(5)).join(', ')}]
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '由于 Eq. (8) 对两套自旋序的输出取算术平均，切换开关时 h_sym 保持逐位相等；同理 Eq. (28) 将全局旋转矩阵 Q 正交抵消，在任意三维角度下给出数值浮点精度级（~10⁻¹⁶）的精确不变性。'
                : 'Averaging both spin orderings in Eq. (8) keeps h_sym bit-identical when flipping ↑ ↔ ↓; likewise Theorem 1 cancels SO(3) rotations Q analytically down to ~10⁻¹⁶ floating-point precision.'}
            </p>
          </div>
        </div>

        {/* Row 2: Panel C Uniform Coordinate Scaling & Tc > 0 */}
        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? 'C. 均匀坐标缩放（Eqs. 39–45）与动能相关约束 Tc^GKS > 0 的涌现（Fig. 2b / Fig. 14）'
                  : 'C. Uniform Coordinate Scaling (Eqs. 39–45) & Emergent Tc^GKS Positivity (Fig. 2b / Fig. 14)'}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '对 1 电子参考密度 ρ_γ(r)=γ³ρ(γr) 施加精确几何缩放（∇ρ_γ←γ⁴∇ρ, τ_γ←γ⁵τ, w_γ←γ⁻³w），并用中心差分计算 γ=1 处的广义 KS 动能相关能 T_c^GKS[ρ]（Eq. 45）。'
                  : 'Applies exact uniform scaling ρ_γ(r) = γ³ρ(γr) on a normalized 1-electron density and evaluates T_c^GKS[ρ] = d/dγ (E_xc[ρ_γ, τ_γ]/γ)|_{γ=1} via Eq. (45).'}
              </p>
            </div>

            <GlassTabs<CoordinateScalingMode>
              aria-label="Coordinate scaling regime"
              size="sm"
              value={tcMode}
              onValueChange={setTcMode}
              options={[
                { value: 'full-trained', label: zh ? '全量训练模式 (Tc > 0)' : 'Full Dataset (Tc > 0)' },
                { value: 'tae25-only', label: zh ? '仅 TAE25 违背 (Tc < 0)' : 'TAE25-only Violated (Tc < 0)' },
                { value: 'lda-exact', label: zh ? '纯交换极限 f≡1 (Tc = 0)' : 'LDA Exact Limit (Tc = 0)' },
              ]}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col justify-center gap-3 lg:col-span-5">
              <RangeSlider
                label={`${zh ? '均匀缩放因子 γ' : 'Uniform scaling factor γ'} = ${scaleGamma.toFixed(2)} (${scaleGamma > 1 ? (zh ? '高密度压缩' : 'high-density compression') : scaleGamma < 1 ? (zh ? '低密度膨胀' : 'low-density expansion') : (zh ? '物理点 γ=1' : 'physical point γ=1')})`}
                value={scaleGamma}
                onChange={setScaleGamma}
                min={0.5}
                max={2.0}
                step={0.05}
                size="sm"
                color="#0284c7"
              />
              <MathFormula
                display
                tex={String.raw`\rho_{\gamma,i}\leftarrow\gamma^3\rho_i,\;\; \|\nabla\rho_{\gamma,i}\|\leftarrow\gamma^4\|\nabla\rho_i\|,\;\; \tau_{\gamma,i}\leftarrow\gamma^5\tau_i,\;\; T_c^{\mathrm{GKS}}[\rho] = \left.\frac{\mathrm{d}}{\mathrm{d}\gamma}\frac{E_{\mathrm{xc}}[\rho_\gamma,\tau_\gamma]}{\gamma}\right|_{\gamma=1}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-7">
              <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                  {scalingRes.electronCount.toFixed(5)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? '缩放后电子数 ∫ρ_γ dr (恒守恒=1)' : 'Scaled electron count ∫ρ_γ dr'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                  {scalingRes.excScaled.toFixed(4)} E_h
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  E_xc[ρ_γ, τ_γ] ({zh ? '缩放能量' : 'scaled energy'})
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                  {scalingRes.excOverGamma.toFixed(4)} E_h
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  E_xc[ρ_γ, τ_γ] / γ
                </div>
              </div>
              <div
                className={`rounded-xl border p-3 ${
                  scalingRes.satisfiesPositivity
                    ? 'border-emerald-600/30 bg-emerald-500/10'
                    : 'border-rose-600/30 bg-rose-500/10'
                }`}
              >
                <div
                  className={`font-mono-tech text-lg font-semibold ${
                    scalingRes.satisfiesPositivity
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {scalingRes.tcGks >= 0 ? '+' : ''}
                  {scalingRes.tcGks.toFixed(4)} E_h
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300">
                  T_c^GKS @ γ=1 ({scalingRes.satisfiesPositivity ? '≥ 0 ✓' : '< 0 ✗'})
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '审读注记：此演示滑杆以归一化解析氢样密度展示 Eqs. (39)–(45) 的标度微积分本质；在真实原子（H–Ar，Fig. 2b & Fig. 14）上，仅用 MSR-ACC/TAE25 训练时模型把能量补偿挪入非物理负动能相关（Ar 原子 T_c ≈ −7 E_h），而使用全量 40.9 万多样性数据训练后，跨所有 5 个随机种子均自发涌现出与纯 KS CCSD 反演参考曲线接近的正值 T_c^GKS > 0（Ar 约 +0.55 E_h）。'
              : 'Pedagogical note: this interactive check uses a normalized analytic reference density to illustrate the scaling calculus of Eqs. (39)–(45). On real H–Ar atoms (Fig. 2b & Fig. 14), TAE25-only models violate positivity heavily (Ar reaches ~−7 E_h), whereas full-dataset models recover Tc^GKS > 0 consistently across all 5 seeds (~+0.55 E_h for Ar), closely tracking pure-KS CCSD reference values.'}
          </p>
        </div>
      </GlassCard>
    </section>
  )
}
