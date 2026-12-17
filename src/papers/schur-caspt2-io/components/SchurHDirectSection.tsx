import { HardDriveDownload, MemoryStick, Terminal } from 'lucide-react'
import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassBadge, GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  OPENMOLCAS_MODES,
  TABLE2_BENCHMARKS,
  type OpenMolcasModePreset,
} from '../data/schurCaspt2Data'

export function SchurHDirectSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [selectedMode, setSelectedMode] = useState<OpenMolcasModePreset['key']>('hdirect')

  const activePreset =
    OPENMOLCAS_MODES.find((m) => m.key === selectedMode) ?? OPENMOLCAS_MODES[2]
  const fepRows = TABLE2_BENCHMARKS.filter((r) => r.systemId === 'fep')
  const matchedFepRow = activePreset.fepRowId
    ? fepRows.find((r) => r.id === activePreset.fepRowId)
    : null

  return (
    <section id="schur-hdirect" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.62 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
              <MemoryStick className="size-3.5" />
              <span>
                {zh
                  ? '§2.3 & §2.4 · 无盘化 Case H（HDIRect）与分块流式重建（HDMAx / HDCHunks）'
                  : '§2.3 & §2.4 · Storage-Free Case H (HDIRect) & Chunking (HDMAx / HDCHunks)'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? 'Eq. (6) 化简一切下游需求：让 Case H 彻底不落盘'
                : 'Eq. (6) Simplifies Everything Downstream: Keeping Case H Off Disk Forever'}
            </h2>
          </div>
          <GlassBadge className="bg-emerald-600/12 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300">
            {zh ? '输出检查：H 块读写 = 0' : 'Test Suite Check: 0 H-Blocks on Disk'}
          </GlassBadge>
        </div>

        {/* Eq. 6 and 4 scalar products */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-bold text-slate-800 dark:text-slate-200">
                {zh ? 'Eq. (6) 消去耦合交叉项 h = A_HR x_R' : 'Eq. (6) Eliminates Cross-Coupling h = A_HR x_R'}
              </span>
              <span className="font-mono-tech text-[11px] text-slate-500">§2.3</span>
            </div>
            <MathFormula
              display
              tex="\mathbf{h} = \mathbf{A}_{\mathrm{HR}}\mathbf{x}_{\mathrm{R}} \stackrel{\text{Eq.(5)}}{=} \mathbf{b}_{\mathrm{H}} - \mathbf{D}_{\mathrm{H}}\mathbf{x}_{\mathrm{H}}"
            />
            <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {zh
                ? '借助 RI 三指标积分，b_H 任意分块都能实时由 Cholesky 矢量在线重构。下游计算 E₂、波函数范数、能级移动变分能量时，通过 Eq. (6) 只需累加以下 4 个标量积——用完即可释放块内存！'
                : 'With RI integrals, any block of b_H is formed from three-index Cholesky vectors on demand. Using Eq. (6), downstream E₂, norm, and variational shift corrections need only four scalar products, computed block by block:'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { tex: '\\mathbf{b}_{\\mathrm{H}} \\cdot \\mathbf{x}_{\\mathrm{H}}', desc: zh ? '二阶能量与多态耦合' : 'E₂ & MS overlap' },
                { tex: '\\mathbf{x}_{\\mathrm{H}} \\cdot \\mathbf{x}_{\\mathrm{H}}', desc: zh ? '一阶波函数范数' : '|Ψ₁⟩ norm' },
                { tex: '\\mathbf{x}_{\\mathrm{H}} \\cdot \\mathbf{D}_{\\mathrm{H}}\\mathbf{x}_{\\mathrm{H}}', desc: zh ? '移动后对角泛函项' : 'Shifted diagonal term' },
                { tex: '\\mathbf{x}_{\\mathrm{H}} \\cdot \\mathbf{D}_{\\mathrm{H}}^0\\mathbf{x}_{\\mathrm{H}}', desc: zh ? '变分能级移动修正' : 'Variational E₂ shift' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-black/8 bg-white/75 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <MathFormula tex={item.tex} />
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '补充妙处：由于 Case H 不含活性轨道指标，两个参考态之间的跃迁密度就是它们的态重叠，多态有效哈密顿矩阵元仅需“态重叠 × (b_H·x_H)”。'
                : 'Bonus for MS/XMS-CASPT2: because Case H has zero active indices, inter-state transition densities reduce to reference-state overlaps, entering H_eff only via overlap × (b_H · x_H).'}
            </p>
          </div>

          {/* 2-Copy Memory Lifecycle SVG */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.03]">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '全内存模式：双拷贝角色切换与梯度峰值优化（9.4 → 8.0 GB）'
                  : 'Whole-Block In-Memory Mode: 2-Copy Reuse & Gradient Peak Optimization'}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '内存充足时保留两份 Case H 缓冲（FeP 合计 3.2 GB）：迭代期与收敛期无缝接管，梯度消费者通过原地读取与密度块展开将梯度总 RSS 从 9.4 GB 压至 8.0 GB。'
                  : 'When RAM suffices, two Case H buffers (3.2 GB total for FeP) switch roles seamlessly across phases; in-place reads and block-wise unfolding in density code lower gradient peak RSS from 9.4 to 8.0 GB.'}
              </p>
            </div>

            <svg
              viewBox="0 0 520 205"
              className="mt-3 w-full overflow-visible"
              role="img"
              aria-label={zh ? 'HDIRect 双拷贝内存生命周期图' : 'HDIRect two-copy memory lifecycle diagram'}
            >
              {/* Timeline headers */}
              <text x="108" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isDark ? '#93c5fd' : '#1d4ed8'}>
                {zh ? '阶段 1: PCG 迭代' : 'Phase 1: PCG Solve'}
              </text>
              <text x="275" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isDark ? '#fde68a' : '#b45309'}>
                {zh ? '阶段 2: Eq.(5) 回代' : 'Phase 2: Eq.(5) Backsub'}
              </text>
              <text x="438" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isDark ? '#6ee7b7' : '#047857'}>
                {zh ? '阶段 3: 梯度与性质' : 'Phase 3: Gradients'}
              </text>

              {/* Copy 1 row */}
              <text x="10" y="66" fontSize="10.5" fontWeight="700" fill={isDark ? '#cbd5e1' : '#334155'} fontFamily="ui-monospace, monospace">
                Buf 1 (1.6 GB)
              </text>
              <rect x="92" y="40" width="136" height="44" rx="8" fill={isDark ? 'rgba(37,99,235,0.25)' : 'rgba(37,99,235,0.14)'} stroke="#2563eb" />
              <text x="160" y="60" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                {zh ? '暂存 A_HR p 草稿' : 'Scratch A_HR p'}
              </text>
              <text x="160" y="75" textAnchor="middle" fontSize="9.5" fill={isDark ? '#93c5fd' : '#1d4ed8'}>
                {zh ? '每步清零复写' : 'Reused each step'}
              </text>

              <rect x="236" y="40" width="128" height="44" rx="8" fill={isDark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.14)'} stroke="#10b981" />
              <text x="300" y="60" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                {zh ? '写入振幅解 x_H' : 'Holds solution x_H'}
              </text>
              <text x="300" y="75" textAnchor="middle" fontSize="9.5" fill={isDark ? '#6ee7b7' : '#047857'}>
                {zh ? '直接复算 4 标量积' : '4 scalar products'}
              </text>

              <rect x="372" y="40" width="138" height="44" rx="8" fill={isDark ? 'rgba(16,185,129,0.22)' : 'rgba(16,185,129,0.14)'} stroke="#10b981" />
              <text x="441" y="60" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                {zh ? '供梯度/密度消费' : 'Read by gradient'}
              </text>
              <text x="441" y="75" textAnchor="middle" fontSize="9.5" fill={isDark ? '#6ee7b7' : '#047857'}>
                {zh ? '原地读取 · 块展开' : 'In-place & unfolded'}
              </text>

              {/* Copy 2 row */}
              <text x="10" y="132" fontSize="10.5" fontWeight="700" fill={isDark ? '#cbd5e1' : '#334155'} fontFamily="ui-monospace, monospace">
                Buf 2 (1.6 GB)
              </text>
              <rect x="92" y="106" width="136" height="44" rx="8" fill={isDark ? 'rgba(245,158,11,0.22)' : 'rgba(245,158,11,0.14)'} stroke="#d97706" />
              <text x="160" y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                {zh ? '保存右端项 b_H' : 'Holds RHS b_H'}
              </text>
              <text x="160" y="141" textAnchor="middle" fontSize="9.5" fill={isDark ? '#fbbf24' : '#b45309'}>
                {zh ? '免去反复重构' : 'From RI vectors'}
              </text>

              <rect x="236" y="106" width="128" height="44" rx="8" fill={isDark ? 'rgba(245,158,11,0.22)' : 'rgba(245,158,11,0.14)'} stroke="#d97706" />
              <text x="300" y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                {zh ? '参与 Eq.(5) 回代' : 'Feeds Eq.(5)'}
              </text>
              <text x="300" y="141" textAnchor="middle" fontSize="9.5" fill={isDark ? '#fbbf24' : '#b45309'}>
                {zh ? 'D_H⁻¹(b_H − A_HR x_R)' : 'D_H⁻¹(b_H − A_HR x_R)'}
              </text>

              <rect x="372" y="106" width="138" height="44" rx="8" fill={isDark ? 'rgba(139,92,246,0.22)' : 'rgba(139,92,246,0.14)'} stroke="#8b5cf6" />
              <text x="441" y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#f1f5f9' : '#0f172a'}>
                {zh ? '存梯度响应解 λ_H' : 'Holds response λ_H'}
              </text>
              <text x="441" y="141" textAnchor="middle" fontSize="9.5" fill={isDark ? '#c4b5fd' : '#6d28d9'}>
                {zh ? '最后消费者读后释放' : 'Freed after last read'}
              </text>

              <rect x="92" y="164" width="418" height="30" rx="8" fill={isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.05)'} />
              <text x="301" y="183" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={isDark ? '#cbd5e1' : '#334155'}>
                {zh
                  ? '内存不足？HDMAx 将 Case H 按列范围切块流式重算（4 批 RSS 降至 3.94 GB，12 批降至 2.55 GB）'
                  : 'Low on RAM? HDMAx splits columns into batches rebuilt from RI vectors (4 batches → 3.94 GB; 12 → 2.55 GB)'}
              </text>
            </svg>
          </div>
        </div>

        {/* Interactive OpenMolcas Keyword & Memory-vs-I/O Pareto Explorer */}
        <div className="mt-8 rounded-2xl border border-black/8 bg-white/60 p-5 sm:p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="size-4 text-emerald-700 dark:text-emerald-400" />
              <h3 className="text-base font-semibold text-slate-950 sm:text-lg dark:text-white">
                {zh
                  ? 'OpenMolcas 关键字决策台与 FeP 内存–I/O–耗时帕累托权衡'
                  : 'OpenMolcas Keyword Selector & FeP Memory–I/O–Time Trade-off'}
              </h3>
            </div>
          </div>

          <div className="mb-5 overflow-x-auto pb-1">
            <GlassTabs<OpenMolcasModePreset['key']>
              aria-label={zh ? 'OpenMolcas 求解模式' : 'OpenMolcas solver modes'}
              size="sm"
              value={selectedMode}
              onValueChange={setSelectedMode}
              options={OPENMOLCAS_MODES.map((m) => ({
                value: m.key,
                label: m.keyword,
              }))}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/75 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-950 dark:text-white">
                    {activePreset.label[lang]}
                  </span>
                  <GlassBadge className="bg-slate-900 text-white dark:bg-blue-600">
                    {activePreset.keyword}
                  </GlassBadge>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                  {activePreset.summary[lang]}
                </p>
                <dl className="mt-3 space-y-2 border-t border-black/8 pt-3 text-xs dark:border-white/10">
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">
                      {zh ? 'Case H 存放位置' : 'Case H placement'}
                    </dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">
                      {activePreset.caseHPlacement[lang]}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 dark:text-slate-400">
                      {zh ? '解析梯度 / NAC 支持' : 'Gradient / NAC support'}
                    </dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">
                      {activePreset.gradientSupport[lang]}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-black/10 bg-slate-950 p-4 text-slate-100">
                <div className="mb-1.5 flex items-center gap-1.5 font-mono-tech text-[11px] text-slate-400">
                  <HardDriveDownload className="size-3.5 text-emerald-400" />
                  <span>OpenMolcas &amp;CASPT2 Input</span>
                </div>
                <pre className="overflow-x-auto font-mono-tech text-xs leading-relaxed text-emerald-300">
                  {activePreset.inputSnippet}
                </pre>
              </div>

              {matchedFepRow && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-black/8 bg-white/75 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {zh ? 'FeP 总读/写' : 'FeP Read/Write'}
                    </div>
                    <div className="font-mono-tech text-xs font-bold text-blue-700 dark:text-blue-400">
                      {matchedFepRow.readGB} / {matchedFepRow.writtenGB} GB
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/75 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {zh ? '峰值内存 RSS' : 'Peak RSS'}
                    </div>
                    <div className="font-mono-tech text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {matchedFepRow.rssGB.toFixed(2)} GB
                    </div>
                  </div>
                  <div className="rounded-xl border border-black/8 bg-white/75 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {zh ? 'NVMe 耗时' : 'NVMe Time'}
                    </div>
                    <div className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">
                      {matchedFepRow.timeSec} s
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* FeP Pareto Scatter Chart (Table 2 data) */}
            <div className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white/75 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {zh
                    ? 'Table 2 FeP 帕累托空间：峰值内存 (RSS, GB) vs 总模块 I/O (读+写, GB)'
                    : 'Table 2 FeP Pareto Space: Peak Memory (RSS, GB) vs Total Module I/O (Read+Write, GB)'}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {zh ? '气泡标注为 NVMe 耗时 (s)' : 'Labels show NVMe time (s)'}
                </span>
              </div>

              <svg
                viewBox="0 0 540 265"
                className="w-full overflow-visible"
                role="img"
                aria-label={zh ? 'FeP 内存与磁盘 I/O 帕累托权衡图' : 'FeP RSS vs Total I/O Pareto chart'}
              >
                {/* Y Grid (Total I/O: 0..720 GB) */}
                {[150, 300, 450, 600, 700].map((io) => {
                  const y = 215 - (io / 720) * 180
                  return (
                    <g key={io}>
                      <line
                        x1="60"
                        y1={y}
                        x2="500"
                        y2={y}
                        stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)'}
                        strokeDasharray="3 3"
                      />
                      <text
                        x="52"
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill={isDark ? '#94a3b8' : '#64748b'}
                        fontFamily="ui-monospace, monospace"
                      >
                        {io}
                      </text>
                    </g>
                  )
                })}

                {/* X Grid (RSS: 2..8 GB) */}
                {[2, 3, 4, 5, 6, 7, 8].map((rss) => {
                  const x = 60 + ((rss - 2) / 6) * 440
                  return (
                    <g key={rss}>
                      <line
                        x1={x}
                        y1="35"
                        x2={x}
                        y2="215"
                        stroke={isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)'}
                      />
                      <text
                        x={x}
                        y="231"
                        textAnchor="middle"
                        fontSize="10"
                        fill={isDark ? '#94a3b8' : '#64748b'}
                        fontFamily="ui-monospace, monospace"
                      >
                        {rss} GB
                      </text>
                    </g>
                  )
                })}

                <line x1="60" y1="35" x2="60" y2="215" stroke={isDark ? '#475569' : '#94a3b8'} />
                <line x1="60" y1="215" x2="500" y2="215" stroke={isDark ? '#475569' : '#94a3b8'} />

                {/* Pareto curve connecting HDIRect-12 -> HDIRect-4 -> HDIRect */}
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points={['fep-hdirect-12', 'fep-hdirect-4', 'fep-hdirect']
                    .map((id) => {
                      const row = fepRows.find((r) => r.id === id)!
                      const x = 60 + ((row.rssGB - 2) / 6) * 440
                      const y = 215 - ((row.readGB + row.writtenGB) / 720) * 180
                      return `${x},${y}`
                    })
                    .join(' ')}
                />

                {/* Data points */}
                {fepRows.map((row) => {
                  const totalIO = row.readGB + row.writtenGB
                  const x = 60 + ((row.rssGB - 2) / 6) * 440
                  const y = 215 - (totalIO / 720) * 180
                  const isActive = matchedFepRow?.id === row.id
                  const color =
                    row.solverKey === 'standard'
                      ? '#ef4444'
                      : row.solverKey === 'schur'
                        ? '#2563eb'
                        : '#10b981'

                  // Smart label offsets to avoid overlaps
                  const labelDy =
                    row.id === 'fep-standard'
                      ? 18
                      : row.id === 'fep-schur'
                        ? -14
                        : row.id === 'fep-hdirect'
                          ? -14
                          : row.id === 'fep-hdirect-4'
                            ? 20
                            : -14
                  const labelAnchor = row.id === 'fep-hdirect' ? 'end' : 'middle'

                  return (
                    <g
                      key={row.id}
                      className="cursor-pointer"
                      onClick={() => {
                        const mode = OPENMOLCAS_MODES.find((m) => m.fepRowId === row.id)
                        if (mode) setSelectedMode(mode.key)
                      }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 9 : 6.5}
                        fill={color}
                        stroke={isActive ? '#f59e0b' : '#ffffff'}
                        strokeWidth={isActive ? 3 : 1.5}
                      />
                      <text
                        x={x}
                        y={y + labelDy}
                        textAnchor={labelAnchor}
                        fontSize="10"
                        fontWeight={isActive ? '700' : '600'}
                        fill={isDark ? '#e2e8f0' : '#0f172a'}
                        fontFamily="ui-monospace, monospace"
                      >
                        {row.solverLabel.en.replace('Schur, ', '')} · {totalIO.toFixed(0)} GB ({row.timeSec}s)
                      </text>
                    </g>
                  )
                })}

                <text x="280" y="253" textAnchor="middle" fontSize="10.5" fill={isDark ? '#94a3b8' : '#475569'}>
                  {zh ? '峰值内存 RSS (GB)' : 'Peak Memory RSS (GB)'}
                </text>
                <text
                  x="16"
                  y="125"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill={isDark ? '#94a3b8' : '#475569'}
                  transform="rotate(-90 16 125)"
                >
                  {zh ? 'CASPT2 总读写量 (GB)' : 'Total Read + Written (GB)'}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
