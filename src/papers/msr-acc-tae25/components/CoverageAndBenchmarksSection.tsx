import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  DATASET_COMPARISON_TABLE,
  DISTRIBUTION_STATS,
  EVALUATED_FUNCTIONALS_LIST,
  FIG6_GAUSSIAN_FITS,
  PERIOD1_3_ELEMENTS,
  W417_MISSING_MOLECULES,
} from '../data/tae25Data'
import { gaussianPdf, gaussianRmsd, withinErrorBandProbability } from '../engine/tae25Engine'

type SectionTab = 'elements' | 'datasets' | 'dft-errors'

export function CoverageAndBenchmarksSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [activeTab, setActiveTab] = useState<SectionTab>('elements')
  const [selectedSymbol, setSelectedSymbol] = useState<string>('Si')

  const selectedEl = PERIOD1_3_ELEMENTS.find((e) => e.symbol === selectedSymbol) ?? PERIOD1_3_ELEMENTS[0]

  // Fig. 6 Gaussian error curves over [-30, +15] kcal/mol
  const xGrid = useMemo(() => Array.from({ length: 91 }, (_, i) => -30 + i * 0.5), [])
  const gaussianCurves = useMemo(() => {
    const maxPdf = gaussianPdf(1.5, 1.5, 2.8) // peak of narrowest curve (~0.1425)
    return FIG6_GAUSSIAN_FITS.map((fit) => {
      const pts = xGrid.map((x) => {
        const px = 44 + ((x + 30) / 45) * 320
        const py = 152 - (gaussianPdf(x, fit.mu, fit.sigma) / maxPdf) * 122
        return `${px.toFixed(1)},${py.toFixed(1)}`
      })
      return {
        ...fit,
        path: `M ${pts.join(' L ')}`,
        chemAccPct: withinErrorBandProbability(fit.mu, fit.sigma, 1.0) * 100,
        rmsd: gaussianRmsd(fit.mu, fit.sigma),
      }
    })
  }, [xGrid])

  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-2 text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="tae25-coverage" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '05 · 化学空间覆盖、基准横向对比与 DFT 误差分布' : '05 · Chemical Space Coverage, Dataset Comparison & DFT Error Profiles'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? 'H–Ar 元素版图、28.7 万非氢键分布与 Fig. 6 泛函系统误差解析'
                : 'H–Ar Element Matrix, 287k Heavy-Bond Coverage & Fig. 6 DFT Gaussian Error Fits'}
            </h2>
          </div>

          <div className="max-w-full overflow-x-auto pb-0.5">
            <GlassTabs<SectionTab>
              aria-label="Coverage and benchmark tabs"
              size="sm"
              value={activeTab}
              onValueChange={setActiveTab}
              options={[
                { value: 'elements', label: zh ? '元素与结构分布 (Fig. 2)' : 'Elements & Shapes (Fig. 2)' },
                { value: 'datasets', label: zh ? '对比 W4-17 / QM9 / VQM24' : 'vs W4-17 / QM9 / VQM24' },
                { value: 'dft-errors', label: zh ? 'Fig. 6 泛函误差与 Skala 联动' : 'Fig. 6 DFT Errors & Skala' },
              ]}
            />
          </div>
        </div>

        {/* Tab 1: Elements & structural distributions */}
        {activeTab === 'elements' && (
          <div className="mt-5 flex flex-col gap-5">
            {/* Compact Period 1-3 Grid */}
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '前 3 周期（H–Ar）准入元素、最高价态规则与出现频次排序（点击元素查看详情）' : 'Period 1–3 (H–Ar) Inclusion, Max Valency & Frequency Rank (Click any element)'}
                </h3>
                <span className="font-mono-tech text-[11px] text-slate-500">
                  {zh ? '15 入选 + 3 惰性气体剔除' : '15 included + 3 noble gases excluded'}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
                {PERIOD1_3_ELEMENTS.map((el) => {
                  const isSel = el.symbol === selectedSymbol
                  return (
                    <button
                      key={el.symbol}
                      type="button"
                      onClick={() => setSelectedSymbol(el.symbol)}
                      className={`rounded-xl border p-2 text-left transition ${
                        !el.included
                          ? 'border-dashed border-slate-400/40 bg-slate-500/10 opacity-65'
                          : isSel
                            ? 'border-blue-600 bg-blue-500/15 ring-2 ring-blue-500/30 dark:border-blue-400'
                            : 'border-black/8 bg-white/75 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between">
                        <span className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">
                          {el.symbol}
                        </span>
                        <span className="font-mono-tech text-[10px] text-slate-500">Z={el.z}</span>
                      </div>
                      <div className="mt-1 font-mono-tech text-[10px] text-slate-600 dark:text-slate-300">
                        {el.included
                          ? `val≤${el.literalPaperMaxValency}${el.rankOrderNote ? ` · #${el.rankOrderNote}` : ''}`
                          : zh
                            ? '剔除'
                            : 'Excl.'}
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-3 rounded-xl border border-black/8 bg-white/70 p-3 text-xs dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech font-bold text-slate-950 dark:text-white">
                    {selectedEl.symbol} (Z={selectedEl.z}, Period {selectedEl.period}, {selectedEl.groupBlock}-block)
                  </span>
                  <span className="font-mono-tech text-[11px] text-blue-700 dark:text-blue-300">
                    {selectedEl.included
                      ? `${zh ? '最高允许价态' : 'Max valency'}: ${selectedEl.literalPaperMaxValency}`
                      : zh
                        ? '惰性气体不纳入图生成'
                        : 'Rare gas excluded'}
                  </span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{selectedEl.paperRuleNote[lang]}</p>
                <p className="mt-1 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  {zh ? '非氢元素频次总序（p. 5）：' : 'Heavy-element frequency order (p. 5): '}
                  C &gt; N ≈ Si &gt; B ≈ P &gt; S ≈ Al &gt; O &gt; Be &gt; Mg &gt; Li &gt; Na &gt; F &gt; Cl · ({zh ? 'H 出现于 97.6% 分子' : 'H in 97.6% of molecules'})
                </p>
              </div>
            </div>

            {/* 3 Distribution Summary Bars */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-xs font-semibold text-slate-950 dark:text-white">
                  {zh ? '有机 vs 无机均衡配比（p. 5）' : 'Organic vs Inorganic Balance (p. 5)'}
                </div>
                <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className="bg-blue-600" style={{ width: `${DISTRIBUTION_STATS.organicPct}%` }} />
                  <div className="bg-emerald-600" style={{ width: `${DISTRIBUTION_STATS.inorganicPct}%` }} />
                </div>
                <div className="mt-2 flex justify-between font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                  <span>{zh ? `有机 (≥1 C): ${DISTRIBUTION_STATS.organicPct}%` : `Organic (≥1 C): ${DISTRIBUTION_STATS.organicPct}%`}</span>
                  <span>{zh ? `无机: ${DISTRIBUTION_STATS.inorganicPct}%` : `Inorganic: ${DISTRIBUTION_STATS.inorganicPct}%`}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-xs font-semibold text-slate-950 dark:text-white">
                  {zh ? '第二 / 第三周期混杂占比（p. 5）' : 'Period 2 / Period 3 Composition (p. 5)'}
                </div>
                <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className="bg-violet-600" style={{ width: `${DISTRIBUTION_STATS.mixedPeriod23Pct}%` }} />
                  <div className="bg-amber-500" style={{ width: `${DISTRIBUTION_STATS.purePeriod2Pct}%` }} />
                  <div className="bg-cyan-500" style={{ width: `${DISTRIBUTION_STATS.purePeriod3Pct}%` }} />
                </div>
                <div className="mt-2 font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                  ~75% {zh ? '二三混合' : 'mixed'} · 17% {zh ? '纯2周期' : '2nd'} · ~8% {zh ? '纯3周期' : '3rd'}
                </div>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-xs font-semibold text-slate-950 dark:text-white">
                  {zh ? '三维几何形状分布（Fig. 2c）' : '3D Molecular Shape Distribution (Fig. 2c)'}
                </div>
                <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className="bg-rose-500" style={{ width: '0.6%' }} />
                  <div className="bg-amber-500" style={{ width: '15.2%' }} />
                  <div className="bg-blue-600" style={{ width: '84.2%' }} />
                </div>
                <div className="mt-2 font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                  0.6% linear · 15.2% planar · 84.3% 3D blob
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Dataset comparisons & W4-17 missing 5 */}
        {activeTab === 'datasets' && (
          <div className="mt-5 flex flex-col gap-5">
            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[780px] text-xs">
                <thead className="bg-white/60 dark:bg-white/[0.04]">
                  <tr>
                    <th className={thCls}>{zh ? '数据集' : 'Dataset'}</th>
                    <th className={thCls}>{zh ? '规模' : 'Size'}</th>
                    <th className={thCls}>{zh ? '参考理论级别' : 'Level of Theory'}</th>
                    <th className={thCls}>{zh ? '元素范围' : 'Elements'}</th>
                    <th className={thCls}>{zh ? '键对与局部环境覆盖（Fig. 3）' : 'Bond & Local Env Coverage (Fig. 3)'}</th>
                  </tr>
                </thead>
                <tbody>
                  {DATASET_COMPARISON_TABLE.map((row) => (
                    <tr
                      key={row.name}
                      className={`border-t border-black/8 dark:border-white/10 ${
                        row.name === 'MSR-ACC/TAE25' ? 'bg-blue-500/[0.06] dark:bg-blue-400/[0.08]' : ''
                      }`}
                    >
                      <td className={`${tdCls} font-mono-tech font-bold`}>{row.name}</td>
                      <td className={`${tdCls} font-mono-tech`}>{row.size}</td>
                      <td className={tdCls}>
                        <div className="font-mono-tech text-[11px] font-semibold">{row.method}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{row.scopeNote[lang]}</div>
                      </td>
                      <td className={`${tdCls} font-mono-tech text-[11px]`}>{row.elements}</td>
                      <td className={tdCls}>{row.bondEnvNote[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bond outlier callout + W4-17 overlap audit */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '28.7 万重原子化学键与局部环境定量检验（Fig. 3, p. 6–7）' : '287k Heavy Bonds & 1st-Neighbor Diversity Audit (Fig. 3, p. 6–7)'}
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>• {zh ? '一二周期全部重元素成键组合均已覆盖，仅 F–F 为 0 例（F₂ 因 %TAE[(T)] > 6% 剔除）' : 'Every row 1–2 heavy pair appears except F–F (0 instances, since F₂ exceeds %TAE[(T)] > 6%)'}</li>
                  <li>• {zh ? '单价端基稀缺对：H–H = 1（仅 H₂）、H–卤素 = 20、Cl–卤素 = 7' : 'Sparse monovalent pairs: H–H = 1 (H₂), H–halogen = 20, Cl–halogen = 7'}</li>
                  <li>• {zh ? '第一近邻唯一局部环境：多数重元素达 ~1,000 种（H 与卤素因氢多中心成键也达 ~100 种）' : 'Unique 1st-neighbor environments reach ~1,000 per heavy element (~100 even for H and halogens via 3c-2e bonding)'}</li>
                  <li>• {zh ? '仅限 HCNOF 子空间（~2k）时，TAE25 局部环境多样性仍达 GDB-9（~134k）的 2–3 倍' : 'Even restricted to HCNOF (~2k), TAE25 hosts 2–3× more local chemical environments than GDB-9 (~134k)'}</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '完备性验证：≤4 重原子单参考 W4-17 中仅缺 5 个分子（p. 7）' : 'Completeness Test: The Only 5 Missing ≤4-Heavy Closed-Shell SR W4-17 Species'}
                </h3>
                <div className="mt-2 space-y-2">
                  {W417_MISSING_MOLECULES.map((m) => (
                    <div key={m.formula} className="rounded-xl bg-black/[0.03] px-3 py-2 text-xs dark:bg-white/[0.03]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech font-bold text-slate-950 dark:text-white">{m.name[lang]}</span>
                        <span className="font-mono-tech text-[10px] font-semibold text-amber-700 dark:text-amber-300">{m.reasonCategory[lang]}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">{m.detail[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Fig. 6 Gaussian Error Distributions & Skala Bridge */}
        {activeTab === 'dft-errors' && (
          <div className="mt-5 flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* SVG Normal Fits */}
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Fig. 6 右栏复现 · def2-QZVP 误差高斯拟合与 ±1 kcal/mol 化学精度区' : 'Fig. 6 Inset Fits · Normal Error Distributions vs ±1 kcal/mol Band'}
                </h3>

                <svg
                  viewBox="0 0 385 182"
                  className="mt-3 w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                  role="img"
                  aria-label="Fig 6 Gaussian TAE error distributions"
                >
                  {/* +/- 1 kcal/mol chemical accuracy band */}
                  <rect
                    x={44 + ((-1 + 30) / 45) * 320}
                    y={18}
                    width={(2 / 45) * 320}
                    height={134}
                    fill={isDark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.20)'}
                  />
                  <line
                    x1={44 + (30 / 45) * 320}
                    y1={18}
                    x2={44 + (30 / 45) * 320}
                    y2={152}
                    stroke={isDark ? '#34d399' : '#059669'}
                    strokeDasharray="3 3"
                  />

                  {[-30, -20, -10, 0, 10].map((val) => {
                    const x = 44 + ((val + 30) / 45) * 320
                    return (
                      <g key={val}>
                        <line x1={x} y1={18} x2={x} y2={152} stroke={isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.07)'} />
                        <text x={x} y={166} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9.5" fontFamily="var(--font-mono)">
                          {val}
                        </text>
                      </g>
                    )
                  })}
                  <line x1={44} y1={152} x2={364} y2={152} stroke={isDark ? '#64748b' : '#94a3b8'} />
                  <text x={204} y={179} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5">
                    Error in TAE [kcal/mol] (DFT − W1-F12)
                  </text>

                  {gaussianCurves.map((c) => (
                    <path key={c.method} d={c.path} fill="none" stroke={c.color} strokeWidth="2.2" />
                  ))}
                </svg>
              </div>

              {/* Computed chemical accuracy cards */}
              <div className="flex flex-col gap-2.5 lg:col-span-5">
                {gaussianCurves.map((c) => (
                  <div key={c.method} className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">{c.method}</span>
                      <span className="font-mono-tech text-[11px] font-semibold" style={{ color: c.color }}>
                        μ = {c.mu > 0 ? `+${c.mu.toFixed(1)}` : c.mu.toFixed(1)}, σ = {c.sigma.toFixed(1)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                      <span>
                        P(|err| ≤ 1 kcal/mol): <strong>{c.chemAccPct.toFixed(1)}%</strong>
                      </span>
                      <span>·</span>
                      <span>
                        RMSD: <strong>{c.rmsd.toFixed(2)} kcal/mol</strong>
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{c.note[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Calibration chain & Skala bridge */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '数据集中包含的 DFT / 半经验基准方法（p. 4, 9）' : 'Electronic Structure Methods Included in MSR-ACC/TAE25'}
                </h3>
                <div className="mt-2 space-y-2">
                  {EVALUATED_FUNCTIONALS_LIST.map((f) => (
                    <div key={f.methods} className="rounded-xl bg-black/[0.03] px-3 py-2 text-xs dark:bg-white/[0.03]">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-white">{f.rung[lang]}</span>
                        <span className="font-mono-tech text-[10px] text-slate-500">{f.basisInfo[lang]}</span>
                      </div>
                      <div className="mt-0.5 font-mono-tech text-[11px] text-blue-700 dark:text-blue-300">{f.methods}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '精度溯源链与 Skala-1.1 实证联动（p. 2, 9）' : 'Accuracy Calibration Chain & Downstream Link to Skala-1.1'}
                </h3>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    <strong className="text-slate-950 dark:text-white">W1-F12 vs W4-11 (137 TAEs):</strong>{' '}
                    {zh
                      ? `MAD = ${DISTRIBUTION_STATS.w1f12VsW411Mad} / RMSD = ${DISTRIBUTION_STATS.w1f12VsW411Rmsd} kcal/mol；扣除 W4 中的后 CCSD(T) 项后降至 MAD = ${DISTRIBUTION_STATS.w1f12VsW411NoPostMad} / RMSD = ${DISTRIBUTION_STATS.w1f12VsW411NoPostRmsd} kcal/mol。`
                      : `MAD = ${DISTRIBUTION_STATS.w1f12VsW411Mad}, RMSD = ${DISTRIBUTION_STATS.w1f12VsW411Rmsd} kcal/mol; removing post-CCSD(T) terms lowers this to MAD = ${DISTRIBUTION_STATS.w1f12VsW411NoPostMad}, RMSD = ${DISTRIBUTION_STATS.w1f12VsW411NoPostRmsd} kcal/mol.`}
                  </li>
                  <li>
                    <strong className="text-slate-950 dark:text-white">W4 vs ATcT (Experimental):</strong>{' '}
                    {zh
                      ? `MAD = ${DISTRIBUTION_STATS.w4VsAtctMad} / RMSD = ${DISTRIBUTION_STATS.w4VsAtctRmsd} kcal/mol（TAE25 非相对论参考加上标量相对论、自旋轨道、DBOC 与 ZPVE 后即可直接比对实验）。`
                      : `MAD = ${DISTRIBUTION_STATS.w4VsAtctMad}, RMSD = ${DISTRIBUTION_STATS.w4VsAtctRmsd} kcal/mol (adding scalar rel., SO, DBOC, and ZPVE bridges TAE25 directly to experiment).`}
                  </li>
                  <li>
                    <strong className="text-slate-950 dark:text-white">Skala-1.1 (arXiv:2506.14665):</strong>{' '}
                    {zh
                      ? '论文参考文献 [52] 指出，MSR-ACC/TAE25 已直接用于训练首个在原子化能上整体达到化学精度（< 1 kcal/mol）的深度学习交换关联泛函 Skala-1.1（其 730 分子 1% 留出集 MAE 达 0.36 kcal/mol，远优于 ωB97M-V 的 4.34）。'
                      : 'Ref. [52] notes TAE25 trained the first deep XC functional to reach chemical accuracy on atomization energies (Skala-1.1 reaches 0.36 kcal/mol MAE on the 730-molecule canonical 1% holdout vs 4.34 for ωB97M-V).'}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </GlassCard>
    </section>
  )
}
