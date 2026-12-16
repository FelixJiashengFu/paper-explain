import { describe, expect, it } from 'vitest'
import {
  aggregateReward,
  agreementScore,
  assignMolecularWeightGroups,
  boundedDescriptorScore,
  branchingContribution,
  compositionFractions,
  countTanimoto,
  countTanimotoDistance,
  createRng,
  directionalContribution,
  molecularWeightStats,
  totalVariationDistance,
} from './ligninEngine'
import { MISCANTHUS_TARGETS, batchAgreement, measureBatch, runPopulationRL, scoreBatch } from './populationRL'

describe('LigninPAGE Eqs. (1)–(3) molecular-weight statistics', () => {
  it('reproduces the paper worked example [1000, 2000, 3000, 4000]', () => {
    const s = molecularWeightStats([1000, 2000, 3000, 4000])
    expect(s.n).toBe(4)
    expect(s.mn).toBeCloseTo(2500, 6)
    expect(s.mw).toBeCloseTo(3000, 6)
    expect(s.pdi).toBeCloseTo(1.2, 6)
  })

  it('collapses PDI to 1 when every chain has the same mass', () => {
    const s = molecularWeightStats([1240, 1240, 1240, 1240])
    expect(s.mn).toBeCloseTo(1240, 6)
    expect(s.mw).toBeCloseTo(1240, 6)
    expect(s.pdi).toBeCloseTo(1, 6)
  })
})

describe('Eq. (4) directional contribution and bounded score', () => {
  it('is neutral (0.5) when the batch already matches the target', () => {
    const target = [0.68, 0.15, 0.17]
    const feature = [1, 0, 0]
    expect(directionalContribution(feature, target, target)).toBeCloseTo(0, 12)
    expect(boundedDescriptorScore(0, 0.03)).toBeCloseTo(0.5, 12)
  })

  it('rewards a β-O-4-rich molecule when the batch under-represents β-O-4', () => {
    const target = [0.68, 0.15, 0.17]
    const batch = [0.5, 0.3, 0.2]
    const c = directionalContribution([1, 0, 0], target, batch)
    expect(c).toBeCloseTo(0.18, 12)
    expect(boundedDescriptorScore(c, 0.03)).toBeGreaterThan(0.5)
    // a molecule rich in the over-represented linkage is penalised
    const cOpposed = directionalContribution([0, 1, 0], target, batch)
    expect(cOpposed).toBeCloseTo(-0.15, 12)
    expect(boundedDescriptorScore(cOpposed, 0.03)).toBeLessThan(0.5)
  })

  it('clips the score into [0, 1]', () => {
    expect(boundedDescriptorScore(100, 0.03)).toBe(1)
    expect(boundedDescriptorScore(-100, 0.03)).toBe(0)
  })
})

describe('branching and molecular-weight directional contributions', () => {
  it('branching: sign follows the direction needed to reach the target', () => {
    // batch mean 0.2 above target 0.0 -> sgn(b̄ − b_t) = +1, so the contribution is
    // (b_i − b̄): molecules above the mean carry positive c, those below it negative
    expect(branchingContribution(0.35, 0.2, 0.0)).toBeCloseTo(0.15, 12)
    expect(branchingContribution(0.05, 0.2, 0.0)).toBeCloseTo(-0.15, 12)
    // batch mean 0.1 below target 0.4 -> sgn(b̄ − b_t) = −1, sign flips
    expect(branchingContribution(0.3, 0.1, 0.4)).toBeCloseTo(-0.2, 12)
    expect(branchingContribution(0.0, 0.1, 0.4)).toBeCloseTo(0.1, 12)
    // batch mean exactly on target -> neutral
    expect(branchingContribution(0.3, 0.2, 0.2)).toBe(0)
  })

  it('molecular-weight groups are assigned in the fixed 51.3 % / 28.7 % / 20 % proportions', () => {
    const weights = Array.from({ length: 1000 }, (_, i) => i + 1)
    const assigned = assignMolecularWeightGroups(weights)
    const counts = assigned.reduce(
      (acc, a) => {
        acc[a.group] += 1
        return acc
      },
      { light: 0, intermediate: 0, heavy: 0 },
    )
    expect(counts.light).toBe(513)
    expect(counts.heavy).toBe(200)
    expect(counts.intermediate).toBe(287)
    // light group mean is far below 1240 -> heavier light-group molecules get positive c
    const light = assigned.filter((a) => a.group === 'light')
    const meanLight = light.reduce((s, a) => s + weights[a.index], 0) / light.length
    expect(meanLight).toBeCloseTo(257, 6)
    expect(light.find((a) => weights[a.index] === 500)!.contribution).toBeGreaterThan(0)
    expect(light.find((a) => weights[a.index] === 100)!.contribution).toBeLessThan(0)
  })
})

