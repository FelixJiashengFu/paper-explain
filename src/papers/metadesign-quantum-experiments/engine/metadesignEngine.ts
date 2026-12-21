import { MAIN_VOCAB } from '../data/metadesignData'

// ---------------------------------------------------------------------------
// 1. Direct optimization computational cost scaling (SI Section 1, Eq. 1–4)
// ---------------------------------------------------------------------------

export interface ScalingMetrics {
  nParticles: number
  dimK: number
  numKets: number
  perfectMatchings: number
  flopsApprox: number
  flopsExact: number
  freeParams: number
}

export function doubleFactorialOdd(m: number): number {
  let result = 1
  for (let i = m; i > 1; i -= 2) {
    result *= i
  }
  return result
}

export function computeDirectOptScaling(nParticles: number, dimK: number): ScalingMetrics {
  if (nParticles < 2 || nParticles % 2 !== 0) {
    throw new Error(`Particle count must be an even integer >= 2 (got ${nParticles})`)
  }
  const numKets = Math.pow(dimK, nParticles)
  const perfectMatchings = doubleFactorialOdd(nParticles - 1)
  const halfN = nParticles / 2
  const flopsApprox = numKets * halfN * perfectMatchings
  const flopsExact = numKets * (halfN * perfectMatchings - 1)
  const freeParams = dimK * dimK * ((nParticles * (nParticles - 1)) / 2)
  return {
    nParticles,
    dimK,
    numKets,
    perfectMatchings,
    flopsApprox,
    flopsExact,
    freeParams,
  }
}

export function formatSci(value: number, sig = 3): string {
  if (!Number.isFinite(value)) return '∞'
  if (value === 0) return '0'
  if (value < 1e4 && Number.isInteger(value)) return value.toLocaleString('en-US')
  const exp = Math.floor(Math.log10(Math.abs(value)))
  const mant = value / Math.pow(10, exp)
  const rounded = Number(mant.toPrecision(sig))
  const sup = String(exp)
    .split('')
    .map((ch) => ({ '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' })[ch] ?? ch)
    .join('')
  return `${rounded} × 10${sup}`
}

// ---------------------------------------------------------------------------
// 2. Quantum state fidelity (Methods p. 8)
// ---------------------------------------------------------------------------

export function computeAmplitudeFidelity(target: readonly number[], candidate: readonly number[]): number {
  if (target.length !== candidate.length) {
    throw new Error('State vectors must have the same length')
  }
  let normT = 0
  let normC = 0
  let dot = 0
  for (let i = 0; i < target.length; i += 1) {
    normT += target[i] * target[i]
    normC += candidate[i] * candidate[i]
    dot += target[i] * candidate[i]
  }
  if (normT === 0 || normC === 0) return 0
  return (dot * dot) / (normT * normC)
}

export function computeKetMapFidelity(
  a: Readonly<Record<string, number>>,
  b: Readonly<Record<string, number>>,
): number {
  let normA = 0
  let normB = 0
  let dot = 0
  for (const [k, v] of Object.entries(a)) {
    normA += v * v
    if (Object.prototype.hasOwnProperty.call(b, k)) {
      dot += v * b[k]
    }
  }
  for (const v of Object.values(b)) {
    normB += v * v
  }
  if (normA === 0 || normB === 0) return 0
  return (dot * dot) / (normA * normB)
}

// ---------------------------------------------------------------------------
// 3. Transformer parameter count & QLoRA memory audit (p. 3 & SI Tables 1–2)
// ---------------------------------------------------------------------------

export function estimateSeq2SeqParams(opts: {
  nEmb: number
  nLayer: number
  vocabSize: number
  srcLen: number
  tgtLen: number
  bias?: boolean
}): number {
  const { nEmb: d, nLayer: L, vocabSize: V, srcLen, tgtLen, bias = false } = opts
  const encLayer = 12 * d * d + 2 * d + (bias ? 11 * d : 0)
  const decLayer = 16 * d * d + 3 * d + (bias ? 15 * d : 0)
  const embeddings = 2 * V * d + (srcLen + tgtLen) * d
  const lmHead = V * d
  return L * (encLayer + decLayer) + embeddings + lmHead
}

export interface MemoryBreakdown {
  weightsGb: number
  gradientsGb: number
  optimizerGb: number
  staticTotalGb: number
  activationsGb: number
  grandTotalGb: number
  fitsSingle40Gb: boolean
}

