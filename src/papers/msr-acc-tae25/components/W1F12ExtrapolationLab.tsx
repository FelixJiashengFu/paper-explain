import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { W1F12_PROTOCOL_COMPONENTS } from '../data/tae25Data'
import {
  W1F12_ALPHA,
  computeW1F12Breakdown,
  evaluateCbsCurve,
  kcalToHartree,
} from '../engine/tae25Engine'

type PresetKey = 'organic' | 'n-rich' | 'al-si' | 'two-elec'

const PRESETS: Record<
  PresetKey,
  {
    label: Record<Lang, string>
    hfTz: number
    hfGap: number
    ccsdTz: number
    ccsdGap: number
    tTz: number
    tGap: number
    cvTotal: number
  }
> = {
  organic: {
    label: { zh: '典型有机 (C 骨架)', en: 'Organic (C-rich)' },
    hfTz: 615.0,
    hfGap: 1.8,
    ccsdTz: 214.0,
    ccsdGap: 12.5,
    tTz: 16.5,
    tGap: 2.1,
    cvTotal: 3.4,
  },
  'n-rich': {
    label: { zh: '富氮高相关', en: 'N-rich High Corr' },
    hfTz: 245.0,
    hfGap: 2.6,
    ccsdTz: 332.0,
    ccsdGap: 18.0,
    tTz: 29.8,
    tGap: 3.6,
    cvTotal: 2.9,
  },
  'al-si': {
    label: { zh: '含 Al/Si 负 ΔCV', en: 'Al/Si Negative ΔCV' },
    hfTz: 280.0,
    hfGap: 1.4,
    ccsdTz: 128.0,
    ccsdGap: 8.5,
    tTz: 9.2,
    tGap: 1.3,
    cvTotal: -2.8,
  },
  'two-elec': {
    label: { zh: '2 价电子 (LiNa 极限)', en: '2e⁻ Limit (LiNa)' },
    hfTz: 2.1,
    hfGap: 0.15,
    ccsdTz: 17.5,
    ccsdGap: 1.1,
    tTz: 0.0,
    tGap: 0.0,
    cvTotal: 0.5,
  },
}

