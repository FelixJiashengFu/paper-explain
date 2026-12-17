import { describe, expect, it } from 'vitest'
import {
  ABLATION_VARIANTS,
  BBB_DISCREPANCY,
  BICYCLOBUTANE_ERRORS,
  BICYCLOBUTANE_SPIN,
  BENCHMARK_ROWS,
  DATASET_COUNTS,
  DIPOLE_ERRORS,
  HOMO_IP_DEVIATION,
  HOMO_IP_ELEMENTS,
  TABLE_S1_COL_STD,
  TABLE_S1_ROWS,
  TABLE_S6_FUNCTIONALS,
  TABLE_S6_ROWS,
} from '../data/dm21Data'
import {
  FEATURE_GROUPS,
  STRETCH_PRESETS,
  evToKcal,
  kcalToEv,
  mean,
  populationStd,
  reportedAblationVariant,
  reportedScfDeltaEPt2,
  teachFcDeviation,
  teachFcMaxSag,
  teachFsArch,
  teachHumpHeight,
  teachMlpParameterCount,
  teachMorse,
  teachOptimalRotationAngle,
  teachPiecewiseLinear,
  teachRotationEnergy,
  teachScfDeltaEExact2Level,
  teachStretchAsymptote,
  teachStretchEnergy,
  teachTwoSiteDimer,
  teachTwoSiteEnergy,
} from './dm21Engine'

describe('Dataset arithmetic (main text + Fig. S2)', () => {
  it('FC 570 + FS 504 = 1074 constraint entries, 1161 + 1074 = 2235 training reactions', () => {
    const count = (name: string) => DATASET_COUNTS.find((d) => d.name === name)!.count
    expect(count('Fractional Charge')).toBe(570)
    expect(count('Fractional Spin')).toBe(504)
    expect(count('Fractional Charge') + count('Fractional Spin')).toBe(1074)
    expect(1161 + 1074).toBe(2235)
  })

  it('UEG set: 4950 lower-half-plane + 100 polarised + 100 diagonal = 5150', () => {
    expect(4950 + 100 + 100).toBe(5150)
    expect(DATASET_COUNTS.find((d) => d.name.startsWith('UEG'))!.count).toBe(5150)
  })
})

describe('Fig. 4B headline benchmarks', () => {
  it('DM21 is best on all three metrics, with the printed values', () => {
    const dm21 = BENCHMARK_ROWS.find((r) => r.key === 'DM21')!
    expect(dm21.gmtkn55).toBe(1.5)
    expect(dm21.bbb).toBe(13.2)
    expect(dm21.qm9).toBe(1.66)
    for (const metric of ['gmtkn55', 'bbb', 'qm9'] as const) {
      const min = Math.min(...BENCHMARK_ROWS.map((r) => r[metric]))
      expect(dm21[metric]).toBe(min)
    }
  })

  it('BBB gap is the dramatic one: hybrids 52.90–70.28 vs DM21 13.20', () => {
    const hybrids = BENCHMARK_ROWS.filter((r) => r.kind !== 'dm21')
    expect(Math.min(...hybrids.map((r) => r.bbb))).toBe(52.9)
    expect(Math.max(...hybrids.map((r) => r.bbb))).toBe(70.28)
    expect(70.28 / 13.2).toBeGreaterThan(5)
  })
})