/** Exact SI Tables 1–2 memory model for Meta-Llama-3-8B fine-tuning. */
export function computeLlamaMemory(batchN: number, mode: 'full' | 'qlora'): MemoryBreakdown {
  const activationsGb = 1.5 * Math.max(0, batchN)
  if (mode === 'full') {
    const weightsGb = 15.1
    const gradientsGb = 15.1
    const optimizerGb = 60.5
    const staticTotalGb = 90.7
    const grandTotalGb = staticTotalGb + activationsGb
    return {
      weightsGb,
      gradientsGb,
      optimizerGb,
      staticTotalGb,
      activationsGb,
      grandTotalGb,
      fitsSingle40Gb: grandTotalGb <= 40,
    }
  }
  const weightsGb = 4.3 + 0.41
  const gradientsGb = 0.41
  const optimizerGb = 0.41
  const staticTotalGb = 5.5
  const grandTotalGb = staticTotalGb + activationsGb
  return {
    weightsGb,
    gradientsGb,
    optimizerGb,
    staticTotalGb,
    activationsGb,
    grandTotalGb,
    fitsSingle40Gb: grandTotalGb <= 40,
  }
}

// ---------------------------------------------------------------------------
// 4. Main-task greedy prefix tokenizer (data_main/tok.json)
// ---------------------------------------------------------------------------

export interface TokenChunk {
  token: string
  id: number
  category: 'special' | 'digit' | 'mode' | 'syntax' | 'operator' | 'unknown'
}

const ORDERED_VOCAB_ENTRIES: readonly [string, number][] = Object.entries(MAIN_VOCAB).sort(
  (a, b) => a[1] - b[1],
)

function tokenCategory(tok: string): TokenChunk['category'] {
  if (tok === '<PAD>' || tok === '<SOS>' || tok === '<EOS>') return 'special'
  if (/^[0-9]$/.test(tok)) return 'digit'
  if (/^[a-h][xyz]$/.test(tok)) return 'mode'
  if (tok === '+' || tok === '-' || tok === '*') return 'operator'
  return 'syntax'
}

export function tokenizeMainSequence(input: string): {
  tokens: TokenChunk[]
  unknownChars: string[]
} {
  const tokens: TokenChunk[] = [{ token: '<SOS>', id: MAIN_VOCAB['<SOS>'], category: 'special' }]
  const unknownChars: string[] = []
  let i = 0
  while (i < input.length) {
    let matched = false
    for (const [tok, id] of ORDERED_VOCAB_ENTRIES) {
      if (tok.startsWith('<')) continue
      if (input.startsWith(tok, i)) {
        tokens.push({ token: tok, id, category: tokenCategory(tok) })
        i += tok.length
        matched = true
        break
      }
    }
    if (!matched) {
      unknownChars.push(input[i])
      tokens.push({ token: input[i], id: -1, category: 'unknown' })
      i += 1
    }
  }
  tokens.push({ token: '<EOS>', id: MAIN_VOCAB['<EOS>'], category: 'special' })
  return { tokens, unknownChars }
}

// ---------------------------------------------------------------------------
// 5. PyTheus-style quantum optics simulator (Fig. 1, Fig. 4, ED Fig. 7)
// ---------------------------------------------------------------------------

export type OpticalProgramId = 'spin-half' | 'mg' | 'ghz' | 'dyck1'

export interface OpticalEdge {
  u: number
  v: number
  cu: 0 | 1 | 2
  cv: 0 | 1 | 2
  w: number
  fromLoop: boolean
}

export interface PerfectMatchingSample {
  edges: OpticalEdge[]
  ket: string
  amplitude: number
}

export interface OpticalEvalResult {
  programId: OpticalProgramId
  N: number
  numParticles: number
  useFix: boolean
  codeLines: { text: string; inLoop: boolean; note?: string }[]
  edges: OpticalEdge[]
  rawEdgeCount: number
  simulatedState: Record<string, number>
  targetState: Record<string, number>
  fidelity: number
  matchedKets: string[]
  missingKets: string[]
  extraKets: string[]
  totalMatchings: number
  matchingSamples: PerfectMatchingSample[]
}

const MODE_LETTERS = ['x', 'y', 'z'] as const

