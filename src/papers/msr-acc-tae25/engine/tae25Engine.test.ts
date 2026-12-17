import { describe, expect, it } from 'vitest'
import {
  DATASET_COMPARISON_TABLE,
  DISTRIBUTION_STATS,
  FIG6_GAUSSIAN_FITS,
  PERIOD1_3_ELEMENTS,
  REACTION_HIERARCHY,
  TABLE1_QCSCHEMA_EXTRAS,
  W1F12_PROTOCOL_COMPONENTS,
  W417_MISSING_MOLECULES,
} from '../data/tae25Data'
import {
  CONNECTED_SIMPLE_GRAPHS_UP_TO_5,
  HARTREE_TO_KCAL_MOL,
  W1F12_ALPHA,
  checkValencyAndElectronParity,
  computePercentTaeT,
  computeW1F12Breakdown,
  evaluateCbsCurve,
  evaluateScreeningPipeline,
  extrapolateTwoPointCBS,
  gaussianRmsd,
  hartreeToKcal,
  kcalToHartree,
  naiveCombinatorialSpaceBound,
  reconstructMolecularGraph,
  withinErrorBandProbability,
} from './tae25Engine'

describe('MSR-ACC/TAE25 Analytical Engine & Verbatim Data Integrity', () => {
  it('recovers exact two-point CBS limit E_inf + A / L^alpha for W1-F12 exponents (5, 3.67, 3.22)', () => {
    const cases = [
      { eInf: 450.0, A: -18.5, alpha: W1F12_ALPHA.hf },
      { eInf: 192.4, A: -44.2, alpha: W1F12_ALPHA.ccsd },
      { eInf: 12.8, A: -3.6, alpha: W1F12_ALPHA.triples },
    ]
    for (const c of cases) {
      const e2 = evaluateCbsCurve(c.eInf, c.A, c.alpha, 2)
      const e3 = evaluateCbsCurve(c.eInf, c.A, c.alpha, 3)
      const res = extrapolateTwoPointCBS(e2, e3, c.alpha, 2, 3)
      expect(res.eInf).toBeCloseTo(c.eInf, 10)
      expect(res.decayPrefactorA).toBeCloseTo(c.A, 10)
      expect(res.eHigh + res.cbsCorrection).toBeCloseTo(c.eInf, 10)
    }

    expect(() => extrapolateTwoPointCBS(1, 2, 3.22, 3, 3)).toThrow()
  })

  it('computes full W1-F12 TAE summation, Hartree/kcal conversion, and 2-valence-electron limit', () => {
    // LiNa-like 2-valence-electron closed-shell limit: delta(T) == 0 exactly (paper p. 8)
    const liNaLike = computeW1F12Breakdown({
      hfDz: 1.5,
      hfTz: 1.8,
      ccsdDz: 16.5,
      ccsdTz: 18.0,
      triplesDz: 0.0,
      triplesTz: 0.0,
      cvCcsd: 0.35,
      cvTriples: 0.0,
    })
    expect(liNaLike.triples.eInf).toBe(0)
    expect(liNaLike.percentTaeT).toBe(0)
    expect(liNaLike.passesMrThreshold).toBe(true)
    expect(liNaLike.taeAllElectronW1F12).toBeCloseTo(
      liNaLike.hf.eInf + liNaLike.ccsd.eInf + liNaLike.cvTotal,
      12,
    )

    // Hartree <-> kcal/mol round-trip
    const hartreeVal = 1.0
    expect(hartreeToKcal(hartreeVal)).toBeCloseTo(HARTREE_TO_KCAL_MOL, 10)
    expect(kcalToHartree(hartreeToKcal(0.842))).toBeCloseTo(0.842, 12)
  })

  it('enforces exact %TAE[(T)] multireference formula and 5% / 6% thresholds (p. 7-8)', () => {
    const safe = computePercentTaeT(96.0, 100.0)
    expect(safe.deltaT).toBeCloseTo(4.0, 12)
    expect(safe.fractionT).toBeCloseTo(0.04, 12)
    expect(safe.percentT).toBeCloseTo(4.0, 12)
    expect(safe.regime).toBe('single-ref-safe')

    const borderline = computePercentTaeT(94.4, 100.0)
    expect(borderline.percentT).toBeCloseTo(5.6, 12)
    expect(borderline.regime).toBe('borderline-accepted')

    const rejected = computePercentTaeT(93.5, 100.0)
    expect(rejected.percentT).toBeCloseTo(6.5, 12)
    expect(rejected.regime).toBe('multireference-rejected')
  })

  it('models the 4-gate physical & quantum-chemical screening pipeline accurately', () => {
    // Valid closed-shell single-reference equilibrium minimum
    const ok = evaluateScreeningPipeline({
      isSingleConnectedFragment: true,
      hasAllRealFrequencies: true,
      s0T1GapB3lypEv: 2.3,
      pctTaeT631G: 2.1,
      pctTaeTW1F12: 2.6,
    })
    expect(ok.acceptedIntoDataset).toBe(true)
    expect(ok.rejectedAtStage).toBe('none')
    expect(ok.basisConcordance).toBe('agree-accept')

    // False-negative in 6-31G(d) caught by post-W1-F12 check (Fig. 5a bottom-right quadrant)
    const caughtLater = evaluateScreeningPipeline({
      isSingleConnectedFragment: true,
      hasAllRealFrequencies: true,
      s0T1GapB3lypEv: 1.8,
      pctTaeT631G: 4.9,
      pctTaeTW1F12: 7.4,
    })
    expect(caughtLater.acceptedIntoDataset).toBe(false)
    expect(caughtLater.rejectedAtStage).toBe('w1f12-mr')
    expect(caughtLater.basisConcordance).toBe('caught-after-w1f12')

    // Triplet ground state caught by B3LYP S0-T1 <= 0
    const triplet = evaluateScreeningPipeline({
      isSingleConnectedFragment: true,
      hasAllRealFrequencies: true,
      s0T1GapB3lypEv: -0.15,
      pctTaeT631G: 1.5,
      pctTaeTW1F12: 1.8,
    })
    expect(triplet.acceptedIntoDataset).toBe(false)
    expect(triplet.rejectedAtStage).toBe('triplet-state')
  })

  it('reconstructs 0-based Table 1 molecular graphs and detects dissociated fragments', () => {
    // Bound methane CH4: 1 C at origin + 4 H at ~1.09 A tetrahedral vertices
    const ch4 = [
      { symbol: 'C', x: 0, y: 0, z: 0 },
      { symbol: 'H', x: 0.63, y: 0.63, z: 0.63 },
      { symbol: 'H', x: -0.63, y: -0.63, z: 0.63 },
      { symbol: 'H', x: -0.63, y: 0.63, z: -0.63 },
      { symbol: 'H', x: 0.63, y: -0.63, z: -0.63 },
    ]
    const gBound = reconstructMolecularGraph(ch4, 1.25)
    expect(gBound.isSingleFragment).toBe(true)
    expect(gBound.connectedComponentsAll).toBe(1)
    expect(gBound.heavyCount).toBe(1)
    expect(gBound.totalCount).toBe(5)
    expect(gBound.adjacencyAll[0]).toEqual([1, 2, 3, 4])
    expect(gBound.adjacencyNonH).toEqual([[]])

    // Dissociated HF + HF pair (4.5 A apart) -> 2 connected components
    const dissociated = [
      { symbol: 'H', x: 0, y: 0, z: 0 },
      { symbol: 'F', x: 0.92, y: 0, z: 0 },
      { symbol: 'H', x: 5.5, y: 0, z: 0 },
      { symbol: 'F', x: 6.42, y: 0, z: 0 },
    ]
    const gDissoc = reconstructMolecularGraph(dissociated, 1.25)
    expect(gDissoc.isSingleFragment).toBe(false)
    expect(gDissoc.connectedComponentsAll).toBe(2)
    expect(gDissoc.edgesAll).toEqual([
      [0, 1],
      [2, 3],
    ])
  })

  it('validates element exclusion, max valency rules, and closed-shell even-electron parity', () => {
    // Isopentane C5H12: 5 heavy atoms, 42 electrons (even), valid valencies
    const c5h12Symbols = [...Array(5).fill('C'), ...Array(12).fill('H')]
    const c5h12Orders = [...Array(5).fill(4), ...Array(12).fill(1)]
    const isoCheck = checkValencyAndElectronParity(c5h12Symbols, c5h12Orders)
    expect(isoCheck.totalElectrons).toBe(42)
    expect(isoCheck.isClosedShellEvenElectrons).toBe(true)
    expect(isoCheck.heavyAtomCount).toBe(5)
    expect(isoCheck.isValidCandidate).toBe(true)

    // Odd-electron methyl radical CH3: 9 electrons -> rejected
    const ch3Check = checkValencyAndElectronParity(['C', 'H', 'H', 'H'], [3, 1, 1, 1])
    expect(ch3Check.totalElectrons).toBe(9)
    expect(ch3Check.isClosedShellEvenElectrons).toBe(false)
    expect(ch3Check.isValidCandidate).toBe(false)

    // Noble gas Neon excluded
    const neCheck = checkValencyAndElectronParity(['Ne'], [0])
    expect(neCheck.allElementsAllowed).toBe(false)
    expect(neCheck.isValidCandidate).toBe(false)

    // Li with bond order 2 violates max valency 1
    const liViol = checkValencyAndElectronParity(['Li', 'H', 'H'], [2, 1, 1])
    expect(liViol.valencyViolations).toHaveLength(1)
    expect(liViol.isValidCandidate).toBe(false)
  })

  it('verifies connected simple graph counts (n=1..5) and combinatorial blowup explaining GPT-2 sampling', () => {
    expect(CONNECTED_SIMPLE_GRAPHS_UP_TO_5[4]).toBe(6)
    expect(CONNECTED_SIMPLE_GRAPHS_UP_TO_5[5]).toBe(21)
    expect(naiveCombinatorialSpaceBound(5, 5)).toBeGreaterThan(naiveCombinatorialSpaceBound(4, 4) * 40)
  })

  it('computes Fig. 6 Gaussian chemical-accuracy (+/- 1 kcal/mol) probabilities and RMSDs', () => {
    // Verify symmetric zero-mean unit normal check first: P(|Z| <= 1) = erf(1/sqrt(2)) ~ 0.682689
    expect(withinErrorBandProbability(0, 1, 1)).toBeCloseTo(0.68268949, 5)

    // Fig. 6 three inset fits: wB97X(2)/QZ (1.5, 2.8) > wB97M-V/QZ (-2.8, 4.4) > B97M-V/QZ (-9.7, 6.3)
    const probs = FIG6_GAUSSIAN_FITS.map((f) => withinErrorBandProbability(f.mu, f.sigma, 1.0))
    expect(probs[0]).toBeGreaterThan(probs[1])
    expect(probs[1]).toBeGreaterThan(probs[2])
    expect(probs[0]).toBeCloseTo(0.2442, 2)
    expect(probs[2]).toBeLessThan(0.06)

    expect(gaussianRmsd(1.5, 2.8)).toBeCloseTo(Math.hypot(1.5, 2.8), 10)
  })

  it('matches all verbatim dataset counts, periodic element partitions, and summary tables', () => {
    // H..Ar = 18 elements: 15 included, 3 excluded noble gases (He, Ne, Ar)
    expect(PERIOD1_3_ELEMENTS).toHaveLength(18)
    expect(PERIOD1_3_ELEMENTS.filter((e) => e.included)).toHaveLength(15)
    expect(PERIOD1_3_ELEMENTS.filter((e) => !e.included).map((e) => e.symbol)).toEqual(['He', 'Ne', 'Ar'])

    // Organic + inorganic = 100%, Period mix = 100%, Shapes = 100.1% (1-decimal rounding in paper)
    expect(DISTRIBUTION_STATS.organicPct + DISTRIBUTION_STATS.inorganicPct).toBeCloseTo(100, 6)
    expect(
      DISTRIBUTION_STATS.mixedPeriod23Pct +
        DISTRIBUTION_STATS.purePeriod2Pct +
        DISTRIBUTION_STATS.purePeriod3Pct,
    ).toBe(100)
    expect(
      DISTRIBUTION_STATS.shapeLinearPct +
        DISTRIBUTION_STATS.shapePlanarPct +
        DISTRIBUTION_STATS.shapeBlobPct,
    ).toBeCloseTo(100.1, 6)
    expect(DISTRIBUTION_STATS.negativeCvPct + DISTRIBUTION_STATS.positiveCvPct).toBe(100)

    expect(TABLE1_QCSCHEMA_EXTRAS).toHaveLength(6)
    expect(W1F12_PROTOCOL_COMPONENTS).toHaveLength(5)
    expect(W417_MISSING_MOLECULES).toHaveLength(5)
    expect(REACTION_HIERARCHY).toHaveLength(6)
    expect(DATASET_COMPARISON_TABLE).toHaveLength(4)
  })
})
