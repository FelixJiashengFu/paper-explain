import { describe, expect, it } from 'vitest'
import { firstSmallGap, waterBenchmark } from './pyscf'

describe('PySCF Table I · PBE water clusters', () => {
  it('compares a single H100 SCF iteration with the 28-core CPU baseline', () => {
    const numbers = waterBenchmark('H100', 'scf', 10)
    expect(numbers.map(row => row.water)).toEqual([32, 64, 128, 256, 512])
    expect(numbers.map(row => row.speedup.toFixed(2))).toEqual(['8.67', '15.25', '21.88', '28.24', '16.79'])
    expect(numbers[4]).toMatchObject({ basis: 20480, cpu: 226.28, gpu: 13.48 })
  })

  it('keeps the nuclear gradient timings separate and changes GPU', () => {
    expect(waterBenchmark('A100', 'gradient', 2).map(row => row.speedup.toFixed(2)))
      .toEqual(['3.21', '4.83', '4.61', '3.93', '2.89'])
    expect(waterBenchmark('H100', 'gradient', 2)[2].speedup).toBeCloseTo(9.03 / 1.08)
  })

  it('takes the ratio after adding the times, with only one gradient', () => {
    const single = waterBenchmark('A100', 'combined', 1)[0]
    expect(single.speedup).toBeCloseTo((0.52 + 1.25) / (0.08 + 0.39))
    const ten = waterBenchmark('H100', 'combined', 10)[4]
    expect(ten.cpu).toBeCloseTo(2371.10)
    expect(ten.gpu).toBeCloseTo(150.38)
    expect(ten.speedup).toBeCloseTo(15.77)
  })

  it('rejects a nonpositive or fractional SCF count for a combined timing', () => {
    for (const n of [0, -1, 1.5, NaN]) expect(() => waterBenchmark('A100', 'combined', n)).toThrow(RangeError)
  })
})

describe('Skala Appendix D.4 · level shift following an unsuccessful attempt', () => {
  it('requires two small gaps at the same iteration', () => {
    expect(firstSmallGap([[120, 70], [80, 110]])).toBe(-1)
    expect(firstSmallGap([[120, 70], [80, 99], [120, 120]])).toBe(1)
  })

  it('applies the strict threshold of 100 mEh to each spin channel', () => {
    expect(firstSmallGap([[100, 90], [90, 100]])).toBe(-1)
    expect(firstSmallGap([[99, 99]])).toBe(0)
  })
})
