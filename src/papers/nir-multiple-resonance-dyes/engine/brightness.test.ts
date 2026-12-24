import { describe, expect, it } from 'vitest'
import { boosters, isomers, sulfone } from '../data/dyes'
import { brightness, gapFromWavelength, impliedRatio, relativeRate, yieldGain } from './brightness'

const [parent, ortho, para] = isomers.map((d) => brightness(d.epsilon, d.phi))

describe('Multiple-resonance dyes · printed brightness ratios', () => {
  it('recovers the 3.7-, 26- and 94-fold comparisons for the phosphinate esters', () => {
    expect(ortho / parent).toBeCloseTo(3.66, 2)
    expect(parent / para).toBeCloseTo(25.7, 1)
    expect(ortho / para).toBeCloseTo(94.1, 1)
  })
  it('reads the oxygen and sulfur bridges as losses of roughly 60- and 40-fold', () => {
    expect(1 / boosters[0].factor).toBeCloseTo(62.5)
    expect(1 / boosters[1].factor).toBeCloseTo(41.7, 1)
  })
  it('keeps the sulfone measurement inside every predicted interval', () => {
    const { parent: p, predicted: q, measured: m } = sulfone
    expect(brightness(p.epsilon, p.phi)).toBeCloseTo(6935)
    expect(Math.abs(m.brightness - q.brightness)).toBeLessThan(q.brightnessError)
    expect(Math.abs(m.phi - q.phi)).toBeLessThan(q.phiError)
    expect(Math.abs(m.emission - q.emission)).toBeLessThan(q.emissionError)
    expect(m.brightness / brightness(p.epsilon, p.phi)).toBeCloseTo(5.1, 1)
  })
})

describe('Multiple-resonance dyes · Eqs. (1) and (2)', () => {
  const dye = (nm: number, huangRhys = 0.4, mode = 1546) => ({ gap: gapFromWavelength(nm), mode, huangRhys })
  it('speeds up non-radiative decay as the gap closes', () => {
    expect(relativeRate(dye(700), dye(700))).toBe(1)
    expect(relativeRate(dye(800), dye(700))).toBeGreaterThan(10)
    expect(relativeRate(dye(600), dye(700))).toBeLessThan(0.1)
  })
  it('scales as the Huang–Rhys factor to the power of the gap over the mode energy', () => {
    const n = gapFromWavelength(700) / 1546
    expect(relativeRate(dye(700, 0.2), dye(700, 0.4))).toBeCloseTo(0.5 ** n, 10)
  })
  it('lowers the rate when the same coupling sits in a lower-energy mode', () => {
    expect(relativeRate(dye(700, 0.1, 2200), dye(700, 0.1, 3000))).toBeLessThan(1)
  })
  it('depends only on the product of the two rate changes', () => {
    const [kr, knr, a, b] = [1, 9, 2, 3]
    const direct = (a * kr) / (a * kr + knr / b)
    expect(yieldGain(kr / (kr + knr), a * b).phi).toBeCloseTo(direct)
    expect(impliedRatio(0.1, direct)).toBeCloseTo(a * b)
  })
  it('caps the gain at the inverse of the starting yield', () => {
    expect(yieldGain(0.207, 1e9).gain).toBeCloseTo(1 / 0.207)
    expect(yieldGain(0.0001, 50).gain).toBeCloseTo(50, 0)
    expect(impliedRatio(0.207, 0.369)).toBeCloseTo(2.24, 2)
    expect(() => yieldGain(1.1, 2)).toThrow(RangeError)
  })
})
