import { describe, expect, it } from 'vitest'
import { density, mean, rareState, reweight, route, syntheticEnsemble, wilson } from './ensemble'

describe('IDPFold2 · maximum-entropy reweighting on a synthetic ensemble', () => {
  const values = syntheticEnsemble(20)
  it('hits the requested average with normalized weights', () => {
    for (const target of [2.3, 2.7, 3.2]) {
      const r = reweight(values, target)!
      expect(r.weights.reduce((s, w) => s + w, 0)).toBeCloseTo(1)
      expect(mean(values, r.weights)).toBeCloseTo(target, 6)
    }
  })
  it('leaves the ensemble alone when it already agrees', () => {
    const r = reweight(values, mean(values))!
    expect(r.lambda).toBeCloseTo(0, 6)
    expect(r.fraction).toBeCloseTo(1, 6)
  })
  it('pays with effective samples as the target moves away', () => {
    const fractions = [2.6, 3, 3.4, 3.8].map((t) => reweight(values, t)!.fraction)
    for (let i = 1; i < fractions.length; i++) expect(fractions[i]).toBeLessThan(fractions[i - 1])
  })
  it('cannot create conformations that were never sampled', () => {
    const compact = syntheticEnsemble(0)
    expect(reweight(compact, 3.4)).toBeNull()
    expect(reweight(compact, 2.6)!.fraction).toBeLessThan(reweight(values, 2.6)!.fraction)
  })
  it('conserves probability in the plotted densities', () => {
    const points = density(values, undefined, 1, 5, 40)
    expect(points.reduce((s, [, y]) => s + y * 0.1, 0)).toBeCloseTo(1)
  })
})

describe('IDPFold2 · Eq. (9) and reported counts', () => {
  it('puts the 4 kcal/mol cutoff near one conformation in 820', () => {
    const r = rareState(4, 1000)
    expect(1 / r.population).toBeCloseTo(820, -1)
    expect(r.seen).toBeCloseTo(0.705, 2)
    expect(rareState(4, 100).seen).toBeCloseTo(0.115, 2)
  })
  it('gives wide Wilson intervals for small benchmarks', () => {
    const domain = wilson(10, 16)
    expect(domain.low).toBeCloseTo(0.386, 2)
    expect(domain.high).toBeCloseTo(0.815, 2)
    expect(wilson(7, 86).rate).toBeCloseTo(0.081, 3)
    expect(wilson(0, 10).low).toBeCloseTo(0)
    expect(() => wilson(3, 2)).toThrow(RangeError)
  })
})

describe('IDPFold2 · top-k routing in Eqs. (5) and (6)', () => {
  it('keeps two experts, renormalizes them and preserves their ratio', () => {
    const scores = [1.2, -0.4, 0.8, 0, -1]
    const { softmax, weights, mass } = route(scores, 2)
    expect(softmax.reduce((a, b) => a + b, 0)).toBeCloseTo(1)
    expect(weights.filter((w) => w > 0)).toHaveLength(2)
    expect(weights.reduce((a, b) => a + b, 0)).toBeCloseTo(1)
    expect(weights[0] / weights[2]).toBeCloseTo(Math.exp(0.4))
    expect(mass).toBeCloseTo(softmax[0] + softmax[2])
  })
  it('reduces to the plain softmax when every expert is kept', () => {
    const { softmax, weights } = route([0.3, 0.1, -2, 1, 0], 5)
    weights.forEach((w, i) => expect(w).toBeCloseTo(softmax[i]))
    expect(() => route([1, 2], 3)).toThrow(RangeError)
  })
})
