import {
  CLUSTER_MAP,
  DUNNE_PARAMS,
  PHYS_CONSTANTS,
  TEMPERATURES_K,
  type TempIndex,
} from '../data/thermochemistry'

export interface SolverParams {
  tempIndex: TempIndex
  /** Free sulfuric acid monomer concentration (cm^-3) */
  CA: number
  /** Free ammonia monomer concentration (cm^-3) */
  CB: number
  /** Wall / coagulation sink rate of acid monomer s0 (s^-1). 0 = loss-free */
  s0: number
  /** Collision enhancement factor eta (3 for polar CLOUD runs, 1 for hard-sphere ACDC comparison) */
  eta: number
  /** Include anharmonic intermolecular entropy correction -3/2*(a+b-1) kBT */
  anharmonic: boolean
}

export interface ClusterNodeState {
  a: number
  b: number
  id: string
  /** Role in diamond mesh */
  kind: 'diagonal' | 'acid-rich' | 'base-rich'
  /** Hard-sphere diameter in nm */
  diameterNm: number
  /** Work of formation W / (kBT), Eq. (1) */
  W_kT: number
  /** Vapor formation free energy Delta G / (kBT), Eq. (3) */
  dG_kT: number
  /** Equilibrium concentration C^eq (cm^-3), Eq. (2) */
  Ceq: number
  /** Dimensionless potential phi = C_i / C^eq_i */
  phi: number
  /** Steady-state concentration C_i = phi_i * C^eq_i (cm^-3) */
  C: number
  /** Per-cluster loss rate s_i (s^-1) */
  s_i: number
  /** Shunt resistance to ground R_i^s (cm^3 s) */
  Rs_i: number
  /** Degree of rate control of cluster loss chi_i^s <= 0 */
  chiLoss: number
}

export interface DiamondState {
  n: number
  RA: number
  RB: number
  RpB: number
  RpA: number
  /** Star-triangle equivalent route resistances (Eq. 10) */
  RAB: number
  Rs_in: number
  Rs_out: number
  RpAB: number
  Rps_in: number
  Rps_out: number
  /** Ladder element (Eq. 11) */
  Rn: number
  /** Combined diagonal ground resistance R_n^s (Eq. 11) */
  Rsn: number
  /** Effective downstream resistance Rbar_n (Eq. 12) */
  Rbar_n: number
  /** Current through Rn (cm^-3 s^-1) */
  In: number
  /** Step fluxes I_{j->k} */
  fluxA: number
  fluxB: number
  fluxpB: number
  fluxpA: number
  /** Step degrees of rate control chi_{j->k} */
  chiA: number
  chiB: number
  chipB: number
  chipA: number
}

export interface StepControlItem {
  id: string
  label: string
  kind: 'acid' | 'base' | 'pair' | 'outgrowth' | 'loss'
  aStart: number
  bStart: number
  resistance: number
  flux: number
  chi: number
}

export interface CircuitSolution {
  params: SolverParams
  T: number
  C0_cm3: number
  dA_nm: number
  R0: number
  RK: number
  Rbar0: number
  I0: number
  /** Steady-state outgrowth rate J = I_K (cm^-3 s^-1), Eq. (13) */
  J: number
  /** Flux across the critical barrier J* (cm^-3 s^-1), Eq. (17) */
  Jstar: number
  /** Survival probability P_surv = J / J* */
  Psurv: number
  /** Thermodynamic critical pair count n* = argmax_n W_(n,n) */
  nStar: number
  /** Barrier height W* = W_(n*,n*) in kBT */
  Wstar_kT: number
  /** Closed-form Eq. (5) loss-free rate J0 */
  J_lossFreeEq5: number
  /** All 25 cluster states */
  clusters: ClusterNodeState[]
  clusterById: Record<string, ClusterNodeState>
  /** Diamonds n=1..8 and outgrowth n=9 metadata */
  diamonds: DiamondState[]
  RsnList: number[]
  RbarList: number[]
  InList: number[]
  /** Degree of rate control summary */
  stepControls: StepControlItem[]
  chiR0: number
  chiRK: number
  sumChi: number
  aStar: number
  bStar: number
  fA: number
  fB: number
  deltaLoss: number
  /** Loss-free kinetic critical cluster size a0* + b0* */
  lossFreeKineticSize: number
  /** Exact nucleation theorem slope d ln J / d ln C - 1 */
  ntSlopeSize: number
  /** Eq. (9) approximation a0* + b0* + ln(J_star / J) */
  eq9ApproxSize: number
}

