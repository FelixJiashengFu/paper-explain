/**
 * Pure TypeScript analytical & numerical verification engine for MSR-ACC/TAE25
 * (arXiv:2506.14492v5, "Accurate Chemistry Collection: Coupled cluster atomization energies for broad chemical space").
 *
 * Implements:
 * 1. W1-F12 two-point CBS extrapolation E(L) = E_inf + A / L^alpha (alpha = 5 HF, 3.67 CCSD, 3.22 (T))
 * 2. Full W1-F12 TAE summation (HF+CABS + dCCSD + d(T) + dCV[CCSD] + dCV[(T)]) & Hartree <-> kcal/mol conversion
 * 3. Multireference diagnostic %TAE[(T)] = 100 * (TAE[CCSD(T)] - TAE[CCSD]) / TAE[CCSD(T)] and 4-gate screening
 * 4. Covalent-radius molecular graph reconstruction (0-based graph:all & graph:non-h) and single-fragment BFS check
 * 5. Closed-shell neutral valency & electron-parity checker + unlabeled connected graph enumeration counts (n=1..5)
 * 6. Normal error-distribution probability within chemical accuracy (+/- 1 kcal/mol) & RMSD for Fig. 6 fits
 */

export const HARTREE_TO_KCAL_MOL = 627.5094740631

export const W1F12_ALPHA = {
  hf: 5.0,
  ccsd: 3.67,
  triples: 3.22,
} as const

export const TAE25_THRESHOLDS = {
  maxPercentTaeT: 6.0,
  safePercentTaeT: 5.0,
  minS0T1GapEv: 0.0,
  chemicalAccuracyKcal: 1.0,
} as const

export interface CbsExtrapolationResult {
  eLow: number
  eHigh: number
  lLow: number
  lHigh: number
  alpha: number
  eInf: number
  decayPrefactorA: number
  cbsCorrection: number
}

/**
 * Two-point power-law CBS extrapolation: E(L) = E_inf + A / L^alpha.
 * Solves for E_inf = E_high + (E_high - E_low) / ((lHigh / lLow)^alpha - 1).
 */
export function extrapolateTwoPointCBS(
  eLow: number,
  eHigh: number,
  alpha: number,
  lLow = 2,
  lHigh = 3,
): CbsExtrapolationResult {
  if (lHigh <= lLow || lLow <= 0 || alpha <= 0) {
    throw new Error('CBS extrapolation requires 0 < lLow < lHigh and alpha > 0')
  }
  const denom = Math.pow(lHigh / lLow, alpha) - 1
  const cbsCorrection = (eHigh - eLow) / denom
  const eInf = eHigh + cbsCorrection
  const invLow = Math.pow(lLow, -alpha)
  const invHigh = Math.pow(lHigh, -alpha)
  const decayPrefactorA = (eHigh - eLow) / (invHigh - invLow)

  return {
    eLow,
    eHigh,
    lLow,
    lHigh,
    alpha,
    eInf,
    decayPrefactorA,
    cbsCorrection,
  }
}

/**
 * Evaluate E(L) = E_inf + A / L^alpha for plotting basis-set convergence curves.
 */
export function evaluateCbsCurve(eInf: number, decayPrefactorA: number, alpha: number, L: number): number {
  return eInf + decayPrefactorA * Math.pow(L, -alpha)
}

export interface W1F12ComponentInputs {
  hfDz: number
  hfTz: number
  ccsdDz: number
  ccsdTz: number
  triplesDz: number
  triplesTz: number
  cvCcsd: number
  cvTriples: number
}

export interface W1F12BreakdownResult {
  hf: CbsExtrapolationResult
  ccsd: CbsExtrapolationResult
  triples: CbsExtrapolationResult
  cvTotal: number
  taeValenceCcsd: number
  taeValenceCcsdT: number
  taeAllElectronW1F12: number
  taeFractionT: number
  percentTaeT: number
  passesMrThreshold: boolean
}

/**
 * Full W1-F12 TAE summation in kcal/mol (or Hartree; linear in input unit).
 * Computes separate two-point CBS limits for HF (alpha=5), delta-CCSD (alpha=3.67),
 * and delta-(T) (alpha=3.22), plus all-electron inner-shell delta-CV.
 */
