// arXiv:0809.5108v1, Table I. I and A from the one-sided derivatives, in Hartree.
export const gaps = [
  { name: 'BLYP', pure: [0.272, 0.022], mixed: [0.239, 0.239] },
  { name: 'HF', pure: [0.5, -0.046], mixed: [0.227, 0.227] },
  { name: 'MCY3', pure: [0.448, 0.023], mixed: [0.252, 0.252] },
  { name: 'Eq. (7)', pure: [0.5, -0.076], mixed: [0.5, -0.076] },
  { name: 'Expt.', pure: [0.5, 0.028], mixed: [0.5, 0.028] },
] as const

export const [ionization, affinity] = gaps[4].pure
export function gap([i, a]: readonly [number, number]) {
  return i - a
}

// Eq. (6) with the rounded reference endpoints of Table I, taking E(H⁺) = 0.
export function hydrogen(n: number, alphaShare: number) {
  if (!(n >= 0 && n <= 2 && alphaShare >= 0 && alphaShare <= 1))
    throw new RangeError('Outside hydrogen ensemble')
  const empty = Math.max(1 - n, 0)
  const pair = Math.max(n - 1, 0)
  const single = 1 - empty - pair
  const alpha = pair + single * alphaShare
  const beta = pair + single * (1 - alphaShare)
  const energy = -ionization * single - (ionization + affinity) * pair
  return { alpha, beta, energy, empty, single, pair }
}
