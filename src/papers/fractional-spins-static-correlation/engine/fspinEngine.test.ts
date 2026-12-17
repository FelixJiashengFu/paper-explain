import { describe, expect, it } from 'vitest'
import {
  bindingMinimum,
  bindingPlateau,
  boronSphericalFraction,
  boronWeights,
  clamp,
  constancyDeviation,
  dissociationAgreement,
  ensembleVariationalCheck,
  fractionalSpinState,
  halfCurvePeak,
  interpolateCurve,
  isSphericalBoron,
  mirrorHalfCurve,
  niceTicks,
  staticCorrelationError,
} from './fspinEngine'
import {
  FIG1_DATA,
  FIG2_MOLECULES,
  FIG2_R,
  FIG2_X,
  FIG3_DATA,
  FIG4_FUNCTIONALS,
  FUNCTIONAL_KEYS,
} from '../data/fspinData'

const SPINS = [0.5, 1, 1.5, 3]

describe('Fractional-spin ensemble arithmetic (Eqs. 2, 4, 6)', () => {
  it('reproduces the H-atom doublet limits: gamma = 0, +1/2, -1/2', () => {
    const mid = fractionalSpinState(0.5, 0)
    expect(mid.wPlus).toBeCloseTo(0.5, 12)
    expect(mid.wMinus).toBeCloseTo(0.5, 12)
    expect(mid.nAlpha).toBeCloseTo(0.5, 12)
    expect(mid.nBeta).toBeCloseTo(0.5, 12)
    expect(mid.shellAlpha).toBeCloseTo(0.5, 12)
    expect(mid.shellBeta).toBeCloseTo(0.5, 12)
    expect(mid.netSpinZ).toBeCloseTo(0, 12)

    const up = fractionalSpinState(0.5, 0.5)
    expect(up.wPlus).toBeCloseTo(1, 12)
    expect(up.wMinus).toBeCloseTo(0, 12)
    expect(up.nAlpha).toBeCloseTo(1, 12)
    expect(up.nBeta).toBeCloseTo(0, 12)
    expect(up.netSpinZ).toBeCloseTo(1, 12)

    const down = fractionalSpinState(0.5, -0.5)
    expect(down.wPlus).toBeCloseTo(0, 12)
    expect(down.wMinus).toBeCloseTo(1, 12)
    expect(down.nAlpha).toBeCloseTo(0, 12)
    expect(down.nBeta).toBeCloseTo(1, 12)
    expect(down.netSpinZ).toBeCloseTo(-1, 12)
  })

  it('splits the 2S degenerate HOMOs evenly for the N atom (S = 3/2)', () => {
    const mid = fractionalSpinState(1.5, 0)
    expect(mid.homoCouples).toBe(3)
    expect(mid.nAlpha).toBeCloseTo(0.5, 12)
    expect(mid.nBeta).toBeCloseTo(0.5, 12)
    expect(mid.shellAlpha).toBeCloseTo(1.5, 12)
    expect(mid.shellBeta).toBeCloseTo(1.5, 12)
    expect(mid.netSpinZ).toBeCloseTo(0, 12)

    const quarter = fractionalSpinState(1.5, 0.75)
    expect(quarter.x).toBeCloseTo(0.25, 12)
    expect(quarter.nAlpha).toBeCloseTo(0.75, 12)
    expect(quarter.nBeta).toBeCloseTo(0.25, 12)
    expect(quarter.shellAlpha).toBeCloseTo(2.25, 12)
    expect(quarter.shellBeta).toBeCloseTo(0.75, 12)
    expect(quarter.netSpinZ).toBeCloseTo(1.5, 12)

    const full = fractionalSpinState(1.5, 1.5)
    expect(full.shellAlpha).toBeCloseTo(3, 12)
    expect(full.shellBeta).toBeCloseTo(0, 12)
    expect(full.netSpinZ).toBeCloseTo(3, 12)
  })

  it('conserves weight, electrons and net spin across every S and gamma', () => {
    for (const S of SPINS) {
      for (let k = -10; k <= 10; k += 1) {
        const gamma = (S * k) / 10
        const st = fractionalSpinState(S, gamma)
        expect(st.valid).toBe(true)
        expect(st.wPlus + st.wMinus).toBeCloseTo(1, 12)
        expect(st.wPlus).toBeGreaterThanOrEqual(-1e-12)
        expect(st.wMinus).toBeGreaterThanOrEqual(-1e-12)
        expect(st.nAlpha + st.nBeta).toBeCloseTo(1, 12)
        expect(st.shellAlpha + st.shellBeta).toBeCloseTo(2 * S, 12)
        expect(st.netSpinZ).toBeCloseTo(2 * gamma, 12)
        expect(st.homoCouples).toBe(Math.round(2 * S))
      }
    }
  })

  it('flags gamma outside [-S, S] as invalid', () => {
    expect(fractionalSpinState(1, 1.01).valid).toBe(false)
    expect(fractionalSpinState(1, -1.01).valid).toBe(false)
    expect(fractionalSpinState(0, 0).valid).toBe(false)
  })
})

