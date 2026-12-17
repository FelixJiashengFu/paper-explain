/**
 * Pure-TS numerical & graph core for the GenIce3 paper walkthrough.
 *
 * Source: Masakazu Matsumoto, Takuma Yagasaki, Hideki Tanaka,
 * "GenIce3: Redesigned generator for hydrogen-disordered ices and clathrate
 * hydrates", ChemRxiv preprint (16 Dec 2026), CC-BY 4.0,
 * DOI 10.26434/chemrxiv.15013523/v3.
 *
 * Everything here is either (a) arithmetic on numbers stated in the paper,
 * (b) a faithful re-implementation of a procedure the paper describes
 * (homodromic-cycle index, two-stage polarization search, L/D defect
 * bookkeeping, reactive invalidation), or (c) an explicitly labelled toy model
 * (the 2D square-ice / six-vertex torus) used to make the graph-theoretic
 * definitions tangible. Nothing is fitted to the paper's figures.
 */

// ---------------------------------------------------------------------------
// 1. Ice rules & Pauling residual entropy (Section 1)
// ---------------------------------------------------------------------------

/** CODATA molar gas constant, J K^-1 mol^-1. */
export const GAS_CONSTANT_R = 8.31446261815324

/** Calorimetric residual entropy of ice Ih quoted in the paper: 3.4 J K^-1 mol^-1 (Giauque & Stout 1936). */
export const CALORIMETRIC_ENTROPY = 3.4

/** The paper's rounded Pauling value: R ln(3/2) ~ 3.37 J K^-1 mol^-1. */
export const PAPER_PAULING_ENTROPY = 3.37

/** Pauling entropy per mole: S = R ln(3/2). */
export function paulingEntropyPerMole(): number {
  return GAS_CONSTANT_R * Math.log(1.5)
}

/** Relative gap (calorimetric - Pauling) / calorimetric. */
export function paulingRelativeGap(): number {
  return (CALORIMETRIC_ENTROPY - paulingEntropyPerMole()) / CALORIMETRIC_ENTROPY
}

/** Residual entropy per molecule in units of k_B: ln(3/2). */
export function residualEntropyPerMoleculeInKb(): number {
  return Math.log(1.5)
}

/**
 * Pauling counting: 2N bond halves each carrying H on one of two sides give
 * 2^(2N) arrangements; each molecule is "correct" (2 of its 4 bonds carry a
 * nearby proton) with probability C(4,2)/2^4 = 6/16 = 3/8, so
 * W ~ 2^(2N) (3/8)^N = (3/2)^N. Returns log10(W) to avoid overflow.
 */
export function paulingLog10Microstates(nMolecules: number): number {
  return nMolecules * Math.log10(1.5)
}

// ---------------------------------------------------------------------------
// 2. Supercell arithmetic & the paper's worked polarization case (Sections 3.1, 4.1)
// ---------------------------------------------------------------------------

export type Vec3 = readonly [number, number, number]

export function replicationFactor(rep: Vec3): number {
  return rep[0] * rep[1] * rep[2]
}

/** Number of water molecules after replicating a unit cell by an integer 3x3 matrix (diagonal rep). */
export function supercellWaterCount(unitCellWaters: number, rep: Vec3): number {
  return unitCellWaters * replicationFactor(rep)
}

/** The 6x6x6, 3456-molecule, target (0,0,72) example of Section 4.1. */
export const PAPER_POLARIZED_CASE = {
  rep: [6, 6, 6] as Vec3,
  waters: 3456,
  seed: 114,
  polLoop1: 1000,
  polLoop2: 10000,
  target: [0, 0, 72] as Vec3,
  stage1Stop: [4, -2, 12] as Vec3,
  stage2Trials: 6251,
} as const

export function l1Distance(a: Vec3, b: Vec3): number {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2])
}

export function l2Norm(a: Vec3): number {
  return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
}

export function l2Distance(a: Vec3, b: Vec3): number {
  return l2Norm([a[0] - b[0], a[1] - b[1], a[2] - b[2]])
}

