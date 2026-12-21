// Eq. 2 uses k = p / ℏ and unscaled differences/sums. Input units are reciprocal.
export function witness(x: number, k: number) {
  if (![x, k].every((v) => Number.isFinite(v) && v > 0)) throw new RangeError('Expected positive widths')
  const product = (x * k) ** 2
  return { product, kLimit: 1 / x, below: product < 1 }
}

// First-order propagation if the two reported width errors are independent.
export function propagatedError({ x, k, dx, dk }: { x: number; k: number; dx: number; dk: number }) {
  return 2 * witness(x, k).product * Math.hypot(dx / x, dk / k)
}

// Eq. 3, flat illumination, 50% duty cycle, periodic mask, normalized Gaussian.
// Phase is in periods, with the origin at the centre of an open slit.
// In the lab σ/P ≥ 0.075, so the neglected harmonics are below 10⁻¹⁴.
export function transmission(phase: number, sigmaOverPeriod: number) {
  if (!Number.isFinite(phase) || !Number.isFinite(sigmaOverPeriod) || sigmaOverPeriod < 0.075) {
    throw new RangeError('Expected finite phase and σ/P ≥ 0.075')
  }
  let t = 0.5
  for (let n = 1; n <= 19; n += 2) {
    const sign = n % 4 === 1 ? 1 : -1
    const omega = 2 * Math.PI * n
    t += (sign * 2 / (Math.PI * n)) * Math.cos(omega * phase) * Math.exp(-0.5 * (omega * sigmaOverPeriod) ** 2)
  }
  return t
}
