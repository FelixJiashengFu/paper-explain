import { radicals } from '../data/study'

export type Radical = (typeof radicals)[number]
export const reportedCrossover = 1.1

/** Test a teaching rule against the six paired ¹H NMR yields in Fig. 2c.
 * Equality goes to PIDA by convention. No yields are interpolated. */
export function compareRoutes(crossover = reportedCrossover) {
  if (!Number.isFinite(crossover) || crossover < 0) throw new RangeError('Invalid crossover in eV')
  const rows = radicals.map((radical) => {
    const { omega, pida, barton } = radical
    const choice = omega < crossover ? 'Barton' : 'PIDA'
    // All PIDA values for censored pairs are strictly above the Barton limit.
    const winner = barton === '<5' || pida > barton ? 'PIDA' : 'Barton'
    const gap = barton === '<5' ? '>' + (pida - 5) : String(Math.abs(pida - barton))
    return { radical, choice, winner, gap, correct: choice === winner }
  })
  const correct = rows.filter((row) => row.correct).length
  const lower = Math.max(...rows.filter((row) => row.winner === 'Barton').map((row) => row.radical.omega))
  const upper = Math.min(...rows.filter((row) => row.winner === 'PIDA').map((row) => row.radical.omega))
  return { rows, correct, lower, upper }
}