/** Fraction of the pol_loop_2 budget consumed before the exact target was hit (6251 / 10000). */
export function stage2BudgetUsed(): number {
  return PAPER_POLARIZED_CASE.stage2Trials / PAPER_POLARIZED_CASE.polLoop2
}

// ---------------------------------------------------------------------------
// 3. Caching speed-up (Section 2.2): 1.5 s -> 0.06 s for a re-export / water-model switch
// ---------------------------------------------------------------------------

export const EXPORT_WITHOUT_CACHE_S = 1.5
export const EXPORT_WITH_CACHE_S = 0.06

export function exportSpeedup(): number {
  return EXPORT_WITHOUT_CACHE_S / EXPORT_WITH_CACHE_S
}

export function exportTimeSavedFraction(): number {
  return (EXPORT_WITHOUT_CACHE_S - EXPORT_WITH_CACHE_S) / EXPORT_WITHOUT_CACHE_S
}

// ---------------------------------------------------------------------------
// 4. Donor/acceptor bookkeeping for water, ions and defects (Sections 2.1, 3.2, 3.3)
// ---------------------------------------------------------------------------

export interface DegreeSignature {
  /** donated hydrogen bonds (edges leaving the node) */
  out: number
  /** accepted hydrogen bonds (edges entering the node) */
  in: number
}

/** Imbalance b = out - in. A valid directed network needs sum(b) = 0. */
export function imbalanceOf(sig: DegreeSignature): number {
  return sig.out - sig.in
}

export const NODE_SIGNATURES = {
  /** normal water obeying the ice rules */
  water: { out: 2, in: 2 },
  /** e.g. NH4+ : donates four hydrogen bonds */
  cation: { out: 4, in: 0 },
  /** accepts four hydrogen bonds */
  anion: { out: 0, in: 4 },
  /** H3O+: accepts one, donates three */
  hydronium: { out: 3, in: 1 },
  /** OH-: accepts three, donates one */
  hydroxide: { out: 1, in: 3 },
  /** each endpoint of a Bjerrum L bond after the post-processing step */
  bjerrumL: { out: 2, in: 1 },
  /** each endpoint of a Bjerrum D bond after the post-processing step */
  bjerrumD: { out: 2, in: 3 },
} as const satisfies Record<string, DegreeSignature>

export type NodeKind = keyof typeof NODE_SIGNATURES

/** Classify a vertex by its (out, in) counts for the torus lab tooltips. */
export function describeVertexBalance(outCount: number, inCount: number): NodeKind | 'other' {
  for (const kind of Object.keys(NODE_SIGNATURES) as NodeKind[]) {
    const sig = NODE_SIGNATURES[kind]
    if (sig.out === outCount && sig.in === inCount) return kind
  }
  return 'other'
}

export interface DefectCounts {
  cations: number
  anions: number
  hydronium: number
  hydroxide: number
  bjerrumL: number
  bjerrumD: number
}

/** Per-species contribution to sum(b) = out - in over all nodes. */
export const DEFECT_UNIT_IMBALANCE: Record<keyof DefectCounts, number> = {
  cations: 4,
  anions: -4,
  hydronium: 2,
  hydroxide: -2,
  /** L defect: two endpoints each end with (2 out, 1 in) -> +1 each */
  bjerrumL: 2,
  /** D defect: two endpoints each end with (2 out, 3 in) -> -1 each */
  bjerrumD: -2,
}

export interface DefectLedgerTerm {
  key: keyof DefectCounts
  count: number
  unit: number
  subtotal: number
}

export interface DefectLedger {
  terms: DefectLedgerTerm[]
  total: number
  balanced: boolean
}

/**
 * Global balance condition required before genice-core can orient the network:
 *   4(c - a) + 2(h - o) + 2(L - D) = 0   <=>   2(c - a) + (h - o) + (L - D) = 0
 */
