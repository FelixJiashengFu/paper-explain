import { describe, expect, it } from 'vitest'
import {
  CIDER_HYPERPARAMS_TABLE,
  FIG8A_WALL_TIMES,
  GMTKN55_ALL_55_SUBSETS,
  GMTKN55_BENCHMARK_SUMMARY,
  PRECISION_SUMMARY,
  TABLE_III_BANDGAPS_255,
  TABLE_IV_BANDGAPS_17,
  TABLE_IV_SUMMARY,
  TABLE_I_MODEL_ABLATION,
  TABLE_S13_SI_DEFECTS,
  TABLE_V_VACANCIES,
} from '../data/ciderData'
import {
  BECKE_GAMMA,
  DIRAC_LDA_PREFACTOR,
  NL_MGGA_DTR_CONSTANTS,
  buildEvenTemperedGrid,
  computeDatabaseNoiseWeight,
  computeFeatureExponentConstants,
  computeIsoOrbitalAlpha,
  computeNonlocalFeatures3D,
  computeReducedGradientS,
  diracLdaExchangeDensity,
  evaluateAdditiveKernel,
  evaluateAuxiliaryKernelExpansion,
  evaluateToySurrogateFx,
  evaluateTwoCenterDensity,
  evaluateUegNonlocalFeature,
  exponentNLGGA,
  exponentNLMGGA,
  projectAuxGaussianBasis,
  spinScaledExchangeEnergy,
  surrogateHybridEnergy,
  transformFeatureVector,
} from './ciderEngine'