export function getOpticalCodeLines(
  programId: OpticalProgramId,
  useFix = true,
): { text: string; inLoop: boolean; note?: string }[] {
  if (programId === 'spin-half') {
    return [
      { text: 'C(0,1,0,0,1)', inLoop: false },
      { text: 'C(0,1,1,0,1)', inLoop: false },
      { text: 'C(0,2,0,0,1)', inLoop: false },
      { text: 'C(2+N,3+2×N,0,0,1)', inLoop: false },
      { text: 'C(2+N,3+2×N,1,0,1)', inLoop: false },
      { text: 'C(1+N,3+2×N,1,0,1)', inLoop: false },
      { text: 'for ii in range(N):', inLoop: true },
      { text: '    C(1+ii,3+N+ii,1,0,1)', inLoop: true },
      { text: '    C(2+ii,3+N+ii,0,0,1)', inLoop: true },
      { text: '    C(3+ii,3+N+ii,0,0,1)', inLoop: true },
    ]
  }
  if (programId === 'mg') {
    return [
      { text: 'C(0,1,0,1,1)', inLoop: false },
      { text: 'C(0,1,1,0,-1)', inLoop: false },
      { text: 'C(0,3+2×N,1,0,1)', inLoop: false },
      { text: 'C(0,3+2×N,0,1,-1)', inLoop: false },
      { text: 'C(1+2×N,2+2×N,0,1,1)', inLoop: false },
      { text: 'C(1+2×N,2+2×N,1,0,-1)', inLoop: false },
      { text: 'C(2+2×N,3+2×N,0,1,1)', inLoop: false },
      { text: 'C(2+2×N,3+2×N,1,0,-1)', inLoop: false },
      { text: 'for ii in range(N):', inLoop: true },
      { text: '    C(1+ii,2+ii,1,0,-1)', inLoop: true },
      { text: '    C(1+2×ii,2+2×ii,0,1,1)', inLoop: true },
      { text: '    C(2+2×ii,3+2×ii,0,1,1)', inLoop: true },
      { text: '    C(1+N+ii,2+N+ii,1,0,-1)', inLoop: true },
    ]
  }
  if (programId === 'ghz') {
    return [
      { text: 'C(0,1,0,0,1)', inLoop: false },
      { text: 'C(1+2×N,2+2×N,1,1,1)', inLoop: false },
      { text: 'C(2+2×N,3+2×N,0,0,1)', inLoop: false },
      { text: 'C(0,3+2×N,1,1,1)', inLoop: false },
      { text: 'for ii in range(N):', inLoop: true },
      useFix
        ? { text: '    C(1+2×ii,2+2×ii,1,1,1)', inLoop: true, note: 'fix: (0,0)→(1,1)' }
        : { text: '    C(1+2×ii,2+2×ii,0,0,1)', inLoop: true, note: 'Fig. 1 verbatim' },
      useFix
        ? { text: '    C(2+2×ii,3+2×ii,0,0,1)', inLoop: true, note: 'fix: (1,1)→(0,0)' }
        : { text: '    C(2+2×ii,3+2×ii,1,1,1)', inLoop: true, note: 'Fig. 1 verbatim' },
    ]
  }
  // dyck1 (Fig. 4 bottom verbatim)
  return [
    { text: 'C(+1+2×N,+2+2×N,2,0,1)', inLoop: false },
    { text: 'C(+3+2×N,+0+0×N,0,1,1)', inLoop: false },
    { text: 'C(+0+0×N,+2+2×N,1,0,1)', inLoop: false },
    { text: 'C(+1+0×N,+3+2×N,2,0,1)', inLoop: false },
    { text: 'C(+2+2×N,+0+0×N,0,1,-1)', inLoop: false },
    { text: 'for ii in range(N):', inLoop: true },
    { text: '    C(+1+0×N+2×ii,+2+0×N+2×ii,1,2,1)', inLoop: true },
    { text: '    C(+2+0×N+2×ii,+1+0×N+2×ii,1,2,1)', inLoop: true },
    { text: '    C(+1+0×N+1×ii,+3+0×N+1×ii,1,2,-1)', inLoop: true },
    { text: '    C(+3+2×N+0×ii,+1+1×N+2×ii,1,1,1)', inLoop: true },
  ]
}