describe('Table S6 — GMTKN55 subsets (p. 59)', () => {
  it('every row has one value per functional column and MOM matches Fig. 4B', () => {
    for (const row of TABLE_S6_ROWS) {
      expect(row.values).toHaveLength(TABLE_S6_FUNCTIONALS.length)
    }
    const mom = TABLE_S6_ROWS.find((r) => r.key === 'MOM')!
    const byName = (name: string) => mom.values[TABLE_S6_FUNCTIONALS.indexOf(name as never)]
    expect(byName('DM21')).toBe(1.5)
    expect(byName('PW6B95:D3BJ')).toBe(1.98)
    expect(byName('DSD-PBEP86:D3BJ')).toBe(1.35)
    expect(byName('DM21mu')).toBe(1.25)
  })

  it('WTMAD rows put DM21 between the best hybrid and the double hybrid', () => {
    const w1 = TABLE_S6_ROWS.find((r) => r.key === 'WTMAD-1')!.values
    const w2 = TABLE_S6_ROWS.find((r) => r.key === 'WTMAD-2')!.values
    const idx = (n: string) => TABLE_S6_FUNCTIONALS.indexOf(n as never)
    // DM21 1.99 / 3.97; double hybrid 1.81 / 3.16; best hybrid PW6B95 2.99 / 5.49
    expect(w1[idx('DM21')]).toBe(1.99)
    expect(w1[idx('DSD-PBEP86:D3BJ')]).toBe(1.81)
    expect(w1[idx('PW6B95:D3BJ')]).toBe(2.99)
    expect(w2[idx('DM21')]).toBe(3.97)
    expect(w2[idx('DSD-PBEP86:D3BJ')]).toBe(3.16)
    expect(w2[idx('PW6B95:D3BJ')]).toBe(5.49)
    expect(w1[idx('DM21')]).toBeGreaterThan(w1[idx('DSD-PBEP86:D3BJ')])
    expect(w1[idx('DM21')]).toBeLessThan(w1[idx('PW6B95:D3BJ')])
  })

  it('MB16-43 discrepancy is real in the data: DM21 6.65, only DM21mu (4.46) is under 5', () => {
    const mb = TABLE_S6_ROWS.find((r) => r.key === 'MB16-43')!.values
    const idx = (n: string) => TABLE_S6_FUNCTIONALS.indexOf(n as never)
    expect(mb[idx('DM21')]).toBe(6.65)
    expect(mb[idx('DM21m')]).toBe(5.35)
    expect(mb[idx('DM21mc')]).toBe(5.79)
    expect(mb[idx('DM21mu')]).toBe(4.46)
    expect(mb[idx('ωB97X-V')]).toBe(32.51)
    expect(mb[idx('SCAN:D3BJ')]).toBe(16.56)
    const underFive = TABLE_S6_FUNCTIONALS.filter((_, i) => mb[i] < 5)
    expect(underFive).toEqual(['DM21mu'])
  })

  it('SIE4x4 is a DM21 strength: 4.92 is the lowest of all 12 columns', () => {
    const row = TABLE_S6_ROWS.find((r) => r.key === 'SIE4x4')!.values
    expect(row[TABLE_S6_FUNCTIONALS.indexOf('DM21')]).toBe(4.92)
    expect(Math.min(...row)).toBe(4.92)
  })

  it('C60ISO is a DM21 weak spot: 11.35 vs DM21mu 1.42', () => {
    const row = TABLE_S6_ROWS.find((r) => r.key === 'C60ISO')!.values
    const idx = (n: string) => TABLE_S6_FUNCTIONALS.indexOf(n as never)
    expect(row[idx('DM21')]).toBe(11.35)
    expect(row[idx('DM21mu')]).toBe(1.42)
    expect(row[idx('DM21')]).toBeGreaterThan(row[idx('B3LYP:D3BJ')])
  })
})

describe('Fig. S4 — constraint ablation', () => {
  it('matrix lookup reproduces the four trained variants and rejects others', () => {
    expect(reportedAblationVariant(true, true, false)).toBe('DM21')
    expect(reportedAblationVariant(false, false, false)).toBe('DM21m')
    expect(reportedAblationVariant(true, false, false)).toBe('DM21mc')
    expect(reportedAblationVariant(false, false, true)).toBe('DM21mu')
    expect(reportedAblationVariant(true, true, true)).toBeNull()
    expect(reportedAblationVariant(true, false, true)).toBeNull()
    expect(reportedAblationVariant(false, true, false)).toBeNull()
    for (const v of ABLATION_VARIANTS) {
      expect(reportedAblationVariant(v.fc, v.fs, v.ueg)).toBe(v.id)
    }
  })

  it('both FC and FS are needed for BBB: dropping either sends BBB to ~50+', () => {
    const byId = (id: string) => ABLATION_VARIANTS.find((v) => v.id === id)!
    expect(byId('DM21').bbb).toBe(15.55)
    for (const id of ['DM21m', 'DM21mc', 'DM21mu']) {
      expect(byId(id).bbb).toBeGreaterThan(50)
    }
    // UEG helps QM9: DM21mu 1.01 is the lowest of the four
    expect(byId('DM21mu').qm9).toBe(1.01)
    expect(Math.min(...ABLATION_VARIANTS.map((v) => v.qm9))).toBe(1.01)
  })

  it('records the BBB discrepancy between Fig. 4B and Fig. S4B', () => {
    expect(BBB_DISCREPANCY.fig4b).toBe(13.2)
    expect(BBB_DISCREPANCY.figS4b).toBe(15.55)
    expect(BBB_DISCREPANCY.fig4b).not.toBe(BBB_DISCREPANCY.figS4b)
  })
})

