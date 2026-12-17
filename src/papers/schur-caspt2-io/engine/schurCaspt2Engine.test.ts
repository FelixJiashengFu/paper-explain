import { describe, expect, it } from 'vitest'
import { TABLE1_SYSTEMS, TABLE2_BENCHMARKS } from '../data/schurCaspt2Data'
import {
  computeBenchmarkDerivedMetrics,
  computeCaseHStats,
  generateLigandScalingSeries,
  runCaspt2Comparison,
} from './schurCaspt2Engine'

describe('Schur-Complement CASPT2 Verification Engine', () => {
  it('reproduces Table 1 Case H and G+ amplitude counts for Ferrocene and FeP', () => {
    const ferroRow = TABLE1_SYSTEMS.find((s) => s.id === 'ferrocene')!
    const ferroStats = computeCaseHStats({
      nInactive: ferroRow.inact,
      nActive: ferroRow.act,
      nSecondary: ferroRow.sec,
      exactTotalAmplitudes: ferroRow.amplitudes,
    })
    expect(ferroStats.gPlus).toBe(ferroRow.largestOther)
    expect(ferroStats.hTotal).toBe(12_733_581)
    expect(ferroStats.caseHPercent).toBeCloseTo(ferroRow.caseHPct, 1)

    const fepRow = TABLE1_SYSTEMS.find((s) => s.id === 'fep')!
    const fepStats = computeCaseHStats({
      nInactive: fepRow.inact,
      nActive: fepRow.act,
      nSecondary: fepRow.sec,
      exactTotalAmplitudes: fepRow.amplitudes,
    })
    expect(fepStats.gPlus).toBe(fepRow.largestOther)
    expect(fepStats.hTotal).toBe(202_015_050)
    expect(fepStats.caseHPercent).toBeCloseTo(fepRow.caseHPct, 1)
    // Paper §4.2 states 1.6 GB scratch for FeP (one copy) and §4.2 states 3.2 GB for two copies
    expect(fepStats.oneCopyGB).toBeCloseTo(1.62, 1)
    expect(fepStats.twoCopiesGB).toBeCloseTo(3.23, 1)
  })

  it('shows monotonic Case H dominance as inactive orbitals grow at fixed active space', () => {
    const series = generateLigandScalingSeries(5, 5.5, [15, 30, 60, 100])
    for (let i = 1; i < series.length; i += 1) {
      expect(series[i].caseHPercent).toBeGreaterThan(series[i - 1].caseHPercent)
      expect(series[i].oneCopyGB).toBeGreaterThan(series[i - 1].oneCopyGB)
    }
    expect(series[series.length - 1].caseHPercent).toBeGreaterThan(85)
  })

  it('preserves SPD, exact solution, and Property 2 residual identity without a level shift', () => {
    const res = runCaspt2Comparison({
      nR: 20,
      nH: 70,
      couplingStrength: 0.45,
      minDenominator: 0.35,
      shiftMode: 'none',
      shiftValue: 0,
      tol: 1e-12,
    })

    expect(res.isFullSPD).toBe(true)
    expect(res.isSchurSPD).toBe(true)
    expect(res.standard.converged).toBe(true)
    expect(res.schur.converged).toBe(true)
    expect(res.e2Diff).toBeLessThan(1e-10)
    expect(res.xMaxDiff).toBeLessThan(1e-9)
    expect(res.postBackSubResidualHNorm).toBeLessThan(1e-13)
    expect(res.residualIdentityDiff).toBeLessThan(1e-13)
    expect(res.vectorTrafficRatio).toBeGreaterThan(2.5)
  })

  it('maintains exactness across real, imaginary, and sigma^p level shifts', () => {
    const shiftModes = ['real', 'imaginary', 'sigma-p'] as const
    for (const shiftMode of shiftModes) {
      const res = runCaspt2Comparison({
        nR: 18,
        nH: 60,
        couplingStrength: 0.5,
        minDenominator: 0.08,
        shiftMode,
        shiftValue: 0.2,
        tol: 1e-12,
      })

      expect(res.isFullSPD).toBe(true)
      expect(res.isSchurSPD).toBe(true)
      expect(res.e2Diff).toBeLessThan(1e-10)
      expect(res.xMaxDiff).toBeLessThan(1e-9)
      expect(res.postBackSubResidualHNorm).toBeLessThan(1e-13)
      expect(res.residualIdentityDiff).toBeLessThan(1e-13)
    }
  })

  it('verifies Eq. (6) storage-free variational E2 using only Case H scalar products', () => {
    for (const shiftMode of ['none', 'real', 'imaginary', 'sigma-p'] as const) {
      const res = runCaspt2Comparison({
        nR: 16,
        nH: 48,
        couplingStrength: 0.4,
        minDenominator: 0.15,
        shiftMode,
        shiftValue: shiftMode === 'none' ? 0 : 0.25,
        tol: 1e-12,
      })
      expect(res.variationalE2Diff).toBeLessThan(1e-12)
    }
  })

  it('solves the analytic gradient response equation with g_H = 0 unshifted and nonzero when shifted', () => {
    const unshifted = runCaspt2Comparison({
      nR: 16,
      nH: 45,
      couplingStrength: 0.4,
      minDenominator: 0.25,
      shiftMode: 'none',
      shiftValue: 0,
      tol: 1e-12,
    })
    expect(unshifted.gradientResponse.gHNorm).toBe(0)
    expect(unshifted.gradientResponse.lambdaMaxDiff).toBeLessThan(1e-9)

    const shifted = runCaspt2Comparison({
      nR: 16,
      nH: 45,
      couplingStrength: 0.4,
      minDenominator: 0.12,
      shiftMode: 'imaginary',
      shiftValue: 0.2,
      tol: 1e-12,
    })
    expect(shifted.gradientResponse.gHNorm).toBeGreaterThan(1e-3)
    expect(shifted.gradientResponse.lambdaMaxDiff).toBeLessThan(1e-9)
  })

  it('matches headline I/O ratios, phase sums, and timing speedups in Tables 2 and 3', () => {
    const derived = computeBenchmarkDerivedMetrics()
    const fepStd = TABLE2_BENCHMARKS.find((r) => r.id === 'fep-standard')!
    const fepSchur = TABLE2_BENCHMARKS.find((r) => r.id === 'fep-schur')!
    const fepHdirect = TABLE2_BENCHMARKS.find((r) => r.id === 'fep-hdirect')!

    // Paper §4.1: E2 differs by 1.3e-9 (ferrocene) and 3e-8 Eh (FeP)
    expect(derived.ferroceneE2Diff).toBeCloseTo(1.3e-9, 10)
    expect(derived.fepE2Diff).toBeCloseTo(2.86e-8, 9)

    // Paper §4.2: per-iteration traffic falls from ~78 to ~17 GB/iter (factor of 4.7)
    expect(derived.fepPerIterStandardGB).toBeCloseTo(77.95, 1)
    expect(derived.fepPerIterSchurGB).toBeCloseTo(16.66, 1)
    expect(derived.fepPerIterRatio).toBeCloseTo(4.68, 1)

    // Paper §4.2: read volume outside iterations falls from 60 to 14 GB
    expect(derived.fepOutsideIterReadSchurGB).toBeCloseTo(59.7, 0)
    expect(derived.fepOutsideIterReadHDirectGB).toBeCloseTo(13.8, 0)

    // Paper §4.2 & §4.4: 22% / 30% NVMe speedup and 3.3x / 4.2x HDD speedup
    expect(derived.fepNvmeSpeedupSchurPct).toBeCloseTo(21.9, 0)
    expect(derived.fepNvmeSpeedupHDirectPct).toBeCloseTo(29.5, 0)
    expect(derived.fepHddSpeedupSchur).toBeCloseTo(3.35, 1)
    expect(derived.fepHddSpeedupHDirect).toBeCloseTo(4.25, 1)

    // Table 3 phase sums agree with Table 2 totals within 0.2 GB rounding
    expect(Math.abs(derived.table3PhaseSums.standardRead - fepStd.readGB)).toBeLessThan(0.2)
    expect(Math.abs(derived.table3PhaseSums.standardWrite - fepStd.writtenGB)).toBeLessThan(0.2)
    expect(Math.abs(derived.table3PhaseSums.schurRead - fepSchur.readGB)).toBeLessThan(0.2)
    expect(Math.abs(derived.table3PhaseSums.schurWrite - fepSchur.writtenGB)).toBeLessThan(0.2)
    expect(Math.abs(derived.table3PhaseSums.hdirectRead - fepHdirect.readGB)).toBeLessThan(0.2)
    expect(Math.abs(derived.table3PhaseSums.hdirectWrite - fepHdirect.writtenGB)).toBeLessThan(0.2)
  })
})