export function computeW1F12Breakdown(inputs: W1F12ComponentInputs): W1F12BreakdownResult {
  const hf = extrapolateTwoPointCBS(inputs.hfDz, inputs.hfTz, W1F12_ALPHA.hf, 2, 3)
  const ccsd = extrapolateTwoPointCBS(inputs.ccsdDz, inputs.ccsdTz, W1F12_ALPHA.ccsd, 2, 3)
  const triples = extrapolateTwoPointCBS(inputs.triplesDz, inputs.triplesTz, W1F12_ALPHA.triples, 2, 3)
  const cvTotal = inputs.cvCcsd + inputs.cvTriples

  const taeValenceCcsd = hf.eInf + ccsd.eInf
  const taeValenceCcsdT = taeValenceCcsd + triples.eInf
  const taeAllElectronW1F12 = taeValenceCcsdT + cvTotal

  const taeFractionT = taeValenceCcsdT !== 0 ? triples.eInf / taeValenceCcsdT : 0
  const percentTaeT = taeFractionT * 100

  return {
    hf,
    ccsd,
    triples,
    cvTotal,
    taeValenceCcsd,
    taeValenceCcsdT,
    taeAllElectronW1F12,
    taeFractionT,
    percentTaeT,
    passesMrThreshold: percentTaeT <= TAE25_THRESHOLDS.maxPercentTaeT,
  }
}

export function hartreeToKcal(hartree: number): number {
  return hartree * HARTREE_TO_KCAL_MOL
}

export function kcalToHartree(kcal: number): number {
  return kcal / HARTREE_TO_KCAL_MOL
}

/**
 * Exact %TAE[(T)] multireference diagnostic (p. 7):
 * %TAE[(T)] = 100 * (TAE[CCSD(T)] - TAE[CCSD]) / TAE[CCSD(T)].
 */
export function computePercentTaeT(
  taeCcsd: number,
  taeCcsdT: number,
): {
  deltaT: number
  fractionT: number
  percentT: number
  regime: 'single-ref-safe' | 'borderline-accepted' | 'multireference-rejected'
} {
  const deltaT = taeCcsdT - taeCcsd
  const fractionT = taeCcsdT !== 0 ? deltaT / taeCcsdT : 0
  const percentT = fractionT * 100
  const regime =
    percentT > TAE25_THRESHOLDS.maxPercentTaeT
      ? 'multireference-rejected'
      : percentT > TAE25_THRESHOLDS.safePercentTaeT
        ? 'borderline-accepted'
        : 'single-ref-safe'

  return { deltaT, fractionT, percentT, regime }
}

export interface ScreeningGateInput {
  isSingleConnectedFragment: boolean
  hasAllRealFrequencies: boolean
  s0T1GapB3lypEv: number
  pctTaeT631G: number
  pctTaeTW1F12: number
}

export interface ScreeningGateResult {
  passedConnected: boolean
  passedEquilibrium: boolean
  passedSingletGround: boolean
  passedPreScreenMr: boolean
  passedW1F12Mr: boolean
  acceptedIntoDataset: boolean
  rejectedAtStage: 'none' | 'dissociated' | 'saddle-point' | 'triplet-state' | 'prescreen-mr' | 'w1f12-mr'
  basisConcordance: 'agree-accept' | 'agree-reject' | 'caught-after-w1f12' | 'conservative-pre-reject'
}

/**
 * Simulates MSR-ACC/TAE25's 4-gate physical & quantum-chemical validation pipeline (p. 4 & 8).
 */
export function evaluateScreeningPipeline(input: ScreeningGateInput): ScreeningGateResult {
  const passedConnected = input.isSingleConnectedFragment
  const passedEquilibrium = input.hasAllRealFrequencies
  const passedSingletGround = input.s0T1GapB3lypEv > TAE25_THRESHOLDS.minS0T1GapEv
  const passedPreScreenMr = input.pctTaeT631G <= TAE25_THRESHOLDS.maxPercentTaeT
  const passedW1F12Mr = input.pctTaeTW1F12 <= TAE25_THRESHOLDS.maxPercentTaeT

  let rejectedAtStage: ScreeningGateResult['rejectedAtStage'] = 'none'
  if (!passedConnected) rejectedAtStage = 'dissociated'
  else if (!passedEquilibrium) rejectedAtStage = 'saddle-point'
  else if (!passedSingletGround) rejectedAtStage = 'triplet-state'
  else if (!passedPreScreenMr) rejectedAtStage = 'prescreen-mr'
  else if (!passedW1F12Mr) rejectedAtStage = 'w1f12-mr'

  let basisConcordance: ScreeningGateResult['basisConcordance'] = 'agree-accept'
  if (passedPreScreenMr && passedW1F12Mr) basisConcordance = 'agree-accept'
  else if (!passedPreScreenMr && !passedW1F12Mr) basisConcordance = 'agree-reject'
  else if (passedPreScreenMr && !passedW1F12Mr) basisConcordance = 'caught-after-w1f12'
  else basisConcordance = 'conservative-pre-reject'

  return {
    passedConnected,
    passedEquilibrium,
    passedSingletGround,
    passedPreScreenMr,
    passedW1F12Mr,
    acceptedIntoDataset: rejectedAtStage === 'none',
    rejectedAtStage,
    basisConcordance,
  }
}

