import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG3_DATA, FUNCTIONAL_KEYS, type FunctionalKey } from '../data/fspinData'
import { boronSphericalFraction, boronWeights, interpolateCurve, isSphericalBoron } from '../engine/fspinEngine'

const COLOR: Record<FunctionalKey, string> = {
  HF: '#dc2626',
  B3LYP: '#2563eb',
  LDA: '#111827',
}

function TernaryBoron({ weights }: { weights: [number, number, number] }) {
  const W = 250
  const H = 220
  const cx = 125
  const cy = 112
  const R = 92
  const corners = [
    { x: cx, y: cy - R },
    { x: cx - R * 0.866, y: cy + R * 0.5 },
    { x: cx + R * 0.866, y: cy + R * 0.5 },
  ]
  const px = corners[0].x * weights[0] + corners[1].x * weights[1] + corners[2].x * weights[2]
  const py = corners[0].y * weights[0] + corners[1].y * weights[1] + corners[2].y * weights[2]
  const colors = ['#f59e0b', '#10b981', '#6366f1']
  const labels = ['p₁', 'p₂', 'p₃']
  const rMax = Math.max(...weights)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Boron p-orbital weights simplex">
      <polygon points={corners.map((c) => `${c.x},${c.y}`).join(' ')} className="fill-slate-100/70 stroke-slate-400 dark:fill-white/[0.04] dark:stroke-slate-500" strokeWidth={1.2} />
      {corners.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={4 + 10 * weights[i]} fill={colors[i]} opacity={0.25 + 0.6 * weights[i]} />
      ))}
      {/* equal-weight centroid */}
      <circle cx={cx} cy={cy} r={3.5} fill="none" className="stroke-slate-500 dark:stroke-slate-300" strokeWidth={1.2} strokeDasharray="3 2" />
      <text x={cx + 8} y={cy - 6} fontSize={9} className="fill-slate-500 dark:fill-slate-400">1/3, 1/3, 1/3</text>
      {/* current point */}
      <circle cx={px} cy={py} r={7} fill="#0f172a" className="dark:fill-white" stroke="#fff" strokeWidth={1.5} />
      <line x1={cx} y1={cy} x2={px} y2={py} className="stroke-amber-500" strokeWidth={1.4} strokeDasharray="2 2" />
      {corners.map((c, i) => (
        <text key={i} x={c.x + (i === 0 ? 0 : i === 1 ? -18 : 18)} y={c.y + (i === 0 ? -10 : 16)} textAnchor="middle" fontSize={10} className="fill-slate-600 dark:fill-slate-300">
          {labels[i]}
        </text>
      ))}
      <text x={cx} y={H - 8} textAnchor="middle" fontSize={9.5} className="fill-slate-600 dark:fill-slate-400">
        {`w = (${weights[0].toFixed(2)}, ${weights[1].toFixed(2)}, ${weights[2].toFixed(2)}) · max ${rMax.toFixed(2)}`}
      </text>
    </svg>
  )
}

