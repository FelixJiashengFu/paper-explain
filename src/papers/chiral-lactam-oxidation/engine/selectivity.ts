// Fig. 4a, PDF pp. 7–8. In D₂-S1 the label sits on the preferred side.
export const s1 = { normal: 97, labelled: 85, calculatedKie: 5.15 } as const

export function odds(percent: number) {
  if (!(percent > 0 && percent < 100)) throw new RangeError('A finite positive ratio requires 0 < p < 100')
  return percent / (100 - percent)
}

export const apparentKie = odds(s1.normal) / odds(s1.labelled)

export type Site = 'preferred' | 'other' | 'neither'

/** Effective two-path competition. Only the rate for the labelled site changes. */
export function isotope(kie: number, site: Site) {
  if (!(kie > 0 && Number.isFinite(kie))) throw new RangeError('The isotope effect must be positive')
  const a = s1.normal / (site === 'preferred' ? kie : 1)
  const b = (100 - s1.normal) / (site === 'other' ? kie : 1)
  return { ratio: a / b, preferred: (100 * a) / (a + b) }
}

// Relative DFT barriers for S2 with (S)-C12, Fig. 4d,e. Product identity
// depends on the site, so the two pro-S paths do not lead to the same product.
export const paths = [
  { name: 'pro-S trans', energy: 0.0, product: '1R,5S' },
  { name: 'pro-R cis', energy: 0.6, product: '1R,5S' },
  { name: 'pro-S cis', energy: 1.2, product: '1S,5R' },
  { name: 'pro-R trans', energy: 1.7, product: '1S,5R' },
] as const

/** Equal kinetic prefactors and constant free energies. Penalty is a thought experiment in kcal/mol. */
export function competition(celsius: number, penalty: number) {
  const rt = 1.98720425864e-3 * (celsius + 273.15) // kcal/mol
  if (!(rt > 0 && Number.isFinite(rt) && Number.isFinite(penalty)))
    throw new RangeError('Invalid temperature or energy')
  const energies = paths.map((p) => p.energy + (p.product === '1R,5S' ? penalty : 0))
  const lowest = Math.min(...energies)
  const weights = energies.map((g) => Math.exp((lowest - g) / rt))
  const total = weights.reduce((a, b) => a + b)
  const shares = weights.map((weight) => (100 * weight) / total)
  // Difference of the two effective barriers, evaluated at the published energies.
  const effectiveBarrier = (low: number, high: number) => low - rt * Math.log1p(Math.exp((low - high) / rt))
  const crossover = effectiveBarrier(paths[2].energy, paths[3].energy) - effectiveBarrier(paths[0].energy, paths[1].energy)
  return { energies, shares, preferred: shares[0] + shares[1], crossover }
}