export function defectLedger(counts: DefectCounts): DefectLedger {
  const keys = Object.keys(DEFECT_UNIT_IMBALANCE) as Array<keyof DefectCounts>
  const terms = keys.map((key) => {
    const unit = DEFECT_UNIT_IMBALANCE[key]
    return { key, count: counts[key], unit, subtotal: counts[key] * unit }
  })
  const total = terms.reduce((acc, t) => acc + t.subtotal, 0)
  return { terms, total, balanced: total === 0 }
}

/** Integer form of the balance equation (divided by 2): 2(c-a) + (h-o) + (L-D). */
export function defectLedgerInteger(counts: DefectCounts): number {
  return 2 * (counts.cations - counts.anions) + (counts.hydronium - counts.hydroxide) + (counts.bjerrumL - counts.bjerrumD)
}

/**
 * Bjerrum L defect on bond (i, j): site i is temporarily constrained as a
 * hydronium-like node (donates three bonds including i->j, accepts one); the
 * edge i->j is removed after solving, leaving both i and j with 2 out / 1 in.
 */
export function simulateLDefect(): {
  temporary: DegreeSignature
  afterRemoval: { i: DegreeSignature; j: DegreeSignature }
} {
  const temporary: DegreeSignature = { out: 3, in: 1 }
  // removing i->j removes one outgoing edge at i and one incoming edge at j
  return {
    temporary,
    afterRemoval: {
      i: { out: temporary.out - 1, in: temporary.in },
      j: { out: 2, in: 2 - 1 },
    },
  }
}

/**
 * Bjerrum D defect on bond (i, j): site i is temporarily constrained as a
 * hydroxide-like node (accepts three bonds including j->i, donates one); the
 * reverse edge i->j is added after solving, giving a bidirectional bond and
 * both endpoints 2 out / 3 in.
 */
export function simulateDDefect(): {
  temporary: DegreeSignature
  afterAddingReverse: { i: DegreeSignature; j: DegreeSignature }
} {
  const temporary: DegreeSignature = { out: 1, in: 3 }
  return {
    temporary,
    afterAddingReverse: {
      i: { out: temporary.out + 1, in: temporary.in },
      j: { out: 2, in: 2 + 1 },
    },
  }
}

// ---------------------------------------------------------------------------
// 5. Reactive evaluation DAG (Section 2.2, Fig. 2, Table 1)
// ---------------------------------------------------------------------------

export type ReactiveNodeId =
  | 'unitcell'
  | 'replication'
  | 'seed'
  | 'target_pol'
  | 'pol_loop_1'
  | 'pol_loop_2'
  | 'spot_ions'
  | 'protonic_defects'
  | 'bjerrum_defects'
  | 'water_model'
  | 'exporter'
  | 'cell'
  | 'lattice_sites'
  | 'graph'
  | 'cages'
  | 'fixed_edges'
  | 'cage_survey'
  | 'digraph'
  | 'orientations'
  | 'coordinate'

export interface ReactiveNodeDef {
  id: ReactiveNodeId
  kind: 'input' | 'result'
  deps: readonly ReactiveNodeId[]
}

