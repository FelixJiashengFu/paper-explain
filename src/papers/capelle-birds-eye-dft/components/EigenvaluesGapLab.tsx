import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { SINGLE_PARTICLE_EQUATIONS } from '../data/dftData'
import { evaluateBandGapAnatomy } from '../engine/dftEngine'

type GapPresetId = 'exact-semi' | 'lda-gga' | 'mott-oxide' | 'metal'

const GAP_PRESETS: Record<
  GapPresetId,
  { ionizationEnergy: number; ksAffinity: number; deltaXc: number; label: Record<Lang, string> }
> = {
  'exact-semi': {
    ionizationEnergy: 5.4,
    ksAffinity: 4.2,
    deltaXc: 1.1,
    label: { zh: '精确半导体 (Si 类示例)', en: 'Exact Semiconductor' },
  },
  'lda-gga': {
    ionizationEnergy: 5.4,
    ksAffinity: 4.2,
    deltaXc: 0,
    label: { zh: '标准 LDA / GGA (Δxc=0)', en: 'LDA / GGA (Δxc=0)' },
  },
  'mott-oxide': {
    ionizationEnergy: 6.2,
    ksAffinity: 5.6,
    deltaXc: 2.6,
    label: { zh: '强关联过渡金属氧化物', en: 'Strongly Correlated Oxide' },
  },
  metal: {
    ionizationEnergy: 4.5,
    ksAffinity: 4.5,
    deltaXc: 0,
    label: { zh: '金属 (HOMO=LUMO=EF)', en: 'Metal (HOMO=LUMO=EF)' },
  },
}

