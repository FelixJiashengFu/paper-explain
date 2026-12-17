import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  ABLATION_VARIANTS,
  BENCHMARK_ROWS,
  BICYCLOBUTANE_ERRORS,
  BICYCLOBUTANE_SPIN,
  DIPOLE_ERRORS,
  TABLE_S6_FUNCTIONALS,
  TABLE_S6_ROWS,
  TABLE_S6_SUBSET_NOTES,
  type AblationVariant,
} from '../data/dm21Data'
import { reportedAblationVariant } from '../engine/dm21Engine'

type Tab = 'headline' | 'subsets' | 'ablation' | 'bicyclobutane' | 'dipole'
type HeadMetric = 'gmtkn55' | 'bbb' | 'qm9'
type DipoleMetric = 'rmsd' | 'mae' | 'max'

const HEAD_META: Record<HeadMetric, { label: string; max: number; ticks: number[] }> = {
  gmtkn55: { label: 'GMTKN55 MoM', max: 4.2, ticks: [0, 1, 2, 3, 4] },
  bbb: { label: 'BBB MAE', max: 80, ticks: [0, 20, 40, 60, 80] },
  qm9: { label: 'QM9 MAE', max: 4.2, ticks: [0, 1, 2, 3, 4] },
}

function functionalColor(name: string): string {
  if (name === 'DM21') return '#059669'
  if (name === 'DM21m') return '#0ea5e9'
  if (name === 'DM21mc') return '#6366f1'
  if (name === 'DM21mu') return '#8b5cf6'
  if (name === 'DSD-PBEP86:D3BJ') return '#334155'
  return '#94a3b8'
}

function maxAbs(row: (typeof BICYCLOBUTANE_ERRORS)[number]): number {
  return Math.max(Math.abs(row.conrotFwd), Math.abs(row.conrotBwd), Math.abs(row.disrotFwd), Math.abs(row.disrotBwd))
}