export function expandOpticalProgram(
  programId: OpticalProgramId,
  N: number,
  useFix = true,
): { edges: OpticalEdge[]; rawEdgeCount: number } {
  const raw: OpticalEdge[] = []
  const add = (u: number, v: number, cu: 0 | 1 | 2, cv: 0 | 1 | 2, w: number, fromLoop: boolean) => {
    if (u <= v) raw.push({ u, v, cu, cv, w, fromLoop })
    else raw.push({ u: v, v: u, cu: cv, cv: cu, w, fromLoop })
  }

  if (programId === 'spin-half') {
    add(0, 1, 0, 0, 1, false)
    add(0, 1, 1, 0, 1, false)
    add(0, 2, 0, 0, 1, false)
    add(2 + N, 3 + 2 * N, 0, 0, 1, false)
    add(2 + N, 3 + 2 * N, 1, 0, 1, false)
    add(1 + N, 3 + 2 * N, 1, 0, 1, false)
    for (let ii = 0; ii < N; ii += 1) {
      add(1 + ii, 3 + N + ii, 1, 0, 1, true)
      add(2 + ii, 3 + N + ii, 0, 0, 1, true)
      add(3 + ii, 3 + N + ii, 0, 0, 1, true)
    }
  } else if (programId === 'mg') {
    add(0, 1, 0, 1, 1, false)
    add(0, 1, 1, 0, -1, false)
    add(0, 3 + 2 * N, 1, 0, 1, false)
    add(0, 3 + 2 * N, 0, 1, -1, false)
    add(1 + 2 * N, 2 + 2 * N, 0, 1, 1, false)
    add(1 + 2 * N, 2 + 2 * N, 1, 0, -1, false)
    add(2 + 2 * N, 3 + 2 * N, 0, 1, 1, false)
    add(2 + 2 * N, 3 + 2 * N, 1, 0, -1, false)
    for (let ii = 0; ii < N; ii += 1) {
      add(1 + ii, 2 + ii, 1, 0, -1, true)
      add(1 + 2 * ii, 2 + 2 * ii, 0, 1, 1, true)
      add(2 + 2 * ii, 3 + 2 * ii, 0, 1, 1, true)
      add(1 + N + ii, 2 + N + ii, 1, 0, -1, true)
    }
  } else if (programId === 'ghz') {
    add(0, 1, 0, 0, 1, false)
    add(1 + 2 * N, 2 + 2 * N, 1, 1, 1, false)
    add(2 + 2 * N, 3 + 2 * N, 0, 0, 1, false)
    add(0, 3 + 2 * N, 1, 1, 1, false)
    for (let ii = 0; ii < N; ii += 1) {
      if (useFix) {
        add(1 + 2 * ii, 2 + 2 * ii, 1, 1, 1, true)
        add(2 + 2 * ii, 3 + 2 * ii, 0, 0, 1, true)
      } else {
        add(1 + 2 * ii, 2 + 2 * ii, 0, 0, 1, true)
        add(2 + 2 * ii, 3 + 2 * ii, 1, 1, 1, true)
      }
    }
  } else {
    add(1 + 2 * N, 2 + 2 * N, 2, 0, 1, false)
    add(3 + 2 * N, 0, 0, 1, 1, false)
    add(0, 2 + 2 * N, 1, 0, 1, false)
    add(1, 3 + 2 * N, 2, 0, 1, false)
    add(2 + 2 * N, 0, 0, 1, -1, false)
    for (let ii = 0; ii < N; ii += 1) {
      add(1 + 2 * ii, 2 + 2 * ii, 1, 2, 1, true)
      add(2 + 2 * ii, 1 + 2 * ii, 1, 2, 1, true)
      add(1 + ii, 3 + ii, 1, 2, -1, true)
      add(3 + 2 * N, 1 + N + 2 * ii, 1, 1, 1, true)
    }
  }

  // Coalesce identical (u, v, cu, cv) edges by summing weights (as in shared_api.py).
  const acc = new Map<string, OpticalEdge>()
  for (const e of raw) {
    const key = `${e.u},${e.v},${e.cu},${e.cv}`
    const prev = acc.get(key)
    if (prev) {
      prev.w += e.w
      prev.fromLoop = prev.fromLoop || e.fromLoop
    } else {
      acc.set(key, { ...e })
    }
  }
  const coalesced = [...acc.values()].filter((e) => e.w !== 0)
  return { edges: coalesced, rawEdgeCount: raw.length }
}

export function simulateOpticalGraph(
  edges: readonly OpticalEdge[],
  numParticles: number,
  maxSamples = 32,
): {
  state: Record<string, number>
  totalMatchings: number
  matchingSamples: PerfectMatchingSample[]
} {
  const adj: Array<Array<{ to: number; cu: 0 | 1 | 2; cv: 0 | 1 | 2; w: number; edge: OpticalEdge }>> = Array.from(
    { length: numParticles },
    () => [],
  )
  for (const edge of edges) {
    if (edge.u === edge.v || edge.u < 0 || edge.v >= numParticles) continue
    adj[edge.u].push({ to: edge.v, cu: edge.cu, cv: edge.cv, w: edge.w, edge })
    adj[edge.v].push({ to: edge.u, cu: edge.cv, cv: edge.cu, w: edge.w, edge })
  }

  const stateMap = new Map<string, number>()
  const assign = new Array<number>(numParticles).fill(-1)
  const chosen: OpticalEdge[] = []
  const matchingSamples: PerfectMatchingSample[] = []
  let totalMatchings = 0
  const fullMask = (1 << numParticles) - 1

  function dfs(mask: number, amp: number) {
    if (mask === fullMask) {
      const ket = assign.map((c) => MODE_LETTERS[c]).join('')
      stateMap.set(ket, (stateMap.get(ket) ?? 0) + amp)
      totalMatchings += 1
      if (matchingSamples.length < maxSamples) {
        matchingSamples.push({ edges: [...chosen], ket, amplitude: amp })
      }
      return
    }
    let u = 0
    while ((mask & (1 << u)) !== 0) u += 1
    const uBit = 1 << u
    for (const item of adj[u]) {
      const v = item.to
      if (v <= u || (mask & (1 << v)) !== 0) continue
      assign[u] = item.cu
      assign[v] = item.cv
      chosen.push(item.edge)
      dfs(mask | uBit | (1 << v), amp * item.w)
      chosen.pop()
      assign[u] = -1
      assign[v] = -1
    }
  }

  dfs(0, 1)

  const state: Record<string, number> = {}
  const sortedKeys = [...stateMap.keys()].sort()
  for (const k of sortedKeys) {
    const val = stateMap.get(k)!
    if (val !== 0) state[k] = val
  }
  return { state, totalMatchings, matchingSamples }
}

