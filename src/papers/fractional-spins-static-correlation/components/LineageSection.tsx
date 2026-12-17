import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { CHARGE_SPIN_COMPARE, FIG_NOTES } from '../data/fspinData'

/* ------------------------------------------------------------------ */
/*  Charge (straight line) vs spin (constant) miniature diagram        */
/* ------------------------------------------------------------------ */

function ChargeSpinDiagram({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  const W = 560
  const H = 230
  const padL = 46
  const padR = 18
  const padT = 20
  const padB = 36

  // left panel: charge, x = N + δ with δ ∈ [−1, 1]; exact = straight line; approx = convex curve
  const lx0 = padL
  const lx1 = 250
  const ly0 = H - padB
  const ly1 = padT
  const lx = (d: number) => lx0 + ((d + 1) / 2) * (lx1 - lx0)
  // exact: piecewise-linear interpolation between the integer points N−1, N, N+1.
  // The exact energy has a kink at N, so the "straight line" is two segments joined at N.
  // Vertex heights (energy below the reference): e(N−1) = e(N+1) = 0.42, e(N) = 0.05
  const kinks: Array<[number, number]> = [
    [-1, 0.42],
    [0, 0.05],
    [1, 0.42],
  ]
  const exactCharge = (d: number) => {
    const seg =
      d <= 0
        ? [kinks[0], kinks[1]] as [number, number][]
        : [kinks[1], kinks[2]] as [number, number][]
    const [d0, e0] = seg[0]
    const [d1, e1] = seg[1]
    const t = d1 === d0 ? 0 : (d - d0) / (d1 - d0)
    const e = e0 + (e1 - e0) * t
    return ly0 - e * (ly0 - ly1) * 0.92
  }
  // approximate: convex (bowl) between the same integer points, e = 0.05 + 0.37*d^2
  // -> bows ABOVE the exact line in the middle (the classic delocalization error picture)
  const approxCharge = (d: number) => {
    const e = 0.05 + 0.37 * d * d
    return ly0 - e * (ly0 - ly1) * 0.92
  }
  const chargePath = (fn: (d: number) => number) => {
    const pts: string[] = []
    for (let i = 0; i <= 80; i += 1) {
      const d = -1 + (2 * i) / 80
      pts.push(`${lx(d).toFixed(1)},${fn(d).toFixed(1)}`)
    }
    return pts.join(' ')
  }

  // right panel: spin, x = γ ∈ [−0.5, 0.5]; exact = flat line at E0; approx = dome peaking at γ=0.
  // The exact line sits at the LOWEST energy level of the panel (E0), the DFA dome bulges
  // upward above it: the height of the bulge is exactly SCE.
  const rx0 = 300
  const rx1 = 540
  const rx = (g: number) => rx0 + ((g + 0.5) / 1) * (rx1 - rx0)
  const spinBase = ly0 - 0.05 * (ly0 - ly1) * 0.92 // E0 level, aligned with the e(N) vertex
  const exactSpin = (_g: number) => spinBase
  const approxSpin = (g: number) => {
    // dome: peak at γ=0 (top), zero relative error at ±0.5 (same as exact at the ends)
    const e = 1 - (g / 0.5) ** 2
    return spinBase - e * (spinBase - ly1) * 0.92
  }
  const spinPath = (fn: (g: number) => number) => {
    const pts: string[] = []
    for (let i = 0; i <= 80; i += 1) {
      const g = -0.5 + i / 80
      pts.push(`${rx(g).toFixed(1)},${fn(g).toFixed(1)}`)
    }
    return pts.join(' ')
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={zh ? '电荷直线 vs 自旋恒定示意' : 'Charge straight line vs spin constancy schematic'}>
      {/* left panel frame */}
      <rect x={lx0} y={ly1} width={lx1 - lx0} height={ly0 - ly1} fill="none" className="stroke-slate-300 dark:stroke-white/15" strokeWidth={1} />
      <line x1={lx0} y1={ly0} x2={lx1} y2={ly0} className="stroke-slate-400 dark:stroke-white/30" strokeWidth={1} />
      <line x1={lx0} y1={ly1} x2={lx0} y2={ly0} className="stroke-slate-400 dark:stroke-white/30" strokeWidth={1} />
      {/* x ticks N−1, N, N+1 */}
      {[0, 1, 2].map((i) => {
        const d = i - 1
        return (
          <g key={i}>
            <line x1={lx(d)} y1={ly0} x2={lx(d)} y2={ly0 + 4} className="stroke-slate-400 dark:stroke-white/30" strokeWidth={1} />
            <text x={lx(d)} y={ly0 + 16} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" style={{ fontSize: 10 }}>
              {d === -1 ? 'N−1' : d === 0 ? 'N' : 'N+1'}
            </text>
          </g>
        )
      })}
      <text x={lx1} y={ly1 - 6} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" style={{ fontSize: 10 }}>
        {zh ? '分数电荷 E(N+δ)' : 'Fractional charge E(N+δ)'}
      </text>
      {/* exact straight line (emerald) */}
      <polyline points={chargePath(exactCharge)} fill="none" stroke="#059669" strokeWidth={2.4} />
      {/* approximate convex bowl (rose) */}
      <polyline points={chargePath(approxCharge)} fill="none" stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
      {/* legend */}
      <line x1={lx0 + 8} y1={ly1 + 12} x2={lx0 + 22} y2={ly1 + 12} stroke="#059669" strokeWidth={2.4} />
      <text x={lx0 + 27} y={ly1 + 15} className="fill-slate-600 dark:fill-slate-300" style={{ fontSize: 10 }}>
        {zh ? '精确：直线' : 'exact: straight'}
      </text>
      <line x1={lx0 + 108} y1={ly1 + 12} x2={lx0 + 122} y2={ly1 + 12} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
      <text x={lx0 + 127} y={ly1 + 15} className="fill-slate-600 dark:fill-slate-300" style={{ fontSize: 10 }}>
        {zh ? 'DFA：DE / LE' : 'DFA: DE / LE'}
      </text>

      {/* right panel frame */}
      <rect x={rx0} y={ly1} width={rx1 - rx0} height={ly0 - ly1} fill="none" className="stroke-slate-300 dark:stroke-white/15" strokeWidth={1} />
      <line x1={rx0} y1={ly0} x2={rx1} y2={ly0} className="stroke-slate-400 dark:stroke-white/30" strokeWidth={1} />
      <line x1={rx0} y1={ly1} x2={rx0} y2={ly0} className="stroke-slate-400 dark:stroke-white/30" strokeWidth={1} />
      {[-0.5, 0, 0.5].map((g) => (
        <g key={g}>
          <line x1={rx(g)} y1={ly0} x2={rx(g)} y2={ly0 + 4} className="stroke-slate-400 dark:stroke-white/30" strokeWidth={1} />
          <text x={rx(g)} y={ly0 + 16} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400" style={{ fontSize: 10 }}>
            {g === -0.5 ? '−½' : g === 0 ? '0' : '+½'}
          </text>
        </g>
      ))}
      <text x={rx1} y={ly1 - 6} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" style={{ fontSize: 10 }}>
        {zh ? '分数自旋 E[ρ_fs(S, γ)]' : 'Fractional spin E[ρ_fs(S, γ)]'}
      </text>
      {/* exact constant (emerald) */}
      <polyline points={spinPath(exactSpin)} fill="none" stroke="#059669" strokeWidth={2.4} />
      {/* approximate dome (rose) */}
      <polyline points={spinPath(approxSpin)} fill="none" stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
      <line x1={rx0 + 8} y1={ly1 + 12} x2={rx0 + 22} y2={ly1 + 12} stroke="#059669" strokeWidth={2.4} />
      <text x={rx0 + 27} y={ly1 + 15} className="fill-slate-600 dark:fill-slate-300" style={{ fontSize: 10 }}>
        {zh ? '精确：恒定' : 'exact: constant'}
      </text>
      <line x1={rx0 + 108} y1={ly1 + 12} x2={rx0 + 122} y2={ly1 + 12} stroke="#e11d48" strokeWidth={2} strokeDasharray="5 3" />
      <text x={rx0 + 127} y={ly1 + 15} className="fill-slate-600 dark:fill-slate-300" style={{ fontSize: 10 }}>
        {zh ? 'DFA：SCE 凸起' : 'DFA: SCE hump'}
      </text>
      <line x1={rx(0)} y1={spinBase} x2={rx(0)} y2={approxSpin(0)} stroke="#e11d48" strokeWidth={1.2} strokeDasharray="2 2" />
      <text x={rx(0) + 6} y={spinBase - 4} className="fill-rose-600 dark:fill-rose-400" style={{ fontSize: 9 }}>
        SCE
      </text>
      {/* panel captions placed under the frame so they never collide with the curves */}
      <text x={rx0} y={ly0 + 30} textAnchor="start" className="fill-slate-400 dark:fill-slate-500" style={{ fontSize: 9 }}>
        {zh ? 'γ = 0 处的高度差 = SCE' : 'height at γ = 0 = SCE'}
      </text>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Lineage section                                                    */
/* ------------------------------------------------------------------ */

export function LineageSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [showEq, setShowEq] = useState(true)

  const rows = CHARGE_SPIN_COMPARE
  const eq1 = String.raw`E_v\!\left[\sum_{i=1}^{g} C_i \rho_i\right] = E_v[\rho_i] = E_v^0(N)`
  const eq7 = String.raw`E_v[\rho_{\mathrm{fs}}(S,\gamma)] = E_v[\rho(S,S)] = E_v[\rho(S,-S)]`

  const timeline = useMemo(
    () => [
      {
        year: '1982',
        tag: 'PPLB',
        title: { zh: '分数电荷：能量是直线', en: 'Fractional charge: the energy is a straight line' },
        body: {
          zh: 'Perdew–Parr–Levy–Balduz 用巨正则系综证明：精确能量 E(N+δ) 在相邻整数电子数之间是线性插值。这是 DFT 里最早、最著名的“系综约束”。',
          en: 'Perdew–Parr–Levy–Balduz used a grand ensemble to show that the exact energy E(N+δ) interpolates linearly between adjacent integer electron numbers — DFT’s earliest and most famous ensemble constraint.',
        },
      },
      {
        year: '2000',
        tag: 'YZA',
        title: { zh: '简并基态：能量必须恒定', en: 'Degenerate ground states: the energy must be constant' },
        body: {
          zh: 'Yang、Zhang、Ayers 把系综论证推广到纯态：g 重简并基态的任何凸组合给出同一个精确能量（本文 Eq. 1）。',
          en: 'Yang, Zhang and Ayers extended the ensemble argument to pure states: any convex combination of g degenerate ground states yields the same exact energy (Eq. 1 here).',
        },
      },
      {
        year: '2006–2008',
        tag: 'DE / LE',
        title: { zh: '离域误差与局域误差', en: 'Delocalization and localization errors' },
        body: {
          zh: 'Mori-Sánchez、Cohen、Yang 指出常见 DFA 的分数电荷曲线偏离直线：LDA/GGA/杂化向上凸（离域误差 DE），HF 向下凹（局域误差 LE）。',
          en: 'Mori-Sánchez, Cohen and Yang showed that common DFAs deviate from the straight line: LDA/GGA/hybrids curve upward (delocalization error, DE), HF curves downward (localization error, LE).',
        },
      },
      {
        year: '2008',
        tag: 'THIS PAPER',
        title: { zh: '把同一逻辑搬到自旋上', en: 'The same logic, moved onto spin' },
        body: {
          zh: '本文把 YZA 定理直接用于自旋多重态的简并：混合 m_s = ±S 得到分数自旋密度 ρ_fs(S,γ)，精确泛函必须对其恒定（Eq. 3 / 7 / 10）。',
          en: 'This paper applies the YZA theorem directly to the spin multiplet: mixing m_s = ±S gives the fractional-spin density ρ_fs(S,γ), and the exact functional must be constant across it (Eqs. 3 / 7 / 10).',
        },
      },
    ],
    [],
  )

  return (
    <section id="fspin-lineage" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 理论谱系' : '02 · Theoretical lineage'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '从分数电荷到分数自旋：同一条系综约束，两个方向' : 'From fractional charge to fractional spin: one ensemble constraint, two directions'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '分数电荷的故事读者多半熟悉：把 N 电子体系抽走或塞进分数个电子，精确能量在整数点之间走直线。本文的出发点是注意到——把“电子数”换成“自旋 z 分量”，完全相同的系综逻辑依然成立，而且约束更强：不是直线，而是水平线。'
            : 'The fractional-charge story is familiar: add or remove a fractional electron and the exact energy runs straight between integer points. This paper starts from the observation that if you replace “electron number” by “spin-z component”, exactly the same ensemble logic still holds — and the constraint is stronger: not a straight line, but a flat one.'}
        </p>

        {/* timeline */}
        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-4">
          {timeline.map((t) => (
            <div
              key={t.year}
              className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400">
                  {t.year}
                </span>
                <span className="rounded-full border border-black/10 px-2 py-0.5 font-mono-tech text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                  {t.tag}
                </span>
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{t.title[lang]}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{t.body[lang]}</p>
            </div>
          ))}
        </div>

        {/* diagram */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="mb-2 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '约束的形状：直线 vs 水平线' : 'Shape of the constraint: straight line vs flat line'}
          </div>
          <ChargeSpinDiagram lang={lang} />
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {zh
              ? '示意图，非数值读数：左图精确能量（绿）是折线，常见 DFA（红虚线）向上凸；右图精确能量（绿）是水平线，DFA 在 γ = 0 处拱起——拱起的高度正是静态相关误差 SCE。'
              : 'Schematic, not numerical data: left, the exact energy (green) is piecewise linear while common DFAs (red dashed) bow upward; right, the exact energy (green) is flat while DFAs arch up at γ = 0 — the height of that arch is the static correlation error, SCE.'}
          </p>
        </div>

        {/* comparison table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left text-xs">
            <thead>
              <tr className="text-[11px] text-slate-500 uppercase dark:text-slate-400">
                <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                  {zh ? '维度' : 'Aspect'}
                </th>
                <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                  {zh ? '分数电荷（1982 →）' : 'Fractional charge (1982 →)'}
                </th>
                <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                  {zh ? '分数自旋（本文）' : 'Fractional spin (this paper)'}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.aspect.en} className="align-top">
                  <td className="border-b border-black/8 px-3 py-2.5 font-semibold text-slate-700 dark:border-white/8 dark:text-slate-200">
                    {r.aspect[lang]}
                  </td>
                  <td className="border-b border-black/8 px-3 py-2.5 leading-relaxed text-slate-600 dark:border-white/8 dark:text-slate-400">
                    {r.charge[lang]}
                  </td>
                  <td className="border-b border-black/8 px-3 py-2.5 leading-relaxed text-slate-600 dark:border-white/8 dark:text-slate-400">
                    {r.spin[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Equations + DE/LE contrast */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '核心公式' : 'The two equations'}
            </p>
            <button
              type="button"
              onClick={() => setShowEq((v) => !v)}
              className="rounded-full border border-black/10 px-2.5 py-1 font-mono-tech text-[10px] text-slate-600 transition-colors hover:bg-black/[0.05] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.08]"
            >
              {showEq ? (zh ? '隐藏推导' : 'Hide derivation') : zh ? '显示推导' : 'Show derivation'}
            </button>
          </div>
          <div className="mt-3 rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">Eq. (1) · YZA</div>
            <MathFormula tex={eq1} display />
            <div className="mt-2 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">Eq. (7) · constancy</div>
            <MathFormula tex={eq7} display />
          </div>
          {showEq && (
            <ol className="mt-4 flex flex-col gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <li>
                <span className="font-mono-tech text-[10px] text-slate-500">①</span>{' '}
                {zh
                  ? '取简并多重态的两个极端态 ρ(S,S) 与 ρ(S,−S)（例如 H 的 m_s = +½ 与 −½）。'
                  : 'Take the two extreme states of the degenerate multiplet, ρ(S,S) and ρ(S,−S) (for H, m_s = +½ and −½).'}
              </li>
              <li>
                <span className="font-mono-tech text-[10px] text-slate-500">②</span>{' '}
                {zh
                  ? '按权重 (½ + γ/2S) 与 (½ − γ/2S) 混合，得到分数自旋密度 ρ_fs(S,γ)（Eq. 6）。'
                  : 'Mix them with weights (½ + γ/2S) and (½ − γ/2S) to get the fractional-spin density ρ_fs(S,γ) (Eq. 6).'}
              </li>
              <li>
                <span className="font-mono-tech text-[10px] text-slate-500">③</span>{' '}
                {zh
                  ? '由 Eq. (1)，这是简并基态的凸组合，所以精确泛函的能量与 γ 无关（Eq. 7）。'
                  : 'By Eq. (1) this is a convex combination of degenerate ground states, so the exact functional’s energy is independent of γ (Eq. 7).'}
              </li>
            </ol>
          )}
          <p className="mt-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{FIG_NOTES.mott[lang]}</p>
        </GlassCard>

        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
          <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '为什么是“新误差”而不是 DE 的翻版' : 'Why this is a new error, not a re-run of DE'}
          </p>
          <h3 className="font-editorial mt-2 text-xl text-slate-950 dark:text-white">
            {zh ? '把电荷线修直的泛函，自旋线照样拱起' : 'Functionals that straighten the charge line still arch on spin'}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? 'MCY3 与 rCAMB3LYP 是专门为改善分数电荷（DE）设计的泛函，它们的电荷曲线比 B3LYP 更直。但本文 Fig. 4 显示，这两个泛函在 H 原子分数自旋 γ = 0 处的误差分别为 146.2 与 148.6 kcal/mol，仅次于 HF 的 185.7，远高于 B3LYP 的 70.0。'
              : 'MCY3 and rCAMB3LYP were designed specifically to improve fractional charge (DE) and straighten the charge curve relative to B3LYP. Yet in Fig. 4 their H-atom fractional-spin errors at γ = 0 are 146.2 and 148.6 kcal/mol — second only to HF’s 185.7 and far above B3LYP’s 70.0.'}
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { name: 'HF', v: '185.7', tone: 'text-rose-600 dark:text-rose-400' },
              { name: 'MCY3', v: '146.2', tone: 'text-amber-600 dark:text-amber-400' },
              { name: 'rCAMB3LYP', v: '148.6', tone: 'text-amber-600 dark:text-amber-400' },
              { name: 'B3LYP', v: '70.0', tone: 'text-blue-600 dark:text-blue-400' },
              { name: 'LDA', v: '43.6', tone: 'text-slate-700 dark:text-slate-200' },
              { name: 'PBE', v: '51.6', tone: 'text-teal-600 dark:text-teal-400' },
            ].map((x) => (
              <div key={x.name} className="rounded-xl border border-black/8 bg-white/55 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.04]">
                <div className="font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">{x.name}</div>
                <div className={`font-mono-tech text-sm font-bold ${x.tone}`}>{x.v}</div>
                <div className="text-[9px] text-slate-400">kcal/mol</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '结论：分数电荷与分数自旋是两个独立的失效通道。修好一条线不保证另一条——这正是作者要把“静态相关误差 SCE”单列出来的原因。'
              : 'Conclusion: fractional charge and fractional spin are two independent failure channels. Fixing one line does not fix the other — which is why the authors single out the static correlation error, SCE, as its own quantity.'}
          </p>
        </GlassCard>
      </div>
    </section>
  )
}