export function W1F12ExtrapolationLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [preset, setPreset] = useState<PresetKey>('organic')
  const [hfTz, setHfTz] = useState(PRESETS.organic.hfTz)
  const [hfGap, setHfGap] = useState(PRESETS.organic.hfGap)
  const [ccsdTz, setCcsdTz] = useState(PRESETS.organic.ccsdTz)
  const [ccsdGap, setCcsdGap] = useState(PRESETS.organic.ccsdGap)
  const [tTz, setTTz] = useState(PRESETS.organic.tTz)
  const [tGap, setTGap] = useState(PRESETS.organic.tGap)
  const [cvTotal, setCvTotal] = useState(PRESETS.organic.cvTotal)
  const [useHartree, setUseHartree] = useState(false)

  const applyPreset = (key: PresetKey) => {
    setPreset(key)
    const p = PRESETS[key]
    setHfTz(p.hfTz)
    setHfGap(p.hfGap)
    setCcsdTz(p.ccsdTz)
    setCcsdGap(p.ccsdGap)
    setTTz(p.tTz)
    setTGap(p.tGap)
    setCvTotal(p.cvTotal)
  }

  const breakdown = useMemo(
    () =>
      computeW1F12Breakdown({
        hfDz: hfTz - hfGap,
        hfTz,
        ccsdDz: ccsdTz - ccsdGap,
        ccsdTz,
        triplesDz: tTz - tGap,
        triplesTz: tTz,
        cvCcsd: cvTotal * 0.85,
        cvTriples: cvTotal * 0.15,
      }),
    [hfTz, hfGap, ccsdTz, ccsdGap, tTz, tGap, cvTotal],
  )

  const fmtEnergy = (kcal: number) =>
    useHartree ? `${kcalToHartree(kcal).toFixed(5)} Eₕ` : `${kcal.toFixed(2)} kcal/mol`

  // Normalized CBS remainder curves (E(L) - E_inf) / (E(2) - E_inf) = (2/L)^alpha for L in [2, 6]
  const lSamples = useMemo(() => Array.from({ length: 49 }, (_, i) => 2 + (i / 48) * 4), [])
  const makeDecayPath = (alpha: number) =>
    'M ' +
    lSamples
      .map((L) => {
        const x = 48 + ((L - 2) / 4) * 290
        const frac = Math.pow(2 / L, alpha) // 1 at L=2, decays toward 0 at L->inf
        const y = 148 - frac * 118
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' L ')

  const hfDecayPath = useMemo(() => makeDecayPath(W1F12_ALPHA.hf), [lSamples])
  const ccsdDecayPath = useMemo(() => makeDecayPath(W1F12_ALPHA.ccsd), [lSamples])
  const triplesDecayPath = useMemo(() => makeDecayPath(W1F12_ALPHA.triples), [lSamples])

  // Check where L=3 sits on the normalized remainder curve
  const l3X = 48 + ((3 - 2) / 4) * 290
  const l3Points = [
    { label: 'HF (α=5)', alpha: W1F12_ALPHA.hf, color: '#2563eb' },
    { label: 'ΔCCSD-F12b (α=3.67)', alpha: W1F12_ALPHA.ccsd, color: '#e11d48' },
    { label: 'Δ(T) (α=3.22)', alpha: W1F12_ALPHA.triples, color: '#d97706' },
  ]

  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-2 text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="tae25-w1f12-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '03 · 交互实验室 1 · W1-F12 组合波函数协议与 CBS 外推' : '03 · Interactive Lab 1 · W1-F12 Composite Protocol & CBS Extrapolation'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? 'HF、ΔCCSD-F12b、Δ(T) 分幂次两点外推 + 芯–价关联叠加（Fig. 4c/d）'
                : 'Separate-Exponent Two-Point CBS Extrapolation + Core-Valence Term (Fig. 4c/d)'}
            </h2>
          </div>

          <GlassButton size="sm" icon={<RotateCcw />} onClick={() => applyPreset('organic')}>
            {zh ? '重置默认' : 'Reset'}
          </GlassButton>
        </div>

        {/* Equations row */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '1. W1-F12 非相对论全电子 CCSD(T)/CBS 能量分解（p. 4–5）' : '1. W1-F12 Nonrelativistic All-Electron CCSD(T)/CBS Sum (p. 4–5)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`\mathrm{TAE}_{\mathrm{W1\text{-}F12}} = E_{\mathrm{HF+CABS}}^{\infty}(\alpha=5) + \Delta\mathrm{CCSD\text{-}F12b}^{\infty}(\alpha=3.67) + \Delta(\mathrm{T})^{\infty}(\alpha=3.22) + \Delta_{\mathrm{CV}}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '全部计算基于 B3LYP-D3(BJ)/def2-TZVPP 平衡几何在 Molpro 2024.1 中执行。价层 HF+CABS 与 CCSD-F12b(3C(FIX)/OptRI) 采用 cc-pV{D,T}Z-F12 基组；Δ(T) 沿用 W1w 的 jul-cc-pV({D,T}+d)Z；内壳层 ΔCV 由 cc-pwCVTZ（其中 (T) 去掉 f 函数）单独补齐。'
                : 'Evaluated in Molpro 2024.1 on B3LYP-D3(BJ)/def2-TZVPP geometries: valence HF+CABS and CCSD-F12b(3C(FIX)/OptRI) use cc-pV{D,T}Z-F12; valence Δ(T) uses jul-cc-pV({D,T}+d)Z; inner-shell ΔCV uses cc-pwCVTZ (and cc-pwCVTZ without f for (T)).'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '2. 两点逆幂外推公式（L = 2 → 3 → ∞）' : '2. Two-Point Inverse-Power CBS Extrapolation (L = 2 → 3 → ∞)'}
            </h3>
            <MathFormula
              display
              tex={String.raw`E(L) = E_{\infty} + \frac{A}{L^{\alpha}} \;\Longrightarrow\; E_{\infty} = E(3) + \frac{E(3) - E(2)}{(3/2)^{\alpha} - 1}`}
            />
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '指数 α 越大代表显式相关 F12 / 单行列式能量随角动量基数 L 收敛越快：HF 在 TZ 处只剩约 13.2% 的 DZ→∞ 剩余基组误差，而标准 Δ(T) 仍余 27.1%。'
                : 'Higher α reflects faster basis-set convergence: at L = 3 (TZ), HF retains only 13.2% of its DZ residual basis error, whereas standard Δ(T) still retains 27.1%.'}
            </p>
          </div>
        </div>

        {/* Interactive Calculator + SVG */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="max-w-full overflow-x-auto pb-0.5">
              <GlassTabs<PresetKey>
                aria-label="W1-F12 molecule regime presets"
                size="sm"
                value={preset}
                onValueChange={applyPreset}
                options={(Object.keys(PRESETS) as PresetKey[]).map((k) => ({
                  value: k,
                  label: PRESETS[k].label[lang],
                }))}
              />
            </div>

            <Switch
              checked={useHartree}
              onChange={setUseHartree}
              size="sm"
              label={zh ? '以 Hartree 显示 (Table 1)' : 'Show in Hartree (Table 1)'}
              description={zh ? '1 Eₕ = 627.51 kcal/mol' : '1 Eₕ = 627.51 kcal/mol'}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Controls */}
            <div className="flex flex-col gap-3 lg:col-span-6">
              <RangeSlider
                label={`HF+CABS (L=3 TZ) = ${hfTz.toFixed(1)} kcal/mol · Δ(TZ−DZ) = ${hfGap.toFixed(2)}`}
                value={hfTz}
                onChange={setHfTz}
                min={1.3}
                max={1238}
                step={0.5}
                showValue={false}
                size="sm"
                color="#2563eb"
              />
              <RangeSlider
                label={`HF+CABS TZ−DZ ${zh ? '基组增益' : 'basis gain'} = ${hfGap.toFixed(2)} kcal/mol (+${breakdown.hf.cbsCorrection.toFixed(3)} CBS)`}
                value={hfGap}
                onChange={setHfGap}
                min={0}
                max={12}
                step={0.05}
                showValue={false}
                size="sm"
                color="#3b82f6"
              />
              <RangeSlider
                label={`ΔCCSD-F12b (L=3 TZ) = ${ccsdTz.toFixed(1)} kcal/mol · CBS = ${breakdown.ccsd.eInf.toFixed(2)}`}
                value={ccsdTz}
                onChange={setCcsdTz}
                min={15}
                max={355}
                step={0.5}
                showValue={false}
                size="sm"
                color="#e11d48"
              />
              <RangeSlider
                label={`ΔCCSD-F12b TZ−DZ ${zh ? '基组增益' : 'basis gain'} = ${ccsdGap.toFixed(2)} kcal/mol (+${breakdown.ccsd.cbsCorrection.toFixed(2)} CBS)`}
                value={ccsdGap}
                onChange={setCcsdGap}
                min={0}
                max={30}
                step={0.1}
                showValue={false}
                size="sm"
                color="#f43f5e"
              />
              <RangeSlider
                label={`Δ(T) (L=3 jul-TZ+d) = ${tTz.toFixed(1)} kcal/mol · CBS = ${breakdown.triples.eInf.toFixed(2)}`}
                value={tTz}
                onChange={setTTz}
                min={0}
                max={35}
                step={0.1}
                showValue={false}
                size="sm"
                color="#d97706"
              />
              <RangeSlider
                label={`Δ(T) TZ−DZ ${zh ? '基组增益' : 'basis gain'} = ${tGap.toFixed(2)} kcal/mol (+${breakdown.triples.cbsCorrection.toFixed(2)} CBS)`}
                value={tGap}
                onChange={setTGap}
                min={0}
                max={6}
                step={0.05}
                showValue={false}
                size="sm"
                color="#f59e0b"
              />
              <RangeSlider
                label={`ΔCV (cc-pwCVTZ) = ${cvTotal >= 0 ? '+' : ''}${cvTotal.toFixed(2)} kcal/mol (${zh ? 'Fig. 4c: −4.2 ~ +7.9' : 'Fig. 4c: −4.2 to +7.9'})`}
                value={cvTotal}
                onChange={setCvTotal}
                min={-4.2}
                max={7.9}
                step={0.1}
                showValue={false}
                size="sm"
                color="#059669"
              />
            </div>

            {/* Output & Basis Convergence SVG */}
            <div className="flex flex-col gap-3 lg:col-span-6">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {zh ? '全电子 W1-F12 总 TAE' : 'All-Electron TAE @ W1-F12'}
                  </div>
                  <div className="mt-1 font-mono-tech text-lg font-bold text-slate-950 dark:text-white">
                    {fmtEnergy(breakdown.taeAllElectronW1F12)}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                    {zh ? '数据集范围：20.1 – 1560 kcal/mol' : 'Dataset span: 20.1 – 1560 kcal/mol'}
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-3 ${
                    breakdown.passesMrThreshold
                      ? 'border-emerald-600/25 bg-emerald-500/10 dark:border-emerald-400/25'
                      : 'border-rose-600/30 bg-rose-500/10 dark:border-rose-400/30'
                  }`}
                >
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                    {zh ? '等价 %TAE[(T)]（价层 CBS）' : 'Valence %TAE[(T)]@CBS'}
                  </div>
                  <div
                    className={`mt-1 font-mono-tech text-lg font-bold ${
                      breakdown.passesMrThreshold
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {breakdown.percentTaeT.toFixed(2)}%{' '}
                    <span className="text-xs">
                      ({breakdown.passesMrThreshold ? '≤ 6% PASS' : '> 6% EXCLUDED'})
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                    tae:frac[(T)] = {breakdown.taeFractionT.toFixed(4)}
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 385 178"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                role="img"
                aria-label={zh ? '两点 CBS 外推收敛指数曲线' : 'Two-point CBS extrapolation convergence curves'}
              >
                {[2, 3, 4, 5, 6].map((L) => {
                  const x = 48 + ((L - 2) / 4) * 290
                  return (
                    <g key={L}>
                      <line x1={x} y1={18} x2={x} y2={148} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                      <text x={x} y={163} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                        L={L}{L === 2 ? ' (DZ)' : L === 3 ? ' (TZ)' : ''}
                      </text>
                    </g>
                  )
                })}
                <line x1={48} y1={148} x2={346} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <line x1={48} y1={18} x2={48} y2={148} stroke={isDark ? '#64748b' : '#94a3b8'} />
                <text x={15} y={84} textAnchor="middle" transform="rotate(-90 15 84)" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5">
                  |E(L)−E∞| / |E(2)−E∞|
                </text>

                <path d={triplesDecayPath} fill="none" stroke="#d97706" strokeWidth="2" />
                <path d={ccsdDecayPath} fill="none" stroke="#e11d48" strokeWidth="2" />
                <path d={hfDecayPath} fill="none" stroke="#2563eb" strokeWidth="2" />

                {l3Points.map((pt) => {
                  const frac3 = evaluateCbsCurve(0, Math.pow(2, pt.alpha), pt.alpha, 3)
                  const cy = 148 - frac3 * 118
                  return (
                    <circle key={pt.label} cx={l3X} cy={cy} r={4} fill={pt.color} stroke={isDark ? '#0f172a' : '#ffffff'} strokeWidth={1.5} />
                  )
                })}

                <text x={342} y={30} textAnchor="end" fill="#2563eb" fontSize="9.5" fontFamily="var(--font-mono)">
                  HF α=5.00 (L=3 rem: {(Math.pow(2 / 3, 5) * 100).toFixed(1)}%)
                </text>
                <text x={342} y={44} textAnchor="end" fill="#e11d48" fontSize="9.5" fontFamily="var(--font-mono)">
                  ΔCCSD α=3.67 (L=3 rem: {(Math.pow(2 / 3, 3.67) * 100).toFixed(1)}%)
                </text>
                <text x={342} y={58} textAnchor="end" fill="#d97706" fontSize="9.5" fontFamily="var(--font-mono)">
                  Δ(T) α=3.22 (L=3 rem: {(Math.pow(2 / 3, 3.22) * 100).toFixed(1)}%)
                </text>
              </svg>

              {/* Breakdown summary bar */}
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 font-mono-tech text-[11px] dark:border-white/10 dark:bg-white/[0.03]">
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  <div>
                    <span className="text-slate-500">HF∞:</span>{' '}
                    <strong className="text-blue-700 dark:text-blue-300">{fmtEnergy(breakdown.hf.eInf)}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">ΔCCSD∞:</span>{' '}
                    <strong className="text-rose-700 dark:text-rose-300">{fmtEnergy(breakdown.ccsd.eInf)}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Δ(T)∞:</span>{' '}
                    <strong className="text-amber-700 dark:text-amber-300">{fmtEnergy(breakdown.triples.eInf)}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">ΔCV:</span>{' '}
                    <strong className="text-emerald-700 dark:text-emerald-300">{fmtEnergy(breakdown.cvTotal)}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Component Table from p. 4-5 & Fig. 4c (p. 8) */}
        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? 'W1-F12 各能量成分规格与 Fig. 4c 全集真实分布区间（p. 4–5, 8）' : 'W1-F12 Component Specifications & Fig. 4c Observed Ranges (p. 4–5, 8)'}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[740px] text-xs">
            <thead className="bg-white/60 dark:bg-white/[0.04]">
              <tr>
                <th className={thCls}>{zh ? '成分' : 'Component'}</th>
                <th className={thCls}>{zh ? '基组 / 方法' : 'Basis / Ansatz'}</th>
                <th className={thCls}>{zh ? '外推指数 α' : 'Exponent α'}</th>
                <th className={thCls}>{zh ? 'TAE25 实测范围 (kcal/mol)' : 'Observed Span (kcal/mol)'}</th>
                <th className={thCls}>{zh ? '化学主导规律（正文 p. 8）' : 'Chemical Trends (p. 8)'}</th>
              </tr>
            </thead>
            <tbody>
              {W1F12_PROTOCOL_COMPONENTS.map((row) => (
                <tr key={row.id} className="border-t border-black/8 dark:border-white/10">
                  <td className={`${tdCls} font-mono-tech font-bold`}>{row.label}</td>
                  <td className={`${tdCls} font-mono-tech text-[11px]`}>
                    {row.basisLow} {row.alpha !== null ? `→ ${row.basisHigh}` : ''}
                    <div className="font-sans text-[11px] text-slate-500 dark:text-slate-400">{row.ansatzNote[lang]}</div>
                  </td>
                  <td className={`${tdCls} font-mono-tech`}>
                    {row.alpha !== null ? row.alpha.toFixed(2) : (zh ? '单点（无外推）' : 'Single-pt')}
                  </td>
                  <td className={`${tdCls} font-mono-tech whitespace-nowrap`}>
                    {row.rangeKcal[0].toFixed(1)} .. {row.rangeKcal[1] > 0 ? `+${row.rangeKcal[1].toFixed(1)}` : row.rangeKcal[1].toFixed(1)}
                  </td>
                  <td className={tdCls}>{row.physicsNote[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}
