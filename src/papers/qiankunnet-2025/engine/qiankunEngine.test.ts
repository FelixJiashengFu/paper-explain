import { describe, expect, it } from 'vitest'
import {
  analyzeQuaternaryTree,
  haDiffToUnits,
  spinConservingLog10,
} from './qiankunEngine'

describe('QiankunNet (Shang et al., Nat. Commun. 2025) exact checks', () => {
  it('reproduces N2/cc-pVDZ (56q, 14e) and C2H4O/MADE energy differences', () => {
    const n2Diff = haDiffToUnits(-109.2788, -109.2821)
    expect(n2Diff.mHa).toBeCloseTo(3.3, 1)
    expect(n2Diff.kcalMol).toBeGreaterThan(1.6) // exceeds standard 1 kcal/mol chemical accuracy

    const c2h4oDiff = haDiffToUnits(-151.12048, -151.1228)
    expect(c2h4oDiff.mHa).toBeCloseTo(2.32, 2)

    // Verify N2/cc-pVDZ restricted spin-conserving configuration count ~1.402e12
    const n2Configs = Math.pow(10, spinConservingLog10(28, 14))
    expect(n2Configs / 1e12).toBeCloseTo(1.402, 2)
  })

  it('counts quaternary-tree pruned branches exactly for small active spaces', () => {
    // 4 spatial orbitals (8 spin-orbs), 4 electrons => C(8,4) = 70 surviving leaves out of 256
    const tree = analyzeQuaternaryTree(4, 4)
    expect(tree.levels).toHaveLength(4)
    expect(tree.levels[3].validNodes).toBe(70)
    expect(Math.pow(10, tree.conservingLog10)).toBeCloseTo(70, 6)
    expect(tree.levels.reduce((acc, l) => acc + l.prunedNodes, 0)).toBeGreaterThan(0)
  })
})