function clusterMassKg(a: number, b: number): number {
  return a * PHYS_CONSTANTS.mA_kg + b * PHYS_CONSTANTS.mB_kg
}

function clusterRadiusM(a: number, b: number): number {
  const vA = PHYS_CONSTANTS.mA_kg / PHYS_CONSTANTS.rhoA
  const vB = PHYS_CONSTANTS.mB_kg / PHYS_CONSTANTS.rhoB
  return Math.cbrt((3 * (a * vA + b * vB)) / (4 * Math.PI))
}

function collisionBetaCm3(
  T: number,
  eta: number,
  a1: number,
  b1: number,
  a2: number,
  b2: number,
): number {
  const m1 = clusterMassKg(a1, b1)
  const m2 = clusterMassKg(a2, b2)
  const mu = (m1 * m2) / (m1 + m2)
  const r1 = clusterRadiusM(a1, b1)
  const r2 = clusterRadiusM(a2, b2)
  const thermalSpeed = Math.sqrt((8 * PHYS_CONSTANTS.kB * T) / (Math.PI * mu))
  const betaM3 = eta * thermalSpeed * Math.PI * (r1 + r2) ** 2
  return betaM3 * 1e6
}

interface RawCircuitInputs {
  R0: number
  RK: number
  RA: number[]
  RB: number[]
  RpB: number[]
  RpA: number[]
  Rs: Record<string, number>
}

interface RawCircuitResult {
  J: number
  I0: number
  Rbar0: number
  RAB: number[]
  Rs_in: number[]
  Rs_out: number[]
  RpAB: number[]
  Rps_in: number[]
  Rps_out: number[]
  Rn: number[]
  Rsn: number[]
  Rbar: number[]
  In: number[]
  phiDiag: number[]
  phiAcid: number[]
  phiBase: number[]
}