describe('Table S4 — bicyclobutane barrier errors (kcal/mol)', () => {
  const maxAbs = (r: (typeof BICYCLOBUTANE_ERRORS)[number]) =>
    Math.max(Math.abs(r.conrotFwd), Math.abs(r.conrotBwd), Math.abs(r.disrotFwd), Math.abs(r.disrotBwd))

  it('only DM21 keeps all four errors within 4 kcal/mol (max 2.67)', () => {
    const within = BICYCLOBUTANE_ERRORS.filter((r) => maxAbs(r) <= 4)
    expect(within.map((r) => r.name)).toEqual(['DM21'])
    const dm21 = BICYCLOBUTANE_ERRORS.find((r) => r.name === 'DM21')!
    expect(maxAbs(dm21)).toBeCloseTo(2.67, 9)
  })

  it('variants without FS blow up: DM21m 9.93, DM21mc 10.62, M06-2X 12.81', () => {
    const byName = (n: string) => BICYCLOBUTANE_ERRORS.find((r) => r.name === n)!
    expect(maxAbs(byName('DM21m'))).toBeCloseTo(9.93, 9)
    expect(maxAbs(byName('DM21mc'))).toBeCloseTo(10.62, 9)
    expect(maxAbs(byName('M06-2X'))).toBeCloseTo(12.81, 9)
    expect(maxAbs(byName('ωB97X-V'))).toBeCloseTo(11.89, 9)
  })

  it('⟨S²⟩ printed in Table S5: conrotatory 0.29, disrotatory 1.00', () => {
    expect(BICYCLOBUTANE_SPIN.conrotatory).toBe(0.29)
    expect(BICYCLOBUTANE_SPIN.disrotatory).toBe(1.0)
  })
})

describe('Table S3 — dipole-moment errors', () => {
  it('DM21 has the lowest RMSD and lowest MAX error of the ten rows', () => {
    const dm21 = DIPOLE_ERRORS.find((r) => r.name === 'DM21')!
    expect(dm21.rmsd).toBe(4.62)
    expect(dm21.max).toBe(18.3)
    expect(dm21.rmsd).toBe(Math.min(...DIPOLE_ERRORS.map((r) => r.rmsd)))
    expect(dm21.max).toBe(Math.min(...DIPOLE_ERRORS.map((r) => r.max)))
  })

  it('DM21 beats B3LYP on every dipole metric (4.62/3.20/18.30 vs 7.13/4.11/45.66)', () => {
    const b3 = DIPOLE_ERRORS.find((r) => r.name === 'B3LYP')!
    expect(b3.rmsd).toBe(7.13)
    expect(b3.mae).toBe(4.11)
    expect(b3.max).toBe(45.66)
    const dm21 = DIPOLE_ERRORS.find((r) => r.name === 'DM21')!
    expect(dm21.rmsd).toBeLessThan(b3.rmsd)
    expect(dm21.mae).toBeLessThan(b3.mae)
    expect(dm21.max).toBeLessThan(b3.max)
  })
})

describe('Fig. S7 — HOMO-projection deviations (eV)', () => {
  it('18 elements H–Ar; means reproduce the printed 3.7 (B3LYP) and 2.4 (DM21)', () => {
    expect(HOMO_IP_ELEMENTS).toHaveLength(18)
    expect(HOMO_IP_DEVIATION.b3lyp).toHaveLength(18)
    expect(HOMO_IP_DEVIATION.dm21).toHaveLength(18)
    expect(mean(HOMO_IP_DEVIATION.b3lyp)).toBeCloseTo(3.694, 3)
    expect(mean(HOMO_IP_DEVIATION.dm21)).toBeCloseTo(2.433, 3)
    expect(mean(HOMO_IP_DEVIATION.b3lyp)).toBeCloseTo(HOMO_IP_DEVIATION.reportedMean.b3lyp, 1)
    expect(mean(HOMO_IP_DEVIATION.dm21)).toBeCloseTo(HOMO_IP_DEVIATION.reportedMean.dm21, 1)
  })

  it('DM21 is better on average yet not on every atom (Be and F are worse)', () => {
    const worseForDm21: string[] = []
    HOMO_IP_ELEMENTS.forEach((el, i) => {
      if (HOMO_IP_DEVIATION.dm21[i] > HOMO_IP_DEVIATION.b3lyp[i]) worseForDm21.push(el)
    })
    expect(worseForDm21).toEqual(['Be', 'F'])
    expect(mean(HOMO_IP_DEVIATION.dm21)).toBeLessThan(mean(HOMO_IP_DEVIATION.b3lyp))
  })
})

