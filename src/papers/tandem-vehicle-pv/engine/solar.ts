// Main text Figs. 4–6, Supplementary Table 2 and Supplementary Note 4.
export const devices = [
  { area: 98.2 / 1e6, efficiency: 34.63 },
  { area: 19625.74 / 1e6, efficiency: 30.13 },
  { area: 4758.32 / 1e4, efficiency: 28.01 },
] as const

export const dailyEnergy = { mean: 0.564, peak: 0.735, whole: 978.1 / 273 } as const
export const consumption = { PC: 0.16, SUV: 0.2, LCV: 0.3, HDV: 1.5 } as const
export type Source = keyof typeof dailyEnergy
export type Vehicle = keyof typeof consumption

export function peakWatts(device: (typeof devices)[number]) {
  return (1000 * device.area * device.efficiency) / 100
}

// A constant ambient temperature for all hours makes the factor in Note S4
// separable from the daily energy sum. The input is already delivered energy.
export function equivalentRange(source: Source, vehicle: Vehicle, temperature: number, beta: number) {
  if (!Number.isFinite(temperature) || !Number.isFinite(beta) || beta < 0)
    throw new RangeError('Invalid temperature or penalty')
  const energy = dailyEnergy[source]
  const factor = Math.max(0, 1 - beta * Math.abs(temperature - 19))
  const nominal = energy / consumption[vehicle]
  return { energy, factor, nominal, distance: factor * nominal }
}
