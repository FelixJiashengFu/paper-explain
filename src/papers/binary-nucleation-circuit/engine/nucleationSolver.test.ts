import { describe, expect, it } from 'vitest'
import {
  computeFig5aData,
  computeFig5bData,
  evalDunneParameterization,
  pptvToCm3,
  solveNucleationCircuit,
} from './nucleationSolver'

describe('Binary Nucleation Exact Resistor Circuit Solver', () => {
  it('computes hard-sphere diameter d_(9,9) = 1.3 nm and Fig. 1 barriers at 278 K', () => {
    const anharm = solveNucleationCircuit({
      tempIndex: 3, // 278 K
      CA: 1e7,
      CB: 1e8,
      s0: 1e-3,
      eta: 3,
      anharmonic: true,
    })
    const harm = solveNucleationCircuit({
      tempIndex: 3,
      CA: 1e7,
      CB: 1e8,
      s0: 1e-3,
      eta: 3,
      anharmonic: false,
    })

    expect(anharm.clusterById['(9,9)'].diameterNm).toBeCloseTo(1.306, 2)
    expect(anharm.nStar).toBe(3)
    expect(anharm.Wstar_kT).toBeCloseTo(23.55, 1)
    expect(harm.nStar).toBe(4)
    expect(harm.Wstar_kT).toBeCloseTo(32.84, 1)

    // Eq. (3) Delta G exceeds Eq. (1) W by a constant along the diagonal
    const shift1 = anharm.clusterById['(1,1)'].dG_kT - anharm.clusterById['(1,1)'].W_kT
    const shift5 = anharm.clusterById['(5,5)'].dG_kT - anharm.clusterById['(5,5)'].W_kT
    expect(shift1).toBeCloseTo(shift5, 8)
  })

  it('satisfies loss-free exact identities: Eq. (5) = Eq. (13), J = J*, sum(chi) = 1', () => {
    const sol = solveNucleationCircuit({
      tempIndex: 3,
      CA: 1e7,
      CB: 1e8,
      s0: 0,
      eta: 1,
      anharmonic: true,
    })

    expect(Math.abs(sol.J - sol.J_lossFreeEq5) / sol.J).toBeLessThan(1e-12)
    expect(sol.Psurv).toBeCloseTo(1, 10)
    expect(sol.sumChi).toBeCloseTo(1, 5)
    expect(sol.deltaLoss).toBeCloseTo(0, 8)
    expect(sol.aStar + sol.bStar).toBeGreaterThan(5.5)
    expect(sol.aStar + sol.bStar).toBeLessThan(7.0)
  })

  it('reproduces Fig. 5(b) nucleation theorem slopes with losses and Euler sum rule', () => {
    const sol6 = solveNucleationCircuit({
      tempIndex: 3,
      CA: 1e6,
      CB: 1e8,
      s0: 1e-3,
      eta: 1,
      anharmonic: true,
    })

    expect(sol6.sumChi).toBeCloseTo(1, 4)
    expect(sol6.deltaLoss).toBeGreaterThan(0)
    expect(sol6.J).toBeLessThan(sol6.Jstar)
    expect(sol6.lossFreeKineticSize).toBeCloseTo(7.92, 1)
    expect(sol6.ntSlopeSize).toBeCloseTo(9.42, 1)
    expect(sol6.eq9ApproxSize).toBeCloseTo(9.80, 1)

    const f5a = computeFig5aData()
    const f5b = computeFig5bData()
    expect(f5a.length).toBeGreaterThan(20)
    expect(f5b.length).toBeGreaterThan(10)
  })

  it('evaluates CLOUD temperatures and Dunne parameterization without NaNs', () => {
    const CB_4pptv = pptvToCm3(4, 278)
    expect(CB_4pptv).toBeCloseTo(1.056e8, -6)

    for (const T of [208, 223, 248, 278, 292]) {
      const rate = evalDunneParameterization(T, 1e7, 1e8)
      expect(Number.isFinite(rate)).toBe(true)
      expect(rate).toBeGreaterThan(0)
    }
  })
})