describe('CIDER23X Physics & Sparse GP Verification Engine', () => {
  it('enforces Eq. (1) spin-scaling relation and Eq. (5) Dirac LDA exchange density', () => {
    const nTotal = 0.6
    const ldaUnpol = diracLdaExchangeDensity(nTotal)
    expect(ldaUnpol).toBeCloseTo(DIRAC_LDA_PREFACTOR * Math.pow(nTotal, 4 / 3), 12)

    // For non-spin-polarized nUp = nDown = nTotal / 2, Eq. (1) recovers Ex[nTotal] identically
    const spinZeroPol = spinScaledExchangeEnergy(nTotal / 2, nTotal / 2, diracLdaExchangeDensity)
    expect(spinZeroPol).toBeCloseTo(ldaUnpol, 12)

    // For fully spin-polarized nUp = nTotal, nDown = 0: E_x[n, 0] = 0.5 * E_x[2n] = 2^(1/3) * E_x[n]
    const fullyPol = spinScaledExchangeEnergy(nTotal, 0, diracLdaExchangeDensity)
    expect(fullyPol / ldaUnpol).toBeCloseTo(Math.cbrt(2), 12)
  })

  it('proves alpha === 0 on 1-electron densities while nonlocal features G_i remain sensitive to delocalization', () => {
    const atomSpec = { zeta: 0.9, separationBohr: 0, lambda: 1.0 }
    const dimerSpec = { zeta: 0.9, separationBohr: 1.8, lambda: 1.0 }

    const atomProbe = evaluateTwoCenterDensity(0.4, 0, 0.25, atomSpec)
    const dimerProbe = evaluateTwoCenterDensity(0.4, 0, 0.25, dimerSpec)
    expect(atomProbe.alpha).toBeCloseTo(0, 12)
    expect(dimerProbe.alpha).toBeCloseTo(0, 12)

    // At the midpoint of the dimer vs atom, nonlocal convolution G_i distinguishes proton geometry even at alpha=0
    const atomNL = computeNonlocalFeatures3D(0.35, 0.0, atomSpec, NL_MGGA_DTR_CONSTANTS, true)
    const dimerNL = computeNonlocalFeatures3D(0.35, 0.0, dimerSpec, NL_MGGA_DTR_CONSTANTS, true)
    expect(Math.abs(atomNL.G[0] - dimerNL.G[0])).toBeGreaterThan(0.05)
    expect(Math.abs(atomNL.G[1] - dimerNL.G[1])).toBeGreaterThan(0.05)
  })

  it('computes Appendix A8 S1 & S2 exponent schemes (Eqs. A9-A12) matching paper approximations', () => {
    const s1 = computeFeatureExponentConstants('S1', 1, 1)
    expect(s1.B2).toBe(1)
    expect(s1.B1).toBe(0.5)
    expect(s1.B3).toBe(2)
    expect(s1.B0).toBe(1)
    expect(s1.C2).toBeCloseTo(0.1814, 3) // paper Eq. (A9) states ~0.18 A
    expect(s1.C1).toBeCloseTo(0.5 * s1.C2, 12)
    expect(s1.C3).toBeCloseTo(2 * s1.C2, 12)
    expect(s1.C0).toBeCloseTo(s1.C2, 12)

    const s2 = computeFeatureExponentConstants('S2', 2, 0.5)
    expect(s2.B2).toBeCloseTo(0.3628 * 2, 2) // paper Eq. (A10) states ~0.36 A
    expect(s2.C2).toBeCloseTo(s2.B2, 12)
    expect(s2.B0).toBeCloseTo((0.5 / 2) * s2.B2, 12)
  })

  it('verifies quadratic uniform scaling Eq. (17) for NL-GGA (Eq. 20) and NL-MGGA (Eq. 22) exponents', () => {
    const lambda = 1.65
    const baseSpec = { zeta: 0.85, separationBohr: 1.2, lambda: 1.0, tauPerturbationFactor: 0.35 }
    const scaledSpec = { ...baseSpec, lambda }

    const ptUnscaled = evaluateTwoCenterDensity(0.3 * lambda, 0.2 * lambda, -0.4 * lambda, baseSpec)
    const ptScaled = evaluateTwoCenterDensity(0.3, 0.2, -0.4, scaledSpec)

    // Scale-invariant s and alpha obey x[n_lambda](r) = x[n](lambda r)
    expect(ptScaled.s).toBeCloseTo(ptUnscaled.s, 11)
    expect(ptScaled.alpha).toBeCloseTo(ptUnscaled.alpha, 11)

    // Exponents obey a[n_lambda](r) = lambda^2 a[n](lambda r)
    const aGgaUnscaled = exponentNLGGA(ptUnscaled.n, ptUnscaled.gradNorm, NL_MGGA_DTR_CONSTANTS.B0, NL_MGGA_DTR_CONSTANTS.C0)
    const aGgaScaled = exponentNLGGA(ptScaled.n, ptScaled.gradNorm, NL_MGGA_DTR_CONSTANTS.B0, NL_MGGA_DTR_CONSTANTS.C0)
    expect(aGgaScaled).toBeCloseTo(lambda * lambda * aGgaUnscaled, 10)

    const aMggaUnscaled = exponentNLMGGA(ptUnscaled.n, ptUnscaled.tau, NL_MGGA_DTR_CONSTANTS.B0, NL_MGGA_DTR_CONSTANTS.C0)
    const aMggaScaled = exponentNLMGGA(ptScaled.n, ptScaled.tau, NL_MGGA_DTR_CONSTANTS.B0, NL_MGGA_DTR_CONSTANTS.C0)
    expect(aMggaScaled).toBeCloseTo(lambda * lambda * aMggaUnscaled, 10)
  })

  it('verifies 3D nonlocal integral G_i satisfies uniform scaling Eq. (8) across lambda and geometries', () => {
    const lam = 1.75
    const spec1 = { zeta: 0.8, separationBohr: 1.4, lambda: 1.0, tauPerturbationFactor: 0.25 }
    const specLam = { ...spec1, lambda: lam }

    const r1Unscaled = [0.25 * lam, 0.35 * lam] as const
    const r1Scaled = [0.25, 0.35] as const

    const resUnscaled = computeNonlocalFeatures3D(r1Unscaled[0], r1Unscaled[1], spec1, NL_MGGA_DTR_CONSTANTS, true)
    const resScaled = computeNonlocalFeatures3D(r1Scaled[0], r1Scaled[1], specLam, NL_MGGA_DTR_CONSTANTS, true)

    for (let i = 0; i < 3; i += 1) {
      expect(resScaled.G[i]).toBeCloseTo(resUnscaled.G[i], 3)
    }
    for (let i = 0; i < 5; i += 1) {
      expect(resScaled.features[i]).toBeCloseTo(resUnscaled.features[i], 3)
    }
  })

  it('audits Eq. (18) UEG limit: consistent (B_i+B_0)^(3/2) gives G_i=2 and x=0, while verbatim ((B_i+B_0)/2)^(3/2) gives 1/sqrt(2)', () => {
    const ueg1 = evaluateUegNonlocalFeature(NL_MGGA_DTR_CONSTANTS.B0, NL_MGGA_DTR_CONSTANTS.B1, 0.3)
    const ueg2 = evaluateUegNonlocalFeature(NL_MGGA_DTR_CONSTANTS.B0, NL_MGGA_DTR_CONSTANTS.B3, 1.4)

    expect(ueg1.gConsistentUEG).toBeCloseTo(2.0, 12)
    expect(ueg2.gConsistentUEG).toBeCloseTo(2.0, 12)
    expect(ueg1.gVerbatimPrinted).toBeCloseTo(Math.SQRT1_2, 12)
    expect(ueg1.gConsistentUEG / ueg1.gVerbatimPrinted).toBeCloseTo(Math.pow(2, 1.5), 12)

    const xUeg = transformFeatureVector('NL-MGGA', 0, 1, [2, 2, 2])
    expect(xUeg).toEqual([0, 0, 0, 0, 0])

    // Check Becke gamma = 0.243 in x1
    const sSample = computeReducedGradientS(0.5, 0.4)
    const alphaSample = computeIsoOrbitalAlpha(0.5, 0.4, 0.25)
    const xVec = transformFeatureVector('NL-MGGA', sSample, alphaSample, [1.5, 2.0, 3.0])
    expect(xVec[0]).toBeCloseTo((BECKE_GAMMA * sSample * sSample) / (1 + BECKE_GAMMA * sSample * sSample), 12)
    expect(xVec[1]).toBeCloseTo(2 / (1 + alphaSample * alphaSample) - 1, 12)
    expect(xVec[2]).toBeLessThan(0)
    expect(xVec[3]).toBe(0)
    expect(xVec[4]).toBeGreaterThan(0)
  })

  it('evaluates Eqs. (56)-(60) additive GP kernels and enforces noiseless UEG limit F_x(0) = 1', () => {
    const xA = [0.22, -0.3, 0.14, -0.08, 0.19]
    const xB = [0.41, 0.15, -0.12, 0.25, -0.04]
    const ls = [0.3, 0.4, 0.35, 0.35, 0.35]
    const sigmaCov = 0.25

    // Self-kernel equals sigmaCov * number of additive pairwise terms
    expect(evaluateAdditiveKernel('SL-GGA', xA, xA, sigmaCov, ls)).toBeCloseTo(sigmaCov, 12)
    expect(evaluateAdditiveKernel('SL-MGGA', xA, xA, sigmaCov, ls)).toBeCloseTo(sigmaCov, 12)
    expect(evaluateAdditiveKernel('NL-GGA', xA, xA, sigmaCov, ls)).toBeCloseTo(3 * sigmaCov, 12) // C(3,2) = 3
    expect(evaluateAdditiveKernel('NL-MGGA', xA, xA, sigmaCov, ls)).toBeCloseTo(6 * sigmaCov, 12) // C(4,2) = 6

    // Symmetry k(xA, xB) === k(xB, xA)
    expect(evaluateAdditiveKernel('NL-MGGA', xA, xB, sigmaCov, ls)).toBeCloseTo(
      evaluateAdditiveKernel('NL-MGGA', xB, xA, sigmaCov, ls),
      12,
    )

    // UEG limit F_x(0) = 1
    const uegEval = evaluateToySurrogateFx('NL-MGGA', [0, 0, 0, 0, 0], 1.0, 0.1)
    expect(uegEval.deltaFx).toBeCloseTo(0, 12)
    expect(uegEval.totalFx).toBeCloseTo(1.0, 12)
  })

  it('verifies Eqs. (61)-(65) even-tempered auxiliary Gaussian projection & convergence as lambda -> 1', () => {
    const qGrid = buildEvenTemperedGrid(0.1, 1.6, 50)
    expect(qGrid[0]).toBeCloseTo(0.1, 12)
    expect(qGrid[1]).toBeCloseTo(0.16, 12)

    // Exact interpolation condition p_alpha^a(q_alpha') = delta_{alpha, alpha'}
    const pAtNode = projectAuxGaussianBasis(qGrid[3], qGrid)
    for (let i = 0; i < qGrid.length; i += 1) {
      expect(pAtNode[i]).toBeCloseTo(i === 3 ? 1 : 0, 5)
    }

    // Kernel reconstruction error decreases cleanly as lambda tightens: 2.6 -> 1.8 -> 1.6
    const coarse = evaluateAuxiliaryKernelExpansion(2.4, 1.7, 2.6, 0.05, 300)
    const gpawLike = evaluateAuxiliaryKernelExpansion(2.4, 1.7, 1.8, 0.05, 300)
    const pyscfLike = evaluateAuxiliaryKernelExpansion(2.4, 1.7, 1.6, 0.05, 300)

    expect(gpawLike.maxAbsError).toBeLessThan(coarse.maxAbsError)
    expect(pyscfLike.maxAbsError).toBeLessThan(gpawLike.maxAbsError)
    expect(pyscfLike.maxAbsError).toBeLessThan(1e-3)
  })

  it('verifies Eqs. (A6)-(A8) database noise weighting and Eqs. (101)-(105) surrogate hybrid mixing', () => {
    const w411 = computeDatabaseNoiseWeight(3.0, 3.0, 0.03)
    expect(w411.sigmaTilde).toBeCloseTo(0.03, 12)
    expect(w411.sigmaDb).toBeCloseTo(0.03, 12)

    const nci = computeDatabaseNoiseWeight(0.3, 3.0, 0.03)
    expect(nci.sigmaTilde).toBeCloseTo(0.003, 12)
    expect(nci.sigmaDb).toBeLessThan(w411.sigmaDb)

    const pbe0Hybrid = surrogateHybridEnergy('PBE0', 0.25, -100, -104, -5)
    expect(pbe0Hybrid).toBeCloseTo(-106, 12)

    const pw6b95Hybrid = surrogateHybridEnergy('PW6B95', 0.25, 0, -100, -77)
    expect(pw6b95Hybrid).toBeCloseTo(-105, 12)
  })

  it('matches Table I, Table II, Table III, Table V, Table S7, and Fig. 8a wall-time ratios', () => {
    expect(TABLE_I_MODEL_ABLATION).toHaveLength(4)
    expect(TABLE_I_MODEL_ABLATION.find((r) => r.model === 'NL-MGGA')?.mad1e).toBe(1.1)
    expect(TABLE_I_MODEL_ABLATION.find((r) => r.model === 'SL-MGGA')?.mad1e).toBe(4.8)

    expect(CIDER_HYPERPARAMS_TABLE).toHaveLength(6)
    expect(TABLE_III_BANDGAPS_255.find((r) => r.metric === 'MAE (eV)')?.NL_MGGA_DTR_025).toBe(0.71)
    expect(TABLE_III_BANDGAPS_255.find((r) => r.metric === 'MAE (eV)')?.NL_MGGA_DTR_035).toBe(0.58)

    // Fig. 8a wall-time speedup: 897 / 137 = 6.547x (~6.5x stated in text p. 18)
    const nlMggaDtrTime = FIG8A_WALL_TIMES.find((r) => r.functional === 'NL-MGGA-DTR')?.wallTimeSec ?? 0
    const qePbe0Time = FIG8A_WALL_TIMES.find((r) => r.functional === 'PBE0 (QE ACE)')?.wallTimeSec ?? 0
    expect(qePbe0Time / nlMggaDtrTime).toBeCloseTo(6.547, 2)

    // Table V vacancy formation energy deviations vs PBE0 (text p. 19: 0.18 eV C, 0.23 eV Si)
    const dtrVac = TABLE_V_VACANCIES.find((r) => r.functional === 'PBE0/NL-MGGA-DTR')!
    const pbe0Vac = TABLE_V_VACANCIES.find((r) => r.functional === 'PBE0 (VASP)')!
    expect(pbe0Vac.diamondC - dtrVac.diamondC).toBeCloseTo(0.18, 2)
    expect(pbe0Vac.siliconSi - dtrVac.siliconSi).toBeCloseTo(0.23, 2)

    expect(TABLE_S13_SI_DEFECTS).toHaveLength(13)
    expect(PRECISION_SUMMARY.auxVsNumerical.madAllEv).toBe(0.0006)
  })

  it('checksums all 17 rows of Table IV band gaps against printed ME, MAE, RMSE, and MARE', () => {
    expect(TABLE_IV_BANDGAPS_17).toHaveLength(17)
    const keys = ['PBE', 'r2SCAN', 'CIDER', 'HSE06'] as const
    for (const key of keys) {
      const n = TABLE_IV_BANDGAPS_17.length
      let sumErr = 0
      let sumAbs = 0
      let sumSq = 0
      let sumRel = 0
      for (const row of TABLE_IV_BANDGAPS_17) {
        const diff = row[key] - row.Expt
        sumErr += diff
        sumAbs += Math.abs(diff)
        sumSq += diff * diff
        sumRel += Math.abs(diff) / row.Expt
      }
      expect(sumErr / n).toBeCloseTo(TABLE_IV_SUMMARY.ME[key], 1)
      expect(sumAbs / n).toBeCloseTo(TABLE_IV_SUMMARY.MAE[key], 1)
      expect(Math.sqrt(sumSq / n)).toBeCloseTo(TABLE_IV_SUMMARY.RMSE[key], 1)
      expect(sumRel / n).toBeCloseTo(TABLE_IV_SUMMARY.MARE[key], 1)
    }
  })

  it('checksums all 55 GMTKN55 subsets in Section S1 against printed MOM-all values', () => {
    expect(GMTKN55_ALL_55_SUBSETS).toHaveLength(55)
    const counts = GMTKN55_ALL_55_SUBSETS.reduce<Record<string, number>>((acc, r) => {
      acc[r.category] = (acc[r.category] ?? 0) + 1
      return acc
    }, {})
    expect(counts).toEqual({
      small: 18,
      big: 9,
      barrier: 7,
      'inter-nci': 12,
      'intra-nci': 9,
    })

    const colPairs = [
      ['PBE', 'PBE'],
      ['r2SCAN', 'r2SCAN'],
      ['B97M_V', 'B97M_V'],
      ['PBE0', 'PBE0'],
      ['PW6B95', 'PW6B95'],
      ['wB97X_V', 'wB97X_V'],
      ['wB97M_V', 'wB97M_V'],
      ['PBE0_SL_MGGA', 'PBE0_SL_MGGA'],
      ['PBE0_NL_MGGA', 'PBE0_NL_MGGA'],
      ['PBE0_NL_MGGA_DTR', 'PBE0_NL_MGGA_DTR'],
      ['PW6B95_NL_MGGA_DTR', 'PW6B95_NL_MGGA_DTR'],
    ] as const

    for (const [subsetKey, summaryKey] of colPairs) {
      const meanOfMeans =
        GMTKN55_ALL_55_SUBSETS.reduce((acc, row) => acc + row[subsetKey], 0) / 55
      const expectedMom = GMTKN55_BENCHMARK_SUMMARY.find((s) => s.key === summaryKey)!.momAll
      expect(meanOfMeans).toBeCloseTo(expectedMom, 1)
    }
  })
})
