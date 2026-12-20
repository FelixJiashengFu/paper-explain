/** Fig. 3 for a single bin, plus an illustrative background with odds ratio 1 + deviation. */
export function abcd(b: number, c: number, d: number, deviation: number) {
  if (![b, c, d, deviation].every(Number.isFinite) || b <= 0 || c <= 0 || d <= 0 || deviation <= -1) {
    throw new RangeError('Positive sidebands and positive odds ratio required')
  }
  const prediction = (b * c) / d
  const background = prediction * (1 + deviation)
  return { prediction, background, weight: prediction / background, excess: background - prediction }
}

/** Yield divided by integrated luminosity in nb⁻¹ gives nb. */
export function visibleMicrobarns(yieldCount: number, luminosity: number) {
  if (!(luminosity > 0)) throw new RangeError('Positive luminosity required')
  return yieldCount / luminosity / 1000
}
