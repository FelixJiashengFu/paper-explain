import { describe, expect, it } from 'vitest'
import {
  buildChainGraph,
  calibrateIpeaXtbBoltzmann,
  computeEinsteinDiffusion,
  computeLorentzLorenz,
  computeMultiTempNMSE,
  computeNematicOrderFromVectors,
  computeNeumannDielectric,
  computeStage2Attention,
  countHeterojunctions,
  enumerateOctamerCombinatorics,
  verifyHeadlinePaperNumbers,
} from './uniMacro2Engine'
import { FIG2A_SEQUENCE_DELTA } from '../data/uniMacro2Data'

describe('Uni-Macro2 Cross-Scale Polymer Deep Learning Verification Engine', () => {
  it('reproduces all headline percentage improvements and speedups from the manuscript', () => {
    const stats = verifyHeadlinePaperNumbers()

    // VIPEA: 37.3% lower than strongest external baseline (IC-wD-MPNN 81.15 vs 50.91)
    expect(stats.vipeaReductionPct).toBeCloseTo(37.264, 2)

    // MD vs SA-GCN across Windows A, B, C: 11.3–15.1%
    expect(Math.min(...stats.mdVsSagcnPct)).toBeCloseTo(11.27, 1)
    expect(Math.max(...stats.mdVsSagcnPct)).toBeCloseTo(15.11, 1)

    // MD vs 4L Stage-1: 16.9–20.2%
    expect(Math.min(...stats.mdVsS1_4lPct)).toBeCloseTo(16.96, 1)
    expect(Math.max(...stats.mdVsS1_4lPct)).toBeCloseTo(20.24, 1)

    // MD vs 4L Stage-2: 3.6–5.2%
    expect(Math.min(...stats.mdVsS2_4lPct)).toBeCloseTo(3.65, 1)
    expect(Math.max(...stats.mdVsS2_4lPct)).toBeCloseTo(5.22, 1)

    // Global vs Two-hop attention: ~5.4% in each window
    for (const pct of stats.mdVsTwoHopPct) {
      expect(pct).toBeGreaterThan(5.3)
      expect(pct).toBeLessThan(5.5)
    }

    // Inference speedups vs Uni-Macro: 13.3x (VIPEA) and 14.8x (MD)
    expect(stats.vipeaSpeedup).toBeCloseTo(13.29, 1)
    expect(stats.mdSpeedup).toBeCloseTo(14.83, 1)
    expect(stats.vipeaVramRatio).toBeCloseTo(38.31, 1)
    expect(stats.mdVramRatio).toBeCloseTo(101.77, 1)

    // BCDB Macro-AP equals mean of five per-class APs
    for (const chk of stats.bcdbMacroApChecks) {
      expect(chk.computed).toBeCloseTo(chk.reported, 3)
    }
  })

  it('verifies Fig. 2a win count (Uni-Macro2 wins 9 of 10 sequence-delta comparisons)', () => {
    const um2 = FIG2A_SEQUENCE_DELTA.find((r) => r.model === 'Uni-Macro2')!
    let wins = 0
    for (let col = 0; col < 10; col += 1) {
      const colMin = Math.min(...FIG2A_SEQUENCE_DELTA.map((r) => r.values[col]))
      if (um2.values[col] === colMin) wins += 1
    }
    expect(wins).toBe(9)
    // Only loss is ΔEA Block–Random 2:6 (PerioGT 33.1 vs Uni-Macro2 33.5)
    expect(um2.values[0]).toBe(33.5)
    expect(FIG2A_SEQUENCE_DELTA.find((r) => r.model === 'PerioGT')!.values[0]).toBe(33.1)
  })

  it('proves 4A:4B octamer combinatorics (70 -> 38 -> 36) and audits Fig. 2b paths & 185 meV spread', () => {
    const audit = enumerateOctamerCombinatorics()
    expect(audit.totalArrangements).toBe(70)
    expect(audit.palindromes).toBe(6)
    expect(audit.reversePairs).toBe(32)
    expect(audit.distinctUnderReversal).toBe(38)
    expect(audit.intermediatesExcludingEndpoints).toBe(36)
    expect(audit.blockToAltInversionDistance).toBe(6)
    expect(audit.fig2bDisplayedPaths).toBe(12)
    expect(audit.fig2bDisplayedIntermediates).toBe(11)
    expect(audit.allMinInversionPaths).toBe(16)
    expect(audit.allMinInversionIntermediates).toBe(12)
    expect(audit.omittedMinimalIntermediate).toBe('AABBAABB')
    expect(audit.step3SpreadMeV).toBe(185)
    expect(countHeterojunctions('AAAABBBB')).toBe(1)
    expect(countHeterojunctions('ABABABAB')).toBe(7)
  })

  it('computes Stage-2 shortest paths, distance-biased global attention, and 2-hop masking accurately', () => {
    const linear = buildChainGraph('linear', 'block')
    const cyclic = buildChainGraph('cyclic', 'block')
    const star = buildChainGraph('star', 'junction-enriched')

    expect(linear.diameter).toBe(11)
    expect(cyclic.diameter).toBe(6)
    expect(star.diameter).toBe(6)

    // Global attention sums to 1 and assigns nonzero mass to D > 2 when beta is modest
    const globalAttn = computeStage2Attention(linear, 0, {
      beta: 0.25,
      affinityContrast: 1.0,
      twoHopOnly: false,
    })
    const weightSum = globalAttn.queryWeights.reduce((a, b) => a + b, 0)
    expect(weightSum).toBeCloseTo(1, 10)
    expect(globalAttn.longRangeShare).toBeGreaterThan(0.15)
    expect(globalAttn.oneLayerReachFraction).toBe(1)

    // Two-hop ablation zeroes out all D > 2 weights and restricts linear chain end-node reach
    const twoHopAttn = computeStage2Attention(linear, 0, {
      beta: 0.25,
      affinityContrast: 1.0,
      twoHopOnly: true,
    })
    expect(twoHopAttn.longRangeShare).toBe(0)
    expect(twoHopAttn.oneLayerReachFraction).toBeCloseTo(3 / 12, 6)
    expect(twoHopAttn.twoLayerReachFraction).toBeCloseTo(5 / 12, 6)
    expect(twoHopAttn.queryWeights.slice(3).every((w) => w === 0)).toBe(true)
  })

  it('implements exact Wilbraham IPEA-xTB linear calibration and Boltzmann conformer averaging', () => {
    // Degenerate single-conformer check: EA = 0.92*(raw - 4.44) - 1.05, IP = 0.91*(raw - 4.44) + 0.15
    const single = calibrateIpeaXtbBoltzmann([
      { relEnergyKcalMol: 0, rawEaEv: 3.44, rawIpEv: 9.44 },
    ])
    expect(single.conformerWeights[0]).toBeCloseTo(1, 10)
    expect(single.eaCalEv).toBeCloseTo(-1.97, 6)
    expect(single.ipCalEv).toBeCloseTo(4.70, 6)

    // Higher-energy conformer gets strictly smaller Boltzmann weight at 298.15 K
    const multi = calibrateIpeaXtbBoltzmann([
      { relEnergyKcalMol: 0, rawEaEv: 3.5, rawIpEv: 9.0 },
      { relEnergyKcalMol: 1.5, rawEaEv: 4.5, rawIpEv: 10.0 },
    ])
    expect(multi.conformerWeights[0]).toBeGreaterThan(0.9)
    expect(multi.conformerWeights[0] + multi.conformerWeights[1]).toBeCloseTo(1, 10)
  })

  it('verifies MD physics equations: Lorentz–Lorenz, Neumann dielectric, Einstein D, nematic Q, and NMSE', () => {
    // Polyethylene-like monomer CH2-CH2 (M = 28.05 g/mol, rho = 0.85 g/cm3, alpha ~ 3.6 Å^3 -> n ~ 1.46)
    const ll = computeLorentzLorenz(0.85, 28.05, 3.6)
    expect(ll.lorentzFactor).toBeGreaterThan(0.2)
    expect(ll.refractiveIndex).toBeGreaterThan(1.4)
    expect(ll.refractiveIndex).toBeLessThan(1.55)

    // Zero dipole fluctuation -> dielectric constant = 1; exact SI value & 1/T scaling check
    expect(computeNeumannDielectric(0, 300, 64)).toBe(1)
    const eps300 = computeNeumannDielectric(100, 300, 64)
    const eps600 = computeNeumannDielectric(100, 600, 64)
    expect(eps300).toBeCloseTo(1.158017, 5)
    expect((eps300 - 1) / (eps600 - 1)).toBeCloseTo(2, 10)
    expect(computeNeumannDielectric(1200, 300, 80)).toBeGreaterThan(2.5)

    // Einstein diffusion: slope = 6e-3 Å^2/ps -> D = 1e-11 m^2/s -> log10D = -11
    const diff = computeEinsteinDiffusion(6e-3)
    expect(diff.diffusionM2PerS).toBeCloseTo(1e-11, 16)
    expect(diff.log10D).toBeCloseTo(-11, 6)

    // Nematic order: perfectly aligned chains -> S = 1, trace(Q) = 0; orthogonal triad -> S = 0
    const aligned = computeNematicOrderFromVectors([
      [0, 0, 1],
      [0, 0, 1],
      [0, 0, -1],
    ])
    expect(aligned.orderParameterS).toBeCloseTo(1, 10)
    expect(aligned.traceQ).toBeCloseTo(0, 10)

    const isotropic = computeNematicOrderFromVectors([
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ])
    expect(isotropic.orderParameterS).toBeCloseTo(0, 10)

    // Multi-temperature NMSE: exact mean-predictor baseline (MSE == variance) gives NMSE == 1
    expect(
      computeMultiTempNMSE([
        { mse: 4, trainVariance: 4 },
        { mse: 9, trainVariance: 9 },
      ]),
    ).toBeCloseTo(1, 10)
  })
})
