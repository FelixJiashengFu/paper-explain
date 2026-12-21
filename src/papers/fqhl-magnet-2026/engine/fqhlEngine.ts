// Exact physics calculators for Abouelkomsan & Fu (2026) MagNet (arXiv:2602.03927v2 / PRX Intelligence).

/** Eq. (1) relation: kappa = r_s * sqrt(nu / 2)  <=>  r_s = kappa * sqrt(2 / nu). */
export function kappaToRs(kappa: number, nu: number): number {
  return kappa * Math.sqrt(2 / nu)
}

export function rsToKappa(rs: number, nu: number): number {
  return rs * Math.sqrt(nu / 2)
}

/**
 * Exact magnetic translation sign factor in Eq. (8):
 *   eta(m, n, N_phi) = (-1)^(N_phi * (m*n + m + n))
 */
export function magneticTranslationSign(m: number, n: number, nPhi: number): 1 | -1 {
  const parity = Math.abs(nPhi * (m * n + m + n)) % 2
  return parity === 0 ? 1 : -1
}

/** Winding number constraint Eq. (A11–A12): W = N_z - N_zbar = N_phi (B0 > 0). */
export function checkWinding(nVortices: number, nAntiVortices: number, nPhi: number): {
  netWinding: number
  valid: boolean
} {
  const netWinding = nVortices - nAntiVortices
  return { netWinding, valid: netWinding === nPhi }
}

/** Convert Appendix D total energy (hbar*omega_c) into per-electron & Coulomb units U = kappa * hbar*omega_c. */
export function normalizeAppendixDEnergy(eTotal: number, nElec: number, kappa: number): {
  perElectronHw: number
  perElectronU: number
} {
  return {
    perElectronHw: eTotal / nElec,
    perElectronU: eTotal / (nElec * kappa),
  }
}

/** Simplified 1D structural scaling curve comparing S(K) growth with N: liquid (~const) vs crystal (~linear). */
export function structureFactorScaling(nElec: number, regime: 'liquid' | 'incipient' | 'crystal'): number {
  if (regime === 'liquid') return 1.0 + 0.01 * nElec
  if (regime === 'incipient') return 1.0 + 0.08 * Math.sqrt(nElec)
  return 0.6 + 0.16 * nElec
}