describe('Table S1 — input-density vs energy-functional sensitivity', () => {
  it('reported st.dev. rows and columns are population standard deviations of the matrix', () => {
    for (const row of TABLE_S1_ROWS) {
      expect(populationStd(row.values)).toBeCloseTo(row.rowStd, 1)
      expect(Math.abs(populationStd(row.values) - row.rowStd)).toBeLessThan(0.011)
    }
    for (let c = 0; c < TABLE_S1_COL_STD.length; c += 1) {
      const col = TABLE_S1_ROWS.map((r) => r.values[c])
      expect(Math.abs(populationStd(col) - TABLE_S1_COL_STD[c])).toBeLessThan(0.011)
    }
  })

  it('energy functional choice matters ~12× more than input density (4.1 vs 0.33 kcal/mol)', () => {
    const meanEnergyStd = mean(TABLE_S1_ROWS.map((r) => r.rowStd))
    const meanDensityStd = mean(TABLE_S1_COL_STD)
    expect(meanEnergyStd).toBeGreaterThan(3.8)
    expect(meanDensityStd).toBeLessThan(0.4)
    expect(meanEnergyStd / meanDensityStd).toBeGreaterThan(10)
  })
})

describe('FC / FS curve models', () => {
  it('exact linear interpolation hits both integer endpoints', () => {
    expect(teachPiecewiseLinear(0, -10, -24)).toBe(-10)
    expect(teachPiecewiseLinear(1, -10, -24)).toBe(-24)
    expect(teachPiecewiseLinear(0.5, -10, -24)).toBe(-17)
  })

  it('convex FC sag is zero at the endpoints and deepest at f = 1/2 with κ/4', () => {
    const kappa = 2
    expect(teachFcDeviation(0, kappa)).toBeCloseTo(0, 12)
    expect(teachFcDeviation(1, kappa)).toBeCloseTo(0, 12)
    expect(teachFcDeviation(0.5, kappa)).toBeCloseTo(-kappa / 4, 12)
    expect(teachFcMaxSag(kappa)).toBe(kappa / 4)
    expect(teachFcDeviation(0.25, kappa)).toBeCloseTo(teachFcDeviation(0.75, kappa), 12)
    expect(teachFcDeviation(0.3, kappa)).toBeLessThan(0)
  })

  it('FS arch equals κ at the spin-delocalised midpoint and vanishes at γ = ±S', () => {
    const kappa = 3
    expect(teachFsArch(0, kappa)).toBe(kappa)
    expect(teachFsArch(1, kappa)).toBe(0)
    expect(teachFsArch(0.5, kappa)).toBeCloseTo(0.75 * kappa, 12)
    expect(teachFsArch(1.5, kappa)).toBe(0) // clamped beyond S
  })
})

