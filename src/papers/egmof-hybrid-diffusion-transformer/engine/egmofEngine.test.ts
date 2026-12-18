import { describe, expect, it } from 'vitest'
import {
  buildDdpmSchedule,
  computeTrajectoryErrors,
  computeUnweightedMse,
  computeWmse,
  gaussianHitRatePercent,
  getBenchmarkDeltas,
  GUIDANCE_PRESETS,
  PADDED_INPUT_DIM,
  rankBeamCandidates,
  TOTAL_DESCRIPTORS,
  TOTAL_VOCAB_SIZE,
  validateMofTokenSequence,
} from './egmofEngine'
import { FIG4_PROPERTIES } from '../data/egmofData'

describe('EGMOF exact paper invariants & engine', () => {
  it('matches exact descriptor dimension (183 -> 184) and vocabulary total (1,885)', () => {
    expect(TOTAL_DESCRIPTORS).toBe(183)
    expect(PADDED_INPUT_DIM).toBe(184)
    expect(TOTAL_VOCAB_SIZE).toBe(1885)
    expect(FIG4_PROPERTIES.length).toBe(29)
  })

  it('satisfies DDPM forward schedule normalization identities across T = 1000', () => {
    const sched = buildDdpmSchedule(1000)
    expect(sched.length).toBe(1001)
    expect(sched[0].alphaBar).toBe(1)
    expect(sched[0].noiseScale).toBe(0)
    expect(sched[1000].alphaBar).toBeLessThan(1e-3)
    expect(sched[1000].noiseScale).toBeCloseTo(1, 3)

    for (let t = 1; t < sched.length; t += 1) {
      expect(sched[t].alphaBar).toBeLessThanOrEqual(sched[t - 1].alphaBar)
      const energy = sched[t].signalScale ** 2 + sched[t].noiseScale ** 2
      expect(energy).toBeCloseTo(1, 10)
    }
  })

  it('validates Desc2MOF token sequences, [Lr] connector count, and L_CE / L_combo', () => {
    const valid = validateMofTokenSequence('pcu [CN2] [Lr] [C] [=CHO] [Lr] [SEP]', 0.8, 0.05)
    expect(valid.isValid).toBe(true)
    expect(valid.topology).toBe('pcu')
    expect(valid.cnCount).toBe(2)
    expect(valid.lrCount).toBe(2)
    expect(valid.ceLoss).toBeCloseTo(-Math.log(0.8), 8)
    expect(valid.comboLoss).toBeCloseTo(0.05, 8)

    const mismatch = validateMofTokenSequence('pcu [CN6] [Lr] [C] [Lr] [SEP]', 0.5, 0.3)
    expect(mismatch.isValid).toBe(false)
    expect(mismatch.errors.some((e) => e.includes('[Lr]'))).toBe(true)
  })

  it('computes exact WMSE and reranks beam=5 candidates differently by target property weights', () => {
    const h2 = GUIDANCE_PRESETS.h2_30
    const unweighted = rankBeamCandidates(h2.candidates, h2.target, h2.weights, 'unweighted')
    const weighted = rankBeamCandidates(h2.candidates, h2.target, h2.weights, 'weighted')

    // Under H2 uptake weights (VF dominates at w=0.7), B3 (VF=-0.78, matching target -0.9) wins WMSE
    expect(weighted[0].candidate.id).toBe('B3')
    expect(weighted[0].passesThreshold).toBe(true)
    // Under unweighted MSE, B3 is penalized for irrelevant metal descriptors (mcChi, mcZ, dMcChi), so B4 wins!
    expect(unweighted[0].candidate.id).toBe('B4')
    expect(unweighted[0].candidate.id).not.toBe(weighted[0].candidate.id)

    // Uniform scaling invariance of WMSE
    const scaledWeights = {
      vf: h2.weights.vf * 7.5,
      sa: h2.weights.sa * 7.5,
      density: h2.weights.density * 7.5,
      di: h2.weights.di * 7.5,
      mcChi: h2.weights.mcChi * 7.5,
      mcZ: h2.weights.mcZ * 7.5,
      dMcChi: h2.weights.dMcChi * 7.5,
    }
    expect(computeWmse(h2.target, h2.candidates[2].desc, scaledWeights)).toBeCloseTo(
      computeWmse(h2.target, h2.candidates[2].desc, h2.weights),
      12,
    )
    expect(computeUnweightedMse(h2.target, h2.target)).toBe(0)

    // Bandgap preset: B2 (mcChi=-0.92, predicted 3.18 eV) wins under metal-weighted WMSE
    const bg = GUIDANCE_PRESETS.bandgap_325
    const bgWeighted = rankBeamCandidates(bg.candidates, bg.target, bg.weights, 'weighted')
    const bgUnweighted = rankBeamCandidates(bg.candidates, bg.target, bg.weights, 'unweighted')
    expect(bgWeighted[0].candidate.id).toBe('B2')
    expect(bgUnweighted[0].candidate.id).toBe('B5')
  })

  it('matches exact Fig. 7c/d single-sample absolute errors |30.00 - y_hat|', () => {
    const traj = computeTrajectoryErrors(30.0)
    expect(traj.length).toBe(9)
    expect(traj[0].absError).toBeCloseTo(13.22, 6) // |30 - 16.78|
    expect(traj[1].absError).toBeCloseTo(7.75, 6)  // |30 - 22.25|
    expect(traj[2].absError).toBeCloseTo(4.71, 6)  // |30 - 34.71|
    expect(traj[3].absError).toBeCloseTo(1.86, 6)  // |30 - 28.14|
    expect(traj[6].absError).toBeCloseTo(1.35, 6)  // |30 - 28.65|
    expect(traj[8].absError).toBeCloseTo(1.35, 6)
  })

  it('computes Gaussian hit rate and Fig. 3 dataset-size deltas cleanly', () => {
    expect(gaussianHitRatePercent(1.0, 1.0)).toBeCloseTo(68.27, 1)
    expect(gaussianHitRatePercent(1.0, 0.59)).toBeCloseTo(91.0, 0)

    const d1k = getBenchmarkDeltas(0)
    expect(d1k.sizeLabel).toBe('1k')
    expect(d1k.deltaVsGaValidity).toBeCloseTo(25, 1)
    expect(d1k.deltaVsGaHit).toBeCloseTo(38, 1)
    expect(d1k.deltaVsMofDiffValidity).toBeGreaterThan(80)
  })
})
