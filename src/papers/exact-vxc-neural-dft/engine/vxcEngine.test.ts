import { describe, expect, it } from 'vitest'
import {
  BENCHMARK_SUMMARY_BARS,
  MODEL_SPECS,
  TABLE1_MEAN_FIELD_ERRORS,
  TABLE1_PRINTED_MAE,
} from '../data/vxcData'
import {
  computeBenchmarkReductions,
  computeTable1Maes,
  enhancementFactorFromExc,
  evaluateHydrogenInverseDft,
  exchangeSpinScalingPhi,
  mlpParameterCount,
  neuralXcEnergyDensity,
  pbeEnergyDensity,
  pbeExchangeEnhancement,
  pw92EnergyDensity,
  reducedDensityGradientS,
  relativeSpinPolarization,
  runIntegrabilityAndFunctionalDerivAudit,
  spinPolarizedUegExchange,
  totalEnergyFromAtomization,
  uegEnvelopeAndSlope,
  uegExchangeEnergyDensity,
} from './vxcEngine'

describe('Exact v_xc Neural DFT (arXiv:2409.06498) Engine', () => {
  it('verifies spin-polarized UEG exchange identity and spin-swap symmetry (p. 7)', () => {
    const rhoUp = 0.73
    const rhoDown = 0.27
    const rho = rhoUp + rhoDown
    const xi = relativeSpinPolarization(rhoUp, rhoDown)

    expect(xi).toBeCloseTo(0.46, 12)
    expect(exchangeSpinScalingPhi(0)).toBeCloseTo(1.0, 12)
    expect(exchangeSpinScalingPhi(1)).toBeCloseTo(Math.cbrt(2), 12)
    expect(exchangeSpinScalingPhi(xi)).toBeCloseTo(exchangeSpinScalingPhi(-xi), 12)

    const directDirac =
      -(3 / 4) * Math.cbrt(6 / Math.PI) * (Math.pow(rhoUp, 4 / 3) + Math.pow(rhoDown, 4 / 3))
    expect(spinPolarizedUegExchange(rhoUp, rhoDown)).toBeCloseTo(directDirac, 12)
    expect(uegExchangeEnergyDensity(rho) * exchangeSpinScalingPhi(xi)).toBeCloseTo(directDirac, 12)

    const gradNorm = 0.5
    const expectedS = gradNorm / (2 * Math.cbrt(3 * Math.PI * Math.PI) * Math.pow(rho, 4 / 3))
    expect(reducedDensityGradientS(rho, gradNorm)).toBeCloseTo(expectedS, 12)
  })

  it('matches PW92 enhancement factor F_xc monotonicity and Fig. 2 magnitudes across rho in [0.01, 100]', () => {
    for (const xi of [0, 1]) {
      const fLow = enhancementFactorFromExc(pw92EnergyDensity(0.005 * (1 + xi), 0.005 * (1 - xi)), 0.01)
      const fMid = enhancementFactorFromExc(pw92EnergyDensity(0.5 * (1 + xi), 0.5 * (1 - xi)), 1.0)
      const fHigh = enhancementFactorFromExc(pw92EnergyDensity(50 * (1 + xi), 50 * (1 - xi)), 100)

      expect(fLow).toBeGreaterThan(fMid)
      expect(fMid).toBeGreaterThan(fHigh)
      expect(fHigh).toBeGreaterThan(1.0)
    }

    // Check against Fig. 2 dashed curves (PW92 at xi = 0 and xi = 1)
    const fUnpolMid = enhancementFactorFromExc(pw92EnergyDensity(0.5, 0.5), 1.0)
    const fPolMid = enhancementFactorFromExc(pw92EnergyDensity(1.0, 0.0), 1.0)
    expect(fUnpolMid).toBeGreaterThan(1.07)
    expect(fUnpolMid).toBeLessThan(1.11)
    expect(fPolMid).toBeGreaterThan(1.29)
    expect(fPolMid).toBeLessThan(1.34)
  })

  it('matches PBE enhancement factor bounds and Fig. 3 endpoint behavior for xi = 0 and xi = 1', () => {
    expect(pbeExchangeEnhancement(0)).toBe(1)
    expect(pbeExchangeEnhancement(100)).toBeLessThan(1 + 0.804)

    // Fig. 3 left (xi = 0, rho = 0.01, 1, 100): at s = 3.5 curves cluster near ~1.61-1.62
    for (const rho of [0.01, 1, 100]) {
      const f0 = enhancementFactorFromExc(pbeEnergyDensity(rho, 0, 0), rho)
      const f35 = enhancementFactorFromExc(pbeEnergyDensity(rho, 0, 3.5), rho)
      expect(f35).toBeGreaterThan(f0)
      expect(f35).toBeGreaterThan(1.58)
      expect(f35).toBeLessThan(1.66)
    }

    // Fig. 3 right (xi = 1, rho = 0.01, 1, 100): at s = 3.5 curves cluster near ~1.94-1.95
    for (const rho of [0.01, 1, 100]) {
      const f35Pol = enhancementFactorFromExc(pbeEnergyDensity(rho, 1, 3.5), rho)
      expect(f35Pol).toBeGreaterThan(1.91)
      expect(f35Pol).toBeLessThan(1.98)
    }
  })

  it('enforces exact UEG limit and vanishing s -> 0^+ slope via tanh(s^1.5) in NNGGA-UEG (Eqs. 5, 6, 8)', () => {
    const rho = 1.0
    const xi = 0.25
    const gProbe = 0.14

    expect(neuralXcEnergyDensity('NNLDA', rho, xi, 0, 0)).toBeCloseTo(
      pw92EnergyDensity(0.5 * rho * (1 + xi), 0.5 * rho * (1 - xi)),
      12,
    )
    expect(neuralXcEnergyDensity('NNGGA', rho, xi, 1.2, 0)).toBeCloseTo(
      pbeEnergyDensity(rho, xi, 1.2),
      12,
    )

    // At s = 0, NNGGA shifts away from PBE whereas NNGGA-UEG coincides identically with PBE
    const ePbe0 = pbeEnergyDensity(rho, xi, 0)
    const eNnGga0 = neuralXcEnergyDensity('NNGGA', rho, xi, 0, gProbe)
    const eNnGgaUeg0 = neuralXcEnergyDensity('NNGGA-UEG', rho, xi, 0, gProbe)
    expect(Math.abs(eNnGga0 - ePbe0)).toBeGreaterThan(0.05)
    expect(eNnGgaUeg0).toBeCloseTo(ePbe0, 12)

    // Verify Eq. (8) envelope value and s -> 0^+ derivative vanish simultaneously
    const env0 = uegEnvelopeAndSlope(0)
    const envTiny = uegEnvelopeAndSlope(1e-6)
    expect(env0.value).toBe(0)
    expect(env0.dValueDs).toBe(0)
    expect(envTiny.value).toBeLessThan(1e-8)
    expect(envTiny.dValueDs).toBeLessThan(2e-3)

    // At large s, tanh(s^1.5) approaches 1 so NNGGA-UEG tracks NNGGA smoothly
    expect(uegEnvelopeAndSlope(3.0).value).toBeGreaterThan(0.999)
  })

  it('verifies exact 1-electron H-atom inverse DFT identity (Eqs. 1-4) and -1/r far-field asymptotics', () => {
    const hSummary = evaluateHydrogenInverseDft(1.0, 0.08)

    expect(hSummary.electronCount).toBeCloseTo(1.0, 3)
    expect(hSummary.kineticTs).toBeCloseTo(0.5, 3)
    expect(hSummary.externalEnergy).toBeCloseTo(-1.0, 2)
    expect(hSummary.hartreeEnergy).toBeCloseTo(0.3125, 3)
    expect(hSummary.exactExcFromEq4).toBeCloseTo(-0.3125, 2)
    expect(hSummary.ksDensityL2ResidualExact).toBe(0)

    // Check far-field asymptotics at r ~ 9-10 Bohr: exact v_xc decays as -1/r, while PW92 decays exponentially
    const farPt = hSummary.radialProfile[hSummary.radialProfile.length - 1]
    expect(farPt.r).toBeGreaterThan(9.0)
    expect(farPt.vExact).toBeCloseTo(-1 / farPt.r, 5)
    expect(Math.abs(farPt.vPw92)).toBeLessThan(0.02 * Math.abs(farPt.vExact))
  })

  it('evaluates Eq. (7) composite energy + density-weighted potential loss consistently', () => {
    const l1 = evaluateHydrogenInverseDft(0.5, 0.0)
    const l2 = evaluateHydrogenInverseDft(2.0, 0.0)

    // Energy loss scales linearly with c while potential loss is invariant to c
    expect(l1.eq7PotentialTermNnGga).toBeCloseTo(l2.eq7PotentialTermNnGga, 12)
    expect(l2.eq7EnergyTermNnGga / l1.eq7EnergyTermNnGga).toBeCloseTo(4.0, 12)
    expect(l1.eq7LossPw92).toBeGreaterThan(0)
    expect(l1.eq7LossPbe).toBeGreaterThan(0)
    expect(l1.eq7LossPbe).toBeLessThan(l1.eq7LossPw92)
  })

  it('demonstrates path-integral integrability for functional derivatives vs path failure for non-conservative v_xc (p. 2)', () => {
    const integrable = runIntegrabilityAndFunctionalDerivAudit(0.65, 0.25, 0.65, 0.0, 240)
    expect(integrable.isIntegrable).toBe(true)
    expect(integrable.pathDiscrepancy).toBeLessThan(5e-5)

    const nonIntegrable = runIntegrabilityAndFunctionalDerivAudit(0.65, 0.25, 0.65, 2.0, 240)
    expect(nonIntegrable.isIntegrable).toBe(false)
    expect(nonIntegrable.pathDiscrepancy).toBeGreaterThan(0.01)
  })

  it('verifies GGA Euler-Lagrange functional derivative against finite-difference directional derivative', () => {
    const audit = runIntegrabilityAndFunctionalDerivAudit(0.5, 0.2, 0.4, 0, 120)
    expect(audit.eulerLagrangeRhs).toBeLessThan(0)
    expect(audit.functionalDerivResidual).toBeLessThan(1e-4)
  })

  it('verifies Sec. 3 MLP parameter counts (13,281 and 13,361) and p. 10 total energy reconstruction', () => {
    expect(mlpParameterCount(2, [80, 80, 80], 1)).toBe(13281)
    expect(mlpParameterCount(3, [80, 80, 80], 1)).toBe(13361)

    const specMap = new Map(MODEL_SPECS.map((s) => [s.id, s]))
    expect(specMap.get('NNLDA')?.totalParams).toBe(mlpParameterCount(2))
    expect(specMap.get('NNGGA')?.totalParams).toBe(mlpParameterCount(3))
    expect(specMap.get('NNGGA-UEG')?.totalParams).toBe(mlpParameterCount(3))

    // Check E_tot = sum_A n_A E_A - AE (e.g., H2O with synthetic test inputs)
    const eTot = totalEnergyFromAtomization(
      [
        { energy: -0.5, count: 2 },
        { energy: -75.0, count: 1 },
      ],
      0.35,
    )
    expect(eTot).toBeCloseTo(-76.35, 12)
  })

  it('matches verbatim Table 1 MAEs and Figs. 5b/6a/7 benchmark reductions', () => {
    expect(TABLE1_MEAN_FIELD_ERRORS).toHaveLength(8)
    const recomputedMaes = computeTable1Maes()

    expect(recomputedMaes.PW92).toBe(TABLE1_PRINTED_MAE.PW92)
    expect(recomputedMaes.PBE).toBe(TABLE1_PRINTED_MAE.PBE)
    expect(recomputedMaes.SCAN).toBe(TABLE1_PRINTED_MAE.SCAN)
    expect(recomputedMaes.B3LYP).toBe(TABLE1_PRINTED_MAE.B3LYP)
    expect(recomputedMaes.NNLDA).toBe(TABLE1_PRINTED_MAE.NNLDA)
    expect(recomputedMaes.NNGGA).toBe(TABLE1_PRINTED_MAE.NNGGA)
    expect(recomputedMaes.NNGGA_UEG).toBe(TABLE1_PRINTED_MAE.NNGGA_UEG)

    expect(BENCHMARK_SUMMARY_BARS).toHaveLength(7)
    const reductions = computeBenchmarkReductions()
    expect(reductions.nnldaVsPw92G2TotalPct).toBeCloseTo(96.65, 1)
    expect(reductions.nnggaVsPbeG2TotalPct).toBeCloseTo(87.25, 1)
    expect(reductions.nnldaVsPw92AePct).toBeCloseTo(74.95, 1)
    expect(reductions.nnggaVsPbeAePct).toBeCloseTo(60.82, 1)
    expect(reductions.nnggaVsPbeBarrierPct).toBeCloseTo(19.79, 1)
    expect(reductions.nnggaVsPbeMeanFieldPct).toBeCloseTo(30.26, 1)
    expect(reductions.nnggaUegVsPbeMeanFieldPct).toBeCloseTo(32.42, 1)
  })
})
