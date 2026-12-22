import {
  FIG2B_OCTAMER_EDGES,
  FIG2B_OCTAMER_NODES,
  TABLE1_VIPEA,
  TABLE3_MD_WINDOWS,
  TABLE4_ABLATIONS,
  TABLE5_BCDB,
} from '../data/uniMacro2Data'

// ============================================================================
// 1. Polymer Chain Topology Builder & Stage-2 Distance-Biased Global Attention
//    (Paper Page 12 Eq. 1 + Figure 1c + Figure 3 Topologies + Table 4 2-Hop)
// ============================================================================

export type ChainTopologyId = 'linear' | 'cyclic' | 'branched' | 'comb' | 'star'
export type SequencePatternId =
  | 'block'
  | 'alternating'
  | 'gradient'
  | 'random'
  | 'junction-enriched'

export interface ChainNode {
  id: number
  monomerType: 'A' | 'B'
  x: number // SVG coordinate in [0, 360]
  y: number // SVG coordinate in [0, 220]
  degree: number
  isJunction: boolean
}

export interface ChainGraph {
  topology: ChainTopologyId
  pattern: SequencePatternId
  nodes: readonly ChainNode[]
  edges: readonly (readonly [number, number])[]
  distances: readonly (readonly number[])[]
  diameter: number
  meanPathLength: number
}

const TOPOLOGY_BLUEPRINTS: Record<
  ChainTopologyId,
  {
    coords: readonly (readonly [number, number])[]
    edges: readonly (readonly [number, number])[]
  }
> = {
  // 12-mer linear chain laid out in gentle zigzag for readability
  linear: {
    coords: [
      [26, 110],
      [54, 82],
      [82, 138],
      [110, 82],
      [138, 138],
      [166, 82],
      [194, 138],
      [222, 82],
      [250, 138],
      [278, 82],
      [306, 138],
      [334, 110],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 9],
      [9, 10],
      [10, 11],
    ],
  },
  // 12-mer cyclic ring
  cyclic: {
    coords: Array.from({ length: 12 }, (_, i) => {
      const angle = (i * 2 * Math.PI) / 12 - Math.PI / 2
      return [
        Math.round(180 + 82 * Math.cos(angle)),
        Math.round(110 + 78 * Math.sin(angle)),
      ] as const
    }),
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 9],
      [9, 10],
      [10, 11],
      [11, 0],
    ],
  },
  // 12-mer branched tree (8-mer backbone + two branches of lengths 2 and 2)
  branched: {
    coords: [
      [30, 125],
      [74, 125],
      [118, 125], // junction 2
      [162, 125],
      [206, 125],
      [250, 125], // junction 5
      [294, 125],
      [334, 125],
      [118, 72],
      [148, 36],
      [250, 174],
      [290, 192],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [2, 8],
      [8, 9],
      [5, 10],
      [10, 11],
    ],
  },
  // 12-mer comb polymer (6-mer backbone + 6 side teeth alternating up/down)
  comb: {
    coords: [
      [55, 110],
      [105, 110],
      [155, 110],
      [205, 110],
      [255, 110],
      [305, 110],
      [55, 48],
      [105, 172],
      [155, 48],
      [205, 172],
      [255, 48],
      [305, 172],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [0, 6],
      [1, 7],
      [2, 8],
      [3, 9],
      [4, 10],
      [5, 11],
    ],
  },
  // 12-mer 4-arm star polymer (central hub 0 + 3 arms of 3 + 1 arm of 2)
  star: {
    coords: [
      [180, 110], // hub
      // Arm 1 (upper-left)
      [140, 84],
      [96, 62],
      [52, 42],
      // Arm 2 (upper-right)
      [220, 84],
      [264, 62],
      [308, 42],
      // Arm 3 (lower-right)
      [220, 138],
      [264, 162],
      [308, 184],
      // Arm 4 (lower-left)
      [140, 138],
      [94, 166],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [0, 4],
      [4, 5],
      [5, 6],
      [0, 7],
      [7, 8],
      [8, 9],
      [0, 10],
      [10, 11],
    ],
  },
}