export function BenchmarkLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [tab, setTab] = useState<Tab>('headline')
  const [headMetric, setHeadMetric] = useState<HeadMetric>('gmtkn55')
  const [subset, setSubset] = useState('MOM')
  const [fc, setFc] = useState(true)
  const [fs, setFs] = useState(true)
  const [ueg, setUeg] = useState(false)
  const [dipoleMetric, setDipoleMetric] = useState<DipoleMetric>('rmsd')

  /* ---------- headline chart ---------- */
  const headChart = useMemo(() => {
    const w = 480
    const h = 280
    const padL = 42
    const padR = 14
    const padT = 22
    const padB = 44
    const meta = HEAD_META[headMetric]
    const y = (v: number) => padT + (1 - v / meta.max) * (h - padT - padB)
    const slot = (w - padL - padR) / BENCHMARK_ROWS.length
    const bw = Math.min(52, slot * 0.56)
    const bars = BENCHMARK_ROWS.map((r, i) => {
      const v = r[headMetric]
      const x = padL + i * slot + (slot - bw) / 2
      return {
        key: r.key,
        label: r.label,
        value: v,
        x,
        y: y(v),
        h: h - padB - y(v),
        color: r.kind === 'dm21' ? '#059669' : r.kind === 'meta-gga' ? '#d97706' : '#3b82f6',
        active: r.kind === 'dm21',
      }
    })
    return { w, h, padL, padR, padT, padB, y, bars, ticks: meta.ticks, meta }
  }, [headMetric])

  /* ---------- Table S6 subset ---------- */
  const subsetRow = TABLE_S6_ROWS.find((r) => r.key === subset) ?? TABLE_S6_ROWS[0]
  const subsetMax = Math.max(...subsetRow.values)

  /* ---------- ablation ---------- */
  const variantId = reportedAblationVariant(fc, fs, ueg)
  const variant: AblationVariant | undefined = ABLATION_VARIANTS.find((v) => v.id === variantId)

  /* ---------- dipole ---------- */
  const dipoleSorted = useMemo(
    () => [...DIPOLE_ERRORS].sort((a, b) => a[dipoleMetric] - b[dipoleMetric]),
    [dipoleMetric],
  )
  const dipoleMax = Math.max(...DIPOLE_ERRORS.map((r) => r[dipoleMetric]))

  const toggle = (which: 'fc' | 'fs' | 'ueg') => {
    if (which === 'fc') setFc((v) => !v)
    if (which === 'fs') setFs((v) => !v)
    if (which === 'ueg') setUeg((v) => !v)
  }
  const loadVariant = (id: string) => {
    const v = ABLATION_VARIANTS.find((x) => x.id === id)
    if (!v) return
    setFc(v.fc)
    setFs(v.fs)
    setUeg(v.ueg)
  }

  return (
    <section id="dm21-benchmarks" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '05 · 基准与消融 · 数字、代价与边界' : '05 · Benchmarks & ablation · Numbers, trade-offs, boundaries'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '三大基准领先、约束缺一不可，但每一项提升都有代价'
            : 'Leader on three benchmarks, every constraint necessary — and every gain has a price'}
        </h2>
        <p className="mt-3 max-w-4xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'GMTKN55 是 55 个子基准的集合（共 1,443 个反应，其中 62 个含超 Kr 原子用 def2-ECP），用来测试对远离训练集的化学任务的泛化；QM9 是 133,857 个至多 9 个重原子的异构体；BBB 是作者自建的键断裂基准（中性二聚体用 FermiNet 变分蒙特卡洛，带电二聚体用 UCCSD(T)/CBS，限制性轨道、整数占据）。作者的结论是：DM21 总体优于最佳传统杂化泛函、逼近双杂化；势垒高度大幅改善且消融显示来自 FC/FS 数据；在分布外的 MB16-43 与 QM9 上也表现良好。下面的实验室把这套证据拆成可点选的四块。'
            : 'GMTKN55 collects 55 sub-benchmarks (1,443 reactions, 62 of them involving atoms beyond Kr with def2-ECP) probing extrapolation far from the training set; QM9 holds 133,857 isomers with up to 9 heavy atoms; BBB is the authors’ own bond-breaking benchmark (FermiNet variational Monte Carlo for neutral dimers, UCCSD(T)/CBS for charged ones, restricted orbitals with integer occupation). The claim: DM21 beats the best traditional hybrids overall and approaches double hybrids; barrier heights improve markedly and ablation traces this to FC/FS data; out-of-distribution MB16-43 and QM9 also look good. The lab below splits this evidence into four clickable pieces.'}
        </p>

        <p className="mt-6 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          {zh ? '交互实验室 4 · 基准仪表盘' : 'Interactive Lab 4 · Benchmark dashboard'}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <GlassTabs<Tab>
            aria-label="Benchmark lab tab"
            size="sm"
            value={tab}
            onValueChange={setTab}
            options={[
              { value: 'headline', label: zh ? '三大基准（Fig. 4B）' : 'Headline (Fig. 4B)' },
              { value: 'subsets', label: zh ? 'GMTKN55 子集（Table S6）' : 'GMTKN55 subsets (Table S6)' },
              { value: 'ablation', label: zh ? '约束消融（Fig. S4）' : 'Ablation (Fig. S4)' },
              { value: 'bicyclobutane', label: zh ? '双环丁烷（Table S4）' : 'Bicyclobutane (Table S4)' },
              { value: 'dipole', label: zh ? '偶极矩（Table S3）' : 'Dipoles (Table S3)' },
            ]}
          />
        </div>

        {/* ------------------------- headline ------------------------- */}
        {tab === 'headline' && (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Fig. 4B · 越低越好（kcal/mol）' : 'Fig. 4B · lower is better (kcal/mol)'}
                </h3>
                <GlassTabs<HeadMetric>
                  aria-label="Headline metric"
                  size="sm"
                  value={headMetric}
                  onValueChange={setHeadMetric}
                  options={[
                    { value: 'gmtkn55', label: 'GMTKN55 MoM' },
                    { value: 'bbb', label: 'BBB' },
                    { value: 'qm9', label: 'QM9' },
                  ]}
                />
              </div>
              <svg viewBox={`0 0 ${headChart.w} ${headChart.h}`} className="mt-2 h-auto w-full" role="img" aria-label="Headline benchmark bars">
                {headChart.ticks.map((t) => (
                  <g key={t}>
                    <line x1={headChart.padL} x2={headChart.w - headChart.padR} y1={headChart.y(t)} y2={headChart.y(t)} stroke="currentColor" strokeOpacity={t === 0 ? 0.4 : 0.12} strokeWidth={0.8} />
                    <text x={headChart.padL - 6} y={headChart.y(t) + 3} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
                      {t}
                    </text>
                  </g>
                ))}
                {headChart.bars.map((b) => (
                  <g key={b.key}>
                    <rect x={b.x} y={b.y} width={Math.min(52, (headChart.w - headChart.padL - headChart.padR) / 5 * 0.56)} height={b.h} rx={3} fill={b.color} opacity={b.active ? 1 : 0.62} stroke={b.active ? 'currentColor' : 'none'} strokeWidth={b.active ? 1.2 : 0} />
                    <text x={b.x + Math.min(52, (headChart.w - headChart.padL - headChart.padR) / 5 * 0.56) / 2} y={b.y - 5} textAnchor="middle" fontSize={10} fontWeight={700} fill="currentColor">
                      {b.value}
                    </text>
                    <text x={b.x + Math.min(52, (headChart.w - headChart.padL - headChart.padR) / 5 * 0.56) / 2} y={headChart.h - 24} textAnchor="middle" fontSize={8.5} fill="currentColor" opacity={0.8}>
                      {b.label}
                    </text>
                  </g>
                ))}
                <text x={headChart.padL} y={12} fontSize={9} fill="currentColor" opacity={0.65}>
                  {headChart.meta.label} (kcal/mol)
                </text>
              </svg>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {headMetric === 'gmtkn55' &&
                  (zh
                    ? 'GMTKN55 的 MoM 等权平均：DM21 1.50，最佳传统杂化 PW6B95:D30 1.98，SCAN 3.63。Table S6 中双杂化 DSD-PBEP86:D3BJ 为 1.35——DM21 是“逼近”双杂化，不是超越。'
                    : 'Equal-weight MoM on GMTKN55: DM21 1.50, best traditional hybrid PW6B95:D30 1.98, SCAN 3.63. Table S6 puts double hybrid DSD-PBEP86:D3BJ at 1.35 — DM21 approaches double hybrids rather than beating them.')}
                {headMetric === 'bbb' &&
                  (zh
                    ? '键断裂基准（BBB）：DM21 13.20，四种传统泛函 52.90–70.28——差距 4–5 倍。注意 Fig. S4B 另列 DM21 为 15.55，见消融页与 06 节。'
                    : 'Bond-breaking benchmark (BBB): DM21 13.20 versus 52.90–70.28 for the four traditional functionals — a 4–5× gap. Note Fig. S4B lists DM21 at 15.55; see the ablation tab and §06.')}
                {headMetric === 'qm9' &&
                  (zh
                    ? 'QM9（133,857 个异构体，参考 G4(MP2)）：DM21 1.66，ωB97X(-V) 2.13，M06-2X 2.20，PW6B95:D30 2.24，SCAN 3.57。Table S6 中 DM21mu 更低（1.01）。'
                    : 'QM9 (133,857 isomers vs G4(MP2)): DM21 1.66, ωB97X(-V) 2.13, M06-2X 2.20, PW6B95:D30 2.24, SCAN 3.57. DM21mu is lower still in Table S6 (1.01).')}
              </p>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'Fig. 4B 全表（kcal/mol）' : 'Fig. 4B full table (kcal/mol)'}
              </h3>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-left text-slate-500 dark:text-slate-400">
                      <th className="py-1.5 font-semibold">{zh ? '泛函' : 'Functional'}</th>
                      <th className="py-1.5 text-right font-semibold">GMTKN55</th>
                      <th className="py-1.5 text-right font-semibold">BBB</th>
                      <th className="py-1.5 text-right font-semibold">QM9</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BENCHMARK_ROWS.map((r) => (
                      <tr key={r.key} className={`border-t border-black/8 dark:border-white/10 ${r.kind === 'dm21' ? 'font-semibold text-emerald-700 dark:text-emerald-400' : 'text-slate-800 dark:text-slate-200'}`}>
                        <td className="py-1.5">{r.label}</td>
                        <td className="py-1.5 text-right font-mono-tech">{r.gmtkn55.toFixed(2)}</td>
                        <td className="py-1.5 text-right font-mono-tech">{r.bbb.toFixed(2)}</td>
                        <td className="py-1.5 text-right font-mono-tech">{r.qm9.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {zh
                  ? 'SCAN(:D3BJ) 与 ωB97X(-V) 取有/无 D3（或 VV10）修正中每项更优者；BBB 中性二聚体为限制性轨道、整数占据；QM9 参考 G4(MP2)。'
                  : 'SCAN(:D3BJ) and ωB97X(-V) take the better of with/without D3 (or VV10) per metric; BBB neutral dimers use restricted orbitals with integer occupation; QM9 references G4(MP2).'}
              </p>
              <div className="mt-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {zh
                  ? '读表要点：DM21 在 BBB 上的优势（13.20 对 52.90–70.28）远大于在 GMTKN55（1.50 对 1.98）和 QM9（1.66 对 2.13）上的优势——约束训练最直接治的就是键断裂/电荷离域这类病。'
                  : 'How to read it: DM21’s edge on BBB (13.20 vs 52.90–70.28) dwarfs its edge on GMTKN55 (1.50 vs 1.98) and QM9 (1.66 vs 2.13) — constraint training most directly cures bond-breaking / charge-delocalisation pathologies.'}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------- subsets ------------------------- */}
        {tab === 'subsets' && (
          <div className="mt-5 flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {TABLE_S6_ROWS.map((r) => (
                <GlassButton
                  key={r.key}
                  size="sm"
                  material={subset === r.key ? 'tinted' : 'clear'}
                  className={subset === r.key ? 'bg-blue-600 text-white' : undefined}
                  onClick={() => setSubset(r.key)}
                >
                  {r.key}
                </GlassButton>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? `Table S6 · ${subset}（kcal/mol，越低越好）` : `Table S6 · ${subset} (kcal/mol, lower is better)`}
                </h3>
                <div className="mt-3 flex flex-col gap-1.5">
                  {TABLE_S6_FUNCTIONALS.map((name, i) => {
                    const value = subsetRow.values[i]
                    const isDm = name.startsWith('DM21')
                    return (
                      <div key={name} className="grid grid-cols-[104px_1fr_46px] items-center gap-2">
                        <span className={`truncate font-mono-tech text-[11px] ${name === 'DM21' ? 'font-semibold text-emerald-700 dark:text-emerald-400' : isDm ? 'text-violet-700 dark:text-violet-300' : 'text-slate-600 dark:text-slate-400'}`}>
                          {name}
                        </span>
                        <div className="h-3 overflow-hidden rounded-full bg-slate-300/35 dark:bg-white/10">
                          <div
                            className="h-full rounded-full transition-[width] duration-150"
                            style={{
                              width: `${Math.max(1.5, (value / subsetMax) * 100)}%`,
                              background: functionalColor(name),
                              opacity: name === 'DM21' ? 1 : 0.75,
                            }}
                          />
                        </div>
                        <span className={`text-right font-mono-tech text-[11px] ${name === 'DM21' ? 'font-semibold text-slate-950 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                          {value.toFixed(2)}
                        </span>
                      </div>
                    )
                  })}
                </div>
                <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {zh
                    ? '列顺序与 Table S6 原表一致：前四列为 DM21 家族（绿/蓝/靛/紫），其后为传统泛函与双杂化（灰）。'
                    : 'Column order follows Table S6: first four are the DM21 family (green/blue/indigo/violet), then traditional functionals and the double hybrid (grey).'}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {zh ? '这一项在说什么' : 'What this subset says'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {TABLE_S6_SUBSET_NOTES[subset]?.[lang] ?? ''}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {zh ? 'GMTKN55 的三种聚合口径（式 S36）' : 'Three GMTKN55 aggregations (Eq. S36)'}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {zh
                      ? 'MoM 对 55 个子集等权；WTMAD-1 给平均反应能 < 7.5 kcal/mol 的子集权重 10、> 75 kcal/mol 的权重 0.1；WTMAD-2 再按子集反应数与平均能量缩放（分母 1,505 为反应总数）。三种口径下 DM21 都优于最佳传统杂化（PW6B95:D3BJ），但都略逊于双杂化 DSD-PBEP86:D3BJ。'
                      : 'MoM weights the 55 subsets equally; WTMAD-1 gives weight 10 to subsets with mean reaction energy < 7.5 kcal/mol and 0.1 to those above 75 kcal/mol; WTMAD-2 further scales by subset size and mean energy (denominator 1,505 = total reactions). On all three DM21 beats the best traditional hybrid (PW6B95:D3BJ) and trails the double hybrid DSD-PBEP86:D3BJ.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------- ablation ------------------------- */}
        {tab === 'ablation' && (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '打开/关闭约束数据，看会得到哪个变体' : 'Switch constraint data on/off to see which variant you get'}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(
                    [
                      { key: 'fc' as const, on: fc, label: 'FC', zh: '分数电荷', en: 'fractional charge' },
                      { key: 'fs' as const, on: fs, label: 'FS', zh: '分数自旋', en: 'fractional spin' },
                      { key: 'ueg' as const, on: ueg, label: 'UEG', zh: '均匀电子气', en: 'uniform electron gas' },
                    ]
                  ).map((c) => (
                    <GlassButton
                      key={c.key}
                      size="sm"
                      material={c.on ? 'tinted' : 'clear'}
                      className={c.on ? 'bg-blue-600 text-white' : undefined}
                      onClick={() => toggle(c.key)}
                    >
                      {c.on ? '✓ ' : '✗ '}
                      {c.label} · {zh ? c.zh : c.en}
                    </GlassButton>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ABLATION_VARIANTS.map((v) => (
                    <GlassButton
                      key={v.id}
                      size="sm"
                      material={variantId === v.id ? 'tinted' : 'clear'}
                      className={variantId === v.id ? 'bg-emerald-600 text-white' : undefined}
                      onClick={() => loadVariant(v.id)}
                    >
                      {v.id}
                    </GlassButton>
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? 'SI S4.1 的消融矩阵：DM21 = FC + FS；DM21m = 都不加；DM21mc = 只加 FC；DM21mu = 只加 UEG。任何其他组合原文没有训练。'
                    : 'SI S4.1 matrix: DM21 = FC + FS; DM21m = neither; DM21mc = FC only; DM21mu = UEG only. No other combination was trained.'}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '四个变体的 BBB（kcal/mol，越低越好）' : 'BBB across the four variants (kcal/mol, lower is better)'}
                </h3>
                <div className="mt-3 flex flex-col gap-2">
                  {ABLATION_VARIANTS.map((v) => (
                    <div key={v.id} className="grid grid-cols-[70px_1fr_46px] items-center gap-2">
                      <span className={`font-mono-tech text-[11px] ${variantId === v.id ? 'font-semibold text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-400'}`}>
                        {v.id}
                      </span>
                      <div className="h-3.5 overflow-hidden rounded-full bg-slate-300/35 dark:bg-white/10">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(v.bbb / 60) * 100}%`,
                            background: v.id === 'DM21' ? '#059669' : '#94a3b8',
                            opacity: variantId === v.id ? 1 : 0.7,
                          }}
                        />
                      </div>
                      <span className="text-right font-mono-tech text-[11px] text-slate-800 dark:text-slate-200">{v.bbb}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? 'FC、FS 缺一不可：去掉任一项（或两项）BBB 从 15.55 跳到 50.56–54.06。但注意 GMTKN55 与 QM9 上 DM21m（1.28 / 1.33）其实优于 DM21（1.50 / 1.66），DM21mu 更是 1.25 / 1.01——约束换的是 BBB 与定性正确性，不是所有指标单调变好。'
                    : 'Both FC and FS are required: dropping either (or both) jumps BBB from 15.55 to 50.56–54.06. Yet on GMTKN55/QM9 DM21m (1.28 / 1.33) actually beats DM21 (1.50 / 1.66), and DM21mu reaches 1.25 / 1.01 — constraints buy BBB and qualitative correctness, not monotone gains everywhere.'}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              {variant ? (
                <>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">{variant.id}</h3>
                    <span className="rounded-full border border-blue-500/30 bg-blue-500/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                      FC {variant.fc ? '✓' : '✗'} · FS {variant.fs ? '✓' : '✗'} · UEG {variant.ueg ? '✓' : '✗'}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                    <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">{variant.bbb.toFixed(2)}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400">BBB (kcal/mol)</div>
                    </div>
                    <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">{variant.gmtkn55.toFixed(2)}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400">GMTKN55 MoM</div>
                    </div>
                    <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="font-mono-tech text-xl font-semibold text-slate-950 dark:text-white">{variant.qm9.toFixed(2)}</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400">QM9 MAE</div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">H₂⁺</div>
                      <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{variant.h2plus[lang]}</p>
                    </div>
                    <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">H₂</div>
                      <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{variant.h2[lang]}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {variant.id === 'DM21' &&
                      (zh
                        ? '唯一同时具备 FC 与 FS 的变体：H₂⁺ 与 H₂ 两条解离曲线都正确，BBB 15.55，双环丁烷四个势垒误差全部 ≤ 4 kcal/mol（见下一标签页）。代价是 GMTKN55 / QM9 比 DM21m 略高。'
                        : 'The only variant with both FC and FS: both H₂⁺ and H₂ dissociate correctly, BBB 15.55, and all four bicyclobutane barrier errors stay ≤ 4 kcal/mol (next tab). The price is slightly higher GMTKN55 / QM9 than DM21m.')}
                    {variant.id === 'DM21m' &&
                      (zh
                        ? '纯分子数据训练：GMTKN55 1.28、QM9 1.33 是四个变体里的中游水平，但 H₂⁺ 平台停在约 −30 kcal/mol（电荷离域）、H₂ 平台高到约 +65 kcal/mol，BBB 53.18——一旦需要正确的分数电子行为就崩。'
                        : 'Molecular data only: GMTKN55 1.28 and QM9 1.33 look fine, but H₂⁺ plateaus near −30 kcal/mol (charge delocalisation) and H₂ near +65 kcal/mol, with BBB 53.18 — it collapses whenever correct fractional-electron behaviour is needed.')}
                    {variant.id === 'DM21mc' &&
                      (zh
                        ? '只加 FC：H₂⁺ 解离正确，但 H₂ 平台仍高（约 +70 kcal/mol），BBB 54.06——说明只修 FC 救不了闭壳层拉伸与双自由基势垒。'
                        : 'FC only: H₂⁺ dissociates correctly, but H₂ still plateaus high (≈ +70 kcal/mol) and BBB stays at 54.06 — fixing FC alone cannot cure stretched closed shells or diradical barriers.')}
                    {variant.id === 'DM21mu' &&
                      (zh
                        ? '只加均匀电子气约束（无 FC/FS）：QM9 1.01、GMTKN55 1.25 是四个变体里最好的，但 H₂⁺/H₂ 与 BBB（50.56）依旧失败——UEG 约束提升的是基准精度（尤其是张力笼状烃），不是分数电子行为。'
                        : 'UEG only (no FC/FS): QM9 1.01 and GMTKN55 1.25 are the best of the four, yet H₂⁺/H₂ and BBB (50.56) still fail — the UEG constraint sharpens benchmark accuracy (especially strained cages), not fractional-electron behaviour.')}
                  </p>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 py-8 text-center">
                  <div className="font-mono-tech text-4xl">∅</div>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                    {zh ? '这个约束组合原文没有训练' : 'This constraint combination was not trained in the paper'}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {zh
                      ? 'SI S4.1 只训练了四个变体：DM21（FC+FS）、DM21m（无）、DM21mc（仅 FC）、DM21mu（仅 UEG）。请切换开关或点上方变体按钮。'
                      : 'SI S4.1 trained only four variants: DM21 (FC+FS), DM21m (none), DM21mc (FC only), DM21mu (UEG only). Flip the toggles or pick a variant above.'}
                  </p>
                </div>
              )}
              <p className="mt-4 rounded-xl border border-dashed border-black/15 p-3 text-[11px] leading-relaxed text-slate-600 dark:border-white/20 dark:text-slate-400">
                {zh
                  ? '口径提醒：Fig. S4B 的 BBB 列写 DM21 15.55，而正文 Fig. 4B 写 13.20（两表 GMTKN55 与 QM9 一致）。本页消融与全表用 15.55，主图用 13.20，并在 06 节列出差异。'
                  : 'Convention note: Fig. S4B’s BBB column lists DM21 as 15.55, while main-text Fig. 4B lists 13.20 (GMTKN55 and QM9 agree across both). This tab and the tables use 15.55; the headline chart uses 13.20; §06 records the discrepancy.'}
              </p>
            </div>
          </div>
        )}

        {/* ------------------------- bicyclobutane ------------------------- */}
        {tab === 'bicyclobutane' && (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-8 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? 'Table S4 · 双环丁烷 →  gauche-丁二烯 势垒误差（kcal/mol，相对扩散蒙特卡洛）' : 'Table S4 · bicyclobutane → gauche-butadiene barrier errors (kcal/mol, vs diffusion Monte Carlo)'}
              </h3>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[620px] text-xs">
                  <thead>
                    <tr className="text-slate-500 dark:text-slate-400">
                      <th className="py-1.5 text-left font-semibold">{zh ? '泛函' : 'Functional'}</th>
                      <th className="py-1.5 text-right font-semibold">{zh ? '同旋 fwd' : 'conrot fwd'}</th>
                      <th className="py-1.5 text-right font-semibold">{zh ? '同旋 bwd' : 'conrot bwd'}</th>
                      <th className="py-1.5 text-right font-semibold">{zh ? '对旋 fwd' : 'disrot fwd'}</th>
                      <th className="py-1.5 text-right font-semibold">{zh ? '对旋 bwd' : 'disrot bwd'}</th>
                      <th className="py-1.5 text-left font-semibold">max |e|</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BICYCLOBUTANE_ERRORS.map((r) => {
                      const m = maxAbs(r)
                      const cls =
                        r.family === 'dm21'
                          ? 'bg-emerald-500/[0.08] font-semibold text-emerald-700 dark:text-emerald-400'
                          : r.family === 'dm21-variant'
                            ? 'text-violet-700 dark:text-violet-300'
                            : 'text-slate-800 dark:text-slate-200'
                      return (
                        <tr key={r.name} className={`border-t border-black/8 dark:border-white/10 ${cls}`}>
                          <td className="py-1.5">{r.name}</td>
                          <td className="py-1.5 text-right font-mono-tech">{r.conrotFwd.toFixed(2)}</td>
                          <td className="py-1.5 text-right font-mono-tech">{r.conrotBwd.toFixed(2)}</td>
                          <td className="py-1.5 text-right font-mono-tech">{r.disrotFwd.toFixed(2)}</td>
                          <td className="py-1.5 text-right font-mono-tech">{r.disrotBwd.toFixed(2)}</td>
                          <td className="py-1.5 pl-3">
                            <div className="flex items-center gap-2">
                              <div className="h-2.5 w-24 overflow-hidden rounded-full bg-slate-300/35 dark:bg-white/10">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${Math.min(100, (m / 30) * 100)}%`,
                                    background: m <= 4 ? '#059669' : r.family === 'dm21-variant' ? '#8b5cf6' : '#94a3b8',
                                  }}
                                />
                              </div>
                              <span className="font-mono-tech text-[11px]">{m.toFixed(2)}</span>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                {zh
                  ? '误差 = 泛函势垒 − DMC 参考势垒（非限制性轨道，def2-QZVP 基组；DMC 参考来自 Berner & Lüchow 2010）。fwd / bwd 为正向与逆向反应。'
                  : 'Error = functional barrier − DMC reference (unrestricted ansatz, def2-QZVP; DMC reference from Berner & Lüchow 2010). fwd / bwd are forward and backward reactions.'}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '唯一全部 |误差| ≤ 4 kcal/mol 的泛函' : 'The only functional with all |errors| ≤ 4 kcal/mol'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {zh
                    ? 'DM21 最大误差 2.67 kcal/mol（对旋 bwd），同旋 fwd 仅 2.36。DM21m 9.93、DM21mc 10.62、DM21mu 8.64——去掉 FS 的变体全部崩盘；传统杂化 M06-2X 12.81、ωB97X-V 11.89。'
                    : 'DM21’s worst error is 2.67 kcal/mol (disrot bwd) with conrot fwd at 2.36. DM21m 9.93, DM21mc 10.62, DM21mu 8.64 — every variant lacking FS fails; hybrids M06-2X 12.81 and ωB97X-V 11.89.'}
                </p>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '⟨S²⟩ 与措辞不一致（Table S5）' : '⟨S²⟩ and a wording conflict (Table S5)'}
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>• ⟨S²⟩ conrotatory = {BICYCLOBUTANE_SPIN.conrotatory.toFixed(2)}</li>
                  <li>• ⟨S²⟩ disrotatory = {BICYCLOBUTANE_SPIN.disrotatory.toFixed(2)}</li>
                  <li>
                    {zh
                      ? '• 主文写“disrotatory 过渡态被高估”，但 Fig. 3C 图注写 conrotatory、Table S4 最大杂化误差也在 conrotatory fwd——本页按表格原值展示并在 06 节标注。'
                      : '• Main text says the disrotatory TS is overestimated, yet Fig. 3C’s caption says conrotatory and Table S4 puts the largest hybrid errors on conrotatory fwd — tables are shown verbatim and flagged in §06.'}
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '为什么过渡态势垒能改善？' : 'Why do barrier heights improve?'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '训练集里没有任何过渡态。正文与消融实验把势垒改善归因于 FC/FS 数据：带双自由基特征的过渡态是非限制性单重态、⟨S²⟩ 介于 0 与 1 之间（自旋部分离域），FS 误差大的泛函会高估它。SI S7.3 对 4,000 个自动生成的过渡态中 537 个 ⟨S²⟩ > 0 的体系加 100 个 ⟨S²⟩ = 0 的对照做 DM21 vs M06-2X 比较（Fig. S9），显示 ⟨S²⟩ 非零时杂化泛函系统性给出更高势垒。'
                    : 'No transition states were in training. The main text and ablation attribute the barrier gains to FC/FS data: diradical-like transition states are unrestricted singlets with ⟨S²⟩ between 0 and 1 (partially delocalised spin), which functionals with large FS error overestimate. SI S7.3 compares DM21 with M06-2X on 537 of 4,000 automatically generated transition states with ⟨S²⟩ > 0 plus 100 with ⟨S²⟩ = 0 (Fig. S9): hybrids systematically give higher barriers when ⟨S²⟩ ≠ 0.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------- dipole ------------------------- */}
        {tab === 'dipole' && (
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Table S3 · 152 个偶极矩的相对误差（%，越低越好）' : 'Table S3 · relative errors on 152 dipole moments (%, lower is better)'}
                </h3>
                <GlassTabs<DipoleMetric>
                  aria-label="Dipole metric"
                  size="sm"
                  value={dipoleMetric}
                  onValueChange={setDipoleMetric}
                  options={[
                    { value: 'rmsd', label: 'RMSD' },
                    { value: 'mae', label: 'MAE' },
                    { value: 'max', label: 'MAX' },
                  ]}
                />
              </div>
              <div className="mt-3 flex flex-col gap-1.5">
                {dipoleSorted.map((r) => (
                  <div key={r.name} className="grid grid-cols-[76px_1fr_48px] items-center gap-2">
                    <span className={`font-mono-tech text-[11px] ${r.name === 'DM21' ? 'font-semibold text-emerald-700 dark:text-emerald-400' : r.family === 'dm21-variant' ? 'text-violet-700 dark:text-violet-300' : 'text-slate-600 dark:text-slate-400'}`}>
                      {r.name}
                    </span>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-300/35 dark:bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(2, (r[dipoleMetric] / dipoleMax) * 100)}%`,
                          background: r.name === 'DM21' ? '#059669' : r.family === 'dm21-variant' ? '#8b5cf6' : '#94a3b8',
                        }}
                      />
                    </div>
                    <span className={`text-right font-mono-tech text-[11px] ${r.name === 'DM21' ? 'font-semibold text-slate-950 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                      {r[dipoleMetric].toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {zh
                  ? '相对正则化误差 η = (μ − μ_ref)/max(μ_ref, 1 debye) × 100%；参考值 CCSD(T)/CBS。训练密度来自 B3LYP，但 DM21 的偶极矩误差（RMSD 4.62%）显著优于 B3LYP（7.13%），说明自洽密度本身质量更高。'
                  : 'Relative regularised error η = (μ − μ_ref)/max(μ_ref, 1 debye) × 100%; reference CCSD(T)/CBS. Training densities come from B3LYP, yet DM21’s dipole errors (RMSD 4.62%) clearly beat B3LYP (7.13%), indicating higher-quality self-consistent densities.'}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '密度质量与“密度 vs 能量”之辩' : 'Density quality and the density-vs-energy debate'}
                </h3>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    {zh
                      ? 'Table S3：DM21 RMSD 4.62 / MAE 3.20 / MAX 18.30，三项都是表内最佳或接近最佳；B3LYP 7.13 / 4.11 / 45.66，PBE 11.70 / 8.30 / 45.14。'
                      : 'Table S3: DM21 RMSD 4.62 / MAE 3.20 / MAX 18.30, best or near-best on all three; B3LYP 7.13 / 4.11 / 45.66, PBE 11.70 / 8.30 / 45.14.'}
                  </li>
                  <li>
                    {zh
                      ? 'Table S1（W4-11）：固定泛函、换输入密度，误差标准偏差仅 0.10–0.65 kcal/mol；固定密度、换能量泛函，标准偏差 3.83–4.24 kcal/mol——决定误差的是能量泛函，不是密度来源，所以训练用 B3LYP 密度是合理的。'
                      : 'Table S1 (W4-11): fixing the functional and swapping the input density changes errors by only 0.10–0.65 kcal/mol s.d.; fixing the density and swapping the energy functional changes them by 3.83–4.24 kcal/mol — the energy functional drives the error, not the density source, justifying B3LYP training densities.'}
                  </li>
                  <li>
                    {zh
                      ? '但作者补充：FC 误差会导致密度的定性错误（Fig. 3A 的电荷离域、Fig. S7 的 HOMO 投影偏离），所以“密度来源不敏感”不能推广成“密度永远正确”。'
                      : 'The authors add a caveat: FC errors can still cause qualitative density errors (charge delocalisation in Fig. 3A, HOMO-projection deviations in Fig. S7), so “density-source insensitivity” is not “densities are always right”.'}
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? 'Table S1 的方差分解（18 原子表见 06 节）' : 'Table S1 variance decomposition (18-atom table in §06)'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '本页 06 节给出 Table S1 完整 7×8 矩阵，并用总体标准差复核了每行、每列的 st.dev.（最大偏差 < 0.01 kcal/mol），确认了“换能量泛函 ~12× 比换密度更敏感”的结论。'
                    : '§06 shows the full 7×8 Table S1 matrix and re-derives every row/column st.dev. as a population standard deviation (max deviation < 0.01 kcal/mol), confirming that swapping the energy functional matters ≈12× more than swapping the density.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </GlassCard>
    </section>
  )
}
