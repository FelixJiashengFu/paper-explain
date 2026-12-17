import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  PAPER_POLARIZED_CASE,
  createDepolarizedTorus,
  decomposeTorusCycles,
  findTorusViolations,
  flipTorusEdge,
  isTorusBalanced,
  randomBalancedTorus,
  reverseTorusCycle,
  stage1RandomSearch,
  stage2GreedySearch,
  torusPolarizationIndex,
  vertexBalance,
  type Polarization2D,
  type TorusCycle,
  type TorusEdgeRef,
  type TorusState,
} from '../engine/geniceEngine'

const L = 4
const S = 76
const OX = 64
const OY = 46
const STUB = 36
const VR = 11

const PALETTE = [
  '#2563eb',
  '#059669',
  '#d97706',
  '#dc2626',
  '#7c3aed',
  '#0891b2',
  '#db2777',
  '#65a30d',
  '#ea580c',
  '#4f46e5',
]

const vx = (x: number) => OX + S * x
const vy = (y: number) => OY + S * y

interface Point {
  x: number
  y: number
}

interface ArrowSeg {
  key: string
  tail: Point
  head: Point
  tailTrim: boolean
  headTrim: boolean
  ref: TorusEdgeRef
}

function edgeKey(ref: TorusEdgeRef): string {
  return `${ref.kind}:${ref.index}`
}

function buildSegments(state: TorusState): ArrowSeg[] {
  const segs: ArrowSeg[] = []
  for (let y = 0; y < L; y += 1) {
    for (let x = 0; x < L; x += 1) {
      const i = y * L + x
      const ref: TorusEdgeRef = { kind: 'h', index: i }
      const dir = state.h[i]
      if (x < L - 1) {
        const a = { x: vx(x), y: vy(y) }
        const b = { x: vx(x + 1), y: vy(y) }
        segs.push({
          key: `h-${i}`,
          tail: dir === 1 ? a : b,
          head: dir === 1 ? b : a,
          tailTrim: true,
          headTrim: true,
          ref,
        })
      } else {
        const vR = { x: vx(L - 1), y: vy(y) }
        const eR = { x: vx(L - 1) + STUB, y: vy(y) }
        segs.push({
          key: `h-${i}-r`,
          tail: dir === 1 ? vR : eR,
          head: dir === 1 ? eR : vR,
          tailTrim: dir !== 1,
          headTrim: dir === 1,
          ref,
        })
        const vL = { x: vx(0), y: vy(y) }
        const eL = { x: vx(0) - STUB, y: vy(y) }
        segs.push({
          key: `h-${i}-l`,
          tail: dir === 1 ? eL : vL,
          head: dir === 1 ? vL : eL,
          tailTrim: dir === 1,
          headTrim: dir !== 1,
          ref,
        })
      }
    }
  }
  for (let y = 0; y < L; y += 1) {
    for (let x = 0; x < L; x += 1) {
      const i = y * L + x
      const ref: TorusEdgeRef = { kind: 'v', index: i }
      const dir = state.v[i]
      if (y < L - 1) {
        const a = { x: vx(x), y: vy(y) }
        const b = { x: vx(x), y: vy(y + 1) }
        segs.push({
          key: `v-${i}`,
          tail: dir === 1 ? a : b,
          head: dir === 1 ? b : a,
          tailTrim: true,
          headTrim: true,
          ref,
        })
      } else {
        const vB = { x: vx(x), y: vy(L - 1) }
        const eB = { x: vx(x), y: vy(L - 1) + STUB }
        segs.push({
          key: `v-${i}-b`,
          tail: dir === 1 ? vB : eB,
          head: dir === 1 ? eB : vB,
          tailTrim: dir !== 1,
          headTrim: dir === 1,
          ref,
        })
        const vT = { x: vx(x), y: vy(0) }
        const eT = { x: vx(x), y: vy(0) - STUB }
        segs.push({
          key: `v-${i}-t`,
          tail: dir === 1 ? eT : vT,
          head: dir === 1 ? vT : eT,
          tailTrim: dir === 1,
          headTrim: dir !== 1,
          ref,
        })
      }
    }
  }
  return segs
}