/** Topologically ordered: every result appears after all of its result dependencies. */
export const REACTIVE_NODES: readonly ReactiveNodeDef[] = [
  { id: 'unitcell', kind: 'input', deps: [] },
  { id: 'replication', kind: 'input', deps: [] },
  { id: 'seed', kind: 'input', deps: [] },
  { id: 'target_pol', kind: 'input', deps: [] },
  { id: 'pol_loop_1', kind: 'input', deps: [] },
  { id: 'pol_loop_2', kind: 'input', deps: [] },
  { id: 'spot_ions', kind: 'input', deps: [] },
  { id: 'protonic_defects', kind: 'input', deps: [] },
  { id: 'bjerrum_defects', kind: 'input', deps: [] },
  { id: 'water_model', kind: 'input', deps: [] },
  { id: 'exporter', kind: 'input', deps: [] },
  { id: 'cell', kind: 'result', deps: ['unitcell', 'replication'] },
  { id: 'lattice_sites', kind: 'result', deps: ['cell'] },
  { id: 'graph', kind: 'result', deps: ['lattice_sites'] },
  { id: 'cages', kind: 'result', deps: ['lattice_sites'] },
  { id: 'fixed_edges', kind: 'result', deps: ['graph', 'spot_ions', 'protonic_defects', 'bjerrum_defects'] },
  { id: 'cage_survey', kind: 'result', deps: ['cages'] },
  { id: 'digraph', kind: 'result', deps: ['graph', 'fixed_edges', 'seed', 'target_pol', 'pol_loop_1', 'pol_loop_2'] },
  { id: 'orientations', kind: 'result', deps: ['digraph'] },
  { id: 'coordinate', kind: 'result', deps: ['orientations', 'water_model', 'exporter'] },
]

export const REACTIVE_INPUT_IDS: readonly ReactiveNodeId[] = REACTIVE_NODES.filter((n) => n.kind === 'input').map((n) => n.id)
export const REACTIVE_RESULT_IDS: readonly ReactiveNodeId[] = REACTIVE_NODES.filter((n) => n.kind === 'result').map((n) => n.id)

const REACTIVE_NODE_MAP: ReadonlyMap<ReactiveNodeId, ReactiveNodeDef> = new Map(REACTIVE_NODES.map((n) => [n.id, n]))

export function reactiveNode(id: ReactiveNodeId): ReactiveNodeDef {
  const def = REACTIVE_NODE_MAP.get(id)
  if (!def) throw new Error(`Unknown reactive node: ${id}`)
  return def
}

/** All results that transitively depend on any of the changed inputs. */
export function resultDependentsOf(changed: readonly ReactiveNodeId[]): ReactiveNodeId[] {
  const affected = new Set<ReactiveNodeId>()
  let grew = true
  while (grew) {
    grew = false
    for (const node of REACTIVE_NODES) {
      if (node.kind !== 'result' || affected.has(node.id)) continue
      if (node.deps.some((d) => changed.includes(d) || affected.has(d))) {
        affected.add(node.id)
        grew = true
      }
    }
  }
  return REACTIVE_RESULT_IDS.filter((id) => affected.has(id))
}

/** Results that must be computed (in topological order) to read `target`. */
export function resultAncestorsOf(target: ReactiveNodeId): ReactiveNodeId[] {
  const needed = new Set<ReactiveNodeId>()
  const visit = (id: ReactiveNodeId) => {
    for (const dep of reactiveNode(id).deps) {
      if (reactiveNode(dep).kind === 'result' && !needed.has(dep)) {
        needed.add(dep)
        visit(dep)
      }
    }
  }
  visit(target)
  needed.add(target)
  return REACTIVE_RESULT_IDS.filter((id) => needed.has(id))
}

export interface ReactiveSession {
  /** results currently held in cache (clean) */
  cached: readonly ReactiveNodeId[]
}

export function createReactiveSession(): ReactiveSession {
  return { cached: [] }
}

/** Assigning to an input triggers no computation; it only marks dependents stale. */
export function invalidateSession(
  session: ReactiveSession,
  changedInputs: readonly ReactiveNodeId[],
): { session: ReactiveSession; invalidated: ReactiveNodeId[] } {
  const affected = new Set(resultDependentsOf(changedInputs))
  const invalidated = session.cached.filter((id) => affected.has(id))
  return {
    session: { cached: session.cached.filter((id) => !affected.has(id)) },
    invalidated,
  }
}

/** Reading a result computes only its missing ancestors and reuses everything else. */
export function readResult(
  session: ReactiveSession,
  target: ReactiveNodeId,
): { session: ReactiveSession; computed: ReactiveNodeId[]; reused: ReactiveNodeId[] } {
  const cachedSet = new Set(session.cached)
  const needed = resultAncestorsOf(target)
  const computed = needed.filter((id) => !cachedSet.has(id))
  const reused = needed.filter((id) => cachedSet.has(id))
  const nextSet = new Set<ReactiveNodeId>([...session.cached, ...computed])
  return {
    session: { cached: REACTIVE_RESULT_IDS.filter((id) => nextSet.has(id)) },
    computed,
    reused,
  }
}

