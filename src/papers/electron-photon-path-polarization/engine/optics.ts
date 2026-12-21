import { meanState } from '../data/measurements'

export type Source = 'mean' | 'bell' | 'mixture'
type Complex = [number, number]
export type Matrix = Complex[][]

export const intensity = ([a, b, c]: number[], phi: number) => a + b * Math.cos(phi) + c * Math.sin(phi)

export function compareFits(fit: number[][]) {
  const [p, q] = fit
  const visibility = ([a, b, c]: number[]) => Math.hypot(b, c) / a
  const peak = ([, b, c]: number[]) => Math.atan2(c, b)
  const delta = peak(p) - peak(q)
  return {
    first: visibility(p),
    second: visibility(q),
    fraction: Math.abs(Math.atan2(Math.sin(delta), Math.cos(delta))) / (2 * Math.PI),
  }
}

const indices = [0, 1, 2, 3]
function makeMatrix(fn: (i: number, j: number) => Complex): Matrix {
  return indices.map((i) => indices.map((j) => fn(i, j)))
}

// Basis: LH, LV, RH, RV. The photon index runs fastest.
export function partialTranspose(m: Matrix) {
  return makeMatrix((i, j) => m[i - (i % 2) + (j % 2)][j - (j % 2) + (i % 2)])
}

// Real embedding of a Hermitian matrix [A, -B; B, A] has each eigenvalue twice.
// Cyclic Jacobi sweeps keep the computation browser-side and dependency free.
export function spectrum(m: Matrix) {
  const a = Array.from({ length: 8 }, (_, i) =>
    Array.from({ length: 8 }, (_, j) => {
      const [re, im] = m[i % 4][j % 4]
      return i < 4 === j < 4 ? re : i < 4 ? -im : im
    }),
  )
  for (let pass = 0; pass < 40; pass++) {
    let converged = true
    for (let i = 0; i < 7; i++)
      for (let j = i + 1; j < 8; j++) {
        const off = a[i][j]
        if (Math.abs(off) < 1e-14) continue
        converged = false
        const tau = (a[j][j] - a[i][i]) / (2 * off)
        const t = (tau < 0 ? -1 : 1) / (Math.abs(tau) + Math.hypot(1, tau))
        const c = 1 / Math.hypot(1, t)
        const s = t * c
        for (let k = 0; k < 8; k++) {
          if (k === i || k === j) continue
          const u = a[k][i],
            v = a[k][j]
          a[k][i] = a[i][k] = c * u - s * v
          a[k][j] = a[j][k] = s * u + c * v
        }
        a[i][i] -= t * off
        a[j][j] += t * off
        a[j][i] = a[i][j] = 0
      }
    if (converged) break
  }
  const values = a.map((row, i) => row[i]).sort((x, y) => x - y)
  return indices.map((i) => (values[2 * i] + values[2 * i + 1]) / 2)
}

export function analyze(source: Source, noise: number) {
  if (!Number.isFinite(noise) || noise < 0 || noise > 1)
    throw new RangeError('White-noise fraction must be in [0, 1]')
  const rho = makeMatrix((i, j) => {
    const occupied = (i === 0 || i === 3) && (j === 0 || j === 3)
    const [re, im] =
      source === 'mean' ? meanState[i][j] : [occupied && (source === 'bell' || i === j) ? 0.5 : 0, 0]
    return [(1 - noise) * re + (i === j ? noise / 4 : 0), (1 - noise) * im]
  })
  const pt = partialTranspose(rho)
  const eigen = spectrum(pt)
  const fidelity = (rho[0][0][0] + rho[3][3][0] + 2 * rho[0][3][0]) / 2
  return { rho, pt, eigen, fidelity, entangled: eigen[0] < -1e-10, witness: fidelity > 0.5 + 1e-10 }
}