describe('Eq. (5) aggregate reward and agreement score', () => {
  it('is the weight-normalised average of active scores', () => {
    expect(aggregateReward([0.5, 1.0], [1, 1])).toBeCloseTo(0.75, 12)
    expect(aggregateReward([0.5, 1.0], [3, 1])).toBeCloseTo(0.625, 12)
    expect(aggregateReward([], [])).toBe(0)
  })

  it('agreement score follows the Fig. 5 definitions', () => {
    expect(agreementScore(2310, 2310, 'mw')).toBe(100)
    expect(agreementScore(1155, 2310, 'mw')).toBeCloseTo(50, 10)
    expect(agreementScore(0.05, 0.0, 'branching')).toBeCloseTo(95, 10)
    expect(agreementScore(0.5, 0.0, 'branching')).toBe(50)
    // distribution: d = |μ − v|/2 (TV distance); with v = 0, d = 0.05 -> 95
    expect(agreementScore(0.1, 0, 'distribution')).toBeCloseTo(95, 10)
    expect(agreementScore(0.5, 0, 'distribution')).toBe(75)
    expect(totalVariationDistance([0.04, 0.5, 0.46], [0.04, 0.5, 0.46])).toBeCloseTo(0, 12)
    expect(totalVariationDistance([0.5, 0.5, 0], [1, 0, 0])).toBeCloseTo(0.5, 12)
  })
})

describe('count-Tanimoto fingerprint similarity', () => {
  it('is 1 for identical fingerprints and 0 for disjoint ones', () => {
    expect(countTanimoto([2, 1, 0], [2, 1, 0])).toBeCloseTo(1, 12)
    expect(countTanimoto([2, 0], [0, 3])).toBe(0)
    // [1,2] vs [2,1]: Σmin = 1+1 = 2, Σmax = 2+2 = 4 -> S = 0.5, distance = 0.5
    expect(countTanimoto([1, 2], [2, 1])).toBeCloseTo(0.5, 12)
    expect(countTanimotoDistance([2, 1], [1, 2])).toBeCloseTo(0.5, 12)
  })
})

describe('population-aware RL surrogate', () => {
  it('moves the Miscanthus population toward Table 1 targets', () => {
    const { trajectory } = runPopulationRL({
      steps: 60,
      batchSize: 400,
      learningRate: 0.06,
      seed: 7,
    })
    const first = trajectory[0]
    const last = trajectory[trajectory.length - 1]
    // S fraction rises from the prior (~0.36) toward 50 %, H falls toward 4 %
    expect(last.S).toBeGreaterThan(first.S)
    expect(last.H).toBeLessThan(first.H)
    expect(Math.abs(last.S - 0.5)).toBeLessThan(0.05)
    expect(Math.abs(last.H - 0.04)).toBeLessThan(0.05)
    expect(Math.abs(last.G - 0.46)).toBeLessThan(0.05)
    // β-O-4 enriches toward 68 %, β-5 / β-β settle near 15 % / 17 %
    expect(last.bO4).toBeGreaterThan(first.bO4)
    expect(Math.abs(last.bO4 - 0.68)).toBeLessThan(0.03)
    expect(Math.abs(last.b5 - 0.15)).toBeLessThan(0.03)
    expect(Math.abs(last.bb - 0.17)).toBeLessThan(0.03)
    // molecular-weight statistics land inside the ±200 Da tolerances
    expect(Math.abs(last.mn - 1240)).toBeLessThan(200)
    expect(Math.abs(last.mw - 2310)).toBeLessThan(200)
    // polydisperse rather than collapsed to PDI = 1
    expect(last.pdi).toBeGreaterThan(1.5)
    // branching pushed down from the prior (~0.25) into the 0 ± 0.05 window
    expect(last.branching).toBeLessThan(0.05)
    expect(trajectory[trajectory.length - 1].converged).toBe(true)
  })

  it('is deterministic for a fixed seed', () => {
    const a = runPopulationRL({ steps: 10, batchSize: 200, learningRate: 0.06, seed: 123 })
    const b = runPopulationRL({ steps: 10, batchSize: 200, learningRate: 0.06, seed: 123 })
    expect(a.trajectory[a.trajectory.length - 1]).toEqual(b.trajectory[b.trajectory.length - 1])
  })

  it('agreement scores improve from prior to conditioned surrogate', () => {
    const { trajectory } = runPopulationRL({ steps: 60, batchSize: 400, learningRate: 0.06, seed: 7 })
    const first = trajectory[0]
    const last = trajectory[trajectory.length - 1]
    const toStats = (p: (typeof trajectory)[number]) =>
      measureBatch([
        {
          monomer: [p.H, p.S, p.G] as [number, number, number],
          linkage: [p.bO4, p.b5, p.bb] as [number, number, number],
          mw: p.mn,
          branching: p.branching,
        },
      ])
    const before = batchAgreement(toStats(first), MISCANTHUS_TARGETS)
    const after = batchAgreement(toStats(last), MISCANTHUS_TARGETS)
    expect(after.monomer).toBeGreaterThan(before.monomer)
    expect(after.linkage).toBeGreaterThan(before.linkage)
    expect(after.branching).toBeGreaterThan(before.branching)
  })

  it('scoreBatch measures zero deviation for a batch that already sits on the targets', () => {
    const molecules = Array.from({ length: 20 }, (_, i) => ({
      monomer: [0.04, 0.5, 0.46] as [number, number, number],
      linkage: [0.68, 0.15, 0.17] as [number, number, number],
      mw: i % 2 === 0 ? 800 : 1600,
      branching: 0,
    }))
    const breakdown = scoreBatch(molecules, MISCANTHUS_TARGETS)
    expect(breakdown.deviations.H).toBeLessThan(1e-9)
    expect(breakdown.deviations.S).toBeLessThan(1e-9)
    expect(breakdown.deviations.bO4).toBeLessThan(1e-9)
    expect(breakdown.deviations.branching).toBeLessThan(1e-9)
    expect(compositionFractions({ H: 1, G: 1, S: 2 }).S).toBe(0.5)
  })
})