export function computeAllPairsShortestPaths(
  n: number,
  edges: readonly (readonly [number, number])[],
): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => [])
  for (const [u, v] of edges) {
    adj[u].push(v)
    adj[v].push(u)
  }

  const dist: number[][] = Array.from({ length: n }, () => Array<number>(n).fill(Infinity))
  for (let src = 0; src < n; src += 1) {
    dist[src][src] = 0
    const queue: number[] = [src]
    let head = 0
    while (head < queue.length) {
      const u = queue[head]
      head += 1
      for (const v of adj[u]) {
        if (dist[src][v] === Infinity) {
          dist[src][v] = dist[src][u] + 1
          queue.push(v)
        }
      }
    }
  }
  return dist
}

export function buildChainGraph(
  topology: ChainTopologyId,
  pattern: SequencePatternId,
): ChainGraph {
  const bp = TOPOLOGY_BLUEPRINTS[topology]
  const n = bp.coords.length
  const degrees = Array<number>(n).fill(0)
  for (const [u, v] of bp.edges) {
    degrees[u] += 1
    degrees[v] += 1
  }

  const distances = computeAllPairsShortestPaths(n, bp.edges)

  let diameter = 0
  let sumDist = 0
  let pairs = 0
  for (let i = 0; i < n; i += 1) {
    for (let j = i + 1; j < n; j += 1) {
      const d = distances[i][j]
      if (d > diameter) diameter = d
      sumDist += d
      pairs += 1
    }
  }

  // Deterministic sequence assignment (6A : 6B balanced for comparison)
  const assignType = (idx: number): 'A' | 'B' => {
    switch (pattern) {
      case 'block':
        return idx < n / 2 ? 'A' : 'B'
      case 'alternating':
        return idx % 2 === 0 ? 'A' : 'B'
      case 'gradient':
        return [0, 1, 2, 3, 5, 7].includes(idx) ? 'A' : 'B'
      case 'random':
        return [0, 2, 3, 6, 9, 10].includes(idx) ? 'A' : 'B'
      case 'junction-enriched': {
        // Place B at high-degree junction nodes (or core nodes if no degree >= 3)
        const ranked = Array.from({ length: n }, (_, k) => k).sort(
          (a, b) => degrees[b] - degrees[a] || a - b,
        )
        const bSet = new Set(ranked.slice(0, n / 2))
        return bSet.has(idx) ? 'B' : 'A'
      }
    }
  }

  const nodes: ChainNode[] = bp.coords.map(([x, y], id) => ({
    id,
    monomerType: assignType(id),
    x,
    y,
    degree: degrees[id],
    isJunction: degrees[id] >= 3,
  }))

  return {
    topology,
    pattern,
    nodes,
    edges: bp.edges,
    distances,
    diameter,
    meanPathLength: pairs > 0 ? sumDist / pairs : 0,
  }
}

export interface Stage2AttentionParams {
  beta: number // Distance decay bias β_h >= 0 (Paper Page 12)
  affinityContrast: number // Scaled dot-product logit gap (q_i^T k_j / sqrt(d_h)) between same vs unlike monomers
  twoHopOnly: boolean // Table 4 ablation: restrict each layer to D_ij <= 2
}

export interface Stage2AttentionResult {
  weights: readonly (readonly number[])[]
  queryWeights: readonly number[]
  longRangeShare: number // Fraction of attention weight placed on nodes with D_ij > 2
  oneLayerReachFraction: number // Fraction of nodes reachable in 1 attention layer from query
  twoLayerReachFraction: number // Fraction of nodes reachable in 2 attention layers (Uni-Macro2 Stage-2 depth)
  entropyBits: number // Shannon entropy H(a_i) in bits
  maxAttentionDistance: number // Weighted mean shortest-path distance E[D_{ij}]
}

