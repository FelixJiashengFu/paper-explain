import { events, pipelines, type EventRow } from '../data/events'

export type Search = 'any' | (typeof pipelines)[number]
export const veto = 'GW250210_123213'

export function classify([id, ...cells]: EventRow, search: Search, probability: number, far: number) {
  // Within these ranges the published bounds (>0.99, <0.01, <1e-5) decide each test exactly.
  if (!(probability >= 0.5 && probability <= 0.99 && far >= 0.01 && far <= 100)) {
    throw new RangeError('Cuts outside the supported range')
  }
  const passing = cells.filter(
    (cell, i) =>
      cell !== null &&
      (search === 'any' || search === pipelines[i]) &&
      Number(cell[1].replace(/[<>]/, '')) >= probability,
  )
  if (!passing.length) return 'below'
  if (id === veto) return 'veto'
  return passing.some((cell) => cell && Number(cell[0].replace('<', '')) < far) ? 'high' : 'other'
}

export function tally(search: Search, probability: number, far: number) {
  const counts = { high: 0, other: 0, veto: 0, below: 0 }
  for (const row of events) counts[classify(row, search, probability, far)]++
  return counts
}
