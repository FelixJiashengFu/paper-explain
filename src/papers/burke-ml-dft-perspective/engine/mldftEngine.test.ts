import { describe, expect, it } from 'vitest'
import {
  BURKE_META,
  JACOB_LADDER_RUNGS,
  LANDMARK_STUDIES,
  ML_INTEGRATION_LEVELS,
  TABLE1_PCNN_MOLECULES,
  TABLE1_PCNN_SOLIDS,
  TABLE2_RDE_SCORES,
} from '../data/mldftData'
import {
  HARTREE_TO_KCAL,
  PBE_BETA,
  PBE_KAPPA,
  becke3ParameterHybrid,
  computePcNnImprovements,
  diracExchangePerElectron,
  evaluateDcDftDecomposition,
  evaluateFractionalLinearity,
  evaluateUniformScaling,
  pbeCorrelationSmallT,
  pbeEnhancementFactor,
  runKsRegularizerSimulation,
  slaterDensityL1Difference,
  spinScalingExchangeFactor,
  wignerSeitzRadius,
} from './mldftEngine'

describe('Akashi, Sogal & Burke (2025) ML-DFT Perspective Analytical Engine', () => {
  it('verifies Dirac UEG exchange (Eq. 22), Wigner-Seitz radius, and exact spin-scaling factor', () => {
    const n = 3 / (4 * Math.PI) // r_s = 1 exactly
    expect(wignerSeitzRadius(n)).toBeCloseTo(1.0, 12)
    expect(diracExchangePerElectron(n)).toBeCloseTo(-0.75 * Math.cbrt(9 / (4 * Math.PI * Math.PI)), 12)
    expect(diracExchangePerElectron(0)).toBe(0)

    expect(spinScalingExchangeFactor(0)).toBeCloseTo(1.0, 12)
    expect(spinScalingExchangeFactor(1)).toBeCloseTo(Math.cbrt(2), 12)
    expect(spinScalingExchangeFactor(-1)).toBeCloseTo(Math.cbrt(2), 12)
  })

  it('verifies PBE enhancement factor (Eqs. 24-25): UEG limit, small-s expansion, and Lieb-Oxford cap', () => {
    expect(pbeEnhancementFactor(0)).toBeCloseTo(1.0, 12)
    // Linear-response cancellation: mu = beta * pi^2 / 3 with beta = 0.066725
    const mu = (PBE_BETA * Math.PI * Math.PI) / 3
    const tinyS = 1e-4
    expect((pbeEnhancementFactor(tinyS) - 1) / (tinyS * tinyS)).toBeCloseTo(mu, 4)
    expect(pbeEnhancementFactor(1000)).toBeLessThanOrEqual(1 + PBE_KAPPA)
    expect(pbeEnhancementFactor(1000)).toBeGreaterThan(1.8)
    expect(pbeCorrelationSmallT(2)).toBeCloseTo(4 * PBE_BETA, 12)
  })

  it('computes Eq. (26) Becke 3-parameter hybrid energy with exact coefficients', () => {
    const val = becke3ParameterHybrid({
      eLsdaXc: -1.0,
      eExactX: -1.2,
      eLsdaX: -0.9,
      eB88X: -0.95,
      ePw91C: -0.12,
      eLsdaC: -0.1,
      a0: 0.2,
      ax: 0.72,
      ac: 0.81,
    })
    // -1.0 + 0.2*(-0.3) + 0.72*(-0.05) + 0.81*(-0.02) = -1.1122
    expect(val).toBeCloseTo(-1.1122, 12)
  })

  it('satisfies exact Eq. (36) DC-DFT decomposition Delta E = Delta E_F + Delta E_D and variational sign Delta E_D <= 0', () => {
    const regimes = [
      { nuclearChargeZ: 1.0, delocalizationBias: 0.28, functionalBiasHa: 0.0 },
      { nuclearChargeZ: 2.0, delocalizationBias: 0.12, functionalBiasHa: -0.04 },
      { nuclearChargeZ: 3.0, delocalizationBias: -0.08, functionalBiasHa: 0.05 },
    ]
    for (const r of regimes) {
      const res = evaluateDcDftDecomposition(r)
      expect(res.totalErrorHa).toBeCloseTo(res.functionalDrivenHa + res.densityDrivenHa, 12)
      expect(res.totalErrorKcal).toBeCloseTo(res.totalErrorHa * HARTREE_TO_KCAL, 10)
      // Variational minimum property: E_tilde[n_tilde] <= E_tilde[n] => Delta E_D <= 0
      expect(res.densityDrivenHa).toBeLessThanOrEqual(1e-11)
    }

    // Small-Z diffuse anion-like system with large SIE bias should trigger density-driven dominance & HF-DFT improvement
    const diffuse = evaluateDcDftDecomposition({
      nuclearChargeZ: 1.0,
      delocalizationBias: 0.32,
      functionalBiasHa: 0.0,
    })
    expect(diffuse.dominantRegime).toBe('density-driven')
    expect(diffuse.zetaApprox).toBeLessThan(diffuse.zetaExact)
    expect(Math.abs(diffuse.hfDftErrorKcal)).toBeLessThan(Math.abs(diffuse.totalErrorKcal))
    expect(slaterDensityL1Difference(diffuse.zetaExact, diffuse.zetaExact)).toBe(0)
    expect(diffuse.densityL1Error).toBeGreaterThan(0.1)
  })

  it('distinguishes functional-driven regime when delocalization is small but correlation bias dominates', () => {
    const res = evaluateDcDftDecomposition({
      nuclearChargeZ: 2.5,
      delocalizationBias: 0.02,
      functionalBiasHa: -0.06,
    })
    expect(res.dominantRegime).toBe('functional-driven')
    expect(Math.abs(res.functionalDrivenHa)).toBeGreaterThan(5 * Math.abs(res.densityDrivenHa))
  })

  it('verifies Eq. (35) 3D uniform coordinate scaling laws and Hollingsworth size-consistency violation', () => {
    for (const gamma of [0.5, 1.0, 1.75, 2.5]) {
      const res = evaluateUniformScaling(gamma, 6.0)
      expect(res.electronCount).toBeCloseTo(2.0, 3)
      expect(res.tsRatio).toBeCloseTo(gamma * gamma, 3)
      expect(res.exRatio).toBeCloseTo(gamma, 3)
    }
    const lowGamma = evaluateUniformScaling(0.8, 2.0)
    const highGamma = evaluateUniformScaling(3.5, 10.0)
    // Exact correlation saturates toward constant whereas LDA diverges more negative
    expect(Math.abs(highGamma.ecExactLike)).toBeLessThan(0.05)
    expect(highGamma.ecLdaDivergent).toBeLessThan(highGamma.ecExactLike)
    // Larger dimer separation R amplifies global rescaling size-consistency error
    expect(highGamma.globalRescaleSizeError).toBeGreaterThan(lowGamma.globalRescaleSizeError)
  })

  it('verifies fractional particle-number piecewise linearity, convexity vs concavity, and derivative discontinuity', () => {
    const base = evaluateFractionalLinearity({
      ionizationPotentialEv: 13.6,
      electronAffinityEv: 0.75,
      semilocalConvexityEv: 2.4,
      hfConcavityEv: 1.8,
      mlPenaltyWeight: 0,
      probeDeltaN: -0.5,
    })
    expect(base.derivativeDiscontinuityEv).toBeCloseTo(12.85, 12)
    // At integer boundaries deltaN = -1, 0, +1 all approximations hit exact integer references
    const atNeg1 = base.points[0]
    const atZero = base.points[20]
    const atPos1 = base.points[40]
    expect(atNeg1.eSemilocalConvex).toBeCloseTo(atNeg1.eExact, 12)
    expect(atZero.eHartreeFockConcave).toBeCloseTo(atZero.eExact, 12)
    expect(atPos1.eMlRegularized).toBeCloseTo(atPos1.eExact, 12)

    // Mid-interval: DFA is convex (< exact), HF is concave (> exact)
    const midNeg = base.points[10]
    expect(midNeg.eSemilocalConvex).toBeLessThan(midNeg.eExact)
    expect(midNeg.eHartreeFockConcave).toBeGreaterThan(midNeg.eExact)

    // Full DM21-style fractional penalty eliminates fractional deviation
    const regularized = evaluateFractionalLinearity({
      semilocalConvexityEv: 2.4,
      mlPenaltyWeight: 1.0,
      probeDeltaN: -0.5,
    })
    expect(regularized.maxMlErrorEv).toBeCloseTo(0, 12)
    expect(regularized.selectedDeviationMlEv).toBeCloseTo(0, 12)
  })

  it('runs a real 1D Kohn-Sham SCF cycle and shows KS regularizer rescuing noisy derivative divergence', () => {
    const noisyUnreg = runKsRegularizerSimulation({
      derivativeNoiseAmp: 0.75,
      ksRegularizerStrength: 0.0,
      maxIterations: 16,
    })
    const regularized = runKsRegularizerSimulation({
      derivativeNoiseAmp: 0.75,
      ksRegularizerStrength: 1.0,
      maxIterations: 16,
    })
    const clean = runKsRegularizerSimulation({
      derivativeNoiseAmp: 0.0,
      ksRegularizerStrength: 1.0,
      maxIterations: 16,
    })

    // Particle conservation int n(x) dx == 2 across all trajectories
    expect(noisyUnreg.electronNorm).toBeCloseTo(2.0, 2)
    expect(regularized.electronNorm).toBeCloseTo(2.0, 2)
    expect(clean.electronNorm).toBeCloseTo(2.0, 2)

    // KS regularizer drives final SCF residual orders of magnitude below unregularized noisy derivative
    expect(regularized.finalResidualL1).toBeLessThan(noisyUnreg.finalResidualL1 * 0.25)
    expect(clean.converged).toBe(true)
    expect(regularized.converged).toBe(true)
    expect(clean.lowestEigenvalueHa).toBeLessThan(0)
  })

  it('matches verbatim Table 1 (pcNN vs SCAN/PBE/NN) and Table 2 (RDE SNR) values from the paper', () => {
    expect(TABLE1_PCNN_MOLECULES).toHaveLength(4)
    expect(TABLE1_PCNN_SOLIDS).toHaveLength(4)
    const molScan = TABLE1_PCNN_MOLECULES.find((r) => r.xc === 'SCAN')!
    const molPcnn = TABLE1_PCNN_MOLECULES.find((r) => r.xc === 'pcNN-based')!
    const solScan = TABLE1_PCNN_SOLIDS.find((r) => r.xc === 'SCAN')!
    const solPcnn = TABLE1_PCNN_SOLIDS.find((r) => r.xc === 'pcNN-based')!
    const solNn = TABLE1_PCNN_SOLIDS.find((r) => r.xc === 'NN-based')!

    expect(molPcnn.mae).toBe(3.6)
    expect(solPcnn.mae).toBe(19.1)
    expect(solNn.inParentheses).toBe(true) // 6 solids excluded due to ill convergence

    const imp = computePcNnImprovements(molScan.mae, molPcnn.mae, solScan.mae, solPcnn.mae)
    expect(imp.moleculeImprovementPct).toBeCloseTo(((6.2 - 3.6) / 6.2) * 100, 6)
    expect(imp.solidImprovementPct).toBeCloseTo(((22.3 - 19.1) / 22.3) * 100, 6)

    expect(TABLE2_RDE_SCORES).toHaveLength(3)
    expect(TABLE2_RDE_SCORES[0].eDftSml).toBe(1196.56)
    expect(TABLE2_RDE_SCORES[0].eCcSaDft).toBe(4335.93)
    expect(TABLE2_RDE_SCORES[0].eSadSa).toBeNull()
    expect(TABLE2_RDE_SCORES[2].eCcSaSad).toBe(374.98)
  })

  it('verifies exact paper metadata, Jacob ladder rungs, 3 ML levels, and curated study counts', () => {
    expect(BURKE_META.slug).toBe('burke-ml-dft-perspective')
    expect(BURKE_META.date).toBe('2025-03-03')
    expect(BURKE_META.doi).toBe('arXiv:2503.01709')
    expect(BURKE_META.authors).toContain('Akashi')
    expect(BURKE_META.authors).toContain('Sogal')
    expect(BURKE_META.authors).toContain('Burke')
    expect(JACOB_LADDER_RUNGS).toHaveLength(6)
    expect(ML_INTEGRATION_LEVELS).toHaveLength(3)
    expect(LANDMARK_STUDIES.length).toBeGreaterThanOrEqual(8)
  })
})
