export const TEMPERATURES_K = [208, 223, 248, 278, 292] as const
export type TempIndex = 0 | 1 | 2 | 3 | 4

export const PHYS_CONSTANTS = {
  kB: 1.380649e-23, // J/K
  NA: 6.02214076e23, // mol^-1
  kcalToJ: 4184.0,
  P0: 101325.0, // Pa (1 atm)
  mA_kg: 98.079e-3 / 6.02214076e23, // H2SO4 monomer mass (kg)
  mB_kg: 17.031e-3 / 6.02214076e23, // NH3 monomer mass (kg)
  rhoA: 1830.0, // kg/m^3 bulk sulfuric acid
  rhoB: 696.0, // kg/m^3 bulk ammonia
  K: 9,
} as const

export interface ClusterEntry {
  a: number
  b: number
  id: string
  /** Standard formation free energies Delta G^o_RRHO (kcal/mol) at [208, 223, 248, 278, 292] K, P^o = 1 atm */
  dG0_RRHO: readonly [number, number, number, number, number]
}

export const CLUSTER_TABLE_S1: readonly ClusterEntry[] = [
  { a: 1, b: 1, id: '(1,1)', dG0_RRHO: [-9.0494, -8.6283, -7.9266, -7.0856, -6.6936] },
  { a: 2, b: 1, id: '(2,1)', dG0_RRHO: [-27.3540, -26.2751, -24.4760, -22.3167, -21.3093] },
  { a: 1, b: 2, id: '(1,2)', dG0_RRHO: [-16.0110, -15.1561, -13.7318, -12.0251, -11.2301] },
  { a: 2, b: 2, id: '(2,2)', dG0_RRHO: [-38.6155, -37.1279, -34.6530, -31.6917, -30.3132] },
  { a: 3, b: 2, id: '(3,2)', dG0_RRHO: [-57.7261, -55.7375, -52.4285, -48.4679, -46.6238] },
  { a: 2, b: 3, id: '(2,3)', dG0_RRHO: [-44.9354, -42.8974, -39.5007, -35.4283, -33.5302] },
  { a: 3, b: 3, id: '(3,3)', dG0_RRHO: [-71.2294, -68.5334, -64.0450, -58.6696, -56.1658] },
  { a: 4, b: 3, id: '(4,3)', dG0_RRHO: [-89.6617, -86.3636, -80.8717, -74.2930, -71.2395] },
  { a: 3, b: 4, id: '(3,4)', dG0_RRHO: [-77.3937, -74.1859, -68.8435, -62.4433, -59.4616] },
  { a: 4, b: 4, id: '(4,4)', dG0_RRHO: [-106.1320, -102.2437, -95.7684, -88.0106, -84.3961] },
  { a: 5, b: 4, id: '(5,4)', dG0_RRHO: [-125.0023, -120.4625, -112.9013, -103.8409, -99.6187] },
  { a: 4, b: 5, id: '(4,5)', dG0_RRHO: [-114.3621, -110.0687, -102.9215, -94.3634, -90.3778] },
  { a: 5, b: 5, id: '(5,5)', dG0_RRHO: [-142.0742, -137.0416, -128.6577, -118.6093, -113.9262] },
  { a: 6, b: 5, id: '(6,5)', dG0_RRHO: [-160.8197, -155.1080, -145.5982, -134.2074, -128.9008] },
  { a: 5, b: 6, id: '(5,6)', dG0_RRHO: [-149.0329, -143.5493, -134.4161, -123.4731, -118.3743] },
  { a: 6, b: 6, id: '(6,6)', dG0_RRHO: [-180.0490, -173.8120, -163.4245, -150.9785, -145.1792] },
  { a: 7, b: 6, id: '(7,6)', dG0_RRHO: [-197.1178, -190.1841, -178.6374, -164.8037, -158.3581] },
  { a: 6, b: 7, id: '(6,7)', dG0_RRHO: [-191.7048, -184.7072, -173.0383, -159.0362, -152.5051] },
  { a: 7, b: 7, id: '(7,7)', dG0_RRHO: [-217.7882, -210.2827, -197.7772, -182.7862, -175.7987] },
  { a: 8, b: 7, id: '(8,7)', dG0_RRHO: [-238.4061, -230.1936, -216.5124, -200.1141, -192.4711] },
  { a: 7, b: 8, id: '(7,8)', dG0_RRHO: [-224.5582, -216.7006, -203.6126, -187.9292, -180.6211] },
  { a: 8, b: 8, id: '(8,8)', dG0_RRHO: [-258.4337, -249.9102, -235.7421, -218.7728, -210.8679] },
  { a: 9, b: 8, id: '(9,8)', dG0_RRHO: [-277.0862, -267.6532, -252.0425, -233.3833, -224.6883] },
  { a: 8, b: 9, id: '(8,9)', dG0_RRHO: [-272.3950, -263.2861, -248.1127, -229.9281, -221.4536] },
  { a: 9, b: 9, id: '(9,9)', dG0_RRHO: [-300.1816, -290.5947, -274.6367, -255.5283, -246.6285] },
]