/**
 * Exact Stage-2 attention equation (Page 12):
 *   a_{ij}^{(h)} = softmax_j( (q_i^{(h)})^T k_j^{(h)} / sqrt(d_h) - beta_h * D_{ij} )
 * Optional two-hop mask sets logits to -Infinity whenever D_{ij} > 2 (Table 4 ablation).
 */
export function computeStage2Attention(
  graph: ChainGraph,
  queryNodeId: number,
  params: Stage2AttentionParams,
): Stage2AttentionResult {
  const n = graph.nodes.length
  const weights: number[][] = Array.from({ length: n }, () => Array<number>(n).fill(0))

  for (let i = 0; i < n; i += 1) {
    const logits: number[] = []
    let maxLogit = -Infinity
    for (let j = 0; j < n; j += 1) {
      const d = graph.distances[i][j]
      if (params.twoHopOnly && d > 2) {
        logits.push(-Infinity)
        continue
      }
      const sameChem = graph.nodes[i].monomerType === graph.nodes[j].monomerType
      // Scaled dot-product (q_i^T k_j / sqrt(d_h)): +c/2 for same monomer semantics, -c/2 for opposite
      const semanticDot = sameChem ? params.affinityContrast * 0.5 : -params.affinityContrast * 0.5
      const logit = semanticDot - params.beta * d
      logits.push(logit)
      if (logit > maxLogit) maxLogit = logit
    }

    let denom = 0
    const exps = logits.map((v) => {
      if (v === -Infinity) return 0
      const e = Math.exp(v - maxLogit)
      denom += e
      return e
    })
    for (let j = 0; j < n; j += 1) {
      weights[i][j] = denom > 0 ? exps[j] / denom : 0
    }
  }

  const q = Math.max(0, Math.min(n - 1, queryNodeId))
  const queryWeights = weights[q]
  let longRangeShare = 0
  let entropyBits = 0
  let expectedDist = 0
  let oneLayerReach = 0
  let twoLayerReach = 0

  for (let j = 0; j < n; j += 1) {
    const w = queryWeights[j]
    const d = graph.distances[q][j]
    if (d > 2) longRangeShare += w
    if (w > 1e-12) entropyBits -= w * Math.log2(w)
    expectedDist += w * d
    if (!params.twoHopOnly || d <= 2) oneLayerReach += 1
    if (!params.twoHopOnly || d <= 4) twoLayerReach += 1
  }

  return {
    weights,
    queryWeights,
    longRangeShare,
    oneLayerReachFraction: oneLayerReach / n,
    twoLayerReachFraction: twoLayerReach / n,
    entropyBits,
    maxAttentionDistance: expectedDist,
  }
}

// ============================================================================
// 2. 4A:4B Octamer Combinatorics, Fig. 2b Path Analysis & IPEA-xTB Calibration
//    (Paper Pages 6-7 & Page 13)
// ============================================================================

export interface OctamerCombinatoricsAudit {
  totalArrangements: number // C(8,4) = 70
  palindromes: number // C(4,2) = 6
  reversePairs: number // (70 - 6)/2 = 32
  distinctUnderReversal: number // 6 + 32 = 38
  intermediatesExcludingEndpoints: number // 38 - 2 = 36
  blockToAltInversionDistance: number // 6 adjacent swaps
  allMinInversionPaths: number // 16 mathematical shortest paths
  allMinInversionIntermediates: number // 12 intermediates (incl. AABBAABB)
  fig2bDisplayedPaths: number // 12 paths shown in Fig. 2b
  fig2bDisplayedIntermediates: number // 11 intermediates shown in Fig. 2b
  omittedMinimalIntermediate: string // 'AABBAABB'
  step3SpreadMeV: number // 185 meV (-1732 minus -1917)
  fig2bIntermediateMeanMeV: number
}

export function countHeterojunctions(seq: string): number {
  let count = 0
  for (let i = 1; i < seq.length; i += 1) {
    if (seq[i] !== seq[i - 1]) count += 1
  }
  return count
}

