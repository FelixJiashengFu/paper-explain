import { BarChart3, CheckCheck, Gauge } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  EXACTNESS_TESTS,
  STORAGE_BENCHMARK_DATA,
  TABLE1_SYSTEMS,
  TABLE2_BENCHMARKS,
  TABLE3_FEP_PHASES,
} from '../data/schurCaspt2Data'

type PhaseMetric = 'read' | 'write' | 'total'

export function SchurBenchmarksSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [phaseMetric, setPhaseMetric] = useState<PhaseMetric>('read')

  const maxPhaseVal =
    phaseMetric === 'read' ? 440 : phaseMetric === 'write' ? 190 : 625

  const getPhaseVal = (cell: { read: number | null; write: number | null }) => {
    const r = cell.read ?? 0
    const w = cell.write ?? 0
    if (phaseMetric === 'read') return r
    if (phaseMetric === 'write') return w
    return r + w
  }

  return (
    <section id="schur-benchmarks" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.62 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              <BarChart3 className="size-3.5" />
              <span>
                {zh
                  ? '§3–4.4 · 严格核验 Tables 1–3、慢盘实测与解析梯度基准'
                  : '§3–4.4 · Verified Tables 1–3, HDD vs NVMe Study & Analytic Gradients'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '铁系分子全表核验：从 62 GB NVMe 到 115 MB/s 机械硬盘的 4.2× 实测飞跃'
                : 'Verified Benchmarks: From 62 GB NVMe to a 4.2× Speedup on a 115 MB/s Hard Disk'}
            </h2>
          </div>
          <GlassBadge className="bg-blue-600/12 text-blue-800 dark:bg-blue-400/15 dark:text-blue-300">
            Core i9-14900K · 12 OpenMP · MOLCAS_MEM=24 GB
          </GlassBadge>
        </div>

        {/* Table 1 & Table 2 */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 sm:text-base dark:text-white">
                {zh
                  ? 'Table 1 · 基准体系轨道空间与振幅规模（ANO-RCC-VDZP / acCD RI / CAS(6,5) Fe 3d）'
                  : 'Table 1 · Benchmark Systems, Orbital Spaces & Amplitude Breakdown'}
              </h3>
              <span className="font-mono-tech text-[11px] text-slate-500">
                {zh ? '已去除线性相关性' : 'After linear-dependency removal'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-black/10 font-mono-tech text-[11px] text-slate-500 uppercase dark:border-white/12 dark:text-slate-400">
                    <th className="py-2 pr-3">{zh ? '体系' : 'System'}</th>
                    <th className="py-2 pr-3">n_bas</th>
                    <th className="py-2 pr-3">fro / inact / act / sec</th>
                    <th className="py-2 pr-3">{zh ? '总振幅数' : 'Amplitudes'}</th>
                    <th className="py-2 pr-3">Case H</th>
                    <th className="py-2">{zh ? '其余最大类' : 'Largest Other Case'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 dark:divide-white/8">
                  {TABLE1_SYSTEMS.map((row) => (
                    <tr key={row.id} className="text-slate-800 dark:text-slate-200">
                      <td className="py-2.5 pr-3 font-semibold">
                        {row.name[lang]}
                        <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400">
                          {row.spinState[lang]}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-mono-tech tabular-nums">{row.nBas}</td>
                      <td className="py-2.5 pr-3 font-mono-tech tabular-nums">
                        {row.fro} / {row.inact} / {row.act} / {row.sec}
                      </td>
                      <td className="py-2.5 pr-3 font-mono-tech font-semibold tabular-nums">
                        {row.amplitudes.toLocaleString()}
                      </td>
                      <td className="py-2.5 pr-3 font-mono-tech font-bold text-blue-700 tabular-nums dark:text-blue-400">
                        {row.caseHPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 font-mono-tech tabular-nums">
                        {row.largestOther.toLocaleString()} ({row.largestOtherLabel})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2 */}
          <div className="rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 sm:text-base dark:text-white">
                {zh
                  ? 'Table 2 · CASPT2 能量基准（12 线程，NVMe 工作目录，三次运行中位数）'
                  : 'Table 2 · CASPT2 Energy Benchmarks (12 Threads, NVMe Scratch, Medians of 3 Runs)'}
              </h3>
              <span className="font-mono-tech text-[11px] text-slate-500">
                read / written = CASPT2 · dev. wr. = {zh ? '全作业物理设备写入' : 'whole-job device'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-black/10 font-mono-tech text-[11px] text-slate-500 uppercase dark:border-white/12 dark:text-slate-400">
                    <th className="py-2 pr-3">{zh ? '体系' : 'System'}</th>
                    <th className="py-2 pr-3">{zh ? '求解器' : 'Solver'}</th>
                    <th className="py-2 pr-3">E2 (Eₕ)</th>
                    <th className="py-2 pr-3">it.</th>
                    <th className="py-2 pr-3">read (GB)</th>
                    <th className="py-2 pr-3">written (GB)</th>
                    <th className="py-2 pr-3">dev. wr. (GB)</th>
                    <th className="py-2 pr-3">RSS (GB)</th>
                    <th className="py-2">time (s)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 dark:divide-white/8">
                  {TABLE2_BENCHMARKS.map((row) => {
                    const isBest = row.solverKey === 'hdirect'
                    return (
                      <tr
                        key={row.id}
                        className={
                          isBest
                            ? 'bg-emerald-500/8 font-medium text-slate-950 dark:text-white'
                            : 'text-slate-800 dark:text-slate-200'
                        }
                      >
                        <td className="py-2 pr-3 font-medium">{row.systemLabel[lang]}</td>
                        <td className="py-2 pr-3">{row.solverLabel[lang]}</td>
                        <td className="py-2 pr-3 font-mono-tech text-xs tabular-nums">{row.e2Str}</td>
                        <td className="py-2 pr-3 font-mono-tech tabular-nums">{row.iterations}</td>
                        <td className="py-2 pr-3 font-mono-tech font-semibold tabular-nums">
                          {row.readGB.toFixed(1)}
                        </td>
                        <td className="py-2 pr-3 font-mono-tech font-semibold tabular-nums">
                          {row.writtenGB.toFixed(1)}
                        </td>
                        <td className="py-2 pr-3 font-mono-tech tabular-nums">
                          {row.deviceWriteGB.toFixed(1)}
                        </td>
                        <td className="py-2 pr-3 font-mono-tech tabular-nums">
                          {row.rssGB.toFixed(2)}
                        </td>
                        <td className="py-2 font-mono-tech font-bold tabular-nums">
                          {row.timeSec}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Table 3 Interactive Per-Phase Breakdown SVG */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/60 p-5 sm:p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                {zh
                  ? 'Table 3 · FeP 分阶段 I/O 解剖：439 GB 的迭代洪峰如何坍缩？'
                  : 'Table 3 · FeP Per-Phase I/O Breakdown (GB)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {zh
                  ? '迭代阶段读/写从 439.0/184.6 跌至 87.7/45.6 GB（4.7×）；HDIRect 再将迭代外读取从 60 GB 压至 14 GB'
                  : 'Solver iterations drop 439.0/184.6 → 87.7/45.6 GB (4.7×); HDIRect further cuts outside-iteration reads from 60 to 14 GB'}
              </p>
            </div>
            <GlassTabs<PhaseMetric>
              aria-label={zh ? 'I/O 视图指标' : 'I/O metric'}
              size="sm"
              value={phaseMetric}
              onValueChange={setPhaseMetric}
              options={[
                { value: 'read', label: zh ? '读取 Read (GB)' : 'Read (GB)' },
                { value: 'write', label: zh ? '写入 Written (GB)' : 'Written (GB)' },
                { value: 'total', label: zh ? '总流量 Read+Write' : 'Total (GB)' },
              ]}
            />
          </div>

          <svg
            viewBox="0 0 680 280"
            className="w-full overflow-visible"
            role="img"
            aria-label={zh ? 'FeP 各计算阶段磁盘读写对比图' : 'FeP per-phase I/O comparison chart'}
          >
            {/* Legend */}
            <g transform="translate(230, 10)">
              <rect x="0" y="0" width="12" height="10" rx="2" fill="#ef4444" />
              <text x="17" y="9" fontSize="10.5" fill={isDark ? '#cbd5e1' : '#334155'}>
                standard
              </text>
              <rect x="92" y="0" width="12" height="10" rx="2" fill="#2563eb" />
              <text x="109" y="9" fontSize="10.5" fill={isDark ? '#cbd5e1' : '#334155'}>
                Schur
              </text>
              <rect x="172" y="0" width="12" height="10" rx="2" fill="#10b981" />
              <text x="189" y="9" fontSize="10.5" fill={isDark ? '#cbd5e1' : '#334155'}>
                Schur, HDIRect
              </text>
            </g>

            {TABLE3_FEP_PHASES.map((row, idx) => {
              const yBase = 34 + idx * 34
              const xStart = 215
              const maxW = 395
              const vStd = getPhaseVal(row.standard)
              const vSchur = getPhaseVal(row.schur)
              const vHdir = getPhaseVal(row.hdirect)

              const wStd = (vStd / maxPhaseVal) * maxW
              const wSchur = (vSchur / maxPhaseVal) * maxW
              const wHdir = (vHdir / maxPhaseVal) * maxW

              return (
                <g key={row.id}>
                  <text
                    x="205"
                    y={yBase + 16}
                    textAnchor="end"
                    fontSize="10.5"
                    fontWeight={row.isIterationPhase ? '700' : '500'}
                    fill={
                      row.isIterationPhase
                        ? isDark
                          ? '#93c5fd'
                          : '#1d4ed8'
                        : isDark
                          ? '#cbd5e1'
                          : '#334155'
                    }
                  >
                    {row.phase[lang]}
                  </text>

                  {/* Standard bar */}
                  <rect x={xStart} y={yBase} width={Math.max(1, wStd)} height="7.5" rx="2" fill="#ef4444" />
                  <text x={xStart + wStd + 5} y={yBase + 7} fontSize="9" fill="#ef4444" fontFamily="ui-monospace, monospace">
                    {vStd === 0 ? '—' : vStd.toFixed(1)}
                  </text>

                  {/* Schur bar */}
                  <rect x={xStart} y={yBase + 9} width={Math.max(1, wSchur)} height="7.5" rx="2" fill="#2563eb" />
                  <text x={xStart + wSchur + 5} y={yBase + 16} fontSize="9" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontFamily="ui-monospace, monospace">
                    {vSchur.toFixed(1)}
                  </text>

                  {/* HDIRect bar */}
                  <rect x={xStart} y={yBase + 18} width={Math.max(1, wHdir)} height="7.5" rx="2" fill="#10b981" />
                  <text x={xStart + wHdir + 5} y={yBase + 25} fontSize="9" fill={isDark ? '#6ee7b7' : '#047857'} fontFamily="ui-monospace, monospace">
                    {vHdir.toFixed(1)}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Section 4.4 NVMe vs Desktop HDD + Analytic Gradients */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/60 p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center gap-2">
              <Gauge className="size-4 text-rose-600 dark:text-rose-400" />
              <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '§4.4 慢盘实测：NVMe (62 GB 缓存) vs 桌面 HDD (115 MB/s, 8 GB 限存)'
                  : '§4.4 Slow Storage: NVMe (62 GB Cache) vs Desktop HDD (115 MB/s, 8 GB Cap)'}
              </h3>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '一旦脱离大容量页缓存保护，省下的每 GB 流量直接转化为墙上时间：标准求解器在 HDD 上耗时中位数 37.8 min（波动 34–52 min），HDIRect 仅需 8.9 min（4.2× 加速）！'
                : 'Without a giant OS page cache, saved I/O translates straight into wall time: on a 115 MB/s desktop HDD capped at 8 GB total RAM, standard PCG takes 37.8 min (34–52 min range) vs 8.9 min for HDIRect (4.2× speedup).'}
            </p>

            <svg
              viewBox="0 0 460 185"
              className="w-full overflow-visible"
              role="img"
              aria-label={zh ? 'NVMe 与机械硬盘 FeP 耗时对比' : 'NVMe vs HDD FeP runtime comparison'}
            >
              {STORAGE_BENCHMARK_DATA.fepEnergyComparison.map((item, idx) => {
                const y = 32 + idx * 50
                const wNvme = (item.nvmeMin / 40) * 300
                const wHdd = (item.hddMin / 40) * 300
                return (
                  <g key={item.solver}>
                    <text x="8" y={y + 12} fontSize="11" fontWeight="700" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                      {item.label[lang]}
                    </text>

                    {/* NVMe bar */}
                    <rect x="132" y={y - 3} width={wNvme} height="12" rx="3" fill="#2563eb" />
                    <text x={138 + wNvme} y={y + 7} fontSize="10" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontFamily="ui-monospace, monospace">
                      NVMe: {item.nvmeMin} min
                    </text>

                    {/* HDD bar */}
                    <rect x="132" y={y + 12} width={wHdd} height="12" rx="3" fill={idx === 0 ? '#ef4444' : '#10b981'} />
                    <text
                      x={138 + wHdd}
                      y={y + 22}
                      fontSize="10"
                      fontWeight="700"
                      fill={idx === 0 ? '#ef4444' : isDark ? '#6ee7b7' : '#047857'}
                      fontFamily="ui-monospace, monospace"
                    >
                      HDD: {item.hddMin} min {idx > 0 ? `(${item.speedupVsStandardHDD}×)` : `(${item.hddRange})`}
                    </text>
                  </g>
                )
              })}
            </svg>

            <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/8 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="text-amber-800 dark:text-amber-300">
                {zh ? '页缓存压力测试：' : 'Page-Cache Stress Test:'}
              </strong>{' '}
              {STORAGE_BENCHMARK_DATA.pageCacheStressNote[lang]}
            </div>
          </div>

          {/* Analytic Gradient & Exactness Summary */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/60 p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <CheckCheck className="size-4 text-emerald-700 dark:text-emerald-400" />
                <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                  {zh ? '§4.1 & §4.3 · 全变体精确性验证与 FeP 解析梯度' : '§4.1 & §4.3 · Exactness Across Variants & FeP Analytic Gradients'}
                </h3>
              </div>
              <div className="mb-3 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-black/8 bg-white/75 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? 'FeP 梯度读/写' : 'FeP Grad I/O'}
                  </div>
                  <div className="font-mono-tech text-xs font-bold text-blue-700 dark:text-blue-400">
                    332/160 → 205/102 GB
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/75 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? 'FeP 梯度耗时' : 'FeP Grad Time'}
                  </div>
                  <div className="font-mono-tech text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    18.7 → 17.6 min
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/75 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? '密度展开优化 RSS' : 'Density Unfold RSS'}
                  </div>
                  <div className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">
                    6.4 → 9.4 → 8.0 GB
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-black/10 font-mono-tech text-[10.5px] text-slate-500 uppercase dark:border-white/12 dark:text-slate-400">
                      <th className="py-1.5 pr-2">{zh ? '测试体系' : 'System'}</th>
                      <th className="py-1.5 pr-2">{zh ? '变体与设定' : 'Setup'}</th>
                      <th className="py-1.5">{zh ? '能量 / 梯度一致性' : 'Energy & Gradient Agreement'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/6 dark:divide-white/8">
                    {EXACTNESS_TESTS.map((row, idx) => (
                      <tr key={idx} className="text-slate-800 dark:text-slate-200">
                        <td className="py-2 pr-2 font-semibold whitespace-nowrap">{row.molecule[lang]}</td>
                        <td className="py-2 pr-2 text-[11px] text-slate-600 dark:text-slate-400">
                          {row.setup[lang]}
                        </td>
                        <td className="py-2 text-[11px]">
                          <div>{row.energyAgreement[lang]}</div>
                          <div className="text-emerald-700 dark:text-emerald-400">
                            {row.gradientAgreement[lang]}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
