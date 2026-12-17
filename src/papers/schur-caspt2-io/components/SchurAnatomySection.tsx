import { Layers, Network } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassBadge, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import {
  EXCITATION_CLASSES,
  TABLE1_SYSTEMS,
  type ExcitationClassInfo,
} from '../data/schurCaspt2Data'
import {
  computeCaseHStats,
  generateLigandScalingSeries,
} from '../engine/schurCaspt2Engine'

type OrbitPreset = 'ferrocene' | 'fep' | 'custom'

export function SchurAnatomySection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [selectedClass, setSelectedClass] = useState<ExcitationClassInfo['id']>('H')
  const [preset, setPreset] = useState<OrbitPreset>('fep')
  const [nInact, setNInact] = useState<number>(60)
  const [nAct, setNAct] = useState<number>(5)
  const [nSec, setNSec] = useState<number>(335)

  const handlePresetChange = (next: OrbitPreset) => {
    setPreset(next)
    if (next === 'ferrocene') {
      const row = TABLE1_SYSTEMS[0]
      setNInact(row.inact)
      setNAct(row.act)
      setNSec(row.sec)
    } else if (next === 'fep') {
      const row = TABLE1_SYSTEMS[1]
      setNInact(row.inact)
      setNAct(row.act)
      setNSec(row.sec)
    }
  }

  const matchedTable1 = useMemo(() => {
    return TABLE1_SYSTEMS.find(
      (s) => s.inact === nInact && s.act === nAct && s.sec === nSec,
    )
  }, [nInact, nAct, nSec])

  const stats = useMemo(
    () =>
      computeCaseHStats({
        nInactive: nInact,
        nActive: nAct,
        nSecondary: nSec,
        exactTotalAmplitudes: matchedTable1?.amplitudes,
      }),
    [nInact, nAct, nSec, matchedTable1],
  )

  const activeInfo =
    EXCITATION_CLASSES.find((c) => c.id === selectedClass) ?? EXCITATION_CLASSES[7]

  const scalingSeries = useMemo(() => {
    const ratio = nInact > 0 ? nSec / nInact : 5.5
    return generateLigandScalingSeries(nAct, ratio, [15, 25, 35, 45, 60, 80, 100, 120])
  }, [nAct, nInact, nSec])

  // SVG chart scaling bounds
  const maxCopyGB = Math.max(2, ...scalingSeries.map((p) => p.twoCopiesGB))

  return (
    <section id="schur-anatomy" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.62 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              <Network className="size-3.5" />
              <span>
                {zh
                  ? '§2.1–2.2 · CASPT2 激发类划分与稀疏 Fock 耦合拓扑'
                  : '§2.1–2.2 · CASPT2 Excitation Classes & Sparse Fock Coupling'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '为什么 82.7% 的 Case H 既是 I/O 噩梦，又是结构最简单的块？'
                : 'Why Case H (82.7% of Amplitudes) Is Both the I/O Monster and Algebraically Trivial'}
            </h2>
          </div>
          <GlassBadge className="bg-blue-600/12 text-blue-800 dark:bg-blue-400/15 dark:text-blue-300">
            {zh ? '8 大类 · 13 子块 (SR 基)' : '8 Classes · 13 Cases (SR Basis)'}
          </GlassBadge>
        </div>

        <p className="mb-6 max-w-4xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {zh ? (
            <>
              在 OpenMolcas 的 SR（正交化并对角化块内 <MathFormula tex="\hat{H}_0 - E_0" />）基下，一阶波函数按非活性（
              <MathFormula tex="i,j" />）、活性（<MathFormula tex="t,u,v,x" />）与虚轨道（
              <MathFormula tex="a,b" />）指标分为 <strong>A–H 共 8 个激发类</strong>（B、E、F、G、H 进一步拆成对称/反对称组合，合计 13 个子块）。其中 <strong>Case H（BJAI±，第 12–13 块）</strong> 对应双非活性到双虚轨道激发 <MathFormula tex="\hat{E}_{ai}\hat{E}_{bj}|0\rangle" />：它不含任何活性指标、基函数天然正交、块内零 Fock 耦合，且整个 8 类矩阵中<strong>只与 D、E、G 三类相连</strong>。
            </>
          ) : (
            <>
              In OpenMolcas’s SR basis (orthonormalized and intra-block diagonalized in{' '}
              <MathFormula tex="\hat{H}_0 - E_0" />), the first-order wave function splits into{' '}
              <strong>8 classes A–H</strong> (with B, E, F, G, H split into symmetric/antisymmetric combinations, 13 cases total).{' '}
              <strong>Case H (BJAI±, cases 12–13)</strong> represents doubly inactive to doubly virtual excitations{' '}
              <MathFormula tex="\hat{E}_{ai}\hat{E}_{bj}|0\rangle" />: it has zero active indices, orthonormal basis functions, strictly diagonal{' '}
              <MathFormula tex="\mathbf{D}_\mathrm{H}" />, and couples <strong>only to classes D, E, and G</strong>.
            </>
          )}
        </p>

        {/* Interactive Block Matrix & Coupling Topology */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-xs font-semibold text-slate-800 dark:text-slate-200">
                {zh
                  ? '点击 A–H 任意块查看与 Case H 的耦合路径'
                  : 'Click any block A–H to inspect its coupling to Case H'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {zh ? 'A = D + C 块矩阵结构' : 'Block Structure of A = D + C'}
              </span>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {EXCITATION_CLASSES.map((cls) => {
                const isSelected = cls.id === selectedClass
                const isH = cls.id === 'H'
                const coupled = cls.couplesToH && !isH
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setSelectedClass(cls.id)}
                    className={`cursor-pointer rounded-xl border px-2.5 py-1.5 font-mono-tech text-xs font-semibold transition-all ${
                      isSelected
                        ? isH
                          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                          : coupled
                            ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
                            : 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                        : isH
                          ? 'border-blue-500/40 bg-blue-500/10 text-blue-800 hover:bg-blue-500/20 dark:text-blue-300'
                          : coupled
                            ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 hover:bg-amber-500/20 dark:text-amber-300'
                            : 'border-black/10 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
                    }`}
                  >
                    {cls.id} {cls.fockBlockToH && !isH ? '→H' : isH ? '(BJAI±)' : ''}
                  </button>
                )
              })}
            </div>

            {/* Clean SVG Matrix Block Visualization */}
            <svg
              viewBox="0 0 520 300"
              className="w-full overflow-visible"
              role="img"
              aria-label={zh ? 'CASPT2 块矩阵与 Case H 耦合拓扑图' : 'CASPT2 block matrix and Case H coupling topology'}
            >
              {/* R partition outline */}
              <rect
                x="24"
                y="24"
                width="175"
                height="175"
                rx="10"
                fill={isDark ? 'rgba(148,163,184,0.08)' : 'rgba(15,23,42,0.04)'}
                stroke={isDark ? '#475569' : '#94a3b8'}
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text
                x="32"
                y="16"
                fontSize="11"
                fontWeight="700"
                fill={isDark ? '#cbd5e1' : '#334155'}
                fontFamily="ui-monospace, monospace"
              >
                {zh ? 'R 空间（A–G · 留驻迭代）' : 'R Block (A–G · Iterated)'}
              </text>

              {/* H partition outline */}
              <rect
                x="208"
                y="208"
                width="284"
                height="74"
                rx="10"
                fill={
                  selectedClass === 'H'
                    ? isDark
                      ? 'rgba(37,99,235,0.28)'
                      : 'rgba(37,99,235,0.16)'
                    : isDark
                      ? 'rgba(37,99,235,0.14)'
                      : 'rgba(37,99,235,0.08)'
                }
                stroke="#2563eb"
                strokeWidth={selectedClass === 'H' ? '2.5' : '1.5'}
              />
              {/* Diagonal line inside D_H */}
              <line
                x1="218"
                y1="216"
                x2="482"
                y2="274"
                stroke="#3b82f6"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text
                x="350"
                y="238"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isDark ? '#93c5fd' : '#1d4ed8'}
                fontFamily="ui-monospace, monospace"
              >
                A_HH = D_H ({zh ? '严格对角 · 无逆矩阵' : 'Strictly Diagonal'})
              </text>
              <text
                x="350"
                y="265"
                textAnchor="middle"
                fontSize="10.5"
                fill={isDark ? '#bfdbfe' : '#1e40af'}
              >
                (D_H)_(ij,ab) = ε_a + ε_b − ε_i − ε_j (+shift)
              </text>

              {/* Subblocks A..G inside R and their A_RH / A_HR strips */}
              {EXCITATION_CLASSES.slice(0, 7).map((cls, idx) => {
                const step = 22
                const pos = 30 + idx * step
                const isSel = selectedClass === cls.id
                const coupled = cls.couplesToH
                const rowFill = coupled
                  ? isSel
                    ? '#d97706'
                    : isDark
                      ? 'rgba(245,158,11,0.34)'
                      : 'rgba(245,158,11,0.28)'
                  : isDark
                    ? 'rgba(148,163,184,0.10)'
                    : 'rgba(148,163,184,0.15)'
                const diagFill = isSel
                  ? '#0f172a'
                  : coupled
                    ? isDark
                      ? '#f59e0b'
                      : '#d97706'
                    : isDark
                      ? '#64748b'
                      : '#475569'

                return (
                  <g
                    key={cls.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedClass(cls.id)}
                  >
                    {/* Diagonal cell inside A_RR */}
                    <rect
                      x={pos}
                      y={pos}
                      width="19"
                      height="19"
                      rx="3"
                      fill={diagFill}
                      stroke={isSel ? '#38bdf8' : 'none'}
                      strokeWidth="2"
                    />
                    <text
                      x={pos + 9.5}
                      y={pos + 13}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#ffffff"
                      fontFamily="ui-monospace, monospace"
                    >
                      {cls.id}
                    </text>

                    {/* Right strip A_RH */}
                    <rect
                      x="208"
                      y={pos}
                      width="284"
                      height="19"
                      rx="3"
                      fill={rowFill}
                      stroke={isSel && coupled ? '#f59e0b' : 'none'}
                      strokeWidth="1.5"
                    />
                    {coupled ? (
                      <text
                        x="350"
                        y={pos + 13}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill={isSel ? '#ffffff' : isDark ? '#fde68a' : '#92400e'}
                        fontFamily="ui-monospace, monospace"
                      >
                        A_({cls.id},H) · {cls.openMolcasName} ({cls.fockBlockToH})
                      </text>
                    ) : (
                      <text
                        x="350"
                        y={pos + 13}
                        textAnchor="middle"
                        fontSize="9.5"
                        fill={isDark ? '#64748b' : '#94a3b8'}
                        fontFamily="ui-monospace, monospace"
                      >
                        0 ({cls.id} {zh ? '无直接 Fock 耦合' : 'uncoupled'})
                      </text>
                    )}

                    {/* Bottom strip A_HR */}
                    <rect
                      x={pos}
                      y="208"
                      width="19"
                      height="74"
                      rx="3"
                      fill={rowFill}
                      stroke={isSel && coupled ? '#f59e0b' : 'none'}
                      strokeWidth="1.5"
                    />
                  </g>
                )
              })}

              <text
                x="350"
                y="16"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={isDark ? '#fbbf24' : '#b45309'}
                fontFamily="ui-monospace, monospace"
              >
                {zh ? 'A_RH · 仅 D, E, G 非零' : 'A_RH · Nonzero only for D, E, G'}
              </text>
              <text
                x="110"
                y="296"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={isDark ? '#fbbf24' : '#b45309'}
                fontFamily="ui-monospace, monospace"
              >
                {zh ? 'A_HR = (A_RH)ᵀ · 上行草稿写入内存' : 'A_HR = (A_RH)ᵀ · Upward pass to scratch'}
              </text>
            </svg>
          </div>

          {/* Selected Excitation Class Detail Card */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-black/8 bg-white/60 p-4 sm:p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono-tech text-sm font-bold text-slate-950 dark:text-white">
                  {activeInfo.openMolcasName} ({activeInfo.casesLabel})
                </span>
                <GlassBadge
                  className={
                    activeInfo.partition === 'H'
                      ? 'bg-blue-600 text-white'
                      : activeInfo.couplesToH
                        ? 'bg-amber-600 text-white'
                        : 'bg-slate-700 text-white'
                  }
                >
                  {activeInfo.partition === 'H'
                    ? zh
                      ? '被 Schur 消元'
                      : 'Eliminated (H)'
                    : activeInfo.couplesToH
                      ? zh
                        ? 'R 区 · 耦合 H'
                        : 'In R · Coupled to H'
                      : zh
                        ? 'R 区 · 无直接耦合'
                        : 'In R · Uncoupled'}
                </GlassBadge>
              </div>

              <dl className="mt-3 space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-3 border-b border-black/5 pb-2 dark:border-white/8">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {zh ? '指标特征' : 'Index signature'}
                  </dt>
                  <dd className="text-right font-medium text-slate-900 dark:text-slate-100">
                    {activeInfo.signature[lang]}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-black/5 pb-2 dark:border-white/8">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {zh ? '理论标度阶' : 'Scaling order'}
                  </dt>
                  <dd className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                    {activeInfo.scalingOrder}
                  </dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-black/5 pb-2 dark:border-white/8">
                  <dt className="text-slate-500 dark:text-slate-400">
                    {zh ? '与 Case H 耦合元' : 'Fock coupling to H'}
                  </dt>
                  <dd className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">
                    {activeInfo.fockBlockToH ?? (zh ? '无直接耦合（0）' : 'None (0)')}
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                {activeInfo.notes[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-blue-500/20 bg-blue-500/8 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="text-blue-800 dark:text-blue-300">
                {zh ? '核心结构洞见：' : 'Key Structural Insight:'}
              </strong>{' '}
              {zh
                ? '由于 Case H 只有非活性与虚轨道指标，它的任意激发都只含 0 个活性指标；Fock 算符每次最多改变 1 对指标，因此只有恰好含 1 个非活性空穴 + 1 个活性指标（G）或 2 个非活性 + 1 个活性（D, E）的子类能与 H 耦合，其余 A, B, C, F 全部正交隔断。'
                : 'Because the generalized Fock operator is a one-electron operator, only classes differing from Case H by one active/inactive/secondary index substitution (D via F_ia, E via F_ta, G via F_it) couple to Case H; A, B, C, and F have zero direct coupling.'}
            </div>
          </div>
        </div>

        {/* Live Orbital Space & n_i^2 n_s^2 Scaling Explorer */}
        <div className="mt-8 rounded-2xl border border-black/8 bg-white/60 p-5 sm:p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-blue-700 dark:text-blue-400" />
              <h3 className="text-base font-semibold text-slate-950 sm:text-lg dark:text-white">
                {zh
                  ? 'Table 1 轨道空间复现与配体尺寸标度实验室'
                  : 'Table 1 Orbital Space Reproducer & n_i²n_s² Scaling Lab'}
              </h3>
            </div>
            <GlassTabs<OrbitPreset>
              aria-label={zh ? '轨道空间预设' : 'Orbital presets'}
              size="sm"
              value={preset}
              onValueChange={handlePresetChange}
              options={[
                { value: 'ferrocene', label: zh ? '二茂铁 (Table 1)' : 'Ferrocene (Table 1)' },
                { value: 'fep', label: zh ? 'FeP 卟吩 (Table 1)' : 'FeP (Table 1)' },
                { value: 'custom', label: zh ? '自定义配体规模' : 'Custom Ligand Size' },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? '相关非活性轨道数 n_i' : 'Correlated inactive orbitals n_i'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {nInact}
                  </span>
                </div>
                <RangeSlider
                  aria-label="n_i"
                  label=""
                  showValue={false}
                  min={10}
                  max={120}
                  step={1}
                  value={nInact}
                  onChange={(v) => {
                    setPreset('custom')
                    setNInact(v)
                  }}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? '活性轨道数 n_a（过渡金属常见 5–12）' : 'Active orbitals n_a'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {nAct}
                  </span>
                </div>
                <RangeSlider
                  aria-label="n_a"
                  label=""
                  showValue={false}
                  min={2}
                  max={14}
                  step={1}
                  value={nAct}
                  onChange={(v) => {
                    setPreset('custom')
                    setNAct(v)
                  }}
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-medium">
                  <span className="text-slate-700 dark:text-slate-300">
                    {zh ? '虚轨道数 n_s' : 'Secondary (virtual) orbitals n_s'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 tabular-nums dark:text-white">
                    {nSec}
                  </span>
                </div>
                <RangeSlider
                  aria-label="n_s"
                  label=""
                  showValue={false}
                  min={60}
                  max={600}
                  step={1}
                  value={nSec}
                  onChange={(v) => {
                    setPreset('custom')
                    setNSec(v)
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? 'Case H 振幅数 (BJAI±)' : 'Case H Amplitudes (BJAI±)'}
                  </div>
                  <div className="font-mono-tech text-base font-bold text-blue-700 tabular-nums dark:text-blue-400">
                    {stats.hTotal.toLocaleString()}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                    {stats.caseHPercent.toFixed(1)}% {zh ? '占总振幅' : 'of total'}
                  </div>
                </div>

                <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? 'G+ 振幅数（R 区最大）' : 'G+ Amplitudes (Largest in R)'}
                  </div>
                  <div className="font-mono-tech text-base font-bold text-amber-700 tabular-nums dark:text-amber-400">
                    {stats.gPlus.toLocaleString()}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                    {matchedTable1
                      ? zh
                        ? '与 Table 1 精确相等'
                        : 'Exact Table 1 match'
                      : zh
                        ? 'n_i·n_a·n_s(n_s+1)/2'
                        : 'n_i·n_a·n_s(n_s+1)/2'}
                  </div>
                </div>

                <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? '单/双拷贝 Case H 内存' : '1-Copy / 2-Copy Case H RAM'}
                  </div>
                  <div className="font-mono-tech text-base font-bold text-slate-950 tabular-nums dark:text-white">
                    {stats.oneCopyGB.toFixed(2)} / {stats.twoCopiesGB.toFixed(2)} GB
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                    {zh ? '按双精度 8 Byte/元计' : 'At 8 bytes per amplitude'}
                  </div>
                </div>

                <div className="rounded-xl border border-black/8 bg-white/75 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {zh ? '预计单步向量流量缩减' : 'Est. Vector Traffic Reduction'}
                  </div>
                  <div className="font-mono-tech text-base font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                    {stats.perIterFactorEst.toFixed(1)}×
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                    {stats.isExactTotal
                      ? zh
                        ? `Table 1 总计 ${stats.totalAmplitudes.toLocaleString()}`
                        : `Table 1 total ${stats.totalAmplitudes.toLocaleString()}`
                      : zh
                        ? `组合估算 ${stats.totalAmplitudes.toLocaleString()}`
                        : `Combinatorial ~${stats.totalAmplitudes.toLocaleString()}`}
                  </div>
                </div>
              </div>
            </div>

            {/* SVG Ligand-Growth Scaling Chart */}
            <div className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white/75 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {zh
                    ? `固定活性空间 n_a=${nAct} 时随配体增大 (n_i ↑, n_s/n_i=${(nSec / nInact).toFixed(1)}) 的 Case H 占比与内存增长`
                    : `Ligand-Growth Scaling at Fixed n_a=${nAct} (n_s/n_i=${(nSec / nInact).toFixed(1)})`}
                </span>
              </div>

              <svg
                viewBox="0 0 540 250"
                className="w-full overflow-visible"
                role="img"
                aria-label={zh ? 'Case H 占比与双拷贝内存随非活性轨道数变化图' : 'Case H share and memory scaling with n_i'}
              >
                {/* Grid lines for % axis (0..100%) */}
                {[25, 50, 75, 100].map((pct) => {
                  const y = 205 - (pct / 100) * 170
                  return (
                    <g key={pct}>
                      <line
                        x1="52"
                        y1={y}
                        x2="478"
                        y2={y}
                        stroke={isDark ? 'rgba(148,163,184,0.16)' : 'rgba(15,23,42,0.1)'}
                        strokeDasharray="3 3"
                      />
                      <text
                        x="45"
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        fill={isDark ? '#94a3b8' : '#64748b'}
                        fontFamily="ui-monospace, monospace"
                      >
                        {pct}%
                      </text>
                    </g>
                  )
                })}

                {/* Axes */}
                <line
                  x1="52"
                  y1="35"
                  x2="52"
                  y2="205"
                  stroke={isDark ? '#475569' : '#94a3b8'}
                  strokeWidth="1.2"
                />
                <line
                  x1="52"
                  y1="205"
                  x2="478"
                  y2="205"
                  stroke={isDark ? '#475569' : '#94a3b8'}
                  strokeWidth="1.2"
                />

                {/* Bars for 2-copy Case H memory (right axis) */}
                {scalingSeries.map((pt, i) => {
                  const x = 70 + i * 54
                  const barH = Math.min(170, (pt.twoCopiesGB / maxCopyGB) * 170)
                  return (
                    <g key={pt.nInactive}>
                      <rect
                        x={x - 10}
                        y={205 - barH}
                        width="20"
                        height={barH}
                        rx="4"
                        fill={isDark ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.22)'}
                        stroke="#10b981"
                        strokeWidth="1"
                      />
                      <text
                        x={x}
                        y="222"
                        textAnchor="middle"
                        fontSize="10"
                        fill={isDark ? '#cbd5e1' : '#334155'}
                        fontFamily="ui-monospace, monospace"
                      >
                        {pt.nInactive}
                      </text>
                    </g>
                  )
                })}

                {/* Line for Case H % */}
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  points={scalingSeries
                    .map((pt, i) => {
                      const x = 70 + i * 54
                      const y = 205 - (pt.caseHPercent / 100) * 170
                      return `${x},${y}`
                    })
                    .join(' ')}
                />
                {scalingSeries.map((pt, i) => {
                  const x = 70 + i * 54
                  const y = 205 - (pt.caseHPercent / 100) * 170
                  return (
                    <g key={`dot-${pt.nInactive}`}>
                      <circle cx={x} cy={y} r="4" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                      <text
                        x={x}
                        y={y - 8}
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill={isDark ? '#93c5fd' : '#1d4ed8'}
                        fontFamily="ui-monospace, monospace"
                      >
                        {pt.caseHPercent.toFixed(0)}%
                      </text>
                    </g>
                  )
                })}

                {/* Current marker */}
                {nInact >= 15 && nInact <= 120 && (
                  <g>
                    <circle
                      cx={70 + ((nInact - 15) / (120 - 15)) * (7 * 54)}
                      cy={205 - (stats.caseHPercent / 100) * 170}
                      r="6"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                    />
                  </g>
                )}

                {/* Legend */}
                <text
                  x="265"
                  y="242"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill={isDark ? '#94a3b8' : '#475569'}
                >
                  {zh ? '非活性轨道数 n_i' : 'Inactive orbitals n_i'}
                </text>
                <g transform="translate(80, 14)">
                  <line x1="0" y1="0" x2="18" y2="0" stroke="#2563eb" strokeWidth="2.5" />
                  <text x="23" y="4" fontSize="10.5" fill={isDark ? '#cbd5e1' : '#334155'}>
                    {zh ? 'Case H 振幅占比 (%)' : 'Case H share (%)'}
                  </text>
                  <rect x="155" y="-6" width="12" height="12" rx="2" fill="rgba(16,185,129,0.28)" stroke="#10b981" />
                  <text x="172" y="4" fontSize="10.5" fill={isDark ? '#cbd5e1' : '#334155'}>
                    {zh
                      ? `HDIRect 双拷贝内存 (最高 ${maxCopyGB.toFixed(1)} GB)`
                      : `HDIRect 2-copy RAM (max ${maxCopyGB.toFixed(1)} GB)`}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
