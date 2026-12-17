import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG3_CASES } from '../data/dm21Data'
import {
  STRETCH_PRESETS,
  teachHumpHeight,
  teachStretchAsymptote,
  teachStretchEnergy,
  type StretchModelParams,
} from '../engine/dm21Engine'

type Kind = 'H2plus' | 'H2'

const R_MIN = 0.5
const R_MAX = 6

function polyline(points: Array<[number, number]>): string {
  return points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
}

export function StretchingLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [kind, setKind] = useState<Kind>('H2plus')
  const [errorKcal, setErrorKcal] = useState(0)
  const [humpKcal, setHumpKcal] = useState(34)
  const [fractionalOcc, setFractionalOcc] = useState(false)

  const base = kind === 'H2plus' ? STRETCH_PRESETS.h2plusExact : STRETCH_PRESETS.h2Dm21Int
  const params: StretchModelParams = useMemo(
    () => ({ ...base, errorKcal, humpKcal, fractionalOcc }),
    [base, errorKcal, humpKcal, fractionalOcc],
  )
  const reference: StretchModelParams = kind === 'H2plus' ? STRETCH_PRESETS.h2plusExact : STRETCH_PRESETS.h2Exact
  const noHump: StretchModelParams = useMemo(() => ({ ...params, fractionalOcc: true }), [params])

  const chart = useMemo(() => {
    const w = 520
    const h = 290
    const padL = 50
    const padR = 16
    const padT = 18
    const padB = 38
    const steps = 180
    const sample = (p: StretchModelParams): Array<[number, number]> => {
      const pts: Array<[number, number]> = []
      for (let i = 0; i <= steps; i += 1) {
        const r = R_MIN + (i / steps) * (R_MAX - R_MIN)
        pts.push([r, teachStretchEnergy(r, p)])
      }
      return pts
    }
    const active = sample(params)
    const ref = sample(reference)
    const removed = sample(noHump)
    const all = [...active, ...ref, ...removed].map(([, e]) => e)
    const lo = Math.min(...all, 0) - 10
    const hi = Math.max(...all, 0) + 10
    const x = (r: number) => padL + ((r - R_MIN) / (R_MAX - R_MIN)) * (w - padL - padR)
    const y = (e: number) => padT + ((hi - e) / (hi - lo)) * (h - padT - padB)
    const toPx = (pts: Array<[number, number]>): Array<[number, number]> => pts.map(([r, e]) => [x(r), y(e)])
    return {
      w, h, padL, padR, padT, padB, lo, hi, x, y,
      active: toPx(active),
      ref: toPx(ref),
      removed: toPx(removed),
    }
  }, [params, reference, noHump])

  const asymptote = teachStretchAsymptote(params)
  const humpHeight = teachHumpHeight(params)
  const showRemovedCurve = kind === 'H2' && !fractionalOcc && humpKcal > 0
  const activeColor = kind === 'H2plus' ? '#2563eb' : errorKcal > 0.5 ? '#d97706' : '#7c3aed'

  const yTicks = useMemo(() => {
    const span = chart.hi - chart.lo
    const raw = span / 5
    const mag = 10 ** Math.floor(Math.log10(raw))
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw
    const ticks: number[] = []
    const start = Math.ceil(chart.lo / step) * step
    for (let v = start; v <= chart.hi; v += step) ticks.push(Math.round(v * 100) / 100)
    return ticks
  }, [chart.lo, chart.hi])

  const pickKind = (next: Kind) => {
    setKind(next)
    if (next === 'H2plus') {
      setErrorKcal(0)
      setHumpKcal(0)
      setFractionalOcc(false)
    } else {
      setErrorKcal(0)
      setHumpKcal(34)
      setFractionalOcc(false)
    }
  }

  const loadPreset = (key: keyof typeof STRETCH_PRESETS) => {
    const p = STRETCH_PRESETS[key]
    setKind(p.kind)
    setErrorKcal(p.errorKcal)
    setHumpKcal(p.humpKcal)
    setFractionalOcc(p.fractionalOcc)
  }

  return (
    <section id="dm21-stretching" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '03 · 键解离曲线 · 把抽象误差变成看得见的曲线' : '03 · Bond-stretching curves · Making the abstract error visible'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '带电分子解离不该“永远结合”，闭壳层解离不该“越拉越高”'
            : 'A charged molecule must not stay bound forever; a closed shell must not climb forever'}
        </h2>
        <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'FC/FS 误差最直接的两个后果都在解离曲线上现形。带正电的双原子（H₂⁺、He₂⁺、C₂H₆⁺）：凸的 FC 误差让电荷在两个碎片间摊开以降低能量，于是哪怕相距无穷远能量也低于正确极限——泛函预测“带电分子在无穷远仍结合”（Fig. 2C）。中性闭壳层（H₂、N₂、C₂H₆）：传统泛函把拉伸后的能量一路抬到远高于正确渐近线（Fig. 2D）。作者顺势重述“静态相关误差”：不是单参考方法描述不了近简并，而是闭壳层轨道无法打破自旋对称性去局域自旋，带 FS 误差的泛函就给自旋离域解过高的能量。DM21 把两类渐近线都拉回正确位置；代价是中性键中段出现一个“鼓包”，允许 HOMO/LUMO 分数占据后鼓包消失。'
            : 'Two direct consequences of FC/FS errors show up in dissociation curves. For charged diatomics (H₂⁺, He₂⁺, C₂H₆⁺) a convex FC error lets charge spread across the fragments to lower the energy, so even at infinite separation the energy sits below the correct limit — the functional predicts a charged molecule stays bound forever (Fig. 2C). For neutral closed shells (H₂, N₂, C₂H₆) traditional functionals push the stretched energy far above the correct asymptote (Fig. 2D). The authors reframe the “static correlation error”: it is not that single-reference methods cannot represent near-degeneracy, but that closed-shell orbitals cannot break spin symmetry to localise spins, so functionals with FS error give spin-delocalised solutions too-high energies. DM21 restores both asymptotes; the price is a mid-distance “hump” for neutral bonds, which disappears when HOMO/LUMO fractional occupation is allowed.'}
        </p>

        {/* ------------------------------ Lab 2 ------------------------------ */}
        <div className="mt-7 border-t border-black/10 pt-6 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {zh ? '交互实验室 2 · 键解离模拟器' : 'Interactive Lab 2 · Bond-stretching simulator'}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '切换 H₂⁺ / H₂，拖误差幅度，看渐近线与鼓包怎样变化'
                  : 'Switch H₂⁺ / H₂, drag the error size, watch asymptotes and the hump respond'}
              </h3>
            </div>
            <GlassTabs<Kind>
              aria-label="Stretching system"
              size="sm"
              value={kind}
              onValueChange={pickKind}
              options={[
                { value: 'H2plus', label: zh ? 'H₂⁺ · 带电（FC 误差）' : 'H₂⁺ · charged (FC error)' },
                { value: 'H2', label: zh ? 'H₂ · 中性闭壳层（FS 误差）' : 'H₂ · closed shell (FS error)' },
              ]}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap gap-1.5">
                {kind === 'H2plus' ? (
                  <>
                    <GlassButton size="sm" material={errorKcal === 0 ? 'tinted' : 'clear'} className={errorKcal === 0 ? 'bg-blue-600 text-white' : undefined} onClick={() => loadPreset('h2plusExact')}>
                      {zh ? '精确 / DM21' : 'Exact / DM21'}
                    </GlassButton>
                    <GlassButton size="sm" material={errorKcal === 32 ? 'tinted' : 'clear'} className={errorKcal === 32 ? 'bg-blue-600 text-white' : undefined} onClick={() => loadPreset('h2plusConvex')}>
                      {zh ? '传统泛函 · 凸 FC 误差' : 'Traditional · convex FC error'}
                    </GlassButton>
                  </>
                ) : (
                  <>
                    <GlassButton size="sm" material={errorKcal === 0 && fractionalOcc ? 'tinted' : 'clear'} className={errorKcal === 0 && fractionalOcc ? 'bg-violet-600 text-white' : undefined} onClick={() => loadPreset('h2Dm21Frac')}>
                      {zh ? 'DM21 · 分数占据' : 'DM21 · frac. occ.'}
                    </GlassButton>
                    <GlassButton size="sm" material={errorKcal === 0 && !fractionalOcc ? 'tinted' : 'clear'} className={errorKcal === 0 && !fractionalOcc ? 'bg-violet-600 text-white' : undefined} onClick={() => loadPreset('h2Dm21Int')}>
                      {zh ? 'DM21 · 整数占据（鼓包）' : 'DM21 · int. occ. (hump)'}
                    </GlassButton>
                    <GlassButton size="sm" material={errorKcal > 50 ? 'tinted' : 'clear'} className={errorKcal > 50 ? 'bg-amber-600 text-white' : undefined} onClick={() => loadPreset('h2Concave')}>
                      {zh ? '传统泛函 · 凹 FS 误差' : 'Traditional · concave FS error'}
                    </GlassButton>
                  </>
                )}
              </div>

              <svg viewBox={`0 0 ${chart.w} ${chart.h}`} className="mt-2 h-auto w-full" role="img" aria-label="Bond stretching energy curves">
                {yTicks.map((v) => (
                  <g key={v}>
                    <line x1={chart.padL} x2={chart.w - chart.padR} y1={chart.y(v)} y2={chart.y(v)} stroke="currentColor" strokeOpacity={0.1} strokeWidth={0.8} />
                    <text x={chart.padL - 6} y={chart.y(v) + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                      {v}
                    </text>
                  </g>
                ))}
                {[0, 1, 2, 3, 4, 5, 6].map((r) => (
                  <text key={r} x={chart.x(r)} y={chart.h - 14} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
                    {r}
                  </text>
                ))}
                {/* zero asymptote line */}
                <line x1={chart.padL} x2={chart.w - chart.padR} y1={chart.y(0)} y2={chart.y(0)} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.2} />
                <text x={chart.w - chart.padR - 2} y={chart.y(0) - 4} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.6}>
                  {zh ? '正确解离极限 E(∞) = 0' : 'correct limit E(∞) = 0'}
                </text>
                {/* Re guide */}
                <line x1={chart.x(base.Re)} x2={chart.x(base.Re)} y1={chart.padT} y2={chart.h - chart.padB} stroke="currentColor" strokeOpacity={0.18} strokeWidth={0.9} strokeDasharray="3 3" />
                <text x={chart.x(base.Re) + 4} y={chart.padT + 10} fontSize={8.5} fill="currentColor" opacity={0.55}>
                  Rₑ = {base.Re} Å
                </text>

                <polyline points={polyline(chart.ref)} fill="none" stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.6} strokeDasharray="6 4" />
                {showRemovedCurve && (
                  <polyline points={polyline(chart.removed)} fill="none" stroke="#7c3aed" strokeOpacity={0.55} strokeWidth={1.8} strokeDasharray="2 3" />
                )}
                <polyline points={polyline(chart.active)} fill="none" stroke={activeColor} strokeWidth={2.6} />
                <text x={chart.padL} y={12} fontSize={9} fill="currentColor" opacity={0.65}>
                  {zh ? 'E(R) [kcal/mol]' : 'E(R) [kcal/mol]'}
                </text>
                <text x={chart.w - chart.padR} y={chart.h - 2} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.55}>
                  {zh ? '键长 R [Å]' : 'bond length R [Å]'}
                </text>
              </svg>

              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-slate-400" style={{ borderTop: '2px dashed currentColor' }} />
                  {zh ? '精确参考（无误差）' : 'exact reference (no error)'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-1 w-4 rounded" style={{ background: activeColor }} />
                  {zh ? '当前模型' : 'current model'}
                </span>
                {showRemovedCurve && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 rounded" style={{ background: '#7c3aed', opacity: 0.6 }} />
                    {zh ? '同一模型但开启分数占据（鼓包消失）' : 'same model with fractional occupation (hump removed)'}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '示意曲线（Morse 势 + 渐近线误差项 + 鼓包项），按 Fig. 2C/2D 的曲线形状重建：H₂⁺ 的 Dₑ ≈ 64.4 kcal/mol、Rₑ ≈ 1.06 Å，H₂ 的 Dₑ ≈ 109.5 kcal/mol、Rₑ ≈ 0.74 Å（教科书光谱常数，仅作坐标参考）；误差幅度是滑杆参数，不是原文数字化数据。'
                  : 'Schematic curves (Morse potential + asymptote error term + hump), shaped after Fig. 2C/2D: H₂⁺ Dₑ ≈ 64.4 kcal/mol, Rₑ ≈ 1.06 Å; H₂ Dₑ ≈ 109.5 kcal/mol, Rₑ ≈ 0.74 Å (textbook spectroscopic constants for orientation only); error magnitudes are slider parameters, not digitised paper data.'}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <div>
                <RangeSlider
                  label={
                    kind === 'H2plus'
                      ? `${zh ? 'FC 虚假结合幅度' : 'FC spurious-binding size'} = ${errorKcal.toFixed(0)} kcal/mol`
                      : `${zh ? 'FS 渐近线误差' : 'FS asymptote error'} = ${errorKcal.toFixed(0)} kcal/mol`
                  }
                  value={errorKcal}
                  onChange={setErrorKcal}
                  min={0}
                  max={kind === 'H2plus' ? 50 : 120}
                  step={1}
                  size="sm"
                  color={kind === 'H2plus' ? '#2563eb' : '#d97706'}
                />
              </div>
              {kind === 'H2' && (
                <div>
                  <RangeSlider
                    label={`${zh ? '整数占据鼓包高度' : 'integer-occupation hump'} = ${humpKcal.toFixed(0)} kcal/mol`}
                    value={humpKcal}
                    onChange={setHumpKcal}
                    min={0}
                    max={60}
                    step={1}
                    size="sm"
                    color="#7c3aed"
                  />
                  <div className="mt-2">
                    <GlassButton
                      size="sm"
                      material={fractionalOcc ? 'tinted' : 'clear'}
                      className={fractionalOcc ? 'bg-violet-600 text-white' : undefined}
                      onClick={() => setFractionalOcc((v) => !v)}
                    >
                      {fractionalOcc
                        ? zh
                          ? '✓ 已开启 HOMO/LUMO 分数占据'
                          : '✓ HOMO/LUMO fractional occupation ON'
                        : zh
                          ? '开启 HOMO/LUMO 分数占据'
                          : 'Turn ON HOMO/LUMO fractional occupation'}
                    </GlassButton>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 text-center">
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                    {asymptote > 0 ? '+' : ''}
                    {asymptote.toFixed(1)} kcal/mol
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? 'R → ∞ 的渐近能量' : 'asymptotic energy at R → ∞'}
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                    {humpHeight.toFixed(1)} kcal/mol
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? '中段鼓包高度' : 'mid-distance hump height'}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {kind === 'H2plus'
                  ? asymptote < -0.5
                    ? zh
                      ? '带电二聚体的渐近线掉到 0 以下：泛函认为 H₂⁺ 在无穷远仍“结合”——这正是电荷离域误差的本质（Fig. 2C 中 B3LYP、M06-2X、ωB97X 的曲线停在 −15 至 −35 kcal/mol 区间）。DM21 与 HF oracle 回到 0。'
                      : 'The charged-dimer asymptote drops below 0: the functional thinks H₂⁺ stays bound at infinite separation — the essence of delocalisation error (in Fig. 2C B3LYP, M06-2X and ωB97X plateau between −15 and −35 kcal/mol). DM21 and the HF oracle return to 0.'
                    : zh
                      ? '误差为 0：渐近线回到 0，H₂⁺ 解离成 H + H⁺ 不再虚假结合。Fig. 2C 的 oracle 对 H₂⁺ 是 HF，对 He₂⁺、C₂H₆⁺ 是 UCCSD(T)。'
                      : 'Zero error: the asymptote returns to 0 and H₂⁺ dissociates properly. In Fig. 2C the oracle is HF for H₂⁺ and UCCSD(T) for He₂⁺ and C₂H₆⁺.'
                  : asymptote > 0.5
                    ? zh
                      ? '中性闭壳层渐近线被抬到 0 以上：自旋离域的拉伸解被高估（Fig. 2D 中传统杂化泛函的曲线一路升到 +100 kcal/mol 以上）。DM21 正确回到 0。'
                      : 'The closed-shell asymptote is pushed above 0: the spin-delocalised stretched solution is overestimated (traditional hybrids in Fig. 2D climb past +100 kcal/mol). DM21 returns to 0 correctly.'
                    : fractionalOcc
                      ? zh
                        ? '渐近线正确回到 0，鼓包已被分数占据消除：这就是 Fig. 2D 里 DM21 实线（frac. occ.）的形态。作者报告在所比较的泛函中，只有 DM21 因占据优化而降低了鼓包能量。'
                        : 'Asymptote correct at 0 and the hump is removed by fractional occupation — the solid DM21 (frac. occ.) curve of Fig. 2D. The authors report that among the functionals compared, only DM21 lowered its hump energy under occupation optimisation.'
                      : zh
                        ? '渐近线正确，但中段留下鼓包（Fig. 2D 的点划线 DM21 int. occ.）：点击上方按钮开启分数占据即可抹平它。'
                        : 'Asymptote is right, but a mid-distance hump remains (the dash-dotted DM21 int. occ. curve in Fig. 2D): switch on fractional occupation above to flatten it.'}
              </p>

              <MathFormula
                display
                tex={String.raw`E(R)=\underbrace{D_e\left(e^{-2a(R-R_e)}-2e^{-a(R-R_e)}\right)}_{\text{Morse}}\ \pm\ \Delta_{\mathrm{err}}\!\left(1-e^{-(R-R_e)/w}\right)\ +\ h\,e^{-\left(\frac{R-R_h}{\sigma}\right)^2}`}
              />
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {zh
                  ? '上式即本页模拟器：H₂⁺ 取负号（凸 FC 虚假结合），H₂ 取正号（凹 FS 过高）；鼓包项 h 只在 H₂ 整数占据时保留。'
                  : 'This is exactly the simulator: minus sign for H₂⁺ (convex FC spurious binding), plus sign for H₂ (concave FS too-high); the hump term h survives only for integer-occupation H₂.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Fig. 3 real systems */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {FIG3_CASES.map((c) => (
          <GlassCard key={c.id} blur={5} tint={isDark ? 0.64 : 0.78} className="flex flex-col gap-3 rounded-[24px] p-5">
            <span className="inline-flex w-fit rounded-full border border-blue-500/30 bg-blue-500/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
              {c.tag[lang]}
            </span>
            <h3 className="text-base font-semibold leading-snug text-slate-950 dark:text-white">{c.title[lang]}</h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{c.body[lang]}</p>
            <ul className="mt-auto space-y-1.5 border-t border-black/8 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
              {c.facts[lang].map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-60" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