describe('Constancy and SCE definitions (Eqs. 3, 7, 8)', () => {
  it('measures the constancy violation as the spread of the fractional-spin curve', () => {
    expect(constancyDeviation([0, 0, 0, 0])).toBe(0)
    expect(constancyDeviation([0, 70, 43.9])).toBe(70)
    expect(constancyDeviation([5])).toBe(0)
  })

  it('defines SCE as E[rho_fs(S,0)] - E[rho(S,S)]', () => {
    expect(staticCorrelationError(185.6, 0)).toBeCloseTo(185.6, 12)
    expect(staticCorrelationError(-67.3, -130.4)).toBeCloseTo(63.1, 12)
  })
})

describe('B-atom spatial-degeneracy mixing (Eq. 11)', () => {
  it('gives (0, 0, 1) at delta = 0, equal thirds at delta = 2/3, and (1/2, 1/2, 0) at delta = 1', () => {
    const w0 = boronWeights(0)
    expect(w0[0]).toBeCloseTo(0, 12)
    expect(w0[1]).toBeCloseTo(0, 12)
    expect(w0[2]).toBeCloseTo(1, 12)

    const wSph = boronWeights(2 / 3)
    expect(wSph[0]).toBeCloseTo(1 / 3, 12)
    expect(wSph[1]).toBeCloseTo(1 / 3, 12)
    expect(wSph[2]).toBeCloseTo(1 / 3, 12)

    const w1 = boronWeights(1)
    expect(w1[0]).toBeCloseTo(0.5, 12)
    expect(w1[1]).toBeCloseTo(0.5, 12)
    expect(w1[2]).toBeCloseTo(0, 12)
  })

  it('reaches full sphericity only at delta = 2/3', () => {
    expect(boronSphericalFraction(2 / 3)).toBeCloseTo(1, 12)
    expect(boronSphericalFraction(0)).toBeCloseTo(0, 12)
    expect(boronSphericalFraction(1)).toBeCloseTo(0, 12)
    expect(boronSphericalFraction(1 / 3)).toBeCloseTo(0.25, 12)
    expect(isSphericalBoron(2 / 3)).toBe(true)
    expect(isSphericalBoron(0.66)).toBe(false)
  })
})

