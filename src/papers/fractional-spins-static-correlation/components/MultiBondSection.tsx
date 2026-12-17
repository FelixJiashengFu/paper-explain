import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FIG2_MOLECULES, FIG2_R, FIG2_X, FIG_NOTES, FUNCTIONAL_KEYS, type Fig2Molecule, type FunctionalKey } from '../data/fspinData'
import {
  bindingMinimum,
  bindingPlateau,
  dissociationAgreement,
  fractionalSpinState,
  interpolateCurve,
  mirrorHalfCurve,
} from '../engine/fspinEngine'

const COLOR: Record<FunctionalKey, string> = {
  HF: '#dc2626',
  B3LYP: '#2563eb',
  LDA: '#111827',
}

const Y_DOMAIN: Record<string, [number, number]> = {
  C2: [-200, 400],
  N2: [-300, 700],
  Cr2: [-200, 1400],
}

function Curve({
  mol,
  mode,
  R,
  x,
  focus,
  height = 220,
}: {
  mol: Fig2Molecule
  mode: 'mol' | 'atom'
  R: number
  x: number
  focus: FunctionalKey
  height?: number
}) {
  const W = 460
  const H = height
  const pad = { l: 48, r: 12, t: 12, b: 30 }
  const [y0, y1] = mode === 'mol' ? Y_DOMAIN[mol.id] : [0, mol.id === 'C2' ? 400 : mol.id === 'N2' ? 700 : 1400]
  const sx = (v: number) =>
    mode === 'mol'
      ? pad.l + ((v - 1) / (9.8 - 1)) * (W - pad.l - pad.r)
      : pad.l + ((v + 0.5) / 1) * (W - pad.l - pad.r)
  const sy = (v: number) => pad.t + ((y1 - v) / (y1 - y0)) * (H - pad.t - pad.b)
  const zero = sy(0)
  const yTicks = mode === 'mol' ? (mol.id === 'C2' ? [-200, -100, 0, 100, 200, 300, 400] : mol.id === 'N2' ? [-300, -200, -100, 0, 100, 200, 300, 400, 500, 600, 700] : [-200, 0, 200, 400, 600, 800, 1000, 1200, 1400]) : mol.id === 'C2' ? [0, 100, 200, 300, 400] : mol.id === 'N2' ? [0, 100, 200, 300, 400, 500, 600, 700] : [0, 200, 400, 600, 800, 1000, 1200, 1400]
  const xTicks = mode === 'mol' ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [-0.5, -0.25, 0, 0.25, 0.5]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`${mol.id} ${mode}`}>
      <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} className="fill-white/60 dark:fill-white/[0.03]" />
      {yTicks.map((t) => (
        <g key={`y${t}`}>
          <line x1={pad.l} x2={W - pad.r} y1={sy(t)} y2={sy(t)} className="stroke-slate-300/70 dark:stroke-white/10" strokeWidth={0.7} />
          <text x={pad.l - 5} y={sy(t) + 3.5} textAnchor="end" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
            {t}
          </text>
        </g>
      ))}
      {xTicks.map((t) => (
        <g key={`x${t}`}>
          <line x1={sx(t)} x2={sx(t)} y1={pad.t} y2={H - pad.b} className="stroke-slate-300/50 dark:stroke-white/8" strokeWidth={0.6} />
          <text x={sx(t)} y={H - pad.b + 13} textAnchor="middle" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
            {t}
          </text>
        </g>
      ))}
      <line x1={pad.l} x2={W - pad.r} y1={zero} y2={zero} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth={1} />
      <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
      <line x1={pad.l} x2={pad.l} y1={pad.t} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
      {FUNCTIONAL_KEYS.map((k) => {
        let d: string
        if (mode === 'mol') {
          d = FIG2_R.map((r, i) => `${i === 0 ? 'M' : 'L'}${sx(r).toFixed(2)},${sy(mol.mol[k][i]).toFixed(2)}`).join(' ')
        } else {
          const full = mirrorHalfCurve(mol.atomCurves[k])
          d = full.xs.map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(v).toFixed(2)},${sy(full.ys[i]).toFixed(2)}`).join(' ')
        }
        return <path key={k} d={d} fill="none" stroke={COLOR[k]} strokeWidth={focus === k ? 2.8 : 1.7} strokeLinejoin="round" strokeLinecap="round" />
      })}
      {/* probe */}
      {mode === 'mol' ? (
        <line x1={sx(R)} x2={sx(R)} y1={pad.t} y2={H - pad.b} className="stroke-teal-600 dark:stroke-teal-400" strokeWidth={1.2} strokeDasharray="4 3" />
      ) : (
        <line x1={sx(x)} x2={sx(x)} y1={pad.t} y2={H - pad.b} className="stroke-violet-600 dark:stroke-violet-400" strokeWidth={1.2} strokeDasharray="4 3" />
      )}
      {FUNCTIONAL_KEYS.map((k) => {
        const yv =
          mode === 'mol'
            ? interpolateCurve(FIG2_R, mol.mol[k], R)
            : interpolateCurve(mirrorHalfCurve(mol.atomCurves[k]).xs, mirrorHalfCurve(mol.atomCurves[k]).ys, x)
        const xv = mode === 'mol' ? R : x
        return <circle key={k} cx={sx(xv)} cy={sy(yv)} r={focus === k ? 4.8 : 3.2} fill={COLOR[k]} stroke="#fff" strokeWidth={1.2} />
      })}
      <text x={pad.l + (W - pad.l - pad.r) / 2} y={H - 3} textAnchor="middle" fontSize={10.5} className="fill-slate-700 dark:fill-slate-300">
        {mode === 'mol' ? 'R / Å' : mol.id === 'C2' ? 'γ/(2S)' : 'γ/(2S)'}
      </text>
      <text x={11} y={pad.t + (H - pad.t - pad.b) / 2} textAnchor="middle" fontSize={10.5} transform={`rotate(-90 11 ${pad.t + (H - pad.t - pad.b) / 2})`} className="fill-slate-700 dark:fill-slate-300">
        ΔE (kcal/mol)
      </text>
    </svg>
  )
}

export function MultiBondSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [molId, setMolId] = useState<'C2' | 'N2' | 'Cr2'>('C2')
  const [R, setR] = useState(1.5)
  const [x, setX] = useState(0)
  const [focus, setFocus] = useState<FunctionalKey>('HF')

  const mol = FIG2_MOLECULES.find((m) => m.id === molId)!
  const S = mol.S
  const gamma = x * 2 * S
  const st = useMemo(() => fractionalSpinState(S, gamma), [S, gamma])

  const vals = useMemo(() => {
    const out = {} as Record<FunctionalKey, { mol: number; atom: number; plateau: number; peak: number }>
    for (const k of FUNCTIONAL_KEYS) {
      const full = mirrorHalfCurve(mol.atomCurves[k])
      out[k] = {
        mol: interpolateCurve(FIG2_R, mol.mol[k], R),
        atom: interpolateCurve(full.xs, full.ys, x),
        plateau: bindingPlateau(mol.mol[k]),
        peak: mol.atomCurves[k][0],
      }
    }
    return out
  }, [mol, R, x])

  const minima = useMemo(() => {
    const o = {} as Record<FunctionalKey, { R: number; value: number }>
    for (const k of FUNCTIONAL_KEYS) o[k] = bindingMinimum(FIG2_R, mol.mol[k])
    return o
  }, [mol])

  return (
    <section id="fspin-multibond" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '04 · 多重键解离（Fig. 2）' : '04 · Multiple-bond dissociation (Fig. 2)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? 'C₂、N₂、Cr₂：总自旋 S 越大，分数自旋误差越离谱' : 'C₂, N₂, Cr₂: the larger S, the more extreme the fractional-spin error'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '把 Eq. (2) 推广到总自旋 S（Eq. 6）：用最大 |m_s| = S 的两个简并态混合，−S ≤ γ ≤ S。此时 ρ_fs(S, 0) 描述多重键的解离极限——双键 C₂ 解离成两个 S = 1 的 C 原子，三键 N₂ 解离成两个 S = 3/2 的 N 原子，六重键 Cr₂ 解离成两个 S = 3 的 Cr 原子。KS 表示相应地把最高 2S 个简并 HOMO 都设为分数占据，每个轨道 n^α = ½ + γ/(2S)、n^β = ½ − γ/(2S)。右图横轴是归一化的 γ/(2S)。'
            : 'Eq. (2) generalises to total spin S (Eq. 6): mix the two degenerate states with maximal |m_s| = S, with −S ≤ γ ≤ S. Now ρ_fs(S, 0) describes a multiple-bond dissociation limit — double-bonded C₂ into two S = 1 C atoms, triple-bonded N₂ into two S = 3/2 N atoms, sextuple-bonded Cr₂ into two S = 3 Cr atoms. The KS representation fractionally occupies the top 2S degenerate HOMOs, each with n^α = ½ + γ/(2S) and n^β = ½ − γ/(2S). The right-panel x-axis is the normalised γ/(2S).'}
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <GlassTabs
            aria-label={zh ? '选择分子' : 'Choose molecule'}
            value={molId}
            onValueChange={(v) => {
              setMolId(v as 'C2' | 'N2' | 'Cr2')
              setX(0)
              setR(v === 'Cr2' ? 1.5 : 1.3)
            }}
            size="sm"
            options={FIG2_MOLECULES.map((m) => ({ value: m.id, label: `${m.formula} (${zh ? m.bondZh : m.bondEn}, S=${m.S})` }))}
          />
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-white">{mol.id}</span>
            <span>·</span>
            <span>{zh ? `${mol.bondZh}，键级 ${mol.bondOrder}` : `${mol.bondEn}, bond order ${mol.bondOrder}`}</span>
            <span>·</span>
            <span>{zh ? `${mol.homoCouples} 个简并 HOMO` : `${mol.homoCouples} degenerate HOMOs`}</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '探针' : 'Probes'}</h3>
              <div className="mt-3 flex flex-col gap-4">
                <div>
                  <RangeSlider
                    label={zh ? `键长 R = ${R.toFixed(2)} Å（左图）` : `Bond length R = ${R.toFixed(2)} Å (left)`}
                    value={R}
                    onChange={setR}
                    min={1.1}
                    max={9.8}
                    step={0.05}
                    size="sm"
                    color="#0d9488"
                  />
                  <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                    <span>1.1 Å</span>
                    <span>9.8 Å</span>
                  </div>
                </div>
                <div>
                  <RangeSlider
                    label={zh ? `归一化自旋 x = γ/(2S) = ${x.toFixed(3)}（右图）` : `Normalised spin x = γ/(2S) = ${x.toFixed(3)} (right)`}
                    value={x}
                    onChange={setX}
                    min={-0.5}
                    max={0.5}
                    step={0.005}
                    size="sm"
                    color="#7c3aed"
                  />
                  <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                    <span>−0.5</span>
                    <span>0</span>
                    <span>+0.5</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { l: zh ? '解离极限（γ=0, R=9.8）' : 'Dissociation (γ=0, R=9.8)', r: 9.8, xx: 0 },
                    { l: zh ? '成键区 R=1.5' : 'Bonding R=1.5', r: 1.5, xx: 0.25 },
                    { l: zh ? '整数自旋 x=±0.5' : 'Integer spin x=±0.5', r: 9.8, xx: 0.5 },
                  ].map((b) => (
                    <button
                      key={b.l}
                      type="button"
                      onClick={() => {
                        setR(b.r)
                        setX(b.xx)
                      }}
                      className="cursor-pointer rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10"
                    >
                      {b.l}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-3 rounded-xl border border-black/8 bg-white/60 p-3 text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                <MathFormula
                  display
                  tex={String.raw`\gamma = x \cdot 2S = ${gamma.toFixed(3)},\quad n_{\mathrm{HOMO}}^{\alpha} = ${st.nAlpha.toFixed(3)},\quad n_{\mathrm{HOMO}}^{\beta} = ${st.nBeta.toFixed(3)}`}
                />
                <p>{mol.orbitalNoteZh && zh ? mol.orbitalNoteZh : mol.orbitalNoteEn}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">
                  {zh
                    ? `壳层：α ${st.shellAlpha.toFixed(2)} + β ${st.shellBeta.toFixed(2)} = ${st.homoCouples} 个电子，净自旋 2γ = ${st.netSpinZ.toFixed(2)}（满值 ±2S = ±${(2 * S).toFixed(1)}）。`
                    : `Shell: α ${st.shellAlpha.toFixed(2)} + β ${st.shellBeta.toFixed(2)} = ${st.homoCouples} electrons, net spin 2γ = ${st.netSpinZ.toFixed(2)} (full scale ±2S = ±${(2 * S).toFixed(1)}).`}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '结合判据（左图极小值）' : 'Binding verdict (left-panel minima)'}</h3>
              <div className="mt-2 flex flex-col gap-1.5">
                {FUNCTIONAL_KEYS.map((k) => {
                  const mn = minima[k]
                  const bound = mn.value < 0
                  return (
                    <div key={k} className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                        <span className="inline-block size-2 rounded-full" style={{ background: COLOR[k] }} />
                        {k}
                      </span>
                      <span className="font-mono-tech tabular-nums text-slate-700 dark:text-slate-300">
                        {mn.value.toFixed(1)} kcal/mol @ {mn.R} Å
                      </span>
                      <span className={bound ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                        {bound ? (zh ? '结合' : 'bound') : zh ? '不结合' : 'unbound'}
                      </span>
                    </div>
                  )
                })}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '参考零点：两个自旋非限制、整数自旋（m_s = S）的原子。Cr₂ 的 HF 与 B3LYP 曲线处处在零线上方——它们“不结合”；LDA 只有 R ≈ 1.5 Å 附近的浅阱。'
                  : 'Reference: two spin-unrestricted integer-spin (m_s = S) atoms. Cr₂’s HF and B3LYP curves sit above zero everywhere — they fail to bind; LDA keeps only a shallow well near R ≈ 1.5 Å.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? `左 · ${mol.formula} 自旋限制结合曲线` : `Left · Spin-restricted ${mol.formula} binding curve`}
                </h3>
                <div className="mt-2">
                  <Curve mol={mol} mode="mol" R={R} x={x} focus={focus} />
                </div>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? `右 · ${mol.atom} 原子分数自旋（S = ${S}）` : `Right · ${mol.atom} atom fractional spin (S = ${S})`}
                </h3>
                <div className="mt-2">
                  <Curve mol={mol} mode="atom" R={R} x={x} focus={focus} />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '读数' : 'Readouts'}（kcal/mol）</h3>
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
                      <th className="py-1 text-right font-medium">{zh ? `ΔE(${mol.formula}, R=${R.toFixed(1)})` : `ΔE(${mol.formula}, R=${R.toFixed(1)})`}</th>
                      <th className="py-1 text-right font-medium">{zh ? `ΔE(${mol.atom}, x=${x.toFixed(2)})` : `ΔE(${mol.atom}, x=${x.toFixed(2)})`}</th>
                      <th className="py-1 text-right font-medium">{zh ? '解离平台' : 'Plateau'}</th>
                      <th className="py-1 text-right font-medium">{zh ? '原子峰 x=0' : 'Atom peak x=0'}</th>
                      <th className="py-1 text-right font-medium">{zh ? '峰 / 平台' : 'Peak / plateau'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FUNCTIONAL_KEYS.map((k) => {
                      const a = dissociationAgreement(vals[k].peak, vals[k].plateau)
                      return (
                        <tr key={k} className={`border-t border-black/5 dark:border-white/8 ${focus === k ? 'font-semibold' : ''}`}>
                          <td className="py-1.5">
                            <span className="mr-1.5 inline-block size-2 rounded-full align-middle" style={{ background: COLOR[k] }} />
                            {k}
                          </td>
                          <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].mol.toFixed(1)}</td>
                          <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].atom.toFixed(1)}</td>
                          <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].plateau.toFixed(1)}</td>
                          <td className="py-1.5 text-right font-mono-tech tabular-nums">{vals[k].peak.toFixed(1)}</td>
                          <td className="py-1.5 text-right font-mono-tech tabular-nums">{a.ratio.toFixed(2)}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {zh
                  ? `当前 ${mol.id}：原子峰（x = 0）与分子解离平台同量级，HF / B3LYP / LDA 三者的排序完全一致。${mol.id === 'Cr2' ? 'Cr₂ 的 HF 曲线在 R ≈ 1.4 Å 附近有一个很深的“短程下陷”（+448 而非平台值），那是短程排斥与分数占据叠加的结果；平台仍单调上升到 1226。' : mol.id === 'N2' ? 'N₂ 的 B3LYP 曲线在 R ≈ 1.8 Å 处从正转负（−4.0），极小值 −223.5 在 R = 1.1 Å，说明它对三键的阱深判断已经严重失真。' : 'C₂ 的 HF 曲线几乎不结合（极小值 −8.8），B3LYP / LDA 的阱深被高估到 −116 / −164，而真实解离能远小于这些数。'}`
                  : `For ${mol.id} the atom peak (x = 0) is of the same order as the molecular dissociation plateau, and the HF / B3LYP / LDA ordering agrees throughout. ${mol.id === 'Cr2' ? 'Cr₂’s HF curve has a deep short-range dip near R ≈ 1.4 Å (+448 rather than the plateau value) — short-range repulsion plus fractional occupation; the plateau still rises monotonically to 1226.' : mol.id === 'N2' ? 'N₂’s B3LYP curve crosses zero near R ≈ 1.8 Å (−4.0) and its minimum of −223.5 sits at R = 1.1 Å — a grossly distorted triple-bond well.' : 'C₂’s HF curve barely binds (minimum −8.8), while B3LYP / LDA well depths are inflated to −116 / −164 — far deeper than any real dissociation energy.'}`}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{FIG_NOTES.symmetricMix[lang]}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{FIG_NOTES.basis[lang]}</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
