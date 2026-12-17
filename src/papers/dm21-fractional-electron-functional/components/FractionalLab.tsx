import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  teachFcDeviation,
  teachFcMaxSag,
  teachFsArch,
  teachPiecewiseLinear,
  teachTwoSiteDimer,
  teachTwoSiteEnergy,
} from '../engine/dm21Engine'

type Mode = 'fc' | 'fs' | 'dimer'

const IP_H_EV = 13.6 // exact ionisation energy of H (Fig. 2A textbook case)

function polyline(points: Array<[number, number]>): string {
  return points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
}

export function FractionalLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [mode, setMode] = useState<Mode>('fc')
  const [kappaFc, setKappaFc] = useState(1.3)
  const [kappaFs, setKappaFs] = useState(3.0)
  const [deltaIp, setDeltaIp] = useState(1.0)
  const [kappaDimer, setKappaDimer] = useState(1.0)

  /* ---------- FC chart geometry ---------- */
  const fcChart = useMemo(() => {
    const w = 460
    const h = 250
    const padL = 48
    const padR = 14
    const padT = 16
    const padB = 34
    const yMin = -15.5
    const yMax = 1.5
    const x = (f: number) => padL + f * (w - padL - padR)
    const y = (e: number) => padT + ((yMax - e) / (yMax - yMin)) * (h - padT - padB)
    const exact: Array<[number, number]> = []
    const model: Array<[number, number]> = []
    const dev: Array<[number, number]> = []
    const steps = 100
    for (let i = 0; i <= steps; i += 1) {
      const f = i / steps
      exact.push([x(f), y(teachPiecewiseLinear(f, 0, -IP_H_EV))])
      model.push([x(f), y(teachPiecewiseLinear(f, 0, -IP_H_EV) + teachFcDeviation(f, kappaFc))])
      dev.push([x(f), y(teachFcDeviation(f, kappaFc))])
    }
    return { w, h, padL, padR, padT, padB, x, y, exact, model, dev }
  }, [kappaFc])

  /* ---------- FS chart geometry ---------- */
  const fsChart = useMemo(() => {
    const w = 460
    const h = 250
    const padL = 48
    const padR = 14
    const padT = 16
    const padB = 34
    const yMax = Math.max(1, kappaFs) * 1.15
    const x = (u: number) => padL + u * (w - padL - padR)
    const y = (e: number) => padT + ((yMax - e) / yMax) * (h - padT - padB)
    const arch: Array<[number, number]> = []
    const steps = 100
    for (let i = 0; i <= steps; i += 1) {
      const u = i / steps
      arch.push([x(u), y(teachFsArch(u, kappaFs))])
    }
    return { w, h, padL, padR, padT, padB, x, y, yMax, arch }
  }, [kappaFs])

  /* ---------- Dimer model ---------- */
  const dimer = useMemo(() => teachTwoSiteDimer(deltaIp, kappaDimer), [deltaIp, kappaDimer])
  const dimerChart = useMemo(() => {
    const w = 460
    const h = 250
    const padL = 50
    const padR = 14
    const padT = 16
    const padB = 34
    const pts: Array<[number, number]> = []
    let minE = Infinity
    let maxE = -Infinity
    const steps = 120
    for (let i = 0; i <= steps; i += 1) {
      const d = i / steps
      const e = teachTwoSiteEnergy(d, deltaIp, kappaDimer)
      pts.push([d, e])
      minE = Math.min(minE, e)
      maxE = Math.max(maxE, e)
    }
    // Reference: best localised endpoint (δ = 1 if ΔIP ≥ 0, else δ = 0).
    const ref = Math.min(teachTwoSiteEnergy(0, deltaIp, kappaDimer), teachTwoSiteEnergy(1, deltaIp, kappaDimer))
    const lo = Math.min(minE, ref) - 0.15 * Math.max(0.2, maxE - Math.min(minE, ref))
    const hi = maxE + 0.15 * Math.max(0.2, maxE - Math.min(minE, ref))
    const x = (d: number) => padL + d * (w - padL - padR)
    const y = (e: number) => padT + ((hi - e) / (hi - lo)) * (h - padT - padB)
    return {
      w, h, padL, padR, padT, padB, x, y, lo, hi,
      line: pts.map(([d, e]) => [x(d), y(e)] as [number, number]),
      zero: y(ref),
      star: { x: x(dimer.deltaStar), y: y(teachTwoSiteEnergy(dimer.deltaStar, deltaIp, kappaDimer)) },
    }
  }, [deltaIp, kappaDimer, dimer])

  const regimeLabel = (() => {
    if (dimer.regime === 'localized') {
      return zh
        ? `严格局域在低 IP 位点（δ* = ${dimer.deltaStar.toFixed(2)}，另一侧为 0）`
        : `Strictly localised on the lower-IP site (δ* = ${dimer.deltaStar.toFixed(2)}, other side 0)`
    }
    if (dimer.regime === 'symmetric') {
      return zh
        ? '对称二聚体：任何 κ > 0 都把空穴 50:50 摊开（δ* = 0.50）'
        : 'Symmetric dimer: any κ > 0 spreads the hole 50:50 (δ* = 0.50)'
    }
    return zh
      ? `部分离域：δ* = 1/2 + ΔIP/(4κ) = ${dimer.deltaStar.toFixed(3)}（κ 刚过阈值 |ΔIP|/2 = ${dimer.criticalKappaEv.toFixed(2)} eV）`
      : `Partial delocalisation: δ* = 1/2 + ΔIP/(4κ) = ${dimer.deltaStar.toFixed(3)} (κ just above the threshold |ΔIP|/2 = ${dimer.criticalKappaEv.toFixed(2)} eV)`
  })()

  return (
    <section id="dm21-fractional" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 分数电子难题 · 为什么传统泛函会“生病”' : '02 · The Fractional-Electron Problem · Why traditional functionals get sick'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '精确能量在整数电子之间是一条直线——近似泛函把它掰弯了'
            : 'Exact energies are straight lines between integer electrons — approximations bend them'}
        </h2>
        <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'DFT 的困局在于：精确泛函（密度 → 能量）被证明存在，却没人知道它的显式形式。作者抓住两类虚构但可精确求解的体系：分数电荷（FC）——总电荷非整数；分数自旋（FS）——自旋磁化非整数。精确泛函在两类体系里都有硬性数学条件：FC 要求能量对电子数分段线性，FS 要求能量在自旋翻转解之间线性插值（γ）时保持常数。真实的电荷密度里到处都有具备 FC/FS 特征的区域，所以把这两条理想化条件学好，就能让泛函在真实分子里表现正确。传统泛函恰恰在这两条上系统性“掰弯”，而且通常修好一条、恶化另一条。'
            : 'The conundrum of DFT: the exact functional (density → energy) is proven to exist, yet its explicit form is unknown. The authors target two fictitious but exactly solvable settings — fractional charge (FC, non-integer total electron number) and fractional spin (FS, non-integer spin magnetisation). The exact functional obeys hard mathematical conditions in both: FC demands piecewise-linear energy in electron number; FS demands constant energy along the spin-flip interpolation parameter γ. Real densities contain regions with FC/FS character, so learning these idealised conditions makes a functional behave correctly in real molecules. Traditional approximations systematically bend both conditions — and usually fixing one worsens the other.'}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'FC 条件（Perdew–Parr–Levy–Balduz）' : 'FC condition (Perdew–Parr–Levy–Balduz)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`E(N-1+f)=(1-f)\,E(N-1)+f\,E(N),\qquad 0\le f\le 1`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '凸误差（E 低于直线）：把分数电荷摊到多个碎片上能人为降能量 → 电荷离域误差、带电二聚体在无穷远仍“结合”。'
                : 'Convex error (E below the line): spreading fractional charge over fragments lowers the energy artificially → delocalisation error and spurious binding of charged dimers at infinite separation.'}
            </p>
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'FS 条件（Cohen–Mori-Sánchez–Yang）' : 'FS condition (Cohen–Mori-Sánchez–Yang)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\rho[S,\gamma]=\left(\tfrac12+\tfrac{\gamma}{2S}\right)\rho[S,S]+\left(\tfrac12-\tfrac{\gamma}{2S}\right)\rho[S,-S],\quad E(\gamma)=E(S)`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '凹误差（E 高于常数线）：自旋离域的 50:50 混合态被高估 → 静态相关误差、拉伸闭壳层能量过高、中间 ⟨S²⟩ 过渡态势垒过高。'
                : 'Concave error (E above the constant line): the spin-delocalised 50:50 mixture is overestimated → static-correlation error, stretched closed shells lie too high, barriers of intermediate-⟨S²⟩ transition states inflate.'}
            </p>
          </div>
        </div>

        {/* ------------------------------ Lab 1 ------------------------------ */}
        <div className="mt-7 border-t border-black/10 pt-6 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {zh ? '交互实验室 1 · 分数电子曲线' : 'Interactive Lab 1 · Fractional-electron curves'}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '拖曲率 κ：看凸/凹误差怎样把 E(f) 与 E(γ) 掰弯，以及电荷怎样被摊开'
                  : 'Drag the curvature κ: watch convex/concave errors bend E(f) and E(γ), and watch charge spread'}
              </h3>
            </div>
            <GlassTabs<Mode>
              aria-label="Fractional electron mode"
              size="sm"
              value={mode}
              onValueChange={setMode}
              options={[
                { value: 'fc', label: zh ? 'FC · 分数电荷' : 'FC · fractional charge' },
                { value: 'fs', label: zh ? 'FS · 分数自旋' : 'FS · fractional spin' },
                { value: 'dimer', label: zh ? '带电二聚体 · 两站点模型' : 'Charged dimer · two-site' },
              ]}
            />
          </div>

          {mode === 'fc' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'H 原子：移走分数个电子 f（精确直线 vs 凸模型）' : 'H atom: remove fraction f of an electron (exact line vs convex model)'}
                </h4>
                <svg viewBox={`0 0 ${fcChart.w} ${fcChart.h}`} className="mt-2 h-auto w-full" role="img" aria-label="Fractional charge energy curve">
                  {[-15, -10, -5, 0].map((v) => (
                    <g key={v}>
                      <line x1={fcChart.padL} x2={fcChart.w - fcChart.padR} y1={fcChart.y(v)} y2={fcChart.y(v)} stroke="currentColor" strokeOpacity={0.12} strokeWidth={0.8} />
                      <text x={fcChart.padL - 6} y={fcChart.y(v) + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                        {v}
                      </text>
                    </g>
                  ))}
                  {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                    <text key={f} x={fcChart.x(f)} y={fcChart.h - 12} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
                      {f}
                    </text>
                  ))}
                  <polyline points={polyline(fcChart.exact)} fill="none" stroke="currentColor" strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="5 4" />
                  <polyline points={polyline(fcChart.model)} fill="none" stroke={kappaFc < 0.02 ? '#059669' : '#2563eb'} strokeWidth={2.4} />
                  <text x={fcChart.padL} y={11} fontSize={9} fill="currentColor" opacity={0.65}>
                    {zh ? 'E(f) − E(N) [eV]' : 'E(f) − E(N) [eV]'}
                  </text>
                  <text x={fcChart.w - fcChart.padR} y={fcChart.h - 1} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.55}>
                    f = {zh ? '移走的电子分数' : 'fraction removed'}
                  </text>
                </svg>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '虚线：精确分段线性（H 原子，端点 0 → −13.6 eV）。实线：E(f) = 直线 − κ·f(1−f)。κ > 0 时分数电荷的能量被人为压低，且 f = 1/2 处偏离最大 = κ/4。'
                    : 'Dashed: exact piecewise-linear line (H atom, 0 → −13.6 eV). Solid: E(f) = line − κ·f(1−f). For κ > 0 fractional charge is artificially stabilised, with the maximum deviation κ/4 at f = 1/2.'}
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                <div>
                  <RangeSlider
                    label={`κ = ${kappaFc.toFixed(2)} eV`}
                    value={kappaFc}
                    onChange={setKappaFc}
                    min={0}
                    max={4}
                    step={0.01}
                    size="sm"
                    color="#2563eb"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <GlassButton size="sm" material="clear" onClick={() => setKappaFc(0.05)}>
                      {zh ? 'DM21 类 κ≈0.05' : 'DM21-like κ≈0.05'}
                    </GlassButton>
                    <GlassButton size="sm" material="clear" onClick={() => setKappaFc(1.3)}>
                      {zh ? 'B3LYP 类 κ≈1.3' : 'B3LYP-like κ≈1.3'}
                    </GlassButton>
                    <GlassButton size="sm" material="clear" onClick={() => setKappaFc(3.0)}>
                      {zh ? '强凸 κ=3' : 'strong κ=3'}
                    </GlassButton>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                      {teachFcMaxSag(kappaFc).toFixed(3)} eV
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? 'f = 1/2 处最大下凹 κ/4' : 'max sag κ/4 at f = 1/2'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                      {(teachFcMaxSag(kappaFc) * 23.0605).toFixed(1)} kcal/mol
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? '同一数值换算' : 'same value, kcal/mol'}
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? 'κ 是示意曲率：Fig. S7 的 H 原子面板中，B3LYP 的实线在 f≈0.45 处下凹约 1.3 eV（目测读数），而 DM21 实线全程只在几十 meV 内摆动。这里只重建曲线形状与量级，不是原文数据拟合。'
                    : 'κ is a schematic curvature: in the H panel of Fig. S7 the B3LYP full line sags by ≈1.3 eV near f≈0.45 (read off the plot), while DM21 stays within tens of meV. This reconstructs shape and magnitude only, not a fit to paper data.'}
                </p>
                <MathFormula
                  display
                  tex={String.raw`\Delta E_{\mathrm{FC}}(f)=-\kappa\,f(1-f)\le 0`}
                />
              </div>
            </div>
          )}

          {mode === 'fs' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '自旋翻转插值：E(γ) − E(S) 应为 0（精确 vs 凹模型）' : 'Spin-flip interpolation: E(γ) − E(S) should be 0 (exact vs concave model)'}
                </h4>
                <svg viewBox={`0 0 ${fsChart.w} ${fsChart.h}`} className="mt-2 h-auto w-full" role="img" aria-label="Fractional spin energy arch">
                  {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
                    const v = tick * fsChart.yMax
                    return (
                      <g key={tick}>
                        <line x1={fsChart.padL} x2={fsChart.w - fsChart.padR} y1={fsChart.y(v)} y2={fsChart.y(v)} stroke="currentColor" strokeOpacity={0.12} strokeWidth={0.8} />
                        <text x={fsChart.padL - 6} y={fsChart.y(v) + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                          {v.toFixed(1)}
                        </text>
                      </g>
                    )
                  })}
                  {[0, 0.25, 0.5, 0.75, 1].map((u) => (
                    <text key={u} x={fsChart.x(u)} y={fsChart.h - 12} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
                      {u}
                    </text>
                  ))}
                  <line x1={fsChart.padL} x2={fsChart.w - fsChart.padR} y1={fsChart.y(0)} y2={fsChart.y(0)} stroke="currentColor" strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="5 4" />
                  <polyline points={polyline(fsChart.arch)} fill="none" stroke={kappaFs < 0.02 ? '#059669' : '#d97706'} strokeWidth={2.4} />
                  <circle cx={fsChart.x(0)} cy={fsChart.y(teachFsArch(0, kappaFs))} r={3.2} fill="#d97706" />
                  <text x={fsChart.padL} y={11} fontSize={9} fill="currentColor" opacity={0.65}>
                    E(γ) − E(S) [eV]
                  </text>
                  <text x={fsChart.w - fsChart.padR} y={fsChart.h - 1} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.55}>
                    u = γ/S （0 = 50:50 混合，1 = 完全自旋极化）
                  </text>
                </svg>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '虚线：精确泛函沿 γ 插值时能量恒定（所有 −S ≤ γ ≤ S 态简并）。实线：凹模型 E(γ) − E(S) = κ·(1 − (γ/S)²)，在 γ = 0 处拱到最高 κ——这正是“自旋离域的 50:50 混合态被高估”。Fig. 2B 中传统泛函对 N（四重态）、H、CH₃、AlCl₂ 都出现这种拱形，DM21 贴近零线。'
                    : 'Dashed: exact energy is constant along γ (all −S ≤ γ ≤ S states degenerate). Solid: concave model E(γ) − E(S) = κ·(1 − (γ/S)²), peaking at κ for γ = 0 — the spin-delocalised 50:50 mixture is overestimated. In Fig. 2B traditional functionals arch for N (quartet), H, CH₃ and AlCl₂; DM21 hugs zero.'}
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                <RangeSlider
                  label={`κ = ${kappaFs.toFixed(2)} eV`}
                  value={kappaFs}
                  onChange={setKappaFs}
                  min={0}
                  max={8}
                  step={0.05}
                  size="sm"
                  color="#d97706"
                />
                <div className="flex flex-wrap gap-1.5">
                  <GlassButton size="sm" material="clear" onClick={() => setKappaFs(0.05)}>
                    {zh ? 'DM21 类 κ≈0.05' : 'DM21-like κ≈0.05'}
                  </GlassButton>
                  <GlassButton size="sm" material="clear" onClick={() => setKappaFs(1.0)}>
                    {zh ? '弱拱 κ=1' : 'weak κ=1'}
                  </GlassButton>
                  <GlassButton size="sm" material="clear" onClick={() => setKappaFs(5.0)}>
                    {zh ? '强拱 κ=5' : 'strong κ=5'}
                  </GlassButton>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                      {kappaFs.toFixed(2)} eV
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? 'γ = 0 处拱高（静态相关误差）' : 'arch height at γ = 0'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                      {(kappaFs * 23.0605).toFixed(0)} kcal/mol
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? '同一数值换算' : 'same value, kcal/mol'}
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '量级参照：Fig. 2B 的 N 原子（四重态）面板纵轴到 200 kcal/mol 以上（≈ 9 eV），传统泛函拱顶远高于 DM21 的贴零线。κ 为示意滑杆。'
                    : 'Scale reference: the N-atom (quartet) panel of Fig. 2B runs past 200 kcal/mol (≈ 9 eV), with traditional arches far above DM21’s near-zero line. κ is a schematic slider.'}
                </p>
                <MathFormula display tex={String.raw`\Delta E_{\mathrm{FS}}(u)=+\kappa\,(1-u^2)\ \ge 0,\quad u=\gamma/S`} />
              </div>
            </div>
          )}

          {mode === 'dimer' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '一个空穴、两个位点：E(δ) 相对最佳局域态（δ = 空穴在 A 上的份额）' : 'One hole, two sites: E(δ) relative to the best localised state (δ = hole fraction on A)'}
                </h4>
                <svg viewBox={`0 0 ${dimerChart.w} ${dimerChart.h}`} className="mt-2 h-auto w-full" role="img" aria-label="Two-site dimer energy curve">
                  <line x1={dimerChart.padL} x2={dimerChart.w - dimerChart.padR} y1={dimerChart.zero} y2={dimerChart.zero} stroke="currentColor" strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="5 4" />
                  {[0, 0.25, 0.5, 0.75, 1].map((d) => (
                    <text key={d} x={dimerChart.x(d)} y={dimerChart.h - 12} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
                      {d}
                    </text>
                  ))}
                  <text x={dimerChart.padL - 6} y={dimerChart.zero + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                    0
                  </text>
                  <text x={dimerChart.padL - 6} y={dimerChart.padT + 10} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                    {dimerChart.hi.toFixed(1)}
                  </text>
                  <text x={dimerChart.padL - 6} y={dimerChart.h - dimerChart.padB} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                    {dimerChart.lo.toFixed(1)}
                  </text>
                  <polyline points={polyline(dimerChart.line)} fill="none" stroke="#2563eb" strokeWidth={2.4} />
                  <circle cx={dimerChart.star.x} cy={dimerChart.star.y} r={4} fill="#e11d48" stroke="white" strokeWidth={1} />
                  <text x={Math.min(dimerChart.w - 70, Math.max(dimerChart.padL, dimerChart.star.x - 16))} y={dimerChart.star.y - 8} fontSize={9} fontWeight={700} fill="#e11d48">
                    δ* = {dimer.deltaStar.toFixed(2)}
                  </text>
                  <text x={dimerChart.padL} y={11} fontSize={9} fill="currentColor" opacity={0.65}>
                    {zh ? 'E(δ) − E(最佳局域) [eV]' : 'E(δ) − E(best localised) [eV]'}
                  </text>
                </svg>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '教学模型（非原文数据）：两个位点各自带同样的凸曲率 κ，E(δ) = −δ·IP_A − (1−δ)·IP_B − 2κ·δ(1−δ)。虚线是严格局域态的能量基准。红点是解析最优 δ*。'
                    : 'Teaching model (not paper data): two sites share the same convex curvature κ, E(δ) = −δ·IP_A − (1−δ)·IP_B − 2κ·δ(1−δ). The dashed line is the strictly localised reference; the red dot is the analytic optimum δ*.'}
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                <RangeSlider
                  label={`ΔIP = IP_A − IP_B = ${deltaIp.toFixed(2)} eV`}
                  value={deltaIp}
                  onChange={setDeltaIp}
                  min={0}
                  max={5}
                  step={0.05}
                  size="sm"
                  color="#2563eb"
                />
                <RangeSlider
                  label={`κ = ${kappaDimer.toFixed(2)} eV`}
                  value={kappaDimer}
                  onChange={setKappaDimer}
                  min={0}
                  max={4}
                  step={0.02}
                  size="sm"
                  color="#e11d48"
                />

                <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
                    <span>A（{zh ? '电离势更深' : 'deeper IP'}）</span>
                    <span>B</span>
                  </div>
                  <div className="mt-1 flex h-4 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                    <div className="h-full bg-rose-500 transition-[width] duration-150" style={{ width: `${dimer.deltaStar * 100}%` }} />
                    <div className="h-full bg-sky-500 transition-[width] duration-150" style={{ width: `${(1 - dimer.deltaStar) * 100}%` }} />
                  </div>
                  <div className="mt-1 flex justify-between font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                    <span>δ* = {(dimer.deltaStar * 100).toFixed(1)}%</span>
                    <span>{(100 - dimer.deltaStar * 100).toFixed(1)}%</span>
                  </div>
                </div>

                <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200">{regimeLabel}</p>

                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                      {dimer.stabilizationKcal.toFixed(1)} kcal/mol
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? '离域带来的能量降低' : 'stabilisation from delocalising'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                      {dimer.criticalKappaEv.toFixed(2)} eV
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {zh ? '离域阈值 κ_c = |ΔIP|/2' : 'threshold κ_c = |ΔIP|/2'}
                    </div>
                  </div>
                </div>

                <MathFormula
                  display
                  tex={String.raw`\delta^\star=\min\!\left(1,\max\!\left(0,\tfrac12+\tfrac{\Delta\mathrm{IP}}{4\kappa}\right)\right)`}
                />
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '结论：精确泛函（κ = 0）把空穴严格放在低 IP 位点；只要 κ > |ΔIP|/2，对称二聚体就必然部分离域，ΔIP 再大也挡不住 κ 足够大。这正是 Fig. 3A 的机制：B3LYP 把电离的腺嘌呤–胸腺嘧啶空穴摊到两个碱基上，DM21 局域在腺嘌呤。原文未给出 A/T 的 ΔIP 数值，故 ΔIP 仅作示意。'
                    : 'Takeaway: the exact functional (κ = 0) puts the hole strictly on the lower-IP site; once κ > |ΔIP|/2 a symmetric dimer must partially delocalise, however large ΔIP is. This is the Fig. 3A mechanism: B3LYP smears the hole of an ionised adenine–thymine pair over both bases, DM21 localises it on adenine. The paper does not tabulate ΔIP for A/T, so ΔIP is illustrative only.'}
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="mt-5 rounded-2xl border border-dashed border-black/15 p-4 text-xs leading-relaxed text-slate-600 dark:border-white/20 dark:text-slate-400">
          {zh
            ? '别把“E(N) 线性”误读成“轨道能级准确”：Fig. S7 显示 DM21 的实线 E(N) 偏离线性很少超过几十 meV，但由 HOMO 能量投影出的虚线在 f = 1 处平均仍偏离 2.4 eV（B3LYP 3.7 eV）——轨道能级必须小心使用（完整 18 原子表见 06 节）。'
            : 'Do not read “linear E(N)” as “accurate orbital energies”: Fig. S7 shows DM21’s full E(N) curves deviate from linearity by rarely more than tens of meV, yet its HOMO-projected dashed line still deviates by 2.4 eV on average at f = 1 (B3LYP 3.7 eV) — orbital energies need care (full 18-atom table in §06).'}
        </p>
      </GlassCard>
    </section>
  )
}