// ---------------------------------------------------------------------------
// 6. Toy model: 2D square ice (six-vertex model) on an L x L torus
//    Same graph-theoretic definitions as the paper's 3D case:
//    - nodes are water molecules, edges are hydrogen bonds, arrow = donor -> acceptor
//    - every node must have 2 incoming + 2 outgoing edges
//    - the network decomposes into edge-disjoint homodromic cycles
//    - a cycle's polarization index counts signed traversals of the periodic cell
// ---------------------------------------------------------------------------

export interface TorusEdgeRef {
  kind: 'h' | 'v'
  /** y * L + x of the anchor vertex */
  index: number
}

export interface TorusState {
  L: number
  /** horizontal edge (x,y)->(x+1,y): +1 = arrow anchor->neighbour (right), -1 = left */
  h: number[]
  /** vertical edge (x,y)->(x,y+1): +1 = arrow anchor->neighbour (up), -1 = down */
  v: number[]
}

export interface TorusVertexBalance {
  x: number
  y: number
  out: number
  in: number
  imbalance: number
}

export interface TorusCycle {
  id: number
  edges: TorusEdgeRef[]
  index: { nx: number; ny: number }
  /** true when the cycle traverses the periodic cell at least once */
  winding: boolean
}

export interface Polarization2D {
  nx: number
  ny: number
}

/** Deterministic 32-bit PRNG (mulberry32) so every lab run is reproducible. */
export function createRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * A valid, depolarized reference state for even L:
 * rows alternate all-right / all-left (so each row carries one in + one out
 * horizontally, and row windings cancel), columns alternate all-up / all-down.
 */
export function createDepolarizedTorus(L: number): TorusState {
  const n = L * L
  const h = new Array<number>(n)
  const v = new Array<number>(n)
  for (let y = 0; y < L; y += 1) {
    for (let x = 0; x < L; x += 1) {
      h[y * L + x] = y % 2 === 0 ? 1 : -1
      v[y * L + x] = x % 2 === 0 ? 1 : -1
    }
  }
  return { L, h, v }
}

/** Endpoints (anchor -> neighbour) of an edge, as vertex ids y*L+x. */
export function torusEdgeEndpoints(L: number, kind: 'h' | 'v', index: number): { a: number; b: number } {
  const x = index % L
  const y = Math.floor(index / L)
  if (kind === 'h') return { a: y * L + x, b: y * L + ((x + 1) % L) }
  return { a: y * L + x, b: ((y + 1) % L) * L + x }
}

/** True when the edge crosses the periodic boundary (and therefore can contribute to the index). */
export function isWrapEdge(L: number, kind: 'h' | 'v', index: number): boolean {
  const x = index % L
  const y = Math.floor(index / L)
  return kind === 'h' ? x === L - 1 : y === L - 1
}

/** Outgoing directed edges from vertex (x, y), in a fixed deterministic order. */
export function torusOutgoingEdges(state: TorusState, x: number, y: number): TorusEdgeRef[] {
  const { L, h, v } = state
  const xl = (x - 1 + L) % L
  const yd = (y - 1 + L) % L
  const out: TorusEdgeRef[] = []
  // right: anchor (x,y), dir +1 leaves (x,y)
  if (h[y * L + x] === 1) out.push({ kind: 'h', index: y * L + x })
  // left: anchor (xl,y), dir -1 leaves (x,y)
  if (h[y * L + xl] === -1) out.push({ kind: 'h', index: y * L + xl })
  // up: anchor (x,y), dir +1 leaves (x,y)
  if (v[y * L + x] === 1) out.push({ kind: 'v', index: y * L + x })
  // down: anchor (x,yd), dir -1 leaves (x,y)
  if (v[yd * L + x] === -1) out.push({ kind: 'v', index: yd * L + x })
  return out
}