export function enumerateOctamerCombinatorics(): OctamerCombinatoricsAudit {
  // Generate all length-8 binary strings with exactly 4 'A' and 4 'B'
  const all: string[] = []
  for (let mask = 0; mask < 256; mask += 1) {
    let ones = 0
    let s = ''
    for (let bit = 7; bit >= 0; bit -= 1) {
      if ((mask >> bit) & 1) {
        ones += 1
        s += 'A'
      } else {
        s += 'B'
      }
    }
    if (ones === 4) all.push(s)
  }

  let palindromes = 0
  const canonical = new Set<string>()
  for (const s of all) {
    const rev = s.split('').reverse().join('')
    if (s === rev) palindromes += 1
    canonical.add(s < rev ? s : rev)
  }

  // Exact shortest-path DAG from Block 'AAAABBBB' (A at 0,1,2,3) to Alt 'ABABABAB' (A at 0,2,4,6)
  const targetA = [0, 2, 4, 6]
  const start = 'AAAABBBB'
  const target = 'ABABABAB'

  const getAPos = (s: string): number[] => {
    const pos: number[] = []
    for (let i = 0; i < s.length; i += 1) if (s[i] === 'A') pos.push(i)
    return pos
  }

  const distFromStart = (s: string): number => {
    const pos = getAPos(s)
    return pos.reduce((acc, p, idx) => acc + (p - idx), 0)
  }

  const isOnShortestPath = (s: string): boolean => {
    const pos = getAPos(s)
    return pos.every((p, idx) => p >= idx && p <= targetA[idx])
  }

  const shortestNodes = all.filter(isOnShortestPath)
  const shortestSet = new Set(shortestNodes)

  // DP count of ALL shortest adjacent-swap paths from start to target
  const byStep = [...shortestNodes].sort((a, b) => distFromStart(a) - distFromStart(b))
  const pathCount = new Map<string, number>([[start, 1]])
  for (const s of byStep) {
    const ways = pathCount.get(s) ?? 0
    if (ways === 0) continue
    for (let i = 0; i < s.length - 1; i += 1) {
      if (s[i] === 'A' && s[i + 1] === 'B') {
        const next = `${s.slice(0, i)}BA${s.slice(i + 2)}`
        if (shortestSet.has(next)) {
          pathCount.set(next, (pathCount.get(next) ?? 0) + ways)
        }
      }
    }
  }

  // DP count of paths in the exact Fig. 2b displayed graph
  const fig2bWays = new Map<string, number>([['block', 1]])
  const fig2bOrder = [...FIG2B_OCTAMER_NODES].sort((a, b) => a.step - b.step)
  for (const node of fig2bOrder) {
    const w = fig2bWays.get(node.id) ?? 0
    for (const [u, v] of FIG2B_OCTAMER_EDGES) {
      if (u === node.id) fig2bWays.set(v, (fig2bWays.get(v) ?? 0) + w)
    }
  }

  const fig2bSeqSet = new Set(FIG2B_OCTAMER_NODES.map((n) => n.seq))
  const omitted = shortestNodes.find((s) => !fig2bSeqSet.has(s)) ?? ''

  const intermediates = FIG2B_OCTAMER_NODES.filter((n) => n.role === 'intermediate')
  const meanIntermediateEA =
    intermediates.reduce((acc, n) => acc + n.eaMeV, 0) / intermediates.length

  const step3EAs = FIG2B_OCTAMER_NODES.filter((n) => n.step === 3).map((n) => n.eaMeV)
  const step3Spread = Math.max(...step3EAs) - Math.min(...step3EAs)

  return {
    totalArrangements: all.length,
    palindromes,
    reversePairs: (all.length - palindromes) / 2,
    distinctUnderReversal: canonical.size,
    intermediatesExcludingEndpoints: canonical.size - 2,
    blockToAltInversionDistance: distFromStart(target),
    allMinInversionPaths: pathCount.get(target) ?? 0,
    allMinInversionIntermediates: shortestNodes.length - 2,
    fig2bDisplayedPaths: fig2bWays.get('alt') ?? 0,
    fig2bDisplayedIntermediates: intermediates.length,
    omittedMinimalIntermediate: omitted,
    step3SpreadMeV: step3Spread,
    fig2bIntermediateMeanMeV: meanIntermediateEA,
  }
}