export const CLUSTER_MAP = new Map<string, ClusterEntry>(
  CLUSTER_TABLE_S1.map((c) => [c.id, c]),
)

/** Table S2: Neutral part of the Dunne et al. (2016) global parameterization, Eq. (S1) */
export const DUNNE_PARAMS = {
  pb: 3.95,
  ub: 9.70,
  vb: 12.6,
  wb: -0.00707,
  pt: 2.89,
  ut: 182,
  vt: 1.20,
  wt: -4.19,
  pA: 8.00,
  a: 1.6e-6,
} as const

export interface CloudTempMeta {
  tempIndex: TempIndex
  T: number
  measuredRange: string
  runCount: number
  backgroundNH3_pptv: number
  backgroundIsMeasured: boolean
  caRange: [number, number]
  nh3GroupsPptv: readonly number[]
  medianLogAnharm: number
  medianLogHarm: number
  medianLogDunne: number
}

export const CLOUD_TEMPS_META: readonly CloudTempMeta[] = [
  {
    tempIndex: 0,
    T: 208,
    measuredRange: '205.9–210.1 K',
    runCount: 15,
    backgroundNH3_pptv: 0.012,
    backgroundIsMeasured: false,
    caRange: [1e5, 3e7],
    nh3GroupsPptv: [0.012, 3, 180],
    medianLogAnharm: -1.1,
    medianLogHarm: -2.3,
    medianLogDunne: 0.3,
  },
  {
    tempIndex: 1,
    T: 223,
    measuredRange: '222.7–223.0 K',
    runCount: 17,
    backgroundNH3_pptv: 0.05,
    backgroundIsMeasured: false,
    caRange: [1e5, 4e7],
    nh3GroupsPptv: [0.05, 5, 250],
    medianLogAnharm: -0.4,
    medianLogHarm: -1.5,
    medianLogDunne: 0.3,
  },
  {
    tempIndex: 2,
    T: 248,
    measuredRange: '248.3–248.9 K',
    runCount: 20,
    backgroundNH3_pptv: 0.3,
    backgroundIsMeasured: false,
    caRange: [5e5, 1.5e8],
    nh3GroupsPptv: [0.3, 10, 300],
    medianLogAnharm: 0.4,
    medianLogHarm: -1.1,
    medianLogDunne: 0.5,
  },
  {
    tempIndex: 3,
    T: 278,
    measuredRange: '278.0–278.7 K',
    runCount: 42,
    backgroundNH3_pptv: 2.0,
    backgroundIsMeasured: true,
    caRange: [5e6, 2e9],
    nh3GroupsPptv: [2.0, 20, 200, 1000],
    medianLogAnharm: 0.4,
    medianLogHarm: -2.6,
    medianLogDunne: 1.2,
  },
  {
    tempIndex: 4,
    T: 292,
    measuredRange: '292.5–292.6 K',
    runCount: 31,
    backgroundNH3_pptv: 4.3,
    backgroundIsMeasured: false,
    caRange: [5e6, 2e9],
    nh3GroupsPptv: [4.3, 30, 300, 1100],
    medianLogAnharm: -1.1,
    medianLogHarm: -5.2,
    medianLogDunne: 0.9,
  },
]

export const CLOUD_SUMMARY_STATS = {
  totalRuns: 125,
  anharmonic: { withinErrorBar: 93, within10x: 107, medianLog10: 0.1 },
  harmonic: { withinErrorBar: 69, within10x: 80, medianLog10: -2.1 },
  dunne: { within10x: 121, medianLog10: 0.9 },
  acdcVerification: {
    totalRuns: 3100,
    keptBarrierRuns: 2060,
    rateMagnitudeSpan: 160,
    monomerOnlyMedianRelDev: 4e-5,
    monomerOnlyMaxRelDev: 6e-4,
    allCollisionsMedianGe2: '1%',
    allCollisions95Ge2: '6%',
    allCollisionsMedianEq1: '50%',
  },
} as const
