import { describe, expect, it } from 'vitest'
import { comparison } from '../data/accelerated'
import { chooseKernel, strongScaling } from './accelerated'

describe('Ju et al. • Accelerated DFT', () => {
  it('uses strict shell screening and precision intervals from p. 8', () => {
    expect([-14, -12, -11, -7, -6].map(chooseKernel))
      .toEqual(['skip', 'unspecified', 'single', 'unspecified', 'double'])
    expect(() => chooseKernel(NaN)).toThrow(RangeError)
  })

  it('compares the same workload against 8 GPUs at every scale', () => {
    for (const metric of ['scf', 'fock', 'total'] as const) {
      const series = strongScaling(metric)
      expect(series.map(row => row.gpu)).toEqual([8, 16, 32, 64, 128])
      expect(series[0]).toMatchObject({ speedup: 1, efficiency: 1 })
      expect(series[4].ideal).toBeCloseTo(series[0].time / 16)
    }
  })

  it('distinguishes the full wall time from the two per-step efficiencies on p. 28', () => {
    expect(strongScaling('total')[4].speedup).toBeCloseTo(4.71162, 5)
    expect(strongScaling('fock')[4].efficiency * 100).toBeCloseTo(56, 0)
    expect(strongScaling('scf')[4].efficiency * 100).toBeCloseTo(31, 0)
  })

  it('converts ms to seconds and reproduces the 16.8% SCF communication share', () => {
    const row = strongScaling('total')[4]
    expect(row.communication).toBeCloseTo(2.5751, 4)
    expect(row.scfShare * 100).toBeCloseTo(16.8, 1)
  })

  it('keeps the two functional-specific sets of pairwise exclusions separate', () => {
    expect(comparison['M06-2X'].map(row => row.converged - row.excluded)).toEqual([313, 313, 287, 313])
    expect(comparison['ωB97x'].map(row => row.converged - row.excluded)).toEqual([308, 309, 267, 308])
  })
})
