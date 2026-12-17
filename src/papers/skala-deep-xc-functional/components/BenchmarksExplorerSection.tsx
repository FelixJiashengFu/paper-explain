import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  DIPOLE_TABLE,
  DISTORTION_ABLATION_TABLE,
  FUNCTIONAL_SUMMARIES,
  GEOMETRY_TABLE,
  GMTKN55_SUBSETS,
  HOLDOUT_DATASETS,
  SN2_TABLE,
  TRANSITION_METAL_TABLE,
  W417_TABLE,
  WIGGLE150_TABLE,
  type GmtknCategory,
  type GmtknSubsetRow,
} from '../data/skalaData'

type GmtknTab = 'all' | GmtknCategory
type SortMode = 'table-order' | 'skala-best' | 'skala-advantage'
type SecondaryTab = 'w417' | 'nonlocal' | 'dipoles' | 'geometry' | 'tm'

function rankBadges(row: GmtknSubsetRow) {
  const vals = [
    row.revPBE,
    row.r2SCAN,
    row.B97M_V,
    row.Skala_1_1,
    row.B3LYP,
    row.M06_2X,
    row.wB97X_V,
    row.wB97M_V,
  ]
  const rankMap = new Map<number, 1 | 2 | 3>()
  vals.forEach((v) => {
    const strictBetter = vals.filter((x) => x < v).length
    if (strictBetter === 0) rankMap.set(v, 1)
    else if (strictBetter === 1) rankMap.set(v, 2)
    else if (strictBetter === 2) rankMap.set(v, 3)
  })
  return rankMap
}

function MedalCell({ value, rank, highlight }: { value: number; rank?: 1 | 2 | 3; highlight?: boolean }) {
  const dot =
    rank === 1
      ? 'bg-amber-400 ring-1 ring-amber-600/40'
      : rank === 2
        ? 'bg-slate-300 ring-1 ring-slate-500/40'
        : rank === 3
          ? 'bg-orange-400 ring-1 ring-orange-700/40'
          : ''

  return (
    <td
      className={`px-2 py-1.5 font-mono-tech text-xs whitespace-nowrap ${
        highlight
          ? 'bg-blue-500/[0.06] font-semibold text-slate-950 dark:bg-blue-400/[0.08] dark:text-white'
          : 'text-slate-700 dark:text-slate-200'
      }`}
    >
      <span className="inline-flex items-center gap-1.5">
        <span>{value.toFixed(2)}</span>
        {rank && (
          <span
            className={`inline-block size-2 rounded-full ${dot}`}
            title={rank === 1 ? '1st place' : rank === 2 ? '2nd place' : '3rd place'}
          />
        )}
      </span>
    </td>
  )
}

