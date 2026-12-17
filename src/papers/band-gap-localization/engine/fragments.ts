// Illustrative monomers with the same integer endpoints as each other (Fig. 1).
// These are user-facing model parameters in eV, not fitted H16 results.
export const I = 8,
  A = 2
export type Mode = 'minimum' | 'uniform' | 'localized'

export function fragments(m: number, c: number, mode: Mode) {
  if (!Number.isInteger(m) || m < 1) throw new RangeError('Expected a positive fragment count')
  const shared = mode === 'uniform' || (mode === 'minimum' && c >= 0)
  const k = shared ? m : 1
  function energy(q: number) {
    const u = Math.abs(q)
    const chord = (q < 0 ? I : -A) * u
    return chord - c * u * (1 - u / k)
  }
  return {
    k,
    energy,
    integerGap: energy(-1) + energy(1),
    derivativeGap: I - A - 2 * c,
    curvature: (2 * c) / k,
    endpointShift: -c * (1 - 1 / k),
  }
}