function matMul3(a: number[][], b: number[][]): number[][] {
  const out = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ]
  for (let i = 0; i < 3; i += 1) {
    for (let j = 0; j < 3; j += 1) {
      let s = 0
      for (let k = 0; k < 3; k += 1) s += a[i][k] * b[k][j]
      out[i][j] = s
    }
  }
  return out
}

const MG_A0 = [
  [0, 0, 0],
  [1, 0, 0],
  [0, 1, 0],
]
const MG_A1 = [
  [0, 1, 0],
  [0, 0, -1],
  [0, 0, 0],
]

export function targetOpticalState(programId: OpticalProgramId, N: number): Record<string, number> {
  const nv = 2 * N + 4
  const out: Record<string, number> = {}

  if (programId === 'ghz') {
    out['x'.repeat(nv)] = 1
    out['y'.repeat(nv)] = 1
    return out
  }

  if (programId === 'spin-half') {
    const active = N + 3
    const pad = 'x'.repeat(nv - active)
    const build = (pos: number, prev: number, acc: string) => {
      if (pos === active) {
        out[acc + pad] = 1
        return
      }
      build(pos + 1, 0, acc + 'x')
      if (prev === 0) build(pos + 1, 1, acc + 'y')
    }
    build(0, 0, '')
    return out
  }

  if (programId === 'mg') {
    const eye = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]
    const build = (pos: number, mat: number[][], acc: string) => {
      if (pos === nv) {
        const tr = mat[0][0] + mat[1][1] + mat[2][2]
        if (tr !== 0) out[acc] = tr
        return
      }
      build(pos + 1, matMul3(mat, MG_A0), acc + 'x')
      build(pos + 1, matMul3(mat, MG_A1), acc + 'y')
    }
    build(0, eye, '')
    return out
  }

  // Dyck 1: Catalan words of (N+1) pairs of y='(' and z=')', padded with trailing 'xx'.
  const pairs = N + 1
  const pad = 'x'.repeat(nv - 2 * pairs)
  const gen = (word: string, openLeft: number, closeLeft: number) => {
    if (openLeft === 0 && closeLeft === 0) {
      out[word + pad] = 1
      return
    }
    if (openLeft > 0) gen(word + 'y', openLeft - 1, closeLeft)
    if (closeLeft > openLeft) gen(word + 'z', openLeft, closeLeft - 1)
  }
  gen('', pairs, pairs)
  return out
}

export function evaluateOpticalProgram(
  programId: OpticalProgramId,
  N: number,
  useFix = true,
): OpticalEvalResult {
  const numParticles = 2 * N + 4
  const { edges, rawEdgeCount } = expandOpticalProgram(programId, N, useFix)
  const { state: simulatedState, totalMatchings, matchingSamples } = simulateOpticalGraph(
    edges,
    numParticles,
    32,
  )
  const targetState = targetOpticalState(programId, N)
  const fidelity = computeKetMapFidelity(simulatedState, targetState)

  const matchedKets: string[] = []
  const missingKets: string[] = []
  const extraKets: string[] = []

  for (const k of Object.keys(targetState)) {
    if (Object.prototype.hasOwnProperty.call(simulatedState, k)) matchedKets.push(k)
    else missingKets.push(k)
  }
  for (const k of Object.keys(simulatedState)) {
    if (!Object.prototype.hasOwnProperty.call(targetState, k)) extraKets.push(k)
  }

  return {
    programId,
    N,
    numParticles,
    useFix,
    codeLines: getOpticalCodeLines(programId, useFix),
    edges,
    rawEdgeCount,
    simulatedState,
    targetState,
    fidelity,
    matchedKets,
    missingKets,
    extraKets,
    totalMatchings,
    matchingSamples,
  }
}

export function formatKetState(state: Readonly<Record<string, number>>, maxTerms = 24): string {
  const entries = Object.entries(state).sort((a, b) => a[0].localeCompare(b[0]))
  const shown = entries.slice(0, maxTerms).map(([k, w]) => `${w > 0 ? '+' : ''}${w}[${k}]`)
  if (entries.length > maxTerms) shown.push(`… (+${entries.length - maxTerms})`)
  return shown.join(' ')
}

// ---------------------------------------------------------------------------
// 6. Quantum circuit simulator (Fig. 5a, SI Tables 6–7)
// ---------------------------------------------------------------------------

export type CircuitProgramId = 'ghz' | 'aklt' | 'mg'

export interface CircuitGate {
  type: 'H' | 'X' | 'Z' | 'CNOT'
  qubits: [number] | [number, number]
  inLoop: boolean
}

