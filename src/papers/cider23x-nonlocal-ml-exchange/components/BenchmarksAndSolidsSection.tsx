import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  CIDER_HYPERPARAMS_TABLE,
  CIDER_VS_SKALA_COMPARISON,
  FIG10_CHARGE_LOC,
  FIG8A_WALL_TIMES,
  GMTKN55_ALL_55_SUBSETS,
  GMTKN55_BENCHMARK_SUMMARY,
  TABLE_III_BANDGAPS_255,
  TABLE_IV_BANDGAPS_17,
  TABLE_IV_SUMMARY,
  TABLE_S12_SI_BULK,
  TABLE_S13_SI_DEFECTS,
  TABLE_S2_BANDGAPS_453,
  TABLE_V_VACANCIES,
  type CiderGmtknCategory,
} from '../data/ciderData'

type MainSuiteTab = 'gmtkn55' | 'bandgaps' | 'walltime' | 'defects' | 'skala'
type GmtknFilter = 'all' | CiderGmtknCategory
type GmtknSort = 'order' | 'cider-best' | 'cider-vs-r2scan'
type DefectScheme = 'freysoldt' | 'pot-align'

export function BenchmarksAndSolidsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [suiteTab, setSuiteTab] = useState<MainSuiteTab>('gmtkn55')
  const [gmtknFilter, setGmtknFilter] = useState<GmtknFilter>('all')
  const [gmtknSort, setGmtknSort] = useState<GmtknSort>('order')
  const [defectScheme, setDefectScheme] = useState<DefectScheme>('freysoldt')

  const visibleSubsets = useMemo(() => {
    const base =
      gmtknFilter === 'all'
        ? [...GMTKN55_ALL_55_SUBSETS]
        : GMTKN55_ALL_55_SUBSETS.filter((r) => r.category === gmtknFilter)
    if (gmtknSort === 'cider-best') {
      base.sort((a, b) => a.PW6B95_NL_MGGA_DTR - b.PW6B95_NL_MGGA_DTR)
    } else if (gmtknSort === 'cider-vs-r2scan') {
      base.sort((a, b) => a.PW6B95_NL_MGGA_DTR - a.r2SCAN - (b.PW6B95_NL_MGGA_DTR - b.r2SCAN))
    }
    return base
  }, [gmtknFilter, gmtknSort])

  const thCls = 'px-2 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100 whitespace-nowrap'

  // Fig. 9 defect plot groups
  const defectGroups = useMemo(() => {
    const pick = (defect: string, level: string) =>
      TABLE_S13_SI_DEFECTS.find((r) => r.defect === defect && r.level === level)!
    return [
      {
        title: 'Vac_Si',
        levels: [pick('Vac_Si', '++/0')],
      },
      {
        title: 'B_Si',
        levels: [pick('B_Si', '0/-')],
      },
      {
        title: 'P_Si',
        levels: [pick('P_Si', '+/0')],
      },
      {
        title: 'Cu_Si',
        levels: [pick('Cu_Si', '+/0'), pick('Cu_Si', '0/-'), pick('Cu_Si', '-/--')],
      },
      {
        title: 'S_Si',
        levels: [pick('S_Si', '++/+'), pick('S_Si', '+/0')],
      },
    ]
  }, [])

  return (
    <section id="cider-benchmarks" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '05 · 分子热化学、固体能隙、超胞耗时与 512 原子硅缺陷全量基准' : '05 · Full Benchmarks: Molecules, Band Gaps, Supercell Wall Times & 512-Atom Defects'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '从 GMTKN55 55 子集到 255/453 材料能隙、216 原子空位与 512 原子点缺陷'
                : 'From All 55 GMTKN55 Subsets to 255/453 Band Gaps, 216-Atom Vacancies & 512-Atom Si Defects'}
            </h2>
          </div>

          <div className="max-w-full overflow-x-auto pb-0.5">
            <GlassTabs<MainSuiteTab>
              aria-label="Benchmark suite selector"
              size="sm"
              value={suiteTab}
              onValueChange={setSuiteTab}
              options={[
                { value: 'gmtkn55', label: zh ? 'GMTKN55 (55子集)' : 'GMTKN55 (55)' },
                { value: 'bandgaps', label: zh ? '固体能隙 (255/453)' : 'Band Gaps (255/453)' },
                { value: 'walltime', label: zh ? '216原子耗时与空位' : '216-Atom Cost & Vac.' },
                { value: 'defects', label: zh ? '512原子 Si 缺陷' : '512-Atom Si Defects' },
                { value: 'skala', label: zh ? '超参表与 Skala 对比' : 'Params & vs Skala-1.1' },
              ]}
            />
          </div>
        </div>

        {/* TAB 1: GMTKN55 All 55 subsets */}
        {suiteTab === 'gmtkn55' && (
          <div className="mt-5 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
              {GMTKN55_BENCHMARK_SUMMARY.filter((m) =>
                ['PBE', 'r2SCAN', 'PBE0', 'PW6B95', 'PBE0_NL_MGGA_DTR', 'PW6B95_NL_MGGA_DTR'].includes(m.key),
              ).map((m) => {
                const isCider = m.family.startsWith('CIDER')
                return (
                  <div
                    key={m.key}
                    className={`rounded-xl border p-3 ${
                      isCider
                        ? 'border-emerald-600/35 bg-emerald-500/10'
                        : 'border-black/8 bg-white/55 dark:border-white/10 dark:bg-white/[0.03]'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-950 dark:text-white">{m.label}</div>
                    <div className="mt-1 font-mono-tech text-base font-bold text-slate-950 dark:text-white">
                      MoM {m.momAll.toFixed(2)}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                      WT2 {m.wt2All.toFixed(2)} · DTR {m.madDtrTest.toFixed(2)}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="max-w-full overflow-x-auto pb-0.5">
                <GlassTabs<GmtknFilter>
                  aria-label="GMTKN55 category"
                  size="sm"
                  value={gmtknFilter}
                  onValueChange={setGmtknFilter}
                  options={[
                    { value: 'all', label: zh ? '全部 (55)' : 'All (55)' },
                    { value: 'small', label: zh ? '小分子 (18)' : 'Small (18)' },
                    { value: 'big', label: zh ? '大分子/异构 (9)' : 'Big (9)' },
                    { value: 'barrier', label: zh ? '能垒 (7)' : 'Barrier (7)' },
                    { value: 'inter-nci', label: zh ? '分子间 NCI (12)' : 'Inter-NCI (12)' },
                    { value: 'intra-nci', label: zh ? '分子内 NCI (9)' : 'Intra-NCI (9)' },
                  ]}
                />
              </div>

              <GlassTabs<GmtknSort>
                aria-label="GMTKN55 sort"
                size="sm"
                value={gmtknSort}
                onValueChange={setGmtknSort}
                options={[
                  { value: 'order', label: zh ? '原表顺序' : 'Table Order' },
                  { value: 'cider-best', label: zh ? 'PW6B95/DTR 升序' : 'PW6B95/DTR ↑' },
                  { value: 'cider-vs-r2scan', label: zh ? '相对 r²SCAN 优势' : 'vs r²SCAN' },
                ]}
              />
            </div>

            <div className="max-h-[420px] overflow-auto rounded-2xl border border-black/8 dark:border-white/10">
              <table className="w-full min-w-[820px] text-xs">
                <thead className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur dark:bg-slate-900/95">
                  <tr>
                    <th className={thCls}>{zh ? '子集' : 'Subset'}</th>
                    <th className={thCls}>{zh ? '类别' : 'Cat.'}</th>
                    <th className={thCls}>PBE</th>
                    <th className={thCls}>r²SCAN</th>
                    <th className={thCls}>B97M-V</th>
                    <th className={thCls}>PBE0</th>
                    <th className={thCls}>PW6B95</th>
                    <th className={thCls}>ωB97X-V</th>
                    <th className={thCls}>ωB97M-V</th>
                    <th className={thCls}>PBE0/SL-MGGA</th>
                    <th className={thCls}>PBE0/DTR</th>
                    <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>PW6B95/DTR</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleSubsets.map((row) => (
                    <tr key={row.code} className="border-t border-black/8 dark:border-white/10">
                      <td className="px-2 py-1.5 font-mono-tech font-bold text-slate-950 dark:text-white">{row.code}</td>
                      <td className="px-2 py-1.5 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">{row.category}</td>
                      <td className={tdCls}>{row.PBE.toFixed(2)}</td>
                      <td className={tdCls}>{row.r2SCAN.toFixed(2)}</td>
                      <td className={tdCls}>{row.B97M_V.toFixed(2)}</td>
                      <td className={tdCls}>{row.PBE0.toFixed(2)}</td>
                      <td className={tdCls}>{row.PW6B95.toFixed(2)}</td>
                      <td className={tdCls}>{row.wB97X_V.toFixed(2)}</td>
                      <td className={tdCls}>{row.wB97M_V.toFixed(2)}</td>
                      <td className={tdCls}>{row.PBE0_SL_MGGA.toFixed(2)}</td>
                      <td className={tdCls}>{row.PBE0_NL_MGGA_DTR.toFixed(2)}</td>
                      <td className={`${tdCls} bg-emerald-500/[0.08] font-semibold text-emerald-800 dark:text-emerald-200`}>
                        {row.PW6B95_NL_MGGA_DTR.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {zh
                ? '数据直录自支持信息 Section S1（pp. 35–38，def2-QZVPPD 基组，除 B97M-V/ωB97X-V/ωB97M-V 用 VV10 外均配 D4 色散，单位 kcal/mol）。其中 PBE0/NL-MGGA-DTR (PBE0/DTR) 与 PW6B95/NL-MGGA-DTR (PW6B95/DTR) 无任何实验或波函数训练数据。'
                : 'Verbatim from SI Section S1 (pp. 35–38, def2-QZVPPD + D4 except VV10 for B97M-V/ωB97X-V/ωB97M-V, kcal/mol). Both PBE0/DTR and PW6B95/DTR use zero experimental/WFT training labels.'}
            </p>
          </div>
        )}

        {/* TAB 2: Band Gaps (Tables III, IV & S2) */}
        {suiteTab === 'bandgaps' && (
          <div className="mt-5 flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Table III: 255 solids */}
              <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Table III (p. 17) · {zh ? '255 个固体能隙统计（排除含 La/Yb/Th 及 SOC>0.05 eV）' : '255 Borlido Band Gaps (excl. La/Yb/Th & SOC > 0.05 eV)'}
                </div>
                <table className="w-full text-xs">
                  <thead className="bg-white/40 dark:bg-white/[0.02]">
                    <tr>
                      <th className={thCls}>Metric</th>
                      <th className={thCls}>PBE</th>
                      <th className={thCls}>r²SCAN</th>
                      <th className={thCls}>SL α=0.25</th>
                      <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>DTR α=0.25</th>
                      <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>DTR α=0.35</th>
                      <th className={thCls}>HSE06</th>
                      <th className={thCls}>PBE0</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_III_BANDGAPS_255.map((r) => (
                      <tr key={r.metric} className="border-t border-black/8 dark:border-white/10">
                        <td className="px-2 py-1.5 font-mono-tech font-semibold text-slate-950 dark:text-white">{r.metric}</td>
                        <td className={tdCls}>{r.PBE.toFixed(2)}</td>
                        <td className={tdCls}>{r.r2SCAN.toFixed(2)}</td>
                        <td className={tdCls}>{r.SL_MGGA_025.toFixed(2)}</td>
                        <td className={`${tdCls} bg-emerald-500/[0.07] font-semibold`}>{r.NL_MGGA_DTR_025.toFixed(2)}</td>
                        <td className={`${tdCls} bg-emerald-500/[0.11] font-semibold`}>{r.NL_MGGA_DTR_035.toFixed(2)}</td>
                        <td className={tdCls}>{r.HSE06.toFixed(2)}</td>
                        <td className={tdCls}>{r.PBE0.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table S2: 453 solids */}
              <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Table S2 (p. 40) · {zh ? '全集 453 个固体能隙统计（含重元素与强 SOC 体系）' : 'Full 453 Band Gaps (excl. La/Yb/Th only)'}
                </div>
                <table className="w-full text-xs">
                  <thead className="bg-white/40 dark:bg-white/[0.02]">
                    <tr>
                      <th className={thCls}>Metric</th>
                      <th className={thCls}>PBE</th>
                      <th className={thCls}>r²SCAN</th>
                      <th className={thCls}>SL α=0.25</th>
                      <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>DTR α=0.25</th>
                      <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>DTR α=0.35</th>
                      <th className={thCls}>HSE06</th>
                      <th className={thCls}>PBE0</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_S2_BANDGAPS_453.map((r) => (
                      <tr key={r.metric} className="border-t border-black/8 dark:border-white/10">
                        <td className="px-2 py-1.5 font-mono-tech font-semibold text-slate-950 dark:text-white">{r.metric}</td>
                        <td className={tdCls}>{r.PBE.toFixed(2)}</td>
                        <td className={tdCls}>{r.r2SCAN.toFixed(2)}</td>
                        <td className={tdCls}>{r.SL_MGGA_025.toFixed(2)}</td>
                        <td className={`${tdCls} bg-emerald-500/[0.07] font-semibold`}>{r.NL_MGGA_DTR_025.toFixed(2)}</td>
                        <td className={`${tdCls} bg-emerald-500/[0.11] font-semibold`}>{r.NL_MGGA_DTR_035.toFixed(2)}</td>
                        <td className={tdCls}>{r.HSE06.toFixed(2)}</td>
                        <td className={tdCls}>{r.PBE0.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table IV: 17 iconic semiconductors/insulators */}
            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                Table IV (p. 17) · {zh ? '17 种经典半导体与绝缘体带隙对照 (eV · CIDER = PBE0/NL-MGGA-DTR, 12 k-pts/Å⁻¹)' : '17 Classic Solids Band Gaps (eV · CIDER = PBE0/NL-MGGA-DTR, 12 k-pts/Å⁻¹)'}
              </div>
              <table className="w-full min-w-[600px] text-xs">
                <thead className="bg-white/40 dark:bg-white/[0.02]">
                  <tr>
                    <th className={thCls}>Solid</th>
                    <th className={thCls}>PBE</th>
                    <th className={thCls}>r²SCAN</th>
                    <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>CIDER (α=0.25)</th>
                    <th className={thCls}>HSE06</th>
                    <th className={thCls}>Expt. [45]</th>
                    <th className={thCls}>{zh ? 'CIDER 相对 PBE 增幅' : 'CIDER − PBE'}</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE_IV_BANDGAPS_17.map((r) => (
                    <tr key={r.solid} className="border-t border-black/8 dark:border-white/10">
                      <td className="px-2 py-1.5 font-mono-tech font-bold text-slate-950 dark:text-white">{r.solid}</td>
                      <td className={tdCls}>{r.PBE.toFixed(2)}</td>
                      <td className={tdCls}>{r.r2SCAN.toFixed(2)}</td>
                      <td className={`${tdCls} bg-emerald-500/[0.08] font-semibold text-emerald-800 dark:text-emerald-200`}>{r.CIDER.toFixed(2)}</td>
                      <td className={tdCls}>{r.HSE06.toFixed(2)}</td>
                      <td className={`${tdCls} font-semibold`}>{r.Expt.toFixed(2)}</td>
                      <td className={tdCls}>+{(r.CIDER - r.PBE).toFixed(2)} eV</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-black/15 bg-white/55 font-semibold dark:border-white/20 dark:bg-white/[0.04]">
                    <td className={tdCls}>MAE / MARE</td>
                    <td className={tdCls}>{TABLE_IV_SUMMARY.MAE.PBE.toFixed(2)} / {TABLE_IV_SUMMARY.MARE.PBE.toFixed(2)}</td>
                    <td className={tdCls}>{TABLE_IV_SUMMARY.MAE.r2SCAN.toFixed(2)} / {TABLE_IV_SUMMARY.MARE.r2SCAN.toFixed(2)}</td>
                    <td className={`${tdCls} text-emerald-700 dark:text-emerald-300`}>{TABLE_IV_SUMMARY.MAE.CIDER.toFixed(2)} / {TABLE_IV_SUMMARY.MARE.CIDER.toFixed(2)}</td>
                    <td className={tdCls}>{TABLE_IV_SUMMARY.MAE.HSE06.toFixed(2)} / {TABLE_IV_SUMMARY.MARE.HSE06.toFixed(2)}</td>
                    <td className={tdCls}>—</td>
                    <td className={tdCls}>{zh ? '零能隙拟合数据' : '0 band-gap training labels'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: 216-Atom Wall Times (Fig. 8a) & Neutral Vacancy Formation Energies (Table V) */}
        {suiteTab === 'walltime' && (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                Fig. 8a (p. 18) · {zh ? '216 原子金刚石超胞 Γ 点自洽壁时对比（64 核 Ice Lake 节点，秒）' : '216-Atom Diamond Supercell Γ-Point SCF Wall Time (64-Core Ice Lake, s)'}
              </h3>

              <div className="mt-3 overflow-x-auto">
                <svg viewBox="0 0 560 278" className="w-full min-w-[460px]" role="img" aria-label="216-atom diamond wall time bars">
                  {[0, 200, 400, 600, 800].map((t) => {
                    const x = 128 + (t / 950) * 392
                    return (
                      <g key={t}>
                        <line x1={x} y1={12} x2={x} y2={252} stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.09)'} strokeDasharray="3 3" />
                        <text x={x} y={268} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                          {t}s
                        </text>
                      </g>
                    )
                  })}

                  {FIG8A_WALL_TIMES.map((row, i) => {
                    const y = 18 + i * 23.2
                    const w = Math.max(4, (row.wallTimeSec / 950) * 392)
                    const fill =
                      row.category === 'semilocal'
                        ? isDark
                          ? '#38bdf8'
                          : '#0284c7'
                        : row.category === 'cider'
                          ? row.functional === 'NL-MGGA-DTR'
                            ? '#059669'
                            : isDark
                              ? '#34d399'
                              : '#10b981'
                          : '#ea580c'

                    return (
                      <g key={row.functional}>
                        <text x={120} y={y + 12} textAnchor="end" fill={isDark ? '#e2e8f0' : '#1e293b'} fontSize="10.5" fontFamily="var(--font-mono)" fontWeight={row.functional === 'NL-MGGA-DTR' || row.functional === 'PBE0 (QE ACE)' ? '700' : '500'}>
                          {row.functional}
                        </text>
                        <rect x={128} y={y + 1} width={w} height={15} rx={4} fill={fill} />
                        <text x={128 + w + 6} y={y + 12} fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
                          {row.wallTimeSec}s
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '即使 Quantum ESPRESSO 的一般 PBE 比 GPAW 快（21 s vs 60 s），采用 ACE 加速的 QE PBE0（897 s）仍比 GPAW NL-MGGA-DTR（137 s）慢约 6.5 倍；在 2×2×2 Monkhorst-Pack k 点网格下（Fig. 8b），由于特征评估不随 k 点数标度，NL-MGGA-DTR 计算 216 原子空位仅比 r²SCAN 慢约 25%（金刚石）和 50%（硅）。'
                  : 'Even though QE PBE (21 s) runs faster than GPAW PBE (60 s), ACE-accelerated QE PBE0 (897 s) is ~6.5× slower than GPAW NL-MGGA-DTR (137 s). On 2×2×2 k-meshes (Fig. 8b), CIDER feature overhead is k-point independent, running only ~25% (C) and ~50% (Si) slower than r²SCAN.'}
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-5 dark:border-white/10">
              <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                Table V (p. 18) · {zh ? '216 原子超胞中性单空位形成能 (eV, 2×2×2 MP)' : '216-Atom Neutral Vacancy Formation Energies (eV, 2×2×2 MP)'}
              </div>
              <table className="w-full text-xs">
                <thead className="bg-white/40 dark:bg-white/[0.02]">
                  <tr>
                    <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                    <th className={thCls}>C (Diamond)</th>
                    <th className={thCls}>Si (Silicon)</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE_V_VACANCIES.map((r) => {
                    const isPrimary = r.functional === 'PBE0/NL-MGGA-DTR'
                    return (
                      <tr
                        key={r.functional}
                        className={`border-t border-black/8 dark:border-white/10 ${
                          isPrimary ? 'bg-emerald-500/10 font-semibold' : ''
                        }`}
                      >
                        <td className={tdCls}>{r.functional}</td>
                        <td className={tdCls}>{r.diamondC.toFixed(2)}</td>
                        <td className={tdCls}>{r.siliconSi.toFixed(2)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: 512-Atom Silicon Charged Defect Transition Levels (Fig. 9, Fig. 10 & Tables S12-S13) */}
        {suiteTab === 'defects' && (
          <div className="mt-5 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-700 dark:text-slate-300">
                {zh
                  ? 'Fig. 9 & Table S13 · 512 原子硅超胞全结构弛豫（2×2×2 Γ 点网格；CIDER = PBE0(0.3)/NL-MGGA-DTR，精准复现 Si 1.17 eV 实验带隙）'
                  : 'Fig. 9 & Table S13 · 512-Atom Relaxed Si Supercells (2×2×2 Γ-centered; CIDER = PBE0(0.3)/NL-MGGA-DTR matching 1.17 eV gap)'}
              </div>

              <GlassTabs<DefectScheme>
                aria-label="Finite size correction scheme"
                size="sm"
                value={defectScheme}
                onValueChange={setDefectScheme}
                options={[
                  { value: 'freysoldt', label: zh ? 'Freysoldt 有限尺寸校正 (Fig. 9a)' : 'Freysoldt Correction (Fig. 9a)' },
                  { value: 'pot-align', label: zh ? '仅势能对齐校正 (Fig. 9b)' : 'Potential Alignment Only (Fig. 9b)' },
                ]}
              />
            </div>

            {/* Interactive SVG Band Diagram recreating Fig. 9 */}
            <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <svg viewBox="0 0 760 256" className="w-full min-w-[620px]" role="img" aria-label="Silicon defect transition levels inside band gap">
                {/* Y-axis: E - E_VBM from -0.15 to 1.25 eV */}
                {[-0.1, 0.0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2].map((ev) => {
                  const y = 210 - ((ev + 0.15) / 1.42) * 185
                  return (
                    <g key={ev}>
                      <line x1={52} y1={y} x2={736} y2={y} stroke={ev === 0 ? (isDark ? '#64748b' : '#475569') : isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} strokeWidth={ev === 0 ? 1.2 : 1} />
                      <text x={44} y={y + 3.5} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                        {ev.toFixed(1)}
                      </text>
                    </g>
                  )
                })}
                <text x={15} y={120} textAnchor="middle" transform="rotate(-90 15 120)" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10.5" fontWeight="600">
                  E − E_VBM (eV)
                </text>

                {defectGroups.map((grp, gIdx) => {
                  const baseX = 72 + gIdx * 134
                  const colSpecs = [
                    { label: 'PBE', dx: 0, gap: 0.61, color: '#0284c7' },
                    { label: 'CIDER', dx: 36, gap: 1.17, color: '#059669' },
                    { label: 'Expt.', dx: 72, gap: 1.17, color: '#e11d48' },
                  ] as const

                  const toY = (ev: number) => 210 - ((ev + 0.15) / 1.42) * 185
                  const y0 = toY(0)

                  return (
                    <g key={grp.title}>
                      <text x={baseX + 49} y={244} textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11.5" fontWeight="700" fontFamily="var(--font-mono)">
                        {grp.title}
                      </text>

                      {colSpecs.map((col) => {
                        const x = baseX + col.dx
                        const yGapTop = toY(col.gap)
                        return (
                          <g key={col.label}>
                            {/* Band gap bar */}
                            <rect
                              x={x}
                              y={yGapTop}
                              width={26}
                              height={y0 - yGapTop}
                              fill={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(100,116,139,0.18)'}
                              rx={2}
                            />
                            <text x={x + 13} y={226} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9" fontFamily="var(--font-mono)">
                              {col.label}
                            </text>

                            {grp.levels.map((lv) => {
                              const val =
                                col.label === 'PBE'
                                  ? defectScheme === 'freysoldt'
                                    ? lv.pbeFr
                                    : lv.pbePot
                                  : col.label === 'CIDER'
                                    ? defectScheme === 'freysoldt'
                                      ? lv.cider030Fr
                                      : lv.cider030Pot
                                    : lv.expt
                              if (val === null) return null
                              const ly = toY(val)
                              return (
                                <g key={lv.level}>
                                  <line x1={x - 1} y1={ly} x2={x + 27} y2={ly} stroke={col.color} strokeWidth="2.4" />
                                  <text
                                    x={x + 13}
                                    y={ly - 4}
                                    textAnchor="middle"
                                    fill={col.color}
                                    fontSize="8.5"
                                    fontWeight="700"
                                    fontFamily="var(--font-mono)"
                                  >
                                    {val.toFixed(2)}
                                  </text>
                                </g>
                              )
                            })}
                          </g>
                        )
                      })}
                    </g>
                  )
                })}
              </svg>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-6 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Table S12 (p. 45) · {zh ? '体相 Si 晶格常数与带隙' : 'Bulk Si Lattice Constant & Band Gap'}
                </div>
                <table className="w-full text-xs">
                  <thead className="bg-white/40 dark:bg-white/[0.02]">
                    <tr>
                      <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                      <th className={thCls}>a₀ (Å)</th>
                      <th className={thCls}>E_g (eV)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TABLE_S12_SI_BULK.map((r) => (
                      <tr key={r.functional} className="border-t border-black/8 dark:border-white/10">
                        <td className={tdCls}>{r.functional}</td>
                        <td className={tdCls}>{r.latticeConstA.toFixed(3)}</td>
                        <td className={tdCls}>{r.bandGapEv.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-6 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Fig. 10 (p. 21) · {zh ? '5 Å 球内电荷局域化比例 Loc. 与最大离子位移' : '5 Å Charge Localization (Loc.) & Max Ionic Displacement'}
                </div>
                <table className="w-full text-xs">
                  <thead className="bg-white/40 dark:bg-white/[0.02]">
                    <tr>
                      <th className={thCls}>{zh ? '缺陷转变' : 'Transition'}</th>
                      <th className={thCls}>PBE Disp / Loc.</th>
                      <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>CIDER Disp / Loc.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FIG10_CHARGE_LOC.map((r) => (
                      <tr key={r.defectTransition} className="border-t border-black/8 dark:border-white/10">
                        <td className={tdCls}>{r.defectTransition}</td>
                        <td className={tdCls}>{r.pbeMaxDispA.toFixed(2)} Å / {r.pbeLoc5A.toFixed(2)}</td>
                        <td className={`${tdCls} font-semibold text-emerald-700 dark:text-emerald-300`}>
                          {r.ciderMaxDispA.toFixed(2)} Å / {r.ciderLoc5A.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Hyperparameters Table S7 & Comparison vs Skala-1.1 */}
        {suiteTab === 'skala' && (
          <div className="mt-5 flex flex-col gap-5">
            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                Tables S3–S7 & Table VI (pp. 26, 41–42) · {zh ? '六大发布模型验证损失与超参数总表' : 'Released CIDER Models: Validation Loss & Hyperparameters'}
              </div>
              <table className="w-full min-w-[680px] text-xs">
                <thead className="bg-white/40 dark:bg-white/[0.02]">
                  <tr>
                    <th className={thCls}>{zh ? '论文名称' : 'Model'}</th>
                    <th className={thCls}>{zh ? '代码库代号' : 'Code Name'}</th>
                    <th className={thCls}>{zh ? '基线' : 'Baseline'}</th>
                    <th className={thCls}>R₁</th>
                    <th className={thCls}>R₂</th>
                    <th className={thCls}>Scheme</th>
                    <th className={thCls}>A</th>
                    <th className={thCls}>D</th>
                    <th className={thCls}>Val. Loss (Eq. A15)</th>
                  </tr>
                </thead>
                <tbody>
                  {CIDER_HYPERPARAMS_TABLE.map((r) => (
                    <tr
                      key={r.nameInPaper}
                      className={`border-t border-black/8 dark:border-white/10 ${
                        r.nameInPaper === 'NL-MGGA-DTR' ? 'bg-emerald-500/10 font-semibold' : ''
                      }`}
                    >
                      <td className={tdCls}>{r.nameInPaper}</td>
                      <td className={tdCls}>{r.codeName}</td>
                      <td className={tdCls}>{r.baseline}</td>
                      <td className={tdCls}>{r.R1}</td>
                      <td className={tdCls}>{r.R2}</td>
                      <td className={tdCls}>{r.scheme}</td>
                      <td className={tdCls}>{r.A ?? '–'}</td>
                      <td className={tdCls}>{r.D ?? '–'}</td>
                      <td className={tdCls}>{r.valLoss !== null ? r.valLoss.toFixed(6) : 'DTR split'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                {zh
                  ? '跨文献谱系对照：CIDER23X (arXiv:2303.00682v4) vs Skala-1.1 (arXiv:2506.14665v6)'
                  : 'Cross-Paper Context: CIDER23X (arXiv:2303.00682v4) vs Skala-1.1 (arXiv:2506.14665v6)'}
              </div>
              <table className="w-full min-w-[680px] text-xs">
                <thead className="bg-white/40 dark:bg-white/[0.02]">
                  <tr>
                    <th className={thCls}>{zh ? '对比维度' : 'Dimension'}</th>
                    <th className={`${thCls} text-emerald-700 dark:text-emerald-300`}>CIDER23X (2023/2024)</th>
                    <th className={`${thCls} text-blue-700 dark:text-blue-300`}>Skala-1.1 (2025/2026)</th>
                  </tr>
                </thead>
                <tbody>
                  {CIDER_VS_SKALA_COMPARISON.map((row, idx) => (
                    <tr key={idx} className="border-t border-black/8 dark:border-white/10">
                      <td className="px-2.5 py-2 font-semibold text-slate-900 dark:text-white">{row.dimension[lang]}</td>
                      <td className="px-2.5 py-2 leading-relaxed text-slate-700 dark:text-slate-300">{row.cider23x[lang]}</td>
                      <td className="px-2.5 py-2 leading-relaxed text-slate-700 dark:text-slate-300">{row.skala11[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </GlassCard>
    </section>
  )
}
