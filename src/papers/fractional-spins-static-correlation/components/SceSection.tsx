import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG1_DATA, FIG2_MOLECULES, FUNCTIONAL_KEYS, type FunctionalKey } from '../data/fspinData'
import { bindingPlateau, fractionalSpinState, halfCurvePeak } from '../engine/fspinEngine'

const COLOR: Record<FunctionalKey, string> = {
  HF: '#dc2626',
  B3LYP: '#2563eb',
  LDA: '#111827',
}

export function SceSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [order, setOrder] = useState<'H' | 'C' | 'N' | 'Cr'>('Cr')
  const [gammaFrac, setGammaFrac] = useState(0) // x = gamma/(2S) in [-0.5, 0.5]
  const [func, setFunc] = useState<FunctionalKey>('HF')

  const rows = useMemo(() => {
    const h = {
      id: 'H' as const,
      label: 'H',
      molecule: 'H₂',
      bond: 1,
      S: 0.5,
      atomPeak: { HF: FIG1_DATA.h.HF[0], B3LYP: FIG1_DATA.h.B3LYP[0], LDA: FIG1_DATA.h.LDA[0] } as Record<FunctionalKey, number>,
      plateau: { HF: bindingPlateau(FIG1_DATA.h2.HF), B3LYP: bindingPlateau(FIG1_DATA.h2.B3LYP), LDA: bindingPlateau(FIG1_DATA.h2.LDA) } as Record<FunctionalKey, number>,
      half: { HF: FIG1_DATA.h.HF, B3LYP: FIG1_DATA.h.B3LYP, LDA: FIG1_DATA.h.LDA } as Record<FunctionalKey, number[]>,
    }
    const rest = FIG2_MOLECULES.map((m) => ({
      id: m.id.replace('2', '') as 'C' | 'N' | 'Cr',
      label: m.atom,
      molecule: m.formula,
      bond: m.bondOrder,
      S: m.S,
      atomPeak: { HF: m.atomCurves.HF[0], B3LYP: m.atomCurves.B3LYP[0], LDA: m.atomCurves.LDA[0] } as Record<FunctionalKey, number>,
      plateau: { HF: bindingPlateau(m.mol.HF), B3LYP: bindingPlateau(m.mol.B3LYP), LDA: bindingPlateau(m.mol.LDA) } as Record<FunctionalKey, number>,
      half: { HF: m.atomCurves.HF, B3LYP: m.atomCurves.B3LYP, LDA: m.atomCurves.LDA } as Record<FunctionalKey, number[]>,
    }))
    return [h, ...rest]
  }, [])

  const row = rows.find((r) => r.id === order)!
  const gamma = gammaFrac * 2 * row.S
  const st = fractionalSpinState(row.S, gamma)
  // interpolate along the half curve x in [0, 0.5] using |x|
  const idx = Math.abs(gammaFrac) * (row.half.HF.length - 1)
  const i0 = Math.floor(idx)
  const i1 = Math.min(row.half.HF.length - 1, i0 + 1)
  const t = idx - i0
  const valAt = (k: FunctionalKey) => row.half[k][i0] + t * (row.half[k][i1] - row.half[k][i0])

  // bar chart data (atom peak at gamma=0)
  const maxVal = Math.max(...rows.flatMap((r) => FUNCTIONAL_KEYS.map((k) => r.atomPeak[k])))
  const W = 520
  const H = 250
  const pad = { l: 46, r: 12, t: 14, b: 42 }
  const groups = rows.length
  const groupW = (W - pad.l - pad.r) / groups
  const barW = groupW / 4.2
  const sx = (g: number, k: number) => pad.l + g * groupW + groupW * 0.1 + k * barW
  const sy = (v: number) => pad.t + ((maxVal - v) / maxVal) * (H - pad.t - pad.b)
  const ticks = [0, 300, 600, 900, 1200, 1500].filter((v) => v <= maxVal * 1.05)

  // SCE definition card numbers
  const sceNow = valAt(func)

  return (
    <section id="fspin-sce" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '05 · 静态相关误差（Eq. 8）' : '05 · Static correlation error (Eq. 8)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '把“缺失的静态相关”变成一个可测量的数' : 'Turning “missing static correlation” into a measurable number'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '解离能的高估通常被归咎于静态相关缺失，而这恰好被解离原子的分数自旋态对恒定性的违背所捕获。作者因此自然地把近似泛函的静态相关误差定义为 SCE = E_v[ρ_fs(S, 0)] − E_v[ρ(S, S)]：精确泛函两者相等、SCE = 0；近似泛函在 γ = 0 处相对整数自旋纯态的能量高估就是 SCE。误差随键数增长，而且解离极限的误差在成键区附近就已开始主导行为——这正是键长、键能、自旋态都会出错的根源。'
            : 'The overestimation of dissociation energies is usually blamed on missing static correlation, and that is exactly what the violation of constancy by the dissociating atom’s fractional-spin state captures. The authors therefore define the static correlation error of an approximate functional as SCE = E_v[ρ_fs(S, 0)] − E_v[ρ(S, S)]: for the exact functional the two are equal and SCE = 0; for approximate functionals the overestimation at γ = 0 relative to the integer-spin pure state is the SCE. The error grows with the number of bonds, and the dissociation-limit error already dominates behaviour near the bonding region — the root of wrong bond lengths, bond energies and spin states.'}
        </p>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.02]">
          <MathFormula
            display
            tex={String.raw`\mathrm{SCE} \;=\; E_v\!\left[\rho_{\mathrm{fs}}(S,0)\right] - E_v\!\left[\rho(S,S)\right] \;=\; E_v\!\left[\rho_{\mathrm{fs}}(S,0)\right] - E_v\!\left[\rho(S,-S)\right]`}
          />
        </div>

        {/* ---------------- gamma dial ---------------- */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'SCE 实验台：把原子从整数自旋拧到分数自旋' : 'SCE bench: twist an atom from integer to fractional spin'}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {rows.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setOrder(r.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                      order === r.id
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-black/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10'
                    }`}
                  >
                    {r.label} ({r.molecule}, {zh ? `${r.bond} 键` : `${r.bond} bond${r.bond > 1 ? 's' : ''}`})
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <RangeSlider
                    label={zh ? `x = γ/(2S) = ${gammaFrac.toFixed(3)}（γ = ${gamma.toFixed(3)}）` : `x = γ/(2S) = ${gammaFrac.toFixed(3)} (γ = ${gamma.toFixed(3)})`}
                    value={gammaFrac}
                    onChange={setGammaFrac}
                    min={-0.5}
                    max={0.5}
                    step={0.005}
                    size="sm"
                    color="#7c3aed"
                  />
                  <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                    <span>{zh ? '纯态 −S' : 'pure −S'}</span>
                    <span>{zh ? 'SCE 定义点 0' : 'SCE point 0'}</span>
                    <span>{zh ? '纯态 +S' : 'pure +S'}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setGammaFrac(0)}
                    className="cursor-pointer rounded-full border border-blue-600 bg-blue-600 px-3 py-1 text-[11px] font-semibold text-white"
                  >
                    {zh ? '跳到 γ = 0（SCE 定义点）' : 'Jump to γ = 0 (SCE point)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGammaFrac(0.5)}
                    className="cursor-pointer rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300"
                  >
                    {zh ? '回到纯态 γ = S' : 'Back to pure state γ = S'}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {FUNCTIONAL_KEYS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setFunc(k)}
                    className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors ${
                      func === k
                        ? 'border-black/20 bg-white shadow-sm dark:border-white/25 dark:bg-white/10'
                        : 'border-black/8 bg-white/50 dark:border-white/10 dark:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                      <span className="inline-block size-2 rounded-full" style={{ background: COLOR[k] }} />
                      {k}
                    </div>
                    <div className="mt-1 font-mono-tech text-base font-semibold text-slate-950 dark:text-white">{valAt(k).toFixed(1)}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">kcal/mol</div>
                  </button>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-black/8 bg-white/60 p-3 text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                <MathFormula
                  display
                  tex={String.raw`\mathrm{SCE}_{${func}}(${row.label}) = E_v[\rho_{\mathrm{fs}}(${row.S},${gamma.toFixed(2)})] - E_v[\rho(${row.S},${row.S})] = ${sceNow.toFixed(1)}\ \text{kcal/mol}`}
                />
                <p>
                  {zh
                    ? `精确泛函在任意 x 都应为 0。${func} 在 γ = 0 处相对纯态 ${row.label} 原子（S = ${row.S}）高估 ${row.atomPeak[func].toFixed(1)} kcal/mol；把原子拧回纯态 x = ±0.5 时误差归零，而 x = 0 时 ${st.homoCouples} 个简并 HOMO 各占 ½α + ½β。`
                    : `The exact functional would read 0 at every x. ${func} overestimates the pure ${row.label} atom (S = ${row.S}) by ${row.atomPeak[func].toFixed(1)} kcal/mol at γ = 0; twisting back to the pure state x = ±0.5 returns the error to zero, and at x = 0 all ${st.homoCouples} degenerate HOMOs hold ½α + ½β.`}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '原子 SCE（γ = 0）随键数增长（Fig. 1b / Fig. 2 右图峰值）' : 'Atomic SCE (γ = 0) grows with bond count (Fig. 1b / Fig. 2 right-panel peaks)'}
              </h3>
              <div className="mt-2">
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Atomic SCE bar chart">
                  {ticks.map((t) => (
                    <g key={t}>
                      <line x1={pad.l} x2={W - pad.r} y1={sy(t)} y2={sy(t)} className="stroke-slate-300/70 dark:stroke-white/10" strokeWidth={0.7} />
                      <text x={pad.l - 5} y={sy(t) + 3.5} textAnchor="end" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
                        {t}
                      </text>
                    </g>
                  ))}
                  {rows.map((r, g) =>
                    FUNCTIONAL_KEYS.map((k, j) => (
                      <g key={`${r.id}${k}`}>
                        <rect
                          x={sx(g, j)}
                          y={sy(r.atomPeak[k])}
                          width={barW - 1.5}
                          height={H - pad.b - sy(r.atomPeak[k])}
                          rx={2}
                          fill={COLOR[k]}
                          opacity={func === k ? 1 : 0.55}
                          className="cursor-pointer"
                          onClick={() => setFunc(k)}
                        />
                        <text
                          x={sx(g, j) + (barW - 1.5) / 2}
                          y={sy(r.atomPeak[k]) - 3}
                          textAnchor="middle"
                          fontSize={8.5}
                          className="fill-slate-700 dark:fill-slate-300"
                        >
                          {r.atomPeak[k] >= 100 ? Math.round(r.atomPeak[k]) : r.atomPeak[k].toFixed(1)}
                        </text>
                      </g>
                    )),
                  )}
                  <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
                  {rows.map((r, g) => (
                    <text key={r.id} x={pad.l + g * groupW + groupW / 2} y={H - pad.b + 14} textAnchor="middle" fontSize={10.5} className="fill-slate-700 dark:fill-slate-300">
                      {r.label} ({zh ? `${r.bond} 键` : `${r.bond}×`})
                    </text>
                  ))}
                  {rows.map((r, g) => (
                    <text key={`m${r.id}`} x={pad.l + g * groupW + groupW / 2} y={H - pad.b + 28} textAnchor="middle" fontSize={9} className="fill-slate-500 dark:fill-slate-400">
                      {r.molecule} · S={r.S}
                    </text>
                  ))}
                  <text x={11} y={pad.t + (H - pad.t - pad.b) / 2} textAnchor="middle" fontSize={10.5} transform={`rotate(-90 11 ${pad.t + (H - pad.t - pad.b) / 2})`} className="fill-slate-700 dark:fill-slate-300">
                    ΔE (kcal/mol)
                  </text>
                </svg>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {zh
                  ? '原文 p.3：“误差巨大且随键数增加”。HF：H 185.6 → C 362.7 → N 677.3 → Cr 1327.7 kcal/mol（键级 1 → 2 → 3 → 6）；B3LYP 70 → 122 → 243 → 432；LDA 44 → 63 → 142 → 236。键级每加一，SCE 大致按比例放大。'
                  : 'Paper p. 3: “the errors are massive and increase with the number of bonds”. HF: H 185.6 → C 362.7 → N 677.3 → Cr 1327.7 kcal/mol (bond order 1 → 2 → 3 → 6); B3LYP 70 → 122 → 243 → 432; LDA 44 → 63 → 142 → 236. Each extra bond multiplies the SCE roughly proportionally.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '原子峰 vs 分子平台（γ = 0 / 解离极限）' : 'Atom peak vs molecular plateau (γ = 0 / dissociation limit)'}</h3>
                <div className="mt-2 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="text-[11px] text-slate-500 dark:text-slate-400">
                        <th className="py-1 font-medium">{zh ? '体系' : 'System'}</th>
                        {FUNCTIONAL_KEYS.map((k) => (
                          <th key={k} className="py-1 text-right font-medium">{k}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.id} className={`border-t border-black/5 dark:border-white/8 ${order === r.id ? 'font-semibold' : ''}`}>
                          <td className="py-1.5">{r.molecule} / {r.label}</td>
                          {FUNCTIONAL_KEYS.map((k) => (
                            <td key={k} className="py-1.5 text-right font-mono-tech tabular-nums">
                              {r.atomPeak[k].toFixed(1)} <span className="text-slate-400">/</span> {r.plateau[k].toFixed(1)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '每格为“原子峰 / 解离平台”。二者在同量级，且三种泛函的排序一致——这就是“解离能高估 ≈ 分数自旋原子高估”的定量含义。'
                    : 'Each cell is “atom peak / dissociation plateau”. They sit at the same order and the functional ordering agrees — the quantitative meaning of “dissociation over-estimation ≈ fractional-spin atom over-estimation”.'}
                </p>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '结语：解离极限主导成键区' : 'Takeaway: the dissociation limit dominates the bonding region'}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? '原文 p.3 指出：“解离极限处的误差已经能主导成键区附近的行为，使得对 E[ρ_fs(S, 0)] 的极限行为分析具有广泛意义。”对 Cr₂，SCE 使 HF 与 B3LYP 完全无法描述结合分子，LDA 只有极小的成键区间。作者同时提醒：这些体系不仅挑战 DFT，也挑战单参考波函数方法；这里讨论的是同核双原子，但同样适用于异核双原子和更复杂分子的解离。'
                    : 'Paper p. 3: “the error at the dissociation limit can already dominate the behaviour close to the bonding region, making the limiting-behaviour analysis of E[ρ_fs(S, 0)] broadly relevant.” For Cr₂ the SCE makes HF and B3LYP fail to describe a bound molecule at all, and LDA keeps only a very small bonding range. The authors also note these cases challenge single-reference wavefunction methods, not only DFT; the examples are homonuclear diatomics, but the same arguments apply to heteronuclear diatomics and more complex molecules.'}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '思考：为什么“自旋密度处处为零”的 γ = 0 态，在 LDA 里还有 44 kcal/mol 的误差？因为 LDA 只依赖局域密度与自旋极化（此处自旋极化也为零），它无法知道这个密度本应是两个简并纯态的等权混合——电子间的静态相关在局域近似里完全不可见。'
                    : 'To think about: why does the γ = 0 state, whose spin density vanishes everywhere, still cost 44 kcal/mol in LDA? Because LDA sees only the local density and spin polarisation (here also zero) and cannot know the density ought to be an equal mixture of two degenerate pure states — static correlation is invisible to a local approximation.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
