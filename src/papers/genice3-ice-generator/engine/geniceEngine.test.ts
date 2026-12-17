import { describe, expect, it } from 'vitest'
import { ONE_CELL_WATERS, buildGeniceCommand } from './cliCommand'
import {
  CALORIMETRIC_ENTROPY,
  DEFECT_UNIT_IMBALANCE,
  EXPORT_WITH_CACHE_S,
  EXPORT_WITHOUT_CACHE_S,
  NODE_SIGNATURES,
  PAPER_PAULING_ENTROPY,
  PAPER_POLARIZED_CASE,
  REACTIVE_RESULT_IDS,
  cageEuler,
  cageLabel,
  classifyCifHydrogens,
  createDepolarizedTorus,
  createReactiveSession,
  defectLedger,
  defectLedgerInteger,
  decomposeTorusCycles,
  describeVertexBalance,
  exportSpeedup,
  exportTimeSavedFraction,
  findTorusViolations,
  flipTorusEdge,
  imbalanceOf,
  invalidateSession,
  isTorusBalanced,
  l1Distance,
  l2Distance,
  l2Norm,
  paulingEntropyPerMole,
  paulingLog10Microstates,
  paulingRelativeGap,
  randomBalancedTorus,
  readResult,
  replicationFactor,
  residualEntropyPerMoleculeInKb,
  resultAncestorsOf,
  resultDependentsOf,
  reverseTorusCycle,
  simulateDDefect,
  simulateLDefect,
  stage1RandomSearch,
  stage2BudgetUsed,
  stage2GreedySearch,
  supercellWaterCount,
  torusPolarizationIndex,
  wrapContribution,
} from './geniceEngine'

describe('Section 1 — Bernal–Fowler ice rules & Pauling residual entropy', () => {
  it('R ln(3/2) matches the paper value 3.37 J K^-1 mol^-1', () => {
    const s = paulingEntropyPerMole()
    expect(s).toBeCloseTo(3.3714, 3)
    expect(s.toFixed(2)).toBe(String(PAPER_PAULING_ENTROPY))
  })

  it('sits 0.84% below the calorimetric 3.4 J K^-1 mol^-1 quoted from Giauque & Stout', () => {
    expect(CALORIMETRIC_ENTROPY).toBe(3.4)
    expect(paulingRelativeGap()).toBeCloseTo(0.0084, 3)
    expect(Math.abs(paulingRelativeGap() * CALORIMETRIC_ENTROPY)).toBeLessThan(0.05)
  })

  it('per molecule the residual entropy is ln(3/2) k_B and W = (3/2)^N', () => {
    expect(residualEntropyPerMoleculeInKb()).toBeCloseTo(0.4055, 4)
    expect(paulingLog10Microstates(1)).toBeCloseTo(0.1761, 4)
    expect(paulingLog10Microstates(2)).toBeCloseTo(2 * paulingLog10Microstates(1), 12)
  })
})

describe('Sections 3.1 & 4.1 — supercell arithmetic and the 3456-molecule polarized case', () => {
  it('6x6x6 replication of a 16-water unit cell gives exactly 3456 molecules', () => {
    expect(replicationFactor([6, 6, 6])).toBe(216)
    expect(supercellWaterCount(16, [6, 6, 6])).toBe(3456)
    expect(supercellWaterCount(16, [6, 6, 6])).toBe(PAPER_POLARIZED_CASE.waters)
    expect(supercellWaterCount(16, [2, 2, 2])).toBe(128)
  })

  it('stage 1 stops at (4,-2,12): L1 distance 66 and L2 gap sqrt(3620) from target (0,0,72)', () => {
    const { stage1Stop, target } = PAPER_POLARIZED_CASE
    expect(l1Distance(stage1Stop, target)).toBe(66)
    expect(l2Norm(target)).toBe(72)
    expect(l2Norm(stage1Stop)).toBeCloseTo(Math.sqrt(164), 10)
    expect(l2Distance(stage1Stop, target)).toBeCloseTo(Math.sqrt(16 + 4 + 3600), 10)
    expect(l2Distance(stage1Stop, target)).toBeCloseTo(60.1664, 3)
    // z component only 1/6 of the way to the target
    expect(stage1Stop[2] / target[2]).toBeCloseTo(1 / 6, 12)
  })

  it('stage 2 spends 6251 of its 10000-trial budget (62.51%)', () => {
    expect(PAPER_POLARIZED_CASE.seed).toBe(114)
    expect(PAPER_POLARIZED_CASE.polLoop1).toBe(1000)
    expect(PAPER_POLARIZED_CASE.polLoop2).toBe(10000)
    expect(stage2BudgetUsed()).toBeCloseTo(0.6251, 10)
  })
})