describe('Ensemble variational principle (Appendix A, Eqs. A3-A6)', () => {
  it('saturates E0 only when every occupied state is a ground state', () => {
    const ground = ensembleVariationalCheck([0, 5, 12], [1, 0, 0])
    expect(ground.energy).toBeCloseTo(0, 12)
    expect(ground.gap).toBeCloseTo(0, 12)
    expect(ground.isGround).toBe(true)
    expect(ground.excitedWeight).toBeCloseTo(0, 12)

    const mixed = ensembleVariationalCheck([0, 5, 12], [0.5, 0.5, 0])
    expect(mixed.energy).toBeCloseTo(2.5, 12)
    expect(mixed.gap).toBeCloseTo(2.5, 12)
    expect(mixed.isGround).toBe(false)
    expect(mixed.excitedWeight).toBeCloseTo(0.5, 12)
  })

  it('never falls below E0 for any convex weights', () => {
    const energies = [0, 4, 9]
    for (let i = 0; i <= 20; i += 1) {
      for (let j = 0; j <= 20 - i; j += 1) {
        const c1 = i / 20
        const c2 = j / 20
        const c0 = 1 - c1 - c2
        const res = ensembleVariationalCheck(energies, [c0, c1, c2])
        expect(res.weightsValid).toBe(true)
        expect(res.gap).toBeGreaterThanOrEqual(-1e-12)
        expect(res.isGround).toBe(c1 === 0 && c2 === 0)
      }
    }
  })

  it('rejects weights that do not sum to one or turn negative', () => {
    expect(ensembleVariationalCheck([0, 1], [0.4, 0.4]).weightsValid).toBe(false)
    expect(ensembleVariationalCheck([0, 1], [-0.2, 1.2]).weightsValid).toBe(false)
    expect(ensembleVariationalCheck([0, 1], [0.5, 0.5]).weightsValid).toBe(true)
  })
})

describe('Curve helpers', () => {
  it('interpolates digitised curves linearly, clamps at the ends and skips nulls', () => {
    const xs = [0, 0.1, 0.2]
    const ys = [10, null, 30]
    expect(interpolateCurve(xs, ys, -1)).toBe(10)
    expect(interpolateCurve(xs, ys, 0.05)).toBeCloseTo(15, 12)
    expect(interpolateCurve(xs, ys, 0.2)).toBe(30)
    expect(interpolateCurve(xs, ys, 9)).toBe(30)
    expect(interpolateCurve(xs, [1, 2, 3], 0.15)).toBeCloseTo(2.5, 12)
  })

  it('mirrors a half-curve into a symmetric full curve with zero endpoints', () => {
    const half = [10, 8, 5, 0]
    const { xs, ys } = mirrorHalfCurve(half)
    expect(xs).toHaveLength(7)
    expect(ys).toHaveLength(7)
    expect(xs[0]).toBeCloseTo(-0.5, 12)
    expect(xs[6]).toBeCloseTo(0.5, 12)
    expect(ys[0]).toBe(0)
    expect(ys[6]).toBe(0)
    expect(ys[3]).toBe(10)
    for (let i = 0; i < 3; i += 1) {
      expect(ys[i]).toBeCloseTo(ys[6 - i], 12)
    }
  })

  it('finds the binding minimum, plateau and peak', () => {
    const min = bindingMinimum([1, 2, 3], [4, -9, 2])
    expect(min).toEqual({ R: 2, value: -9 })
    expect(bindingPlateau([1, 2, null])).toBe(2)
    expect(halfCurvePeak([185.6, 181.9, 0])).toBe(185.6)
  })

  it('generates nice axis ticks and clamps values', () => {
    expect(niceTicks(0, 200, 4)).toEqual([0, 50, 100, 150, 200])
    expect(niceTicks(-150, 200, 5)[0]).toBe(-150)
    expect(clamp(5, 0, 1)).toBe(1)
    expect(clamp(-2, 0, 1)).toBe(0)
  })
})

