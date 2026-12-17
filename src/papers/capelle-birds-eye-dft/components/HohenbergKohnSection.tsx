import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG1_NODES, HK_STATEMENTS } from '../data/dftData'
import { computeMeshComplexity, evaluateKatoCuspCurve } from '../engine/dftEngine'

export function HohenbergKohnSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [selectedHkId, setSelectedHkId] = useState<number>(1)
  const [selectedFig1Id, setSelectedFig1Id] = useState<string>('n-static')
  const [electrons, setElectrons] = useState<number>(10)
  const [meshPerAxis, setMeshPerAxis] = useState<number>(20)
  const [atomicZ, setAtomicZ] = useState<number>(6)

  const selectedHk = HK_STATEMENTS.find((s) => s.id === selectedHkId) ?? HK_STATEMENTS[0]
  const selectedFig1 = FIG1_NODES.find((n) => n.id === selectedFig1Id) ?? FIG1_NODES[7]

  const meshStats = useMemo(
    () => computeMeshComplexity(electrons, meshPerAxis),
    [electrons, meshPerAxis],
  )

  const katoCurve = useMemo(() => {
    const rMax = 0.6 / atomicZ
    const grid = Array.from({ length: 45 }, (_, i) => (i / 44) * rMax)
    return evaluateKatoCuspCurve(atomicZ, grid)
  }, [atomicZ])

  const rMax = 0.6 / atomicZ
  const svgW = 460
  const svgH = 220
  const pad = { l: 48, r: 16, t: 18, b: 34 }
  const innerW = svgW - pad.l - pad.r
  const innerH = svgH - pad.t - pad.b
  const yMax = Math.max(atomicZ * 1.18, 1.2)
  const toX = (r: number) => pad.l + (r / rMax) * innerW
  const toY = (val: number) => pad.t + innerH - (Math.min(val, yMax) / yMax) * innerH

  const stoPath = katoCurve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.r).toFixed(1)} ${toY(pt.zKatoSto).toFixed(1)}`)
    .join(' ')
  const sto3gPath = katoCurve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.r).toFixed(1)} ${toY(pt.zKatoSto3g).toFixed(1)}`)
    .join(' ')
  const gtoPath = katoCurve
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.r).toFixed(1)} ${toY(pt.zKatoGto).toFixed(1)}`)
    .join(' ')

  const gridStroke = isDark ? 'rgba(148,163,184,0.18)' : 'rgba(15,23,42,0.12)'
  const labelFill = isDark ? '#cbd5e1' : '#334155'

  return (
    <section id="dft-many-body" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '第 2–3 章 · 多体问题、泛函导数与 HK 定理' : 'Sections 2–3 · Many-Body Problem & HK Theorem'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从 3N 维波函数到三维电子密度：为何“只留一个坐标”并未丢失任何基态信息？'
            : 'From 3N Coordinates to 3D Density: Why Dropping Explicit Variables Keeps All Ground-State Info'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '在玻恩–奥本海默非相对论库仑框架（Eqs. 2–6）中，动能算符 T̂ 与电子间排斥算符 Û 对所有原子、分子和固体完全普适（universal），系统之间仅由外势 V̂ = ∑ v(rᵢ) 区分。传统量子力学按 v(r) → Ψ(r₁,…,r_N) → 观测量（Eq. 7）自上而下求解；Hohenberg–Kohn 定理与 Levy–Lieb 约束搜索把它倒转为 n₀(r) → Ψ₀ → v(r)（Eq. 9）。'
            : 'Within Born–Oppenheimer nonrelativistic Coulomb mechanics (Eqs. 2–6), T̂ and Û are universal across all atoms, molecules, and solids; only v(r) changes. Conventional quantum mechanics solves v(r) → Ψ → observables (Eq. 7), whereas Hohenberg–Kohn and Levy–Lieb invert this into n₀(r) → Ψ₀ → v(r) (Eq. 9).'}
        </p>

        {/* Core Equations Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-400">
              {zh ? 'Levy–Lieb 约束搜索与普适泛函 · Eqs. (15)–(17)' : 'Levy–Lieb Constrained Search · Eqs. (15)–(17)'}
            </div>
            <MathFormula
              display
              tex={String.raw`E_v[n]=\underbrace{\min_{\Psi\to n}\langle\Psi|\hat{T}+\hat{U}|\Psi\rangle}_{F[n]\text{ (universal)}}+\int d^3r\,n(\mathbf{r})v(\mathbf{r})`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '所有产生给定密度 n(r) 的反对称 N-体波函数中，使 ⟨Ψ|T̂+Û|Ψ⟩ 取极小者即定义普适内能泛函 F[n]。这种两步极小化不依赖相互作用 v-可表示性，并直接给出了强形式不等式 ∫ d³r Δn(r)Δv(r) < 0（Eq. 18）。'
                : 'Searching over all antisymmetric N-body Ψ yielding n(r) defines universal F[n] without requiring interacting v-representability, and complements the strong HK inequality ∫ d³r Δn(r)Δv(r) < 0 (Eq. 18).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              {zh ? '泛函微商与欧拉–拉格朗日通式 · Eqs. (13)–(14)' : 'Functional Derivative & Euler–Lagrange · Eqs. (13)–(14)'}
            </div>
            <MathFormula
              display
              tex={String.raw`\frac{\delta F[n]}{\delta n(x)}=\frac{\partial f}{\partial n}-\frac{d}{dx}\frac{\partial f}{\partial n'}+\frac{d^2}{dx^2}\frac{\partial f}{\partial n''}-\cdots`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '泛函导数衡量空间中任意点函数形态微扰 δn(r) 对整体能量的一阶响应（“泛函斜率”），是将 LDA/GGA 能量泛函 Exc[n] 转化为 Kohn–Sham 有效势 v_xc(r) = δExc/δn(r) 的核心微积分工具。'
                : 'Functional derivatives quantify first-order functional response across all space and turn approximate xc energies Exc[n] into Kohn–Sham potentials v_xc(r) = δExc/δn(r).'}
            </p>
          </div>
        </div>

        {/* Interactive HK 4 Substatements */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh
                ? 'Hohenberg–Kohn 定理四大命题逐条解析（含 Sec. 3.3 边界与失效条件）'
                : 'The Four HK Substatements & Sec. 3.3 Representability / Nonuniqueness'}
            </h3>
            <GlassTabs<string>
              aria-label="HK substatement selector"
              size="sm"
              value={String(selectedHkId)}
              onValueChange={(v) => setSelectedHkId(Number(v))}
              options={HK_STATEMENTS.map((s) => ({
                value: String(s.id),
                label: zh ? `命题 (${s.id})` : `Statement (${s.id})`,
              }))}
            />
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-xs font-semibold text-slate-600 dark:text-slate-400">
                {selectedHk.eqLabel}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  selectedHk.status === 'exact'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                }`}
              >
                {selectedHk.status === 'exact'
                  ? zh
                    ? '普遍成立（纯电荷 DFT）'
                    : 'Generally Valid'
                  : zh
                    ? '注意：SDFT / CDFT 中失效'
                    : 'Warning: Fails in SDFT / CDFT'}
              </span>
            </div>
            <h4 className="text-base font-semibold text-slate-950 dark:text-white">
              {selectedHk.title[lang]}
            </h4>
            <MathFormula display tex={selectedHk.tex} />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {selectedHk.summary[lang]}
            </p>
            <div className="rounded-xl border border-black/8 bg-black/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
              {selectedHk.caveat[lang]}
            </div>
          </div>
        </div>

        {/* Interactive Fig. 1 Hierarchy */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '图 1 交互重建：从多体波函数 → 格林函数 / 密度矩阵 → 电子密度的信息还原链（Sec. 3.5, p. 26）'
                  : 'Interactive Fig. 1: Wave Function → Green’s Functions / Density Matrices → Density (Sec. 3.5, p. 26)'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '点击任意节点查看其数学定义、积掉的显式自由度，以及由 HK / Runge–Gross 隐式恢复的信息。'
                  : 'Click any node to inspect its definition, integrated-out degrees of freedom, and HK / Runge–Gross restoration.'}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <svg
                viewBox="0 0 540 310"
                className="w-full rounded-xl border border-black/8 bg-slate-50/70 dark:border-white/10 dark:bg-slate-950/50"
                role="img"
                aria-label="Figure 1 information reduction hierarchy"
              >
                <defs>
                  <marker
                    id="arrow-dft"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
                  </marker>
                  <marker
                    id="arrow-restore"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
                  </marker>
                </defs>

                <text x="135" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={labelFill}>
                  {zh ? '含时路径 (Green 函数 · TD-DFT)' : 'Time-Dependent Path (G & TD-DFT)'}
                </text>
                <text x="405" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={labelFill}>
                  {zh ? '定态路径 (密度矩阵 · 基态 DFT)' : 'Static Path (Density Matrices & GS DFT)'}
                </text>

                {/* Vertical arrows TD */}
                {[58, 120, 182].map((y) => (
                  <line
                    key={`td-${y}`}
                    x1="135"
                    y1={y}
                    x2="135"
                    y2={y + 24}
                    stroke={isDark ? '#94a3b8' : '#475569'}
                    strokeWidth="1.6"
                    markerEnd="url(#arrow-dft)"
                  />
                ))}
                {/* Vertical arrows Static */}
                {[58, 120, 182].map((y) => (
                  <line
                    key={`st-${y}`}
                    x1="405"
                    y1={y}
                    x2="405"
                    y2={y + 24}
                    stroke={isDark ? '#94a3b8' : '#475569'}
                    strokeWidth="1.6"
                    markerEnd="url(#arrow-dft)"
                  />
                ))}
                {/* Diagonal static-limit dashed arrows */}
                {[44, 106, 168, 230].map((y) => (
                  <line
                    key={`diag-${y}`}
                    x1="228"
                    y1={y}
                    x2="312"
                    y2={y}
                    stroke={isDark ? '#64748b' : '#94a3b8'}
                    strokeDasharray="4 4"
                    strokeWidth="1.3"
                    markerEnd="url(#arrow-dft)"
                  />
                ))}
                {/* Bottom RG & HK restoration wavy/accent arrows */}
                <line
                  x1="135"
                  y1="248"
                  x2="135"
                  y2="278"
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                  markerEnd="url(#arrow-restore)"
                />
                <text x="150" y="267" fontSize="11" fontWeight="700" fill="#2563eb">
                  RG
                </text>
                <line
                  x1="405"
                  y1="248"
                  x2="405"
                  y2="278"
                  stroke="#059669"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                  markerEnd="url(#arrow-restore)"
                />
                <text x="420" y="267" fontSize="11" fontWeight="700" fill="#059669">
                  HK
                </text>

                {[
                  { id: 'psi-td', x: 42, y: 30, text: 'Ψ(x₁,…,x_N; t)', tone: 'accent-red' },
                  { id: 'g-n', x: 42, y: 90, text: 'G(x₁,…,x_N; t)', tone: 'accent-green' },
                  { id: 'g-1', x: 42, y: 152, text: 'G(x₁, x₂; t)', tone: 'accent-green' },
                  { id: 'n-td', x: 42, y: 214, text: 'n(x₁; t)', tone: 'normal' },
                  { id: 'psi-static', x: 314, y: 30, text: 'Ψ(x₁,…,x_N)', tone: 'normal' },
                  { id: 'gamma-n', x: 314, y: 90, text: 'γ(x₁,…,x_N)', tone: 'normal' },
                  { id: 'gamma-1', x: 314, y: 152, text: 'γ(x₁, x₂)', tone: 'normal' },
                  { id: 'n-static', x: 314, y: 214, text: 'n(x₁)', tone: 'normal' },
                ].map((box) => {
                  const active = selectedFig1Id === box.id
                  const fill = active
                    ? '#2563eb'
                    : isDark
                      ? 'rgba(30,41,59,0.92)'
                      : 'rgba(255,255,255,0.95)'
                  const stroke = active
                    ? '#1d4ed8'
                    : isDark
                      ? 'rgba(148,163,184,0.35)'
                      : 'rgba(15,23,42,0.2)'
                  const textColor = active
                    ? '#ffffff'
                    : box.tone === 'accent-red'
                      ? isDark
                        ? '#fda4af'
                        : '#be123c'
                      : box.tone === 'accent-green'
                        ? isDark
                          ? '#6ee7b7'
                          : '#047857'
                        : labelFill
                  return (
                    <g
                      key={box.id}
                      onClick={() => setSelectedFig1Id(box.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={box.x}
                        y={box.y}
                        width="184"
                        height="30"
                        rx="9"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={active ? '2' : '1.2'}
                      />
                      <text
                        x={box.x + 92}
                        y={box.y + 19}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill={textColor}
                      >
                        {box.text}
                      </text>
                    </g>
                  )
                })}

                {/* Restored wavefunction bottom tags */}
                <text
                  x="135"
                  y="296"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={isDark ? '#fda4af' : '#be123c'}
                >
                  Ψ(x₁,…,x_N; t)
                </text>
                <text
                  x="405"
                  y="296"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={isDark ? '#93c5fd' : '#1d4ed8'}
                >
                  Ψ₀(x₁,…,x_N)
                </text>
              </svg>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-xl border border-black/8 bg-white/70 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-400">
                    {selectedFig1.eqRef}
                  </span>
                  <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-white/[0.08] dark:text-slate-300">
                    {selectedFig1.variables[lang]}
                  </span>
                </div>
                <h4 className="mt-2 font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                  {selectedFig1.label}
                </h4>
                <MathFormula display tex={selectedFig1.tex} />
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedFig1.lostOrKept[lang]}
                </p>
              </div>
              <div className="border-t border-black/8 pt-2.5 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                {zh
                  ? '提示：Eq. (47) 证明单粒子密度矩阵 γ(x,x′) 是单粒子格林函数 G(x,x′; t−t′) 的等时极限。'
                  : 'Note: Eq. (47) connects the 1-RDM γ(x,x′) to the equal-time limit of the single-particle Green’s function G.'}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Dual Labs: Footnote 6 Exponential Wall + Eq. (19) Kato Cusp */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Footnote 6 Exponential Wall */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono-tech text-[11px] font-semibold text-blue-700 uppercase dark:text-blue-400">
                  {zh ? '脚注 6 验算 · 指数墙' : 'Footnote 6 · Exponential Wall'}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-950 dark:text-white">
                  {zh ? '实空间网格存储复杂度压缩比' : 'Real-Space Mesh Storage Compression'}
                </h3>
              </div>
              <GlassButton
                size="sm"
                onClick={() => {
                  setElectrons(10)
                  setMeshPerAxis(20)
                }}
              >
                {zh ? '恢复 N=10, M=20' : 'Preset N=10, M=20'}
              </GlassButton>
            </div>

            <div className="mt-4 space-y-3">
              <RangeSlider
                label={`${zh ? '电子数 N' : 'Electrons N'} = ${electrons}`}
                value={electrons}
                onChange={setElectrons}
                min={2}
                max={30}
                step={1}
                size="sm"
                color="#2563eb"
                theme={isDark ? 'dark' : 'light'}
              />
              <RangeSlider
                label={`${zh ? '每坐标网格点数 M' : 'Mesh points/axis M'} = ${meshPerAxis}`}
                value={meshPerAxis}
                onChange={setMeshPerAxis}
                min={5}
                max={40}
                step={1}
                size="sm"
                color="#059669"
                theme={isDark ? 'dark' : 'light'}
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-black/8 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="text-slate-600 dark:text-slate-400">
                  {zh ? '多体波函数 Ψ (M^{3N})' : 'Many-body Ψ (M^{3N})'}
                </span>
                <span className="font-mono-tech font-semibold text-rose-700 dark:text-rose-300">
                  {meshStats.psiFormatted}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-black/8 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="text-slate-600 dark:text-slate-400">
                  {zh ? 'N 条 KS 单粒子轨道 (N·M³)' : 'N KS orbitals (N·M³)'}
                </span>
                <span className="font-mono-tech font-semibold text-amber-700 dark:text-amber-300">
                  {meshStats.orbitalsFormatted}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-black/8 bg-white/70 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="text-slate-600 dark:text-slate-400">
                  {zh ? '电子密度 n(r) (M³)' : 'Density n(r) (M³)'}
                </span>
                <span className="font-mono-tech font-semibold text-emerald-700 dark:text-emerald-300">
                  {meshStats.densityFormatted}
                </span>
              </div>
              <div className="rounded-xl bg-blue-500/10 px-3 py-2.5 text-xs leading-relaxed text-blue-900 dark:text-blue-200">
                <div>
                  <span className="font-semibold">Ψ / n(r): </span>
                  <span className="font-mono-tech">{meshStats.ratioPsiToDensityFormatted}</span>
                </div>
                <div>
                  <span className="font-semibold">Ψ / {zh ? '单粒子轨道集' : 'KS orbitals'}: </span>
                  <span className="font-mono-tech">{meshStats.ratioPsiToOrbitalsFormatted}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Eq. (19) Kato Cusp Lab */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-mono-tech text-[11px] font-semibold text-emerald-700 uppercase dark:text-emerald-400">
                  {zh ? 'Eq. (19) & Sec. 4.3 · Kato 核尖点定理' : 'Eq. (19) & Sec. 4.3 · Kato Cusp Theorem'}
                </p>
                <h3 className="mt-1 text-base font-semibold text-slate-950 dark:text-white">
                  {zh ? '为什么 Slater 轨道能定出核电荷 Z，而高斯轨道在 r→0 失灵？' : 'Why STO Recovers Z at r→0 While GTO & STO-3G Vanish'}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'H (Z=1)', z: 1 },
                  { label: 'C (Z=6)', z: 6 },
                  { label: 'Ar (Z=18)', z: 18 },
                ].map((p) => (
                  <GlassButton
                    key={p.z}
                    size="sm"
                    material={atomicZ === p.z ? 'tinted' : 'clear'}
                    className={atomicZ === p.z ? 'bg-emerald-600 text-white' : undefined}
                    onClick={() => setAtomicZ(p.z)}
                  >
                    {p.label}
                  </GlassButton>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <RangeSlider
                label={`${zh ? '原子序数 Z_k' : 'Atomic number Z_k'} = ${atomicZ}`}
                value={atomicZ}
                onChange={setAtomicZ}
                min={1}
                max={18}
                step={1}
                size="sm"
                color="#059669"
                theme={isDark ? 'dark' : 'light'}
              />
            </div>

            <div className="mt-3">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full rounded-xl border border-black/8 bg-slate-50/70 dark:border-white/10 dark:bg-slate-950/50"
                role="img"
                aria-label="Kato cusp comparison STO vs STO-3G vs single GTO"
              >
                {/* Horizontal grid */}
                {[0, 0.5, 1].map((frac) => {
                  const val = frac * atomicZ
                  const y = toY(val)
                  return (
                    <g key={frac}>
                      <line x1={pad.l} y1={y} x2={svgW - pad.r} y2={y} stroke={gridStroke} strokeDasharray="3 3" />
                      <text x={pad.l - 6} y={y + 4} textAnchor="end" fontSize="10" fill={labelFill}>
                        {val.toFixed(1)}
                      </text>
                    </g>
                  )
                })}
                {/* Axes */}
                <line x1={pad.l} y1={pad.t} x2={pad.l} y2={svgH - pad.b} stroke={labelFill} strokeWidth="1.2" />
                <line x1={pad.l} y1={svgH - pad.b} x2={svgW - pad.r} y2={svgH - pad.b} stroke={labelFill} strokeWidth="1.2" />

                <path d={stoPath} fill="none" stroke="#059669" strokeWidth="2.4" />
                <path d={sto3gPath} fill="none" stroke="#2563eb" strokeWidth="2.2" />
                <path d={gtoPath} fill="none" stroke="#d97706" strokeWidth="2.0" strokeDasharray="5 3" />

                {/* Origin dots */}
                <circle cx={toX(0)} cy={toY(atomicZ)} r="4" fill="#059669" />
                <circle cx={toX(0)} cy={toY(0)} r="4" fill="#2563eb" />

                <text x={svgW / 2} y={svgH - 8} textAnchor="middle" fontSize="10" fill={labelFill}>
                  {zh ? `核距 r / a₀ (0 → ${rMax.toFixed(3)})` : `Radial distance r / a₀ (0 → ${rMax.toFixed(3)})`}
                </text>
                <text
                  x={14}
                  y={svgH / 2}
                  textAnchor="middle"
                  fontSize="10"
                  fill={labelFill}
                  transform={`rotate(-90 14 ${svgH / 2})`}
                >
                  −(a₀ / 2n) dn/dr
                </text>
              </svg>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-600" />
                <span>STO 1s (= {atomicZ} exact)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-600" />
                <span>STO-3G ({zh ? '中段逼近，原点归 0' : 'matches mid-range, 0 at r=0'})</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600" />
                <span>{zh ? '单高斯 GTO (原点平滑无尖点)' : 'Single GTO (zero slope at nucleus)'}</span>
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