function segGeometry(seg: ArrowSeg) {
  const dx = seg.head.x - seg.tail.x
  const dy = seg.head.y - seg.tail.y
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const t0 = seg.tailTrim ? VR + 1.5 : 0
  const t1 = seg.headTrim ? VR + 2.5 : 0
  const p0 = { x: seg.tail.x + ux * t0, y: seg.tail.y + uy * t0 }
  const p1 = { x: seg.head.x - ux * t1, y: seg.head.y - uy * t1 }
  const bx = p1.x - ux * 7
  const by = p1.y - uy * 7
  const px = -uy * 3.6
  const py = ux * 3.6
  return {
    x1: p0.x,
    y1: p0.y,
    x2: p1.x - ux * 5,
    y2: p1.y - uy * 5,
    poly: `${p1.x},${p1.y} ${bx + px},${by + py} ${bx - px},${by - py}`,
  }
}

const TARGETS: Array<{ value: Polarization2D; zh: string; en: string }> = [
  { value: { nx: 0, ny: 0 }, zh: '去极化 (0,0)', en: 'Depolarized (0,0)' },
  { value: { nx: 0, ny: 4 }, zh: '沿 y 强极化 (0,4)', en: 'Polarized along y (0,4)' },
  { value: { nx: 4, ny: 0 }, zh: '沿 x 强极化 (4,0)', en: 'Polarized along x (4,0)' },
  { value: { nx: 4, ny: 4 }, zh: '双轴 (4,4)', en: 'Both axes (4,4)' },
]

interface LabMessage {
  zh: string
  en: string
  tone: 'ok' | 'warn' | 'info'
}