function solveLinearLadder(inp: RawCircuitInputs): RawCircuitResult {
  const K = PHYS_CONSTANTS.K
  const { R0, RK, RA, RB, RpB, RpA, Rs } = inp

  const RAB: number[] = [0]
  const Rs_in: number[] = [Infinity]
  const Rs_out: number[] = [Infinity]
  const RpAB: number[] = [0]
  const Rps_in: number[] = [Infinity]
  const Rps_out: number[] = [Infinity]

  for (let n = 1; n < K; n++) {
    const rsAcid = Rs[`(${n + 1},${n})`]
    if (Number.isFinite(rsAcid)) {
      RAB[n] = RA[n] + RB[n] + (RA[n] * RB[n]) / rsAcid
      Rs_in[n] = RA[n] + rsAcid + (RA[n] * rsAcid) / RB[n]
      Rs_out[n] = RB[n] + rsAcid + (RB[n] * rsAcid) / RA[n]
    } else {
      RAB[n] = RA[n] + RB[n]
      Rs_in[n] = Infinity
      Rs_out[n] = Infinity
    }

    const rsBase = Rs[`(${n},${n + 1})`]
    if (Number.isFinite(rsBase)) {
      RpAB[n] = RpB[n] + RpA[n] + (RpB[n] * RpA[n]) / rsBase
      Rps_in[n] = RpB[n] + rsBase + (RpB[n] * rsBase) / RpA[n]
      Rps_out[n] = RpA[n] + rsBase + (RpA[n] * rsBase) / RpB[n]
    } else {
      RpAB[n] = RpB[n] + RpA[n]
      Rps_in[n] = Infinity
      Rps_out[n] = Infinity
    }
  }

  const Rn: number[] = [0]
  for (let n = 1; n < K; n++) {
    Rn[n] = 1 / (1 / RAB[n] + 1 / RpAB[n])
  }
  Rn[K] = RK

  const Rsn: number[] = [Infinity]
  for (let n = 1; n <= K; n++) {
    let inv = 0
    const rsDiag = Rs[`(${n},${n})`]
    if (Number.isFinite(rsDiag)) inv += 1 / rsDiag
    if (n < K) {
      if (Number.isFinite(Rs_in[n])) inv += 1 / Rs_in[n]
      if (Number.isFinite(Rps_in[n])) inv += 1 / Rps_in[n]
    }
    if (n > 1) {
      if (Number.isFinite(Rs_out[n - 1])) inv += 1 / Rs_out[n - 1]
      if (Number.isFinite(Rps_out[n - 1])) inv += 1 / Rps_out[n - 1]
    }
    Rsn[n] = inv === 0 ? Infinity : 1 / inv
  }

  const Rbar: number[] = new Array(K + 1).fill(0)
  Rbar[K] = RK
  for (let n = K - 1; n >= 1; n--) {
    const invLoss = Number.isFinite(Rsn[n + 1]) ? 1 / Rsn[n + 1] : 0
    Rbar[n] = Rn[n] + 1 / (invLoss + 1 / Rbar[n + 1])
  }
  const invLoss1 = Number.isFinite(Rsn[1]) ? 1 / Rsn[1] : 0
  Rbar[0] = R0 + 1 / (invLoss1 + 1 / Rbar[1])

  const In: number[] = new Array(K + 1).fill(0)
  In[0] = 1 / Rbar[0]
  for (let n = 1; n <= K; n++) {
    const ratio = Number.isFinite(Rsn[n]) ? Rbar[n] / Rsn[n] : 0
    In[n] = In[n - 1] / (1 + ratio)
  }

  const phiDiag: number[] = [1]
  for (let n = 1; n <= K; n++) {
    phiDiag[n] = In[n] * Rbar[n]
  }

  const phiAcid: number[] = [0]
  const phiBase: number[] = [0]
  for (let n = 1; n < K; n++) {
    const rsA = Rs[`(${n + 1},${n})`]
    const invLossA = Number.isFinite(rsA) ? 1 / rsA : 0
    phiAcid[n] =
      (phiDiag[n] / RA[n] + phiDiag[n + 1] / RB[n]) /
      (1 / RA[n] + 1 / RB[n] + invLossA)

    const rsB = Rs[`(${n},${n + 1})`]
    const invLossB = Number.isFinite(rsB) ? 1 / rsB : 0
    phiBase[n] =
      (phiDiag[n] / RpB[n] + phiDiag[n + 1] / RpA[n]) /
      (1 / RpB[n] + 1 / RpA[n] + invLossB)
  }

  return {
    J: In[K],
    I0: In[0],
    Rbar0: Rbar[0],
    RAB,
    Rs_in,
    Rs_out,
    RpAB,
    Rps_in,
    Rps_out,
    Rn,
    Rsn,
    Rbar,
    In,
    phiDiag,
    phiAcid,
    phiBase,
  }
}

function buildRawInputs(params: SolverParams): {
  T: number
  C0_cm3: number
  dA_nm: number
  W: Record<string, number>
  dG: Record<string, number>
  Ceq: Record<string, number>
  sMap: Record<string, number>
  raw: RawCircuitInputs
} {
  const T = TEMPERATURES_K[params.tempIndex]
  const K = PHYS_CONSTANTS.K
  const C0_m3 = PHYS_CONSTANTS.P0 / (PHYS_CONSTANTS.kB * T)
  const C0_cm3 = C0_m3 * 1e-6
  const RT_kcal = (PHYS_CONSTANTS.kB * T * PHYS_CONSTANTS.NA) / PHYS_CONSTANTS.kcalToJ
  const dA_m = 2 * clusterRadiusM(1, 0)
  const dA_nm = dA_m * 1e9

  const W: Record<string, number> = {}
  const dG: Record<string, number> = {}
  const Ceq: Record<string, number> = {}
  const sMap: Record<string, number> = {}
  const Rs: Record<string, number> = {}

  for (const entry of CLUSTER_MAP.values()) {
    const { a, b, id, dG0_RRHO } = entry
    let dG0_kT = dG0_RRHO[params.tempIndex] / RT_kcal
    if (params.anharmonic) {
      dG0_kT -= 1.5 * (a + b - 1)
    }
    const lnConcTerm =
      a * Math.log(params.CA / C0_cm3) + b * Math.log(params.CB / C0_cm3)
    const wVal = dG0_kT - ((a + b - 1) / (a + b)) * lnConcTerm
    const dgVal = dG0_kT - lnConcTerm
    const ceqVal =
      Math.pow(params.CA, a / (a + b)) *
      Math.pow(params.CB, b / (a + b)) *
      Math.exp(-wVal)

    const di_m = 2 * clusterRadiusM(a, b)
    const si = params.s0 > 0 ? params.s0 * Math.pow(di_m / dA_m, -1.6) : 0
    W[id] = wVal
    dG[id] = dgVal
    Ceq[id] = ceqVal
    sMap[id] = si
    Rs[id] = si > 0 ? 1 / (si * ceqVal) : Infinity
  }

  const R0 = 1 / (collisionBetaCm3(T, params.eta, 1, 0, 0, 1) * params.CA * params.CB)
  const RK =
    1 /
    ((collisionBetaCm3(T, params.eta, 1, 0, K, K) * params.CA +
      collisionBetaCm3(T, params.eta, 0, 1, K, K) * params.CB) *
      Ceq[`(${K},${K})`])

  const RA: number[] = [0]
  const RB: number[] = [0]
  const RpB: number[] = [0]
  const RpA: number[] = [0]

  for (let n = 1; n < K; n++) {
    RA[n] = 1 / (collisionBetaCm3(T, params.eta, 1, 0, n, n) * params.CA * Ceq[`(${n},${n})`])
    RB[n] =
      1 / (collisionBetaCm3(T, params.eta, 0, 1, n + 1, n) * params.CB * Ceq[`(${n + 1},${n})`])
    RpB[n] = 1 / (collisionBetaCm3(T, params.eta, 0, 1, n, n) * params.CB * Ceq[`(${n},${n})`])
    RpA[n] =
      1 / (collisionBetaCm3(T, params.eta, 1, 0, n, n + 1) * params.CA * Ceq[`(${n},${n + 1})`])
  }

  return {
    T,
    C0_cm3,
    dA_nm,
    W,
    dG,
    Ceq,
    sMap,
    raw: { R0, RK, RA, RB, RpB, RpA, Rs },
  }
}

