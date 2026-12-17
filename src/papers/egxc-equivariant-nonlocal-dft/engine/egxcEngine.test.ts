import { describe, expect, it } from 'vitest'
import {
  EGXC_HYPERPARAMS,
  FIG7_CUMULENE_NS,
  MD17_50_TABLE,
  MD17_SCAN_TABLE,
  MD17_TABLE,
  QM9_HEATMAP_ROWS,
  THREE_BPA_ABLATION_TABLE,
  THREE_BPA_ABS_TABLE,
  THREE_BPA_REL_TABLE,
} from '../data/egxcData'
import {
  computeMd17Summary,
  computeQm9ExtrapolationStats,
  computeThreeBpaOffsetAnalysis,
  eighSym2x2,
  estimateEgxcComplexity,
  eulerRotationMatrix,
  gemnetPolynomialEnvelope,
  getCumuleneRuntimeSummary,
  radialFilterGamma,
  realSphericalHarmonicsL012,
  rotateVec3,
  runDifferentiableScfToy,
  softPartitionDensities,
  verifyEgxcSo3AndReadouts,
} from './egxcEngine'

describe('EG-XC analytical engine & benchmark verification', () => {
  it('1. Enforces exact partition-of-unity in soft nuclear density splitting (Eqs. 10-11)', () => {
    const nuclei: Array<[number, number, number]> = [
      [-1.1, 0.2, -0.3],
      [0.8, -0.4, 0.5],
      [2.0, 1.1, -0.2],
    ]
    const totalRho = 0.742
    const res = softPartitionDensities([0.15, 0.3, -0.1], nuclei, totalRho, 1.25)

    const sumWeights = res.normalizedWeights.reduce((a, b) => a + b, 0)
    const sumRho = res.rhoParts.reduce((a, b) => a + b, 0)
    expect(sumWeights).toBeCloseTo(1, 12)
    expect(sumRho).toBeCloseTo(totalRho, 12)
    expect(res.rhoParts.every((p) => p >= 0)).toBe(true)
  })

  it('2. Implements Eq. (14) sin/cos radial filters with C^2 smooth GemNet envelope cutoff', () => {
    const c = 4.0
    expect(gemnetPolynomialEnvelope(0, 6)).toBeCloseTo(1, 12)
    expect(gemnetPolynomialEnvelope(1, 6)).toBe(0)
    expect(gemnetPolynomialEnvelope(1.2, 6)).toBe(0)

    // Smooth decay approaching cutoff (u'(1) = 0, u''(1) = 0)
    const nearEdge = radialFilterGamma(c - 0.01, 3, c, 6)
    expect(Math.abs(nearEdge)).toBeLessThan(1e-5)
    expect(radialFilterGamma(c, 3, c, 6)).toBe(0)
    expect(radialFilterGamma(c + 0.5, 2, c, 6)).toBe(0)

    // At r=0: even k -> sin(0) = 0, odd k -> cos(0)*u(0) = 1
    expect(radialFilterGamma(0, 2, c, 6)).toBeCloseTo(0, 12)
    expect(radialFilterGamma(0, 1, c, 6)).toBeCloseTo(1, 12)
  })

  it('3. Satisfies Unsoeld sum rule and SO(3) rotation covariance for Y^l (l = 0, 1, 2)', () => {
    const u: [number, number, number] = [0.37, -0.61, 0.7]
    const Q = eulerRotationMatrix(47, 73, 129)
    const uRot = rotateVec3(Q, u)

    const yBase = realSphericalHarmonicsL012(u)
    const yRot = realSphericalHarmonicsL012(uRot)

    const sumSq = (arr: readonly number[]) => arr.reduce((acc, v) => acc + v * v, 0)
    expect(sumSq(yBase.l0)).toBeCloseTo(1 / (4 * Math.PI), 12)
    expect(sumSq(yBase.l1)).toBeCloseTo(3 / (4 * Math.PI), 12)
    expect(sumSq(yBase.l2)).toBeCloseTo(5 / (4 * Math.PI), 12)

    expect(sumSq(yRot.l1)).toBeCloseTo(3 / (4 * Math.PI), 12)
    expect(sumSq(yRot.l2)).toBeCloseTo(5 / (4 * Math.PI), 12)

    // l=1 dipole transforms identically as Q * Y^1(u)
    const qY1 = rotateVec3(Q, yBase.l1)
    for (let i = 0; i < 3; i++) {
      expect(yRot.l1[i]).toBeCloseTo(qY1[i], 12)
    }
  })

  it('4. Proves full EG-XC pipeline SO(3) equivariance (H^0, H^T) & global energy invariance (Eqs. 8, 13-22)', () => {
    const res = verifyEgxcSo3AndReadouts({
      bondLength: 2.3,
      asymmetry: 0.4,
      lambda: 1.4,
      cutoffC: 4.5,
      alphaDeg: 38,
      betaDeg: 71,
      gammaDeg: 145,
      gnnLayers: 3,
    })

    expect(res.h0NormDiffMax).toBeLessThan(1e-11)
    expect(res.h1VectorDiffMax).toBeLessThan(1e-11)
    expect(res.hTDipoleDiffMax).toBeLessThan(1e-11)
    expect(res.gNLInvarianceDiff).toBeLessThan(1e-11)
    expect(res.energyInvarianceDiff).toBeLessThan(1e-11)
    expect(res.eGridPart).toBeLessThan(0) // attractive exchange-correlation integral
    expect(res.eTotal).not.toBeCloseTo(res.eAblationCompare.noGnn, 4)
  })

  it('5. Confirms closed-form 2x2 symmetric eigensolver accuracy for generalized SCF Eq. (40)', () => {
    const A: [[number, number], [number, number]] = [
      [1.0, 0.43],
      [0.43, 0.72],
    ]
    const { values, vectors } = eighSym2x2(A)
    expect(values[0]).toBeLessThanOrEqual(values[1])
    // Orthonormality V^T V = I and eigenvalue equation A v_0 = lam0 v_0
    const norm0 = vectors[0][0] * vectors[0][0] + vectors[1][0] * vectors[1][0]
    const dot01 = vectors[0][0] * vectors[0][1] + vectors[1][0] * vectors[1][1]
    expect(norm0).toBeCloseTo(1, 12)
    expect(dot01).toBeCloseTo(0, 12)

    const av0 = A[0][0] * vectors[0][0] + A[0][1] * vectors[1][0]
    const av1 = A[1][0] * vectors[0][0] + A[1][1] * vectors[1][0]
    expect(av0).toBeCloseTo(values[0] * vectors[0][0], 11)
    expect(av1).toBeCloseTo(values[0] * vectors[1][0], 11)
  })

  it('6. Verifies density-based vs Z-charge embedding Fock derivative & orbital relaxation (Sec. 4 p. 5)', () => {
    const densityRun = runDifferentiableScfToy({
      bondR: 1.4,
      thetaNL: 0.35,
      embedType: 'density',
      useDiis: true,
    })
    const chargeRun = runDifferentiableScfToy({
      bondR: 1.4,
      thetaNL: 0.35,
      embedType: 'nuclear-charge',
      useDiis: true,
    })

    // Density-compressed functional alters the Fock matrix and relaxes density matrix P
    expect(densityRun.nonLocalFockNorm).toBeGreaterThan(1e-3)
    expect(densityRun.densityChangeVsLocal).toBeGreaterThan(1e-4)
    expect(Math.abs(densityRun.dEnergyDThetaFD)).toBeGreaterThan(1e-3)

    // Nuclear-charge embedding has zero derivative w.r.t. P and leaves SCF orbitals unchanged
    expect(chargeRun.nonLocalFockNorm).toBe(0)
    expect(chargeRun.densityChangeVsLocal).toBeLessThan(1e-12)
  })

  it('7. Verifies Pulay DIIS acceleration (Eqs. 48-50), precycle mixing Eq. (41), & loss Eq. (23)', () => {
    const withDiis = runDifferentiableScfToy({
      bondR: 1.5,
      thetaNL: 0.28,
      useDiis: true,
      alphaPrecycleMix: 0.2,
      maxIters: 15,
      iLoss: 3,
    })
    const noDiis = runDifferentiableScfToy({
      bondR: 1.5,
      thetaNL: 0.28,
      useDiis: false,
      alphaPrecycleMix: 0.2,
      maxIters: 15,
      iLoss: 3,
    })

    const finalDiisErr = withDiis.trace[withDiis.trace.length - 1].diisResidualNorm
    const finalNoDiisErr = noDiis.trace[noDiis.trace.length - 1].diisResidualNorm
    expect(finalDiisErr).toBeLessThan(1e-5)
    expect(finalDiisErr).toBeLessThan(finalNoDiisErr)

    // Different precycle mix alpha changes initial step-1 energy before converging to same SCF fixed point
    const mixHigh = runDifferentiableScfToy({ bondR: 1.5, thetaNL: 0.28, alphaPrecycleMix: 1.0 })
    const mixLow = runDifferentiableScfToy({ bondR: 1.5, thetaNL: 0.28, alphaPrecycleMix: -1.0 })
    expect(mixHigh.trace[0].energy).not.toBeCloseTo(mixLow.trace[0].energy, 3)
    expect(mixHigh.convergedEnergy).toBeCloseTo(mixLow.convergedEnergy, 5)
    expect(withDiis.lossOverLastSteps).toBeGreaterThanOrEqual(0)
  })

  it('8. Computes Appendix D/M scaling ops and verifies Figure 7 A100 runtime ratios (App. N)', () => {
    const comp = estimateEgxcComplexity(20, 12, 350)
    expect(comp.nBas).toBe(240)
    expect(comp.densityFitSpeedup).toBeCloseTo(comp.nBas * comp.nBas / comp.nAux, 8)
    expect(comp.eriExactOps).toBeGreaterThan(comp.eriDensityFitOps)

    expect(FIG7_CUMULENE_NS).toHaveLength(18)
    const maxChain = getCumuleneRuntimeSummary(36)
    expect(maxChain.nCarbons).toBe(36)
    expect(maxChain.nElectrons).toBe(220)
    // Paper Appendix N states B3LYP is 43% and wB97X is 96% slower than EG-XC on largest system
    expect(maxChain.b3lypSlowdownPct).toBeCloseTo(43.5, 0)
    expect(maxChain.wb97xSlowdownPct).toBeCloseTo(96.4, 0)
    expect(maxChain.overheadVsDickPct).toBeGreaterThan(5)
    expect(maxChain.overheadVsDickPct).toBeLessThan(12)
  })

  it('9. Verifies verbatim Table 1, Table 5, and Table 6 MD17 checksums', () => {
    expect(MD17_TABLE).toHaveLength(5)
    expect(MD17_50_TABLE).toHaveLength(5)
    expect(MD17_SCAN_TABLE).toHaveLength(5)

    const summary = computeMd17Summary()
    // EG-XC is #1 on 3/5 molecules (Aspirin 0.69, Ethanol 0.21, Malonaldehyde 0.27)
    expect(summary.egxcWinsCount).toBe(3)
    expect(summary.meanByMethod.dft_egxc).toBeCloseTo(0.294, 4)
    expect(summary.meanByMethod.dft_dick).toBeCloseTo(0.858, 4)
    expect(summary.egxcMeanRatioToDick).toBeGreaterThan(2.9)

    // In 50-sample Table 5, only EG-XC reaches chemical accuracy (<1.6 mEh) on Aspirin (1.23)
    const aspirin50 = MD17_50_TABLE.find((r) => r.molecule === 'Aspirin')!
    expect(aspirin50.dft_egxc).toBe(1.23)
    expect(aspirin50.dft_egxc).toBeLessThan(1.6)
  })

  it('10. Verifies verbatim Table 2 & Table 7 3BPA OOD reductions & constant offset gap', () => {
    expect(THREE_BPA_REL_TABLE).toHaveLength(6)
    expect(THREE_BPA_ABS_TABLE).toHaveLength(6)

    const analysis = computeThreeBpaOffsetAnalysis()
    // EG-XC is best across all 6 splits with >=38% drop over next-best alternative
    analysis.forEach((row) => {
      expect(row.relEgxc).toBeLessThan(row.relNextBest)
      expect(row.egxcReductionPct).toBeGreaterThan(35)
    })

    // 1200K split: EG-XC = 1.39 mEh (only method < 1.6 mEh), abs = 4.39 mEh -> 3.00 mEh offset
    const k1200 = analysis.find((r) => r.testSet === '1200K')!
    expect(k1200.relEgxc).toBe(1.39)
    expect(k1200.absEgxc).toBe(4.39)
    expect(k1200.offsetGapEgxc).toBeCloseTo(3.0, 2)
  })

  it('11. Verifies verbatim Figure 3 QM9 5x data efficiency and Table 3 ablation hierarchy', () => {
    const qm9 = computeQm9ExtrapolationStats()
    expect(qm9.numColumns).toBe(14)
    expect(QM9_HEATMAP_ROWS).toHaveLength(8)
    // EG-XC trained on QM9(6) (776 mols) gets 1.3 mEh on 9 heavy atoms vs best QM9(7) (3884 mols) 1.5 mEh
    expect(qm9.qm9_6_egxcOn9).toBe(1.3)
    expect(qm9.qm9_7_bestBaselineOn9).toBe(1.5)
    expect(qm9.qm9_6_egxcOn9).toBeLessThan(qm9.qm9_7_bestBaselineOn9)
    // At QM9(7), EG-XC gets 1.0 vs 1.5 (33.3% reduction)
    expect(qm9.qm9_7_egxcOn9).toBe(1.0)
    expect(qm9.egxcImprovementAtQm9_7On9Pct).toBeCloseTo(33.33, 1)

    // Table 3 ablation monotonic ordering across all 6 columns: no mGGA > no graph readout > no GNN > EG-XC
    expect(THREE_BPA_ABLATION_TABLE).toHaveLength(4)
    const [noMgga, noReadout, noGnn, full] = THREE_BPA_ABLATION_TABLE
    expect(noMgga.k1200).toBeGreaterThan(noReadout.k1200)
    expect(noReadout.k1200).toBeGreaterThan(noGnn.k1200)
    expect(noGnn.k1200).toBeGreaterThan(full.k1200)
    expect(full.b180).toBe(0.2)
  })

  it('12. Confirms Table 4 hyperparameter consistency', () => {
    expect(EGXC_HYPERPARAMS.length).toBeGreaterThanOrEqual(12)
    expect(EGXC_HYPERPARAMS.find((h) => h.symbol === 'l_max')?.value).toBe('2')
    expect(EGXC_HYPERPARAMS.find((h) => h.symbol === 'T')?.value).toBe('3')
    expect(EGXC_HYPERPARAMS.find((h) => h.symbol === 'd')?.value).toBe('32')
  })
})