describe('Section 2.2 — reactive caching speed-up 1.5 s -> 0.06 s', () => {
  it('is a 25x speed-up and removes 96% of the export time', () => {
    expect(EXPORT_WITHOUT_CACHE_S).toBe(1.5)
    expect(EXPORT_WITH_CACHE_S).toBe(0.06)
    expect(exportSpeedup()).toBeCloseTo(25, 10)
    expect(exportTimeSavedFraction()).toBeCloseTo(0.96, 10)
  })
})

describe('Sections 2.1, 3.2, 3.3 — donor/acceptor signatures, ion doping and Bjerrum defects', () => {
  it('normal water is balanced at 2-in / 2-out; ions and protonic defects carry ±4 / ±2', () => {
    expect(NODE_SIGNATURES.water).toEqual({ out: 2, in: 2 })
    expect(imbalanceOf(NODE_SIGNATURES.water)).toBe(0)
    expect(imbalanceOf(NODE_SIGNATURES.cation)).toBe(4)
    expect(imbalanceOf(NODE_SIGNATURES.anion)).toBe(-4)
    expect(imbalanceOf(NODE_SIGNATURES.hydronium)).toBe(2)
    expect(imbalanceOf(NODE_SIGNATURES.hydroxide)).toBe(-2)
    expect(imbalanceOf(NODE_SIGNATURES.bjerrumL)).toBe(1)
    expect(imbalanceOf(NODE_SIGNATURES.bjerrumD)).toBe(-1)
  })

  it('classifies vertices back from their (out, in) counts', () => {
    expect(describeVertexBalance(2, 2)).toBe('water')
    expect(describeVertexBalance(4, 0)).toBe('cation')
    expect(describeVertexBalance(0, 4)).toBe('anion')
    expect(describeVertexBalance(3, 1)).toBe('hydronium')
    expect(describeVertexBalance(1, 3)).toBe('hydroxide')
    expect(describeVertexBalance(2, 1)).toBe('bjerrumL')
    expect(describeVertexBalance(2, 3)).toBe('bjerrumD')
    expect(describeVertexBalance(1, 1)).toBe('other')
  })

  it('L-defect recipe: temporary hydronium at i, then delete i->j -> both ends 2 out / 1 in', () => {
    const { temporary, afterRemoval } = simulateLDefect()
    expect(temporary).toEqual({ out: 3, in: 1 })
    expect(afterRemoval.i).toEqual(NODE_SIGNATURES.bjerrumL)
    expect(afterRemoval.j).toEqual(NODE_SIGNATURES.bjerrumL)
    expect(imbalanceOf(afterRemoval.i)).toBe(1)
    expect(imbalanceOf(afterRemoval.j)).toBe(1)
  })

  it('D-defect recipe: temporary hydroxide at i, then add reverse i->j -> both ends 2 out / 3 in', () => {
    const { temporary, afterAddingReverse } = simulateDDefect()
    expect(temporary).toEqual({ out: 1, in: 3 })
    expect(afterAddingReverse.i).toEqual(NODE_SIGNATURES.bjerrumD)
    expect(afterAddingReverse.j).toEqual(NODE_SIGNATURES.bjerrumD)
    expect(imbalanceOf(afterAddingReverse.i)).toBe(-1)
    expect(imbalanceOf(afterAddingReverse.j)).toBe(-1)
  })

  it('global balance: cations = anions, hydronium = hydroxide, L = D (or compensating mixes)', () => {
    const zero = { cations: 0, anions: 0, hydronium: 0, hydroxide: 0, bjerrumL: 0, bjerrumD: 0 }
    expect(defectLedger(zero).balanced).toBe(true)

    // YAML example: one Na+ and one Cl- per unit cell
    expect(defectLedger({ ...zero, cations: 1, anions: 1 }).balanced).toBe(true)
    // Python example: one H3O+ and one OH-
    expect(defectLedger({ ...zero, hydronium: 1, hydroxide: 1 }).balanced).toBe(true)
    // one L and one D defect
    expect(defectLedger({ ...zero, bjerrumL: 1, bjerrumD: 1 }).balanced).toBe(true)

    // a lone L defect leaves +2 unbalanced
    const loneL = defectLedger({ ...zero, bjerrumL: 1 })
    expect(loneL.total).toBe(2)
    expect(loneL.balanced).toBe(false)
    expect(DEFECT_UNIT_IMBALANCE.bjerrumL).toBe(2)
    expect(DEFECT_UNIT_IMBALANCE.bjerrumD).toBe(-2)

    // mixed compensation: 2 Na+ + 2 Cl- + 1 H3O+ + 1 D defect -> 0 + 2 - 2 = 0
    const mixed = { cations: 2, anions: 2, hydronium: 1, hydroxide: 0, bjerrumL: 0, bjerrumD: 1 }
    const ledger = defectLedger(mixed)
    expect(ledger.total).toBe(0)
    expect(ledger.balanced).toBe(true)
    expect(ledger.terms).toHaveLength(6)
    for (const t of ledger.terms) expect(t.subtotal).toBe(t.count * t.unit)
    expect(ledger.terms.reduce((a, t) => a + t.subtotal, 0)).toBe(ledger.total)
  })

  it('integer form of the ledger is exactly half of the imbalance total', () => {
    const samples = [
      { cations: 1, anions: 1, hydronium: 0, hydroxide: 0, bjerrumL: 0, bjerrumD: 0 },
      { cations: 0, anions: 0, hydronium: 1, hydroxide: 0, bjerrumL: 0, bjerrumD: 0 },
      { cations: 1, anions: 0, hydronium: 0, hydroxide: 0, bjerrumL: 0, bjerrumD: 0 },
      { cations: 0, anions: 0, hydronium: 0, hydroxide: 0, bjerrumL: 2, bjerrumD: 1 },
      { cations: 3, anions: 1, hydronium: 0, hydroxide: 0, bjerrumL: 0, bjerrumD: 2 },
    ]
    for (const s of samples) {
      expect(defectLedgerInteger(s) * 2).toBe(defectLedger(s).total)
    }
    expect(defectLedgerInteger(samples[0])).toBe(0)
    expect(defectLedgerInteger(samples[1])).toBe(1)
    expect(defectLedgerInteger(samples[3])).toBe(1)
  })
})

