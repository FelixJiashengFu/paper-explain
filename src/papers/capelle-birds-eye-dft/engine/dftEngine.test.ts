import { describe, expect, it } from 'vitest'
import {
  analyzeArgonTable1,
  computeMeshComplexity,
  evaluateBandGapAnatomy,
  evaluateCoordinateScaling,
  evaluateHegPoint,
  evaluateKatoCuspAt,
  evaluateOneElectronSie,
  evaluateSpinScaling,
  hegExchangeDensity,
  hegExchangePotential,
  pz81CorrelationPerElectron,
  pz81CorrelationPotential,
  solve1DKohnShamScf,
} from './dftEngine'

describe("Capelle Bird's-Eye View of DFT Verification Engine", () => {
  it('reproduces Footnote 6 mesh compression ratio (~10^35 vs density, ~10^34 vs orbitals at N=10, M=20)', () => {
    const res = computeMeshComplexity(10, 20)
    expect(res.psiLog10).toBeCloseTo(30 * Math.log10(20), 10)
    expect(res.densityLog10).toBeCloseTo(3 * Math.log10(20), 10)
    expect(Math.pow(10, res.ratioPsiToDensityLog10)).toBeGreaterThan(1.34e35)
    expect(Math.pow(10, res.ratioPsiToDensityLog10)).toBeLessThan(1.35e35)
    expect(Math.pow(10, res.ratioPsiToOrbitalsLog10)).toBeGreaterThan(1.34e34)
    expect(Math.pow(10, res.ratioPsiToOrbitalsLog10)).toBeLessThan(1.35e34)
  })

  it('verifies Kato cusp Eq. (19): STO preserves Z exactly while GTO & STO-3G vanish at r -> 0', () => {
    for (const Z of [1, 6, 18]) {
      const nearNucleus = evaluateKatoCuspAt(Z, 1e-5)
      expect(nearNucleus.zKatoSto).toBeCloseTo(Z, 10)
      expect(nearNucleus.zKatoGto).toBeLessThan(0.01)
      expect(nearNucleus.zKatoSto3g).toBeLessThan(0.05)

      const atOrigin = evaluateKatoCuspAt(Z, 0)
      expect(atOrigin.zKatoGto).toBe(0)
      expect(atOrigin.zKatoSto3g).toBe(0)
    }
  })

  it('satisfies HEG exchange scaling v_x = (4/3) e_x/n, PZ81 continuity at rs=1, and Lieb-Oxford Eq. (64)', () => {
    for (const rs of [0.1, 0.5, 1.5, 2.0, 6.0, 20.0, 80.0]) {
      const pt = evaluateHegPoint(rs, 0)
      const epsX = pt.exHom / pt.density
      expect(pt.vxLda / epsX).toBeCloseTo(4 / 3, 10)
      expect(pt.liebOxfordSatisfied).toBe(true)
      expect(pt.liebOxfordLocalRatio).toBeLessThan(1.68)

      // Numerical check of v_c = d(n * eps_c)/dn
      const dn = pt.density * 1e-5
      const nPlus = pt.density + dn
      const nMinus = pt.density - dn
      const rsPlus = Math.pow(3 / (4 * Math.PI * nPlus), 1 / 3)
      const rsMinus = Math.pow(3 / (4 * Math.PI * nMinus), 1 / 3)
      const ecPlus = nPlus * pz81CorrelationPerElectron(rsPlus, false)
      const ecMinus = nMinus * pz81CorrelationPerElectron(rsMinus, false)
      const numericVc = (ecPlus - ecMinus) / (2 * dn)
      expect(pt.vcLda).toBeCloseTo(numericVc, 5)
    }

    // Continuity across rs = 1 piecewise boundary
    expect(pz81CorrelationPerElectron(1 - 1e-8, false)).toBeCloseTo(
      pz81CorrelationPerElectron(1 + 1e-8, false),
      4,
    )
    expect(pz81CorrelationPotential(1 - 1e-8, true)).toBeCloseTo(
      pz81CorrelationPotential(1 + 1e-8, true),
      3,
    )
    expect(hegExchangePotential(1) / (hegExchangeDensity(1) / 1)).toBeCloseTo(4 / 3, 10)
  })

  it('verifies Levy-Perdew coordinate scaling Eqs. (59)-(61) and Lieb-Oxford bound Eq. (64)', () => {
    const compress = evaluateCoordinateScaling(2.0, 1.0, 2)
    expect(compress.exScaled).toBeCloseTo(compress.lambdaTimesEx, 10)
    expect(compress.ecScaled).toBeGreaterThan(compress.lambdaTimesEc)
    expect(compress.ecScalingRelationHolds).toBe(true)
    expect(compress.liebOxfordSatisfied).toBe(true)

    const expand = evaluateCoordinateScaling(0.5, 1.0, 2)
    expect(expand.exScaled).toBeCloseTo(expand.lambdaTimesEx, 10)
    expect(expand.ecScaled).toBeLessThan(expand.lambdaTimesEc)
    expect(expand.ecScalingRelationHolds).toBe(true)
    expect(expand.liebOxfordSatisfied).toBe(true)
  })

  it('verifies 1-electron limit Eqs. (62)-(63) and proves Eq. (90) PZ-SIC printed sign erratum', () => {
    const sie = evaluateOneElectronSie(1.0)
    expect(sie.uHartreeExact).toBeCloseTo(5 / 16, 12)
    expect(sie.exExact).toBeCloseTo(-5 / 16, 12)
    // LSDA fails one-electron self-interaction cancellation
    expect(Math.abs(sie.residualSieLsda)).toBeGreaterThan(0.01)
    // Corrected PZ-SIC (+) cancels self-interaction identically
    expect(sie.excPzSicCorrected).toBeCloseTo(-sie.uHartreeExact, 12)
    expect(sie.residualSiePzSicCorrected).toBeCloseTo(0, 12)
    // Printed minus sign in Eq. (90) fails cancellation
    expect(Math.abs(sie.residualSiePrintedTypoEq90)).toBeGreaterThan(0.4)
  })

  it('verifies exact spin-scaling Eq. (99) interpolation factor at unpolarized & fully polarized limits', () => {
    const unpol = evaluateSpinScaling(0)
    expect(unpol.exchangeFactor).toBeCloseTo(1, 12)
    expect(unpol.vbhInterpolation).toBeCloseTo(0, 12)

    const fullPol = evaluateSpinScaling(1)
    expect(fullPol.exchangeFactor).toBeCloseTo(Math.pow(2, 1 / 3), 12)
    expect(fullPol.vbhInterpolation).toBeCloseTo(1, 12)
  })

  it('converges 1D Kohn-Sham SCF and satisfies Eq. (55) = Eq. (73) double-counting identity', () => {
    // Noninteracting case: E0 must equal sum of occupied eigenvalues
    const freeRes = solve1DKohnShamScf({
      electrons: 2,
      interactionGamma: 0,
      xcScale: 1,
      mixingBeta: 0.5,
      potentialType: 'harmonic',
    })
    expect(freeRes.converged).toBe(true)
    expect(freeRes.totalElectrons).toBeCloseTo(2, 10)
    expect(freeRes.energyEq55).toBeCloseTo(freeRes.sumEigenvalues, 9)
    expect(freeRes.doubleCountingDiscrepancy).toBeLessThan(1e-9)

    // Interacting soft-Coulomb cases (N=2 and N=4)
    for (const electrons of [2, 4]) {
      const scf = solve1DKohnShamScf({
        electrons,
        interactionGamma: 0.8,
        xcScale: 1.0,
        mixingBeta: 0.35,
        potentialType: 'soft-coulomb',
      })
      expect(scf.converged).toBe(true)
      expect(scf.totalElectrons).toBeCloseTo(electrons, 8)
      expect(scf.doubleCountingDiscrepancy).toBeLessThan(1e-7)
      expect(Math.abs(scf.energyEq55 - scf.sumEigenvalues)).toBeGreaterThan(0.1)
    }
  })

  it('reproduces Fig. 2 and Eq. (67) fundamental gap identity Delta = Delta_KS + Delta_xc = I - A', () => {
    const exactGap = evaluateBandGapAnatomy({
      ionizationEnergy: 5.4,
      ksAffinity: 4.3,
      deltaXc: 1.2,
    })
    expect(exactGap.deltaKs).toBeCloseTo(1.1, 10)
    expect(exactGap.electronAffinity).toBeCloseTo(3.1, 10)
    expect(exactGap.fundamentalGap).toBeCloseTo(exactGap.ionizationEnergy - exactGap.electronAffinity, 10)
    expect(exactGap.fundamentalGap).toBeCloseTo(2.3, 10)

    const ldaGap = evaluateBandGapAnatomy({
      ionizationEnergy: 5.4,
      ksAffinity: 4.3,
      deltaXc: 0,
    })
    expect(ldaGap.electronAffinity).toBeCloseTo(ldaGap.ksAffinity, 10)
    expect(ldaGap.fundamentalGap).toBeCloseTo(ldaGap.deltaKs, 10)
  })

  it('reproduces Table 1 Argon (Z=18) energies and unit conversions verbatim', () => {
    const au = analyzeArgonTable1('a.u.')
    expect(au.rows).toHaveLength(11)
    const tf = au.rows.find((r) => r.id === 'tf')!
    const hf = au.rows.find((r) => r.id === 'hf')!
    const oep = au.rows.find((r) => r.id === 'oep-x')!
    const b88lyp = au.rows.find((r) => r.id === 'gga-b88lyp')!
    const expt = au.rows.find((r) => r.id === 'experiment')!

    expect(tf.negEnergyHa).toBe(625.7)
    expect(hf.negEnergyHa).toBe(526.818)
    expect(oep.negEnergyHa).toBe(526.812)
    expect(b88lyp.negEnergyHa).toBe(527.551)
    expect(expt.negEnergyHa).toBe(527.6)
    expect(b88lyp.errorHa).toBeCloseTo(0.049, 6)

    const ev = analyzeArgonTable1('eV')
    const evB88 = ev.rows.find((r) => r.id === 'gga-b88lyp')!
    expect(evB88.errorConverted).toBeCloseTo(0.049 * 27.21, 6)
    expect(evB88.withinChemicalAccuracy).toBe(false) // 0.049 * 627.5 ≈ 30.7 kcal/mol > 1 kcal/mol
  })
})