export interface Atom3D {
  symbol: string
  x: number // Angstrom
  y: number
  z: number
}

// Atomic numbers and single-bond covalent radii (Angstrom, Pyykko & Atsumi 2009 / standard heuristics) for H..Ar excl. noble gases
export const ATOMIC_NUMBER_MAP: Readonly<Record<string, number>> = {
  H: 1,
  Li: 3,
  Be: 4,
  B: 5,
  C: 6,
  N: 7,
  O: 8,
  F: 9,
  Na: 11,
  Mg: 12,
  Al: 13,
  Si: 14,
  P: 15,
  S: 16,
  Cl: 17,
}

export const COVALENT_RADIUS_ANGSTROM: Readonly<Record<string, number>> = {
  H: 0.32,
  Li: 1.33,
  Be: 1.02,
  B: 0.85,
  C: 0.75,
  N: 0.71,
  O: 0.63,
  F: 0.64,
  Na: 1.55,
  Mg: 1.39,
  Al: 1.26,
  Si: 1.16,
  P: 1.11,
  S: 1.03,
  Cl: 0.99,
}

// Literal max valency mapping from p. 3:
// "1 for Li and Na; 2 for Be, O, and Mg; 4 for B, C, N, and Cl; and 6 for every other element"
// (H is explicitly monovalent = 1 in molecular chemistry / explicit H sampling).
export const PAPER_MAX_VALENCY: Readonly<Record<string, number>> = {
  H: 1,
  Li: 1,
  Be: 2,
  B: 4,
  C: 4,
  N: 4,
  O: 2,
  F: 6,
  Na: 1,
  Mg: 2,
  Al: 6,
  Si: 6,
  P: 6,
  S: 6,
  Cl: 4,
}

export interface ReconstructedGraph {
  edgesAll: Array<[number, number]> // 0-based atom pairs
  adjacencyAll: number[][] // Table 1 `graph:all` style 0-based adjacency lists
  nonHIndices: number[] // mapping from original index to 0-based non-H index
  adjacencyNonH: number[][] // Table 1 `graph:non-h` style 0-based adjacency lists
  heavyDegrees: number[]
  allDegrees: number[]
  connectedComponentsAll: number
  isSingleFragment: boolean
  heavyCount: number
  totalCount: number
}

/**
 * Reconstructs molecular connectivity using a sum-of-covalent-radii heuristic (with tolerance scale factor,
 * mirroring the paper's covalent-radius heuristic paired with GFN-FF) and outputs Table 1 `graph:all` / `graph:non-h`.
 */
export function reconstructMolecularGraph(
  atoms: readonly Atom3D[],
  covalentScale = 1.25,
): ReconstructedGraph {
  const n = atoms.length
  const adjacencyAll: number[][] = Array.from({ length: n }, () => [])
  const edgesAll: Array<[number, number]> = []

  for (let i = 0; i < n; i += 1) {
    const ri = COVALENT_RADIUS_ANGSTROM[atoms[i].symbol] ?? 0.8
    for (let j = i + 1; j < n; j += 1) {
      const rj = COVALENT_RADIUS_ANGSTROM[atoms[j].symbol] ?? 0.8
      const dist = Math.hypot(
        atoms[i].x - atoms[j].x,
        atoms[i].y - atoms[j].y,
        atoms[i].z - atoms[j].z,
      )
      if (dist <= covalentScale * (ri + rj)) {
        edgesAll.push([i, j])
        adjacencyAll[i].push(j)
        adjacencyAll[j].push(i)
      }
    }
  }

  // BFS for connected components
  const visited = new Array<boolean>(n).fill(false)
  let components = 0
  for (let start = 0; start < n; start += 1) {
    if (visited[start]) continue
    components += 1
    const queue = [start]
    visited[start] = true
    while (queue.length > 0) {
      const u = queue.shift()!
      for (const v of adjacencyAll[u]) {
        if (!visited[v]) {
          visited[v] = true
          queue.push(v)
        }
      }
    }
  }

  const nonHIndices: number[] = []
  const origToNonH = new Map<number, number>()
  atoms.forEach((a, idx) => {
    if (a.symbol !== 'H') {
      origToNonH.set(idx, nonHIndices.length)
      nonHIndices.push(idx)
    }
  })

  const adjacencyNonH: number[][] = Array.from({ length: nonHIndices.length }, () => [])
  for (const [u, v] of edgesAll) {
    const nu = origToNonH.get(u)
    const nv = origToNonH.get(v)
    if (nu !== undefined && nv !== undefined) {
      adjacencyNonH[nu].push(nv)
      adjacencyNonH[nv].push(nu)
    }
  }

  return {
    edgesAll,
    adjacencyAll,
    nonHIndices,
    adjacencyNonH,
    heavyDegrees: adjacencyNonH.map((nbrs) => nbrs.length),
    allDegrees: adjacencyAll.map((nbrs) => nbrs.length),
    connectedComponentsAll: components,
    isSingleFragment: n > 0 && components === 1,
    heavyCount: nonHIndices.length,
    totalCount: n,
  }
}