function fastRateOnly(params: SolverParams): number {
  const { raw } = buildRawInputs(params)
  return solveLinearLadder(raw).J
}

function sensitivityLogR(
  baseRaw: RawCircuitInputs,
  mutate: (copy: RawCircuitInputs, scale: number) => void,
): number {
  const eps = 1e-4
  const plusScale = Math.exp(eps)
  const minusScale = Math.exp(-eps)

  const copyP: RawCircuitInputs = {
    R0: baseRaw.R0,
    RK: baseRaw.RK,
    RA: [...baseRaw.RA],
    RB: [...baseRaw.RB],
    RpB: [...baseRaw.RpB],
    RpA: [...baseRaw.RpA],
    Rs: { ...baseRaw.Rs },
  }
  mutate(copyP, plusScale)
  const Jp = solveLinearLadder(copyP).J

  const copyM: RawCircuitInputs = {
    R0: baseRaw.R0,
    RK: baseRaw.RK,
    RA: [...baseRaw.RA],
    RB: [...baseRaw.RB],
    RpB: [...baseRaw.RpB],
    RpA: [...baseRaw.RpA],
    Rs: { ...baseRaw.Rs },
  }
  mutate(copyM, minusScale)
  const Jm = solveLinearLadder(copyM).J

  if (!(Jp > 0 && Jm > 0)) return 0
  return -(Math.log(Jp) - Math.log(Jm)) / (2 * eps)
}

