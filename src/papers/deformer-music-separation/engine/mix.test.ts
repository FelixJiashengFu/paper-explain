import { describe, expect, it } from 'vitest'
import { compare, residual, toneSample, sampleRate, audioFrame } from './mix'
describe('DeFormer · Table 1 and synthetic audio', () => {
  it('reconstructs both reported means before refinement', () => {
    const a = compare('internal', false),
      b = compare('moises', false)
    expect(a.rows).toHaveLength(12)
    expect(a.mean).toBeCloseTo(6.59)
    expect(a.gain).toBeCloseTo(1.06)
    expect(b.rows).toHaveLength(11)
    expect(b.mean).toBeCloseTo(4.4)
    expect(b.gain).toBeCloseTo(0.58)
    expect(compare('internal', true).mean).toBeCloseTo(4.12)
    expect(compare('moises', true).mean).toBeCloseTo(1.74)
  })
  it('accounts for both attenuation and contamination', () => {
    expect(residual(0, 0).db).toBeCloseTo(0)
    expect(residual(1, 0.1).db).toBeCloseTo(20)
    expect(residual(1, 0).db).toBe(Infinity)
    let ref = 0,
      error = 0
    for (let i = 0; i < sampleRate; i++) {
      const tone = toneSample(i / sampleRate, 0.7, 0.4)
      ref += tone.ref ** 2
      error += tone.error ** 2
    }
    expect(error / ref).toBeCloseTo(residual(0.7, 0.4).ratio, 10)
  })
  it('bounds playback gain and fades out', () => {
    const buffer = audioFrame('mix', 1, 1)
    expect(buffer).toHaveLength(sampleRate)
    expect(buffer.every((x) => Math.abs(x) < 0.101)).toBe(true)
    expect(Math.abs(buffer[sampleRate - 1])).toBe(0)
    expect(audioFrame('error', 1, 0).every((x) => x === 0)).toBe(true)
  })
})
