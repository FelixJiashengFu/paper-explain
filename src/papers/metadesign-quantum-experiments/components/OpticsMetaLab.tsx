import { useMemo, useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import {
  evaluateOpticalProgram,
  type OpticalEdge,
  type OpticalProgramId,
} from '../engine/metadesignEngine'
import { MetaCodeBox, MetricTile, SafeSlider, SectionCard } from './SharedUi'

const MODE_COLORS: Record<0 | 1 | 2, string> = {
  0: '#2563eb', // x = blue (matches paper blue mode 0)
  1: '#e11d48', // y = red (matches paper red mode 1)
  2: '#d97706', // z = amber (matches paper orange mode 2)
}

function OpticalGraphSvg({
  numParticles,
  edges,
  highlightEdges,
  zh,
}: {
  numParticles: number
  edges: OpticalEdge[]
  highlightEdges: Set<string> | null
  zh: boolean
}) {
  const width = Math.max(540, numParticles * 76)
  const height = 250
  const padX = 52
  const dx = (width - 2 * padX) / (numParticles - 1)
  const detX = (i: number) => padX + i * dx
  const topY = 38
  const baseY = 205

  // Spread arcs vertically based on vertex span and duplicate edge index.
  const pairCount = new Map<string, number>()

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block w-full font-mono-tech"
      role="img"
      aria-label={zh ? 'PyTheus 光子对源实验图' : 'PyTheus photon-pair source optical graph'}
    >
      {/* Detector vertical rails */}
      {Array.from({ length: numParticles }, (_, i) => {
        const x = detX(i)
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={topY + 6} y2={baseY} stroke="currentColor" strokeOpacity={0.22} strokeWidth={2} />
            <path d={`M${x - 7},${topY + 8} A7,7 0 0,1 ${x + 7},${topY + 8} Z`} fill="currentColor" opacity={0.85} />
            <text x={x} y={baseY + 20} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
              {i}
            </text>
          </g>
        )
      })}

      {/* Source edges as crisp quadratic / multi-color split bars */}
      {edges.map((e, idx) => {
        const pairKey = `${e.u}-${e.v}`
        const seen = pairCount.get(pairKey) ?? 0
        pairCount.set(pairKey, seen + 1)
        const span = e.v - e.u
        const x1 = detX(e.u)
        const x2 = detX(e.v)
        const midX = (x1 + x2) / 2
        const edgeId = `${e.u},${e.v},${e.cu},${e.cv}`
        const isHighlighted = highlightEdges === null || highlightEdges.has(edgeId)
        const opacity = highlightEdges === null ? 0.88 : isHighlighted ? 1 : 0.14
        const yArc = baseY - 22 - span * 15 - seen * 14
        const clampedY = Math.max(58, yArc)
        const strokeDash = e.w < 0 ? '5 4' : undefined
        const boxColor = e.fromLoop ? '#10b981' : undefined

        return (
          <g key={idx} opacity={opacity}>
            {/* Left half colored by cu, right half colored by cv */}
            <path
              d={`M${x1},${clampedY} L${midX},${clampedY}`}
              stroke={MODE_COLORS[e.cu]}
              strokeWidth={isHighlighted && highlightEdges !== null ? 5 : e.fromLoop ? 4 : 3}
              strokeDasharray={strokeDash}
              strokeLinecap="round"
            />
            <path
              d={`M${midX},${clampedY} L${x2},${clampedY}`}
              stroke={MODE_COLORS[e.cv]}
              strokeWidth={isHighlighted && highlightEdges !== null ? 5 : e.fromLoop ? 4 : 3}
              strokeDasharray={strokeDash}
              strokeLinecap="round"
            />
            {/* Endpoints on detector rails */}
            <circle cx={x1} cy={clampedY} r={e.fromLoop ? 4.5 : 3.5} fill={MODE_COLORS[e.cu]} stroke={boxColor ?? '#ffffff'} strokeWidth={1.5} />
            <circle cx={x2} cy={clampedY} r={e.fromLoop ? 4.5 : 3.5} fill={MODE_COLORS[e.cv]} stroke={boxColor ?? '#ffffff'} strokeWidth={1.5} />
            {e.w < 0 && (
              <text x={midX} y={clampedY - 5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be123c">
                {e.w}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function OpticsMetaLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [programId, setProgramId] = useState<OpticalProgramId>('spin-half')
  const [N, setN] = useState(1)
  const [useGhzFix, setUseGhzFix] = useState(true)
  const [pmIdx, setPmIdx] = useState<number>(-1)

  const evalRes = useMemo(
    () => evaluateOpticalProgram(programId, N, useGhzFix),
    [programId, N, useGhzFix],
  )

  const activeMatching = pmIdx >= 0 && pmIdx < evalRes.matchingSamples.length ? evalRes.matchingSamples[pmIdx] : null
  const highlightSet = useMemo(() => {
    if (!activeMatching) return null
    return new Set(activeMatching.edges.map((e) => `${e.u},${e.v},${e.cu},${e.cv}`))
  }, [activeMatching])

  const allKeys = useMemo(() => {
    const s = new Set([...Object.keys(evalRes.targetState), ...Object.keys(evalRes.simulatedState)])
    return [...s].sort()
  }, [evalRes])

  const onSelectProgram = (next: string) => {
    setProgramId(next as OpticalProgramId)
    setPmIdx(-1)
  }

  return (
    <SectionCard
      id="optics-lab"
      index="03"
      isDark={isDark}
      title={zh ? '量子光学“元设计”实时模拟实验室（Fig. 1 & Fig. 4）' : 'Live quantum optics meta-design lab (Fig. 1 & Fig. 4)'}
      subtitle={
        zh
          ? '浏览器端实时展开论文逐字 Python 模板，枚举全部完美匹配（Hafnian 干涉求和），核验训练范围 (N≤2) 与外推区 (N=3) 保真度。'
          : 'Expands the paper’s verbatim Python templates in-browser, sums all perfect matchings (Hafnian interference), and checks exact fidelity across N=0..3.'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <GlassTabs
          aria-label={zh ? '量子光学元程序选择' : 'Quantum optics meta-program'}
          value={programId}
          onValueChange={onSelectProgram}
          options={[
            { value: 'spin-half', label: zh ? 'Spin-½ (首次发现)' : 'Spin-½ (novel)' },
            { value: 'mg', label: zh ? 'Majumdar–Ghosh (首次)' : 'MG (novel)' },
            { value: 'ghz', label: zh ? 'GHZ (Fig. 1)' : 'GHZ (Fig. 1)' },
            { value: 'dyck1', label: zh ? 'Dyck 1 (外推失效)' : 'Dyck 1 (fails N=3)' },
          ]}
        />

        {programId === 'ghz' && (
          <Switch
            checked={useGhzFix}
            onChange={(v: boolean) => {
              setUseGhzFix(v)
              setPmIdx(-1)
            }}
            label={
              useGhzFix
                ? zh ? '已修复循环边色号 (F=1)' : 'Fixed loop colors (F=1)'
                : zh ? '按 Fig. 1 原图逐字执行' : 'Fig. 1 verbatim colors'
            }
          />
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
        <div className="space-y-4">
          <SafeSlider
            label={zh ? `系统尺度 N（${evalRes.numParticles} 光子 · ${N <= 2 ? '训练区间' : '外推区间'}）` : `Scale N (${evalRes.numParticles} photons · ${N <= 2 ? 'train' : 'extrapolation'})`}
            value={N}
            min={0}
            max={3}
            onChange={(val) => {
              setN(val)
              setPmIdx(-1)
            }}
          />

          <MetaCodeBox
            lines={evalRes.codeLines}
            caption={
              programId === 'ghz'
                ? `Fig. 1 · GHZ (${useGhzFix ? 'fixed' : 'verbatim'})`
                : programId === 'dyck1'
                  ? 'Fig. 4 · Dyck 1 (verbatim)'
                  : programId === 'mg'
                    ? 'Fig. 4 · Majumdar–Ghosh (verbatim)'
                    : 'Fig. 4 · Spin-½ (verbatim)'
            }
          />

          <div className="grid grid-cols-2 gap-2">
            <MetricTile
              label={zh ? '相对目标态保真度 F' : 'Fidelity vs target'}
              value={evalRes.fidelity.toFixed(4)}
              accent={evalRes.fidelity > 0.999 ? 'emerald' : evalRes.fidelity > 0.5 ? 'amber' : 'rose'}
            />
            <MetricTile
              label={zh ? '匹配项 / 目标项' : 'Matched / Target'}
              value={`${evalRes.matchedKets.length} / ${Object.keys(evalRes.targetState).length}`}
              hint={evalRes.extraKets.length > 0 ? `+${evalRes.extraKets.length} ${zh ? '额外项' : 'extra'}` : zh ? '无多余非法项' : '0 extra kets'}
            />
            <MetricTile
              label={zh ? '有效晶体边 / 原始边' : 'Active / Raw edges'}
              value={`${evalRes.edges.length} / ${evalRes.rawEdgeCount}`}
            />
            <MetricTile
              label={zh ? '完美匹配总数' : 'Perfect matchings'}
              value={String(evalRes.totalMatchings)}
            />
          </div>

          {programId === 'ghz' && !useGhzFix && N >= 1 && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs leading-5 text-rose-900 dark:text-rose-200">
              {zh
                ? '审稿发现：Fig. 1 原图循环写了 C(1+2*ii,2+2*ii,0,0,1) 与 C(2+2*ii,3+2*ii,1,1,1)，与外框 C(0,1,0,0,1) 同色撞车，导致实际输出为中间两光子被局域 X 翻转的类 GHZ 态（保真度 F = 0）。开启上方开关对调两行颜色即可恢复任意 N 的精确 GHZ。'
                : 'Audit catch: Fig. 1’s printed loop repeats (0,0) adjacent to C(0,1,0,0,1), outputting a locally X-flipped GHZ state (F = 0 vs canonical GHZ). Toggle the switch above to swap (0,0)↔(1,1) and restore F = 1.000.'}
            </div>
          )}

          {programId === 'dyck1' && N === 3 && (
            <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs leading-5 text-amber-900 dark:text-amber-200">
              {zh
                ? '精确复现 Fig. 3 蓝点：N=0,1,2 全对（C₁=1, C₂=2, C₃=5），但外推至 N=3 时缺失 4 个深嵌套 Dyck 词（yyyyzzzzxx, yyyzyzzzxx, yyzyyzzzxx, yzyyyzzzxx），保真度跌至 10/14 = 5/7 ≈ 0.7143！'
                : 'Reproduces Fig. 3’s Dyck 1 dot exactly: 1/1, 2/2, 5/5 for N≤2, then missing 4 deeply nested terms at N=3 (yyyyzzzzxx, yyyzyzzzxx, yyzyyzzzxx, yzyyyzzzxx) → F = 10/14 ≈ 0.7143.'}
            </div>
          )}
        </div>

        {/* Optical Graph + ED Fig. 7 Perfect Matching Stepper */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-black/10 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-950/50">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {zh ? `自动展开的 ${evalRes.numParticles} 探测器实验图` : `Expanded ${evalRes.numParticles}-detector optical setup`}
              </span>
              <span className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-2 rounded-full bg-blue-600" />x(0)</span>
                <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-2 rounded-full bg-rose-600" />y(1)</span>
                <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-2 rounded-full bg-amber-600" />z(2)</span>
                <span className="inline-flex items-center gap-1"><i className="inline-block h-2 w-2 rounded-full border-2 border-emerald-500 bg-transparent" />{zh ? '循环边' : 'loop'}</span>
                <span className="inline-flex items-center gap-1">--- −1</span>
              </span>
            </div>
            <OpticalGraphSvg
              numParticles={evalRes.numParticles}
              edges={evalRes.edges}
              highlightEdges={highlightSet}
              zh={zh}
            />
            {evalRes.matchingSamples.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-black/10 pt-2.5 dark:border-white/10">
                <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {zh ? '高亮单个完美匹配（ED Fig. 7 机制）:' : 'Step through matchings (ED Fig. 7):'}
                </span>
                <button
                  type="button"
                  onClick={() => setPmIdx(-1)}
                  className={`cursor-pointer rounded-md px-2 py-0.5 font-mono-tech text-[11px] ${
                    pmIdx === -1
                      ? 'bg-slate-900 text-white dark:bg-blue-600'
                      : 'bg-slate-500/10 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {zh ? '全部' : 'All'}
                </button>
                {evalRes.matchingSamples.slice(0, 12).map((ms, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPmIdx(i)}
                    className={`cursor-pointer rounded-md px-1.5 py-0.5 font-mono-tech text-[10.5px] ${
                      pmIdx === i
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-500/10 text-slate-700 hover:bg-slate-500/20 dark:text-slate-300'
                    }`}
                  >
                    {`#${i + 1} ${ms.amplitude > 0 ? '+' : ''}${ms.amplitude}[${ms.ket}]`}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Term-by-term comparison */}
          <div className="rounded-2xl border border-black/10 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>{zh ? `量子态基矢对照（共 ${allKeys.length} 项，展示前 48 项）` : `Basis-ket diff (${allKeys.length} total, showing up to 48)`}</span>
              <span className="font-mono-tech text-[11px] font-normal text-slate-500">
                {zh ? '绿=吻合 · 红=缺失 · 紫=多余' : 'green=match · red=missing · purple=extra'}
              </span>
            </div>
            <div className="flex max-h-44 flex-wrap gap-1.5 overflow-y-auto pr-1">
              {allKeys.slice(0, 48).map((k) => {
                const sim = evalRes.simulatedState[k]
                const tgt = evalRes.targetState[k]
                const cls =
                  sim !== undefined && tgt !== undefined
                    ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                    : tgt !== undefined
                      ? 'border-rose-500/40 bg-rose-500/15 text-rose-900 line-through dark:text-rose-200'
                      : 'border-violet-500/40 bg-violet-500/15 text-violet-900 dark:text-violet-200'
                return (
                  <span key={k} className={`rounded-md border px-1.5 py-0.5 font-mono text-[11px] ${cls}`}>
                    {sim !== undefined ? `${sim > 0 ? '+' : ''}${sim}` : `(${tgt > 0 ? '+' : ''}${tgt})`}[{k}]
                  </span>
                )
              })}
              {allKeys.length > 48 && (
                <span className="px-1.5 py-0.5 font-mono text-[11px] text-slate-500">
                  +{allKeys.length - 48} …
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
