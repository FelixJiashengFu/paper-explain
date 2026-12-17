import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG1_DATA, FIG_DIGITIZATION_NOTE, FIG_NOTES, FUNCTIONAL_KEYS, type FunctionalKey } from '../data/fspinData'
import {
  bindingMinimum,
  bindingPlateau,
  constancyDeviation,
  dissociationAgreement,
  halfCurvePeak,
  interpolateCurve,
  mirrorHalfCurve,
} from '../engine/fspinEngine'

export const FUNC_COLOR: Record<FunctionalKey, string> = {
  HF: '#dc2626',
  B3LYP: '#2563eb',
  LDA: '#111827',
}

const CURVE_FULL: Record<FunctionalKey, { xs: number[]; ys: number[] }> = {
  HF: mirrorHalfCurve(FIG1_DATA.h.HF),
  B3LYP: mirrorHalfCurve(FIG1_DATA.h.B3LYP),
  LDA: mirrorHalfCurve(FIG1_DATA.h.LDA),
}

/* ---------------------------- mini curve SVG ---------------------------- */

function CurveSvg({
  title,
  xLabel,
  yLabel,
  xDomain,
  yDomain,
  xTicks,
  yTicks,
  paths,
  marker,
  zeroY = true,
  height = 230,
}: {
  title: string
  xLabel: string
  yLabel: string
  xDomain: [number, number]
  yDomain: [number, number]
  xTicks: number[]
  yTicks: number[]
  paths: Array<{ d: string; color: string; width?: number; dash?: string }>
  marker?: { x: number; y: number; color: string }
  zeroY?: boolean
  height?: number
}) {
  const W = 460
  const H = height
  const pad = { l: 46, r: 12, t: 14, b: 34 }
  const sx = (x: number) => pad.l + ((x - xDomain[0]) / (xDomain[1] - xDomain[0])) * (W - pad.l - pad.r)
  const sy = (y: number) => pad.t + ((yDomain[1] - y) / (yDomain[1] - yDomain[0])) * (H - pad.t - pad.b)
  const zeroYp = sy(0)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={title}>
      <rect
        x={pad.l}
        y={pad.t}
        width={W - pad.l - pad.r}
        height={H - pad.t - pad.b}
        className="fill-white/60 dark:fill-white/[0.03]"
      />
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line
            x1={pad.l}
            x2={W - pad.r}
            y1={sy(t)}
            y2={sy(t)}
            className="stroke-slate-300/70 dark:stroke-white/10"
            strokeWidth={0.7}
          />
          <text x={pad.l - 5} y={sy(t) + 3.5} textAnchor="end" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
            {t}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <g key={`x${t}`}>
          <line
            x1={sx(t)}
            x2={sx(t)}
            y1={pad.t}
            y2={H - pad.b}
            className="stroke-slate-300/50 dark:stroke-white/8"
            strokeWidth={0.6}
          />
          <text x={sx(t)} y={H - pad.b + 13} textAnchor="middle" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
            {t}
          </text>
        </g>
      ))}
      {zeroY && zeroYp >= pad.t && zeroYp <= H - pad.b && (
        <line x1={pad.l} x2={W - pad.r} y1={zeroYp} y2={zeroYp} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth={1} />
      )}
      <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
      <line x1={pad.l} x2={pad.l} y1={pad.t} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill="none"
          stroke={p.color}
          strokeWidth={p.width ?? 2.2}
          strokeDasharray={p.dash}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ))}
      {marker && (
        <circle cx={sx(marker.x)} cy={sy(marker.y)} r={4.5} fill={marker.color} stroke="#fff" strokeWidth={1.5} />
      )}
      <text x={pad.l + (W - pad.l - pad.r) / 2} y={H - 4} textAnchor="middle" fontSize={10.5} className="fill-slate-700 dark:fill-slate-300">
        {xLabel}
      </text>
      <text
        x={11}
        y={pad.t + (H - pad.t - pad.b) / 2}
        textAnchor="middle"
        fontSize={10.5}
        transform={`rotate(-90 11 ${pad.t + (H - pad.t - pad.b) / 2})`}
        className="fill-slate-700 dark:fill-slate-300"
      >
        {yLabel}
      </text>
    </svg>
  )
}

