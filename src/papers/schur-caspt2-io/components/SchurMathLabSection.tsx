import { CheckCircle2, Play, Sigma } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassBadge, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import { runCaspt2Comparison, type LevelShiftMode } from '../engine/schurCaspt2Engine'

type SweepStep = 1 | 2 | 3

export function SchurMathLabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [sweepStep, setSweepStep] = useState<SweepStep>(2)

  // Interactive Schur-PCG Laboratory parameters
  const [shiftMode, setShiftMode] = useState<LevelShiftMode>('imaginary')
  const [shiftValue, setShiftValue] = useState<number>(0.15)
  const [couplingStrength, setCouplingStrength] = useState<number>(0.45)
  const [minDenominator, setMinDenominator] = useState<number>(0.12)
  const [caseHPct, setCaseHPct] = useState<number>(80)

  const sim = useMemo(() => {
    const nR = 18
    const frac = Math.min(0.88, Math.max(0.45, caseHPct / 100))
    const nH = Math.max(16, Math.round((nR * frac) / (1 - frac)))
    return runCaspt2Comparison({
      nR,
      nH,
      couplingStrength,
      minDenominator,
      shiftMode,
      shiftValue: shiftMode === 'none' ? 0 : shiftValue,
      tol: 1e-12,
      maxIter: 140,
    })
  }, [shiftMode, shiftValue, couplingStrength, minDenominator, caseHPct])

  const maxIters = Math.max(sim.standard.iterations, sim.schur.iterations, 4)
  const allResiduals = [
    ...sim.standard.residualNorms,
    ...sim.schur.residualNorms,
  ].filter((v) => v > 0)
  const minLog = Math.min(-13, Math.floor(Math.log10(Math.min(1e-12, ...allResiduals))))
  const maxLog = Math.max(1, Math.ceil(Math.log10(Math.max(1, ...allResiduals))))

  const toChartX = (iter: number) => 56 + (iter / maxIters) * 430
  const toChartY = (norm: number) => {
    const logVal = Math.log10(Math.max(1e-16, norm))
    const clamped = Math.min(maxLog, Math.max(minLog, logVal))
    return 190 - ((clamped - minLog) / (maxLog - minLog)) * 155
  }

  return (
    <section id="schur-math" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.62 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              <Sigma className="size-3.5" />
              <span>
                {zh
                  ? '§2.2 & §2.4 · Schur 补精确消元、三大保证与单遍无矩阵 Sp 算子'
                  : '§2.2 & §2.4 · Exact Schur Elimination, 3 Properties & One-Sweep Sp'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '不求逆矩阵的精确消元：从 Eqs. (1)–(5) 到无矩阵迭代'
                : 'Exact Elimination Without Matrix Inversion: Eqs. (1)–(5) & Matrix-Free Sp'}
            </h2>
          </div>
          <GlassBadge className="bg-emerald-600/12 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300">
            {zh ? '零额外浮点量 · 严格正定保持' : 'Zero Extra FLOPs · SPD Preserved'}
          </GlassBadge>
        </div>

        {/* Equations 1-5 Walkthrough Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-bold text-slate-800 dark:text-slate-200">
                {zh ? '1. CASPT2 SR 基线性方程组与对角 H 块' : '1. SR-Basis System & Diagonal Case H'}
              </span>
              <span className="font-mono-tech text-[11px] text-slate-500">Eqs. (1)–(3)</span>
            </div>
            <MathFormula
              display
              tex="(\hat{H}_0 - E_0)|\Psi_1\rangle = -\hat{P}_{\mathrm{SD}}\hat{H}|0\rangle \implies \mathbf{A}\mathbf{x}=\mathbf{b},\quad \mathbf{A}=\mathbf{D}+\mathbf{C}"
            />
            <MathFormula
              display
              tex="\mathbf{A}_{\mathrm{HH}}=\mathbf{D}_{\mathrm{H}}\ \text{(diagonal)},\qquad (\mathbf{D}_{\mathrm{H}})_{ij,ab} = \varepsilon_a + \varepsilon_b - \varepsilon_i - \varepsilon_j\ (+\text{shift})"
            />
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {zh
                ? '将振幅拆分为 x_H（Cases 12–13，BJAI±）与其余 R 区 x_R（Cases A–G）。因为 Case H 块内无 Fock 耦合，D_H 仅由准正则轨道能差构成，求逆退化为逐元素除法！'
                : 'Partitioning amplitudes into x_H (cases 12–13, BJAI±) and x_R (cases A–G), intra-H Fock coupling vanishes identically: inverting D_H reduces to element-wise division by orbital energy differences.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-bold text-slate-800 dark:text-slate-200">
                {zh ? '2. Schur 补消元与单次精确回代' : '2. Schur Complement & Single Back Substitution'}
              </span>
              <span className="font-mono-tech text-[11px] text-slate-500">Eqs. (4)–(5)</span>
            </div>
            <MathFormula
              display
              tex="\mathbf{S}\mathbf{x}_{\mathrm{R}} = \mathbf{b}_{\mathrm{R}} - \mathbf{A}_{\mathrm{RH}}\mathbf{D}_{\mathrm{H}}^{-1}\mathbf{b}_{\mathrm{H}},\qquad \mathbf{S} = \mathbf{A}_{\mathrm{RR}} - \mathbf{A}_{\mathrm{RH}}\mathbf{D}_{\mathrm{H}}^{-1}\mathbf{A}_{\mathrm{HR}}"
            />
            <MathFormula
              display
              tex="\mathbf{x}_{\mathrm{H}} = \mathbf{D}_{\mathrm{H}}^{-1}\!\left(\mathbf{b}_{\mathrm{H}} - \mathbf{A}_{\mathrm{HR}}\mathbf{x}_{\mathrm{R}}\right),\qquad \mathbf{g}_{\mathrm{H}} = 2(\mathbf{D}_{\mathrm{H}}^0 - \mathbf{D}_{\mathrm{H}})\mathbf{x}_{\mathrm{H}}"
            />
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {zh
                ? 'S 从不显式构造！每次迭代只需把 D_H^{-1} 在内存中逐块乘到 A_HR p 上；解析梯度响应方程 Aλ = g 复用同一套 Schur 求解器（无能级移动时 g_H ≡ 0）。'
                : 'S is never formed explicitly. Matrix-vector products apply D_H^{-1} in memory between R→H and H→R sweeps. Analytic gradient response Aλ = g uses the exact same solver (with g_H = 0 when unshifted).'}
            </p>
          </div>
        </div>

        {/* Three Practical Guarantees */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            {
              title: zh ? '性质 1 · SPD 与预条件继承' : 'Property 1 · SPD & Preconditioner',
              body: zh
                ? '若全矩阵 A 对称正定（SPD），则 Schur 补 S 亦必为 SPD；Eq. (4) 直接沿用 D_R⁻¹ 预条件与相同 PCG 收敛判据。'
                : 'If A is symmetric positive definite, S is also SPD. Eq. (4) uses the exact same PCG solver with D_R⁻¹ preconditioner.',
            },
            {
              title: zh ? '性质 2 · 残差恒等与 H 区清零' : 'Property 2 · Exact Residual Identity',
              body: zh
                ? '执行 Eq. (5) 回代后，全系统残差的 Case H 分量严格恒零（r_H ≡ 0），全残差范数与约化残差范数完全相等，收敛阈值含义不变。'
                : 'After Eq. (5) back substitution, the Case H residual vanishes identically (r_H ≡ 0) and ||r_full|| = ||r_reduced||.',
            },
            {
              title: zh ? '性质 3 · 全能级移动兼容' : 'Property 3 · Level-Shift Exactness',
              body: zh
                ? '实数、虚数与 σ^p 能级移动仅修改对角矩阵 D；只要按移动后对角元的精确倒数执行 D_H⁻¹，消元与变分修正均严格精确。'
                : 'Real, imaginary, and σ^p shifts modify only D. Applying the shifted inverse D_H⁻¹ keeps elimination and shift corrections exact.',
            },
          ].map((prop, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <div className="mb-1 flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="size-3.5 shrink-0" />
                <span>{prop.title}</span>
              </div>
              {prop.body}
            </div>
          ))}
        </div>

        {/* One-Sweep Sp Diagram (§2.4) */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 sm:text-base dark:text-white">
                {zh
                  ? '§2.4 OpenMolcas 实现核心：单遍无矩阵 Sp 计算流程'
                  : '§2.4 OpenMolcas Implementation: One-Sweep Matrix-Free Sp'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '标准 σ 与 Schur 复用同一对模块化耦合子程序，标准求解器结果比特级不变'
                  : 'Standard σ and Schur share the refactored coupling passes; standard solver stays bit-identical'}
              </p>
            </div>
            <GlassTabs<string>
              aria-label={zh ? '单遍步骤' : 'Sweep steps'}
              size="sm"
              value={String(sweepStep)}
              onValueChange={(v) => setSweepStep(Number(v) as SweepStep)}
              options={[
                { value: '1', label: zh ? '步骤 1: D_R p' : 'Step 1: D_R p' },
                { value: '2', label: zh ? '步骤 2: 上行 → 内存草稿' : 'Step 2: Upward → Scratch' },
                { value: '3', label: zh ? '步骤 3: −D_H⁻¹ 下行' : 'Step 3: Downward × −D_H⁻¹' },
              ]}
            />
          </div>

          <svg
            viewBox="0 0 680 140"
            className="w-full overflow-visible"
            role="img"
            aria-label={zh ? '单遍无矩阵 Sp 数据流图' : 'One-sweep Sp dataflow diagram'}
          >
            <defs>
              <marker id="schur-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={sweepStep === 2 ? '#d97706' : isDark ? '#64748b' : '#94a3b8'} />
              </marker>
              <marker id="schur-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={sweepStep === 3 ? '#10b981' : isDark ? '#64748b' : '#94a3b8'} />
              </marker>
            </defs>
            {/* Box 1: R vector p */}
            <rect
              x="14"
              y="26"
              width="148"
              height="84"
              rx="12"
              fill={
                sweepStep === 1
                  ? isDark
                    ? 'rgba(37,99,235,0.28)'
                    : 'rgba(37,99,235,0.14)'
                  : isDark
                    ? 'rgba(148,163,184,0.08)'
                    : 'rgba(15,23,42,0.04)'
              }
              stroke={sweepStep === 1 ? '#2563eb' : isDark ? '#475569' : '#94a3b8'}
              strokeWidth={sweepStep === 1 ? '2.2' : '1.3'}
            />
            <text x="88" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isDark ? '#f1f5f9' : '#0f172a'}>
              {zh ? 'R 区向量 p (A–G)' : 'R Vector p (A–G)'}
            </text>
            <text x="88" y="74" textAnchor="middle" fontSize="10" fill={isDark ? '#94a3b8' : '#475569'} fontFamily="ui-monospace, monospace">
              {zh ? '仅占 17.3% (FeP)' : 'Only 17.3% (FeP)'}
            </text>
            <text x="88" y="94" textAnchor="middle" fontSize="10" fill="#2563eb" fontFamily="ui-monospace, monospace">
              1. y ← A_RR p
            </text>

            {/* Arrow 1 -> 2 */}
            <path
              d="M 164 56 L 234 56"
              stroke={sweepStep === 2 ? '#d97706' : isDark ? '#64748b' : '#94a3b8'}
              strokeWidth={sweepStep === 2 ? '2.6' : '1.5'}
              markerEnd="url(#schur-arrow-amber)"
            />
            <text x="200" y="46" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={isDark ? '#fbbf24' : '#b45309'}>
              {zh ? '上行 A_HR p' : 'Upward A_HR p'}
            </text>

            {/* Box 2: In-Memory Scratch */}
            <rect
              x="240"
              y="22"
              width="200"
              height="92"
              rx="12"
              fill={
                sweepStep >= 2
                  ? isDark
                    ? 'rgba(245,158,11,0.22)'
                    : 'rgba(245,158,11,0.12)'
                  : isDark
                    ? 'rgba(148,163,184,0.08)'
                    : 'rgba(15,23,42,0.04)'
              }
              stroke={sweepStep >= 2 ? '#d97706' : isDark ? '#475569' : '#94a3b8'}
              strokeWidth={sweepStep >= 2 ? '2.2' : '1.3'}
            />
            <text x="340" y="48" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isDark ? '#fde68a' : '#92400e'}>
              {zh ? '内存草稿数组 (不落盘!)' : 'In-Memory Scratch (Zero Disk!)'}
            </text>
            <text x="340" y="68" textAnchor="middle" fontSize="10.5" fill={isDark ? '#f1f5f9' : '#0f172a'} fontFamily="ui-monospace, monospace">
              scratch ← A_HR p (1.6 GB FeP)
            </text>
            <text x="340" y="88" textAnchor="middle" fontSize="10" fill={sweepStep === 3 ? '#10b981' : isDark ? '#94a3b8' : '#475569'} fontFamily="ui-monospace, monospace">
              {zh ? '读出即乘 −D_H⁻¹（无额外向量）' : 'Scale by −D_H⁻¹ on read'}
            </text>

            {/* Arrow 2 -> 3 */}
            <path
              d="M 442 56 L 510 56"
              stroke={sweepStep === 3 ? '#10b981' : isDark ? '#64748b' : '#94a3b8'}
              strokeWidth={sweepStep === 3 ? '2.6' : '1.5'}
              markerEnd="url(#schur-arrow-emerald)"
            />
            <text x="477" y="46" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={isDark ? '#34d399' : '#047857'}>
              {zh ? '下行 A_RH' : 'Downward A_RH'}
            </text>

            {/* Box 3: Output Sp */}
            <rect
              x="516"
              y="26"
              width="150"
              height="84"
              rx="12"
              fill={
                sweepStep === 3
                  ? isDark
                    ? 'rgba(16,185,129,0.24)'
                    : 'rgba(16,185,129,0.14)'
                  : isDark
                    ? 'rgba(148,163,184,0.08)'
                    : 'rgba(15,23,42,0.04)'
              }
              stroke={sweepStep === 3 ? '#10b981' : isDark ? '#475569' : '#94a3b8'}
              strokeWidth={sweepStep === 3 ? '2.2' : '1.3'}
            />
            <text x="591" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isDark ? '#f1f5f9' : '#0f172a'}>
              {zh ? '结果 y = S p' : 'Output y = S p'}
            </text>
            <text x="591" y="75" textAnchor="middle" fontSize="10" fill={isDark ? '#a7f3d0' : '#065f46'} fontFamily="ui-monospace, monospace">
              A_RR p − A_RH D_H⁻¹ A_HR p
            </text>
            <text x="591" y="95" textAnchor="middle" fontSize="10" fill={isDark ? '#94a3b8' : '#475569'}>
              {zh ? 'PCG 仅对 R 区做内积/更新' : 'PCG ops touch R only'}
            </text>
          </svg>
        </div>

        {/* Live Browser-Side Schur-PCG vs Standard-PCG Laboratory */}
        <div className="mt-8 rounded-2xl border border-blue-500/25 bg-blue-500/[0.04] p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Play className="size-4 text-blue-700 dark:text-blue-400" />
              <h3 className="text-base font-semibold text-slate-950 sm:text-lg dark:text-white">
                {zh
                  ? '浏览器端实时验证：标准 PCG vs 无矩阵 Schur-PCG（含梯度响应）'
                  : 'Live Browser Verification: Standard PCG vs Matrix-Free Schur PCG & Gradient Response'}
              </h3>
            </div>
            <GlassBadge className="bg-slate-900 text-white dark:bg-blue-600">
              {zh ? '审读数值模型 · tol = 10⁻¹²' : 'Live Solver · tol = 10⁻¹²'}
            </GlassBadge>
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <GlassTabs<LevelShiftMode>
              aria-label={zh ? '能级移动类型' : 'Level shift mode'}
              size="sm"
              value={shiftMode}
              onValueChange={setShiftMode}
              options={[
                { value: 'none', label: zh ? '无移动 (None)' : 'No Shift' },
                { value: 'real', label: zh ? '实数移动 (Real)' : 'Real Shift' },
                { value: 'imaginary', label: zh ? '虚数移动 (Imag)' : 'Imaginary Shift' },
                { value: 'sigma-p', label: zh ? '正则 σ^p (p=2)' : 'σ^p Shift (p=2)' },
              ]}
            />
            <span className="text-[11px] text-slate-600 dark:text-slate-400">
              {shiftMode === 'sigma-p'
                ? zh
                  ? '注：按 Ref. 27 (p=2) 正则分母构造 D_k = D_k⁰ / (1 − exp(−(D_k⁰/σ)²))，仅修改对角元 D。'
                  : 'Note: Uses Ref. 27 (p=2) diagonal D_k = D_k⁰ / (1 − exp(−(D_k⁰/σ)²)); modifies D only.'
                : zh
                  ? '自由拖动下方耦合强度、最小分母与 Case H 占比，观察收敛轨迹与定理偏差。'
                  : 'Drag coupling, intruder denominator, and Case H share to inspect convergence and exact theorems.'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Sliders */}
            <div className="flex flex-col gap-3.5 lg:col-span-4">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? '能级移动参数 (shift / σ)' : 'Level shift parameter (shift / σ)'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {shiftMode === 'none' ? '0.00' : shiftValue.toFixed(2)} Eₕ
                  </span>
                </div>
                <RangeSlider
                  aria-label="shift"
                  label=""
                  showValue={false}
                  min={0.0}
                  max={0.6}
                  step={0.05}
                  value={shiftValue}
                  onChange={setShiftValue}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? '非对角 Fock 耦合强度 γ' : 'Off-diagonal Fock coupling γ'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {couplingStrength.toFixed(2)}
                  </span>
                </div>
                <RangeSlider
                  aria-label="coupling"
                  label=""
                  showValue={false}
                  min={0.05}
                  max={1.1}
                  step={0.05}
                  value={couplingStrength}
                  onChange={setCouplingStrength}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? 'Case H 最小能量分母 d_min（入侵态）' : 'Smallest Case H denominator d_min'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {minDenominator.toFixed(2)} Eₕ
                  </span>
                </div>
                <RangeSlider
                  aria-label="minDenominator"
                  label=""
                  showValue={false}
                  min={0.04}
                  max={0.8}
                  step={0.02}
                  value={minDenominator}
                  onChange={setMinDenominator}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? 'Case H 维度占比 N_H / (N_R + N_H)' : 'Case H dimension share'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {caseHPct}% ({sim.config.nH}/{sim.config.nR + sim.config.nH})
                  </span>
                </div>
                <RangeSlider
                  aria-label="caseHPct"
                  label=""
                  showValue={false}
                  min={45}
                  max={88}
                  step={1}
                  value={caseHPct}
                  onChange={setCaseHPct}
                />
              </div>
            </div>

            {/* Residual Convergence Chart */}
            <div className="rounded-2xl border border-black/8 bg-white/80 p-4 lg:col-span-8 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {zh
                    ? 'PCG 对数残差收敛曲线：||r^(k)||₂ vs 迭代步数'
                    : 'PCG Log-Residual Convergence: ||r^(k)||₂ vs Iteration'}
                </span>
                <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                  {zh
                    ? `迭代步数：标准 ${sim.standard.iterations} 步 vs Schur ${sim.schur.iterations} 步`
                    : `Iterations: Standard ${sim.standard.iterations} vs Schur ${sim.schur.iterations}`}
                </span>
              </div>

              <svg
                viewBox="0 0 520 220"
                className="w-full overflow-visible"
                role="img"
                aria-label={zh ? '标准 PCG 与 Schur PCG 残差收敛曲线' : 'Standard vs Schur PCG residual convergence'}
              >
                {/* Y axis ticks */}
                {[0, -3, -6, -9, -12].map((exp) => {
                  if (exp < minLog || exp > maxLog) return null
                  const y = toChartY(10 ** exp)
                  return (
                    <g key={exp}>
                      <line
                        x1="56"
                        y1={y}
                        x2="486"
                        y2={y}
                        stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)'}
                        strokeDasharray="3 3"
                      />
                      <text
                        x="48"
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill={isDark ? '#94a3b8' : '#64748b'}
                        fontFamily="ui-monospace, monospace"
                      >
                        10^{exp}
                      </text>
                    </g>
                  )
                })}

                <line x1="56" y1="35" x2="56" y2="190" stroke={isDark ? '#475569' : '#94a3b8'} />
                <line x1="56" y1="190" x2="486" y2="190" stroke={isDark ? '#475569' : '#94a3b8'} />

                {/* Standard trajectory */}
                <polyline
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2.2"
                  strokeDasharray="5 3"
                  points={sim.standard.residualNorms
                    .map((r, i) => `${toChartX(i)},${toChartY(r)}`)
                    .join(' ')}
                />

                {/* Schur trajectory */}
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  points={sim.schur.residualNorms
                    .map((r, i) => `${toChartX(i)},${toChartY(r)}`)
                    .join(' ')}
                />

                {sim.schur.residualNorms.map((r, i) => (
                  <circle key={`s-${i}`} cx={toChartX(i)} cy={toChartY(r)} r="3" fill="#2563eb" />
                ))}

                {/* Legend */}
                <g transform="translate(80, 14)">
                  <line x1="0" y1="0" x2="22" y2="0" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 3" />
                  <text x="28" y="4" fontSize="10.5" fill={isDark ? '#cbd5e1' : '#334155'}>
                    {zh ? '标准全向量 PCG' : 'Standard Full PCG'}
                  </text>
                  <line x1="175" y1="0" x2="197" y2="0" stroke="#2563eb" strokeWidth="2.5" />
                  <text x="203" y="4" fontSize="10.5" fill={isDark ? '#93c5fd' : '#1d4ed8'}>
                    {zh ? '无矩阵 Schur PCG (仅迭代 R 区)' : 'Matrix-Free Schur PCG (R only)'}
                  </text>
                </g>

                <text x="271" y="210" textAnchor="middle" fontSize="10.5" fill={isDark ? '#94a3b8' : '#475569'}>
                  {zh ? 'PCG 迭代步 k' : 'PCG Iteration k'}
                </text>
              </svg>
            </div>
          </div>

          {/* Live Theorem Verification Readout Grid */}
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-6">
            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? 'SPD 保持 (A / S)' : 'SPD Check (A / S)'}
              </div>
              <div className="font-mono-tech text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {sim.isFullSPD && sim.isSchurSPD
                  ? zh
                    ? '均严格正定'
                    : 'Both SPD'
                  : `${sim.isFullSPD ? '✓' : '✗'} / ${sim.isSchurSPD ? '✓' : '✗'}`}
              </div>
            </div>

            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? '能量差 |ΔE₂|' : '|E₂(Schur)−E₂(Std)|'}
              </div>
              <div className="font-mono-tech text-sm font-bold text-slate-950 tabular-nums dark:text-white">
                {sim.e2Diff.toExponential(2)}
              </div>
            </div>

            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? '回代后 Case H 残差' : 'Post-Eq.(5) ||r_H||₂'}
              </div>
              <div className="font-mono-tech text-sm font-bold text-blue-700 tabular-nums dark:text-blue-400">
                {sim.postBackSubResidualHNorm.toExponential(2)}
              </div>
            </div>

            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? 'Eq. (6) 变分能量差' : 'Eq. (6) E2_var Diff'}
              </div>
              <div className="font-mono-tech text-sm font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                {sim.variationalE2Diff.toExponential(2)}
              </div>
            </div>

            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? '梯度 λ 误差 / ||g_H||' : 'Grad λ Diff / ||g_H||'}
              </div>
              <div className="font-mono-tech text-sm font-bold text-slate-950 tabular-nums dark:text-white">
                {sim.gradientResponse.lambdaMaxDiff.toExponential(1)} /{' '}
                {sim.gradientResponse.gHNorm === 0
                  ? '0'
                  : sim.gradientResponse.gHNorm.toExponential(1)}
              </div>
            </div>

            <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? '向量操作流量比' : 'Vector Traffic Ratio'}
              </div>
              <div className="font-mono-tech text-sm font-bold text-amber-700 tabular-nums dark:text-amber-400">
                {sim.vectorTrafficRatio.toFixed(2)}×
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
