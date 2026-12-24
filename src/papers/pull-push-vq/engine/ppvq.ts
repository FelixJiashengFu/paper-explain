// Kim et al., arXiv:2612.21769v2, Eqs. (7)–(12), for one scalar encoder feature.
// The paper uses 256-dimensional, L2-normalized features. This example does neither.
export interface CodeUpdate {
  code: number
  p: number
  selected: boolean
  /** Relative sensitivity s. Negative means that the code is better than the weighted average. */
  s: number
  /** Second term of Eq. (11). */
  pullPush: number
  /** Full gradient of the reconstruction loss with respect to this code. */
  gradient: number
}

export function assign(z: number, codes: readonly number[], tau: number) {
  if (!codes.length || ![z, tau, ...codes].every(Number.isFinite) || tau <= 0)
    throw new RangeError('Expected finite codes and a positive temperature')
  const logits = codes.map((c) => (-tau / 2) * (z - c) ** 2)
  const top = Math.max(...logits)
  const raw = logits.map((l) => Math.exp(l - top))
  const sum = raw.reduce((a, b) => a + b, 0)
  return { p: raw.map((v) => v / sum), selected: logits.indexOf(top) }
}

/** Loss 1/2 (z_q - target)^2 stands in for the decoder and image loss. */
export function pullPush(z: number, codes: readonly number[], tau: number, target: number) {
  const { p, selected } = assign(z, codes, tau)
  const g = codes[selected] - target // dL/dz_q
  const sensitivity = codes.map((c) => g * c) // dL/dr_k, because z_q = sum r_k C_k
  const average = sensitivity.reduce((sum, a, k) => sum + a * p[k], 0)
  const updates = codes.map((code, k): CodeUpdate => {
    const s = sensitivity[k] - average
    const term = tau * p[k] * s * (z - code)
    return { code, p: p[k], selected: k === selected, s, pullPush: term, gradient: (k === selected ? g : 0) + term }
  })
  return {
    updates,
    selected,
    loss: g ** 2 / 2,
    encoderGradient: -updates.reduce((sum, u) => sum + u.pullPush, 0),
  }
}

/** Percentage by which a lower-is-better score falls. */
export const reduction = (before: number, after: number) => 100 * (1 - after / before)