export interface ValencyParityCheck {
  totalElectrons: number
  isClosedShellEvenElectrons: boolean
  heavyAtomCount: number
  withinHeavyLimit: boolean
  allElementsAllowed: boolean
  valencyViolations: Array<{ index: number; symbol: string; bondOrderSum: number; maxAllowed: number }>
  isValidCandidate: boolean
}

/**
 * Checks MSR-ACC/TAE25 structural graph constraints:
 * - Elements in H..Ar excluding He, Ne, Ar
 * - <= 5 non-hydrogen atoms
 * - Even electron count (neutral closed-shell)
 * - Sum of bond orders <= max valency per element
 */
export function checkValencyAndElectronParity(
  symbols: readonly string[],
  bondOrderSums: readonly number[],
): ValencyParityCheck {
  let totalElectrons = 0
  let heavyAtomCount = 0
  let allElementsAllowed = true
  const valencyViolations: ValencyParityCheck['valencyViolations'] = []

  symbols.forEach((sym, idx) => {
    const z = ATOMIC_NUMBER_MAP[sym]
    if (z === undefined) {
      allElementsAllowed = false
      return
    }
    totalElectrons += z
    if (sym !== 'H') heavyAtomCount += 1
    const maxAllowed = PAPER_MAX_VALENCY[sym] ?? 0
    const bSum = bondOrderSums[idx] ?? 0
    if (bSum > maxAllowed) {
      valencyViolations.push({ index: idx, symbol: sym, bondOrderSum: bSum, maxAllowed })
    }
  })

  const isClosedShellEvenElectrons = totalElectrons % 2 === 0
  const withinHeavyLimit = heavyAtomCount <= 5
  const isValidCandidate =
    symbols.length > 0 &&
    allElementsAllowed &&
    withinHeavyLimit &&
    isClosedShellEvenElectrons &&
    valencyViolations.length === 0

  return {
    totalElectrons,
    isClosedShellEvenElectrons,
    heavyAtomCount,
    withinHeavyLimit,
    allElementsAllowed,
    valencyViolations,
    isValidCandidate,
  }
}

/**
 * Exact counts of unlabeled simple connected graphs on n = 1..5 heavy-atom vertices (OEIS A001349).
 */
export const CONNECTED_SIMPLE_GRAPHS_UP_TO_5: Readonly<Record<number, number>> = {
  1: 1,
  2: 1,
  3: 2,
  4: 6,
  5: 21,
}

/**
 * Approximates naive upper-bound dressed-graph count before automorphism symmetry collapse
 * for n heavy atoms (14 non-H elements, up to 3 bond multiplicities per edge).
 */
export function naiveCombinatorialSpaceBound(nHeavy: 1 | 2 | 3 | 4 | 5, avgEdges: number): number {
  const baseGraphs = CONNECTED_SIMPLE_GRAPHS_UP_TO_5[nHeavy]
  return baseGraphs * Math.pow(14, nHeavy) * Math.pow(3, avgEdges)
}

/**
 * High-precision Abramowitz & Stegun 7.1.26 error function erf(x) (max error < 1.5e-7).
 */
export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1
  const ax = Math.abs(x)
  const t = 1 / (1 + 0.3275911 * ax)
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t)
  const y = 1 - poly * Math.exp(-ax * ax)
  return sign * y
}

export function gaussianPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI))
}

/**
 * Fraction of molecules inside [-bound, +bound] kcal/mol under fitted normal error N(mu, sigma^2),
 * e.g., +/- 1 kcal/mol chemical accuracy band highlighted in Fig. 6.
 */
export function withinErrorBandProbability(mu: number, sigma: number, bound = 1.0): number {
  const zHigh = (bound - mu) / (sigma * Math.SQRT2)
  const zLow = (-bound - mu) / (sigma * Math.SQRT2)
  return 0.5 * (erfApprox(zHigh) - erfApprox(zLow))
}

export function gaussianRmsd(mu: number, sigma: number): number {
  return Math.hypot(mu, sigma)
}