/**
 * Exact IPEA-xTB calibration & Boltzmann averaging (Paper Page 13, Wilbraham et al. Ref. 50):
 *   EA_cal = 0.92 * (EA_raw - 4.44) - 1.05 eV
 *   IP_cal = 0.91 * (IP_raw - 4.44) + 0.15 eV
 */
export interface ConformerInput {
  relEnergyKcalMol: number // Relative GFN2-xTB energy above lowest conformer (kcal/mol)
  rawEaEv: number // Raw IPEA-xTB vertical EA (eV)
  rawIpEv: number // Raw IPEA-xTB vertical IP (eV)
}

export interface CalibratedElectronicResult {
  conformerWeights: readonly number[]
  eaCalEv: number
  ipCalEv: number
  eaCalMeV: number
  ipCalMeV: number
}

const R_KCAL_MOL_K = 0.00198720425864083 // Gas constant in kcal/(mol·K)

export function calibrateIpeaXtbBoltzmann(
  conformers: readonly ConformerInput[],
  temperatureK = 298.15,
): CalibratedElectronicResult {
  const minE = Math.min(...conformers.map((c) => c.relEnergyKcalMol))
  const kBT = R_KCAL_MOL_K * temperatureK
  const unnorm = conformers.map((c) => Math.exp(-(c.relEnergyKcalMol - minE) / kBT))
  const z = unnorm.reduce((a, b) => a + b, 0)
  const weights = unnorm.map((w) => (z > 0 ? w / z : 0))

  let eaCalEv = 0
  let ipCalEv = 0
  for (let i = 0; i < conformers.length; i += 1) {
    const ea = 0.92 * (conformers[i].rawEaEv - 4.44) - 1.05
    const ip = 0.91 * (conformers[i].rawIpEv - 4.44) + 0.15
    eaCalEv += weights[i] * ea
    ipCalEv += weights[i] * ip
  }

  return {
    conformerWeights: weights,
    eaCalEv,
    ipCalEv,
    eaCalMeV: eaCalEv * 1000,
    ipCalMeV: ipCalEv * 1000,
  }
}

// ============================================================================
// 3. All-Atom MD Property Physics Equations & Benchmark Metric Verifiers
//    (Paper Pages 12, 14-15)
// ============================================================================

const AVOGADRO = 6.02214076e23 // mol^-1
const EPS0 = 8.8541878128e-12 // F m^-1
const KB_SI = 1.380649e-23 // J K^-1
const DEBYE_TO_CM = 3.33564e-30 // C·m

/**
 * Lorentz–Lorenz refractive index equation (Page 15):
 *   (n^2 - 1)/(n^2 + 2) = (4*pi/3) * (N_A * rho / M) * alpha * 1e-24
 * Returns dimensionless Lorentz factor L and solved refractive index n = sqrt((1 + 2L)/(1 - L)).
 */
export function computeLorentzLorenz(
  densityGcm3: number,
  molarMassGmol: number,
  polarizabilityAng3: number,
): { lorentzFactor: number; refractiveIndex: number } {
  const L = ((4 * Math.PI) / 3) * ((AVOGADRO * densityGcm3) / molarMassGmol) * polarizabilityAng3 * 1e-24
  if (L >= 1 || L < 0) {
    return { lorentzFactor: L, refractiveIndex: NaN }
  }
  return {
    lorentzFactor: L,
    refractiveIndex: Math.sqrt((1 + 2 * L) / (1 - L)),
  }
}

/**
 * Neumann relative dielectric fluctuation formula (Page 15):
 *   eps_r = 1 + <||M - <M>||^2> / (3 * eps_0 * k_B * <T> * <V>)
 * Inputs: dipoleVarianceDebye2 in Debye^2, tempK in K, volumeNm3 in nm^3.
 */