export interface CircuitEvalResult {
  programId: CircuitProgramId
  NN: number
  numQubits: number
  codeLines: { text: string; inLoop: boolean }[]
  gates: CircuitGate[]
  stateTerms: { ket: string; coeff: number }[]
  targetTerms: { ket: string; coeff: number }[]
  fidelity: number
}

export function getCircuitCodeLines(programId: CircuitProgramId): { text: string; inLoop: boolean }[] {
  if (programId === 'ghz') {
    return [
      { text: 'qH(1+2×NN)', inLoop: false },
      { text: 'for ii in range(1+NN):', inLoop: true },
      { text: '    qCNOT(1+2×NN,NN-ii)', inLoop: true },
      { text: '    qCNOT(1+2×NN,2×NN-ii)', inLoop: true },
      { text: 'qCNOT(1+2×NN,NN)', inLoop: false },
    ]
  }
  if (programId === 'aklt') {
    return [
      { text: 'qZ(1+2×NN)', inLoop: false },
      { text: 'for ii in range(1+NN):', inLoop: true },
      { text: '    qH(1+2×ii)', inLoop: true },
      { text: '    qCNOT(1+2×ii,2×ii)', inLoop: true },
      { text: '    qZ(1+2×ii)', inLoop: true },
      { text: '    qX(2×ii)', inLoop: true },
      { text: 'qZ(1+2×NN)', inLoop: false },
      { text: 'qZ(1+2×NN)', inLoop: false },
    ]
  }
  return [
    { text: 'qX(1+2×NN)', inLoop: false },
    { text: 'for ii in range(1+NN):', inLoop: true },
    { text: '    qH(1+2×ii)', inLoop: true },
    { text: '    qX(2×ii)', inLoop: true },
    { text: '    qZ(1+2×ii)', inLoop: true },
    { text: '    qCNOT(1+2×ii,2×ii)', inLoop: true },
    { text: 'qZ(1+2×NN)', inLoop: false },
  ]
}

export function expandCircuitGates(programId: CircuitProgramId, NN: number): CircuitGate[] {
  const gates: CircuitGate[] = []
  if (programId === 'ghz') {
    gates.push({ type: 'H', qubits: [1 + 2 * NN], inLoop: false })
    for (let ii = 0; ii < 1 + NN; ii += 1) {
      gates.push({ type: 'CNOT', qubits: [1 + 2 * NN, NN - ii], inLoop: true })
      gates.push({ type: 'CNOT', qubits: [1 + 2 * NN, 2 * NN - ii], inLoop: true })
    }
    gates.push({ type: 'CNOT', qubits: [1 + 2 * NN, NN], inLoop: false })
  } else if (programId === 'aklt') {
    gates.push({ type: 'Z', qubits: [1 + 2 * NN], inLoop: false })
    for (let ii = 0; ii < 1 + NN; ii += 1) {
      gates.push({ type: 'H', qubits: [1 + 2 * ii], inLoop: true })
      gates.push({ type: 'CNOT', qubits: [1 + 2 * ii, 2 * ii], inLoop: true })
      gates.push({ type: 'Z', qubits: [1 + 2 * ii], inLoop: true })
      gates.push({ type: 'X', qubits: [2 * ii], inLoop: true })
    }
    gates.push({ type: 'Z', qubits: [1 + 2 * NN], inLoop: false })
    gates.push({ type: 'Z', qubits: [1 + 2 * NN], inLoop: false })
  } else {
    gates.push({ type: 'X', qubits: [1 + 2 * NN], inLoop: false })
    for (let ii = 0; ii < 1 + NN; ii += 1) {
      gates.push({ type: 'H', qubits: [1 + 2 * ii], inLoop: true })
      gates.push({ type: 'X', qubits: [2 * ii], inLoop: true })
      gates.push({ type: 'Z', qubits: [1 + 2 * ii], inLoop: true })
      gates.push({ type: 'CNOT', qubits: [1 + 2 * ii, 2 * ii], inLoop: true })
    }
    gates.push({ type: 'Z', qubits: [1 + 2 * NN], inLoop: false })
  }
  return gates
}

function statevectorToTerms(sv: Float64Array, numQubits: number): { ket: string; coeff: number }[] {
  const nonZero: { ket: string; val: number }[] = []
  for (let idx = 0; idx < sv.length; idx += 1) {
    const val = sv[idx]
    if (Math.abs(val) > 1e-9) {
      let ket = ''
      for (let q = 0; q < numQubits; q += 1) {
        ket += ((idx >> (numQubits - 1 - q)) & 1) === 1 ? 'Y' : 'X'
      }
      nonZero.push({ ket, val })
    }
  }
  if (nonZero.length === 0) return []
  const minAbs = Math.min(...nonZero.map((t) => Math.abs(t.val)))
  const globalSign = nonZero[0].val >= 0 ? 1 : -1
  return nonZero.map(({ ket, val }) => ({
    ket,
    coeff: Math.round((globalSign * val) / minAbs),
  }))
}

