export const methods = ['bare', 'real', 'imaginary', 'σ¹', 'σ²'] as const
export type Method = (typeof methods)[number]

// Eqs. (15)–(22). A missing value denotes a pole or unequal one-sided limits.
export function kernel(method: Method, delta: number, epsilon: number): number | null {
  if (epsilon < 0) throw new RangeError('ε must be nonnegative')
  if (epsilon === 0 || method === 'bare') return delta === 0 ? null : 1 / delta
  if (method === 'real') return delta === -epsilon ? null : 1 / (delta + epsilon)
  if (method === 'imaginary') return delta / (delta ** 2 + epsilon ** 2)
  if (delta === 0) return method === 'σ¹' ? null : 0
  const power = method === 'σ¹' ? 1 : 2
  return -Math.expm1(-((Math.abs(delta) / epsilon) ** power)) / delta
}

// Single diagonal perturber. Eq. (7) uses the unshifted zeroth-order Hamiltonian.
export function channel(method: Method, delta: number, epsilon: number, coupling: number) {
  const f = kernel(method, delta, epsilon)
  if (f === null) return null
  const t = -coupling * f
  const projected = coupling * t
  return { t, weight: 1 / (1 + t * t), projected, variational: 2 * projected + delta * t * t }
}
