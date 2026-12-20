import { forces, type Architecture } from '../data/forces'

// Eqs. 19–21 specialized to a single axis in reduced units.
export function response(field: number, alpha: number) {
  if (!Number.isFinite(field) || !Number.isFinite(alpha) || alpha <= 0)
    throw new RangeError('A finite field and positive polarizability are required')
  return {
    dipole: alpha * field,
    minimum: (-alpha * field ** 2) / 2,
    energy: (trial: number) => trial ** 2 / (2 * alpha) - trial * field,
  }
}

export function benchmark(architecture: Architecture, system: number) {
  const rows = forces[architecture][system]
  const baseline = rows[0][0]
  const best = rows.reduce<number>((i, row, j) => (row[0] < rows[i][0] ? j : i), 0)
  return { best, rows: rows.map(([mean, sd]) => ({ mean, sd, reduction: 100 * (1 - mean / baseline) })) }
}