export function solveNucleationCircuit(params: SolverParams): CircuitSolution {
  const K = PHYS_CONSTANTS.K
  const built = buildRawInputs(params)
  const { T, C0_cm3, dA_nm, W, dG, Ceq, sMap, raw } = built
  const res = solveLinearLadder(raw)

  // Eq. (5) loss-free closed form
  let sumLossFree = raw.R0 + raw.RK
  for (let n = 1; n < K; n++) {
    const rDiamond = 1 / (1 / (raw.RA[n] + raw.RB[n]) + 1 / (raw.RpB[n] + raw.RpA[n]))
    sumLossFree += rDiamond
  }
  const J_lossFreeEq5 = 1 / sumLossFree

  // Critical cluster n* = argmax_n W_(n,n)
  let nStar = 1
  let Wstar_kT = -Infinity
  for (let n = 1; n <= K; n++) {
    const w = W[`(${n},${n})`]
    if (w > Wstar_kT) {
      Wstar_kT = w
      nStar = n
    }
  }

  // Barrier flux J* (Eq. 17)
  let Jstar = res.J
  if (nStar < K) {
    const fluxAcid = (res.phiDiag[nStar] - res.phiAcid[nStar]) / raw.RA[nStar]
    const fluxBase = (res.phiDiag[nStar] - res.phiBase[nStar]) / raw.RpB[nStar]
    Jstar = fluxAcid + fluxBase
  }
  const Psurv = Jstar > 0 ? res.J / Jstar : 1

  // Degree of rate control for all steps & losses
  const chiR0 = sensitivityLogR(raw, (c, s) => {
    c.R0 *= s
  })
  const chiRK = sensitivityLogR(raw, (c, s) => {
    c.RK *= s
  })

  const stepControls: StepControlItem[] = [
    {
      id: 'R0',
      label: '(1,0)+(0,1) → (1,1)',
      kind: 'pair',
      aStart: 0.5,
      bStart: 0.5,
      resistance: raw.R0,
      flux: (1 - res.phiDiag[1]) / raw.R0,
      chi: chiR0,
    },
  ]

  const diamonds: DiamondState[] = []
  let sumChi = chiR0 + chiRK
  let aStar = chiR0 * 0.5
  let bStar = chiR0 * 0.5

  // RK outgrowth step starts from (K, K)
  aStar += chiRK * K
  bStar += chiRK * K

  for (let n = 1; n < K; n++) {
    const chiA = sensitivityLogR(raw, (c, s) => {
      c.RA[n] *= s
    })
    const chiB = sensitivityLogR(raw, (c, s) => {
      c.RB[n] *= s
    })
    const chipB = sensitivityLogR(raw, (c, s) => {
      c.RpB[n] *= s
    })
    const chipA = sensitivityLogR(raw, (c, s) => {
      c.RpA[n] *= s
    })

    sumChi += chiA + chiB + chipB + chipA

    aStar += chiA * n + chiB * (n + 1) + chipB * n + chipA * n
    bStar += chiA * n + chiB * n + chipB * n + chipA * (n + 1)

    const fluxA = (res.phiDiag[n] - res.phiAcid[n]) / raw.RA[n]
    const fluxB = (res.phiAcid[n] - res.phiDiag[n + 1]) / raw.RB[n]
    const fluxpB = (res.phiDiag[n] - res.phiBase[n]) / raw.RpB[n]
    const fluxpA = (res.phiBase[n] - res.phiDiag[n + 1]) / raw.RpA[n]

    stepControls.push(
      {
        id: `RA_${n}`,
        label: `(${n},${n}) → (${n + 1},${n}) [+A]`,
        kind: 'acid',
        aStart: n,
        bStart: n,
        resistance: raw.RA[n],
        flux: fluxA,
        chi: chiA,
      },
      {
        id: `RB_${n}`,
        label: `(${n + 1},${n}) → (${n + 1},${n + 1}) [+B]`,
        kind: 'base',
        aStart: n + 1,
        bStart: n,
        resistance: raw.RB[n],
        flux: fluxB,
        chi: chiB,
      },
      {
        id: `RpB_${n}`,
        label: `(${n},${n}) → (${n},${n + 1}) [+B]`,
        kind: 'base',
        aStart: n,
        bStart: n,
        resistance: raw.RpB[n],
        flux: fluxpB,
        chi: chipB,
      },
      {
        id: `RpA_${n}`,
        label: `(${n},${n + 1}) → (${n + 1},${n + 1}) [+A]`,
        kind: 'acid',
        aStart: n,
        bStart: n + 1,
        resistance: raw.RpA[n],
        flux: fluxpA,
        chi: chipA,
      },
    )

    diamonds.push({
      n,
      RA: raw.RA[n],
      RB: raw.RB[n],
      RpB: raw.RpB[n],
      RpA: raw.RpA[n],
      RAB: res.RAB[n],
      Rs_in: res.Rs_in[n],
      Rs_out: res.Rs_out[n],
      RpAB: res.RpAB[n],
      Rps_in: res.Rps_in[n],
      Rps_out: res.Rps_out[n],
      Rn: res.Rn[n],
      Rsn: res.Rsn[n],
      Rbar_n: res.Rbar[n],
      In: res.In[n],
      fluxA,
      fluxB,
      fluxpB,
      fluxpA,
      chiA,
      chiB,
      chipB,
      chipA,
    })
  }

  stepControls.push({
    id: 'RK',
    label: `(${K},${K}) → out`,
    kind: 'outgrowth',
    aStart: K,
    bStart: K,
    resistance: raw.RK,
    flux: res.J,
    chi: chiRK,
  })

  // Clusters & loss degree of rate control
  const clusters: ClusterNodeState[] = []
  const clusterById: Record<string, ClusterNodeState> = {}
  let deltaLoss = 0

  for (const entry of CLUSTER_MAP.values()) {
    const { a, b, id } = entry
    let kind: ClusterNodeState['kind'] = 'diagonal'
    let phi = 0
    if (a === b) {
      kind = 'diagonal'
      phi = res.phiDiag[a]
    } else if (a > b) {
      kind = 'acid-rich'
      phi = res.phiAcid[b]
    } else {
      kind = 'base-rich'
      phi = res.phiBase[a]
    }

    const chiLoss =
      Number.isFinite(raw.Rs[id]) && params.s0 > 0
        ? sensitivityLogR(raw, (c, s) => {
            c.Rs[id] *= s
          })
        : 0

    sumChi += chiLoss
    deltaLoss -= chiLoss
    aStar += chiLoss * a
    bStar += chiLoss * b

    if (chiLoss !== 0) {
      stepControls.push({
        id: `Rs_${id}`,
        label: `${id} → sink`,
        kind: 'loss',
        aStart: a,
        bStart: b,
        resistance: raw.Rs[id],
        flux: sMap[id] * phi * Ceq[id],
        chi: chiLoss,
      })
    }

    const node: ClusterNodeState = {
      a,
      b,
      id,
      kind,
      diameterNm: 2 * clusterRadiusM(a, b) * 1e9,
      W_kT: W[id],
      dG_kT: dG[id],
      Ceq: Ceq[id],
      phi,
      C: phi * Ceq[id],
      s_i: sMap[id],
      Rs_i: raw.Rs[id],
      chiLoss,
    }
    clusters.push(node)
    clusterById[id] = node
  }

  let fA = 0.5 * chiR0
  let fB = 0.5 * chiR0
  for (const sc of stepControls) {
    if (sc.kind === 'acid') fA += sc.chi
    else if (sc.kind === 'base') fB += sc.chi
  }
  const fluxAOut =
    (collisionBetaCm3(T, params.eta, 1, 0, K, K) * params.CA) /
    (collisionBetaCm3(T, params.eta, 1, 0, K, K) * params.CA +
      collisionBetaCm3(T, params.eta, 0, 1, K, K) * params.CB)
  fA += chiRK * fluxAOut
  fB += chiRK * (1 - fluxAOut)

  // Nucleation theorem slope d ln J / d ln C - 1 (scaling CA & CB together)
  const epsC = 1e-4
  const Jp = fastRateOnly({ ...params, CA: params.CA * (1 + epsC), CB: params.CB * (1 + epsC) })
  const Jm = fastRateOnly({ ...params, CA: params.CA * (1 - epsC), CB: params.CB * (1 - epsC) })
  const ntSlopeSize = (Math.log(Jp) - Math.log(Jm)) / (2 * epsC) - 1

  let lossFreeKineticSize = ntSlopeSize
  if (params.s0 > 0) {
    const Jp0 = fastRateOnly({
      ...params,
      s0: 0,
      CA: params.CA * (1 + epsC),
      CB: params.CB * (1 + epsC),
    })
    const Jm0 = fastRateOnly({
      ...params,
      s0: 0,
      CA: params.CA * (1 - epsC),
      CB: params.CB * (1 - epsC),
    })
    lossFreeKineticSize = (Math.log(Jp0) - Math.log(Jm0)) / (2 * epsC) - 1
  }

  const eq9ApproxSize = lossFreeKineticSize + Math.log(Math.max(1, Jstar / res.J))

  return {
    params,
    T,
    C0_cm3,
    dA_nm,
    R0: raw.R0,
    RK: raw.RK,
    Rbar0: res.Rbar0,
    I0: res.I0,
    J: res.J,
    Jstar,
    Psurv,
    nStar,
    Wstar_kT,
    J_lossFreeEq5,
    clusters,
    clusterById,
    diamonds,
    RsnList: res.Rsn,
    RbarList: res.Rbar,
    InList: res.In,
    stepControls,
    chiR0,
    chiRK,
    sumChi,
    aStar,
    bStar,
    fA,
    fB,
    deltaLoss,
    lossFreeKineticSize,
    ntSlopeSize,
    eq9ApproxSize,
  }
}