export function simulateCircuitProgram(programId: CircuitProgramId, NN: number): CircuitEvalResult {
  const numQubits = 2 * NN + 2
  const gates = expandCircuitGates(programId, NN)
  const size = 1 << numQubits
  let sv = new Float64Array(size)
  sv[0] = 1
  const invSqrt2 = Math.SQRT1_2

  for (const g of gates) {
    if (g.type === 'H') {
      const bit = numQubits - 1 - g.qubits[0]
      const step = 1 << bit
      for (let i = 0; i < size; i += step << 1) {
        for (let j = 0; j < step; j += 1) {
          const a = sv[i + j]
          const b = sv[i + j + step]
          sv[i + j] = (a + b) * invSqrt2
          sv[i + j + step] = (a - b) * invSqrt2
        }
      }
    } else if (g.type === 'X') {
      const bit = numQubits - 1 - g.qubits[0]
      const step = 1 << bit
      for (let i = 0; i < size; i += step << 1) {
        for (let j = 0; j < step; j += 1) {
          const tmp = sv[i + j]
          sv[i + j] = sv[i + j + step]
          sv[i + j + step] = tmp
        }
      }
    } else if (g.type === 'Z') {
      const bit = numQubits - 1 - g.qubits[0]
      const mask = 1 << bit
      for (let idx = 0; idx < size; idx += 1) {
        if ((idx & mask) !== 0) sv[idx] = -sv[idx]
      }
    } else if (g.qubits.length === 2) {
      const cMask = 1 << (numQubits - 1 - g.qubits[0])
      const tMask = 1 << (numQubits - 1 - g.qubits[1])
      const next = new Float64Array(sv)
      for (let idx = 0; idx < size; idx += 1) {
        if ((idx & cMask) !== 0) next[idx ^ tMask] = sv[idx]
      }
      sv = next
    }
  }

  const stateTerms = statevectorToTerms(sv, numQubits)

  // Target states from SI Table 7 (AKLT & MG both equal dimerized singlets in SI Table 7!).
  const targetMap: Record<string, number> = {}
  if (programId === 'ghz') {
    targetMap['X'.repeat(numQubits)] = 1
    targetMap['Y'.repeat(numQubits)] = 1
  } else {
    const pairs = NN + 1
    const buildSinglet = (p: number, s: string, sign: number) => {
      if (p === pairs) {
        targetMap[s] = sign
        return
      }
      buildSinglet(p + 1, s + 'XY', sign)
      buildSinglet(p + 1, s + 'YX', -sign)
    }
    buildSinglet(0, '', 1)
  }

  const stateMap: Record<string, number> = {}
  for (const t of stateTerms) stateMap[t.ket] = t.coeff
  const fidelity = computeKetMapFidelity(stateMap, targetMap)
  const targetTerms = Object.entries(targetMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([ket, coeff]) => ({ ket, coeff }))

  return {
    programId,
    NN,
    numQubits,
    codeLines: getCircuitCodeLines(programId),
    gates,
    stateTerms,
    targetTerms,
    fidelity,
  }
}

// ---------------------------------------------------------------------------
// 7. Quantum graph state simulator (Fig. 5b, SI Table 8)
// ---------------------------------------------------------------------------

export type GraphProgramId = 'linear' | 'ring' | 'star'

export interface GraphEvalResult {
  programId: GraphProgramId
  NN: number
  numQubits: number
  codeLines: { text: string; inLoop: boolean }[]
  rawCalls: [number, number][]
  reducedEdges: [number, number][]
  canceledPairCount: number
  stateTerms: { ket: string; coeff: number }[]
  fidelityVsCanonical: number
}

export function getGraphCodeLines(programId: GraphProgramId): { text: string; inLoop: boolean }[] {
  if (programId === 'linear') {
    return [
      { text: 'qCZ(1+2×NN,2×NN)', inLoop: false },
      { text: 'qCZ(1+2×NN,2×NN)', inLoop: false },
      { text: 'qCZ(1+2×NN,2×NN)', inLoop: false },
      { text: 'qCZ(1+2×NN,2×NN)', inLoop: false },
      { text: 'for ii in range(1+NN):', inLoop: true },
      { text: '    qCZ(1+2×NN-ii,2×NN-ii)', inLoop: true },
      { text: '    qCZ(1+ii,ii)', inLoop: true },
      { text: 'qCZ(1+NN,NN)', inLoop: false },
    ]
  }
  if (programId === 'ring') {
    return [
      { text: 'qCZ(1+2×NN,0)', inLoop: false },
      { text: 'qCZ(1+2×NN,2×NN)', inLoop: false },
      { text: 'qCZ(1+2×NN,2×NN)', inLoop: false },
      { text: 'for ii in range(1+NN):', inLoop: true },
      { text: '    qCZ(1+2×NN-ii,2×NN-ii)', inLoop: true },
      { text: '    qCZ(1+NN-ii,NN-ii)', inLoop: true },
      { text: 'qCZ(1+NN,NN)', inLoop: false },
    ]
  }
  return [
    { text: 'qCZ(1+2×NN,0)', inLoop: false },
    { text: 'qCZ(1+2×NN,0)', inLoop: false },
    { text: 'qCZ(1+2×NN,0)', inLoop: false },
    { text: 'qCZ(1+2×NN,0)', inLoop: false },
    { text: 'for ii in range(1+NN):', inLoop: true },
    { text: '    qCZ(0,1+2×NN-ii)', inLoop: true },
    { text: '    qCZ(0,1+NN-ii)', inLoop: true },
    { text: 'qCZ(1+NN,0)', inLoop: false },
  ]
}