export function PolarizationSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [state, setState] = useState<TorusState>(() => createDepolarizedTorus(L))
  const [target, setTarget] = useState<Polarization2D>({ nx: 0, ny: 4 })
  const [showCycles, setShowCycles] = useState(true)
  const [hoverCycle, setHoverCycle] = useState<number | null>(null)
  const [rngSeed, setRngSeed] = useState(7)
  const [message, setMessage] = useState<LabMessage | null>(null)

  const violations = useMemo(() => findTorusViolations(state), [state])
  const balanced = violations.length === 0
  const index = useMemo(() => torusPolarizationIndex(state), [state])
  const cycles = useMemo<TorusCycle[]>(() => (balanced ? decomposeTorusCycles(state) : []), [state, balanced])
  const segments = useMemo(() => buildSegments(state), [state])

  const cycleOfEdge = useMemo(() => {
    const map = new Map<string, number>()
    for (const c of cycles) {
      for (const e of c.edges) map.set(edgeKey(e), c.id)
    }
    return map
  }, [cycles])

  const distance = Math.abs(index.nx - target.nx) + Math.abs(index.ny - target.ny)
  const cycleSum = useMemo(
    () => cycles.reduce((a, c) => ({ nx: a.nx + c.index.nx, ny: a.ny + c.index.ny }), { nx: 0, ny: 0 }),
    [cycles],
  )

  const onEdge = (ref: TorusEdgeRef) => {
    const next = flipTorusEdge(state, ref)
    setState(next)
    const bad = !isTorusBalanced(next)
    setMessage({
      tone: bad ? 'warn' : 'ok',
      zh: bad
        ? '翻转了 1 条键：两端节点的供体/受体数随之改变——原本平衡的话，会出现一对类水合氢（out 3）与类氢氧根（out 1）失衡。跨周期键被翻转时，极化指标还会跳 ±2。'
        : '翻转了 1 条键，冰规则恰好仍成立（例如恰好把某条边改回原向）。',
      en: bad
        ? 'Flipped one bond: the donor/acceptor counts at both endpoints change — from a balanced state this creates a hydronium-like (out 3) / hydroxide-like (out 1) pair. Flipping a wrap bond also jumps the index by ±2.'
        : 'Flipped one bond and the ice rules still hold (the edge simply returned to its old direction).',
    })
  }

  const onReverseCycle = (c: TorusCycle) => {
    setState(reverseTorusCycle(state, c))
    setMessage({
      tone: 'info',
      zh: `翻转环 #${c.id}（${c.edges.length} 条键）：每个节点仍然 2 进 2 出；总指标变化 Δ = (−2·${c.index.nx}, −2·${c.index.ny}) = (${-2 * c.index.nx}, ${-2 * c.index.ny})，新指标 (${index.nx - 2 * c.index.nx}, ${index.ny - 2 * c.index.ny})。`,
      en: `Reversed cycle #${c.id} (${c.edges.length} bonds): every node still has 2 in / 2 out; the index changes by Δ = (−2·${c.index.nx}, −2·${c.index.ny}) = (${-2 * c.index.nx}, ${-2 * c.index.ny}), new index (${index.nx - 2 * c.index.nx}, ${index.ny - 2 * c.index.ny}).`,
    })
  }

  const onReset = () => {
    setState(createDepolarizedTorus(L))
    setMessage({
      tone: 'info',
      zh: '重置为去极化参考态 (0,0)：8 个环全部绕环面一圈，其中两两反向、指标抵消。',
      en: 'Reset to the depolarized reference (0,0): all 8 cycles wind once around the torus, cancelling in pairs.',
    })
  }

  const onRandom = () => {
    const nextSeed = rngSeed + 1
    setRngSeed(nextSeed)
    setState(randomBalancedTorus(L, nextSeed, 4))
    setMessage({
      tone: 'info',
      zh: `随机合法态：从参考态出发随机翻转 4 个环（种子 ${nextSeed}）——冰规则全程保持，指标随之改变。`,
      en: `Random valid state: 4 random cycle reversals from the reference state (seed ${nextSeed}) — ice rules hold throughout while the index moves.`,
    })
  }

  const onStage1 = () => {
    const res = stage1RandomSearch(state, target, 1000, rngSeed)
    setState(res.state)
    setMessage({
      tone: res.distance === 0 ? 'ok' : 'info',
      zh: `阶段 1：对当前分解的 ${res.cycles} 个环做 1000 次随机方向分配，保留最接近目标 (${target.nx},${target.ny}) 的一次 → 指标 (${res.index.nx},${res.index.ny})，L1 距离 ${res.distance}。`,
      en: `Stage 1: 1000 random re-assignments of the ${res.cycles} cycle directions, keeping the closest to target (${target.nx},${target.ny}) → index (${res.index.nx},${res.index.ny}), L1 distance ${res.distance}.`,
    })
  }

  const onStage2 = () => {
    const res = stage2GreedySearch(state, target, 2000, rngSeed)
    setState(res.state)
    setMessage({
      tone: res.reached ? 'ok' : 'warn',
      zh: `阶段 2：${res.trials} 次试验、接受 ${res.accepted} 次环翻转（每次都必须严格靠近目标）→ 指标 (${res.index.nx},${res.index.ny})，${res.reached ? '命中目标' : '未在预算内命中'}，L1 距离 ${res.distance}。`,
      en: `Stage 2: ${res.trials} trials, ${res.accepted} accepted cycle reversals (each must strictly reduce the distance) → index (${res.index.nx},${res.index.ny}), ${res.reached ? 'target reached' : 'not reached within budget'}, L1 distance ${res.distance}.`,
    })
  }

  const toneClass = message
    ? message.tone === 'ok'
      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
      : message.tone === 'warn'
        ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200'
        : 'border-blue-500/40 bg-blue-500/10 text-blue-800 dark:text-blue-200'
    : ''

  const case3d = PAPER_POLARIZED_CASE
  const stage1Z = case3d.stage1Stop[2]
  const targetZ = case3d.target[2]

  return (
    <section id="genice3-polarization" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '03 · 交互实验室 1 · 极化控制（§3.1）' : '03 · Interactive lab 1 · Polarization control (§3.1)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '同向环、极化指标，以及两阶段搜索' : 'Homodromic cycles, the polarization index, and a two-stage search'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '体相的氢无序冰净极化为零，但在外电场或界面下可以被诱导出极化，部分极化的冰也可能是氢有序相与氢无序相之间的中间态。论文用“同向环”（homodromic cycle）来定义极化：无缺陷网络里每个水 2 进 2 出，所以整个有向网络可以分解成若干条边不相交、沿路氢键全部同向的闭合环。不穿越周期胞的局部环位移矢量和为零，不贡献净极化；穿越晶胞并回到等价周期像的环，其分数位移矢量之和为 +n 或 −n——这个 n 就是该环的极化指标 (nx, ny, nz)，所有环求和得到体系的总极化指标，去极化晶胞为 (0,0,0)。'
            : 'Bulk hydrogen-disordered ice has zero net polarization, yet external fields or interfaces can induce it, and partially polarized ice can sit between the hydrogen-ordered and disordered phases. The paper defines polarization through homodromic cycles: in a defect-free network every water has 2 in and 2 out, so the directed network decomposes into edge-disjoint closed cycles whose bonds all point the same way along the path. A local cycle that does not traverse the periodic cell sums to zero displacement and contributes nothing; a cycle that traverses the cell and returns to an equivalent periodic image sums to +n or −n — that n is the cycle’s polarization index (nx, ny, nz), the indices sum to the system’s total index, and a depolarized cell has (0,0,0).'}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              {zh ? '阶段 1 · 随机重定向（pol_loop_1，默认 1000）' : 'Stage 1 · random re-assignment (pol_loop_1, default 1000)'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '把初始分解得到的所有穿越环（有固定边时还包括连接它们的开路径）的方向随机分配，重复试验并保留总指标最接近目标的那次；代价极低，设 pol_loop_1 = 0 即关闭。对非极化与弱极化结构，默认 1000 次通常已足够。'
                : 'Directions of all traversing cycles from the initial decomposition (plus open paths connecting fixed edges when present) are assigned at random over repeated trials, keeping the assignment closest to the target. Very cheap; set pol_loop_1 = 0 to disable. The default 1000 usually suffices for non- or weakly polarized structures.'}
            </p>
          </div>
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              {zh ? '阶段 2 · 逐环翻转（pol_loop_2，默认 0 关闭）' : 'Stage 2 · cycle reversal (pol_loop_2, default 0 = off)'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '用于强极化目标：沿目标方向选两个相距很远的水分子，把两条有向路径拼成经过它们的同向环，翻转环上所有氢键（每个位点仍满足冰规则）；只有让总指标更接近目标时才接受。每次接受都单调缩小距离，但预算小不保证精确命中。'
                : 'For strongly polarized targets: pick two waters far apart along the target axis, join two directed paths into a homodromic cycle through them, and reverse every bond on the cycle (ice rules still hold at every site). Accept only if the total index gets closer to the target. Accepted moves shrink the distance monotonically, yet a small budget does not guarantee the exact target.'}
            </p>
          </div>
        </div>

        {/* ---------------- torus lab ---------------- */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '4×4 环面方冰实验室（六顶点模型 · 32 条键 · 16 个水）' : '4×4 square-ice torus lab (six-vertex model · 32 bonds · 16 waters)'}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '同一套图论定义搬到二维：节点 = 水，边 = 氢键，箭头 = 供体 → 受体，每个节点必须 2 进 2 出。边界上的短箭头是跨周期键（wrap edge），只有它们给 (nx, ny) 贡献 ±1。点击任意键可翻转它；点击右侧环列表可整环翻转。'
                  : 'The same graph definitions in 2D: nodes are waters, edges are bonds, arrows point donor → acceptor, every node needs 2 in / 2 out. Short arrows on the boundary are wrap edges — only they contribute ±1 to (nx, ny). Click any bond to flip it; click a cycle in the list to reverse the whole cycle.'}
              </p>
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showCycles}
                onChange={(e) => setShowCycles(e.target.checked)}
                className="size-3.5 accent-blue-600"
              />
              {zh ? '按环着色' : 'Colour by cycle'}
            </label>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mx-auto max-w-[440px] rounded-2xl border border-black/8 bg-white/70 p-2 dark:border-white/10 dark:bg-slate-950/30">
                <svg viewBox="0 0 356 320" className="w-full" role="img" aria-label="square ice on a torus">
                  {segments.map((seg) => {
                    const g = segGeometry(seg)
                    const cid = showCycles && balanced ? cycleOfEdge.get(edgeKey(seg.ref)) : undefined
                    const color = cid !== undefined ? PALETTE[cid % PALETTE.length] : '#94a3b8'
                    const hot = hoverCycle !== null && cid === hoverCycle
                    const width = hot ? 5.6 : cid !== undefined ? 3.2 : 2.4
                    const opacity = cid !== undefined || !showCycles || !balanced ? 1 : 0.85
                    return (
                      <g key={seg.key}>
                        <line
                          x1={g.x1}
                          y1={g.y1}
                          x2={g.x2}
                          y2={g.y2}
                          stroke={color}
                          strokeWidth={width}
                          strokeLinecap="round"
                          opacity={opacity}
                        />
                        <polygon points={g.poly} fill={color} opacity={opacity} />
                        <line
                          x1={seg.tail.x}
                          y1={seg.tail.y}
                          x2={seg.head.x}
                          y2={seg.head.y}
                          stroke="transparent"
                          strokeWidth={18}
                          className="cursor-pointer"
                          onClick={() => onEdge(seg.ref)}
                        />
                      </g>
                    )
                  })}

                  {Array.from({ length: L * L }, (_, i) => {
                    const x = i % L
                    const y = Math.floor(i / L)
                    const b = vertexBalance(state, x, y)
                    const o = b.out
                    const inc = b.in
                    const bad = o !== 2
                    const cx = vx(x)
                    const cy = vy(y)
                    return (
                      <g key={`v-${i}`}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={VR}
                          strokeWidth={bad ? 2 : 1.4}
                          className={
                            bad
                              ? o > 2
                                ? 'fill-amber-400 stroke-amber-700 dark:stroke-amber-200'
                                : 'fill-sky-400 stroke-sky-700 dark:stroke-sky-200'
                              : 'fill-white stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-300'
                          }
                        />
                        {bad && (
                          <text
                            x={cx}
                            y={cy + 2.8}
                            textAnchor="middle"
                            fontSize={8}
                            fontWeight={700}
                            className="pointer-events-none fill-slate-950 select-none"
                          >
                            {o}/{inc}
                          </text>
                        )}
                      </g>
                    )
                  })}
                </svg>
              </div>
              <p className="mt-1.5 text-center text-[11px] text-slate-500 dark:text-slate-400">
                {zh
                  ? '节点内数字 = out/in（仅失衡时显示）；琥珀色 = 供体过多（类水合氢），天蓝色 = 供体不足（类氢氧根）'
                  : 'Numbers inside a node = out/in (shown only when unbalanced); amber = excess donors (hydronium-like), sky = donor shortage (hydroxide-like)'}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <GlassButton size="sm" onClick={onReset}>
                  {zh ? '重置 (0,0)' : 'Reset (0,0)'}
                </GlassButton>
                <GlassButton size="sm" onClick={onRandom}>
                  {zh ? '随机合法态' : 'Random valid state'}
                </GlassButton>
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-blue-600 text-white disabled:opacity-40"
                  disabled={!balanced}
                  onClick={onStage1}
                >
                  {zh ? '阶段 1 · 随机重定向 ×1000' : 'Stage 1 · random ×1000'}
                </GlassButton>
                <GlassButton
                  size="sm"
                  material="tinted"
                  className="bg-indigo-600 text-white disabled:opacity-40"
                  disabled={!balanced}
                  onClick={onStage2}
                >
                  {zh ? '阶段 2 · 贪心翻环 ≤2000' : 'Stage 2 · greedy ≤2000'}
                </GlassButton>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {zh ? '目标指标：' : 'Target index:'}
                </span>
                {TARGETS.map((t) => {
                  const active = t.value.nx === target.nx && t.value.ny === target.ny
                  return (
                    <button
                      key={`${t.value.nx}-${t.value.ny}`}
                      type="button"
                      onClick={() => setTarget(t.value)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-black/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300'
                      }`}
                    >
                      {zh ? t.zh : t.en}
                    </button>
                  )
                })}
              </div>
              {!balanced && (
                <p className="mt-2 text-[11.5px] font-medium text-amber-700 dark:text-amber-300">
                  {zh
                    ? `当前有 ${violations.length} 个节点违反冰规则（2 进 2 出）：阶段 1 / 2 需要平衡网络，先点回失衡的键或重置。`
                    : `${violations.length} nodes currently violate the ice rules (2 in / 2 out): stages 1 / 2 need a balanced network — click the offending bonds back or reset.`}
                </p>
              )}
            </div>

            {/* right column */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {zh ? '当前状态' : 'Current state'}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
                      balanced
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {balanced ? (zh ? '冰规则 ✓ 全部 2 进 2 出' : 'Ice rules ✓ all 2-in / 2-out') : zh ? `${violations.length} 个节点失衡` : `${violations.length} nodes unbalanced`}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                    ({index.nx}, {index.ny})
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    {zh ? '目标' : 'target'} ({target.nx}, {target.ny}) · L1 {zh ? '距离' : 'distance'} {distance}
                  </span>
                </div>
                <MathFormula
                  display
                  tex={String.raw`n_x=\sum_{e\in \text{wrap}} w_x(e),\qquad n_y=\sum_{e\in \text{wrap}} w_y(e)`}
                />
                <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {zh
                    ? `每个跨周期键贡献 w = ±1。在本玩具里 |n| 最大为 4（每轴 4 个绕环的环各贡献 ±1）。总指标 = 所有环指标之和：Σ环 = (${cycleSum.nx}, ${cycleSum.ny})${balanced ? '，与上式一致 ✓' : ''}。`
                    : `Each wrap edge contributes w = ±1. Here |n| maxes out at 4 (four winding cycles per axis, ±1 each). Total index = sum of cycle indices: Σ cycles = (${cycleSum.nx}, ${cycleSum.ny})${balanced ? ', matching the wrap sum ✓' : ''}.`}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {zh ? '同向环分解 · 点击整环翻转' : 'Homodromic cycle decomposition · click to reverse'}
                </div>
                {balanced ? (
                  <div className="mt-2 flex flex-col gap-1">
                    {cycles.map((c) => {
                      const color = PALETTE[c.id % PALETTE.length]
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => onReverseCycle(c)}
                          onMouseEnter={() => setHoverCycle(c.id)}
                          onMouseLeave={() => setHoverCycle(null)}
                          className="flex items-center justify-between gap-2 rounded-lg border border-transparent px-2 py-1.5 text-left text-xs transition-colors hover:border-black/10 hover:bg-white/70 dark:hover:border-white/15 dark:hover:bg-white/[0.06]"
                        >
                          <span className="inline-flex items-center gap-2">
                            <span className="inline-block size-2.5 rounded-full" style={{ backgroundColor: color }} />
                            <span className="font-mono-tech font-semibold text-slate-900 dark:text-slate-100">#{c.id}</span>
                            <span className="text-slate-600 dark:text-slate-400">
                              {c.edges.length} {zh ? '条键' : 'bonds'}
                            </span>
                          </span>
                          <span className="font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                            Δ(n) = ({c.index.nx}, {c.index.ny}) · {zh ? '翻转 →' : 'flip →'} ({-2 * c.index.nx}, {-2 * c.index.ny})
                          </span>
                        </button>
                      )
                    })}
                    <p className="mt-1 border-t border-black/8 pt-1.5 text-[11px] text-slate-600 dark:border-white/10 dark:text-slate-400">
                      {zh
                        ? `共 ${cycles.length} 个环、覆盖 ${cycles.reduce((a, c) => a + c.edges.length, 0)} 条键；每个环的指标等于它穿越周期边界的净次数。`
                        : `${cycles.length} cycles covering ${cycles.reduce((a, c) => a + c.edges.length, 0)} bonds; a cycle’s index is its net number of boundary traversals.`}
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {zh
                      ? '网络失衡时无法做边不相交的环分解（存在 out ≠ 2 的节点）。先修复冰规则。'
                      : 'An unbalanced network admits no edge-disjoint cycle decomposition (some node has out ≠ 2). Restore the ice rules first.'}
                  </p>
                )}
              </div>

              {message && (
                <div className={`rounded-2xl border p-3 text-xs leading-relaxed ${toneClass}`}>
                  {zh ? message.zh : message.en}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 3D case study */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '原文的三维算例（§4.1）：6×6×6 = 3456 个水，目标 (0,0,72)' : 'The paper’s 3D case (§4.1): 6×6×6 = 3456 waters, target (0,0,72)'}
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
              seed {case3d.seed} · pol_loop_1 {case3d.polLoop1} · pol_loop_2 {case3d.polLoop2}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>{zh ? '阶段 1 之后：(4, −2, 12) 的 z 分量' : 'After stage 1: z component of (4, −2, 12)'}</span>
                  <span className="font-mono-tech">{stage1Z} / {targetZ}（{(stage1Z / targetZ * 100).toFixed(1)}%）</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${(stage1Z / targetZ) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>{zh ? '阶段 2 之后：(0, 0, 72) 精确命中' : 'After stage 2: (0, 0, 72) exactly'}</span>
                  <span className="font-mono-tech">{targetZ} / {targetZ}（100%）</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                  <div className="h-full rounded-full bg-emerald-600" style={{ width: '100%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>{zh ? '阶段 2 试验预算消耗：6251 / 10000' : 'Stage-2 budget used: 6251 / 10000'}</span>
                  <span className="font-mono-tech">62.51%</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                  <div className="h-full rounded-full bg-indigo-600" style={{ width: '62.51%' }} />
                </div>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <li>
                {zh
                  ? '· 3456 = 16 × 6³，即 one 晶胞含 16 个水；阶段 1 停下的 (4,−2,12) 与目标 (0,0,72) 的 L1 距离为 4+2+60 = 66，L2 距离 √3620 ≈ 60.17。'
                  : '· 3456 = 16 × 6³, i.e. 16 waters per `one` cell; the stage-1 stop (4,−2,12) is at L1 distance 4+2+60 = 66 and L2 distance √3620 ≈ 60.17 from (0,0,72).'}
              </li>
              <li>
                {zh
                  ? '· 阶段 1 只能给初始分解的环重排方向，沿 z 的可达上限由这些环的指标之和决定；论文明确指出“第一阶段单独到不了这个极化”，所以启用了阶段 2。'
                  : '· Stage 1 only re-assigns directions of the initial cycles, so its reach along z is capped by the sum of their indices; the paper states stage 1 alone cannot reach this polarization, hence stage 2 is enabled.'}
              </li>
              <li>
                {zh
                  ? '· 在本页的 4×4 玩具里每个环的指标都是 ±1 且数量充足，所以阶段 1 的 1000 次随机分配常常已经命中 (0,4)、(4,0)、(4,4)——这正好反衬出三维大晶胞为何必须靠阶段 2。'
                  : '· On this page’s 4×4 toy every cycle carries ±1 and there are plenty of them, so stage 1 often already hits (0,4), (4,0), (4,4) — which is exactly why the 3D cell needs stage 2.'}
              </li>
              <li>
                {zh
                  ? '· 随机种子会透传给 genice-core：给定晶格、目标极化与种子，复现同一个网络。'
                  : '· The random seed is passed to genice-core: a given lattice, target polarization and seed reproduce the same network.'}
              </li>
            </ul>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
