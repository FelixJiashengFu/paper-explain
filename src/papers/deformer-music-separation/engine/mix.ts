// Synthetic orthogonal tones over a complete second. Coefficients are amplitudes.
export const sampleRate = 44100
export function toneSample(seconds: number, keep: number, bleed: number) {
  const ref = Math.sin(2 * Math.PI * 220 * seconds)
  const neighbor = Math.sin(2 * Math.PI * 330 * seconds)
  const output = keep * ref + bleed * neighbor
  return { ref, mix: ref + neighbor, output, error: output - ref }
}
export type Signal = keyof ReturnType<typeof toneSample>
export function residual(keep: number, bleed: number) {
  const ratio = (1 - keep) ** 2 + bleed ** 2
  return { ratio, db: ratio === 0 ? Infinity : -10 * Math.log10(ratio) }
}
export function audioFrame(signal: Signal, keep: number, bleed: number) {
  return Float32Array.from({ length: sampleRate }, (_, i) => {
    const envelope = Math.min(1, i / 600, (sampleRate - 1 - i) / 600)
    return 0.05 * envelope * toneSample(i / sampleRate, keep, bleed)[signal]
  })
}

// Table 1, before adversarial refinement. The last stem is absent in MoisesDB.
export const instruments = [
  ['贝斯', 'Bass'],
  ['鼓', 'Drums'],
  ['人声', 'Vocals'],
  ['键盘', 'Keys'],
  ['音效', 'Sound effects'],
  ['电吉他', 'Electric guitar'],
  ['钢琴', 'Piano'],
  ['原声吉他', 'Acoustic guitar'],
  ['弦乐', 'Strings'],
  ['管乐', 'Winds'],
  ['有音高打击乐', 'Pitched percussion'],
  ['西塔琴', 'Sitar'],
] as const
const scores = {
  internal: {
    base: [13.37, 13.15, 9.34, 3.57, 0.37, 4.98, 4.27, 5.89, 3.47, 5.27, 0.23, 2.4],
    model: [16.12, 15.47, 10.37, 4.76, 0.42, 6.14, 5.56, 7.37, 3.99, 5.59, 0.1, 3.17],
  },
  moises: {
    base: [11.35, 10.47, 8.04, 1.39, 0.12, 2.75, 1.95, 2.28, 1, 2.64, 0.01],
    model: [13.41, 11.92, 9.15, 0.99, 0.33, 2.89, 2.42, 3.38, 1.37, 2.46, 0.08],
  },
}
export type Dataset = keyof typeof scores
export function compare(dataset: Dataset, excludeVDB: boolean) {
  const { base, model } = scores[dataset]
  const rows = model
    .map((value, i) => ({ name: instruments[i], base: base[i], value, gain: value - base[i] }))
    .slice(excludeVDB ? 3 : 0)
  const baseline = rows.reduce((a, r) => a + r.base, 0) / rows.length
  const mean = rows.reduce((a, r) => a + r.value, 0) / rows.length
  return { rows, baseline, mean, gain: mean - baseline }
}