/** Convert NH3 mixing ratio in pptv at 1 atm and T (K) to concentration (cm^-3) */
export function pptvToCm3(pptv: number, T: number, pressurePa = PHYS_CONSTANTS.P0): number {
  const C_air_cm3 = (pressurePa / (PHYS_CONSTANTS.kB * T)) * 1e-6
  return pptv * 1e-12 * C_air_cm3
}

/** Evaluate Dunne et al. (2016) neutral sulfuric acid-ammonia parameterization, Eq. (S1) */
export function evalDunneParameterization(T: number, CA_cm3: number, CB_cm3: number): number {
  const A = CA_cm3 / 1e6
  const B = CB_cm3 / 1e6
  const p = DUNNE_PARAMS
  const kb = Math.exp(p.ub - Math.exp(p.vb * (T / 1000 - p.wb)))
  const kt = Math.exp(p.ut - Math.exp(p.vt * (T / 1000 - p.wt)))
  const J_binary = kb * Math.pow(A, p.pb)
  const J_ternary = kt * ((B * Math.pow(A, p.pt)) / (p.a + Math.pow(A, p.pt) / Math.pow(B, p.pA)))
  return J_binary + J_ternary
}

/** Generate Fig. 5(a) critical size curves across log10(CA) = 4..11 at T=278K, CB=1e8 */
export function computeFig5aData(): Array<{
  logCA: number
  thermo2nStar: number
  lossFree: number
  s1e4: number
  s1e3: number
  s1e2: number
}> {
  const points: Array<{
    logCA: number
    thermo2nStar: number
    lossFree: number
    s1e4: number
    s1e3: number
    s1e2: number
  }> = []
  const eps = 1e-4
  const CB = 1e8

  for (let logCA = 4; logCA <= 11.001; logCA += 0.25) {
    const CA = Math.pow(10, logCA)
    const sol0 = solveNucleationCircuit({
      tempIndex: 3,
      CA,
      CB,
      s0: 0,
      eta: 1,
      anharmonic: true,
    })
    const slopeAt = (s0: number) => {
      const Jp = fastRateOnly({
        tempIndex: 3,
        CA: CA * (1 + eps),
        CB: CB * (1 + eps),
        s0,
        eta: 1,
        anharmonic: true,
      })
      const Jm = fastRateOnly({
        tempIndex: 3,
        CA: CA * (1 - eps),
        CB: CB * (1 - eps),
        s0,
        eta: 1,
        anharmonic: true,
      })
      return (Math.log(Jp) - Math.log(Jm)) / (2 * eps) - 1
    }

    points.push({
      logCA: Number(logCA.toFixed(2)),
      thermo2nStar: 2 * sol0.nStar,
      lossFree: sol0.ntSlopeSize,
      s1e4: slopeAt(1e-4),
      s1e3: slopeAt(1e-3),
      s1e2: slopeAt(1e-2),
    })
  }
  return points
}