export function computeNeumannDielectric(
  dipoleVarianceDebye2: number,
  tempK: number,
  volumeNm3: number,
): number {
  const varSI = dipoleVarianceDebye2 * DEBYE_TO_CM * DEBYE_TO_CM
  const volSI = volumeNm3 * 1e-27 // 1 nm^3 = 1e-27 m^3
  return 1 + varSI / (3 * EPS0 * KB_SI * tempK * volSI)
}

/**
 * Einstein self-diffusion relation (Page 14):
 *   D = (1/6) * d(MSD)/d(tau), with 1 Å^2/ps = 1e-8 m^2/s.
 */
export function computeEinsteinDiffusion(msdSlopeAng2PerPs: number): {
  diffusionM2PerS: number
  log10D: number
} {
  const diffusionM2PerS = (msdSlopeAng2PerPs * 1e-8) / 6
  return {
    diffusionM2PerS,
    log10D: Math.log10(diffusionM2PerS),
  }
}

/**
 * Nematic order tensor Q and largest eigenvalue S = lambda_max(Q) (Pages 14-15):
 *   Q = (3 / (2N)) * sum_c u_c u_c^T - (1/2) I
 * For azimuthally symmetric chain directors at polar angles theta_c (degrees) from z-axis,
 * u_c = (sin theta cos phi, sin theta sin phi, cos theta); for a balanced azimuthal ring,
 * Q is diagonal with Q_zz = (3/2)<cos^2 theta> - 1/2 = <P_2(cos theta)> and Q_xx = Q_yy = -Q_zz/2.
 * We also compute the exact 3x3 matrix for arbitrary 3D unit vectors!
 */
export function computeNematicOrderFromVectors(
  directors: readonly (readonly [number, number, number])[],
): { qMatrix: number[][]; orderParameterS: number; traceQ: number } {
  const N = directors.length
  const Q = [
    [-0.5, 0, 0],
    [0, -0.5, 0],
    [0, 0, -0.5],
  ]

  for (const [ux, uy, uz] of directors) {
    const norm = Math.hypot(ux, uy, uz)
    if (norm === 0) continue
    const x = ux / norm
    const y = uy / norm
    const z = uz / norm
    const scale = 1.5 / N
    Q[0][0] += scale * x * x
    Q[0][1] += scale * x * y
    Q[0][2] += scale * x * z
    Q[1][0] += scale * y * x
    Q[1][1] += scale * y * y
    Q[1][2] += scale * y * z
    Q[2][0] += scale * z * x
    Q[2][1] += scale * z * y
    Q[2][2] += scale * z * z
  }

  // Exact analytic eigenvalues of a real symmetric 3x3 traceless matrix via Cardano/trigonometric formula
  const traceQ = Q[0][0] + Q[1][1] + Q[2][2]
  const p1 = Q[0][1] * Q[0][1] + Q[0][2] * Q[0][2] + Q[1][2] * Q[1][2]
  if (p1 < 1e-15) {
    const lamMax = Math.max(Q[0][0], Q[1][1], Q[2][2])
    return { qMatrix: Q, orderParameterS: lamMax, traceQ }
  }
  const qMean = traceQ / 3
  const p2 =
    (Q[0][0] - qMean) ** 2 +
    (Q[1][1] - qMean) ** 2 +
    (Q[2][2] - qMean) ** 2 +
    2 * p1
  const p = Math.sqrt(p2 / 6)
  const B = Q.map((row, r) => row.map((val, c) => (val - (r === c ? qMean : 0)) / p))
  const detB =
    B[0][0] * (B[1][1] * B[2][2] - B[1][2] * B[2][1]) -
    B[0][1] * (B[1][0] * B[2][2] - B[1][2] * B[2][0]) +
    B[0][2] * (B[1][0] * B[2][1] - B[1][1] * B[2][0])
  const r = Math.max(-1, Math.min(1, detB / 2))
  const phi = Math.acos(r) / 3
  const eig1 = qMean + 2 * p * Math.cos(phi)
  const eig3 = qMean + 2 * p * Math.cos(phi + (2 * Math.PI) / 3)
  const eig2 = traceQ - eig1 - eig3
  return {
    qMatrix: Q,
    orderParameterS: Math.max(eig1, eig2, eig3),
    traceQ,
  }
}

