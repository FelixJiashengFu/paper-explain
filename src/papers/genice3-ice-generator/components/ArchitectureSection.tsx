import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  REACTIVE_NODES,
  REACTIVE_RESULT_IDS,
  createReactiveSession,
  invalidateSession,
  reactiveNode,
  readResult,
  type ReactiveNodeId,
} from '../engine/geniceEngine'
import { REACTIVE_NODE_COPY } from '../data/geniceData'

interface Rect {
  x: number
  y: number
  w: number
  h: number
}

const RECTS: Record<ReactiveNodeId, Rect> = {
  unitcell: { x: 14, y: 22, w: 150, h: 28 },
  replication: { x: 14, y: 58, w: 150, h: 28 },
  spot_ions: { x: 14, y: 150, w: 150, h: 28 },
  protonic_defects: { x: 14, y: 184, w: 150, h: 28 },
  bjerrum_defects: { x: 14, y: 218, w: 150, h: 28 },
  seed: { x: 486, y: 232, w: 150, h: 28 },
  target_pol: { x: 486, y: 262, w: 150, h: 28 },
  pol_loop_1: { x: 486, y: 292, w: 150, h: 28 },
  pol_loop_2: { x: 486, y: 322, w: 150, h: 28 },
  water_model: { x: 486, y: 352, w: 150, h: 28 },
  exporter: { x: 486, y: 382, w: 150, h: 28 },
  cell: { x: 300, y: 22, w: 132, h: 30 },
  lattice_sites: { x: 300, y: 70, w: 132, h: 30 },
  graph: { x: 300, y: 126, w: 132, h: 30 },
  cages: { x: 474, y: 126, w: 132, h: 30 },
  fixed_edges: { x: 300, y: 184, w: 132, h: 30 },
  cage_survey: { x: 474, y: 184, w: 132, h: 30 },
  digraph: { x: 300, y: 242, w: 132, h: 30 },
  orientations: { x: 300, y: 300, w: 132, h: 30 },
  coordinate: { x: 300, y: 358, w: 132, h: 30 },
}

function edgePoints(from: ReactiveNodeId, to: ReactiveNodeId): Array<[number, number]> {
  if (from === 'graph' && to === 'digraph') {
    return [
      [432, 141],
      [444, 141],
      [444, 257],
      [432, 257],
    ]
  }
  const a = RECTS[from]
  const b = RECTS[to]
  const aCx = a.x + a.w / 2
  const bCx = b.x + b.w / 2
  if (aCx === bCx) {
    return [
      [aCx, a.y + a.h],
      [bCx, b.y],
    ]
  }
  if (a.x < b.x) {
    return [
      [a.x + a.w, a.y + a.h / 2],
      [b.x, b.y + b.h / 2],
    ]
  }
  return [
    [a.x, a.y + a.h / 2],
    [b.x + b.w, b.y + b.h / 2],
  ]
}

const EDGES: Array<{ from: ReactiveNodeId; to: ReactiveNodeId; points: Array<[number, number]> }> = REACTIVE_NODES.flatMap(
  (node) => node.deps.map((dep) => ({ from: dep, to: node.id, points: edgePoints(dep, node.id) })),
)

function arrowHead(points: Array<[number, number]>): string {
  const tip = points[points.length - 1]
  const prev = points[points.length - 2]
  const dx = tip[0] - prev[0]
  const dy = tip[1] - prev[1]
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = tip[0] - ux * 7.5
  const by = tip[1] - uy * 7.5
  const px = -uy * 3.6
  const py = ux * 3.6
  return `${tip[0]},${tip[1]} ${bx + px},${by + py} ${bx - px},${by - py}`
}

type LogEntry =
  | { kind: 'reset' }
  | { kind: 'invalidate'; input: ReactiveNodeId; invalidated: ReactiveNodeId[] }
  | { kind: 'read'; target: ReactiveNodeId; computed: ReactiveNodeId[]; reused: ReactiveNodeId[] }
  | { kind: 'read-cached'; target: ReactiveNodeId; reused: ReactiveNodeId[] }

