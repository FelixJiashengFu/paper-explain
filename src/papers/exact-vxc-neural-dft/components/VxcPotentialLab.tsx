import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  evaluateHydrogenInverseDft,
  runIntegrabilityAndFunctionalDerivAudit,
} from '../engine/vxcEngine'

export function VxcPotentialLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Panel A: Path-integral integrability (p. 2)
  const [rhoUp, setRhoUp] = useState(0.65)
  const [rhoDown, setRhoDown] = useState(0.25)
  const [pathSkewAlpha, setPathSkewAlpha] = useState(0.65)
  const [breakIntegrability, setBreakIntegrability] = useState(false)
  const [curlStrength, setCurlStrength] = useState(1.8)

  // Panel B: Exact 1-electron H-atom inverse DFT & Eq. (7)
  const [lossWeightC, setLossWeightC] = useState(1.0)
  const [nnGMod, setNnGMod] = useState(0.08)
  const [zoomTail, setZoomTail] = useState(false)

  const activeCurl = breakIntegrability ? curlStrength : 0

  const intAudit = useMemo(
    () => runIntegrabilityAndFunctionalDerivAudit(rhoUp, rhoDown, pathSkewAlpha, activeCurl, 220),
    [rhoUp, rhoDown, pathSkewAlpha, activeCurl],
  )

  const hSummary = useMemo(
    () => evaluateHydrogenInverseDft(lossWeightC, nnGMod),
    [lossWeightC, nnGMod],
  )

  // Path geometry SVG in (rho_up, rho_down) plane
  const pathSvg = useMemo(() => {
    const mapX = (u: number) => 44 + (u / 1.05) * 280
    const mapY = (d: number) => 152 - (d / 1.05) * 124
    const ptsA: string[] = []
    const ptsB: string[] = []
    for (let i = 0; i <= 32; i += 1) {
      const t = i / 32
      ptsA.push(`${mapX(t * rhoUp).toFixed(1)},${mapY(t * rhoDown).toFixed(1)}`)
      const uB = t * (1 + pathSkewAlpha * (1 - t)) * rhoUp
      const dB = t * (1 - pathSkewAlpha * (1 - t)) * rhoDown
      ptsB.push(`${mapX(uB).toFixed(1)},${mapY(dB).toFixed(1)}`)
    }
    return {
      dA: `M ${ptsA.join(' L ')}`,
      dB: `M ${ptsB.join(' L ')}`,
      endX: mapX(rhoUp),
      endY: mapY(rhoDown),
    }
  }, [rhoUp, rhoDown, pathSkewAlpha])

  // H-atom radial v_xc(r) curves
  const hPlot = useMemo(() => {
    const rMin = zoomTail ? 2.0 : 0.08
    const rMax = 10.0
    const pts = hSummary.radialProfile.filter((p) => p.r >= rMin && p.r <= rMax)
    const yMin = zoomTail ? -0.55 : -1.08
    const yMax = 0.04
    const xMap = (r: number) => 46 + ((r - rMin) / (rMax - rMin)) * 320
    const yMap = (v: number) => {
      const clamped = Math.max(yMin, Math.min(yMax, v))
      return 162 - ((clamped - yMin) / (yMax - yMin)) * 136
    }
    const build = (sel: (p: (typeof pts)[number]) => number) =>
      'M ' + pts.map((p) => `${xMap(p.r).toFixed(1)},${yMap(sel(p)).toFixed(1)}`).join(' L ')

    return {
      rMin,
      rMax,
      yMin,
      yMax,
      xMap,
      yMap,
      dExact: build((p) => p.vExact),
      dPw92: build((p) => p.vPw92),
      dPbe: build((p) => p.vPbe),
      dNn: build((p) => p.vNnGgaDemo),
      tailPt: pts[pts.length - 1],
    }
  }, [hSummary, zoomTail])

  const handleReset = () => {
    setRhoUp(0.65)
    setRhoDown(0.25)
    setPathSkewAlpha(0.65)
    setBreakIntegrability(false)
    setCurlStrength(1.8)
    setLossWeightC(1.0)
    setNnGMod(0.08)
    setZoomTail(false)
  }

  return (
    <section id="vxc-potential-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh
                ? '03 · 交互实验室 1 · 势能可积性检验与氢原子逆 DFT 实验室'
                : '03 · Interactive Lab 1 · Path-Integral Integrability & H-Atom Inverse DFT'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '为何必须对能量密度求泛函导数（可积性）以及精确 −1/r 渐近行为（Eqs. 1–4, 7）'
                : 'Why Differentiating an Energy Functional Enforces Integrability & Exact −1/r Asymptotics'}
            </h2>
          </div>

          <GlassButton size="sm" icon={<RotateCcw />} onClick={handleReset}>
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Panel A: Path-integral integrability */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'A. 密度空间路径积分可积性实时检验（p. 2）' : 'A. Live Path-Integral Integrability Auditor (p. 2)'}
              </h3>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold ${
                  intAudit.isIntegrable
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                {intAudit.isIntegrable
                  ? zh
                    ? '可积 · 路径无关'
                    : 'Integrable (Path-Independent)'
                  : zh
                    ? '不可积 · 路径冲突'
                    : 'Non-Integrable (Path-Dependent)'}
              </span>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '沿两条不同路径从 0 积到目标自旋密度 (ρ↑, ρ↓) 计算 ∫₀¹ Σ_σ v_xc^σ(ρ_t) ρ̇_t^σ dt。当 v_xc 来自 e_xc 的导数时（本文方案），两条路径严格一致；若如早期工作 [6,7] 脱离能量泛函直接拟合 v_xc（开启非保守旋度扰动 λ），不同路径将算出矛盾的能量。'
                : 'Integrates ∫₀¹ Σ_σ v_xc^σ(ρ_t) ρ̇_t^σ dt along two distinct density paths from 0 to (ρ↑, ρ↓). Functional derivatives of e_xc give path-independent energy; toggling a non-conservative curl term λ (mimicking potential-only fits without E_xc [6,7]) breaks integrability.'}
            </p>

            <svg
              viewBox="0 0 360 176"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label="Density-space line integration paths A and B"
            >
              <line x1={44} y1={152} x2={330} y2={152} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={44} y1={20} x2={44} y2={152} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <text x={188} y={169} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                ρ↑
              </text>
              <text x={18} y={88} textAnchor="middle" transform="rotate(-90 18 88)" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                ρ↓
              </text>

              <path d={pathSvg.dA} fill="none" stroke="#2563eb" strokeWidth="2.2" />
              <path d={pathSvg.dB} fill="none" stroke="#e11d48" strokeWidth="2.2" strokeDasharray="5 3" />
              <circle cx={44} cy={152} r={4} fill={isDark ? '#cbd5e1' : '#334155'} />
              <circle cx={pathSvg.endX} cy={pathSvg.endY} r={5} fill="#059669" />

              <text x={54} y={32} fill="#2563eb" fontSize="10" fontFamily="var(--font-mono)">
                Path A (linear): {intAudit.energyPathA.toFixed(5)}
              </text>
              <text x={54} y={46} fill="#e11d48" fontSize="10" fontFamily="var(--font-mono)">
                Path B (skewed): {intAudit.energyPathB.toFixed(5)}
              </text>
            </svg>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
              <div>
                <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                  {intAudit.pathDiscrepancy.toExponential(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  |E_A − E_B|
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                  {intAudit.functionalDerivResidual.toExponential(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? 'GGA 欧拉–拉格朗日残差' : 'GGA Euler–Lagrange err'}
                </div>
              </div>
              <div>
                <div className="font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                  {activeCurl.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? '非保守旋度 λ' : 'Curl term λ'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <RangeSlider
                label={`ρ↑ = ${rhoUp.toFixed(2)} a₀⁻³`}
                value={rhoUp}
                onChange={setRhoUp}
                min={0.15}
                max={0.95}
                step={0.05}
                size="sm"
                showValue={false}
                color="#2563eb"
              />
              <RangeSlider
                label={`ρ↓ = ${rhoDown.toFixed(2)} a₀⁻³`}
                value={rhoDown}
                onChange={setRhoDown}
                min={0.10}
                max={0.95}
                step={0.05}
                size="sm"
                showValue={false}
                color="#059669"
              />
            </div>

            <RangeSlider
              label={`${zh ? '路径 B 弯曲偏度 α' : 'Path B skew α'} = ${pathSkewAlpha.toFixed(2)}`}
              value={pathSkewAlpha}
              onChange={setPathSkewAlpha}
              min={0.1}
              max={0.85}
              step={0.05}
              size="sm"
              showValue={false}
              color="#e11d48"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Switch
                checked={breakIntegrability}
                onChange={setBreakIntegrability}
                label={zh ? '模拟无 E_xc 约束的非保守势能（λ ≠ 0）' : 'Inject non-conservative curl (no E_xc)'}
                size="sm"
                color="#e11d48"
              />
              {breakIntegrability && (
                <div className="w-full">
                  <RangeSlider
                    label={`${zh ? '非保守扰动强度 λ' : 'Non-conservative curl λ'} = ${curlStrength.toFixed(1)}`}
                    value={curlStrength}
                    onChange={setCurlStrength}
                    min={0.2}
                    max={4.0}
                    step={0.2}
                    size="sm"
                    showValue={false}
                    color="#e11d48"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Panel B: Exact 1-electron H-atom inverse DFT + Eq. (7) */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'B. 氢原子精确逆 DFT 势能 −v_H(r) 与 Eq. (7) 损失拆解' : 'B. H-Atom Exact Inverse DFT (−v_H) & Eq. (7) Loss'}
              </h3>
              <Switch
                checked={zoomTail}
                onChange={setZoomTail}
                label={zh ? '放大 −1/r 远场尾部' : 'Zoom −1/r tail'}
                size="sm"
                color="#2563eb"
              />
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '单电子氢原子精确基态 ρ(r)=e⁻²ʳ/π 解析满足 Eq. (4)：E_xc = −E_H = −5/16 Ha，精确逆 DFT 势能 v_xc(r) = −v_H(r) 在远场呈现严格 −1/r 衰减；而 PW92/PBE 局域或半局域泛函随密度呈指数过快衰减。'
                : 'For the 1-electron H atom (ρ = e⁻²ʳ/π), Eq. (4) yields E_xc^exact = −E_H = −5/16 Ha and inverse DFT gives v_xc^exact(r) = −v_H(r) ~ −1/r asymptotically, whereas PW92 and PBE decay exponentially.'}
            </p>

            <svg
              viewBox="0 0 385 184"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label="Hydrogen atom radial v_xc potential comparison"
            >
              {(zoomTail ? [0, -0.2, -0.4] : [0, -0.3, -0.6, -0.9]).map((vTick) => {
                const y = hPlot.yMap(vTick)
                return (
                  <g key={vTick}>
                    <line x1={46} y1={y} x2={366} y2={y} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                    <text x={41} y={y + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="8.5" fontFamily="var(--font-mono)">
                      {vTick.toFixed(1)}
                    </text>
                  </g>
                )
              })}
              {[2, 4, 6, 8, 10]
                .filter((r) => r >= hPlot.rMin)
                .map((r) => {
                  const x = hPlot.xMap(r)
                  return (
                    <g key={r}>
                      <line x1={x} y1={18} x2={x} y2={162} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={x} y={176} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                        {r} a₀
                      </text>
                    </g>
                  )
                })}
              <line x1={46} y1={162} x2={366} y2={162} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={46} y1={18} x2={46} y2={162} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <text x={14} y={92} textAnchor="middle" transform="rotate(-90 14 92)" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10">
                v_xc(r) (Ha)
              </text>

              <path d={hPlot.dExact} fill="none" stroke={isDark ? '#f8fafc' : '#0f172a'} strokeWidth="2.3" />
              <path d={hPlot.dPw92} fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="4 3" />
              <path d={hPlot.dPbe} fill="none" stroke="#2563eb" strokeWidth="1.8" />
              <path d={hPlot.dNn} fill="none" stroke="#e11d48" strokeWidth="1.9" strokeDasharray="6 2" />

              <text x={360} y={32} textAnchor="end" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="9.5" fontFamily="var(--font-mono)">
                Exact −v_H (−1/r tail)
              </text>
              <text x={360} y={45} textAnchor="end" fill="#2563eb" fontSize="9.5" fontFamily="var(--font-mono)">
                PBE ·· PW92 (dashed)
              </text>
              <text x={360} y={58} textAnchor="end" fill="#e11d48" fontSize="9.5" fontFamily="var(--font-mono)">
                Eq. (6) NNGGA demo (G={nnGMod.toFixed(2)})
              </text>
            </svg>

            <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
              <div>
                <div className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">
                  {hSummary.exactExcFromEq4.toFixed(4)}
                </div>
                <div className="text-[10px] text-slate-500">Exact E_xc (Ha)</div>
              </div>
              <div>
                <div className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">
                  {hSummary.pbeExc.toFixed(4)}
                </div>
                <div className="text-[10px] text-slate-500">PBE E_xc</div>
              </div>
              <div>
                <div className="font-mono-tech text-xs font-bold text-blue-700 dark:text-blue-300">
                  {hSummary.eq7EnergyTermNnGga.toExponential(2)}
                </div>
                <div className="text-[10px] text-slate-500">c·(ΔE_xc)²</div>
              </div>
              <div>
                <div className="font-mono-tech text-xs font-bold text-rose-700 dark:text-rose-300">
                  {hSummary.eq7PotentialTermNnGga.toExponential(2)}
                </div>
                <div className="text-[10px] text-slate-500">(∫ρ Δv_xc)²</div>
              </div>
            </div>

            <RangeSlider
              label={`${zh ? 'Eq. (7) 能量权重超参 c' : 'Eq. (7) energy loss weight c'} = ${lossWeightC.toFixed(2)}`}
              value={lossWeightC}
              onChange={setLossWeightC}
              min={0.1}
              max={5.0}
              step={0.1}
              size="sm"
              showValue={false}
              color="#2563eb"
            />

            <RangeSlider
              label={`${zh ? '示教神经修正幅值 G' : 'Illustrative NN residual G'} = ${nnGMod.toFixed(2)} (E_xc^NN = ${hSummary.nnGgaExc.toFixed(4)} Ha)`}
              value={nnGMod}
              onChange={setNnGMod}
              min={-0.3}
              max={0.3}
              step={0.02}
              size="sm"
              showValue={false}
              color="#e11d48"
            />

            <MathFormula
              display
              tex={String.raw`\mathcal{L}_{\mathrm{H}} = c\left(E_{\mathrm{xc}}^{\mathrm{exact}} - E_{\mathrm{xc}}^{\mathrm{NN}}\right)^2 + \left(\int 4\pi r^2 \rho^{\uparrow}(r)\left[v_{\mathrm{xc}}^{\uparrow,\mathrm{exact}}(r) - v_{\mathrm{xc}}^{\uparrow,\mathrm{NN}}(r)\right] dr\right)^2`}
            />
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
