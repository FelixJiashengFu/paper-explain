import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { TRAINING_FACTS } from '../data/dm21Data'
import {
  FEATURE_GROUPS,
  KCAL_PER_EV,
  reportedScfDeltaEPt2,
  teachMlpParameterCount,
  teachOptimalRotationAngle,
  teachRotationEnergy,
  teachScfDeltaEExact2Level,
  type TwoLevelInput,
} from '../engine/dm21Engine'

function polyline(points: Array<[number, number]>): string {
  return points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
}

export function ArchitectureLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [gapEv, setGapEv] = useState(4.0)
  const [fockEv, setFockEv] = useState(0.3)
  const [nOcc, setNOcc] = useState(2.0)
  const [nVirt, setNVirt] = useState(0.0)

  const params = teachMlpParameterCount()

  const input: TwoLevelInput = useMemo(
    () => ({
      nOcc,
      nVirt,
      epsOcc: -gapEv / 2,
      epsVirt: gapEv / 2,
      fockOv: fockEv,
    }),
    [nOcc, nVirt, gapEv, fockEv],
  )

  const pt2 = reportedScfDeltaEPt2(input)
  const exact = teachScfDeltaEExact2Level(input)
  const thetaOpt = teachOptimalRotationAngle(input)
  const ratio = pt2 === 0 ? 1 : exact / pt2

  const scfChart = useMemo(() => {
    const w = 480
    const h = 260
    const padL = 52
    const padR = 16
    const padT = 16
    const padB = 36
    const thetaMin = -0.5
    const thetaMax = 0.5
    const steps = 160
    const pts: Array<[number, number]> = []
    for (let i = 0; i <= steps; i += 1) {
      const theta = thetaMin + (i / steps) * (thetaMax - thetaMin)
      pts.push([theta, teachRotationEnergy(theta, input)])
    }
    const all = [...pts.map(([, e]) => e), pt2, exact, 0]
    const lo = Math.min(...all) - 0.12 * (Math.max(...all) - Math.min(...all) + 1e-6)
    const hi = Math.max(...all) + 0.12 * (Math.max(...all) - Math.min(...all) + 1e-6)
    const x = (t: number) => padL + ((t - thetaMin) / (thetaMax - thetaMin)) * (w - padL - padR)
    const y = (e: number) => padT + ((hi - e) / (hi - lo)) * (h - padT - padB)
    return {
      w, h, padL, padR, padT, padB, x, y, lo, hi,
      line: pts.map(([t, e]) => [x(t), y(e)] as [number, number]),
      optX: x(thetaOpt),
      optY: y(exact),
      pt2Y: y(pt2),
    }
  }, [input, pt2, exact, thetaOpt])

  return (
    <section id="dm21-architecture" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '04 · 架构与训练 · 只学交换–相关项' : '04 · Architecture & training · Learning only exchange–correlation'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '11 个特征 → 共享 MLP → 3 个增强因子 → 一个空间积分 + D3(BJ)'
            : '11 features → a shared MLP → 3 enhancement factors → one integral + D3(BJ)'}
        </h2>
        <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'DM21 不学密度、不学轨道，只学交换–相关能密度：每个网格点把 11 个由占据 KS 轨道算出的局域/非局域特征喂给同一个 MLP，输出三个有界增强因子 f_θ ∈ (0,2)，分别乘到 LDA 交换能密度、全范围 HF 交换能密度与 ω = 0.4 的范围分离 HF 交换能密度上，再对整个空间积分。因为用到了非局域的 e^HF、e^ωHF，它属于“局域范围分离杂化”，依赖占据轨道、成本约等于传统杂化泛函；因为没有任何特征感知长程色散，额外挂上 D3(BJ)（B3LYP 系数）。'
            : 'DM21 learns neither the density nor the orbitals — only the exchange–correlation energy density. At every grid point the same MLP maps 11 local/non-local features built from occupied KS orbitals to three bounded enhancement factors f_θ ∈ (0,2), multiplying the LDA exchange density, the full-range HF exchange density and the ω = 0.4 range-separated HF exchange density, which are then integrated over space. Because e^HF and e^ωHF are non-local it is a “local range-separated hybrid”, depends on occupied orbitals and costs about as much as traditional hybrids; because no feature senses long-range dispersion, a D3(BJ) term (B3LYP coefficients) is added on top.'}
        </p>

        {/* Pipeline */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[10px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {zh ? '① 网格点特征 x(r) ∈ ℝ¹¹' : '① Grid-point features x(r) ∈ ℝ¹¹'}
            </div>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {FEATURE_GROUPS.map((g) => (
                <li key={g.key} className="flex items-start gap-2">
                  <span className="mt-0.5 rounded bg-blue-500/10 px-1 font-mono-tech text-[10px] text-blue-700 dark:text-blue-300">
                    ×{g.count}
                  </span>
                  <MathFormula tex={g.tex} />
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden items-center justify-center text-slate-400 lg:flex">
            <ArrowRight className="size-5" />
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[10px] font-semibold tracking-wider text-violet-700 uppercase dark:text-violet-400">
              {zh ? '② 共享 MLP f_θ（逐点独立）' : '② Shared MLP f_θ (per point)'}
            </div>
            <ol className="mt-2 space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>1. log(|xᵢ| + 10⁻⁴)</li>
              <li>2. {zh ? '线性 + tanh → 256 维' : 'linear + tanh → 256'}</li>
              <li>3. {zh ? '6 层 MLP，宽 256（ELU + LayerNorm）' : '6 MLP layers, width 256 (ELU + LayerNorm)'}</li>
              <li>4. {zh ? '线性 → 3 → 缩放 sigmoid：0 < fᵢ < 2' : 'linear → 3 → scaled sigmoid: 0 < fᵢ < 2'}</li>
              <li>5. {zh ? '两种自旋排序各跑一次取平均' : 'run twice (both spin orderings), averaged'}</li>
            </ol>
            <p className="mt-2 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
              {zh ? '参数（权重+偏置）' : 'Parameters (weights+biases)'}:{' '}
              <strong className="text-slate-950 dark:text-white">{params.total.toLocaleString()}</strong> ≈ 4×10⁵
            </p>
          </div>
          <div className="hidden items-center justify-center text-slate-400 lg:flex">
            <ArrowRight className="size-5" />
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[10px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
              {zh ? '③ 积分 + 色散 → 自洽场' : '③ Integral + dispersion → SCF'}
            </div>
            <MathFormula
              display
              tex={String.raw`E^{\mathrm{MLP}}_{\mathrm{xc}}=\int f_\theta(x(\mathbf r))\cdot\begin{pmatrix}e^{\mathrm{LDA}}\\ e^{\mathrm{HF}}\\ e^{\omega\mathrm{HF}}\end{pmatrix}d^3r`}
            />
            <MathFormula display tex={String.raw`E^{\mathrm{DM21}}_{\mathrm{xc}}=E^{\mathrm{MLP}}_{\mathrm{xc}}+E_{\mathrm{D3(BJ)}}`} />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'Fock 矩阵由自动微分 (dE/dx) 与预存的特征导数 ∂x/∂Γ 相乘得到，接入 PySCF 做自洽场；RI 加速局域 HF 特征（aug-etb 辅助基）。'
                : 'The Fock matrix comes from automatic differentiation (dE/dx) times precomputed feature derivatives ∂x/∂Γ, interfaced to PySCF for SCF; RI accelerates the local HF features (aug-etb auxiliary basis).'}
            </p>
          </div>
        </div>

        {/* Three cards: features / objective / data */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '局域 HF 特征（式 S3）' : 'Local HF features (Eq. S3)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`e^{\omega\mathrm{HF}}_\sigma(\mathbf r)=-\frac{\Gamma^\sigma_{ac}\Gamma^\sigma_{bd}}{2}\iint\frac{\psi_a(\mathbf r)\psi_b(\mathbf r)\,\mathrm{erf}(\omega|\mathbf r-\mathbf r'|)}{|\mathbf r-\mathbf r'|}\psi_c(\mathbf r')\psi_d(\mathbf r')\,d^3r'`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'ω = 0.4 a.u. 由验证集表现经验选定；ω → ∞ 退化为全范围 HF 交换能密度。训练时用 aug-pc-3 精确积分，测试用 RI 近似（diet-GMTKN55-100 上平均误差仅变 0.01 kcal/mol 量级）。'
                : 'ω = 0.4 a.u. was chosen empirically on the validation set; ω → ∞ reduces to full-range HF exchange. Training uses exact aug-pc-3 integrals, testing uses RI (mean error shifts only at the 0.01 kcal/mol level on diet-GMTKN55-100).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '训练目标（式 S5）：回归 + 梯度正则' : 'Training objective (Eq. S5): regression + gradient regularisation'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathcal L=\mathbb E_r\!\left[(\Delta E^{\mathrm{DM21}}_{\mathrm{xc},r}-\Delta E^{*}_{\mathrm{xc},r})^2\right]+\lambda\,\mathbb E_s\!\left[\delta E_{\mathrm{SCF},s}^{\,2}\right],\quad \lambda=1`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '回归项让 2,235 个反应的反应能（产物减反应物的交换–相关能）对准高精度标签；梯度项要求从 B3LYP 轨道出发走一步 SCF 的能量变化尽量小——也就是让 B3LYP 轨道近似是网络 Fock 矩阵的本征轨道。'
                : 'The regression term matches reaction exchange–correlation energies (products minus reactants) for 2,235 reactions to high-accuracy labels; the gradient term asks the energy change of one SCF step from B3LYP orbitals to be small — i.e. B3LYP orbitals should nearly diagonalise the network’s Fock matrix.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '参数预算（按 SI S1.2 逐层计算）' : 'Parameter budget (layer by layer from SI S1.2)'}
            </h3>
            <table className="mt-2 w-full text-xs">
              <tbody>
                <tr className="border-b border-black/8 dark:border-white/10">
                  <td className="py-1.5 text-slate-600 dark:text-slate-400">{zh ? '输入层 11 → 256' : 'Input 11 → 256'}</td>
                  <td className="py-1.5 text-right font-mono-tech text-slate-950 dark:text-white">{params.inputLayer.toLocaleString()}</td>
                </tr>
                <tr className="border-b border-black/8 dark:border-white/10">
                  <td className="py-1.5 text-slate-600 dark:text-slate-400">{zh ? '6 层 256 → 256' : '6 layers 256 → 256'}</td>
                  <td className="py-1.5 text-right font-mono-tech text-slate-950 dark:text-white">{params.hiddenLayers.toLocaleString()}</td>
                </tr>
                <tr className="border-b border-black/8 dark:border-white/10">
                  <td className="py-1.5 text-slate-600 dark:text-slate-400">{zh ? '输出层 256 → 3' : 'Output 256 → 3'}</td>
                  <td className="py-1.5 text-right font-mono-tech text-slate-950 dark:text-white">{params.outputLayer.toLocaleString()}</td>
                </tr>
                <tr className="border-b border-black/8 dark:border-white/10">
                  <td className="py-1.5 font-semibold text-slate-900 dark:text-white">{zh ? '合计（权重+偏置）' : 'Total (weights+biases)'}</td>
                  <td className="py-1.5 text-right font-mono-tech font-semibold text-slate-950 dark:text-white">{params.total.toLocaleString()}</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-slate-600 dark:text-slate-400">{zh ? '若计入 LayerNorm 仿射' : 'With LayerNorm affine'}</td>
                  <td className="py-1.5 text-right font-mono-tech text-slate-700 dark:text-slate-300">
                    {(params.total + params.layerNormAffineIfPresent).toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {zh
                ? '原文只说“大约 4×10⁵ 个参数”；398,595 是按 11→256→6×256→3 逐层重算的结果，与原文口径一致。'
                : 'The paper only says “roughly 4×10⁵ parameters”; 398,595 is recomputed layer-by-layer for 11→256→6×256→3, matching that statement.'}
            </p>
          </div>
        </div>

        {/* ------------------------------ Lab 3 ------------------------------ */}
        <div className="mt-7 border-t border-black/10 pt-6 dark:border-white/10">
          <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
            {zh ? '交互实验室 3 · SCF 梯度正则化（式 S6）' : 'Interactive Lab 3 · SCF gradient regularisation (Eq. S6)'}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-950 dark:text-white">
            {zh
              ? '“网络泛函导数太吵没法自洽”的解法：用一步二阶微扰把轨道旋转的代价压小'
              : 'Curing noisy functional derivatives: make the cost of an orbital rotation small via a second-order step'}
          </h3>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '把正交变换写成 C ← C e^A（A 反对称），从 B3LYP 轨道出发做一步 Roothaan–Hall 迭代，把能量变化展开到 A 的二阶，再用“迭代后 Fock 矩阵被对角化”解出 A_ji = [CᵀFC]_ij / (ε_i − ε_j)，代回即得式 (S6)。它是一个 ≤ 0 的量：耦合 F_ov 越小、能隙 Δε 越大，一步迭代的能量下降越小。把它的平方加进损失，就等价于要求 B3LYP 轨道已经接近驻点，网络导数因此足够光滑、可自洽。下面的两能级模型把式 (S6) 与 2×2 精确轨道旋转放在一起对照——小耦合时两者几乎重合，耦合大时二阶公式会高估降幅。'
              : 'Writing the orthogonal update as C ← C e^A (A antisymmetric), expanding the energy change of one Roothaan–Hall step from B3LYP orbitals to second order in A, and solving “the updated Fock matrix is diagonal” gives A_ji = [CᵀFC]_ij / (ε_i − ε_j); substituting back yields Eq. (S6). It is ≤ 0: smaller coupling F_ov and larger gap Δε mean a smaller energy drop in one step. Squaring it in the loss asks B3LYP orbitals to already be near-stationary, keeping network derivatives smooth enough for SCF. The two-level model below compares Eq. (S6) with the exact 2×2 orbital rotation — they coincide for weak coupling, while the second-order formula overestimates the drop for strong coupling.'}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '两能级轨道旋转：δE(θ) 精确曲线 vs 式 (S6) 预测' : 'Two-level orbital rotation: exact δE(θ) vs the Eq. (S6) prediction'}
              </h4>
              <svg viewBox={`0 0 ${scfChart.w} ${scfChart.h}`} className="mt-2 h-auto w-full" role="img" aria-label="SCF two-level rotation energy">
                {[scfChart.lo, (scfChart.lo + scfChart.hi) / 2, 0, scfChart.hi].map((v, i) => (
                  <g key={i}>
                    <line x1={scfChart.padL} x2={scfChart.w - scfChart.padR} y1={scfChart.y(v)} y2={scfChart.y(v)} stroke="currentColor" strokeOpacity={Math.abs(v) < 1e-9 ? 0.45 : 0.1} strokeWidth={Math.abs(v) < 1e-9 ? 1.1 : 0.8} />
                    <text x={scfChart.padL - 6} y={scfChart.y(v) + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                      {v.toFixed(2)}
                    </text>
                  </g>
                ))}
                {[-0.5, -0.25, 0, 0.25, 0.5].map((t) => (
                  <text key={t} x={scfChart.x(t)} y={scfChart.h - 13} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
                    {t}
                  </text>
                ))}
                <line x1={scfChart.padL} x2={scfChart.w - scfChart.padR} y1={scfChart.pt2Y} y2={scfChart.pt2Y} stroke="#d97706" strokeWidth={1.6} strokeDasharray="6 4" />
                <polyline points={polyline(scfChart.line)} fill="none" stroke="#2563eb" strokeWidth={2.4} />
                <circle cx={scfChart.optX} cy={scfChart.optY} r={4} fill="#e11d48" stroke="white" strokeWidth={1} />
                <text x={scfChart.padL} y={11} fontSize={9} fill="currentColor" opacity={0.65}>
                  δE(θ) [eV]
                </text>
                <text x={scfChart.w - scfChart.padR} y={scfChart.h - 1} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.55}>
                  {zh ? '轨道旋转角 θ [rad]' : 'orbital rotation θ [rad]'}
                </text>
              </svg>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-1 w-4 rounded bg-blue-600" />
                  {zh ? '精确 δE(θ) = (n₁−n₂)[Δ sin²θ − F sin 2θ]' : 'exact δE(θ) = (n₁−n₂)[Δ sin²θ − F sin 2θ]'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-amber-600" style={{ borderTop: '2px dashed #d97706' }} />
                  {zh ? '式 (S6) 的 δE_PT2（水平线）' : 'Eq. (S6) δE_PT2 (horizontal)'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2 rounded-full bg-rose-600" />
                  {zh ? 'θ* 与精确极小值' : 'θ* and exact minimum'}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <RangeSlider
                label={`${zh ? '能隙 Δε = ε_virt − ε_occ' : 'gap Δε = ε_virt − ε_occ'} = ${gapEv.toFixed(2)} eV`}
                value={gapEv}
                onChange={setGapEv}
                min={0.5}
                max={12}
                step={0.1}
                size="sm"
                color="#2563eb"
              />
              <RangeSlider
                label={`${zh ? '耦合 F_ov = [CᵀFC]₁₂' : 'coupling F_ov = [CᵀFC]₁₂'} = ${fockEv.toFixed(2)} eV`}
                value={fockEv}
                onChange={setFockEv}
                min={0}
                max={1.5}
                step={0.01}
                size="sm"
                color="#d97706"
              />
              <RangeSlider
                label={`n_occ = ${nOcc.toFixed(2)}`}
                value={nOcc}
                onChange={setNOcc}
                min={0.5}
                max={2}
                step={0.05}
                size="sm"
                color="#7c3aed"
              />
              <RangeSlider
                label={`n_virt = ${nVirt.toFixed(2)}`}
                value={nVirt}
                onChange={setNVirt}
                min={0}
                max={1}
                step={0.05}
                size="sm"
                color="#059669"
              />

              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-base font-semibold text-amber-700 dark:text-amber-400">
                    {pt2.toFixed(4)} eV
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? '式 (S6) δE_PT2' : 'Eq. (S6) δE_PT2'} · {(pt2 * KCAL_PER_EV).toFixed(2)} kcal/mol
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-base font-semibold text-blue-700 dark:text-blue-400">
                    {exact.toFixed(4)} eV
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? '精确 2×2 极小值' : 'exact 2×2 minimum'} · {(exact * KCAL_PER_EV).toFixed(2)} kcal/mol
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                    {(ratio * 100).toFixed(1)}%
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? '精确 / 二阶（越接近 100% 越准）' : 'exact / PT2 (closer to 100% = better)'}
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                    {((thetaOpt * 180) / Math.PI).toFixed(2)}°
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? '最优旋转角 θ* = ½ atan(2F/Δε)' : 'optimal rotation θ* = ½ atan(2F/Δε)'}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '试试：把 F_ov 从 0 拖到 1.5 eV。F_ov = 0 时两条线都贴 0（B3LYP 轨道已是驻点）；F_ov 增大时 δE 按 −F²/Δ 变负，精确/二阶比值从 100% 下滑。这就是把 δE_SCF² 加进损失的含义：不是要 δE 大，而是让它接近 0。'
                  : 'Try dragging F_ov from 0 to 1.5 eV. At F_ov = 0 both sit at 0 (B3LYP orbitals are stationary); as F_ov grows δE falls like −F²/Δ and the exact/PT2 ratio drops from 100%. That is what adding δE_SCF² to the loss means: not making δE large, but keeping it near zero.'}
              </p>
            </div>
          </div>

          {/* Derivation */}
          <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '式 (S6) 的四步推导（SI S1.3.1）' : 'Four-step derivation of Eq. (S6) (SI S1.3.1)'}
            </h4>
            <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {zh ? '① 轨道正交更新与密度矩阵变化' : '① Orthogonal update and density-matrix change'}
                </p>
                <MathFormula display tex={String.raw`\delta C = C(e^A-I)=CA+\tfrac12 CA^2+O(A^3),\qquad \delta\Gamma=C\left(An-nA+\tfrac12(nA^2+A^2n-2AnA)\right)C^\top`} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {zh ? '② 用 F = ∂E/∂Γ 展开能量变化' : '② Expand the energy change with F = ∂E/∂Γ'}
                </p>
                <MathFormula display tex={String.raw`\delta E=\sum_{ij}[C^\top FC]_{ij}\left[(n_i-n_j)A_{ji}+\tfrac12\sum_k(n_i+n_j-2n_k)A_{jk}A_{ki}\right]+O(A^3)`} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {zh ? '③ 一步 SCF 后 Fock 矩阵被对角化' : '③ After one SCF step the Fock matrix is diagonal'}
                </p>
                <MathFormula display tex={String.raw`[C^\top FC]_{ij}=(\varepsilon_j-\varepsilon_i)A_{ij}+\varepsilon_i\delta_{ij}+O(A^2)\ \Rightarrow\ A_{ji}=\frac{[C^\top FC]_{ij}}{\varepsilon_i-\varepsilon_j}\ (i\ne j)`} />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {zh ? '④ 代回得式 (S6)' : '④ Substitute back to get Eq. (S6)'}
                </p>
                <MathFormula display tex={String.raw`\delta E_{\mathrm{SCF}}=\frac12\sum_{i\ne j}\frac{n_i-n_j}{\varepsilon_i-\varepsilon_j}\left|[C^\top FC]_{ij}\right|^2\ \le 0`} />
              </div>
            </div>
          </div>
        </div>

        {/* Training facts */}
        <div className="mt-7 border-t border-black/10 pt-6 dark:border-white/10">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
            {zh ? '训练配方（正文 + SI S1–S3 逐条核对）' : 'The training recipe (checked against main text + SI S1–S3)'}
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {TRAINING_FACTS.map((f) => (
              <div key={f.label.zh} className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="text-[11px] font-semibold tracking-wide text-blue-700 uppercase dark:text-blue-400">
                  {f.label[lang]}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{f.value[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