export function simulateGraphStateProgram(programId: GraphProgramId, NN: number): GraphEvalResult {
  const numQubits = 2 * NN + 2
  const rawCalls: [number, number][] = []
  const push = (a: number, b: number) => {
    rawCalls.push(a <= b ? [a, b] : [b, a])
  }

  if (programId === 'linear') {
    for (let k = 0; k < 4; k += 1) push(1 + 2 * NN, 2 * NN)
    for (let ii = 0; ii < 1 + NN; ii += 1) {
      push(1 + 2 * NN - ii, 2 * NN - ii)
      push(1 + ii, ii)
    }
    push(1 + NN, NN)
  } else if (programId === 'ring') {
    push(1 + 2 * NN, 0)
    push(1 + 2 * NN, 2 * NN)
    push(1 + 2 * NN, 2 * NN)
    for (let ii = 0; ii < 1 + NN; ii += 1) {
      push(1 + 2 * NN - ii, 2 * NN - ii)
      push(1 + NN - ii, NN - ii)
    }
    push(1 + NN, NN)
  } else {
    for (let k = 0; k < 4; k += 1) push(1 + 2 * NN, 0)
    for (let ii = 0; ii < 1 + NN; ii += 1) {
      push(0, 1 + 2 * NN - ii)
      push(0, 1 + NN - ii)
    }
    push(1 + NN, 0)
  }

  // CZ^2 = I => edge survives iff parity of occurrences is odd.
  const counts = new Map<string, number>()
  for (const [a, b] of rawCalls) {
    const key = `${a}-${b}`
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  const reducedEdges: [number, number][] = []
  let canceledPairCount = 0
  for (const [key, count] of counts.entries()) {
    canceledPairCount += Math.floor(count / 2)
    if (count % 2 === 1) {
      const [a, b] = key.split('-').map(Number)
      reducedEdges.push([a, b])
    }
  }
  reducedEdges.sort((p, q) => p[0] - q[0] || p[1] - q[1])

  // Compute graph state amplitude signs directly on |+>^⊗n (exact for up to 8 qubits = 256 terms).
  const size = 1 << numQubits
  const stateTerms: { ket: string; coeff: number }[] = []
  for (let idx = 0; idx < size; idx += 1) {
    let phaseParity = 0
    for (const [a, b] of reducedEdges) {
      const ba = (idx >> (numQubits - 1 - a)) & 1
      const bb = (idx >> (numQubits - 1 - b)) & 1
      phaseParity ^= ba & bb
    }
    let ket = ''
    for (let q = 0; q < numQubits; q += 1) {
      ket += ((idx >> (numQubits - 1 - q)) & 1) === 1 ? 'Y' : 'X'
    }
    stateTerms.push({ ket, coeff: phaseParity === 1 ? -1 : 1 })
  }

  // Compare against SI Table 8 canonical edge sets (note Ring at NN=0 has 0 edges in SI Table 8).
  const expected = new Set<string>()
  if (programId === 'linear') {
    for (let i = 0; i < numQubits - 1; i += 1) expected.add(`${i}-${i + 1}`)
  } else if (programId === 'ring') {
    if (numQubits > 2) {
      for (let i = 0; i < numQubits - 1; i += 1) expected.add(`${i}-${i + 1}`)
      expected.add(`0-${numQubits - 1}`)
    }
  } else {
    for (let i = 1; i < numQubits; i += 1) expected.add(`0-${i}`)
  }
  const actual = new Set(reducedEdges.map(([a, b]) => `${a}-${b}`))
  const same = expected.size === actual.size && [...expected].every((k) => actual.has(k))

  return {
    programId,
    NN,
    numQubits,
    codeLines: getGraphCodeLines(programId),
    rawCalls,
    reducedEdges,
    canceledPairCount,
    stateTerms,
    fidelityVsCanonical: same ? 1 : 0,
  }
}