describe('Two-site charged dimer model', () => {
  it('exact functional (κ = 0) localises strictly on the deeper-IP site', () => {
    const a = teachTwoSiteDimer(2, 0)
    expect(a.deltaStar).toBe(1)
    expect(a.regime).toBe('localized')
    expect(a.stabilizationEv).toBe(0)
    const b = teachTwoSiteDimer(-2, 0)
    expect(b.deltaStar).toBe(0)
    expect(b.regime).toBe('localized')
  })

  it('symmetric dimer (ΔIP = 0): any convexity spreads the hole 50:50, gain = −κ/2', () => {
    const r = teachTwoSiteDimer(0, 1)
    expect(r.deltaStar).toBe(0.5)
    expect(r.regime).toBe('symmetric')
    expect(r.stabilizationEv).toBeCloseTo(-0.5, 12)
    expect(r.stabilizationKcal).toBeCloseTo(-0.5 * 23.0605, 9)
  })

  it('partial delocalisation formula δ* = 1/2 + ΔIP/(4κ) and gain = −(2κ−|ΔIP|)²/(8κ)', () => {
    const r = teachTwoSiteDimer(1, 1)
    expect(r.regime).toBe('partial')
    expect(r.deltaStar).toBeCloseTo(0.75, 12)
    expect(r.stabilizationEv).toBeCloseTo(-0.125, 12)
    expect(r.criticalKappaEv).toBe(0.5)
  })

  it('threshold: |ΔIP| ≥ 2κ stays localised, just above it delocalises slightly', () => {
    const loc = teachTwoSiteDimer(3, 1.5)
    expect(loc.regime).toBe('localized')
    expect(loc.deltaStar).toBe(1)
    expect(loc.stabilizationEv).toBe(0)

    const del = teachTwoSiteDimer(3, 1.6)
    expect(del.regime).toBe('partial')
    expect(del.deltaStar).toBeCloseTo(0.5 + 3 / 6.4, 12)
    expect(del.stabilizationEv).toBeCloseTo(-(0.2 * 0.2) / (8 * 1.6), 12)
  })

  it('δ* really minimises the model energy (brute-force grid check)', () => {
    for (const [dip, kappa] of [
      [1, 1],
      [3, 1.6],
      [0.5, 2],
      [-1.5, 0.9],
      [0, 0.4],
    ] as const) {
      const r = teachTwoSiteDimer(dip, kappa)
      const atStar = teachTwoSiteEnergy(r.deltaStar, dip, kappa)
      for (let i = 0; i <= 200; i += 1) {
        const delta = i / 200
        expect(teachTwoSiteEnergy(delta, dip, kappa)).toBeGreaterThanOrEqual(atStar - 1e-12)
      }
      // Stabilisation is measured against the best localised endpoint.
      const bestLocalised = Math.min(teachTwoSiteEnergy(0, dip, kappa), teachTwoSiteEnergy(1, dip, kappa))
      expect(atStar - bestLocalised).toBeCloseTo(r.stabilizationEv, 10)
    }
  })

  it('delta* always stays inside [0, 1]', () => {
    for (let dip = -5; dip <= 5; dip += 0.25) {
      for (const kappa of [0, 0.1, 0.7, 2.5, 6]) {
        const { deltaStar } = teachTwoSiteDimer(dip, kappa)
        expect(deltaStar).toBeGreaterThanOrEqual(0)
        expect(deltaStar).toBeLessThanOrEqual(1)
      }
    }
  })
})

describe('MLP parameter budget (SI S1.2)', () => {
  it('11 → 256 → 6×256 → 3 gives 398,595 weights+biases ≈ 4×10⁵', () => {
    const p = teachMlpParameterCount()
    expect(p.inputLayer).toBe(11 * 256 + 256)
    expect(p.hiddenLayers).toBe(6 * (256 * 256 + 256))
    expect(p.outputLayer).toBe(256 * 3 + 3)
    expect(p.total).toBe(398595)
    expect(p.total).toBeGreaterThan(3.5e5)
    expect(p.total).toBeLessThan(4.5e5)
    expect(p.total + p.layerNormAffineIfPresent).toBe(402179)
  })

  it('feature groups add up to the 11 inputs of SI S1.1', () => {
    expect(FEATURE_GROUPS.reduce((acc, g) => acc + g.count, 0)).toBe(11)
    expect(FEATURE_GROUPS.map((g) => g.count)).toEqual([2, 3, 2, 4])
  })
})