describe('Section 2.2 / Fig. 2 — reactive dependency DAG invalidation', () => {
  it('defect or ion inputs invalidate fixed_edges -> digraph -> orientations -> coordinate only', () => {
    const expected = ['fixed_edges', 'digraph', 'orientations', 'coordinate']
    expect(resultDependentsOf(['bjerrum_defects'])).toEqual(expected)
    expect(resultDependentsOf(['spot_ions'])).toEqual(expected)
    expect(resultDependentsOf(['protonic_defects'])).toEqual(expected)
  })

  it('seed / target / pol_loop invalidate the solver chain but keep fixed_edges', () => {
    for (const input of ['seed', 'target_pol', 'pol_loop_1', 'pol_loop_2'] as const) {
      expect(resultDependentsOf([input])).toEqual(['digraph', 'orientations', 'coordinate'])
    }
  })

  it('water model or exporter switch touches only the coordinate stage', () => {
    expect(resultDependentsOf(['water_model'])).toEqual(['coordinate'])
    expect(resultDependentsOf(['exporter'])).toEqual(['coordinate'])
  })

  it('unit-cell or replication change invalidates every result', () => {
    expect(resultDependentsOf(['unitcell'])).toEqual([...REACTIVE_RESULT_IDS])
    expect(resultDependentsOf(['replication'])).toEqual([...REACTIVE_RESULT_IDS])
  })

  it('cage_survey only needs cell -> lattice_sites -> cages, never the proton solver', () => {
    expect(resultAncestorsOf('cage_survey')).toEqual(['cell', 'lattice_sites', 'cages', 'cage_survey'])
    const { computed } = readResult(createReactiveSession(), 'cage_survey')
    expect(computed).toEqual(['cell', 'lattice_sites', 'cages', 'cage_survey'])
    expect(computed).not.toContain('graph')
    expect(computed).not.toContain('digraph')
    expect(computed).not.toContain('orientations')
    expect(computed).not.toContain('coordinate')
  })

  it('orientations need the whole solver chain, in topological order', () => {
    expect(resultAncestorsOf('orientations')).toEqual([
      'cell',
      'lattice_sites',
      'graph',
      'fixed_edges',
      'digraph',
      'orientations',
    ])
  })

  it('full session: invalidation leaves cell, lattice_sites, graph, cages and cage_survey cached', () => {
    let session = createReactiveSession()
    for (const id of REACTIVE_RESULT_IDS) {
      session = readResult(session, id).session
    }
    expect(session.cached).toHaveLength(REACTIVE_RESULT_IDS.length)

    const afterDefect = invalidateSession(session, ['bjerrum_defects'])
    expect(afterDefect.invalidated).toEqual(['fixed_edges', 'digraph', 'orientations', 'coordinate'])
    expect(afterDefect.session.cached).toEqual(['cell', 'lattice_sites', 'graph', 'cages', 'cage_survey'])

    // cage_survey is still a pure cache hit
    const survey = readResult(afterDefect.session, 'cage_survey')
    expect(survey.computed).toEqual([])
    expect(survey.reused).toEqual(['cell', 'lattice_sites', 'cages', 'cage_survey'])

    // reading digraph recomputes fixed_edges + digraph only
    const digraph = readResult(afterDefect.session, 'digraph')
    expect(digraph.computed).toEqual(['fixed_edges', 'digraph'])
    expect(digraph.reused).toEqual(['cell', 'lattice_sites', 'graph'])

    // then coordinate recomputes orientations + coordinate only
    const coord = readResult(digraph.session, 'coordinate')
    expect(coord.computed).toEqual(['orientations', 'coordinate'])
    expect(coord.session.cached).toHaveLength(REACTIVE_RESULT_IDS.length)
  })

  it('switching the water model after a full export recomputes only coordinate', () => {
    let session = createReactiveSession()
    const first = readResult(session, 'coordinate')
    session = first.session
    // coordinate needs the whole solver chain but not the cage branch
    expect(first.computed).toEqual([
      'cell',
      'lattice_sites',
      'graph',
      'fixed_edges',
      'digraph',
      'orientations',
      'coordinate',
    ])
    expect(first.computed).not.toContain('cages')
    expect(first.computed).not.toContain('cage_survey')
    const afterModel = invalidateSession(session, ['water_model'])
    expect(afterModel.invalidated).toEqual(['coordinate'])
    expect(afterModel.session.cached).toHaveLength(6)
    const again = readResult(afterModel.session, 'coordinate')
    expect(again.computed).toEqual(['coordinate'])
    expect(again.reused).toHaveLength(6)
  })
})

