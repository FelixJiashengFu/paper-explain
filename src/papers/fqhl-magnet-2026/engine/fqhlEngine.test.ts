import { describe, expect, it } from 'vitest'
import { APPENDIX_D_ENERGIES } from '../data/fqhlData'
import {
  checkWinding,
  kappaToRs,
  magneticTranslationSign,
  normalizeAppendixDEnergy,
  rsToKappa,
} from './fqhlEngine'

describe('Abouelkomsan & Fu (2026) MagNet exact checks', () => {
  it('converts kappa <-> r_s at nu=1/3 matching paper anchors', () => {
    expect(kappaToRs(9, 1 / 3)).toBeCloseTo(22.05, 1)
    expect(kappaToRs(15, 1 / 3)).toBeCloseTo(36.74, 1)
    expect(kappaToRs(18, 1 / 3)).toBeCloseTo(44.09, 1)
    expect(kappaToRs(20, 1 / 3)).toBeCloseTo(48.99, 1)
    expect(rsToKappa(kappaToRs(12, 1 / 3), 1 / 3)).toBeCloseTo(12, 10)
  })

  it('verifies torus magnetic translation sign (-1)^(N_phi*(mn+m+n)) and winding', () => {
    expect(magneticTranslationSign(1, 0, 3)).toBe(-1)
    expect(magneticTranslationSign(1, 1, 3)).toBe(-1)
    expect(magneticTranslationSign(1, 1, 36)).toBe(1)
    expect(checkWinding(38, 2, 36)).toEqual({ netWinding: 36, valid: true })
    expect(checkWinding(37, 2, 36)).toEqual({ netWinding: 35, valid: false })
  })

  it('normalizes Appendix D variational energies cleanly', () => {
    const k3 = APPENDIX_D_ENERGIES[0]
    const norm = normalizeAppendixDEnergy(k3.n12, 12, k3.kappa)
    expect(norm.perElectronHw).toBeCloseTo(-4.18057 / 12, 6)
    expect(norm.perElectronU).toBeCloseTo(-4.18057 / 36, 6)
    expect(APPENDIX_D_ENERGIES).toHaveLength(5)
  })
})
