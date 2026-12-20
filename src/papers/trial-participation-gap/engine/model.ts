// Fractions are entered as percentages. For a group with no burden, the ratio is undefined.
export function representation(enrolment: number, burden: number) {
  const ratio = burden === 0 ? null : enrolment / burden
  return { ratio, gap: enrolment - burden, log: ratio !== null && ratio > 0 ? Math.log(ratio) : null }
}
export function reduction(before: number, after: number) {
  return (100 * (before - after)) / before
}
export const omissions = [
  { removed: 3, total: 16, before: 0.801, after: 0.786 },
  { removed: 36, total: 180, before: 0.879, after: 0.711 },
]