export function EigenvaluesGapLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [preset, setPreset] = useState<GapPresetId>('exact-semi')
  const [ionizationEnergy, setIonizationEnergy] = useState<number>(5.4)
  const [ksAffinity, setKsAffinity] = useState<number>(4.2)
  const [deltaXc, setDeltaXc] = useState<number>(1.1)

  const applyPreset = (id: GapPresetId) => {
    setPreset(id)
    const p = GAP_PRESETS[id]
    setIonizationEnergy(p.ionizationEnergy)
    setKsAffinity(p.ksAffinity)
    setDeltaXc(p.deltaXc)
  }

  const gap = useMemo(
    () =>
      evaluateBandGapAnatomy({
        ionizationEnergy,
        ksAffinity: Math.min(ksAffinity, ionizationEnergy),
        deltaXc,
      }),
    [ionizationEnergy, ksAffinity, deltaXc],
  )

  // Map energy levels (eV relative to vacuum = 0) into SVG coordinates
  const svgW = 500
  const svgH = 290
  const padT = 26
  const padB = 26
  const eTop = Math.max(0.6, gap.homoNPlus1 + 0.8)
  const eBot = Math.min(-1.0, gap.homoN - 0.8)
  const toY = (energy: number) => padT + ((eTop - energy) / (eTop - eBot)) * (svgH - padT - padB)

  const y0 = toY(0)
  const yHomoN1 = toY(gap.homoNPlus1)
  const yLumoN = toY(gap.lumoN)
  const yHomoN = toY(gap.homoN)

  const axisInk = isDark ? '#cbd5e1' : '#334155'
  const lineInk = isDark ? '#64748b' : '#475569'

  const ArrowV = ({
    x,
    y1,
    y2,
    label,
    color,
    labelSide = 'right',
  }: {
    x: number
    y1: number
    y2: number
    label: string
    color: string
    labelSide?: 'left' | 'right'
  }) => {
    const top = Math.min(y1, y2)
    const bot = Math.max(y1, y2)
    const tooTiny = bot - top < 8
    const mid = (top + bot) / 2
    return (
      <g>
        <line x1={x} y1={top} x2={x} y2={bot} stroke={color} strokeWidth="2" />
        {!tooTiny && (
          <>
            <path d={`M ${x - 4} ${top + 6} L ${x} ${top} L ${x + 4} ${top + 6}`} fill="none" stroke={color} strokeWidth="1.6" />
            <path d={`M ${x - 4} ${bot - 6} L ${x} ${bot} L ${x + 4} ${bot - 6}`} fill="none" stroke={color} strokeWidth="1.6" />
          </>
        )}
        <text
          x={labelSide === 'right' ? x + 6 : x - 6}
          y={mid + 4}
          textAnchor={labelSide === 'right' ? 'start' : 'end'}
          fontSize="11"
          fontWeight="700"
          fill={color}
        >
          {label}
        </text>
      </g>
    )
  }

  return (
    <section id="dft-gaps-eigenvalues" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '第 4.1.3 & 4.2.2–4.2.3 章 · 本征值物理意义与带隙问题' : 'Sections 4.1.3 & 4.2.2–4.2.3 · Eigenvalues, Band Gap & Dyson'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '为什么用“精确泛函”算出的 Kohn–Sham 带隙依然不等于真实带隙？'
            : 'Why Even the Exact Kohn–Sham Gap Differs From the True Fundamental Gap'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '在 KS 方程（Eq. 71）中，严格来说只有密度 n(r) 具备物理实在；除最高占据态本征值满足 ε_N(N) = −I 与 ε_{N+1}(N+1) = −A（仅精确泛函成立）外，其余 εᵢ 本质是拉格朗日乘子。由于真实交换关联泛函对粒子数 N 跨越整数时存在系统依赖但空间均匀的跳跃 Δ_xc = v_xc⁺ − v_xc⁻（Eq. 65），真实基本带隙 Δ = I − A 恒等于 KS 单粒子带隙与导数不连续性之和（Eq. 67）。'
            : 'In Kohn–Sham theory, only n(r) is strictly physical; only the highest occupied eigenvalue ε_N(N) = −I (and ε_{N+1}(N+1) = −A for exact Exc) is rigorous. Because exact Exc[n] has a spatially uniform derivative jump Δ_xc = v_xc⁺ − v_xc⁻ across integer N (Eq. 65), the true fundamental gap equals Δ = Δ_KS + Δ_xc (Eq. 67).'}
        </p>

        {/* Eq. (65)-(67) */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-400">
            {zh ? '导数不连续性与基本带隙恒等式 · Eqs. (65)–(67)' : 'Derivative Discontinuity & Fundamental Gap · Eqs. (65)–(67)'}
          </div>
          <MathFormula
            display
            tex={String.raw`\Delta = E(N+1)+E(N-1)-2E(N)=I-A=\underbrace{(\epsilon_{N+1}(N)-\epsilon_N(N))}_{\Delta_{KS}}+\underbrace{\big(v_{xc}^+(\mathbf{r})-v_{xc}^-(\mathbf{r})\big)}_{\Delta_{xc}}`}
          />
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '标准 LDA 与 GGA 对粒子数的导数连续，必然给出 Δ_xc = 0，从而系统性地低估半导体与绝缘体带隙——强关联过渡金属氧化物尤为严峻（脚注 7 指出固体能隙误差甚至可达 100%）。'
              : 'Standard local and semilocal functionals (LDA/GGA) vary smoothly across integer N, predicting Δ_xc = 0 and systematically underestimating fundamental gaps (by up to 100% in solids, Fn. 7).'}
          </p>
        </div>

        {/* Interactive Fig. 2 Workbench */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '图 2 交互实验室：真空能级 0 下的 KS 本征值与真实带隙解剖（p. 36）' : 'Interactive Fig. 2: KS Eigenvalues Relative to Vacuum Level 0 (p. 36)'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '调节电离能 I(N)、KS 亲和势 A_KS(N) 与导数不连续性 Δ_xc，观察真实带隙 Δ 与 A_KS 的错位关系。'
                  : 'Vary I(N), A_KS(N), and Δ_xc to inspect how Δ_xc separates HOMO(N+1) from LUMO(N).'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(GAP_PRESETS) as GapPresetId[]).map((id) => (
                <GlassButton
                  key={id}
                  size="sm"
                  material={preset === id ? 'tinted' : 'clear'}
                  className={preset === id ? 'bg-blue-600 text-white' : undefined}
                  onClick={() => applyPreset(id)}
                >
                  {GAP_PRESETS[id].label[lang]}
                </GlassButton>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full rounded-xl border border-black/8 bg-slate-50/70 dark:border-white/10 dark:bg-slate-950/50"
                role="img"
                aria-label="Figure 2 Kohn-Sham eigenvalues and band gap diagram"
              >
                {/* Vacuum 0 */}
                <line x1="120" y1={y0} x2="480" y2={y0} stroke={axisInk} strokeWidth="1.6" />
                <text x="112" y={y0 + 4} textAnchor="end" fontSize="11" fontWeight="700" fill={axisInk}>
                  0 (Vacuum)
                </text>

                {/* HOMO(N+1) */}
                <line x1="120" y1={yHomoN1} x2="480" y2={yHomoN1} stroke="#059669" strokeWidth="1.6" strokeDasharray="5 3" />
                <text x="112" y={yHomoN1 + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="#059669">
                  HOMO(N+1)
                </text>

                {/* LUMO(N) */}
                <line x1="120" y1={yLumoN} x2="480" y2={yLumoN} stroke="#2563eb" strokeWidth="1.6" />
                <text x="112" y={yLumoN + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="#2563eb">
                  LUMO(N)
                </text>

                {/* HOMO(N) */}
                <line x1="120" y1={yHomoN} x2="480" y2={yHomoN} stroke="#be123c" strokeWidth="1.8" />
                <text x="112" y={yHomoN + 4} textAnchor="end" fontSize="11" fontWeight="600" fill="#be123c">
                  HOMO(N)
                </text>

                {/* Vertical arrows */}
                <ArrowV x={165} y1={y0} y2={yHomoN1} label={`A = ${gap.electronAffinity.toFixed(2)}`} color="#059669" />
                <ArrowV x={232} y1={y0} y2={yLumoN} label={`A_KS = ${gap.ksAffinity.toFixed(2)}`} color="#2563eb" />
                <ArrowV x={295} y1={yLumoN} y2={yHomoN1} label={`Δxc = ${gap.deltaXc.toFixed(2)}`} color="#d97706" />
                <ArrowV x={345} y1={yHomoN} y2={yLumoN} label={`ΔKS = ${gap.deltaKs.toFixed(2)}`} color={lineInk} />
                <ArrowV x={402} y1={yHomoN} y2={yHomoN1} label={`Δ = ${gap.fundamentalGap.toFixed(2)}`} color="#7c3aed" />
                <ArrowV x={455} y1={yHomoN} y2={y0} label={`I = ${gap.ionizationEnergy.toFixed(2)}`} color="#be123c" />
              </svg>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-3 rounded-xl border border-black/8 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <RangeSlider
                  label={`${zh ? '电离能 I(N) = −ε_N(N)' : 'Ionization Energy I(N)'} = ${ionizationEnergy.toFixed(2)} eV`}
                  value={ionizationEnergy}
                  onChange={(v) => {
                    setIonizationEnergy(v)
                    if (ksAffinity > v) setKsAffinity(v)
                  }}
                  min={2.0}
                  max={12.0}
                  step={0.1}
                  size="sm"
                  color="#be123c"
                  theme={isDark ? 'dark' : 'light'}
                />
                <RangeSlider
                  label={`${zh ? 'KS 亲和势 A_KS = −ε_{N+1}(N)' : 'KS Affinity A_KS'} = ${Math.min(ksAffinity, ionizationEnergy).toFixed(2)} eV`}
                  value={Math.min(ksAffinity, ionizationEnergy)}
                  onChange={setKsAffinity}
                  min={0.5}
                  max={ionizationEnergy}
                  step={0.1}
                  size="sm"
                  color="#2563eb"
                  theme={isDark ? 'dark' : 'light'}
                />
                <RangeSlider
                  label={`${zh ? 'xc 导数不连续性 Δ_xc' : 'Derivative Discontinuity Δ_xc'} = ${deltaXc.toFixed(2)} eV`}
                  value={deltaXc}
                  onChange={setDeltaXc}
                  min={0}
                  max={4.5}
                  step={0.1}
                  size="sm"
                  color="#d97706"
                  theme={isDark ? 'dark' : 'light'}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-black/8 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="text-slate-500 dark:text-slate-400">
                    {zh ? '真实多体带隙 Δ' : 'Fundamental Gap Δ'}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-lg font-semibold text-violet-700 dark:text-violet-300">
                    {gap.fundamentalGap.toFixed(2)} eV
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/70 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="text-slate-500 dark:text-slate-400">
                    {zh ? 'KS 单粒子带隙 Δ_KS' : 'KS Single-Particle Δ_KS'}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-lg font-semibold text-slate-900 dark:text-white">
                    {gap.deltaKs.toFixed(2)} eV
                  </div>
                </div>
                <div className="col-span-2 rounded-xl bg-amber-500/12 px-3 py-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                  {gap.electronAffinity < 0 ? (
                    <span>
                      {zh
                        ? `注意：此时 A = ${gap.electronAffinity.toFixed(2)} eV < 0，对应阴离子非束缚态；LDA/GGA 因 Δ_xc = 0 往往把弱束缚负离子算错或算成非束缚（Fn. 15）。`
                        : `Note: A = ${gap.electronAffinity.toFixed(2)} eV < 0 (unbound anion). Exponential tail decay in LDA/GGA similarly destabilizes negative ions (Fn. 15).`}
                    </span>
                  ) : (
                    <span>
                      {zh
                        ? `若忽略 Δ_xc（例如标准 LDA/GGA），带隙被低估 ${gap.deltaXc.toFixed(2)} eV（占真实带隙 ${gap.gapUnderestimatePct.toFixed(1)}%）。固体中的能量差值需改用总能差 I = E₀(N−1)−E₀(N) 或 GW 近似（Fn. 39）。`
                        : `Ignoring Δ_xc underestimates the gap by ${gap.deltaXc.toFixed(2)} eV (${gap.gapUnderestimatePct.toFixed(1)}% of Δ). Better I and A come from total-energy differences or GW (Fn. 39).`}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sec. 4.2.3 Hartree, Hartree-Fock, Kohn-Sham, Dyson Comparison */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {zh
              ? 'Sec. 4.2.3 四大单粒子有效方程横向对比：Hartree · Hartree–Fock · Kohn–Sham · Dyson'
              : 'Sec. 4.2.3 Single-Particle Equations Compared: Hartree · Hartree–Fock · Kohn–Sham · Dyson'}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '前三个方程均可看作精确 Dyson 方程（Eq. 78）的简化：KS 用局域且不依赖能量的势 vs(r) 替代非局域、能量依赖的不可约自能 Σ(r,r′,E_k)。若仅用于求基态密度，KS 方程本身并非近似而是严格数学工具。'
              : 'Hartree, HF, and KS can all be viewed as approximations to Dyson’s equation (78), where KS replaces nonlocal, energy-dependent Σ(r,r′,Ek) with a local, static vs(r). When used purely to obtain n(r), KS itself is exact.'}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {SINGLE_PARTICLE_EQUATIONS.map((eq) => (
              <div
                key={eq.id}
                className="rounded-xl border border-black/8 bg-white/75 p-4 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-950 dark:text-white">
                    {eq.name[lang]}
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                    {eq.eqRef}
                  </span>
                </div>
                <MathFormula display tex={eq.tex} />
                <dl className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <div>
                    <dt className="inline font-semibold text-slate-800 dark:text-slate-100">
                      {zh ? '势算符：' : 'Operator: '}
                    </dt>
                    <dd className="inline">{eq.operatorNature[lang]}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-800 dark:text-slate-100">
                      {zh ? '交换与关联：' : 'Ex & Ec: '}
                    </dt>
                    <dd className="inline">
                      {eq.exchange[lang]} · {eq.correlation[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-slate-800 dark:text-slate-100">
                      {zh ? '本征值含义：' : 'Eigenvalues: '}
                    </dt>
                    <dd className="inline">{eq.eigenvalueMeaning[lang]}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