/**
 * Multi-property, multi-temperature NMSE (Page 12):
 *   NMSE = (1 / (P*T)) * sum_t sum_p [ (1/N_t) * sum_i (y_{itp} - yhat_{itp})^2 / sigma^2_{tp,train} ]
 */
export interface NmceGroup {
  mse: number // (1/N_t) * sum (y - yhat)^2
  trainVariance: number // sigma^2_{tp,train}
}

export function computeMultiTempNMSE(groups: readonly NmceGroup[]): number {
  if (groups.length === 0) return 0
  const sum = groups.reduce((acc, g) => acc + g.mse / g.trainVariance, 0)
  return sum / groups.length
}

export function computeRelativeReductionPct(baseline: number, candidate: number): number {
  return ((baseline - candidate) / baseline) * 100
}

/**
 * Verification summary against every headline number claimed in the manuscript text.
 */
export function verifyHeadlinePaperNumbers() {
  const ic = TABLE1_VIPEA.find((r) => r.model === 'IC-wD-MPNN')!
  const um2 = TABLE1_VIPEA.find((r) => r.model === 'Uni-Macro2')!
  const vipeaReductionPct = computeRelativeReductionPct(ic.meanRmse, um2.meanRmse)

  const sagcnMd = TABLE3_MD_WINDOWS.find((r) => r.model === 'SA-GCN')!
  const um2Md = TABLE3_MD_WINDOWS.find((r) => r.model === 'Uni-Macro2')!
  const mdVsSagcnPct = [
    computeRelativeReductionPct(sagcnMd.winA, um2Md.winA),
    computeRelativeReductionPct(sagcnMd.winB, um2Md.winB),
    computeRelativeReductionPct(sagcnMd.winC, um2Md.winC),
  ]

  const s1_4l = TABLE4_ABLATIONS.find((r) => r.model === 'Stage-1 Only (4L)')!
  const s2_4l = TABLE4_ABLATIONS.find((r) => r.model === 'Stage-2 Only (4L)')!
  const twoHop = TABLE4_ABLATIONS.find((r) => r.model === 'Two-hop attention')!
  const fullAbl = TABLE4_ABLATIONS.find((r) => r.model === 'Uni-Macro2')!

  const mdVsS1_4lPct = [
    computeRelativeReductionPct(s1_4l.mdA, fullAbl.mdA),
    computeRelativeReductionPct(s1_4l.mdB, fullAbl.mdB),
    computeRelativeReductionPct(s1_4l.mdC, fullAbl.mdC),
  ]
  const mdVsS2_4lPct = [
    computeRelativeReductionPct(s2_4l.mdA, fullAbl.mdA),
    computeRelativeReductionPct(s2_4l.mdB, fullAbl.mdB),
    computeRelativeReductionPct(s2_4l.mdC, fullAbl.mdC),
  ]
  const mdVsTwoHopPct = [
    computeRelativeReductionPct(twoHop.mdA, fullAbl.mdA),
    computeRelativeReductionPct(twoHop.mdB, fullAbl.mdB),
    computeRelativeReductionPct(twoHop.mdC, fullAbl.mdC),
  ]

  const bcdbMacroApChecks = TABLE5_BCDB.map((row) => ({
    model: row.model,
    computed: (row.lamellar + row.cylinder + row.gyroid + row.disordered + row.sphere) / 5,
    reported: row.macroAp,
  }))

  return {
    vipeaReductionPct,
    mdVsSagcnPct,
    mdVsS1_4lPct,
    mdVsS2_4lPct,
    mdVsTwoHopPct,
    vipeaSpeedup: 8.135 / 0.612,
    mdSpeedup: 16.955 / 1.143,
    vipeaVramRatio: 645.6 / 16.85,
    mdVramRatio: 2396.7 / 23.55,
    bcdbMacroApChecks,
  }
}