function polyline(xs: readonly number[], ys: readonly number[], sx: (x: number) => number, sy: (y: number) => number): string {
  return xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(2)},${sy(ys[i]).toFixed(2)}`).join(' ')
}

/* ---------------------------- section ---------------------------- */

export function H2LabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [R, setR] = useState(1.6)
  const [gamma, setGamma] = useState(0)
  const [focus, setFocus] = useState<FunctionalKey>('HF')
  const [show, setShow] = useState<Record<FunctionalKey, boolean>>({ HF: true, B3LYP: true, LDA: true })

  const vals = useMemo(() => {
    const out = {} as Record<FunctionalKey, { mol: number; atom: number; plateau: number; peak: number; dev: number }>
    for (const k of FUNCTIONAL_KEYS) {
      const mol = interpolateCurve(FIG1_DATA.R, FIG1_DATA.h2[k], R)
      const atom = interpolateCurve(CURVE_FULL[k].xs, CURVE_FULL[k].ys, gamma)
      out[k] = {
        mol,
        atom,
        plateau: bindingPlateau(FIG1_DATA.h2[k]),
        peak: halfCurvePeak(FIG1_DATA.h[k]),
        dev: constancyDeviation(CURVE_FULL[k].ys),
      }
    }
    return out
  }, [R, gamma])

  const molMin = useMemo(() => {
    const o = {} as Record<FunctionalKey, { R: number; value: number }>
    for (const k of FUNCTIONAL_KEYS) o[k] = bindingMinimum(FIG1_DATA.R, FIG1_DATA.h2[k])
    return o
  }, [])

  const padL = 46
  const padR = 12
  const padT = 14
  const padB = 34
  const W = 460
  const H = 230
  const xL: [number, number] = [0.6, 9.8]
  const yL: [number, number] = [-150, 200]
  const sxL = (x: number) => padL + ((x - xL[0]) / (xL[1] - xL[0])) * (W - padL - padR)
  const syL = (y: number) => padT + ((yL[1] - y) / (yL[1] - yL[0])) * (H - padT - padB)
  const sxR = (x: number) => padL + ((x + 0.5) / 1) * (W - padL - padR)
  const syR = (y: number) => padT + ((200 - y) / 200) * (H - padT - padB)

  const Rticks = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  const yTicks = [-150, -100, -50, 0, 50, 100, 150, 200]
  const gTicks = [-0.5, -0.25, 0, 0.25, 0.5]

  const pathsL = FUNCTIONAL_KEYS.filter((k) => show[k]).map((k) => ({
    d: polyline(FIG1_DATA.R, FIG1_DATA.h2[k], sxL, syL),
    color: FUNC_COLOR[k],
    width: focus === k ? 2.8 : 1.8,
  }))
  const pathsR = FUNCTIONAL_KEYS.filter((k) => show[k]).map((k) => ({
    d: polyline(CURVE_FULL[k].xs, CURVE_FULL[k].ys, sxR, syR),
    color: FUNC_COLOR[k],
    width: focus === k ? 2.8 : 1.8,
  }))

  const agree = dissociationAgreement(vals[focus].peak, vals[focus].plateau)

  return (
    <section id="fspin-h2" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '03 · 最简单的强关联体系' : '03 · The simplest strongly correlated system'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? 'H 原子与 H₂：把解离曲线和分数自旋曲线并排放' : 'H atom and H₂: binding curve beside fractional-spin curve'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'H₂ 的解离极限是一个单重态（S = 0）：两个相距无穷远、各自带“半个 α + 半个 β”的 H 原子。在 DFT 里，自旋限制 KS 计算给出正确的 S = 0，却因为 ρ_fs(½, 0) 的能量被严重高估，解离能随之出错。Fig. 1 左图是自旋限制的 H₂ 结合曲线，右图是自旋非限制 H 原子分数自旋态相对整数自旋原子的能量差。精确泛函在右图必须是一条 y = 0 的水平线。'
            : 'The dissociation limit of H₂ is a singlet (S = 0): two infinitely separated H atoms each carrying “half α + half β”. In DFT the spin-restricted KS calculation gets the correct S = 0, yet its energy is grossly too high because ρ_fs(½, 0) is misjudged — so the dissociation energy is wrong too. Fig. 1 shows the spin-restricted H₂ binding curve (left) and the energy of the spin-unrestricted fractional-spin H atom relative to the integer-spin atom (right). The exact functional must be the flat line y = 0 on the right.'}
        </p>

        {/* ---------------- Interactive lab ---------------- */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '拖动两个探针' : 'Drag the two probes'}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {FUNCTIONAL_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setShow((p) => ({ ...p, [k]: !p[k] }))}
                      className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        show[k]
                          ? 'border-black/10 bg-white text-slate-900 shadow-sm dark:border-white/20 dark:bg-white/10 dark:text-white'
                          : 'border-black/8 bg-transparent text-slate-400 dark:border-white/10 dark:text-slate-500'
                      }`}
                      style={show[k] ? { color: FUNC_COLOR[k] } : undefined}
                    >
                      <span className="mr-1 inline-block size-2 rounded-full align-middle" style={{ background: show[k] ? FUNC_COLOR[k] : '#94a3b8' }} />
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-4">
                <div>
                  <RangeSlider
                    label={zh ? `H–H 键长 R = ${R.toFixed(2)} Å（左图探针）` : `H–H bond length R = ${R.toFixed(2)} Å (left probe)`}
                    value={R}
                    onChange={setR}
                    min={0.6}
                    max={9.8}
                    step={0.05}
                    size="sm"
                    color="#0d9488"
                  />
                  <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                    <span>0.6 Å</span>
                    <span>平衡 ≈ 0.75–0.8 Å</span>
                    <span>9.8 Å</span>
                  </div>
                </div>
                <div>
                  <RangeSlider
                    label={zh ? `H 原子净自旋 γ = ${gamma.toFixed(3)}（右图探针）` : `H-atom net spin γ = ${gamma.toFixed(3)} (right probe)`}
                    value={gamma}
                    onChange={setGamma}
                    min={-0.5}
                    max={0.5}
                    step={0.005}
                    size="sm"
                    color="#7c3aed"
                  />
                  <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                    <span>−0.5 (β)</span>
                    <span>0 (½α + ½β)</span>
                    <span>+0.5 (α)</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { l: zh ? '平衡键长' : 'Equilibrium', R: 0.75, g: 0.5 },
                    { l: zh ? '拉伸过渡区' : 'Stretching', R: 2.5, g: 0.25 },
                    { l: zh ? '解离极限 R=9.8, γ=0' : 'Dissociation R=9.8, γ=0', R: 9.8, g: 0 },
                  ].map((b) => (
                    <button
                      key={b.l}
                      type="button"
                      onClick={() => {
                        setR(b.R)
                        setGamma(b.g)
                      }}
                      className="cursor-pointer rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10"
                    >
                      {b.l}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '读数面板' : 'Readouts'}
                </h3>
                <GlassTabs
                  aria-label={zh ? '聚焦泛函' : 'Focus functional'}
                  value={focus}
                  onValueChange={(v) => setFocus(v as FunctionalKey)}
                  size="sm"
                  options={FUNCTIONAL_KEYS.map((k) => ({ value: k, label: k }))}
                />
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[11px] text-slate-500 dark:text-slate-400">
                      <th className="py-1 font-medium">{zh ? '泛函' : 'Functional'}</th>
                      <th className="py-1 text-right font-medium">{zh ? `ΔE(H₂, R=${R.toFixed(1)})` : `ΔE(H₂, R=${R.toFixed(1)})`}</th>
                      <th className="py-1 text-right font-medium">{zh ? `ΔE(H, γ=${gamma.toFixed(2)})` : `ΔE(H, γ=${gamma.toFixed(2)})`}</th>
                      <th className="py-1 text-right font-medium">{zh ? '平台' : 'Plateau'}</th>
                      <th className="py-1 text-right font-medium">{zh ? '原子峰' : 'Atom peak'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FUNCTIONAL_KEYS.map((k) => (
                      <tr
                        key={k}
                        className={`border-t border-black/5 dark:border-white/8 ${focus === k ? 'font-semibold' : ''}`}
                      >
                        <td className="py-1.5">
                          <span className="mr-1.5 inline-block size-2 rounded-full align-middle" style={{ background: FUNC_COLOR[k] }} />
                          {k}
                        </td>
                        <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].mol.toFixed(1)}</td>
                        <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].atom.toFixed(1)}</td>
                        <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].plateau.toFixed(1)}</td>
                        <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].peak.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? `全部单位 kcal/mol。${focus}：结合曲线极小值 ${molMin[focus].value.toFixed(1)}（R ≈ ${molMin[focus].R} Å）；原子峰 / 分子平台 = ${agree.ratio.toFixed(3)}（相差 ${(agree.relDiff * 100).toFixed(1)}%）；整条分数自旋曲线的起伏 max − min = ${vals[focus].dev.toFixed(1)}，而精确泛函应为 0。`
                  : `All in kcal/mol. ${focus}: binding-curve minimum ${molMin[focus].value.toFixed(1)} at R ≈ ${molMin[focus].R} Å; atom peak / molecular plateau = ${agree.ratio.toFixed(3)} (${(agree.relDiff * 100).toFixed(1)}% apart); the spread max − min along the whole fractional-spin curve is ${vals[focus].dev.toFixed(1)} where the exact value is 0.`}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '左 · H₂ 自旋限制结合曲线（Fig. 1a）' : 'Left · Spin-restricted H₂ binding curve (Fig. 1a)'}
                </h3>
                <div className="mt-2">
                  <CurveSvg
                    title="H2 binding curves"
                    xLabel="R / Å"
                    yLabel="ΔE (kcal/mol)"
                    xDomain={xL}
                    yDomain={yL}
                    xTicks={Rticks}
                    yTicks={yTicks}
                    paths={pathsL}
                    marker={{ x: R, y: vals[focus].mol, color: FUNC_COLOR[focus] }}
                  />
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '零点：自旋非限制的整数自旋原子。解离平台：HF 162.2、B3LYP 64.4、LDA 41.4 kcal/mol——相对平衡阱深（−82.9 / −109.2 / −113.9）把解离能高估得离谱。'
                    : 'Zero: spin-unrestricted integer-spin atoms. Dissociation plateaus: HF 162.2, B3LYP 64.4, LDA 41.4 kcal/mol — relative to the well minima (−82.9 / −109.2 / −113.9) the dissociation energy is wildly overestimated.'}
                </p>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '右 · H 原子分数自旋曲线（Fig. 1b）' : 'Right · Fractional-spin H atom (Fig. 1b)'}
                </h3>
                <div className="mt-2">
                  <CurveSvg
                    title="H atom fractional spin"
                    xLabel="γ"
                    yLabel="ΔE (kcal/mol)"
                    xDomain={[-0.5, 0.5]}
                    yDomain={[0, 200]}
                    xTicks={gTicks}
                    yTicks={[0, 50, 100, 150, 200]}
                    paths={pathsR}
                    marker={{ x: gamma, y: vals[focus].atom, color: FUNC_COLOR[focus] }}
                  />
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '精确泛函应是贴着横轴的水平线。实际三条曲线在 γ = ±½ 回到 0，在 γ = 0 鼓起尖峰：185.6 / 70.0 / 43.9 kcal/mol。注意 γ = 0 的自旋密度处处为零，但能量并不为零。'
                    : 'The exact functional would be the flat line on the axis. The three real curves return to 0 at γ = ±½ and bulge to a peak at γ = 0: 185.6 / 70.0 / 43.9 kcal/mol. Note that at γ = 0 the spin density vanishes everywhere, yet the energy does not.'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '把左右两张图叠在一起看' : 'Reading the two panels together'}
              </h3>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {FUNCTIONAL_KEYS.map((k) => {
                  const a = dissociationAgreement(vals[k].peak, vals[k].plateau)
                  return (
                    <div key={k} className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                        <span className="inline-block size-2.5 rounded-full" style={{ background: FUNC_COLOR[k] }} />
                        {k}
                      </div>
                      <div className="mt-1 font-mono-tech text-sm text-slate-900 dark:text-slate-100">
                        {vals[k].peak.toFixed(1)} vs {vals[k].plateau.toFixed(1)}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        {zh
                          ? `原子峰 / 平台 = ${a.ratio.toFixed(2)}（${(a.relDiff * 100).toFixed(1)}%）`
                          : `peak / plateau = ${a.ratio.toFixed(2)} (${(a.relDiff * 100).toFixed(1)}%)`}
                      </div>
                    </div>
                  )
                })}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {zh
                  ? '原文说 H₂ 解离的高估“正好等于”分数自旋 H 原子的高估。按图形读数，两者方向、量级和泛函排序完全一致（HF > B3LYP > LDA），数值上原子峰比分子平台高 6–14%，在 ±2–4 kcal/mol 的读数精度之外。这是一致的物理对应，但不是逐位相等。'
                  : 'The paper says the H₂ dissociation over-estimation “matches exactly” that of the fractional-spin H atom. By figure readings both the direction, magnitude and functional ordering agree (HF > B3LYP > LDA); numerically the atom peak sits 6–14% above the molecular plateau, beyond the ±2–4 kcal/mol digitisation precision. A consistent physical correspondence, not a term-by-term equality.'}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{FIG_NOTES.basis[lang]}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{FIG_DIGITIZATION_NOTE[lang]}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.02]">
          <MathFormula
            display
            tex={String.raw`\rho_{\mathrm{fs}}\!\left(\tfrac12,0\right) = \tfrac12\rho\!\left(\tfrac12,\tfrac12\right) + \tfrac12\rho\!\left(\tfrac12,-\tfrac12\right),\qquad E_v^{\mathrm{exact}}\!\left[\rho_{\mathrm{fs}}\right] = E_v\!\left[\rho\!\left(\tfrac12,\tfrac12\right)\right]`}
          />
        </div>
      </GlassCard>
    </section>
  )
}
