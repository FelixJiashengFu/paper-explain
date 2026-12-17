import samples from '../data/samples.json'

// Hait & Head-Gordon, SI 001 (CC BY-NC 4.0), DOI 10.1021/acs.jpclett.8b02417.s001.
// JSON is a transcription of columns A–X in H2O and the six polyene sheets.
// B:T are f(x) at x = 0.05, 0.10, …, 0.95. U:X hold IP (eV), a, b and R².
export type Species = keyof typeof samples
export type Method = keyof (typeof samples)['H₂O']
export const molecules = Object.keys(samples) as Species[]
export const methods = Object.keys(samples['H₂O']) as Method[]
export const grid = Array.from({ length: 19 }, (_, i) => (i + 1) / 20)
export function series(species: Species, method: Method) {
  return samples[species][method]
}

export function fit(values: number[]) {
  if (values.length !== grid.length || !values.every(Number.isFinite))
    throw new RangeError('Expected 19 finite samples')
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  // The mean of the 19 equally spaced x values is exactly 1/2.
  const xx = grid.reduce((s, x) => s + (x - 0.5) ** 2, 0)
  const xy = grid.reduce((s, x, i) => s + (x - 0.5) * (values[i] - mean), 0)
  const yy = values.reduce((s, f) => s + (f - mean) ** 2, 0)
  const slope = xy / xx
  return { slope, intercept: mean - slope / 2, r2: yy === 0 ? null : xy ** 2 / (xx * yy) }
}

export function halfElectron(ip: number, values: number[]) {
  // Impose f(1)=1 only in the one-point reconstruction, not the SI regression.
  const a = 2 * (1 - values[9])
  const predict = (x: number) => ip * a * x * (x - 1)
  const measured = grid.map((x, i) => ip * x * (values[i] - 1))
  const residuals = grid.map((x, i) => measured[i] - predict(x))
  return { a, predict, measured, residuals, maxError: Math.max(...residuals.map(Math.abs)) }
}