export function BoronSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [delta, setDelta] = useState(2 / 3)

  const weights = useMemo(() => boronWeights(delta), [delta])
  const sph = useMemo(() => boronSphericalFraction(delta), [delta])
  const spherical = isSphericalBoron(delta, 1e-3)

  const vals = useMemo(() => {
    const o = {} as Record<FunctionalKey, number>
    for (const k of FUNCTIONAL_KEYS) o[k] = interpolateCurve(FIG3_DATA.delta, FIG3_DATA.curves[k], delta)
    return o
  }, [delta])

  const peaks = useMemo(() => {
    const o = {} as Record<FunctionalKey, { d: number; v: number }>
    for (const k of FUNCTIONAL_KEYS) {
      let best = { d: 0, v: -Infinity }
      FIG3_DATA.delta.forEach((d, i) => {
        if (FIG3_DATA.curves[k][i] > best.v) best = { d, v: FIG3_DATA.curves[k][i] }
      })
      o[k] = best
    }
    return o
  }, [])

  const W = 480
  const H = 250
  const pad = { l: 44, r: 12, t: 14, b: 34 }
  const sx = (d: number) => pad.l + d * (W - pad.l - pad.r)
  const sy = (v: number) => pad.t + ((80 - v) / 80) * (H - pad.t - pad.b)
  const xTicks = [0, 0.2, 0.4, 0.6, 0.8, 1]
  const yTicks = [0, 20, 40, 60, 80]

  return (
    <section id="fspin-degeneracy" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 空间简并：硼原子（Fig. 3）' : '06 · Spatial degeneracy: the boron atom (Fig. 3)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '不只是自旋简并：空间简并也受同一条恒定性支配' : 'Not only spin degeneracy: spatial degeneracy obeys the same constancy'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'B 原子（1s²2s²2p¹）的 2p 壳层三重简并（g = 3）。DFA 预言的最低能态是一个非球形密度（电子局域在某个 p 轨道上）；而把三个简并态等权混合 Σ_{i=1}^{3} ⅓ρ_i(S, S) 得到球形密度。按 Eq. (11)，精确泛函对任意混合系数都给出同一能量；近似泛函却会随着你从“一个 p 轨道”连续混合到“三个 p 轨道等权”而能量上升。这正是 Jahn–Teller 与对称性破缺问题的 DFT 侧写。'
            : 'The B atom (1s²2s²2p¹) has a triply degenerate 2p shell (g = 3). DFAs predict the lowest-energy state to be a non-spherical density (electron localised on one p orbital); an equal mixture Σ_{i=1}^{3} ⅓ρ_i(S, S) of the three degenerate states gives a spherical density. By Eq. (11) the exact functional returns the same energy for any mixing coefficients; approximate functionals see the energy rise as you go from “one p orbital” to “three p orbitals equally”. This is the DFT-side picture of Jahn–Teller and symmetry-breaking problems.'}
        </p>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.02]">
          <MathFormula
            display
            tex={String.raw`\rho_{\mathrm{fs}}(S,\{C_\delta\}) = \frac{\delta}{2}\left[\rho_1(S,S)+\rho_2(S,S)\right] + (1-\delta)\,\rho_3(S,S)`}
          />
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '原文 p.4 的参数化：δ = 0 对应普通非球形基态（全部电子在 p₃），δ = 2/3 对应球形 B 原子（三个 p 轨道各 ⅓）。'
              : 'The parameterisation of p. 4: δ = 0 is the ordinary non-spherical ground state (all weight on p₃); δ = 2/3 is the spherical B atom (one third on each p orbital).'}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '混合参数 δ' : 'Mixing parameter δ'}</h3>
              <div className="mt-3">
                <RangeSlider
                  label={zh ? `δ = ${delta.toFixed(3)}` : `δ = ${delta.toFixed(3)}`}
                  value={delta}
                  onChange={setDelta}
                  min={0}
                  max={1}
                  step={0.005}
                  size="sm"
                  color="#d97706"
                />
                <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                  <span>0 · {zh ? '非球形基态' : 'non-spherical'}</span>
                  <span>2/3 · {zh ? '球形' : 'spherical'}</span>
                  <span>1 · {zh ? '两个轨道各半' : 'two orbitals half'}</span>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { l: zh ? 'δ = 0（非球形）' : 'δ = 0 (non-spherical)', v: 0 },
                  { l: zh ? 'δ = 2/3（球形 B）' : 'δ = 2/3 (spherical B)', v: 2 / 3 },
                  { l: zh ? 'δ = 1（p₁+p₂ 各半）' : 'δ = 1 (p₁+p₂ half)', v: 1 },
                ].map((b) => (
                  <button
                    key={b.l}
                    type="button"
                    onClick={() => setDelta(b.v)}
                    className="cursor-pointer rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10"
                  >
                    {b.l}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {weights.map((w, i) => (
                  <div key={i} className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">w(p{i + 1})</div>
                    <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">{w.toFixed(3)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? `球形度 min(w)/max(w) = ${sph.toFixed(3)}。${spherical ? '三个权重相等 → 球形 B 原子，此时 HF 误差 74.4、B3LYP 19.3、LDA 1.5 kcal/mol。' : '权重不等 → 非球形；精确泛函此时也必须给出与球形相同的能量。'}`
                  : `Sphericity min(w)/max(w) = ${sph.toFixed(3)}. ${spherical ? 'All three weights equal → spherical B atom, where HF reads 74.4, B3LYP 19.3 and LDA 1.5 kcal/mol.' : 'Weights unequal → non-spherical; the exact functional must still give the same energy as the spherical case.'}`}
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '轨道权重单纯形（p₁, p₂, p₃）' : 'Orbital-weight simplex (p₁, p₂, p₃)'}</h3>
              <div className="mt-1">
                <TernaryBoron weights={weights} />
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '三角形三个顶点是三个纯 p 轨道，重心（虚线圈）是等权混合。彩色圆点半径表示各轨道权重；实心黑点是当前 ρ_fs。'
                  : 'The triangle’s corners are the three pure p orbitals and the centroid (dashed ring) is the equal mixture. Coloured discs scale with each orbital weight; the solid dot is the current ρ_fs.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? 'Fig. 3 数字化曲线与当前读数' : 'Fig. 3 digitised curves and current readout'}</h3>
              <div className="mt-2">
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="B atom fractional alpha spin curves">
                  <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} className="fill-white/60 dark:fill-white/[0.03]" />
                  {yTicks.map((t) => (
                    <g key={t}>
                      <line x1={pad.l} x2={W - pad.r} y1={sy(t)} y2={sy(t)} className="stroke-slate-300/70 dark:stroke-white/10" strokeWidth={0.7} />
                      <text x={pad.l - 5} y={sy(t) + 3.5} textAnchor="end" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
                        {t}
                      </text>
                    </g>
                  ))}
                  {xTicks.map((t) => (
                    <g key={t}>
                      <line x1={sx(t)} x2={sx(t)} y1={pad.t} y2={H - pad.b} className="stroke-slate-300/50 dark:stroke-white/8" strokeWidth={0.6} />
                      <text x={sx(t)} y={H - pad.b + 13} textAnchor="middle" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
                        {t}
                      </text>
                    </g>
                  ))}
                  <line x1={pad.l} x2={W - pad.r} y1={sy(0)} y2={sy(0)} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth={1} />
                  <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
                  <line x1={pad.l} x2={pad.l} y1={pad.t} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
                  {/* spherical reference line */}
                  <line x1={sx(2 / 3)} x2={sx(2 / 3)} y1={pad.t} y2={H - pad.b} className="stroke-amber-500" strokeWidth={1.2} strokeDasharray="4 3" />
                  <text x={sx(2 / 3) + 4} y={pad.t + 11} fontSize={9.5} className="fill-amber-700 dark:fill-amber-400">
                    δ = 2/3 · spherical B
                  </text>
                  {FUNCTIONAL_KEYS.map((k) => {
                    const d = FIG3_DATA.delta.map((dd, i) => `${i === 0 ? 'M' : 'L'}${sx(dd).toFixed(2)},${sy(FIG3_DATA.curves[k][i]).toFixed(2)}`).join(' ')
                    return <path key={k} d={d} fill="none" stroke={COLOR[k]} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
                  })}
                  <line x1={sx(delta)} x2={sx(delta)} y1={pad.t} y2={H - pad.b} className="stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.2} strokeDasharray="3 2" />
                  {FUNCTIONAL_KEYS.map((k) => (
                    <circle key={k} cx={sx(delta)} cy={sy(vals[k])} r={4.5} fill={COLOR[k]} stroke="#fff" strokeWidth={1.3} />
                  ))}
                  <text x={pad.l + (W - pad.l - pad.r) / 2} y={H - 4} textAnchor="middle" fontSize={10.5} className="fill-slate-700 dark:fill-slate-300">
                    δ
                  </text>
                  <text x={11} y={pad.t + (H - pad.t - pad.b) / 2} textAnchor="middle" fontSize={10.5} transform={`rotate(-90 11 ${pad.t + (H - pad.t - pad.b) / 2})`} className="fill-slate-700 dark:fill-slate-300">
                    ΔE (kcal/mol)
                  </text>
                </svg>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {FUNCTIONAL_KEYS.map((k) => (
                  <div key={k} className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                      <span className="inline-block size-2 rounded-full" style={{ background: COLOR[k] }} />
                      {k}
                    </div>
                    <div className="mt-1 font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">{vals[k].toFixed(1)}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      kcal/mol · {zh ? `峰值 ${peaks[k].v.toFixed(1)} @ δ=${peaks[k].d.toFixed(2)}` : `peak ${peaks[k].v.toFixed(1)} @ δ=${peaks[k].d.toFixed(2)}`}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {zh
                  ? 'HF 在 δ ≈ 0.70 达到峰值 74.7，B3LYP 19.4，而 LDA 全程不超过 1.5 kcal/mol（原文 p.4：“only ≈ 1−2 kcal/mol for LDA”）。与 ρ_fs(S, γ) 一样，精确交换比例越高，对空间简并的违背越严重；但量级上 B 原子远小于 H 原子（74.7 对 185.7），说明空间简并与自旋简并不是同一回事。'
                  : 'HF peaks at 74.7 near δ ≈ 0.70, B3LYP at 19.4, while LDA never exceeds 1.5 kcal/mol (paper p. 4: “only ≈ 1−2 kcal/mol for LDA”). As with ρ_fs(S, γ), the more exact exchange the worse the violation of spatial degeneracy — but the B-atom scale is far below the H atom (74.7 vs 185.7), so spatial and spin degeneracy are not the same thing.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