describe('SCF gradient regularisation (Eq. S6)', () => {
  const base = { nOcc: 2, nVirt: 0, epsOcc: -0.5, epsVirt: 0.5, fockOv: 0.02 }

  it('PT2 δE is negative when an occupied orbital mixes with a virtual one', () => {
    expect(reportedScfDeltaEPt2(base)).toBeLessThan(0)
    expect(reportedScfDeltaEPt2(base)).toBeCloseTo((2 * 0.02 * 0.02) / -1, 12)
    // No coupling or equal occupations → zero.
    expect(reportedScfDeltaEPt2({ ...base, fockOv: 0 })).toBeCloseTo(0, 12)
    expect(reportedScfDeltaEPt2({ ...base, nOcc: 1, nVirt: 1 })).toBeCloseTo(0, 12)
  })

  it('exact 2×2 rotation equals PT2 as v → 0 and is always shallower than PT2', () => {
    const small = { ...base, fockOv: 1e-4 }
    const pt2Small = reportedScfDeltaEPt2(small)
    const exactSmall = teachScfDeltaEExact2Level(small)
    expect(Math.abs((exactSmall - pt2Small) / pt2Small)).toBeLessThan(1e-6)

    for (const v of [0.01, 0.05, 0.1, 0.3]) {
      const inp = { ...base, fockOv: v }
      const pt2 = reportedScfDeltaEPt2(inp)
      const exact = teachScfDeltaEExact2Level(inp)
      expect(exact).toBeLessThanOrEqual(0)
      expect(exact).toBeGreaterThanOrEqual(pt2) // exact is less negative
      expect(exact / pt2).toBeGreaterThan(0)
      expect(exact / pt2).toBeLessThan(1)
    }
  })

  it('δE(θ) is minimised at θ* and its minimum equals the closed-form exact value', () => {
    const inp = { nOcc: 1.7, nVirt: 0.3, epsOcc: -0.4, epsVirt: 0.25, fockOv: 0.06 }
    const thetaOpt = teachOptimalRotationAngle(inp)
    expect(thetaOpt).toBeGreaterThan(0) // v > 0 rotates toward the virtual
    const atOpt = teachRotationEnergy(thetaOpt, inp)
    expect(atOpt).toBeCloseTo(teachScfDeltaEExact2Level(inp), 12)
    expect(teachRotationEnergy(0, inp)).toBeCloseTo(0, 12)
    for (const dTheta of [-0.05, -0.01, 0.01, 0.05]) {
      expect(teachRotationEnergy(thetaOpt + dTheta, inp)).toBeGreaterThan(atOpt - 1e-14)
    }
  })

  it('unit conversion round-trips', () => {
    expect(kcalToEv(evToKcal(2.5))).toBeCloseTo(2.5, 12)
    expect(evToKcal(1)).toBeCloseTo(23.0605, 9)
  })
})

describe('Teaching bond-stretching curves (Fig. 2C/D shapes)', () => {
  it('Morse potential sits at −De at Re and vanishes at infinity', () => {
    expect(teachMorse(0.74, 109.5, 0.74, 1.94)).toBeCloseTo(-109.5, 10)
    expect(teachMorse(12, 109.5, 0.74, 1.94)).toBeCloseTo(0, 6)
  })

  it('DM21-like H2: correct asymptote, hump only with integer occupation', () => {
    const int = STRETCH_PRESETS.h2Dm21Int
    const frac = STRETCH_PRESETS.h2Dm21Frac
    expect(teachHumpHeight(int)).toBe(34)
    expect(teachHumpHeight(frac)).toBe(0)
    expect(teachStretchAsymptote(int)).toBe(0)
    expect(teachStretchEnergy(10, frac)).toBeCloseTo(0, 1)
    expect(teachStretchEnergy(10, int)).toBeCloseTo(0, 1)
    // At the hump centre the integer-occupation curve is higher by the full hump height.
    expect(teachStretchEnergy(int.humpCenter, int) - teachStretchEnergy(int.humpCenter, frac)).toBeCloseTo(34, 9)
    // Away from the hump both coincide.
    expect(teachStretchEnergy(3.5, int)).toBeCloseTo(teachStretchEnergy(3.5, frac), 2)
  })

  it('FS-concave H2 asymptote sits at +95 kcal/mol; FC-convex H2+ asymptote at −32', () => {
    expect(teachStretchAsymptote(STRETCH_PRESETS.h2Concave)).toBe(95)
    expect(teachStretchEnergy(10, STRETCH_PRESETS.h2Concave)).toBeCloseTo(95, 0)
    expect(teachStretchAsymptote(STRETCH_PRESETS.h2plusConvex)).toBe(-32)
    expect(teachStretchEnergy(10, STRETCH_PRESETS.h2plusConvex)).toBeCloseTo(-32, 0)
    expect(teachStretchEnergy(10, STRETCH_PRESETS.h2plusExact)).toBeCloseTo(0, 1)
  })

  it('error switches on only beyond Re and the well minimum stays near Re', () => {
    const convex = STRETCH_PRESETS.h2plusConvex
    expect(teachStretchEnergy(convex.Re, convex)).toBeCloseTo(-convex.De, 9)
    let minR = convex.Re
    let minE = Infinity
    for (let r = 0.5; r <= 2; r += 0.01) {
      const e = teachStretchEnergy(r, convex)
      if (e < minE) {
        minE = e
        minR = r
      }
    }
    expect(minR).toBeGreaterThan(0.95)
    expect(minR).toBeLessThan(1.4) // spurious binding stretches the well
  })
})