describe('Section 3.1 toy model — 2D square ice (six-vertex) on an L x L torus', () => {
  it('the 4x4 depolarized reference state is balanced with index (0,0) and decomposes into 8 winding cycles', () => {
    const state = createDepolarizedTorus(4)
    expect(isTorusBalanced(state)).toBe(true)
    expect(findTorusViolations(state)).toEqual([])
    expect(torusPolarizationIndex(state)).toEqual({ nx: 0, ny: 0 })
    const cycles = decomposeTorusCycles(state)
    expect(cycles).toHaveLength(8)
    expect(cycles.every((c) => c.winding && c.edges.length === 4)).toBe(true)
    expect(cycles.reduce((a, c) => a + c.edges.length, 0)).toBe(32)
    const sum = cycles.reduce((a, c) => ({ nx: a.nx + c.index.nx, ny: a.ny + c.index.ny }), { nx: 0, ny: 0 })
    expect(sum).toEqual(torusPolarizationIndex(state))
    for (const c of cycles) {
      const recomputed = c.edges.reduce(
        (a, e) => {
          const w = wrapContribution(state, e)
          return { nx: a.nx + w.nx, ny: a.ny + w.ny }
        },
        { nx: 0, ny: 0 },
      )
      expect(recomputed).toEqual(c.index)
    }
  })

  it('a 6x6 depolarized reference state is balanced, fully covered and sums to index (0,0)', () => {
    const state = createDepolarizedTorus(6)
    expect(isTorusBalanced(state)).toBe(true)
    expect(torusPolarizationIndex(state)).toEqual({ nx: 0, ny: 0 })
    const cycles = decomposeTorusCycles(state)
    expect(cycles.reduce((a, c) => a + c.edges.length, 0)).toBe(72)
    const sum = cycles.reduce((a, c) => ({ nx: a.nx + c.index.nx, ny: a.ny + c.index.ny }), { nx: 0, ny: 0 })
    expect(sum).toEqual({ nx: 0, ny: 0 })
  })

  it('flipping one bond breaks the ice rules at exactly its two endpoints (hydronium-like / hydroxide-like)', () => {
    const state = createDepolarizedTorus(4)
    const flipped = flipTorusEdge(state, { kind: 'h', index: 0 })
    const violations = findTorusViolations(flipped)
    expect(violations).toHaveLength(2)
    expect(violations.map((v) => v.out).sort()).toEqual([1, 3])
    expect(describeVertexBalance(3, 1)).toBe('hydronium')
    expect(describeVertexBalance(1, 3)).toBe('hydroxide')
    // flipping a wrap bond changes the index by ±2 and also breaks balance
    const wrapFlipped = flipTorusEdge(state, { kind: 'h', index: 3 })
    expect(findTorusViolations(wrapFlipped)).toHaveLength(2)
    expect(torusPolarizationIndex(wrapFlipped)).toEqual({ nx: -2, ny: 0 })
  })

  it('reversing a cycle preserves every ice rule and shifts the index by -2 * cycle index', () => {
    const state = createDepolarizedTorus(4)
    const cycles = decomposeTorusCycles(state)
    for (const c of cycles) {
      const next = reverseTorusCycle(state, c)
      expect(isTorusBalanced(next)).toBe(true)
      const idx = torusPolarizationIndex(next)
      expect(idx).toEqual({ nx: -2 * c.index.nx + 0, ny: -2 * c.index.ny + 0 })
    }
  })

  it('property check on random balanced states: coverage, balance and sum rule all hold', () => {
    for (const L of [4, 6]) {
      for (let seed = 1; seed <= 8; seed += 1) {
        const state = randomBalancedTorus(L, seed, 5)
        expect(isTorusBalanced(state)).toBe(true)
        const cycles = decomposeTorusCycles(state)
        const covered = cycles.reduce((a, c) => a + c.edges.length, 0)
        expect(covered).toBe(2 * L * L)
        const sum = cycles.reduce((a, c) => ({ nx: a.nx + c.index.nx, ny: a.ny + c.index.ny }), { nx: 0, ny: 0 })
        expect(sum).toEqual(torusPolarizationIndex(state))
        for (const c of cycles) {
          const recomputed = c.edges.reduce(
            (a, e) => {
              const w = wrapContribution(state, e)
              return { nx: a.nx + w.nx, ny: a.ny + w.ny }
            },
            { nx: 0, ny: 0 },
          )
          expect(recomputed).toEqual(c.index)
        }
      }
    }
  })

  it('stage 1 random re-assignment of cycle directions hits even targets on the 4x4 torus', () => {
    const state = createDepolarizedTorus(4)
    for (const target of [{ nx: 0, ny: 4 }, { nx: 4, ny: 0 }, { nx: 4, ny: 4 }]) {
      const res = stage1RandomSearch(state, target, 1000, 114)
      expect(res.distance).toBe(0)
      expect(res.index).toEqual(target)
      expect(isTorusBalanced(res.state)).toBe(true)
      expect(torusPolarizationIndex(res.state)).toEqual(target)
      expect(res.trials).toBe(1000)
      expect(res.cycles).toBe(8)
    }
  })

  it('stage 2 greedy cycle reversal reaches (0,4), (4,0) and (4,4) monotonically within budget', () => {
    const state = createDepolarizedTorus(4)
    for (const [target, accepted] of [
      [{ nx: 0, ny: 4 }, 2],
      [{ nx: 4, ny: 0 }, 2],
      [{ nx: 4, ny: 4 }, 4],
    ] as const) {
      const res = stage2GreedySearch(state, target, 500, 114)
      expect(res.reached).toBe(true)
      expect(res.index).toEqual(target)
      expect(res.accepted).toBe(accepted)
      expect(res.trials).toBeGreaterThanOrEqual(res.accepted)
      expect(res.distance).toBe(0)
      expect(isTorusBalanced(res.state)).toBe(true)
      expect(torusPolarizationIndex(res.state)).toEqual(target)
    }
  })

  it('stage 2 respects a tiny trial budget and reports not reached', () => {
    const state = createDepolarizedTorus(4)
    const res = stage2GreedySearch(state, { nx: 4, ny: 4 }, 1, 114)
    expect(res.trials).toBeLessThanOrEqual(1)
    expect(res.reached).toBe(false)
    expect(isTorusBalanced(res.state)).toBe(true)
  })
})