/** Generate Fig. 5(b) apparent critical size vs s0 = 1e-5..1e-1 at T=278K, CB=1e8 for CA=1e6 and CA=1e9 */
export function computeFig5bData(): Array<{
  logS0: number
  exactCA6: number
  approxCA6: number
  exactCA9: number
  approxCA9: number
}> {
  const out: Array<{
    logS0: number
    exactCA6: number
    approxCA6: number
    exactCA9: number
    approxCA9: number
  }> = []
  const CB = 1e8
  for (let logS0 = -5; logS0 <= -0.999; logS0 += 0.25) {
    const s0 = Math.pow(10, logS0)
    const sol6 = solveNucleationCircuit({
      tempIndex: 3,
      CA: 1e6,
      CB,
      s0,
      eta: 1,
      anharmonic: true,
    })
    const sol9 = solveNucleationCircuit({
      tempIndex: 3,
      CA: 1e9,
      CB,
      s0,
      eta: 1,
      anharmonic: true,
    })
    out.push({
      logS0: Number(logS0.toFixed(2)),
      exactCA6: sol6.ntSlopeSize,
      approxCA6: sol6.eq9ApproxSize,
      exactCA9: sol9.ntSlopeSize,
      approxCA9: sol9.eq9ApproxSize,
    })
  }
  return out
}
