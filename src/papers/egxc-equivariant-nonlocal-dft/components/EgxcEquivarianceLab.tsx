import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  eulerRotationMatrix,
  gemnetPolynomialEnvelope,
  radialFilterGamma,
  rotateVec3,
  softPartitionDensities,
  verifyEgxcSo3AndReadouts,
} from '../engine/egxcEngine'

type AblationPreviewMode = 'full' | 'no-gnn' | 'no-graph' | 'no-mgga'

export function EgxcEquivarianceLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Controls
  const [bondLength, setBondLength] = useState(2.3)
  const [asymmetry, setAsymmetry] = useState(0.35)
  const [lambda, setLambda] = useState(1.25)
  const [cutoffC, setCutoffC] = useState(4.5)
  const [filterK, setFilterK] = useState(3)
  const [normalizePart, setNormalizePart] = useState(true)

  // Euler angles SO(3)
  const [alphaDeg, setAlphaDeg] = useState(38)
  const [betaDeg, setBetaDeg] = useState(64)
  const [gammaDeg, setGammaDeg] = useState(125)
  const [ablationMode, setAblationMode] = useState<AblationPreviewMode>('full')

  // Compute partition curve along internuclear axis x in [-3.5, 3.5]
  const partitionProfile = useMemo(() => {
    const xs = Array.from({ length: 71 }, (_, i) => -3.5 + i * 0.1)
    const nucA: [number, number, number] = [-bondLength / 2, 0, 0]
    const nucB: [number, number, number] = [bondLength / 2, 0, 0]
    return xs.map((x) => {
      const r: [number, number, number] = [x, 0, 0]
      const gA = (1 + asymmetry) * Math.exp(-0.85 * Math.pow(x - nucA[0], 2))
      const gB = (1 - asymmetry) * Math.exp(-0.85 * Math.pow(x - nucB[0], 2))
      const rhoTot = 0.42 * (gA + gB) + 0.01
      const part = softPartitionDensities(r, [nucA, nucB], rhoTot, lambda)
      return {
        x,
        rhoTot,
        rhoA: normalizePart ? part.rhoParts[0] : rhoTot * part.alphas[0],
        rhoB: normalizePart ? part.rhoParts[1] : rhoTot * part.alphas[1],
        weightSum: normalizePart
          ? part.normalizedWeights[0] + part.normalizedWeights[1]
          : part.alphas[0] + part.alphas[1],
      }
    })
  }, [bondLength, asymmetry, lambda, normalizePart])

  // Compute radial filter Gamma_k(r) + envelope u(r/c)
  const radialProfile = useMemo(() => {
    const rs = Array.from({ length: 75 }, (_, i) => (i / 74) * (cutoffC * 1.1))
    return rs.map((r) => ({
      r,
      gammaK: radialFilterGamma(r, filterK, cutoffC, 6),
      gammaAlt: radialFilterGamma(r, filterK + 1, cutoffC, 6),
      env: r < cutoffC ? gemnetPolynomialEnvelope(r / cutoffC, 6) : 0,
    }))
  }, [cutoffC, filterK])

  // Full SO(3) pipeline verification
  const so3Res = useMemo(
    () =>
      verifyEgxcSo3AndReadouts({
        bondLength,
        asymmetry,
        lambda,
        cutoffC,
        alphaDeg,
        betaDeg,
        gammaDeg,
        gnnLayers: 3,
      }),
    [bondLength, asymmetry, lambda, cutoffC, alphaDeg, betaDeg, gammaDeg],
  )

  // Project rotated dimer nuclei & dipole orientation onto SVG 2D plane (x, z view with perspective y depth)
  const rotatedScene = useMemo(() => {
    const Q = eulerRotationMatrix(alphaDeg, betaDeg, gammaDeg)
    const half = bondLength / 2
    const nA = rotateVec3(Q, [-half, 0, 0])
    const nB = rotateVec3(Q, [half, 0, 0])
    // Dipole orientation vector along bond polarization axis
    const dipoleEnd = rotateVec3(Q, [asymmetry > 0 ? -1.4 : 1.4, 0.25, 0])
    return { nA, nB, dipoleEnd }
  }, [bondLength, asymmetry, alphaDeg, betaDeg, gammaDeg])

  const selectedEnergy =
    ablationMode === 'full'
      ? so3Res.eAblationCompare.full
      : ablationMode === 'no-gnn'
        ? so3Res.eAblationCompare.noGnn
        : ablationMode === 'no-graph'
          ? so3Res.eAblationCompare.noGraphReadout
          : so3Res.eAblationCompare.noMgGA

  const toSvgX = (x: number) => 42 + ((x + 3.5) / 7.0) * 326
  const toSvgY = (rho: number) => 148 - Math.min(1.15, rho) * 110

  const pathFrom = (pts: Array<{ x: number; val: number }>) =>
    `M ${pts.map((p) => `${toSvgX(p.x).toFixed(1)},${toSvgY(p.val).toFixed(1)}`).join(' L ')}`

  const rToX = (r: number) => 42 + (r / (cutoffC * 1.1)) * 326
  const gToY = (g: number) => 86 - Math.max(-1.05, Math.min(1.05, g)) * 58

  const gammaPath = (key: 'gammaK' | 'gammaAlt' | 'env') =>
    `M ${radialProfile.map((p) => `${rToX(p.r).toFixed(1)},${gToY(p[key]).toFixed(1)}`).join(' L ')}`

  const handleReset = () => {
    setBondLength(2.3)
    setAsymmetry(0.35)
    setLambda(1.25)
    setCutoffC(4.5)
    setFilterK(3)
    setNormalizePart(true)
    setAlphaDeg(38)
    setBetaDeg(64)
    setGammaDeg(125)
    setAblationMode('full')
  }

  return (
    <section id="egxc-equivariance-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '03 · 交互实验室 1 · 核中心软分块、径向滤波器与实时 SO(3) 等变校验'
                : '03 · Interactive Lab 1 · Soft Density Partitioning, Γ_k Filters & Live SO(3) Check'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '在浏览器中实时检验 Eqs. (10)–(22)：三维旋转等变误差仅 ~10⁻¹⁵ 与去核电荷反例对比'
                : 'Live Verification of Eqs. (10)–(22): Exact SO(3) Rotation Equivariance (~10⁻¹⁵) & Radial Cutoff'}
            </h2>
          </div>

          <GlassButton size="sm" icon={<RotateCcw />} onClick={handleReset}>
            {zh ? '重置参数' : 'Reset'}
          </GlassButton>
        </div>

        {/* Row 1: Panel A Soft Density Partitioning & Panel B Radial Envelope Gamma_k */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Panel A */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'A. 核中心软密度划分（Eqs. 10–11）与重复计数对比' : 'A. Soft Nuclear Partitioning (Eqs. 10–11)'}
              </h3>
              <Switch
                checked={normalizePart}
                onChange={setNormalizePart}
                size="sm"
                label={zh ? '归一化 Σ α_j' : 'Normalize Σ α_j'}
              />
            </div>

            <svg
              viewBox="0 0 385 174"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label="Soft density partitioning along bond axis"
            >
              {[-3, -2, -1, 0, 1, 2, 3].map((xv) => (
                <g key={xv}>
                  <line
                    x1={toSvgX(xv)}
                    y1={16}
                    x2={toSvgX(xv)}
                    y2={148}
                    stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'}
                  />
                  <text
                    x={toSvgX(xv)}
                    y={162}
                    textAnchor="middle"
                    fill={isDark ? '#94a3b8' : '#475569'}
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                  >
                    {xv}
                  </text>
                </g>
              ))}
              <line x1={42} y1={148} x2={368} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={42} y1={16} x2={42} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} />

              {/* Nuclei markers */}
              {[-bondLength / 2, bondLength / 2].map((nx, i) => (
                <g key={i}>
                  <line
                    x1={toSvgX(nx)}
                    y1={18}
                    x2={toSvgX(nx)}
                    y2={148}
                    stroke={i === 0 ? '#10b981' : '#3b82f6'}
                    strokeDasharray="3 3"
                    strokeOpacity={0.6}
                  />
                  <circle cx={toSvgX(nx)} cy={148} r={4} fill={i === 0 ? '#10b981' : '#3b82f6'} />
                </g>
              ))}

              {/* Total rho(x) */}
              <path
                d={pathFrom(partitionProfile.map((p) => ({ x: p.x, val: p.rhoTot })))}
                fill="none"
                stroke={isDark ? '#e2e8f0' : '#0f172a'}
                strokeWidth="2"
                strokeDasharray="5 3"
              />
              {/* rho_A(x) */}
              <path
                d={pathFrom(partitionProfile.map((p) => ({ x: p.x, val: p.rhoA })))}
                fill="none"
                stroke="#10b981"
                strokeWidth="2.2"
              />
              {/* rho_B(x) */}
              <path
                d={pathFrom(partitionProfile.map((p) => ({ x: p.x, val: p.rhoB })))}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.2"
              />

              <text x={48} y={28} fill={isDark ? '#e2e8f0' : '#0f172a'} fontSize="9.5" fontFamily="var(--font-mono)">
                -- ρ(x)   ─ ρ₁(x) (R₁)   ─ ρ₂(x) (R₂)
              </text>
              <text x={364} y={28} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                {normalizePart
                  ? 'Σ ρ_i/ρ ≡ 1.000'
                  : `Σ α_i @ mid = ${(2 * Math.exp(-Math.pow(bondLength / 2, 2) / (lambda * lambda))).toFixed(2)}`}
              </text>
            </svg>

            <RangeSlider
              label={`${zh ? '键长' : 'Bond distance'} R_AB = ${bondLength.toFixed(2)} a₀`}
              value={bondLength}
              onChange={setBondLength}
              min={1.2}
              max={3.6}
              step={0.05}
              size="sm"
              color="#10b981"
            />
            <RangeSlider
              label={`${zh ? '软分块宽度' : 'Soft partition scale'} λ = ${lambda.toFixed(2)} a₀`}
              value={lambda}
              onChange={setLambda}
              min={0.6}
              max={2.4}
              step={0.05}
              size="sm"
              color="#2563eb"
            />
            <RangeSlider
              label={`${zh ? '偶极电荷偏极度 δ' : 'Polarization asymmetry δ'} = ${asymmetry.toFixed(2)}`}
              value={asymmetry}
              onChange={setAsymmetry}
              min={0.0}
              max={0.6}
              step={0.05}
              size="sm"
              color="#8b5cf6"
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '打开归一化开关后（Eq. 10），无论键长 R_AB 与 λ 多近，任意点都有 ρ₁(r)+ρ₂(r) ≡ ρ(r)；若按原文 Eq. (13) 离散字面公式或 Eq. (20) 省去分母 Σ α_j，重叠区权重之和在短键处会大于 1。'
                : 'With normalization ON (Eq. 10), ρ₁ + ρ₂ ≡ ρ everywhere regardless of bond overlap. Switching it OFF exposes unnormalized α_i as used in Eq. (20) and printed verbatim in Eq. (13)’s discrete sum.'}
            </p>
          </div>

          {/* Panel B */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'B. 正弦/余弦径向频率滤波器 Γ_k(r) 与多项式包络（Eq. 14）' : 'B. Frequency Radial Filters Γ_k(r) & C² Envelope u(r/c) (Eq. 14)'}
            </h3>

            <svg
              viewBox="0 0 385 174"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label="Radial filter Gamma_k(r) and polynomial cutoff envelope"
            >
              <line x1={42} y1={86} x2={368} y2={86} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={42} y1={16} x2={42} y2={154} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line
                x1={rToX(cutoffC)}
                y1={18}
                x2={rToX(cutoffC)}
                y2={154}
                stroke="#f59e0b"
                strokeDasharray="4 3"
                strokeWidth="1.3"
              />
              <text x={rToX(cutoffC) - 4} y={150} textAnchor="end" fill="#f59e0b" fontSize="9.5" fontFamily="var(--font-mono)">
                cutoff c={cutoffC.toFixed(1)} a₀
              </text>

              {/* Envelope u(r/c) */}
              <path d={gammaPath('env')} fill="none" stroke={isDark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.5)'} strokeDasharray="4 3" strokeWidth="1.5" />
              {/* Neighboring mode k+1 */}
              <path d={gammaPath('gammaAlt')} fill="none" stroke={isDark ? 'rgba(96,165,250,0.4)' : 'rgba(37,99,235,0.35)'} strokeWidth="1.4" />
              {/* Active Gamma_k(r) */}
              <path d={gammaPath('gammaK')} fill="none" stroke="#e11d48" strokeWidth="2.3" />

              <text x={48} y={28} fill="#e11d48" fontSize="9.5" fontFamily="var(--font-mono)">
                Γ_{filterK}(r) ({filterK % 2 === 0 ? 'even: sin' : 'odd: cos'})
              </text>
              <text x={205} y={28} fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="9.5" fontFamily="var(--font-mono)">
                Γ_{filterK + 1}(r)
              </text>
              <text x={364} y={28} textAnchor="end" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9.5" fontFamily="var(--font-mono)">
                -- u(r/c)
              </text>
            </svg>

            <RangeSlider
              label={`${zh ? '径向频率通道' : 'Filter index'} k = ${filterK} (${filterK % 2 === 0 ? 'sin(rπk/2c)' : 'cos(rπ(k+1)/2c)'})`}
              value={filterK}
              onChange={(v) => setFilterK(Math.round(v))}
              min={1}
              max={16}
              step={1}
              size="sm"
              color="#e11d48"
            />
            <RangeSlider
              label={`${zh ? '截断半径' : 'Cutoff radius'} c = ${cutoffC.toFixed(1)} a₀`}
              value={cutoffC}
              onChange={setCutoffC}
              min={2.5}
              max={6.0}
              step={0.1}
              size="sm"
              color="#f59e0b"
            />

            <MathFormula
              display
              tex={String.raw`\Gamma_k(r) = \begin{cases} \sin\!\left(\tfrac{r\pi k}{2c}\right) u\!\left(\tfrac{r}{c}\right), & k\text{ even} \\ \cos\!\left(\tfrac{r\pi (k+1)}{2c}\right) u\!\left(\tfrac{r}{c}\right), & k\text{ odd} \end{cases}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '作者指出（p. 5）：贝塞尔基在质心附近波动过度敏感；由于 DFT 电子密度在核尖峰处天然偏高，改用更稳定的三角频率基配合在 r = c 处一/二阶导均归零的 C² 光滑多项式包络 u(r/c)，能可靠维持 SCF 可微稳定性。'
                : 'Authors note (§4, p. 5) that Bessel filters are overly sensitive near centroids where electron density already peaks; sinusoidal filters with C² polynomial envelope u(r/c) yield cleaner gradients during SCF training.'}
            </p>
          </div>
        </div>

        {/* Row 2: Live SO(3) Equivariance & Readout Ablation Verifier */}
        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? 'C. 实时三维旋转 SO(3) 等变性与双路能量读出校验器（Eqs. 5–8, 13–22）'
                  : 'C. Live SO(3) Rotation Equivariance & Double-Readout Ablation Verifier (Eqs. 5–8, 13–22)'}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '将 60 点三维格点与双核同时施加 Z-Y-Z 欧拉旋转 Q(α,β,γ)，真实运行 H^(0) 卷积 + T=3 层 0/1/2 阶代数张量积消息传递 + g_NL 重加权积分与 l=0 图读出：'
                  : 'Rotates the 60-point 3D quadrature cloud + nuclei simultaneously by Q(α,β,γ), executing H^(0) convolution, T=3 equivariant layers (l=0,1,2), g_NL integration, and graph readout:'}
              </p>
            </div>

            <GlassTabs<AblationPreviewMode>
              aria-label="EG-XC readout ablation mode"
              size="sm"
              value={ablationMode}
              onValueChange={setAblationMode}
              options={[
                { value: 'full', label: zh ? '完整 EG-XC' : 'Full EG-XC' },
                { value: 'no-gnn', label: zh ? '去 GNN 消息传递' : 'No GNN' },
                { value: 'no-graph', label: zh ? '去图读出 ϵ_NL' : 'No Graph Readout' },
                { value: 'no-mgga', label: zh ? '去半局域 mGGA' : 'No mGGA' },
              ]}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              <RangeSlider label={`Euler α = ${alphaDeg}°`} value={alphaDeg} onChange={(v) => setAlphaDeg(Math.round(v))} min={0} max={360} step={1} size="sm" color="#4f46e5" />
              <RangeSlider label={`Euler β = ${betaDeg}°`} value={betaDeg} onChange={(v) => setBetaDeg(Math.round(v))} min={0} max={180} step={1} size="sm" color="#4f46e5" />
              <RangeSlider label={`Euler γ = ${gammaDeg}°`} value={gammaDeg} onChange={(v) => setGammaDeg(Math.round(v))} min={0} max={360} step={1} size="sm" color="#4f46e5" />

              {/* Rotated 2D projection schematic */}
              <svg viewBox="0 0 280 120" className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]" role="img" aria-label="Rotated dimer orientation">
                <line x1={140} y1={10} x2={140} y2={110} stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)'} strokeDasharray="3 3" />
                <line x1={20} y1={60} x2={260} y2={60} stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)'} strokeDasharray="3 3" />
                <line
                  x1={140 + rotatedScene.nA[0] * 35}
                  y1={60 - rotatedScene.nA[2] * 35}
                  x2={140 + rotatedScene.nB[0] * 35}
                  y2={60 - rotatedScene.nB[2] * 35}
                  stroke={isDark ? '#94a3b8' : '#475569'}
                  strokeWidth="2.2"
                />
                {/* Dipole l=1 vector arrow */}
                <line
                  x1={140}
                  y1={60}
                  x2={140 + rotatedScene.dipoleEnd[0] * 30}
                  y2={60 - rotatedScene.dipoleEnd[2] * 30}
                  stroke="#f43f5e"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <circle
                  cx={140 + rotatedScene.nA[0] * 35}
                  cy={60 - rotatedScene.nA[2] * 35}
                  r={Math.max(4, 7.5 + rotatedScene.nA[1] * 1.2)}
                  fill="#10b981"
                />
                <circle
                  cx={140 + rotatedScene.nB[0] * 35}
                  cy={60 - rotatedScene.nB[2] * 35}
                  r={Math.max(4, 7.5 + rotatedScene.nB[1] * 1.2)}
                  fill="#3b82f6"
                />
                <text x={10} y={18} fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
                  XZ Projection · R_rot[0]=({rotatedScene.nA.map((v) => v.toFixed(2)).join(', ')})
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-3 dark:border-emerald-400/25">
                <div className="font-mono-tech text-base font-bold text-emerald-700 dark:text-emerald-300">
                  {so3Res.h1VectorDiffMax.toExponential(2)}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  max ‖H^(0)1(Q·ρ) − Q·H^(0)1‖
                </div>
                <div className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? 'l=1 点云首层等变误差 ≡ 0' : 'Initial l=1 vector equivariance'}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-3 dark:border-emerald-400/25">
                <div className="font-mono-tech text-base font-bold text-emerald-700 dark:text-emerald-300">
                  {so3Res.hTDipoleDiffMax.toExponential(2)}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  max ‖H^(T)1(Q·ρ) − Q·H^(T)1‖
                </div>
                <div className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? 'T=3 层 GNN 传递后精确等变' : 'Exact equivariance after T=3 layers'}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-3 dark:border-emerald-400/25">
                <div className="font-mono-tech text-base font-bold text-emerald-700 dark:text-emerald-300">
                  {so3Res.energyInvarianceDiff.toExponential(2)}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  |E_XC[Q·ρ] − E_XC[ρ]|
                </div>
                <div className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? '全局能量 SO(3) 严格不变' : 'Global E_XC scalar invariance'}
                </div>
              </div>

              <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                  {so3Res.eGridPart.toFixed(4)} Eₕ
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  {zh ? '重加权 meta-GGA 网格积分' : 'Reweighted mGGA Integral'}
                </div>
                <div className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-400">
                  g_NL diff: {so3Res.gNLInvarianceDiff.toExponential(1)}
                </div>
              </div>

              <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                  {so3Res.eGraphPart.toFixed(4)} Eₕ
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  {zh ? 'l=0 全局图读出 ϵ_NL' : 'Graph Readout Σ ϵ_NL(H⁰)'}
                </div>
                <div className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-400">
                  ‖H^(0)‖₂ (0/1/2): {so3Res.h0NodeNorms.nuc0L0.toFixed(2)} / {so3Res.h0NodeNorms.nuc0L1.toFixed(2)} / {so3Res.h0NodeNorms.nuc0L2.toFixed(2)}
                </div>
              </div>

              <div className="rounded-xl border border-blue-600/25 bg-blue-500/10 p-3 dark:border-blue-400/25">
                <div className="font-mono-tech text-base font-bold text-blue-700 dark:text-blue-300">
                  {selectedEnergy.toFixed(4)} Eₕ
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  {zh ? `当前消融构型输出 (${ablationMode})` : `Selected Ablation (${ablationMode})`}
                </div>
                <div className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-400">
                  {ablationMode === 'no-mgga'
                    ? zh
                      ? '失去半局域主干 (3BPA 误差暴增 >18×)'
                      : 'Losing mGGA spikes 3BPA >18×'
                    : ablationMode === 'no-graph'
                      ? zh
                        ? '缺少直接多体读出 (3BPA 误差翻倍)'
                        : 'Missing graph readout (~2× error)'
                      : ablationMode === 'no-gnn'
                        ? zh
                          ? '无原子间消息传递 (仅核周各向异性)'
                          : 'No interatomic MP (atomic-range only)'
                        : zh
                          ? '完整协同：mGGA + 等变 MP + 图读出'
                          : 'Synergistic full double readout'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