describe('Section 3.4 — cage labels and Euler counts for CS-II cages A12 / A16', () => {
  it('A12 (12 pentagons) closes with 20 vertices / 30 edges; A16 (12 pentagons + 4 hexagons) with 28 / 42', () => {
    expect(cageEuler(12, 0)).toEqual({
      faces: 12,
      edges: 30,
      vertices: 20,
      valid: true,
      eulerCharacteristic: 2,
    })
    expect(cageEuler(12, 4)).toEqual({
      faces: 16,
      edges: 42,
      vertices: 28,
      valid: true,
      eulerCharacteristic: 2,
    })
    expect(cageEuler(12, 2)).toEqual({
      faces: 14,
      edges: 36,
      vertices: 24,
      valid: true,
      eulerCharacteristic: 2,
    })
  })

  it('rejects face counts whose edge count is not an integer', () => {
    expect(cageEuler(1, 0).valid).toBe(false)
    expect(cageEuler(1, 1).valid).toBe(false)
    expect(cageEuler(3, 1).valid).toBe(false)
  })

  it('labels cages with the A prefix and an optional tie-breaking letter', () => {
    expect(cageLabel(12)).toBe('A12')
    expect(cageLabel(16)).toBe('A16')
    expect(cageLabel(12, 'a')).toBe('A12a')
  })
})