export function vertexBalance(state: TorusState, x: number, y: number): TorusVertexBalance {
  const out = torusOutgoingEdges(state, x, y).length
  return { x, y, out, in: 4 - out, imbalance: out - (4 - out) }
}

export function findTorusViolations(state: TorusState): TorusVertexBalance[] {
  const { L } = state
  const bad: TorusVertexBalance[] = []
  for (let y = 0; y < L; y += 1) {
    for (let x = 0; x < L; x += 1) {
      const b = vertexBalance(state, x, y)
      if (b.out !== 2) bad.push(b)
    }
  }
  return bad
}

export function isTorusBalanced(state: TorusState): boolean {
  return findTorusViolations(state).length === 0
}

/**
 * Polarization index (nx, ny) = sum over all directed edges of the integer
 * cell-wrap vector. Non-wrap edges contribute 0; a wrap edge contributes +1
 * when it points across the boundary in the + direction, -1 otherwise.
 * For a balanced network this equals the sum of the cycle indices.
 */
export function torusPolarizationIndex(state: TorusState): Polarization2D {
  const { L, h, v } = state
  let nx = 0
  let ny = 0
  for (let y = 0; y < L; y += 1) nx += h[y * L + (L - 1)] === 1 ? 1 : -1
  for (let x = 0; x < L; x += 1) ny += v[(L - 1) * L + x] === 1 ? 1 : -1
  return { nx, ny }
}

/** Signed wrap contribution of a single directed edge traversal. */
export function wrapContribution(state: TorusState, ref: TorusEdgeRef): { nx: number; ny: number } {
  const { L, h, v } = state
  if (ref.kind === 'h') {
    if (ref.index % L !== L - 1) return { nx: 0, ny: 0 }
    return { nx: h[ref.index] === 1 ? 1 : -1, ny: 0 }
  }
  if (Math.floor(ref.index / L) !== L - 1) return { nx: 0, ny: 0 }
  return { nx: 0, ny: v[ref.index] === 1 ? 1 : -1 }
}

/**
 * Decompose a balanced orientation into edge-disjoint homodromic cycles.
 * For each still-unused directed edge v->w (vertices and outgoing edges in a
 * fixed deterministic order) a shortest directed path w -> v over unused
 * edges is found by BFS, closing the shortest cycle through that edge. The
 * residual graph stays balanced after removing a cycle, so every edge is
 * covered exactly once.
 */
export function decomposeTorusCycles(state: TorusState): TorusCycle[] {
  const { L } = state
  const n = L * L
  const keyOf = (e: TorusEdgeRef) => `${e.kind}:${e.index}`
  const used = new Set<string>()
  const cycles: TorusCycle[] = []
  const head = (cur: number, e: TorusEdgeRef) => {
    const { a, b } = torusEdgeEndpoints(L, e.kind, e.index)
    return a === cur ? b : a
  }

  for (let start = 0; start < n; start += 1) {
    const sx = start % L
    const sy = Math.floor(start / L)
    for (const first of torusOutgoingEdges(state, sx, sy)) {
      if (used.has(keyOf(first))) continue
      const w = head(start, first)
      const prevEdge = new Map<number, TorusEdgeRef>()
      const prevVertex = new Map<number, number>()
      const visited = new Set<number>([w])
      const queue: number[] = [w]
      let found = w === start
      while (queue.length > 0 && !found) {
        const cur = queue.shift() as number
        const cx = cur % L
        const cy = Math.floor(cur / L)
        for (const e of torusOutgoingEdges(state, cx, cy)) {
          if (used.has(keyOf(e)) || keyOf(e) === keyOf(first)) continue
          const nv = head(cur, e)
          if (visited.has(nv)) continue
          visited.add(nv)
          prevEdge.set(nv, e)
          prevVertex.set(nv, cur)
          if (nv === start) {
            found = true
            break
          }
          queue.push(nv)
        }
      }
      if (!found) continue
      const back: TorusEdgeRef[] = []
      let cur = start
      while (cur !== w) {
        const e = prevEdge.get(cur)
        const pv = prevVertex.get(cur)
        if (!e || pv === undefined) break
        back.push(e)
        cur = pv
      }
      back.reverse()
      const edges = [first, ...back]
      for (const e of edges) used.add(keyOf(e))
      let nx = 0
      let ny = 0
      for (const e of edges) {
        const c = wrapContribution(state, e)
        nx += c.nx
        ny += c.ny
      }
      cycles.push({ id: cycles.length, edges, index: { nx, ny }, winding: nx !== 0 || ny !== 0 })
    }
  }
  return cycles
}

