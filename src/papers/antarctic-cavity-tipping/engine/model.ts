export const shelves = [
  { name: 'Ross', low: 3.8, high: 4.6, tip: 4.6, cold: 3.4, nTip: 10, nCold: 9, rate: 1.6 },
  { name: 'Filchner–Ronne', low: 5.2, high: 6, tip: 6.2, cold: 3.9, nTip: 13, nCold: 7, rate: 5.4 },
]
// Methods, Extended Data Figs 6–8. The effective ranges in Fig. 5 already include the central adjustment.
export const center = Number((0.152 / 0.098).toFixed(2))
export function band(s: (typeof shelves)[number], lo = 0.58, hi = 2.41) {
  const min = s.low - center + lo,
    max = s.high - center + hi
  return { min, max, mid: (min + max) / 2, half: (max - min) / 2 }
}
export function zone(s: (typeof shelves)[number], peak: number) {
  return peak < s.low ? 'below' : peak > s.high ? 'above' : 'mixed'
}
// Test first crossing and sustained recovery on an already smoothed record.
export function events(series: number[]) {
  const start = series.findIndex((x) => x > -1.9)
  if (start < 0) return { start: null, recovery: null }
  let i = series.length
  while (i > start + 1 && series[i - 1] < -1.9) i--
  return { start, recovery: i === series.length ? null : i }
}