describe('Digitised figure data integrity (Figs. 1-4)', () => {
  it('Fig. 1: fractional-spin curves are symmetric, vanish at ±1/2 and peak at HF > B3LYP > LDA', () => {
    for (const key of FUNCTIONAL_KEYS) {
      const half = FIG1_DATA.h[key]
      expect(half).toHaveLength(FIG1_DATA.gamma.length)
      expect(half[half.length - 1]).toBe(0)
      for (let i = 1; i < half.length; i += 1) {
        expect(half[i]).toBeLessThanOrEqual(half[i - 1] + 1.5)
      }
      const full = mirrorHalfCurve(half)
      expect(full.ys[0]).toBe(0)
      expect(full.ys[full.ys.length - 1]).toBe(0)
      expect(full.xs).toHaveLength(21)
    }
    expect(FIG1_DATA.h.HF[0]).toBeGreaterThan(FIG1_DATA.h.B3LYP[0])
    expect(FIG1_DATA.h.B3LYP[0]).toBeGreaterThan(FIG1_DATA.h.LDA[0])
    expect(FIG1_DATA.h.HF[0]).toBeGreaterThan(180)
    expect(FIG1_DATA.h.LDA[0]).toBeLessThan(46)
  })

  it('Fig. 1: H2 dissociation plateaus match the ordering HF > B3LYP > LDA', () => {
    const plateaus = FUNCTIONAL_KEYS.map((k) => bindingPlateau(FIG1_DATA.h2[k]))
    expect(plateaus[0]).toBeGreaterThan(plateaus[1])
    expect(plateaus[1]).toBeGreaterThan(plateaus[2])
    expect(plateaus[2]).toBeGreaterThan(40)
    const minHf = bindingMinimum(FIG1_DATA.R, FIG1_DATA.h2.HF)
    expect(minHf.R).toBeLessThan(1)
    expect(minHf.value).toBeLessThan(-70)
  })

  it('Fig. 2: every molecule has symmetric atom curves ending at zero with HF > B3LYP > LDA', () => {
    expect(FIG2_MOLECULES.map((m) => m.id)).toEqual(['C2', 'N2', 'Cr2'])
    expect(FIG2_MOLECULES.map((m) => m.homoCouples)).toEqual([2, 3, 6])
    for (const mol of FIG2_MOLECULES) {
      for (const key of FUNCTIONAL_KEYS) {
        expect(mol.mol[key]).toHaveLength(FIG2_R.length)
        const half = mol.atomCurves[key]
        expect(half).toHaveLength(FIG2_X.length)
        expect(half[half.length - 1]).toBe(0)
        for (let i = 1; i < half.length; i += 1) {
          expect(half[i]).toBeLessThanOrEqual(half[i - 1] + 2.5)
        }
      }
      expect(mol.atomCurves.HF[0]).toBeGreaterThan(mol.atomCurves.B3LYP[0])
      expect(mol.atomCurves.B3LYP[0]).toBeGreaterThan(mol.atomCurves.LDA[0])
    }
  })

  it('Fig. 2: atomic SCE grows with bond order H < C < N < Cr (HF)', () => {
    const peaks = [FIG1_DATA.h.HF[0], ...FIG2_MOLECULES.map((m) => m.atomCurves.HF[0])]
    expect(peaks).toHaveLength(4)
    for (let i = 1; i < peaks.length; i += 1) {
      expect(peaks[i]).toBeGreaterThan(peaks[i - 1])
    }
    expect(peaks[3]).toBeGreaterThan(1300)
  })

  it('Fig. 2: Cr2 reproduces the paper’s binding verdict (HF/B3LYP unbound, LDA shallow well)', () => {
    const cr2 = FIG2_MOLECULES.find((m) => m.id === 'Cr2')!
    const hfMin = bindingMinimum(FIG2_R, cr2.mol.HF)
    const b3Min = bindingMinimum(FIG2_R, cr2.mol.B3LYP)
    const ldaMin = bindingMinimum(FIG2_R, cr2.mol.LDA)
    expect(hfMin.value).toBeGreaterThan(400)
    expect(b3Min.value).toBeGreaterThan(0)
    expect(ldaMin.value).toBeLessThan(0)
    expect(ldaMin.value).toBeGreaterThan(-80)
    expect(ldaMin.R).toBeGreaterThan(1.2)
    expect(ldaMin.R).toBeLessThan(2)
  })

  it('Figs. 1-2: atom peaks sit within 15% of the molecular dissociation plateaus', () => {
    const cases: Array<[number, number, string]> = [
      [FIG1_DATA.h.HF[0], bindingPlateau(FIG1_DATA.h2.HF), 'H/H2 HF'],
      [FIG1_DATA.h.B3LYP[0], bindingPlateau(FIG1_DATA.h2.B3LYP), 'H/H2 B3LYP'],
      [FIG1_DATA.h.LDA[0], bindingPlateau(FIG1_DATA.h2.LDA), 'H/H2 LDA'],
    ]
    for (const mol of FIG2_MOLECULES) {
      for (const key of FUNCTIONAL_KEYS) {
        cases.push([mol.atomCurves[key][0], bindingPlateau(mol.mol[key]), `${mol.id} ${key}`])
      }
    }
    for (const [peak, plateau, label] of cases) {
      const { ratio } = dissociationAgreement(peak, plateau)
      expect(ratio, label).toBeGreaterThan(0.9)
      expect(ratio, label).toBeLessThan(1.2)
    }
    // Documented caveat: the figure does NOT support a literal "exactly" or "x2" reading.
    const h = dissociationAgreement(FIG1_DATA.h.HF[0], bindingPlateau(FIG1_DATA.h2.HF))
    expect(h.relDiff).toBeGreaterThan(0.1)
    expect(h.relDiff).toBeLessThan(0.16)
  })

  it('Fig. 3: B-atom curves vanish at delta = 0, peak near delta = 0.7, LDA stays within 2 kcal/mol', () => {
    expect(FIG3_DATA.delta).toHaveLength(21)
    const hfPeak = Math.max(...FIG3_DATA.curves.HF)
    const b3Peak = Math.max(...FIG3_DATA.curves.B3LYP)
    const ldaPeak = Math.max(...FIG3_DATA.curves.LDA)
    expect(hfPeak).toBeGreaterThan(70)
    expect(hfPeak).toBeLessThan(80)
    expect(b3Peak).toBeGreaterThan(18)
    expect(b3Peak).toBeLessThan(21)
    expect(ldaPeak).toBeLessThanOrEqual(2)
    for (const key of FUNCTIONAL_KEYS) {
      expect(FIG3_DATA.curves[key][0]).toBe(0)
    }
    const atSpherical = {
      HF: interpolateCurve(FIG3_DATA.delta, FIG3_DATA.curves.HF, 2 / 3),
      B3LYP: interpolateCurve(FIG3_DATA.delta, FIG3_DATA.curves.B3LYP, 2 / 3),
      LDA: interpolateCurve(FIG3_DATA.delta, FIG3_DATA.curves.LDA, 2 / 3),
    }
    expect(atSpherical.HF).toBeCloseTo(74.4, 0)
    expect(atSpherical.B3LYP).toBeCloseTo(19.3, 0)
    expect(atSpherical.LDA).toBeCloseTo(1.5, 0)
  })

  it('Fig. 4: 11 functionals sorted by descending error with LDA smallest and DE-improved functionals high', () => {
    expect(FIG4_FUNCTIONALS).toHaveLength(11)
    for (let i = 1; i < FIG4_FUNCTIONALS.length; i += 1) {
      expect(FIG4_FUNCTIONALS[i - 1].value).toBeGreaterThanOrEqual(FIG4_FUNCTIONALS[i].value)
    }
    const byName = new Map(FIG4_FUNCTIONALS.map((f) => [f.name, f]))
    expect(byName.get('HF')!.value).toBeCloseTo(185.7, 1)
    expect(byName.get('LDA')!.value).toBeCloseTo(43.6, 1)
    expect(byName.get('B3LYP')!.value).toBeCloseTo(70.0, 1)
    expect(byName.get('MCY3')!.value).toBeGreaterThan(140)
    expect(byName.get('rCAMB3LYP')!.value).toBeGreaterThan(140)
    expect(byName.get('MCY3')!.value).toBeGreaterThan(byName.get('B3LYP')!.value)
    expect(byName.get('LDA')!.value).toBeLessThan(byName.get('PBE')!.value)
    for (const f of FIG4_FUNCTIONALS) {
      expect(f.value).toBeGreaterThan(40)
      expect(f.noteZh.length).toBeGreaterThan(0)
      expect(f.noteEn.length).toBeGreaterThan(0)
    }
  })
})