/** Reverse every hydrogen bond along a cycle: ice rules stay intact at every node. */
export function reverseTorusCycle(state: TorusState, cycle: TorusCycle): TorusState {
  const h = [...state.h]
  const v = [...state.v]
  for (const e of cycle.edges) {
    if (e.kind === 'h') h[e.index] = -h[e.index]
    else v[e.index] = -v[e.index]
  }
  return { L: state.L, h, v }
}

/** Flip a single edge (the user's "edit" that may create ice-rule violations). */
export function flipTorusEdge(state: TorusState, ref: TorusEdgeRef): TorusState {
  const h = [...state.h]
  const v = [...state.v]
  if (ref.kind === 'h') h[ref.index] = -h[ref.index]
  else v[ref.index] = -v[ref.index]
  return { L: state.L, h, v }
}

/** Random valid state: start depolarized and reverse a few random cycles. */
export function randomBalancedTorus(L: number, seed: number, flips: number): TorusState {
  const rng = createRng(seed)
  let state = createDepolarizedTorus(L)
  for (let k = 0; k < flips; k += 1) {
    const cycles = decomposeTorusCycles(state)
    if (cycles.length === 0) break
    const pick = cycles[Math.min(cycles.length - 1, Math.floor(rng() * cycles.length))]
    state = reverseTorusCycle(state, pick)
  }
  return state
}

/** Apply a set of cycle reversals (by cycle id of the supplied decomposition). */
export function applyCycleFlips(state: TorusState, cycles: readonly TorusCycle[], flipIds: readonly number[]): TorusState {
  let next = state
  const ids = new Set(flipIds)
  for (const c of cycles) {
    if (ids.has(c.id)) next = reverseTorusCycle(next, c)
  }
  return next
}

export interface Stage1Result {
  state: TorusState
  index: Polarization2D
  /** cycle ids whose direction was reversed in the best trial */
  flips: number[]
  distance: number
  trials: number
  cycles: number
}

/**
 * Stage 1 of Section 3.1 on the torus: the directions of all cycles of the
 * initial decomposition are assigned at random over `trials` trials and the
 * assignment whose total index is closest (L1) to the target is kept.
 */
export function stage1RandomSearch(state: TorusState, target: Polarization2D, trials: number, seed: number): Stage1Result {
  const rng = createRng(seed)
  const cycles = decomposeTorusCycles(state)
  let bestIndex: Polarization2D = { nx: 0, ny: 0 }
  let bestFlips: number[] = []
  let bestDist = Number.POSITIVE_INFINITY
  for (let t = 0; t < trials; t += 1) {
    let nx = 0
    let ny = 0
    const flips: number[] = []
    for (const c of cycles) {
      const s = rng() < 0.5 ? -1 : 1
      if (s === -1) flips.push(c.id)
      nx += s * c.index.nx
      ny += s * c.index.ny
    }
    const d = Math.abs(nx - target.nx) + Math.abs(ny - target.ny)
    if (d < bestDist) {
      bestDist = d
      bestIndex = { nx, ny }
      bestFlips = flips
    }
  }
  return {
    state: applyCycleFlips(state, cycles, bestFlips),
    index: bestIndex,
    flips: bestFlips,
    distance: bestDist,
    trials,
    cycles: cycles.length,
  }
}