const QUICK_INPUTS: ReactiveNodeId[] = ['seed', 'bjerrum_defects', 'water_model', 'replication']

export function ArchitectureSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [cached, setCached] = useState<ReactiveNodeId[]>([...REACTIVE_RESULT_IDS])
  const [stale, setStale] = useState<ReactiveNodeId[]>([])
  const [lastComputed, setLastComputed] = useState<ReactiveNodeId[]>([])
  const [lastInput, setLastInput] = useState<ReactiveNodeId | null>(null)
  const [focus, setFocus] = useState<ReactiveNodeId>('digraph')
  const [logEntry, setLogEntry] = useState<LogEntry>({ kind: 'reset' })

  const statusOf = (id: ReactiveNodeId): 'input' | 'cached' | 'stale' | 'idle' => {
    if (reactiveNode(id).kind === 'input') return 'input'
    if (cached.includes(id)) return 'cached'
    return stale.includes(id) ? 'stale' : 'idle'
  }

  const onInput = (id: ReactiveNodeId) => {
    const res = invalidateSession({ cached }, [id])
    setCached([...res.session.cached])
    setStale((prev) => Array.from(new Set([...prev, ...res.invalidated])))
    setLastComputed([])
    setLastInput(id)
    setFocus(id)
    setLogEntry({ kind: 'invalidate', input: id, invalidated: res.invalidated })
  }

  const onResult = (id: ReactiveNodeId) => {
    const res = readResult({ cached }, id)
    setCached([...res.session.cached])
    const computedSet = new Set(res.computed)
    setStale((prev) => prev.filter((x) => !computedSet.has(x)))
    setLastComputed(res.computed)
    setLastInput(null)
    setFocus(id)
    if (res.computed.length === 0) {
      setLogEntry({ kind: 'read-cached', target: id, reused: res.reused })
    } else {
      setLogEntry({ kind: 'read', target: id, computed: res.computed, reused: res.reused })
    }
  }

  const reset = () => {
    setCached([...REACTIVE_RESULT_IDS])
    setStale([])
    setLastComputed([])
    setLastInput(null)
    setLogEntry({ kind: 'reset' })
  }

  const readAll = () => {
    let session = createReactiveSession()
    session = readResult(session, 'cage_survey').session
    session = readResult(session, 'coordinate').session
    setCached([...session.cached])
    setStale([])
    setLastComputed([...REACTIVE_RESULT_IDS])
    setLastInput(null)
    setLogEntry({ kind: 'read', target: 'coordinate', computed: [...REACTIVE_RESULT_IDS], reused: [] })
  }

  const focusCopy = REACTIVE_NODE_COPY[focus]
  const focusDef = reactiveNode(focus)
  const cachedCount = cached.length
  const staleCount = stale.length

  const logText = useMemo(() => {
    const names = (ids: ReactiveNodeId[]) => (ids.length === 0 ? '—' : ids.join(', '))
    switch (logEntry.kind) {
      case 'reset':
        return zh
          ? '会话已重置：9 个结果全部在缓存中（相当于刚刚导出完一份结构）。'
          : 'Session reset: all 9 results are cached (as if a structure had just been exported).'
      case 'invalidate':
        return zh
          ? `修改 ${logEntry.input} → 只把下游标为失效（不计算）：${names(logEntry.invalidated)}`
          : `Changed ${logEntry.input} → only marked dependents stale (no computation): ${names(logEntry.invalidated)}`
      case 'read':
        return zh
          ? `读取 ${logEntry.target} → 新算 ${names(logEntry.computed)}；复用缓存 ${names(logEntry.reused)}`
          : `Read ${logEntry.target} → computed ${names(logEntry.computed)}; reused ${names(logEntry.reused)}`
      case 'read-cached':
        return zh
          ? `读取 ${logEntry.target} → 纯缓存命中，0 个节点需要重算（复用 ${names(logEntry.reused)}）`
          : `Read ${logEntry.target} → pure cache hit, 0 nodes recomputed (reused ${names(logEntry.reused)})`
    }
  }, [logEntry, zh])

  const statusClass: Record<'input' | 'cached' | 'stale' | 'idle', string> = {
    input: 'fill-white/75 stroke-slate-400/80 dark:fill-slate-800/80 dark:stroke-slate-500/80',
    cached:
      'fill-emerald-500/12 stroke-emerald-600/70 dark:fill-emerald-400/15 dark:stroke-emerald-400/70',
    stale: 'fill-amber-500/20 stroke-amber-600/85 dark:fill-amber-400/20 dark:stroke-amber-400/85',
    idle: 'fill-slate-500/8 stroke-slate-400/45 dark:fill-slate-400/8 dark:stroke-slate-500/45',
  }
  const dotClass: Record<'input' | 'cached' | 'stale' | 'idle', string> = {
    input: 'fill-slate-500 dark:fill-slate-300',
    cached: 'fill-emerald-600 dark:fill-emerald-400',
    stale: 'fill-amber-500 dark:fill-amber-400',
    idle: 'fill-slate-400/70 dark:fill-slate-500',
  }
  const textClass: Record<'input' | 'cached' | 'stale' | 'idle', string> = {
    input: 'fill-slate-900 dark:fill-slate-100',
    cached: 'fill-slate-900 dark:fill-slate-50',
    stale: 'fill-amber-950 dark:fill-amber-100',
    idle: 'fill-slate-500 dark:fill-slate-400',
  }

  return (
    <section id="genice3-architecture" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 软件架构（§2）' : '02 · Software architecture (§2)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '把求解器请出去，把中间量留在缓存里' : 'Move the solver out, keep the intermediates cached'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '一次生成会话从一个晶胞插件开始：它给出氧位点坐标、可选的氢键拓扑、笼形水合物的笼列表以及掺杂晶体的离子格位。GenIce3 用 3×3 整数矩阵扩胞，放入客体分子与替代离子，再把氧原子与掺杂离子当作节点、氢键当作边（方向 = 供体 → 受体）建成图。正常水分子 2 进 2 出；缺陷与掺杂离子周围的自由度被写成固定有向边（fixed edges），例如 NH₄⁺ 必须 4 条边全出。求解器 genice-core 在保持这些固定边的前提下给其余边定向，使网络满足冰规则并逼近目标净极化；GenIce3 再把有向图转成水分子取向，结合水模型与客体几何导出坐标。'
            : 'A session begins with a unit-cell plugin: it supplies oxygen coordinates, optional hydrogen-bond topology, the cage list of a clathrate hydrate and ion sites of a doped crystal. GenIce3 replicates the cell with a 3×3 integer matrix, places guests and substitutional ions, then forms a graph whose nodes are oxygens plus doped ions and whose edges are hydrogen bonds directed donor → acceptor. A normal water has two in and two out; degrees of freedom around defects and dopants are written as fixed directed edges (e.g. NH₄⁺ must have four outgoing edges). genice-core keeps those fixed edges and directs the rest so the network obeys the ice rules and approaches the target net polarization; GenIce3 then turns the digraph into molecular orientations, combines them with a water model and guest geometries, and exports coordinates.'}
        </p>

        {/* Fig. 1 data-flow strip */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? 'Fig. 1 · 数据流（虚线 = 插件）' : 'Fig. 1 · Data flow (dashed = plugin)'}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            {[
              { text: 'unitcell plugins', plugin: true },
              { text: 'undirected graph', plugin: false },
              { text: '+ fixed edges ← ions / defects', plugin: true },
              { text: 'genice-core', plugin: false },
              { text: 'ice graph (digraph)', plugin: false },
              { text: 'molecular orientations', plugin: false },
              { text: 'exporters', plugin: true },
            ].map((step, i, arr) => (
              <span key={i} className="inline-flex items-center gap-2">
                <span
                  className={`inline-flex rounded-xl px-2.5 py-1.5 font-medium ${
                    step.plugin
                      ? 'border border-dashed border-blue-600/50 bg-blue-500/8 text-blue-800 dark:border-blue-400/50 dark:text-blue-200'
                      : 'border border-black/10 bg-white/70 text-slate-800 dark:border-white/12 dark:bg-white/[0.05] dark:text-slate-200'
                  }`}
                >
                  {step.text}
                </span>
                {i < arr.length - 1 && <span className="text-slate-400">→</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Reactive DAG lab */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '响应式依赖实验室（Fig. 2）' : 'Reactive dependency lab (Fig. 2)'}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '点击输入节点 = 修改该输入（只标记失效，不计算）；点击结果节点 = 读取它（只补算缺失的祖先）。初始状态是“刚导出完一份结构”，9 个结果全部在缓存里。'
                  : 'Click an input node = change it (mark stale, compute nothing); click a result node = read it (compute missing ancestors only). You start just after an export, with all 9 results cached.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_INPUTS.map((id) => (
                <GlassButton key={id} size="sm" onClick={() => onInput(id)}>
                  {zh ? '改 ' : 'change '}
                  <span className="font-mono-tech">{id}</span>
                </GlassButton>
              ))}
              <GlassButton size="sm" onClick={readAll}>
                {zh ? '读取全部' : 'Read all'}
              </GlassButton>
              <GlassButton size="sm" icon={<RotateCcw />} iconPosition="start" onClick={reset}>
                {zh ? '重置' : 'Reset'}
              </GlassButton>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="overflow-x-auto xl:col-span-8">
              <svg viewBox="0 0 650 420" className="min-w-[560px] w-full" role="img" aria-label="GenIce3 reactive dependency graph">
                {EDGES.map((e) => {
                  const hot = lastComputed.includes(e.to)
                  const d = e.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ')
                  return (
                    <g key={`${e.from}->${e.to}`}>
                      <path
                        d={d}
                        fill="none"
                        strokeWidth={hot ? 1.8 : 1.3}
                        className={
                          hot
                            ? 'stroke-blue-600 dark:stroke-blue-400'
                            : 'stroke-slate-400/55 dark:stroke-slate-500/55'
                        }
                      />
                      <polygon
                        points={arrowHead(e.points)}
                        className={
                          hot
                            ? 'fill-blue-600 dark:fill-blue-400'
                            : 'fill-slate-400/70 dark:fill-slate-500/70'
                        }
                      />
                    </g>
                  )
                })}

                {REACTIVE_NODES.map((node) => {
                  const r = RECTS[node.id]
                  const status = statusOf(node.id)
                  const isRecent = lastComputed.includes(node.id)
                  const isChanged = lastInput === node.id
                  const isFocus = focus === node.id
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => (node.kind === 'input' ? onInput(node.id) : onResult(node.id))}
                      onMouseEnter={() => setFocus(node.id)}
                    >
                      <title>{`${node.id} — ${REACTIVE_NODE_COPY[node.id][lang]}`}</title>
                      <rect
                        x={r.x}
                        y={r.y}
                        width={r.w}
                        height={r.h}
                        rx={9}
                        strokeWidth={isRecent || isChanged || isFocus ? 2.4 : 1.2}
                        className={`${statusClass[status]} ${
                          isRecent
                            ? 'stroke-blue-600 dark:stroke-blue-400'
                            : isChanged
                              ? 'stroke-blue-600 dark:stroke-blue-400'
                              : isFocus
                                ? 'stroke-slate-600 dark:stroke-slate-300'
                                : ''
                        }`}
                      />
                      <circle cx={r.x + 12} cy={r.y + r.h / 2} r={3.4} className={dotClass[status]} />
                      <text
                        x={r.x + 21}
                        y={r.y + r.h / 2 + 3.6}
                        fontSize={10.5}
                        fontWeight={600}
                        className={`font-mono-tech pointer-events-none select-none ${textClass[status]}`}
                      >
                        {node.id}
                      </text>
                    </g>
                  )
                })}
              </svg>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded-full bg-emerald-500" />
                  {zh ? '已缓存' : 'cached'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded-full bg-amber-500" />
                  {zh ? '已失效（stale）' : 'stale (invalidated)'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block size-2.5 rounded-full bg-slate-400" />
                  {zh ? '未计算' : 'not computed'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 bg-blue-600" />
                  {zh ? '本次新算 / 刚修改的输入' : 'just computed / just changed'}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 xl:col-span-4">
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-emerald-700 dark:text-emerald-300">
                    {cachedCount}/9
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {zh ? '缓存中的结果' : 'results cached'}
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-amber-700 dark:text-amber-300">
                    {staleCount}
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {zh ? '失效待算' : 'stale'}
                  </div>
                </div>
                <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-blue-700 dark:text-blue-300">
                    {lastComputed.length}
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">
                    {zh ? '上次新算' : 'last computed'}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {zh ? '执行日志' : 'Log'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{logText}</p>
              </div>

              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {focus}
                  </span>
                  <span className="rounded-full border border-black/10 px-2 py-0.5 text-[10px] text-slate-600 dark:border-white/15 dark:text-slate-400">
                    {focusDef.kind === 'input' ? (zh ? '输入 · 点击修改' : 'input · click to change') : zh ? '结果 · 点击读取' : 'result · click to read'}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {focusCopy[lang]}
                </p>
                {focusDef.deps.length > 0 && (
                  <p className="mt-1.5 font-mono-tech text-[10.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                    deps: {focusDef.deps.join(', ')}
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '原文实测：在 §4 的 3456 分子强极化晶胞里，换一种导出格式或切换水模型会复用缓存的网络与取向，导出时间从约 1.5 s 降到 0.06 s（25×，约省 96%）。上面的节点计数是定性示意，不是计时模型。'
              : 'Measured in the paper: for the 3456-molecule polarized cell of §4, exporting a second format or switching the water model reuses the cached network and orientations, cutting export time from roughly 1.5 s to 0.06 s (25×, ≈96% saved). The node counts above are qualitative, not a timing model.'}
          </p>
        </div>
      </GlassCard>

      {/* Plugins */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '§2.3 四类插件，不改求解器也不改 GenIce3' : '§2.3 Four plugin families, modifying neither package'}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'unitcell', zh: '晶格 / 晶胞（one、CS1、CS2 …）', en: 'Crystal lattices (one, CS1, CS2 …)' },
            { name: 'exporter', zh: '输出格式（gromacs、cif、lammps、cage_survey …）', en: 'Output formats (gromacs, cif, lammps, cage_survey …)' },
            { name: 'molecule', zh: '水模型与客体分子（3site、me …）', en: 'Water models and guest molecules (3site, me …)' },
            { name: 'group', zh: '连接在离子上的取代基团（如甲基）', en: 'Substituent groups attached to ions (e.g. methyl)' },
          ].map((p) => (
            <div key={p.name} className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-300">{p.name}</div>
              <div className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{zh ? p.zh : p.en}</div>
            </div>
          ))}
        </div>
        <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <li>
            {zh
              ? '· 搜索两处：已安装发行版的 entry points（genice3.* 命名空间）与当前工作目录下的 unitcell/、exporter/、molecule/、group/ 目录——试一个新晶格或新输出格式只需一个 Python 文件。'
              : '· Searched in two places: entry points of installed distributions under the genice3.* namespaces, and unitcell/, exporter/, molecule/, group/ directories on the current working path — a single Python file is enough to try a new lattice or output format.'}
          </li>
          <li>
            {zh
              ? '· 与初代 GenIce 同一设计，但命名空间与传给 exporter 的对象遵循新 API；GenIce3 需要 genice-core 1.6+（1.x 系列）。'
              : '· Same design as the original GenIce, but namespaces and the objects passed to exporters follow the new API; GenIce3 requires genice-core 1.6+ (1.x series).'}
          </li>
        </ul>
      </GlassCard>
    </section>
  )
}
