import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { MODEL_SPECS } from '../data/vxcData'

export function VxcTheorySection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  return (
    <section id="vxc-theory" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 逆 DFT 与可微神经泛函理论推导' : '02 · Inverse DFT & Differentiable Neural XC Theory'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从 CI 密度到精确 v_xc(r)，再到保证可积性的泛函导数训练（Fig. 1 & Eqs. 1–8）'
            : 'From CI Densities to Exact v_xc(r) and Integrable Functional-Derivative Training'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '本文之所以仅用 5 个原子与 2 个二聚体即可跨分子泛化，核心在于利用 Hohenberg–Kohn 密度与外势/交换关联势之间的双射关系：密度微小改变就能激发交换关联势 v_xc(r) 的显著变化，因而 v_xc(r) 对局域电子结构环境的分辨力远高于标量能量或单一密度。'
            : 'Data efficiency from just five atoms and two dimers hinges on the Hohenberg–Kohn bijection between ground-state spin densities and the XC potential: small changes in ρ(r) produce large, spatially resolved signatures in v_xc(r), providing orders of magnitude denser supervision than scalar energies.'}
        </p>

        {/* Fig. 1 Pipeline SVG */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-white">
              {zh
                ? 'Fig. 1 · 量子多体 CI → 谱有限元逆 DFT → 神经交换关联泛函三步闭环'
                : 'Fig. 1 · Three-Stage Pipeline: HBCI → Spectral FE Inverse DFT → Neural XC Functional'}
            </span>
            <span className="font-mono-tech text-[11px]">
              ||ρ_CI − ρ_KS||_L2 &lt; 10⁻⁴ · −1/r far-field BC
            </span>
          </div>

          <svg
            viewBox="0 0 880 236"
            className="w-full min-w-[680px]"
            role="img"
            aria-label={zh ? 'Fig. 1 逆 DFT 训练神经泛函架构图' : 'Fig. 1 Inverse DFT to NN functional pipeline'}
          >
            <defs>
              <marker id="vxc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
            </defs>

            {/* Stage 1: CI */}
            <rect
              x="12"
              y="18"
              width="244"
              height="198"
              rx="16"
              fill={isDark ? 'rgba(59,130,246,0.12)' : 'rgba(59,130,246,0.08)'}
              stroke={isDark ? '#60a5fa' : '#2563eb'}
              strokeWidth="1.2"
            />
            <text x="134" y="42" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="12" fontWeight="700">
              {zh ? '1. 量子多体计算（HBCI）' : '1. Quantum Many-Body (HBCI)'}
            </text>
            <text x="134" y="64" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="11" fontFamily="var(--font-mono)">
              ĤΨ = EΨ,   Ψ = Σ_i c_i Φ_i
            </text>
            <text x="134" y="88" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5">
              {zh ? 'CAS(8e,8o) 参考 · cc-pCVQZ' : 'Up to CAS(8e,8o) · cc-pCVQZ'}
            </text>
            <text x="134" y="106" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5">
              {zh ? 'cc-pCVTZ/QZ Riemann ζ 外推 E' : 'cc-pCVTZ/QZ Riemann ζ CBS E'}
            </text>
            <rect
              x="28"
              y="128"
              width="212"
              height="70"
              rx="10"
              fill={isDark ? 'rgba(15,23,42,0.65)' : '#ffffff'}
              stroke={isDark ? 'rgba(96,165,250,0.3)' : 'rgba(37,99,235,0.22)'}
            />
            <text x="134" y="150" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
              {`{ρ↑(r), ρ↓(r)},  E`}
            </text>
            <text x="134" y="170" textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
              {zh ? '+ 核尖端微修正（消除高斯基振荡）' : '+ Nuclear Kato-cusp correction'}
            </text>

            <line x1="256" y1="117" x2="298" y2="117" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.5" markerEnd="url(#vxc-arrow)" />

            {/* Stage 2: Inverse DFT */}
            <rect
              x="300"
              y="18"
              width="268"
              height="198"
              rx="16"
              fill={isDark ? 'rgba(244,63,94,0.13)' : 'rgba(244,63,94,0.08)'}
              stroke={isDark ? '#fb7185' : '#e11d48'}
              strokeWidth="1.3"
            />
            <text x="434" y="42" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="12" fontWeight="700">
              {zh ? '2. 有限元逆 DFT 求解精确 v_xc' : '2. Inverse DFT (Spectral Finite Elements)'}
            </text>
            <text x="434" y="64" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="10.5" fontFamily="var(--font-mono)">
              min Σ_σ ∫ w(r)(ρ^σ − ρ_KS^σ)² dr
            </text>
            <text x="434" y="86" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
              {zh ? '• PDE 约束伴随优化（Chebyshev + CG + L-BFGS）' : '• PDE-constrained adjoint + L-BFGS'}
            </text>
            <text x="434" y="104" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
              {zh ? '• 4 阶谱元离散轨道 · 线性元离散势能' : '• 4th-order spectral FE ψ · linear FE v_xc'}
            </text>
            <text x="434" y="122" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
              {zh ? '• 统一闭壳层/开壳层 + −1/r 远场渐近条件' : '• Closed & open shells + −1/r far-field BC'}
            </text>
            <rect
              x="316"
              y="136"
              width="236"
              height="62"
              rx="10"
              fill={isDark ? 'rgba(15,23,42,0.65)' : '#ffffff'}
              stroke={isDark ? 'rgba(251,113,133,0.35)' : 'rgba(225,29,72,0.24)'}
            />
            <text x="434" y="158" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="11" fontWeight="700" fontFamily="var(--font-mono)">
              {`{v_xc↑(r), v_xc↓(r)},  E_xc (Eq. 4)`}
            </text>
            <text x="434" y="178" textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
              {zh ? '由 E − Σ T_s[ρ^σ] − E_H − ∫ρv_ext 导出' : 'E_xc = E − Σ T_s − E_H − ∫ρv_ext'}
            </text>

            <line x1="568" y1="117" x2="610" y2="117" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.5" markerEnd="url(#vxc-arrow)" />

            {/* Stage 3: NN XC */}
            <rect
              x="612"
              y="18"
              width="256"
              height="198"
              rx="16"
              fill={isDark ? 'rgba(16,185,129,0.13)' : 'rgba(16,185,129,0.08)'}
              stroke={isDark ? '#34d399' : '#059669'}
              strokeWidth="1.2"
            />
            <text x="740" y="42" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="12" fontWeight="700">
              {zh ? '3. 可微神经泛函训练（无 SCF）' : '3. Differentiable NN XC (No SCF)'}
            </text>
            <text x="740" y="64" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="10.5" fontFamily="var(--font-mono)">
              e_xc^NN = e_xc^base + e_x^UEG φ(ξ) G_NN
            </text>
            <text x="740" y="86" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
              {zh ? '• 输入：{ρ, ξ} (LDA) 或 {ρ, ξ, s} (GGA)' : '• Inputs: {ρ, ξ} (LDA) or {ρ, ξ, s} (GGA)'}
            </text>
            <text x="740" y="104" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
              {zh ? '• 反向传播求 v_xc^σ,NN = δe_xc^NN / δρ^σ' : '• Autograd v_xc^σ,NN = δe_xc^NN / δρ^σ'}
            </text>
            <text x="740" y="122" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10">
              {zh ? '• 3×80 ELU MLP（13.3k 参数）→ DFT-FE' : '• 3×80 ELU MLP (13.3k params) → DFT-FE'}
            </text>
            <rect
              x="628"
              y="136"
              width="224"
              height="62"
              rx="10"
              fill={isDark ? 'rgba(15,23,42,0.65)' : '#ffffff'}
              stroke={isDark ? 'rgba(52,211,153,0.35)' : 'rgba(5,150,105,0.24)'}
            />
            <text x="740" y="158" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
              ℒ = c·MSE(E_xc) + MSE(∫ρ v_xc)
            </text>
            <text x="740" y="178" textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
              {zh ? '严格保证路径积分可积性（p. 2 & 7）' : 'Guarantees path-integral integrability'}
            </text>
          </svg>
        </div>

        {/* Equations Breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'A. 有限元逆 DFT 变分问题与精确 E_xc（Eqs. 1–4）' : 'A. PDE-Constrained Inverse DFT & Exact E_xc (Eqs. 1–4)'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '针对由 HBCI 得到的精确自旋密度 {ρ↑, ρ↓}，以正权重 w(r)（增强低密度尾部权重）对 KS 密度残差进行极小化：'
                : 'Given accurate CI spin-densities {ρ↑, ρ↓}, inverse DFT minimizes the weighted density discrepancy subject to the Kohn–Sham eigenproblem:'}
            </p>
            <MathFormula
              display
              tex={String.raw`\arg\min_{\{v_{\mathrm{xc}}^{\uparrow}, v_{\mathrm{xc}}^{\downarrow}\}} \sum_{\sigma=\uparrow,\downarrow} \int w(\mathbf{r})\left(\rho^{\sigma}(\mathbf{r}) - \rho_{\mathrm{KS}}^{\sigma}(\mathbf{r})\right)^2 d\mathbf{r} \qquad (1)`}
            />
            <MathFormula
              display
              tex={String.raw`\left[-\frac{1}{2}\nabla^2 + v_{\mathrm{ext}}(\mathbf{r}) + v_{\mathrm{H}}(\mathbf{r}) + v_{\mathrm{xc}}^{\sigma}(\mathbf{r})\right]\psi_i^{\sigma}(\mathbf{r}) = \epsilon_i^{\sigma}\psi_i^{\sigma}(\mathbf{r}), \quad \rho_{\mathrm{KS}}^{\sigma} = \sum_i f_i^{\sigma}|\psi_i^{\sigma}|^2 \quad (2\text{--}3)`}
            />
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{xc}} = E - \sum_{\sigma=\uparrow,\downarrow} T_s[\rho^{\sigma}] - E_{\mathrm{H}}[\rho] - \int \rho(\mathbf{r}) v_{\mathrm{ext}}(\mathbf{r})\,d\mathbf{r} \qquad (4)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '高斯基组密度缺少原子核处 Kato 尖端与远场指数衰减，传统逆 DFT 会产生剧烈震荡；作者用完整谱有限元基组、核尖端微调以及 −1/r 远场边界条件彻底稳定了逆解。'
                : 'Complete spectral finite elements, small nuclear cusp corrections to Gaussian CI densities, and −1/r far-field boundary conditions remove the spurious basis-set oscillations common in Gaussian inverse DFT.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'B. NNLDA / NNGGA / NNGGA-UEG 与复合势能损失（Eqs. 5–8）' : 'B. Neural Ansätze & Composite Potential Loss (Eqs. 5–8)'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '神经网络不直接预测总能量密度，而是以 PW92 / PBE 为物理基底，以均匀电子气交换密度 e_x^UEG[ρ] 和自旋标度因子 φ(ξ) 缩放残差：'
                : 'Each network learns a multiplicative residual scaled by e_x^UEG[ρ] φ(ξ) on top of PW92 or PBE to retain coordinate- and spin-scaling tendencies:'}
            </p>
            <MathFormula
              display
              tex={String.raw`e_{\mathrm{xc}}^{\mathrm{NNLDA}}[\rho](\mathbf{r}) = e_{\mathrm{xc}}^{\mathrm{PW92}}[\rho](\mathbf{r}) + e_{\mathrm{x}}^{\mathrm{UEG}}[\rho](\mathbf{r})\,\phi(\mathbf{r})\,G^{\mathrm{NNLDA}}(\rho,\xi) \qquad (5)`}
            />
            <MathFormula
              display
              tex={String.raw`e_{\mathrm{xc}}^{\mathrm{NNGGA}}[\rho](\mathbf{r}) = e_{\mathrm{xc}}^{\mathrm{PBE}}[\rho](\mathbf{r}) + e_{\mathrm{x}}^{\mathrm{UEG}}[\rho](\mathbf{r})\,\phi(\mathbf{r})\,G^{\mathrm{NNGGA}}(\rho,\xi,s) \qquad (6)`}
            />
            <MathFormula
              display
              tex={String.raw`e_{\mathrm{xc}}^{\mathrm{NNGGA\text{-}UEG}}[\rho](\mathbf{r}) = e_{\mathrm{xc}}^{\mathrm{PBE}}[\rho](\mathbf{r}) + e_{\mathrm{x}}^{\mathrm{UEG}}[\rho](\mathbf{r})\,\phi(\mathbf{r})\,\tanh(s^{1.5})\,G^{\mathrm{NNGGA\text{-}UEG}}(\rho,\xi,s) \quad (8)`}
            />
            <MathFormula
              display
              tex={String.raw`\mathcal{L} = \frac{c}{M}\sum_{I=1}^{M}\left(E_{\mathrm{xc},I} - \int e_{\mathrm{xc}}^{\mathrm{NN}}[\rho_I]\,d\mathbf{r}\right)^2 + \frac{1}{M}\sum_{I=1}^{M}\sum_{\sigma=\uparrow,\downarrow}\left(\int \rho_I^{\sigma}(\mathbf{r})\left(v_{\mathrm{xc},I}^{\sigma}(\mathbf{r}) - v_{\mathrm{xc}}^{\sigma,\mathrm{NN}}[\rho_I](\mathbf{r})\right)d\mathbf{r}\right)^2 \quad (7)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '注：原文 Fig. 1 示意图框内将超参 c 写在了 MSE(ρ v_xc) 项上，而正文公式 Eq. (7) 如上式所示将 c 乘在 E_xc 误差项上；两项均具有 Energy² 量纲。'
                : 'Note: Fig. 1’s schematic places weight c on MSE(ρ v_xc), whereas Eq. (7) in the text writes c on the E_xc term; both terms share dimensions of Energy².'}
            </p>
          </div>
        </div>

        {/* 3 Model Specs Cards */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {MODEL_SPECS.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                  {m.id}
                </span>
                <span className="rounded-full bg-blue-500/12 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                  {m.totalParams.toLocaleString()} params
                </span>
              </div>
              <div className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">{zh ? '基底 / 输入：' : 'Base / Inputs: '}</span>
                  <span className="font-mono-tech">{m.baseFunctional} · {`{${m.inputs}}`}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">{zh ? 'UEG 因子：' : 'UEG Factor: '}</span>
                  <span className="font-mono-tech">{m.uegMultiplier}</span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400">{zh ? '网络结构：' : 'Network: '}</span>
                  <span className="font-mono-tech">{m.hiddenSpec}</span>
                </div>
                <div className="pt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {m.trainingSystems[lang]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