describe('Section 4.1 — CLI builder reproduces the paper commands verbatim', () => {
  const base = {
    unitcell: 'one' as const,
    rep: [2, 2, 2] as const,
    layers: 'hh',
    guests: { A12: false, A16: false },
    exporter: 'gromacs' as const,
  }

  it('ice Ih example', () => {
    expect(buildGeniceCommand(base)).toBe('genice3 one --rep 2 2 2 -e gromacs > ice.gro')
  })

  it('CS-II methane hydrate example', () => {
    expect(
      buildGeniceCommand({
        ...base,
        unitcell: 'CS2',
        guests: { A12: true, A16: true },
      }),
    ).toBe('genice3 CS2 --rep 2 2 2 -g A12=me -g A16=me -e gromacs > cs2.gro')
  })

  it('strongly polarized 6x6x6 example (paper wraps it over three lines)', () => {
    expect(
      buildGeniceCommand({
        ...base,
        rep: [6, 6, 6],
        seed: 114,
        polLoop1: 1000,
        polLoop2: 10000,
        targetPol: [0, 0, 72],
      }),
    ).toBe(
      'genice3 one --layers hh --rep 6 6 6 --seed 114 --pol_loop_1 1000 --pol_loop_2 10000 --target_polarization 0 0 72 -e gromacs > polarized.gro',
    )
  })

  it('a non-default stacking sequence emits --layers; CS2 ignores layers and respects guest toggles', () => {
    expect(buildGeniceCommand({ ...base, layers: 'hc' })).toContain('--layers hc')
    expect(buildGeniceCommand({ ...base, unitcell: 'CS2', guests: { A12: true, A16: false } })).toBe(
      'genice3 CS2 --rep 2 2 2 -g A12=me -e gromacs > cs2.gro',
    )
  })

  it('the `one` cell holds 16 waters (3456 / 6^3) and rep scales it cubically', () => {
    expect(ONE_CELL_WATERS).toBe(16)
    expect(ONE_CELL_WATERS * 6 ** 3).toBe(3456)
    expect(ONE_CELL_WATERS * 2 ** 3).toBe(128)
  })
})

describe('Section 3.5 — CIF hydrogen-site classification', () => {
  it('no H or two half-occupied H -> solver decides; one fully occupied H -> fixed edge', () => {
    expect(classifyCifHydrogens([])).toBe('solver')
    expect(classifyCifHydrogens([0.5, 0.5])).toBe('solver')
    expect(classifyCifHydrogens([0, 0.5, 0.5])).toBe('solver')
    expect(classifyCifHydrogens([1])).toBe('fixed')
    expect(classifyCifHydrogens([0.98])).toBe('fixed')
    expect(classifyCifHydrogens([0.5])).toBe('unexpected')
    expect(classifyCifHydrogens([1, 1])).toBe('unexpected')
    expect(classifyCifHydrogens([0.7, 0.3])).toBe('unexpected')
  })
})
