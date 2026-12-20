// Friedlingstein et al., doi:10.5194/essd-2026-895, Table 7. Fluxes in GtC/yr.
// A null land term requires residual closure under section 2.6.2.
export interface Fluxes {
  fossil: number
  landUse: number
  atmosphere: number
  ocean: number
  land: number | null
}

export const baseline: Record<'2025' | '2026', Fluxes> = {
  '2025': { fossil: 10.5, landUse: 1.2, atmosphere: 4.4, ocean: 3.2, land: 3.6 },
  '2026': { fossil: 10.4, landUse: 1.4, atmosphere: 4.6, ocean: 3.1, land: null },
}

export function balance({ fossil, landUse, atmosphere, ocean, land }: Fluxes) {
  const emissions = fossil + landUse
  const remainder = emissions - atmosphere - ocean
  const uptake = land ?? remainder
  return {
    emissions,
    uptake,
    imbalance: remainder - uptake,
    allocated: atmosphere + ocean + uptake,
    co2Mass: emissions * 3.664,
    growthPpm: atmosphere / 2.124,
  }
}
