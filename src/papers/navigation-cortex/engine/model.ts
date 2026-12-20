import { features } from '../data/features'
export function contrast(a: number, b: number) {
  return a + b === 0 ? null : (a - b) / (a + b)
}
export function inventory(active: number[]) {
  const values = features.filter((_, i) => active.includes(i)).flatMap((f) => f.dims)
  return { spaces: values.length, columns: values.reduce((a, b) => a + b, 0) }
}
export const all = features.map((_, i) => i)
export const full = inventory(all)
