import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { TABLE_I_MODEL_ABLATION, TABLE_II_SCF_CONVERGENCE } from '../data/ciderData'

export function TheoryArchitectureSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="cider-theory" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 物理约束理论框架与双端高效数值实现' : '02 · Physics-Constrained Theory & Dual GTO/PAW Algorithms'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从 O(N_grid²) 非局域卷积到分子密度拟合与固体 PAW+FFT 准线性求解'
            : 'From O(N_grid²) Nonlocal Convolutions to Density-Fitted GTO & Θ(N log N) PAW+FFT Evaluation'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '直接对 Eq. (18) 双重空间积分求值需要 O(N_grid²) 次核评估，在分子与周期性固体网格上完全不可行。CIDER23X 利用双位置依赖高斯核的可分离近似 Φ(a(r₂), b(r₁), r₁₂) ≈ ∑_{αβ} p_α^a(a(r₂)) p_β^b(b(r₁)) Φ_{αβ}(r₁₂)（Eq. 61），分别为高斯型轨道（PySCF）与平面波 PAW（GPAW）设计出精确解析梯度与应力的加速算法。'
            : 'Direct quadrature of Eq. (18) scales quadratically with grid points N_grid. CIDER23X leverages a Román–Pérez–Soler separable expansion Φ(a(r₂), b(r₁), r₁₂) ≈ ∑_{αβ} p_α^a(a(r₂)) p_β^b(b(r₁)) Φ_{αβ}(r₁₂) (Eq. 61) with even-tempered control points q_α = q₀ λ^α, unlocking two dedicated fast paths with exact analytical forces and stress.'}
        </p>

        {/* Dual-Path Architecture Flow SVG */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {zh
                ? 'CIDER23X 双代码计算架构：可分离高斯核展开（Sec. II.D–II.F）'
                : 'CIDER23X Dual-Code Architecture: Separable Kernel Convolution Pipeline (Sec. II.D–II.F)'}
            </span>
            <span className="font-mono-tech text-[11px]">
              PySCF (l_max=10, λ=1.6) · GPAW PAW (q_max=300, λ=1.8)
            </span>
          </div>

          <svg
            viewBox="0 0 880 284"
            className="w-full min-w-[700px]"
            role="img"
            aria-label={zh ? 'CIDER23X 分子与固体双端计算流程图' : 'CIDER23X molecular GTO and plane-wave PAW evaluation diagram'}
          >
            <defs>
              <marker id="cider-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
            </defs>

            {/* Left Node: Density + Orbitals -> Semilocal + theta_alpha */}
            <rect x="12" y="74" width="154" height="134" rx="14" fill={isDark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.1)'} stroke={isDark ? '#60a5fa' : '#2563eb'} strokeWidth="1.3" />
            <text x="89" y="98" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11.5" fontWeight="700">
              {zh ? 'Kohn–Sham 密度与轨道' : 'KS Density & Orbitals'}
            </text>
            <text x="89" y="118" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              n(r), |∇n(r)|, τ(r)
            </text>
            <text x="89" y="138" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="10" fontFamily="var(--font-mono)">
              → s(r), α(r), a(r), bᵢ(r)
            </text>
            <text x="89" y="158" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
              θ_α(r) = p_α^a(a(r)) · n(r)
            </text>
            <text x="89" y="178" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9" fontFamily="var(--font-mono)">
              q_α = q₀ λ^α (Eq. 62)
            </text>
            <text x="89" y="196" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9" fontFamily="var(--font-mono)">
              Ex[n↑,n↓]=½(Ex[2n↑]+Ex[2n↓])
            </text>

            {/* Split arrows to GTO (top) and PAW (bottom) */}
            <path d="M 166 118 L 210 66" fill="none" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#cider-arrow)" />
            <path d="M 166 164 L 210 214" fill="none" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#cider-arrow)" />

            {/* Top Path: Molecular GTO (PySCF) */}
            <rect x="214" y="14" width="444" height="112" rx="14" fill={isDark ? 'rgba(16,185,129,0.1)' : 'rgba(16,185,129,0.08)'} stroke={isDark ? '#34d399' : '#059669'} strokeWidth="1.3" />
            <text x="230" y="34" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="11" fontWeight="700">
              {zh ? '分子高斯轨道路径 (PySCF · Sec. II.E)' : 'Molecular GTO Path (PySCF · Sec. II.E)'}
            </text>

            {[
              { x: 226, w: 132, t: '1. Becke + Lebedev', s: 'W_A(r) θ_α → θ^A_{α,L}(r)', b: 'proj onto χ_{A,L,μ}' },
              { x: 370, w: 138, t: '2. Analytic Gaussian', s: '∬ Φ_{αβ} χ_μ ξ_ν d³r₁d³r₂', b: '→ F^A_{β,L,ν} (Eq. 76)' },
              { x: 520, w: 126, t: '3. 1D Radial Splines', s: 'sort r_gA → F_β(r_g)', b: 'Θ(N_grid N_atom N_β l²_max)' },
            ].map((box, i, arr) => (
              <g key={box.t}>
                <rect x={box.x} y={44} width={box.w} height={70} rx="9" fill={isDark ? 'rgba(15,23,42,0.65)' : '#ffffff'} stroke={isDark ? 'rgba(52,211,153,0.35)' : 'rgba(5,150,105,0.28)'} />
                <text x={box.x + box.w / 2} y={62} textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="10" fontWeight="700">{box.t}</text>
                <text x={box.x + box.w / 2} y={80} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9" fontFamily="var(--font-mono)">{box.s}</text>
                <text x={box.x + box.w / 2} y={99} textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="9" fontFamily="var(--font-mono)">{box.b}</text>
                {i < arr.length - 1 && (
                  <line x1={box.x + box.w} y1={79} x2={arr[i + 1].x - 2} y2={79} stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.2" markerEnd="url(#cider-arrow)" />
                )}
              </g>
            ))}

            {/* Bottom Path: Plane-Wave PAW (GPAW) */}
            <rect x="214" y="156" width="444" height="114" rx="14" fill={isDark ? 'rgba(139,92,246,0.12)' : 'rgba(139,92,246,0.08)'} stroke={isDark ? '#a78bfa' : '#7c3aed'} strokeWidth="1.3" />
            <text x="230" y="176" fill={isDark ? '#c4b5fd' : '#6d28d9'} fontSize="11" fontWeight="700">
              {zh ? '平面波 PAW 准线性路径 (GPAW · Sec. II.F)' : 'Plane-Wave PAW Path (GPAW · Sec. II.F)'}
            </text>

            {[
              { x: 226, w: 132, t: '1. Core ΔF_{A,β} Fit', s: 'reg {g^A_i, h^A_j} in k-space', b: 'θ̃^{aug} = θ̃ + ∑ C^A_{iα} g^A_i' },
              { x: 370, w: 138, t: '2. Reciprocal FFT', s: 'F̃^{aug}_β(k) = ∑_α Φ_{αβ}(k) θ̃^{aug}_α', b: 'Θ(N log N), k-pt indep.' },
              { x: 520, w: 126, t: '3. PAW Reconstruction', s: 'proj B^A_{jβ} → G̃, G¹_A, G̃¹_A', b: 'E_xc[ñ,G̃]+∑(E[n¹]-E[ñ¹])' },
            ].map((box, i, arr) => (
              <g key={box.t}>
                <rect x={box.x} y={186} width={box.w} height={72} rx="9" fill={isDark ? 'rgba(15,23,42,0.65)' : '#ffffff'} stroke={isDark ? 'rgba(167,139,250,0.35)' : 'rgba(124,58,237,0.28)'} />
                <text x={box.x + box.w / 2} y={204} textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="10" fontWeight="700">{box.t}</text>
                <text x={box.x + box.w / 2} y={222} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="8.8" fontFamily="var(--font-mono)">{box.s}</text>
                <text x={box.x + box.w / 2} y={241} textAnchor="middle" fill={isDark ? '#c4b5fd' : '#6d28d9'} fontSize="8.8" fontFamily="var(--font-mono)">{box.b}</text>
                {i < arr.length - 1 && (
                  <line x1={box.x + box.w} y1={222} x2={arr[i + 1].x - 2} y2={222} stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.2" markerEnd="url(#cider-arrow)" />
                )}
              </g>
            ))}

            {/* Converge arrows to GP -> 3D Cubic Splines -> Hybrid Surrogate */}
            <path d="M 658 76 L 696 122" fill="none" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#cider-arrow)" />
            <path d="M 658 212 L 696 164" fill="none" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#cider-arrow)" />

            <rect x="698" y="68" width="170" height="148" rx="14" fill={isDark ? 'rgba(245,158,11,0.14)' : 'rgba(245,158,11,0.1)'} stroke={isDark ? '#fbbf24' : '#d97706'} strokeWidth="1.3" />
            <text x="783" y="92" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11.5" fontWeight="700">
              {zh ? '加性 GP 与三次样条' : 'Additive GP → 3D Splines'}
            </text>
            <text x="783" y="114" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              x = [x₁, x₂, x₃, x₄, x₅]
            </text>
            <text x="783" y="134" textAnchor="middle" fill={isDark ? '#fcd34d' : '#b45309'} fontSize="10" fontFamily="var(--font-mono)">
              k = Σ_Cov k₁ Σ kᵢ kⱼ (Eq. 59)
            </text>
            <text x="783" y="156" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
              → ∑ 3D cubic splines
            </text>
            <text x="783" y="176" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="9.5" fontWeight="600" fontFamily="var(--font-mono)">
              e_x = e_x^LDA · F_x^CIDER
            </text>
            <text x="783" y="196" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9" fontFamily="var(--font-mono)">
              (1−α)E_x^base + αE_x^CIDER
            </text>
          </svg>
        </div>

        {/* 4 Core Equations Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '1. 精确自旋缩放与均匀坐标缩放（Eqs. 1, 5–12）' : '1. Exact Spin & Uniform Coordinate Scaling (Eqs. 1, 5–12)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{x}}[n_{\uparrow},n_{\downarrow}] = \frac{1}{2}E_{\mathrm{x}}[2n_{\uparrow}] + \frac{1}{2}E_{\mathrm{x}}[2n_{\downarrow}],\quad E_{\mathrm{x}}[n_{\lambda}] = \lambda E_{\mathrm{x}}[n]\;\;(n_{\lambda}(\mathbf{r}) = \lambda^{3}n(\lambda\mathbf{r}))`}
            />
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{x}}[n] = \int \mathrm{d}^3\mathbf{r}\,e_{\mathrm{x}}^{\mathrm{LDA}}(n(\mathbf{r}))\,F_{\mathrm{x}}(\mathbf{x}(\mathbf{r})),\quad e_{\mathrm{x}}^{\mathrm{LDA}}(n) = -\frac{3}{4}\left(\frac{3}{\pi}\right)^{1/3} n^{4/3}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '所有输入特征均满足尺度不变性 xᵢ[n_λ](r) = xᵢ[n](λr)（Eq. 8），包括约化梯度 s、等轨道指示器 α = (τ − τ_W)/τ₀（单电子体系 τ=τ_W 恒致 α≡0）以及非局域特征 Gᵢ，配合单点无噪声 UEG 约束 F_x(0)=1 确保高/低密度标度严格成立。'
                : 'Every feature satisfies xᵢ[n_λ](r) = xᵢ[n](λr) (Eq. 8)—including s, α = (τ − τ_W)/τ₀ (identically 0 for 1e systems), and Gᵢ—enforcing exact uniform scaling and the UEG limit F_x(0)=1 alongside spin scaling (Eq. 1).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '2. 简化双位置指数非局域特征 Gᵢ(r₁)（Eqs. 18–23）' : '2. Dual-Exponent Nonlocal Descriptors Gᵢ(r₁) (Eqs. 18–23)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`G_i(\mathbf{r}_1) = \left(\frac{B_i+B_0}{2}\right)^{3/2}\!\int \mathrm{d}^3\mathbf{r}_2\,\exp\!\left[-\big(a(\mathbf{r}_2)+b_i(\mathbf{r}_1)\big)|\mathbf{r}_1-\mathbf{r}_2|^2\right]n(\mathbf{r}_2)`}
            />
            <MathFormula
              display
              tex={String.raw`a[n](\mathbf{r}) = \pi\left(\frac{n}{2}\right)^{2/3}\!\left[B_0 + C_0\left(\frac{\tau}{\tau_0}-1\right)\right],\quad a[n_\lambda](\mathbf{r}) = \lambda^2 a[n](\lambda\mathbf{r})`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '相比旧版球谐 CIDER（Eq. 15），CIDER23X 去掉球谐因子、新增采样端指数 a(r₂) 抑制近核高密度区对价层的非物理耦合。审读微积分核查注记：Eq. (18) 印刷前因子 ((Bᵢ+B₀)/2)^(3/2) 若直接代入 Eqs. (19)–(23) 在非自旋极化 UEG 处给出 1/√2；要使文本声明的 Gᵢ^UEG = 2 与 x_{i+2}(UEG)=0 精确成立，归一化因子应为 (Bᵢ+B₀)^(3/2)（差 2^(3/2) 倍，已在引擎单元测试中显式标明）。'
                : 'Dropping spherical harmonics from Eq. (15), a(r₂) damps core contributions when probing valence points. Editorial calculus audit: substituting Eqs. (19)–(23) verbatim with the printed prefactor ((Bᵢ+B₀)/2)^(3/2) yields 1/√2 in an unpolarized UEG; obtaining the paper’s stated Gᵢ^UEG = 2 (and x_{i+2}=0) requires (Bᵢ+B₀)^(3/2) (a 2^(3/2) factor, explicitly audited in ciderEngine.ts).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '3. 总能量 Nyström 稀疏 GP 与加性三维样条核（Eqs. 39–60）' : '3. Total-Energy Nyström GP & Additive 3D-Spline Kernel (Eqs. 39–60)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathrm{Cov}(E_{\mathrm{x}}^i,E_{\mathrm{x}}^j)\approx (\tilde{\mathbf{k}}^i)^T \widetilde{\mathbf{K}}^{-1}\tilde{\mathbf{k}}^j,\quad \tilde{k}^i_a = \sum_{g\in i} w^i_g (e_{\mathrm{x}}^{\mathrm{LDA}})^i_g k_{F_{\mathrm{x}}}(\mathbf{x}^i_g,\tilde{\mathbf{x}}_a)`}
            />
            <MathFormula
              display
              tex={String.raw`k_{\mathrm{NL\text{-}MGGA}}(\mathbf{x},\mathbf{x}') = \Sigma_{\mathrm{Cov}}\,k_1(x_1,x'_1)\sum_{i=2}^{5}\sum_{j=i+1}^{5} k_i(x_i,x'_i)k_j(x_j,x'_j)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '不再拟合非唯一的局域交换能量密度，而是利用协方差可加性直接拟合总交换能量差（Eq. A2–A3），并用旋转主元 Cholesky 从 ~10⁴ 格点压至 ~10² 个控制点（容差 10⁻⁵）。5 维 NL-MGGA 加性核仅含 C(4,2)=6 个三维积核，推理直接坍缩为 6 张三维三次样条查表求和。'
                : 'Instead of fitting non-unique energy densities, CIDER23X trains on exact total exchange energy differences via summed grid covariances, sparsified via pivoted Cholesky from ~10⁴ to ~10² control points (tol = 10⁻⁵). Eq. (59) sums 6 3D kernels, mapping post-training into 6 3D cubic splines.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '4. 广义 Kohn–Sham 非局域势与 PAW 耦合项（Eqs. 26–29, 96）' : '4. Generalized KS Potential & PAW Total Energy (Eqs. 26–29, 96)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\frac{\delta E_{\mathrm{xc}}}{\delta n(\mathbf{r})} = \frac{\partial e_{\mathrm{xc}}(\mathbf{r})}{\partial n(\mathbf{r})} + \frac{\partial e_{\mathrm{xc}}(\mathbf{r})}{\partial G(\mathbf{r})}\frac{\partial G(\mathbf{r})}{\partial n(\mathbf{r})} + \int \mathrm{d}^3\mathbf{r}' \frac{\partial e_{\mathrm{xc}}(\mathbf{r}')}{\partial G(\mathbf{r}')}\frac{\delta G(\mathbf{r}')}{\delta n(\mathbf{r})}`}
            />
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{xc}}[n] = E_{\mathrm{xc}}[\tilde{n},\tilde{G}] + \sum_A \left(E_{\mathrm{xc}}[n^1_A, G^1_A] - E_{\mathrm{xc}}[\tilde{n}^1_A, \tilde{G}^1_A]\right)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '虽然 δE_xc/δn 与 δE_xc/δτ 包含 r′ 积分非局域伴随项，但最终仍仅通过标准的 meta-GGA 矩阵元 V_μν^xc（Eq. 26）进入 KS 哈密顿量；PAW 形式下进一步附加 PASDW 力与应力修正（Eqs. 98, 100），使结构弛豫与带隙计算全流程自洽。'
                : 'Despite the nonlocal functional derivatives wrt n(r) and τ(r), the potential enters the KS matrix exclusively via the standard meta-GGA form V_μν^xc (Eq. 26). Within PAW, Eqs. (98) and (100) add exact PASDW force and stress terms for self-consistent relaxations.'}
            </p>
          </div>
        </div>

        {/* Table I & Table II: Why both tau and nonlocal features are required */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              Table I (p. 14) · {zh ? '1e 离域与 2e 导数不连续性分解消融 (MAD vs HF, kcal/mol)' : '1e Delocalization & 2e Derivative Discontinuity Ablation (MAD vs HF, kcal/mol)'}
            </h3>
            <div className="mt-2 overflow-x-auto rounded-xl border border-black/8 dark:border-white/10">
              <table className="w-full text-xs">
                <thead className="bg-white/70 dark:bg-white/[0.05]">
                  <tr>
                    <th className={thCls}>{zh ? '模型' : 'Model'}</th>
                    <th className={thCls}>{zh ? '非局域 Gᵢ' : 'Nonlocal Gᵢ'}</th>
                    <th className={thCls}>{zh ? '动能 τ' : 'Kinetic τ'}</th>
                    <th className={thCls}>1e Systemsᵃ</th>
                    <th className={thCls}>2e Systemsᵇ</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE_I_MODEL_ABLATION.map((r) => (
                    <tr
                      key={r.model}
                      className={`border-t border-black/8 dark:border-white/10 ${
                        r.model === 'NL-MGGA' ? 'bg-emerald-500/10 font-semibold' : ''
                      }`}
                    >
                      <td className={tdCls}>{r.model}</td>
                      <td className={tdCls}>{r.hasNonlocal ? '✓' : '—'}</td>
                      <td className={tdCls}>{r.hasTau ? '✓' : '—'}</td>
                      <td className={tdCls}>{r.mad1e.toFixed(1)}</td>
                      <td className={tdCls}>{r.mad2e.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'ᵃ H₂⁺、线型/三角 H₃²⁺ (0.7 Å) 相对孤立 H 原子（单电子体系 α≡0，SL-MGGA 无法分辨离域程度甚至退化为 4.8）；ᵇ He⁺、He 单重态、He 三重态间 3 组能量差（纯密度 NL-GGA 缺导数不连续性误差达 5.5）。只有同时包含 τ 与 Gᵢ 的 NL-MGGA 在两类体系双双最优。'
                : 'ᵃ H₂⁺, linear/triangular H₃²⁺ (0.7 Å) vs H atom (α≡0 leaves SL-MGGA at 4.8); ᵇ He⁺, He singlet, He triplet differences (pure-density NL-GGA misses integer derivative discontinuity at 5.5). NL-MGGA wins on both regimes.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              Table II (p. 15) · {zh ? 'GMTKN55 2,462 单点严苛 SCF 收敛稳定性统计' : 'GMTKN55 (2,462 Single Points) Tight SCF Convergence Stability'}
            </h3>
            <div className="mt-2 overflow-x-auto rounded-xl border border-black/8 dark:border-white/10">
              <table className="w-full text-xs">
                <thead className="bg-white/70 dark:bg-white/[0.05]">
                  <tr>
                    <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                    <th className={thCls}>{zh ? '基线' : 'Baseline'}</th>
                    <th className={thCls}>{zh ? '训练划分' : 'Split'}</th>
                    <th className={thCls}>{zh ? '未达 10⁻⁸ E_h 数' : 'Unconverged'}</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE_II_SCF_CONVERGENCE.map((r) => (
                    <tr
                      key={r.functional}
                      className={`border-t border-black/8 dark:border-white/10 ${
                        r.functional === 'NL-MGGA-DTR' ? 'bg-emerald-500/10 font-semibold' : ''
                      }`}
                    >
                      <td className={tdCls}>{r.functional}</td>
                      <td className={tdCls}>{r.baseline}</td>
                      <td className="px-2.5 py-1.5 text-[11px] text-slate-600 dark:text-slate-300">{r.trainingSplit}</td>
                      <td className={tdCls}>{r.unconvergedCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '阈值：总能量 10⁻⁸ E_h、轨道梯度 10⁻⁴ E_h。将基线由 Chachiyo 换为 PBE（NL-MGGA-PBE）并将训练集改为基于 82 泛函误差核枢轴 Cholesky 挑选的多样性划分（DTR，225 训练/75 验证/1205 测试）后，NL-MGGA-DTR 在全库实现 0 例未收敛（除 10 例外均达 10⁻⁹ E_h）。'
                : 'Tight thresholds: 10⁻⁸ E_h energy & 10⁻⁴ E_h orbital gradient. Switching Chachiyo→PBE baseline and using pivoted-Cholesky diverse training (DTR: 225/75/1205) eliminates all failures (0/2462; 2452 converge to 10⁻⁹ E_h).'}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
