import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { SKALA_ARCH_DIMS, SKALA_PARAM_BREAKDOWN } from '../engine/skalaEngine'

export function ArchitectureWalkthroughSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const localPct = (SKALA_PARAM_BREAKDOWN.local / SKALA_PARAM_BREAKDOWN.total) * 100
  const nonLocalPct = (SKALA_PARAM_BREAKDOWN.nonLocal / SKALA_PARAM_BREAKDOWN.total) * 100

  return (
    <section id="skala-architecture" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 神经网络架构与内嵌物理约束' : '02 · Neural Functional Architecture & Built-in Constraints'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从 O(G²) 全连接灾难到 O(N) 原子中心粗粒化算子（Extended Data Fig. 5）'
            : 'From O(G²) all-to-all bottlenecks to O(N) atom-centered coarse-point operators'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '一个包含数百个原子的分子通常需要 G ≈ 10⁴–10⁶ 个数值积分格点，直接在格点间做全连接消息传递在计算上不可行。Skala 受神经算子（Neural Operators）与原子簇展开（ACE）及快速多极子方法（FMM）启发，用核坐标处的粗粒化点作为信息枢纽：每个原子 j 的子格点仅与该原子中心 R_j 交互，靠跨原子的连续电子密度特征本身携带分子环境信息，从而天然保持随原子数线性扩展的 O(N) 网格评估复杂度。'
            : 'Molecules with up to several hundred atoms use G ≈ 10⁴–10⁶ integration grid points, making all-to-all communication prohibitive. Inspired by neural operators, Atomic Cluster Expansion (ACE), and the Fast Multipole Method (FMM), Skala routes non-local communication through coarse points placed at nuclear centers R_j. Each atomic sub-grid only talks to its own coarse point—cross-atom context enters through the continuous density features themselves—preserving linear O(N) grid scaling.'}
        </p>

        {/* Architecture Flow SVG (Extended Data Fig. 5a + 5b) */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {zh
                ? 'Extended Data Fig. 5 · Skala 前向张量流与 3 层等变非局域模块'
                : 'Extended Data Fig. 5 · Skala Tensor Pipeline & 3× Equivariant Non-Local Layer'}
            </span>
            <span className="font-mono-tech text-[11px]">
              D_hid = {SKALA_ARCH_DIMS.dHid} · D_nonl = {SKALA_ARCH_DIMS.dNonl} · L ={' '}
              {SKALA_ARCH_DIMS.numNonLocalLayers} · ℓ_max = {SKALA_ARCH_DIMS.lMax} · ν ={' '}
              {SKALA_ARCH_DIMS.nuCorrelationOrder}
            </span>
          </div>

          <svg
            viewBox="0 0 880 288"
            className="w-full min-w-[700px]"
            role="img"
            aria-label={zh ? 'Skala 神经网络架构流程图' : 'Skala neural network architecture diagram'}
          >
            <defs>
              <marker id="skala-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
            </defs>

            {/* Top Pipeline: Part 1 -> Split -> Part 2 (x3) -> Part 3 -> Eq. (1) */}
            {/* Box 1: Inputs */}
            <rect x="10" y="20" width="136" height="68" rx="12" fill={isDark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.1)'} stroke={isDark ? '#60a5fa' : '#2563eb'} strokeWidth="1.2" />
            <text x="78" y="40" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '7 个 meta-GGA 特征' : '7 meta-GGA features'}
            </text>
            <text x="78" y="56" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              log(x + 10⁻⁵)
            </text>
            <text x="78" y="74" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="10" fontFamily="var(--font-mono)">
              (G, 7)
            </text>

            <line x1="146" y1="54" x2="174" y2="54" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#skala-arrow)" />

            {/* Box 2: Part 1 Spin-Symmetry */}
            <rect x="176" y="16" width="150" height="76" rx="12" fill={isDark ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0.1)'} stroke={isDark ? '#34d399' : '#059669'} strokeWidth="1.2" />
            <text x="251" y="36" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? 'Part 1 · 自旋对称 MLP' : 'Part 1 · Spin-Sym MLP'}
            </text>
            <text x="251" y="53" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              [f(↑,↓) + f(↓,↑)] / 2
            </text>
            <text x="251" y="70" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="10" fontFamily="var(--font-mono)">
              (G, 256) → split (G′, C, 256)
            </text>

            <line x1="326" y1="54" x2="354" y2="54" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#skala-arrow)" />

            {/* Box 3: Part 2 Non-local x3 */}
            <rect x="356" y="16" width="176" height="76" rx="12" fill={isDark ? 'rgba(244,63,94,0.16)' : 'rgba(244,63,94,0.1)'} stroke={isDark ? '#fb7185' : '#e11d48'} strokeWidth="1.4" />
            <text x="444" y="36" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? 'Part 2 · 非局域交互层 ×3' : 'Part 2 · Non-Local Layers ×3'}
            </text>
            <text x="444" y="53" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              Down → ACE (ν=3) → Up
            </text>
            <text x="444" y="70" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="10" fontFamily="var(--font-mono)">
              (G′, C, 256) · skip + exp(−ρ)
            </text>

            <line x1="532" y1="54" x2="560" y2="54" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#skala-arrow)" />

            {/* Box 4: Part 3 Output MLP */}
            <rect x="562" y="16" width="142" height="76" rx="12" fill={isDark ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.1)'} stroke={isDark ? '#a78bfa' : '#7c3aed'} strokeWidth="1.2" />
            <text x="633" y="36" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? 'Part 3 · 增强因子 MLP' : 'Part 3 · Output MLP'}
            </text>
            <text x="633" y="53" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              σ_out = 2/(1+e^(−x/2))
            </text>
            <text x="633" y="70" textAnchor="middle" fill={isDark ? '#c4b5fd' : '#6d28d9'} fontSize="10" fontFamily="var(--font-mono)">
              f_θ ∈ (0, 2) · (G, 1)
            </text>

            <line x1="704" y1="54" x2="732" y2="54" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#skala-arrow)" />

            {/* Box 5: Numerical Integration */}
            <rect x="734" y="16" width="136" height="76" rx="12" fill={isDark ? 'rgba(245,158,11,0.16)' : 'rgba(245,158,11,0.1)'} stroke={isDark ? '#fbbf24' : '#d97706'} strokeWidth="1.2" />
            <text x="802" y="36" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '加权网格积分 Eq. (1)' : 'Grid Integral Eq. (1)'}
            </text>
            <text x="802" y="53" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              w_i = w̃_i π(r_i, R_j)
            </text>
            <text x="802" y="70" textAnchor="middle" fill={isDark ? '#fcd34d' : '#b45309'} fontSize="10" fontFamily="var(--font-mono)">
              E_xc^θ[ρ] → 标量能量
            </text>

            {/* Detail Panel for Single Non-local Layer (Fig. 5b) */}
            <rect
              x="16"
              y="116"
              width="848"
              height="158"
              rx="16"
              fill={isDark ? 'rgba(15,23,42,0.55)' : 'rgba(248,250,252,0.85)'}
              stroke={isDark ? 'rgba(251,113,133,0.35)' : 'rgba(225,29,72,0.28)'}
              strokeDasharray="5 4"
            />
            <text x="32" y="136" fill={isDark ? '#fda4af' : '#be123c'} fontSize="11" fontWeight="700">
              {zh
                ? '单层非局域模块内部解剖（Extended Data Fig. 5b · Eqs. 12–18）'
                : 'Inside One Non-Local Layer (Extended Data Fig. 5b · Eqs. 12–18)'}
            </text>

            {/* Sub-steps inside 5b */}
            {[
              {
                x: 30,
                w: 132,
                t: zh ? '① 降维投影 Eq. (12)' : '① Pre-down Eq. (12)',
                s: '256 → 16 (D_nonl)',
                b: '(G′, C, 16)',
              },
              {
                x: 184,
                w: 170,
                t: zh ? '② 粗粒化积分 Eq. (13)' : '② Downsample Eq. (13)',
                s: 'ϕ_c(‖r_kj‖) · Y_ℓ(r̂_kj) · w̃_k',
                b: 'H_jℓc : (2ℓ+1, 16)',
              },
              {
                x: 376,
                w: 162,
                t: zh ? '③ 对称缩并 Eq. (14)' : '③ Mix & ACE Eq. (14)',
                s: 'W_mix,ℓ + ν=3 对称张量积',
                b: '4-body (shared wts)',
              },
              {
                x: 560,
                w: 146,
                t: zh ? '④ 上采样回传 Eq. (15)' : '④ Upsample Eq. (15)',
                s: '⟨Y_ℓ(r̂_ij), W_up H⟩·ϕ_c',
                b: '(G′, C, 16)',
              },
              {
                x: 728,
                w: 122,
                t: zh ? '⑤ 核区衰减 Eq. (17)' : '⑤ Skip + exp(−ρ)',
                s: 'exp(−ρ_i) · h_post-up',
                b: '[h^(l), …] → 256',
              },
            ].map((step, idx, arr) => (
              <g key={step.t}>
                <rect
                  x={step.x}
                  y={150}
                  width={step.w}
                  height={72}
                  rx="10"
                  fill={isDark ? 'rgba(255,255,255,0.04)' : '#ffffff'}
                  stroke={isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.12)'}
                />
                <text x={step.x + step.w / 2} y={170} textAnchor="middle" fill={isDark ? '#f1f5f9' : '#0f172a'} fontSize="10.5" fontWeight="700">
                  {step.t}
                </text>
                <text x={step.x + step.w / 2} y={189} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                  {step.s}
                </text>
                <text x={step.x + step.w / 2} y={208} textAnchor="middle" fill={isDark ? '#fb7185' : '#e11d48'} fontSize="9.5" fontFamily="var(--font-mono)">
                  {step.b}
                </text>
                {idx < arr.length - 1 && (
                  <line
                    x1={step.x + step.w}
                    y1={186}
                    x2={arr[idx + 1].x - 2}
                    y2={186}
                    stroke={isDark ? '#94a3b8' : '#475569'}
                    strokeWidth="1.2"
                    markerEnd="url(#skala-arrow)"
                  />
                )}
              </g>
            ))}

            {/* Skip line at bottom */}
            <path
              d="M 46 222 L 46 254 L 789 254 L 789 224"
              fill="none"
              stroke={isDark ? '#60a5fa' : '#2563eb'}
              strokeWidth="1.2"
              strokeDasharray="4 3"
              markerEnd="url(#skala-arrow)"
            />
            <text x="415" y="248" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="10" fontFamily="var(--font-mono)">
              skip connection: h_i^(l) (G′, C, 256) ⊕ exp(−ρ_i) · h_post-up,i → h_i^(l+1) (G′, C, 256)
            </text>
          </svg>
        </div>

        {/* Parameter Budget Split */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-900 dark:text-white">
              {zh
                ? `参数分配剖析（§3.1 · 总计 ${SKALA_PARAM_BREAKDOWN.total.toLocaleString()} 参数）`
                : `Parameter Budget Split (§3.1 · ${SKALA_PARAM_BREAKDOWN.total.toLocaleString()} total parameters)`}
            </span>
            <span className="font-mono-tech text-slate-600 dark:text-slate-300">
              Local: {SKALA_PARAM_BREAKDOWN.local.toLocaleString()} ({localPct.toFixed(1)}%) · Non-local:{' '}
              {SKALA_PARAM_BREAKDOWN.nonLocal.toLocaleString()} ({nonLocalPct.toFixed(1)}%)
            </span>
          </div>
          <div className="mt-2 flex h-3.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <div className="bg-blue-600" style={{ width: `${localPct}%` }} title={`Local ${localPct.toFixed(1)}%`} />
            <div className="bg-rose-500" style={{ width: `${nonLocalPct}%` }} title={`Non-local ${nonLocalPct.toFixed(1)}%`} />
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {zh
              ? '仅占 14.0%（53,952 个）参数的非局域分支，在 Diet GMTKN55 五种子平均上把 WTMAD-2 误差砍掉了约 50%（Fig. 2a）。将自旋对称化放在 Part 1（Eq. 8）完成，还避免了后续较昂贵的非局域网络运行两次。'
              : 'Allocated just 14.0% (53,952) of total parameters, the non-local branch cuts Diet GMTKN55 WTMAD-2 error by ~50% across 5 seeds (Fig. 2a). Symmetrizing spin order up front in Part 1 (Eq. 8) avoids running the non-local layers twice.'}
          </p>
        </div>

        {/* Core Equations Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '1. 增强因子形式与内嵌物理约束（Eqs. 1, 10–11）' : '1. Enhancement Factor & Exact Constraints (Eqs. 1, 10–11)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{xc}}^{\theta}[\rho] = -\frac{3}{4}\left(\frac{6}{\pi}\right)^{\frac{1}{3}} \int \left(\rho^{(\uparrow)}(\mathbf{r})^{4/3} + \rho^{(\downarrow)}(\mathbf{r})^{4/3}\right) f_{\theta}[\mathbf{x}[\rho]](\mathbf{r})\,\mathrm{d}\mathbf{r}`}
            />
            <MathFormula
              display
              tex={String.raw`f_{\theta}[\mathbf{x}[\rho]](\mathbf{r}_i) = \sigma_{\mathrm{out}}(z_i) = \frac{2}{1 + \exp(-z_i / 2)} \in (0, 2)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '采用“LDA 交换能量密度 × 有界增强因子 f_θ”直接内嵌高密度均匀坐标缩放标度、尺寸一致性（Size-consistency）与 Lieb–Oxford 下界（f_θ ∈ (0,2)）。当输出 logit z_i = 0 时，σ_out(0) = 1，泛函精确退化为 Dirac LDA 交换，保证极端情况下的稳健底线。'
                : 'Multiplying the LDA exchange energy density by a bounded enhancement factor f_θ ∈ (0, 2) enforces high-density uniform coordinate scaling, size consistency, and the Lieb–Oxford lower bound. At z_i = 0, σ_out(0) = 1 reduces smoothly to Dirac LDA exchange.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '2. 半局域特征与自旋序不变性（Eqs. 5–8）' : '2. Semi-Local Inputs & Spin Symmetrization (Eqs. 5–8)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathbf{x}^{(\uparrow,\downarrow)}_i = \log\!\left(\left[\rho^{(\uparrow)}_i,\rho^{(\downarrow)}_i,\|\nabla\rho^{(\uparrow)}_i\|^2,\|\nabla\rho^{(\downarrow)}_i\|^2,\tau^{(\uparrow)}_i,\tau^{(\downarrow)}_i,\|\nabla\rho^{(\uparrow)}_i+\nabla\rho^{(\downarrow)}_i\|^2\right] + 10^{-5}\right)`}
            />
            <MathFormula
              display
              tex={String.raw`\mathbf{h}_i = \frac{f_{\mathrm{repr}}\!\left(\mathbf{x}^{(\uparrow,\downarrow)}_i\right) + f_{\mathrm{repr}}\!\left(\mathbf{x}^{(\downarrow,\uparrow)}_i\right)}{2} \in \mathbb{R}^{256}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '7 个典型 meta-GGA 标量先加 ε=10⁻⁵ 取对数压缩跨数量级尺度，再用共享权重 Swish MLP（Eq. 7）对 (↑,↓) 与 (↓,↑) 两次前向后取平均，从代数上严格保证交换自旋通道标签结果完全不变。'
                : 'Seven standard meta-GGA scalars are log-transformed with ε = 10⁻⁵, passed through a shared Swish MLP (Eq. 7) under both (↑,↓) and (↓,↑) orderings, and averaged to guarantee exact spin-swap symmetry.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '3. 多极矩下采样、ACE 对称缩并与核区抑制（Eqs. 13–18）' : '3. Multipole Coarsening, ACE Contraction & Radial Basis (Eqs. 13–18)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathbf{H}_{j\ell c} = \sum_{k\in\mathcal{G}_j} \phi_c(\|\mathbf{r}_{kj}\|)\,Y_\ell(\widehat{\mathbf{r}_{kj}})\sum_{c'} W_{\mathrm{down},\ell c c'}\,h_{\mathrm{pre\text{-}down},k c'}\,\tilde{w}_k`}
            />
            <MathFormula
              display
              tex={String.raw`\phi_c(r) = \frac{2}{3\,(2\pi s_c^2)^{3/2}} \frac{r^2}{2s_c^2} \exp\!\left(-\frac{r^2}{2s_c^2}\right),\quad s_c \in [0.3023, 2.192]\,a_0`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '粗粒化特征 H_jℓc（ℓ=0..3）在物理上对应原子中心的张量多极矩；Eq. (14) 后接与原子序数无关的共享权重 ν=3 对称缩并（Eq. 14 节后），单层即可表达 4-体相互作用；径向基中的 r² 因子抑制近核高密度奇点、聚焦成键区域（2s_c 覆盖最小到最大共价半径），且残差更新前乘 exp(−ρ_i)（Eq. 17）。'
                : 'Coarse features H_jℓc (ℓ = 0..3) act as multipole moments at nuclear centers. Shared-weight ν = 3 symmetric contraction captures 4-body correlations without depending on nuclear charges Z; r² suppresses core cusps while 2s_c spans covalent radii, paired with exp(−ρ_i) near-core damping (Eq. 17).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '4. Theorem 1 (SO(3) 不变性) 与空间划分增强（Eqs. 21–28）' : '4. Theorem 1 (SO(3) Invariance) & Partition Augmentation (Eqs. 21–28)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\kappa(\mathbf{r}_1,\mathbf{r}_2) = \sum_{c_1,\ell} \phi_{c_1}(\|\mathbf{r}_1\|) \left\langle Y_\ell(\widehat{\mathbf{r}_1}), \sum_{c_2} C_{c_1,\ell,c_2}\phi_{c_2}(\|\mathbf{r}_2\|)Y_\ell(\widehat{\mathbf{r}_2}) \right\rangle`}
            />
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{xc}}[\rho] \approx \int \sum_j g\!\left(h'(\mathbf{r}; \mathbf{R}_j),\,h(\mathbf{x}(\mathbf{r}))\right)\pi(\mathbf{r},\mathbf{R}_j;\{\mathbf{R}_{j'}\})\,\mathrm{d}\mathbf{r}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'Theorem 1 通过 SO(3) 群上 Wigner D 矩阵正交积分证明：任意全域旋转不变二体核 κ(Qr₁,Qr₂)=κ(r₁,r₂) 均可展开为与下采样–上采样同构的双线性内积。训练时每步随机在 Becke (Treutler–Ahlrichs)、SSF 与线性标度 LKO 划分方案 π（∑_j π = 1）间切换（Sec. C.5），防止过拟合单一网格权重方案。'
                : 'Theorem 1 proves via Wigner D-matrix orthogonality over SO(3) that any rotationally invariant 2-body kernel κ(Qr₁, Qr₂) = κ(r₁, r₂) factors into the exact downsampling–upsampling bilinear form. Randomizing partition functions π (Becke–TA, SSF, LKO; Sec. C.5) during training keeps the continuum limit scheme-independent.'}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
