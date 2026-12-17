import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { EGXC_HYPERPARAMS } from '../data/egxcData'

export function EgxcArchitectureSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  return (
    <section id="egxc-architecture" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 方法原理 · 四段式等变非局域架构' : '02 · Method · Four-Stage Equivariant Non-Local Functional'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从连续电子密度 ρ(r) 到可微 E_XC[ρ]：核中心压缩 × 等变图传播 × 双路读出（Fig. 1 & Eqs. 8–22）'
            : 'From Continuous Electron Density ρ(r) to Differentiable E_XC[ρ]: Figure 1 & Eqs. (8)–(22)'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '物理空间中的非局域效应可分为原子尺度（核周围各向异性分布）与分子尺度（跨键/范德华耦合）。直接构建格点对 O(N_quad²) 全连接卷积算力爆炸；EG-XC 受 Kato 电子密度尖峰定理启发，将核坐标 R_i 作为几何质心却只卷积电子密度本身（坚决不输入核电荷 Z_i），把连续密度场压缩为基组无关的有限 SO(3) 等变点云，再通过 T=3 层 NequIP 消息传递并将结果回投给半局域 meta-GGA 与全局图读出。'
            : 'Non-local XC physics spans both atomic-range anisotropies and molecular-range van der Waals couplings. Rather than paying O(N_quad²) grid-pair costs, EG-XC exploits Kato’s nuclear density cusps as natural centroids R_i, convolving ρ(r)—never Z_i—into a basis-independent SO(3)-equivariant point cloud H^(0), propagating molecular interactions across T=3 NequIP layers, and combining a non-local reweighted meta-GGA with a graph readout.'}
        </p>

        {/* Figure 1 Recreation SVG */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {zh
                ? 'Figure 1 架构重构 · EG-XC 四大核心模块前向与梯度导数通路'
                : 'Figure 1 Diagram · Four EG-XC Modules & Gradient Path to Fock Matrix'}
            </span>
            <span className="font-mono-tech text-[11px]">
              d = 32 · l_max = 2 (1+3+5 = 9 dims/channel) · T = 3 · K = 32 radial filters · SiLU (C^∞)
            </span>
          </div>

          <svg
            viewBox="0 0 880 300"
            className="w-full min-w-[700px]"
            role="img"
            aria-label={zh ? 'EG-XC 四组件架构流程图' : 'EG-XC four-component pipeline diagram'}
          >
            <defs>
              <marker id="egxc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
            </defs>

            {/* Input Density rho(r) */}
            <rect x="10" y="34" width="130" height="162" rx="14" fill={isDark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.09)'} stroke={isDark ? '#60a5fa' : '#2563eb'} strokeWidth="1.2" />
            <text x="75" y="56" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11.5" fontWeight="700">
              {zh ? 'KS-DFT 网格电子密度' : 'Grid Electron Density'}
            </text>
            <text x="75" y="76" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="10.5" fontFamily="var(--font-mono)">
              ρ(r) = χ(r)ᵀ P χ(r)
            </text>
            <text x="75" y="96" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              {zh ? '+ 格点权重 w_j' : '+ weights w_j'}
            </text>
            <rect x="20" y="112" width="110" height="72" rx="9" fill={isDark ? 'rgba(15,23,42,0.55)' : '#ffffff'} stroke={isDark ? 'rgba(96,165,250,0.3)' : 'rgba(37,99,235,0.22)'} />
            <text x="75" y="131" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="9.5" fontWeight="700">
              {zh ? '关键原则：不含 Z_i！' : 'Crucial: No Z_i!'}
            </text>
            <text x="75" y="148" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#475569'} fontSize="9">
              {zh ? '若嵌 Z_i 则 ∂E/∂P≡0' : 'Z_i makes ∂E/∂P≡0'}
            </text>
            <text x="75" y="164" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#475569'} fontSize="9">
              {zh ? '仅赖密度实现基组无关' : 'Density-only & basis-free'}
            </text>

            <line x1="140" y1="115" x2="168" y2="115" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.5" markerEnd="url(#egxc-arr)" />

            {/* Component 1 */}
            <rect x="170" y="24" width="190" height="182" rx="14" fill={isDark ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0.09)'} stroke={isDark ? '#34d399' : '#059669'} strokeWidth="1.3" />
            <text x="265" y="45" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11.5" fontWeight="700">
              {zh ? '(1) 核中心等变点云压缩' : '(1) Nuclei-Centered Cloud'}
            </text>
            <text x="265" y="64" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="10" fontFamily="var(--font-mono)">
              H^(0)^l_ik = (ρ_i ∗ S_k^l)(R_i)
            </text>
            <text x="265" y="84" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              α_i = exp(−‖r−R_i‖²/λ²)
            </text>
            <text x="265" y="102" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              ρ_i = ρ·α_i / Σ_j α_j  (Eq.10)
            </text>
            <text x="265" y="122" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              S_k^l(r) = Γ_k(‖r‖) Y^l(r̂)
            </text>
            <text x="265" y="140" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9">
              {zh ? 'Γ_k: sin/cos × u(r/c) (K=32)' : 'Γ_k: sin/cos × u(r/c) (K=32)'}
            </text>
            <rect x="184" y="154" width="162" height="38" rx="8" fill={isDark ? 'rgba(15,23,42,0.5)' : '#ffffff'} stroke={isDark ? 'rgba(52,211,153,0.3)' : 'rgba(5,150,105,0.22)'} />
            <text x="265" y="170" textAnchor="middle" fill={isDark ? '#f1f5f9' : '#0f172a'} fontSize="9.5" fontWeight="600">
              {zh ? '原子尺度密度编码 H^(0)' : 'Atomic-range cloud H^(0)'}
            </text>
            <text x="265" y="184" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="9.5" fontFamily="var(--font-mono)">
              N_nuc × d × (l=0,1,2)
            </text>

            <line x1="360" y1="115" x2="388" y2="115" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.5" markerEnd="url(#egxc-arr)" />

            {/* Component 2 */}
            <rect x="390" y="24" width="184" height="182" rx="14" fill={isDark ? 'rgba(99,102,241,0.16)' : 'rgba(99,102,241,0.09)'} stroke={isDark ? '#818cf8' : '#4f46e5'} strokeWidth="1.3" />
            <text x="482" y="45" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11.5" fontWeight="700">
              {zh ? '(2) NequIP 等变消息传递' : '(2) Equivariant MP (×T)'}
            </text>
            <text x="482" y="64" textAnchor="middle" fill={isDark ? '#a5b4fc' : '#4338ca'} fontSize="10" fontFamily="var(--font-mono)">
              {'{H^(t)}_{t=0..T}'} (T=3)
            </text>
            <text x="482" y="84" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              EquiLin + EquiConv (Eq.15)
            </text>
            <text x="482" y="102" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              x_s^li ⊗ Y^lf(R̂_st) → l_o
            </text>
            <text x="482" y="122" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              Passaro SO(2) accelerated
            </text>
            <text x="482" y="140" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9">
              {zh ? '门控 SiLU(W^l X^0) 保持 l>0' : 'Gated via SiLU(W^l X^0)'}
            </text>
            <rect x="404" y="154" width="156" height="38" rx="8" fill={isDark ? 'rgba(15,23,42,0.5)' : '#ffffff'} stroke={isDark ? 'rgba(129,140,248,0.3)' : 'rgba(79,70,229,0.22)'} />
            <text x="482" y="170" textAnchor="middle" fill={isDark ? '#f1f5f9' : '#0f172a'} fontSize="9.5" fontWeight="600">
              {zh ? '分子尺度长程/vdW 关联' : 'Molecular-range context'}
            </text>
            <text x="482" y="184" textAnchor="middle" fill={isDark ? '#a5b4fc' : '#4338ca'} fontSize="9.5" fontFamily="var(--font-mono)">
              O(N_nuc² d l_max³ T)
            </text>

            {/* Split arrows to (3) and (4) */}
            <line x1="574" y1="74" x2="608" y2="74" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.5" markerEnd="url(#egxc-arr)" />
            <path d="M 574 152 L 592 152 L 592 184 L 608 184" fill="none" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.5" markerEnd="url(#egxc-arr)" />

            {/* Component 3 */}
            <rect x="610" y="16" width="258" height="114" rx="14" fill={isDark ? 'rgba(245,158,11,0.14)' : 'rgba(245,158,11,0.1)'} stroke={isDark ? '#fbbf24' : '#d97706'} strokeWidth="1.3" />
            <text x="739" y="36" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '(3) 非局域重加权 meta-GGA（Eqs. 20–21）' : '(3) Non-Local Reweighted meta-GGA'}
            </text>
            <text x="739" y="54" textAnchor="middle" fill={isDark ? '#fcd34d' : '#b45309'} fontSize="9.5" fontFamily="var(--font-mono)">
              g_NL(r) = Σ α_i Σ_{'{t,l}'} [Y^l(r−R_i)ᵀ H^l] · [Γᵀ w(H^0)]
            </text>
            <text x="739" y="73" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              ϵ_XC(r) = γ_NL(g_NL, g_mGGA) · ϵ_mGGA(g_mGGA)
            </text>
            <text x="739" y="92" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9">
              {zh ? '角向与径向乘积解码至网格 + Dick(2021) 主干' : 'Angular×Radial decode to grid × constrained meta-GGA'}
            </text>
            <text x="739" y="112" textAnchor="middle" fill={isDark ? '#fcd34d' : '#b45309'} fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
              → ∫ ρ(r) ϵ_XC(r) dr
            </text>

            {/* Component 4 */}
            <rect x="610" y="142" width="258" height="74" rx="14" fill={isDark ? 'rgba(244,63,94,0.14)' : 'rgba(244,63,94,0.09)'} stroke={isDark ? '#fb7185' : '#e11d48'} strokeWidth="1.3" />
            <text x="739" y="162" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '(4) 全局不变图读出（Eq. 22）' : '(4) Invariant Graph Readout (Eq. 22)'}
            </text>
            <text x="739" y="180" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="10" fontFamily="var(--font-mono)">
              Σ_{'{t,i}'} ϵ_NL(H_i^(t)0)   (l = 0 scalars only)
            </text>
            <text x="739" y="198" textAnchor="middle" fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9">
              {zh ? '消融(Table 3): 移除此项误差约翻倍' : 'Ablation (Table 3): removing it ~doubles error'}
            </text>

            {/* Bottom SCF feedback loop */}
            <rect x="170" y="232" width="698" height="54" rx="14" fill={isDark ? 'rgba(15,23,42,0.55)' : 'rgba(248,250,252,0.9)'} stroke={isDark ? 'rgba(148,163,184,0.28)' : 'rgba(15,23,42,0.14)'} strokeDasharray="4 3" />
            <text x="519" y="253" textAnchor="middle" fill={isDark ? '#f1f5f9' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh
                ? '可微自洽场闭环：F_μν = H^core_μν + 2 P_λκ J_μνλκ + ∂E_XC[ρ]/∂P_μν  →  Pulay DIIS  →  FC = SCE'
                : 'Differentiable SCF Loop: F_μν = H^core_μν + 2 P_λκ J_μνλκ + ∂E_XC[ρ]/∂P_μν  →  Pulay DIIS  →  FC = SCE'}
            </text>
            <text x="519" y="272" textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
              {zh
                ? '训练损失 L = Σ_n Σ_{i=I−I_loss}^I (E_target − E_SCF^(i))² (Eq. 23, I=15, I_loss=3) · 自动微分穿透 SCF 二阶求导 dL/dθ'
                : 'Loss L = Σ (E_target − E_SCF^(i))² over last I_loss=3 of I=15 steps · Exact JAX backprop dL/dθ requires C^∞ SiLU'}
            </text>
          </svg>
        </div>

        {/* Core Equations Breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '1. 软核密度划分与核中心等变积分（Eqs. 9–14）' : '1. Soft Density Partitioning & Radial Envelope (Eqs. 9–14)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\rho_i(\mathbf{r}) = \rho(\mathbf{r})\,\frac{\alpha_i(\mathbf{r})}{\sum_{j=1}^{N_{\mathrm{nuc}}} \alpha_j(\mathbf{r})},\qquad \alpha_i(\mathbf{r}) = \exp\!\left(-\frac{\|\mathbf{r} - \mathbf{R}_i\|^2}{\lambda^2}\right)`}
            />
            <MathFormula
              display
              tex={String.raw`\mathbf{H}_{ik}^{(0)l} = \int_{\mathbb{R}^3} \rho_i(\mathbf{r})\,\Gamma_k^l(\|\mathbf{r}-\mathbf{R}_i\|)\,Y^l\!\left(\widehat{\mathbf{r}-\mathbf{R}_i}\right)\mathrm{d}\mathbf{r} \approx \sum_{j=1}^{N_{\mathrm{quad}}} w_j\,\rho(\mathbf{r}_j)\,\alpha_i(\mathbf{r}_j)\,\Gamma_k(\|\mathbf{r}_j-\mathbf{R}_i\|)\,Y^l\!\left(\widehat{\mathbf{r}_j-\mathbf{R}_i}\right)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '软分块权重 α_i 类似 Becke 格点划分，避免邻近原子重复计数密度（注：原文 Eq. 13 第一行写归一化密度 ρ_i，离散第二行省写了分母 Σ α_j）；径向核 Γ_k 在截断半径 c 内交替采用 sin/cos 与 Gasteiger 等人 (2022) 的光滑多项式包络 u(r/c)，避免贝塞尔函数在核附近过于敏感。'
                : 'Gaussian weights α_i prevent double counting near neighboring atoms (note: Eq. 13’s continuous line writes normalized ρ_i whereas its discrete RHS omits Σ α_j). Sinusoidal Γ_k·u(r/c) replaces Bessel functions to avoid over-sensitivity at nuclear density cusps.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '2. SO(3) 等变消息传递（Eqs. 15–19）' : '2. SO(3)-Equivariant Message Passing (Eqs. 15–19)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathbf{H}_i^{(t+1)} = \mathrm{EquiMLP}\!\left(\mathrm{EquiLin}(\mathbf{H}_i^{(t)}) + \mathrm{EquiConv}(\mathbf{H}^{(t)}, \mathbf{R})_i\right) + \mathrm{EquiLin}(\mathbf{H}_i^{(t)})`}
            />
            <MathFormula
              display
              tex={String.raw`\mathrm{EquiConv}(\mathbf{X},\mathbf{R})_t^{l_o} = \sum_{s=1}^{N_{\mathrm{nuc}}}\sum_{l_i,l_f=0}^{l_{\max}} \mathrm{MLP}\!\left(\Gamma(\|\mathbf{R}_s-\mathbf{R}_t\|)\right)_{l_o,l_i,l_f} \cdot \left(\mathrm{EquiMLP}(\mathbf{x}_s)^{l_i} \otimes Y^{l_f}\!\left(\widehat{\mathbf{R}_s-\mathbf{R}_t}\right)\right)^{l_o}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '采用 l_max = 2、d = 32、T = 3 的 NequIP + Passaro & Zitnick (2023) SO(2) 加速张量积；EquiMLP 用 l=0 标量特征经 SiLU 门控全部 l>0 不可约分量（ActEquiLin, Eq. 18），保证高阶向量与张量在三维旋转下的精确等变性。'
                : 'Runs T = 3 layers with l_max = 2, d = 32 using Passaro & Zitnick (2023) SO(2) accelerated tensor products. ActEquiLin (Eq. 18) gates l > 0 irreps with SiLU(W^l X^0), preserving exact rotational equivariance.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '3. 非局域特征密度 g_NL(r) 与重加权读出（Eqs. 20–22）' : '3. Non-Local Feature Density & Double Readout (Eqs. 20–22)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathbf{g}_{\mathrm{NL}}(\mathbf{r})_k = \sum_{i=1}^{N_{\mathrm{nuc}}} \alpha_i(\mathbf{r}) \sum_{t=0}^T \sum_{l=0}^{l_{\max}} \underbrace{Y^l\!\left(\widehat{\mathbf{r}-\mathbf{R}_i}\right)^T \mathbf{H}_{ik}^{(t)l}}_{\text{angular}} \, \underbrace{\Gamma(\|\mathbf{r}-\mathbf{R}_i\|)^T \mathbf{w}_k^{(t)l}\!\left(\mathbf{H}_i^{(t)0}\right)}_{\text{radial}}`}
            />
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{XC}}[\rho] = \int_{\mathbb{R}^3} \rho(\mathbf{r})\,\gamma_{\mathrm{NL}}\!\left(\mathbf{g}_{\mathrm{NL}}(\mathbf{r}), \mathbf{g}_{\mathrm{mGGA}}(\mathbf{r})\right)\,\epsilon_{\mathrm{mGGA}}\!\left(\mathbf{g}_{\mathrm{mGGA}}(\mathbf{r})\right)\mathrm{d}\mathbf{r} + \sum_{t=0}^T \sum_{i=1}^{M} \epsilon_{\mathrm{NL}}\!\left(\mathbf{H}_i^{(t)0}\right)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'Eq. (7) 内积消去 Wigner-D 正交矩阵，使得 g_NL(r) 在三维刚体旋转下严格不变同时保留核周方向/径向各向异性变化；总能量结合受物理约束的 meta-GGA 网格积分（γ_NL · ϵ_mGGA）与 l=0 全局图读出 ϵ_NL（注：Eq. 8 写作仅对第 T 步求和，而 Eq. 22 展开对 t=0..T 全部层求和）。'
                : 'Eq. (20) contracts Y^l and H^(t)l via orthogonal inner products (Eq. 7) to form an invariant yet anisotropic g_NL(r). Eq. (22) combines reweighted grid integration with an l = 0 graph readout (note: Eq. 8 writes t=T only while Eq. 22 sums t=0..T).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '4. 可微 DIIS-SCF、密度拟合与光滑激活（Eqs. 23, 36, 41, 43–50）' : '4. Differentiable DIIS-SCF, Density Fitting & Loss (Eqs. 23–50)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`J_{\mu\nu\lambda\kappa} \approx \sum_{I,J}^{N_{\mathrm{aux}}} \hat{J}_{(\mu\nu)I} \tilde{J}_{IJ}^{-1} \hat{J}_{(\lambda\kappa)J},\quad e_k = S^{-\frac{1}{2}T}(F_k P_k S - S P_k F_k)S^{-\frac{1}{2}}`}
            />
            <MathFormula
              display
              tex={String.raw`\mathcal{L} = \sum_n \sum_{i=I-I_{\mathrm{loss}}}^{I} \left(E_{\mathrm{target},n} - E_{\mathrm{SCF}}^{(i)}(\mathbf{R}_n, \mathbf{Z}_n)\right)^2,\quad P_0 = \frac{1+\alpha}{2}P_{\mathrm{precycle}} + \left(1-\frac{1+\alpha}{2}\right)P_{\mathrm{standard}}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '训练只用标量能量！JAX 对末尾 I_loss=3 步 SCF 反向传播 dL/dθ；由于构建 Fock 矩阵 F = H^core + J + ∂E_XC/∂P 已经求过一次导，泛函必须至少 C² 光滑（选用 SiLU），而 15 步 LDA 预热随机混入初猜 P_0（α ~ U(0,1)，推理 α=1）充当正则。'
                : 'Trained on energies alone: backpropagating dL/dθ through F_μν = ∂E/∂P_μν requires twice-differentiable XC activations (SiLU, C^∞). Density fitting (weigend aux) lowers ERI memory from O(N_bas⁴) to O(N_bas²N_aux), paired with DIIS and Eq. (41) precycle mixing.'}
            </p>
          </div>
        </div>

        {/* Table 4 Hyperparameters */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'Table 4 · 原文完整超参数清单（p. 19）' : 'Table 4 · Complete Published Hyperparameters (p. 19)'}
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
              {zh ? '另注：λ、c、包络次数 p 与 γ_NL/ϵ_NL 隐层宽度未在文中显式披露' : 'Note: λ, cutoff c, polynomial degree p, and γ_NL/ϵ_NL MLP widths omitted in paper'}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {EGXC_HYPERPARAMS.map((hp) => (
              <div
                key={hp.symbol}
                className="flex flex-col justify-between rounded-xl border border-black/6 bg-white/60 p-3 text-xs dark:border-white/10 dark:bg-white/[0.02]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech font-bold text-blue-700 dark:text-blue-300">{hp.symbol}</span>
                  <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{hp.value}</span>
                </div>
                <div className="mt-1 text-slate-600 dark:text-slate-400">{hp.param[lang]}</div>
                {hp.note && (
                  <div className="mt-1 text-[10.5px] text-amber-700 dark:text-amber-300">{hp.note[lang]}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
