import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { FIG7_CUMULENE_NS, FIG7_RUNTIME_SERIES } from '../data/egxcData'
import {
  estimateEgxcComplexity,
  getCumuleneRuntimeSummary,
  runDifferentiableScfToy,
} from '../engine/egxcEngine'

type EmbedMode = 'density' | 'nuclear-charge'
type ScalingTabMode = 'fig7-gpu' | 'app-m-ops'

export function EgxcDiffScfLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Panel A: Minimal-basis Differentiable SCF + DIIS solver
  const [bondR, setBondR] = useState(1.45)
  const [thetaNL, setThetaNL] = useState(0.35)
  const [alphaMix, setAlphaMix] = useState(0.5)
  const [useDiis, setUseDiis] = useState(true)
  const [embedType, setEmbedType] = useState<EmbedMode>('density')

  // Panel B: Complexity & Figure 7 Runtime
  const [chainN, setChainN] = useState(36)
  const [scalingTab, setScalingTab] = useState<ScalingTabMode>('fig7-gpu')

  const scfDensity = useMemo(
    () =>
      runDifferentiableScfToy({
        bondR,
        thetaNL,
        useDiis,
        alphaPrecycleMix: alphaMix,
        embedType,
        maxIters: 15,
        iLoss: 3,
      }),
    [bondR, thetaNL, useDiis, alphaMix, embedType],
  )

  const scfNoDiisCompare = useMemo(
    () =>
      runDifferentiableScfToy({
        bondR,
        thetaNL,
        useDiis: !useDiis,
        alphaPrecycleMix: alphaMix,
        embedType,
        maxIters: 15,
        iLoss: 3,
      }),
    [bondR, thetaNL, useDiis, alphaMix, embedType],
  )

  const fig7Summary = useMemo(() => getCumuleneRuntimeSummary(chainN), [chainN])
  const complexity = useMemo(() => estimateEgxcComplexity(chainN + 4), [chainN])

  // SVG plot helpers for SCF residual & energy
  const iterToX = (it: number) => 44 + ((it - 1) / 14) * 320
  const logResToY = (res: number) => {
    const lr = Math.log10(Math.max(1e-12, res))
    // [-11, 0.5]
    return 146 - ((lr - -11) / 11.5) * 124
  }

  const buildResPath = (trace: typeof scfDensity.trace) =>
    `M ${trace.map((s) => `${iterToX(s.iter).toFixed(1)},${logResToY(s.diisResidualNorm).toFixed(1)}`).join(' L ')}`

  // SVG helpers for Figure 7 (x in [2..36], y in [0..2.85s])
  const chainToX = (n: number) => 48 + ((n - 2) / 34) * 322
  const secToY = (s: number) => 176 - (Math.min(2.85, s) / 2.85) * 150

  const handleReset = () => {
    setBondR(1.45)
    setThetaNL(0.35)
    setAlphaMix(0.5)
    setUseDiis(true)
    setEmbedType('density')
    setChainN(36)
    setScalingTab('fig7-gpu')
  }

  return (
    <section id="egxc-scf-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '04 · 交互实验室 2 · 可微 DIIS-SCF 求解器与密度拟合/标度分析'
                : '04 · Interactive Lab 2 · Differentiable DIIS-SCF Solver & A100 Runtime Scaling'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '为何不嵌入核电荷 Z_i？（Appendices B–E 实时验证）与全量子化学计算耗时实测（Fig. 7）'
                : 'Why Omit Nuclear Charges Z_i? Live Minimal-Basis DIIS-SCF & Fig. 7 A100 Runtime'}
            </h2>
          </div>

          <GlassButton size="sm" icon={<RotateCcw />} onClick={handleReset}>
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Panel A: Differentiable Minimal-Basis SCF + DIIS */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'A. 可微 2×2 SCF + Pulay DIIS 求解器' : 'A. Differentiable 2×2 KS-SCF + Pulay DIIS'}
              </h3>
              <Switch
                checked={useDiis}
                onChange={setUseDiis}
                size="sm"
                label={zh ? 'Pulay DIIS 外推' : 'Pulay DIIS'}
              />
            </div>

            <GlassTabs<EmbedMode>
              aria-label="Embedding type comparison"
              size="sm"
              value={embedType}
              onValueChange={setEmbedType}
              options={[
                { value: 'density', label: zh ? 'EG-XC 电子密度压缩 ρ(r)' : 'EG-XC Density ρ(r)' },
                { value: 'nuclear-charge', label: zh ? '反例：纯核电荷 Z_i (力场)' : 'Counterexample: Charge Z_i' },
              ]}
            />

            <svg
              viewBox="0 0 385 170"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label="DIIS commutator residual trajectory over 15 SCF steps"
            >
              {/* Shaded I_loss = 3 window */}
              <rect
                x={iterToX(13)}
                y={16}
                width={iterToX(15) - iterToX(13) + 6}
                height={130}
                rx={4}
                fill={isDark ? 'rgba(245,158,11,0.12)' : 'rgba(245,158,11,0.14)'}
              />
              <text x={iterToX(14)} y={28} textAnchor="middle" fill="#d97706" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)">
                I_loss=3 (Eq.23)
              </text>

              {[-10, -6, -2].map((lv) => {
                const y = logResToY(Math.pow(10, lv))
                return (
                  <g key={lv}>
                    <line x1={44} y1={y} x2={368} y2={y} stroke={isDark ? 'rgba(148,163,184,0.15)' : 'rgba(15,23,42,0.08)'} />
                    <text x={40} y={y + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9" fontFamily="var(--font-mono)">
                      1e{lv}
                    </text>
                  </g>
                )
              })}
              <line x1={44} y1={146} x2={368} y2={146} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={44} y1={16} x2={44} y2={146} stroke={isDark ? '#64748b' : '#94a3b8'} />

              {[1, 4, 8, 12, 15].map((it) => (
                <text key={it} x={iterToX(it)} y={160} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9" fontFamily="var(--font-mono)">
                  {it}
                </text>
              ))}

              {/* Alternate path dashed */}
              <path
                d={buildResPath(scfNoDiisCompare.trace)}
                fill="none"
                stroke={isDark ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.45)'}
                strokeDasharray="4 3"
                strokeWidth="1.6"
              />
              {/* Active path */}
              <path
                d={buildResPath(scfDensity.trace)}
                fill="none"
                stroke={useDiis ? '#10b981' : '#f59e0b'}
                strokeWidth="2.4"
              />
              <text x={52} y={28} fill={useDiis ? '#10b981' : '#f59e0b'} fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
                — {useDiis ? 'With DIIS (Eq. 50)' : 'Damped Picard (no DIIS)'}
              </text>
              <text x={52} y={40} fill={isDark ? '#94a3b8' : '#64748b'} fontSize="9" fontFamily="var(--font-mono)">
                -- {useDiis ? 'vs No DIIS' : 'vs DIIS'} · log10 ‖e_k‖_F
              </text>
            </svg>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <RangeSlider label={`R = ${bondR.toFixed(2)} a₀`} value={bondR} onChange={setBondR} min={0.8} max={3.2} step={0.05} size="sm" color="#2563eb" />
              <RangeSlider label={`θ_NL = ${thetaNL.toFixed(2)}`} value={thetaNL} onChange={setThetaNL} min={-0.6} max={0.8} step={0.05} size="sm" color="#10b981" />
              <RangeSlider label={`α_mix = ${alphaMix.toFixed(1)}`} value={alphaMix} onChange={setAlphaMix} min={-1.0} max={1.0} step={0.2} size="sm" color="#8b5cf6" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                  {scfDensity.convergedEnergy.toFixed(4)}
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">E_SCF^(15) (Eₕ)</div>
              </div>
              <div
                className={`rounded-xl border p-2.5 ${
                  embedType === 'density'
                    ? 'border-emerald-600/30 bg-emerald-500/10'
                    : 'border-rose-600/30 bg-rose-500/10'
                }`}
              >
                <div
                  className={`font-mono-tech text-sm font-bold ${
                    embedType === 'density' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {scfDensity.nonLocalFockNorm.toExponential(2)}
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">‖∂E_NL/∂P‖_F</div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                  {scfDensity.densityChangeVsLocal.toExponential(2)}
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? '轨道弛豫 |ΔP|' : 'Orbital ΔP'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-300">
                  {scfDensity.dEnergyDThetaFD.toFixed(4)}
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? 'SCF 总导 dE/dθ' : 'FD grad dE/dθ'}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {embedType === 'density'
                ? zh
                  ? '在密度压缩模式下，非局域泛函直接进入 Fock 矩阵（‖∂E_NL/∂P‖ > 0），迫使轨道系数 C 与键密度 P₀₁ 自洽弛豫；同时 Eq. (41) 随机插值预热初猜 α 在训练时充当正则但都收敛到同一自洽不动点。'
                  : 'With density compression, ‖∂E_NL/∂P‖ > 0 enters the Fock matrix directly, relaxing Kohn-Sham orbitals and P₀₁ self-consistently, while DIIS reaches machine precision well before step 15.'
                : zh
                  ? '切至“纯核电荷 Z_i”模式后，‖∂E_NL/∂P‖ 严格退化为 0，轨道密度 ΔP === 0——该模型退化成加在固定 DFT 能量上的坐标力场（Δ-ML），不再随自洽电子结构演化。'
                  : 'Switching to Z_i-only embedding drops ‖∂E_NL/∂P‖ identically to 0 and freezes ΔP === 0—reducing the model to an additive coordinate force field outside the electronic density minimization.'}
            </p>
          </div>

          {/* Panel B: Figure 7 A100 Runtime Scaling & Appendix M Complexity */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'B. 聚乙炔/累积烯 C_N H₄ 单张 A100 耗时实测（Fig. 7）与复杂度' : 'B. Cumulene C_N H₄ A100 Runtime (Fig. 7) & Complexity'}
              </h3>
              <GlassTabs<ScalingTabMode>
                aria-label="Scaling view switch"
                size="sm"
                value={scalingTab}
                onValueChange={setScalingTab}
                options={[
                  { value: 'fig7-gpu', label: zh ? 'Fig. 7 A100 实测' : 'Fig. 7 A100' },
                  { value: 'app-m-ops', label: zh ? 'App. D/M 理论量级' : 'App. M Ops' },
                ]}
              />
            </div>

            {scalingTab === 'fig7-gpu' ? (
              <svg
                viewBox="0 0 385 198"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                role="img"
                aria-label="Figure 7 runtime scaling on cumulene C_N H_4"
              >
                {[0.0, 0.5, 1.0, 1.5, 2.0, 2.5].map((t) => {
                  const y = secToY(t)
                  return (
                    <g key={t}>
                      <line x1={48} y1={y} x2={370} y2={y} stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.08)'} />
                      <text x={42} y={y + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                        {t.toFixed(1)}s
                      </text>
                    </g>
                  )
                })}
                {[2, 10, 18, 26, 36].map((nv) => (
                  <g key={nv}>
                    <line x1={chainToX(nv)} y1={22} x2={chainToX(nv)} y2={176} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.06)'} />
                    <text x={chainToX(nv)} y={190} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                      C{nv}
                    </text>
                  </g>
                ))}
                <line x1={48} y1={176} x2={370} y2={176} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <line x1={48} y1={22} x2={48} y2={176} stroke={isDark ? '#64748b' : '#94a3b8'} />

                {/* Vertical inspection line at chainN */}
                <line
                  x1={chainToX(fig7Summary.nCarbons)}
                  y1={22}
                  x2={chainToX(fig7Summary.nCarbons)}
                  y2={176}
                  stroke={isDark ? '#f8fafc' : '#0f172a'}
                  strokeDasharray="3 3"
                  strokeOpacity={0.45}
                />

                {FIG7_RUNTIME_SERIES.map((series) => {
                  const d = `M ${series.timesSec
                    .map((sec, i) => `${chainToX(FIG7_CUMULENE_NS[i]).toFixed(1)},${secToY(sec).toFixed(1)}`)
                    .join(' L ')}`
                  const isEgxc = series.key === 'EG-XC'
                  const valHere = fig7Summary.runtimes[series.key]
                  return (
                    <g key={series.key}>
                      <path
                        d={d}
                        fill="none"
                        stroke={series.color}
                        strokeWidth={isEgxc ? 2.8 : 1.7}
                      />
                      <circle
                        cx={chainToX(fig7Summary.nCarbons)}
                        cy={secToY(valHere)}
                        r={isEgxc ? 4.5 : 3.2}
                        fill={series.color}
                        stroke={isDark ? '#0f172a' : '#ffffff'}
                        strokeWidth="1"
                      />
                    </g>
                  )
                })}

                {/* Compact Legend */}
                {FIG7_RUNTIME_SERIES.map((s, idx) => (
                  <g key={s.key} transform={`translate(56, ${28 + idx * 14})`}>
                    <line x1={0} y1={0} x2={14} y2={0} stroke={s.color} strokeWidth={s.key === 'EG-XC' ? 2.8 : 1.8} />
                    <text x={18} y={3.5} fill={isDark ? '#e2e8f0' : '#1e293b'} fontSize="9.5" fontFamily="var(--font-mono)">
                      {s.label}: {fig7Summary.runtimes[s.key].toFixed(3)}s
                    </text>
                  </g>
                ))}
              </svg>
            ) : (
              <div className="flex flex-col gap-2.5 rounded-xl border border-black/8 bg-black/[0.02] p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.02]">
                <div className="font-semibold text-slate-900 dark:text-white">
                  {zh
                    ? `体系规模假设（N_atoms = ${complexity.nAtoms}, N_bas = ${complexity.nBas}, N_aux ≈ ${complexity.nAux}, N_quad ≈ ${complexity.nQuad}）`
                    : `System Complexity (N_atoms = ${complexity.nAtoms}, N_bas = ${complexity.nBas}, N_aux ≈ ${complexity.nAux}, N_quad ≈ ${complexity.nQuad})`}
                </div>
                <div className="space-y-1.5 font-mono-tech text-[11px]">
                  <div className="flex justify-between rounded bg-white/60 px-2.5 py-1.5 dark:bg-white/[0.04]">
                    <span>Exact 4-index ERI O(N_bas⁴)</span>
                    <span className="font-bold text-rose-600 dark:text-rose-400">{complexity.eriExactOps.toExponential(2)}</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/60 px-2.5 py-1.5 dark:bg-white/[0.04]">
                    <span>Density-Fitted ERI O(N_bas² N_aux) (App. D)</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {complexity.eriDensityFitOps.toExponential(2)} ({complexity.densityFitSpeedup.toFixed(1)}× {zh ? '降幅' : 'less'})
                    </span>
                  </div>
                  <div className="flex justify-between rounded bg-white/60 px-2.5 py-1.5 dark:bg-white/[0.04]">
                    <span>Hybrid Exact Exchange O(N_bas³ N_aux)</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{complexity.exactExchangeOps.toExponential(2)}</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/60 px-2.5 py-1.5 dark:bg-white/[0.04]">
                    <span>EG-XC Grid Eval (mGGA + g_NL)</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">{complexity.egxcGridOps.toExponential(2)}</span>
                  </div>
                  <div className="flex justify-between rounded bg-white/60 px-2.5 py-1.5 dark:bg-white/[0.04]">
                    <span>EG-XC Point-Cloud NequIP O(N_nuc² d l_max³ T)</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{complexity.egxcGnnOps.toExponential(2)}</span>
                  </div>
                </div>
                <MathFormula
                  display
                  tex={String.raw`\underbrace{O(N_{\mathrm{nuc}}^2\,d\,l_{\max}^3\,T)}_{\text{EG-XC message passing}} \ll \underbrace{O(N_{\mathrm{bas}}^3\,N_{\mathrm{aux}})}_{\text{DF Exact Exchange (Hybrid)}}`}
                />
              </div>
            )}

            <RangeSlider
              label={`${zh ? '累积烯碳链长度' : 'Cumulene chain'} C_${fig7Summary.nCarbons}H₄ (${fig7Summary.nElectrons} e⁻)`}
              value={chainN}
              onChange={(v) => setChainN(Math.round(v / 2) * 2)}
              min={2}
              max={36}
              step={2}
              size="sm"
              color="#ff9500"
            />

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-sm font-bold text-amber-600 dark:text-amber-400">
                  +{fig7Summary.overheadVsDickPct.toFixed(1)}%
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">vs Dick2021</div>
              </div>
              <div className="rounded-xl border border-emerald-600/25 bg-emerald-500/10 p-2.5">
                <div className="font-mono-tech text-sm font-bold text-emerald-700 dark:text-emerald-300">
                  +{fig7Summary.b3lypSlowdownPct.toFixed(1)}%
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? 'B3LYP 比 EG-XC 慢' : 'B3LYP slower'}
                </div>
              </div>
              <div className="rounded-xl border border-blue-600/25 bg-blue-500/10 p-2.5">
                <div className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-300">
                  +{fig7Summary.wb97xSlowdownPct.toFixed(1)}%
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                  {zh ? 'ωB97X 比 EG-XC 慢' : 'ωB97X slower'}
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '在小分子（C₂H₄）时 EG-XC 耗时约 Dick2021 的 2.4×；但在大共轭链 C₃₆H₄ 处，网格与特征计算占比反超 GNN，使 EG-XC 与半局域基线仅差 ~8%（正文报道最大 C₃₈H₄ 为 7%），而杂化泛函 B3LYP 与 ωB97X 分别慢 43.5% 与 96.4%（6-31G(d), 15 SCF 步, A100）。'
                : 'On tiny C₂H₄, EG-XC is ~2.4× slower than Dick2021, but at C₃₆H₄ density/SCF grid costs dominate so EG-XC is only ~8% slower (7% reported for C₃₈H₄) while hybrids B3LYP (+43.5%) and ωB97X (+96.4%) scale much worse.'}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