export function BenchmarksExplorerSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [gmtknTab, setGmtknTab] = useState<GmtknTab>('all')
  const [sortMode, setSortMode] = useState<SortMode>('table-order')
  const [secTab, setSecTab] = useState<SecondaryTab>('w417')

  const visibleSubsets = useMemo(() => {
    const base = gmtknTab === 'all' ? [...GMTKN55_SUBSETS] : GMTKN55_SUBSETS.filter((r) => r.category === gmtknTab)
    if (sortMode === 'skala-best') {
      base.sort((a, b) => a.Skala_1_1 - b.Skala_1_1)
    } else if (sortMode === 'skala-advantage') {
      base.sort((a, b) => a.Skala_1_1 - a.wB97M_V - (b.Skala_1_1 - b.wB97M_V))
    }
    return base
  }, [gmtknTab, sortMode])

  const thCls = 'px-2 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-1.5 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  const thermometerRows = [
    { name: 'revPBE (GGA)', pct: 10.6, ref: false },
    { name: 'r²SCAN (meta-GGA)', pct: 9.7, ref: false },
    { name: 'B97M-V (meta-GGA)', pct: 11.2, ref: false },
    { name: 'B3LYP (Hybrid)', pct: 22.8, ref: false },
    { name: 'M06-2X (Hybrid)', pct: 46.2, ref: false },
    { name: 'Skala-1.1 (meta-GGA NN)', pct: 53.7, ref: true },
    { name: 'ωB97M-V (Hybrid)', pct: 63.1, ref: false },
    { name: 'ωB97X-V (Hybrid)', pct: 63.9, ref: false },
  ]

  return (
    <section id="skala-benchmarks" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '05 · 全量基准核验 · GMTKN55 与多维度下游验证' : '05 · Full Benchmark Verification · GMTKN55 & Downstream Validation'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? 'Table 1 全 55 个主族化学子集核验：在 32 项超越所有对比泛函总和'
            : 'All 55 GMTKN55 Subsets (Table 1): Ranked #1 on 32 Subsets—More Than All Baselines Combined'}
        </h2>

        {/* Summary Tally Cards */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {FUNCTIONAL_SUMMARIES.map((f) => {
            const isSkala = f.key === 'Skala_1_1'
            return (
              <div
                key={f.key}
                className={`rounded-xl border p-2.5 ${
                  isSkala
                    ? 'border-blue-600/35 bg-blue-500/10'
                    : 'border-black/8 bg-white/55 dark:border-white/10 dark:bg-white/[0.03]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-1">
                  <span className="text-xs font-bold text-slate-950 dark:text-white">{f.label}</span>
                  <span className="text-[10px] text-slate-500">{f.rung}</span>
                </div>
                <div className="mt-1 font-mono-tech text-base font-bold text-slate-950 dark:text-white">
                  {f.wtmad2.toFixed(2)}
                </div>
                <div className="mt-0.5 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                  🥇{f.gold} 🥈{f.silver} 🥉{f.bronze}
                </div>
              </div>
            )
          })}
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="max-w-full overflow-x-auto pb-0.5">
            <GlassTabs<GmtknTab>
              aria-label="Filter GMTKN55 categories"
              size="sm"
              value={gmtknTab}
              onValueChange={setGmtknTab}
              options={[
                { value: 'all', label: zh ? '全部 (55)' : 'All (55)' },
                { value: 'basic', label: zh ? '基本性质 (18)' : 'Basic (18)' },
                { value: 'reaction', label: zh ? '反应能 (9)' : 'Reactions (9)' },
                { value: 'barrier', label: zh ? '能垒 (7)' : 'Barriers (7)' },
                { value: 'inter-nci', label: zh ? '分子间 NCI (12)' : 'Inter-NCI (12)' },
                { value: 'intra-nci', label: zh ? '分子内 NCI (9)' : 'Intra-NCI (9)' },
              ]}
            />
          </div>

          <GlassTabs<SortMode>
            aria-label="Sort GMTKN55 rows"
            size="sm"
            value={sortMode}
            onValueChange={setSortMode}
            options={[
              { value: 'table-order', label: zh ? '原表顺序' : 'Table Order' },
              { value: 'skala-best', label: zh ? 'Skala MAE 升序' : 'Skala MAE ↑' },
              { value: 'skala-advantage', label: zh ? '相对 ωB97M-V 优势' : 'vs ωB97M-V' },
            ]}
          />
        </div>

        {/* Table 1 Explorer */}
        <div className="mt-3 max-h-[420px] overflow-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[780px] text-xs">
            <thead className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur dark:bg-slate-900/95">
              <tr>
                <th className={thCls}>{zh ? '子集' : 'Subset'}</th>
                <th className={thCls}>{zh ? '化学任务说明' : 'Description'}</th>
                <th className={thCls}>revPBE</th>
                <th className={thCls}>r²SCAN</th>
                <th className={thCls}>B97M-V</th>
                <th className={`${thCls} text-blue-700 dark:text-blue-300`}>Skala-1.1</th>
                <th className={thCls}>B3LYP</th>
                <th className={thCls}>M06-2X</th>
                <th className={thCls}>ωB97X-V</th>
                <th className={thCls}>ωB97M-V</th>
              </tr>
            </thead>
            <tbody>
              {visibleSubsets.map((row) => {
                const ranks = rankBadges(row)
                return (
                  <tr key={row.code} className="border-t border-black/8 dark:border-white/10">
                    <td className="px-2 py-1.5 font-mono-tech font-bold text-slate-950 dark:text-white">{row.code}</td>
                    <td className="px-2 py-1.5 text-slate-600 dark:text-slate-300">{row.desc[lang]}</td>
                    <MedalCell value={row.revPBE} rank={ranks.get(row.revPBE)} />
                    <MedalCell value={row.r2SCAN} rank={ranks.get(row.r2SCAN)} />
                    <MedalCell value={row.B97M_V} rank={ranks.get(row.B97M_V)} />
                    <MedalCell value={row.Skala_1_1} rank={ranks.get(row.Skala_1_1)} highlight />
                    <MedalCell value={row.B3LYP} rank={ranks.get(row.B3LYP)} />
                    <MedalCell value={row.M06_2X} rank={ranks.get(row.M06_2X)} />
                    <MedalCell value={row.wB97X_V} rank={ranks.get(row.wB97X_V)} />
                    <MedalCell value={row.wB97M_V} rank={ranks.get(row.wB97M_V)} />
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
          {zh
            ? 'Table 1 中未含 VV10 泛函均配 D3(BJ)（M06-2X 配 D3(0)）；Skala-1.1 在“无心人工分子”MB16-43（2.57 vs 14.52–35.97）、DC13（2.20 vs 5.20+）、DARC（0.40）、IDISP（0.60）等高难跨键重组集表现尤为突出，而在 SIE4x4（12.68）、C₆₀ISO（8.16）与 CHB6（1.29）仍留有弱项。'
            : 'All non-VV10 functionals use D3(BJ) (except M06-2X with D3(0)). Skala-1.1 excels on challenging bond-rearrangement sets like MB16-43 (2.57 vs 14.52–35.97), DC13 (2.20), DARC (0.40), and IDISP (0.60), while SIE4x4 (12.68), C₆₀ISO (8.16), and CHB6 (1.29) remain relative weak spots.'}
        </p>

        {/* Secondary Benchmark Suite Tabs */}
        <div className="mt-7 border-t border-black/8 pt-6 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-950 dark:text-white">
              {zh ? '跨性质下游验证集（W4-17 · 非局域交换 · 偶极矩 · 几何 · 过渡金属）' : 'Downstream Validation Suites (W4-17 · Non-Local Exchange · Dipoles · Geometry · Metals)'}
            </h3>
            <div className="max-w-full overflow-x-auto pb-0.5">
              <GlassTabs<SecondaryTab>
                aria-label="Downstream benchmark suites"
                size="sm"
                value={secTab}
                onValueChange={setSecTab}
                options={[
                  { value: 'w417', label: zh ? 'W4-17 与 Holdout' : 'W4-17 & Holdouts' },
                  { value: 'nonlocal', label: zh ? '非局域温度计与 SN2' : 'Thermometer & SN2' },
                  { value: 'dipoles', label: zh ? '偶极矩密度' : 'Dipoles (151)' },
                  { value: 'geometry', label: zh ? '几何与 Wiggle150' : 'Geometries & Wiggle150' },
                  { value: 'tm', label: zh ? '过渡金属迁移' : 'Transition Metals' },
                ]}
              />
            </div>
          </div>

          {secTab === 'w417' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-5 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Extended Data Fig. 8a · W4-17 TAE MAE (kcal/mol)
                </div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-t border-black/8 dark:border-white/10">
                      <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                      <th className={thCls}>Full (200)</th>
                      <th className={thCls}>Single-ref (183)</th>
                      <th className={thCls}>Multi-ref (17)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {W417_TABLE.map((r) => (
                      <tr key={r.functional} className={`border-t border-black/8 dark:border-white/10 ${r.functional === 'Skala-1.1' ? 'bg-blue-500/[0.08] font-semibold' : ''}`}>
                        <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">{r.functional}</td>
                        <td className={tdCls}>{r.full.toFixed(2)}</td>
                        <td className={tdCls}>{r.singleRef.toFixed(2)}</td>
                        <td className={tdCls}>{r.multiRef.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-7 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Extended Data Fig. 7a · Holdout MAE (kcal/mol) across 9 Splits
                </div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-t border-black/8 dark:border-white/10">
                      <th className={thCls}>{zh ? '验证集 (规模)' : 'Holdout (N)'}</th>
                      <th className={thCls}>revPBE</th>
                      <th className={thCls}>r²SCAN</th>
                      <th className={thCls}>B3LYP</th>
                      <th className={thCls}>ωB97M-V</th>
                      <th className={`${thCls} text-blue-700 dark:text-blue-300`}>Skala-1.1</th>
                    </tr>
                  </thead>
                  <tbody>
                    {HOLDOUT_DATASETS.map((r) => (
                      <tr key={r.name} className="border-t border-black/8 dark:border-white/10">
                        <td className="px-2.5 py-1.5 font-mono-tech text-slate-900 dark:text-white">{r.name} ({r.n})</td>
                        <td className={tdCls}>{r.revPBE.toFixed(2)}</td>
                        <td className={tdCls}>{r.r2SCAN.toFixed(2)}</td>
                        <td className={tdCls}>{r.B3LYP.toFixed(2)}</td>
                        <td className={tdCls}>{r.wB97M_V.toFixed(2)}</td>
                        <td className={`${tdCls} font-bold text-blue-700 dark:text-blue-300`}>{r.Skala_1_1.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {secTab === 'nonlocal' && (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                <h4 className="text-xs font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Extended Data Fig. 9a · Grimme 非局域交换“温度计”' : 'Extended Data Fig. 9a · Grimme Non-Local Exchange “Thermometer”'}
                </h4>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {zh
                    ? 'Skala-1.1（仅用半局域特征、不含 HF 精确交换）测得 53.7% 等效非局域交换，逼近 60% CCSD(T) 参考线；B3LYP/M06-2X 实测值明显更低（图面刻度约 23% 与 46%，仅 53.7% 与 60% 在正文中给出精确数字）。'
                    : 'With zero exact HF exchange, Skala-1.1 exhibits 53.7% effective non-local exchange—close to the 60% CCSD(T) reference and surpassing global hybrids B3LYP and M06-2X (only 53.7% and 60% are stated numerically in text; baseline bar positions reflect Fig. 9a visual axis).'}
                </p>
                <div className="mt-3 space-y-2">
                  {thermometerRows.map((row) => (
                    <div key={row.name} className="flex items-center gap-2 text-[11px]">
                      <span className="w-36 shrink-0 text-right text-slate-700 dark:text-slate-300">{row.name}</span>
                      <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        <div
                          className={`h-full rounded-full ${row.ref ? 'bg-rose-500' : 'bg-blue-500/75'}`}
                          style={{ width: `${(row.pct / 70) * 100}%` }}
                        />
                        <div className="absolute inset-y-0 border-l-2 border-dashed border-emerald-500" style={{ left: `${(60 / 70) * 100}%` }} title="CCSD(T) ref 60%" />
                      </div>
                      <span className="w-12 font-mono-tech text-slate-800 dark:text-slate-200">{row.pct.toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-7 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Extended Data Fig. 9b · W1-SN2-BH {zh ? '亲核取代势垒 MAE (kcal/mol)' : 'SN2 Reaction Barrier MAE (kcal/mol)'}
                </div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-t border-black/8 dark:border-white/10">
                      <th className={thCls}>{zh ? '基组' : 'Basis set'}</th>
                      <th className={thCls}>revPBE</th>
                      <th className={thCls}>r²SCAN</th>
                      <th className={thCls}>B97M-V</th>
                      <th className={thCls}>B3LYP</th>
                      <th className={thCls}>M06-2X</th>
                      <th className={thCls}>ωB97M-V</th>
                      <th className={`${thCls} text-blue-700 dark:text-blue-300`}>Skala-1.1</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SN2_TABLE.map((r) => (
                      <tr key={r.basis} className="border-t border-black/8 dark:border-white/10">
                        <td className="px-2.5 py-2 font-mono-tech font-semibold text-slate-900 dark:text-white">{r.basis}</td>
                        <td className={tdCls}>{r.revPBE.toFixed(2)}</td>
                        <td className={tdCls}>{r.r2SCAN.toFixed(2)}</td>
                        <td className={tdCls}>{r.B97M_V.toFixed(2)}</td>
                        <td className={tdCls}>{r.B3LYP.toFixed(2)}</td>
                        <td className={tdCls}>{r.M06_2X.toFixed(2)}</td>
                        <td className={tdCls}>{r.wB97M_V.toFixed(2)}</td>
                        <td className={`${tdCls} font-bold text-blue-700 dark:text-blue-300`}>{r.Skala_1_1.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="p-3 text-xs text-slate-600 dark:text-slate-400">
                  {zh
                    ? '在通常需要高比例 HF 交换的 SN2 势垒上，Skala-1.1（ma-def2-QZVP 下 1.99 kcal/mol）误差比最佳 meta-GGA（B97M-V 4.89）低约 2.5 倍，与 ωB97M-V（2.09）处于同一梯队。'
                    : 'On SN2 barriers where exact HF exchange is traditionally deemed essential, Skala-1.1 (1.99 kcal/mol on ma-def2-QZVP) cuts meta-GGA errors by ~2.5× (vs B97M-V 4.89) and matches ωB97M-V (2.09).'}
                </p>
              </div>
            </div>
          )}

          {secTab === 'dipoles' && (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                Fig. 3b · {zh ? '151 体系偶极矩正则化相对误差 (%)（Hait & Head-Gordon 基准，aug-pc-4，排除 CH₂）' : 'Dipole Regularized Error (%) across 151 Structures (aug-pc-4, CH₂ excluded)'}
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-t border-black/8 dark:border-white/10">
                    <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                    <th className={thCls}>RMSE All</th>
                    <th className={thCls}>RMSE NSP</th>
                    <th className={thCls}>RMSE SP</th>
                    <th className={thCls}>Mean</th>
                    <th className={thCls}>Max</th>
                    <th className={thCls}>Std</th>
                  </tr>
                </thead>
                <tbody>
                  {DIPOLE_TABLE.map((r) => (
                    <tr key={r.functional} className={`border-t border-black/8 dark:border-white/10 ${r.functional === 'Skala-1.1' ? 'bg-blue-500/[0.08] font-semibold' : ''}`}>
                      <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">{r.functional}</td>
                      <td className={tdCls}>{r.rmseAll.toFixed(2)}</td>
                      <td className={tdCls}>{r.rmseNsp.toFixed(2)}</td>
                      <td className={tdCls}>{r.rmseSp.toFixed(2)}</td>
                      <td className={tdCls}>{r.mean.toFixed(2)}</td>
                      <td className={tdCls}>{r.max.toFixed(2)}</td>
                      <td className={tdCls}>{r.std.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {secTab === 'geometry' && (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-7 dark:border-white/10">
                  <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                    Fig. 3c · {zh ? '平衡结构优化 MAE（键长 Å / 键角 °，def2-TZVP）' : 'Equilibrium Geometry Optimization MAE (Å / °, def2-TZVP)'}
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-t border-black/8 dark:border-white/10">
                        <th className={thCls}>{zh ? '方法' : 'Method'}</th>
                        <th className={thCls}>LMGB35 (Å)</th>
                        <th className={thCls}>HMGB11 (Å)</th>
                        <th className={thCls}>CCse21 (Å)</th>
                        <th className={thCls}>CCse21 (°)</th>
                        <th className={thCls}>W4-11 (Å)</th>
                        <th className={thCls}>W4-11 (°)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {GEOMETRY_TABLE.map((r) => (
                        <tr key={r.functional} className={`border-t border-black/8 dark:border-white/10 ${r.functional === 'Skala-1.1' ? 'bg-blue-500/[0.08] font-semibold' : ''}`}>
                          <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">{r.functional}</td>
                          <td className={tdCls}>{r.lmgb35.toFixed(3)}</td>
                          <td className={tdCls}>{r.hmgb11.toFixed(3)}</td>
                          <td className={tdCls}>{r.ccse21Len.toFixed(3)}</td>
                          <td className={tdCls}>{r.ccse21Ang.toFixed(2)}</td>
                          <td className={tdCls}>{r.w411Len.toFixed(3)}</td>
                          <td className={tdCls}>{r.w411Ang.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-black/8 lg:col-span-5 dark:border-white/10">
                  <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                    Extended Data Fig. 8b · Wiggle150 {zh ? '高应变构象 MAE (kcal/mol)' : 'Strained Conformers MAE'}
                  </div>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-t border-black/8 dark:border-white/10">
                        <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                        <th className={thCls}>Overall</th>
                        <th className={thCls}>EFA</th>
                        <th className={thCls}>BPN</th>
                        <th className={thCls}>ADO</th>
                      </tr>
                    </thead>
                    <tbody>
                      {WIGGLE150_TABLE.map((r) => (
                        <tr key={r.functional} className={`border-t border-black/8 dark:border-white/10 ${r.functional === 'Skala-1.1' ? 'bg-blue-500/[0.08] font-semibold' : ''}`}>
                          <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">{r.functional}</td>
                          <td className={tdCls}>{r.overall.toFixed(2)}</td>
                          <td className={tdCls}>{r.efa.toFixed(2)}</td>
                          <td className={tdCls}>{r.bpn.toFixed(2)}</td>
                          <td className={tdCls}>{r.ado.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
                <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                  Fig. 15b · {zh ? 'MSR-ACC/Distortion 消融（~2 万微扰构象 W1w 标签显著提升键长/GEO ≈ 0.02 kcal/mol）' : 'MSR-ACC/Distortion Ablation (3 seeds each; W4-11-GEOM GEO ≈ 0.02 kcal/mol)'}
                </div>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-t border-black/8 dark:border-white/10">
                      <th className={thCls}>Checkpoint</th>
                      <th className={thCls}>LMGB35 (Å)</th>
                      <th className={thCls}>HMGB11 (Å)</th>
                      <th className={thCls}>CCse21 (Å)</th>
                      <th className={thCls}>CCse21 (°)</th>
                      <th className={thCls}>W4-11 (Å)</th>
                      <th className={thCls}>W4-11 (°)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DISTORTION_ABLATION_TABLE.map((r) => (
                      <tr key={r.checkpoint} className="border-t border-black/8 dark:border-white/10">
                        <td className={`px-2.5 py-1.5 font-mono-tech ${r.withDistortion ? 'font-semibold text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-400'}`}>
                          {r.checkpoint}
                        </td>
                        <td className={tdCls}>{r.lmgb35.toFixed(3)}</td>
                        <td className={tdCls}>{r.hmgb11.toFixed(3)}</td>
                        <td className={tdCls}>{r.ccse21Len.toFixed(3)}</td>
                        <td className={tdCls}>{r.ccse21Ang.toFixed(2)}</td>
                        <td className={tdCls}>{r.w411Len.toFixed(3)}</td>
                        <td className={tdCls}>{r.w411Ang.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {secTab === 'tm' && (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
              <div className="bg-white/60 px-3 py-2 text-xs font-semibold text-slate-900 dark:bg-white/[0.04] dark:text-white">
                Extended Data Fig. 10 · {zh ? '过渡金属基准 MAE (kcal/mol) · 仅含极少 3d/4d 原子数据即达主流泛函水准' : 'Transition Metal Reactions MAE (kcal/mol) · Minimal 3d/4d Atomic Training Signal'}
              </div>
              <table className="w-full min-w-[720px] text-xs">
                <thead>
                  <tr className="border-t border-black/8 dark:border-white/10">
                    <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                    <th className={thCls}>3d4dIPSS (Seen)</th>
                    <th className={thCls}>TMD10 (Seen)</th>
                    <th className={thCls}>DAPD (Seen)</th>
                    <th className={thCls}>MOR41 (Unseen)</th>
                    <th className={thCls}>MOBH35 (Unseen)</th>
                    <th className={thCls}>TMB11 (Unseen)</th>
                    <th className={thCls}>3dTMV (Unseen)</th>
                    <th className={thCls}>ROST59 (Unseen)</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSITION_METAL_TABLE.map((r) => (
                    <tr key={r.functional} className={`border-t border-black/8 dark:border-white/10 ${r.functional === 'Skala-1.1' ? 'bg-blue-500/[0.08] font-semibold' : ''}`}>
                      <td className="px-2.5 py-1.5 text-slate-900 dark:text-white">{r.functional}</td>
                      <td className={tdCls}>{r.ipss3d4d.toFixed(2)}</td>
                      <td className={tdCls}>{r.tmd10.toFixed(2)}</td>
                      <td className={tdCls}>{r.dapd.toFixed(2)}</td>
                      <td className={tdCls}>{r.mor41.toFixed(2)}</td>
                      <td className={tdCls}>{r.mobh35.toFixed(2)}</td>
                      <td className={tdCls}>{r.tmb11.toFixed(2)}</td>
                      <td className={tdCls}>{r.tmv3d.toFixed(2)}</td>
                      <td className={tdCls}>{r.rost59.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  )
}