export interface Stage2Result {
  state: TorusState
  index: Polarization2D
  trials: number
  accepted: number
  reached: boolean
  distance: number
}

/**
 * Stage 2 of Section 3.1 on the torus: repeatedly pick a cycle, reverse it,
 * and accept the move only if it brings the total index strictly closer (L1)
 * to the target. Every accepted move monotonically reduces the distance.
 */
export function stage2GreedySearch(state: TorusState, target: Polarization2D, maxTrials: number, seed: number): Stage2Result {
  const rng = createRng(seed)
  let cur = state
  let idx = torusPolarizationIndex(cur)
  let dist = Math.abs(idx.nx - target.nx) + Math.abs(idx.ny - target.ny)
  let trials = 0
  let accepted = 0
  while (trials < maxTrials && dist > 0) {
    trials += 1
    const cycles = decomposeTorusCycles(cur)
    if (cycles.length === 0) break
    const pick = cycles[Math.min(cycles.length - 1, Math.floor(rng() * cycles.length))]
    const cand = { nx: idx.nx - 2 * pick.index.nx, ny: idx.ny - 2 * pick.index.ny }
    const d = Math.abs(cand.nx - target.nx) + Math.abs(cand.ny - target.ny)
    if (d < dist) {
      cur = reverseTorusCycle(cur, pick)
      idx = cand
      dist = d
      accepted += 1
    }
  }
  return { state: cur, index: idx, trials, accepted, reached: dist === 0, distance: dist }
}

// ---------------------------------------------------------------------------
// 7. Cage analysis helpers (Section 3.4)
// ---------------------------------------------------------------------------

/** Cage type label: "A" + number of bounding rings, optional trailing letter for ties. */
export function cageLabel(ringCount: number, variant?: string): string {
  return `A${ringCount}${variant ?? ''}`
}

export interface CageEulerResult {
  faces: number
  edges: number
  vertices: number
  /** true when E is an integer and V > 0 (a closed polyhedron is possible) */
  valid: boolean
  eulerCharacteristic: number
}

/**
 * Euler count for a polyhedron whose faces are p pentagons and h hexagons:
 *   F = p + h,  E = (5p + 6h)/2,  V = 2 + E - F.
 * A12 (CS-II dodecahedron) = 12 pentagons -> V = 20; A16 = 12 pentagons + 4 hexagons -> V = 28.
 */
export function cageEuler(pentagons: number, hexagons: number): CageEulerResult {
  const faces = pentagons + hexagons
  const twiceEdges = 5 * pentagons + 6 * hexagons
  const valid = twiceEdges % 2 === 0
  const edges = twiceEdges / 2
  const vertices = 2 + edges - faces
  return {
    faces,
    edges,
    vertices,
    valid: valid && vertices > 0,
    eulerCharacteristic: vertices - edges + faces,
  }
}

// ---------------------------------------------------------------------------
// 8. CIF hydrogen-site classification (Section 3.5)
// ---------------------------------------------------------------------------

export type CifHydrogenVerdict = 'solver' | 'fixed' | 'unexpected'

/**
 * Classify the hydrogen sites found between one pair of adjacent oxygens:
 *  - no H sites                       -> genice-core determines the direction
 *  - two half-occupied sites (0.5/0.5)-> genice-core determines the direction
 *  - exactly one fully occupied site   -> retained as a fixed edge
 */
export function classifyCifHydrogens(occupancies: readonly number[]): CifHydrogenVerdict {
  const occ = occupancies.filter((o) => o > 0.05)
  if (occ.length === 0) return 'solver'
  if (occ.length === 2 && occ.every((o) => Math.abs(o - 0.5) <= 0.05)) return 'solver'
  if (occ.length === 1 && Math.abs(occ[0] - 1) <= 0.05) return 'fixed'
  return 'unexpected'
}
