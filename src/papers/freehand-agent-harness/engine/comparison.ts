// Freehand v2, Table 2. Pair by task suite and model before averaging.
export const models = {
  Astra: ['GPT-6-astra', 'Codex'],
  Opus: ['Claude Opus 5.5', 'Claude Code'],
  Carbon: ['Gemini 4 Carbon', 'Gemini CLI'],
} as const
export const suites = {
  TB4: ['Terminal-Bench 4', 63],
  Science: ['Terminal-Bench Science', 70],
  ALE: ['Agents’ Last Exam', 105],
  OSWorld: ['OSWorld 2.1', 108],
  Automation: ['AutomationBench', 600],
} as const
type Pair = {
  model: keyof typeof models
  suite: keyof typeof suites
  baseline: readonly [score: number, dollars: number, minutes: number]
  freehand: readonly [score: number, dollars: number, minutes: number]
}
export const pairs: Pair[] = [
  { model: 'Astra', suite: 'TB4', baseline: [54.6, 6.13, 19], freehand: [57.1, 3.34, 18.7] },
  { model: 'Opus', suite: 'TB4', baseline: [54.9, 4.91, 43.7], freehand: [61.9, 3.38, 39.4] },
  { model: 'Carbon', suite: 'TB4', baseline: [49.5, 13.72, 108.1], freehand: [57.1, 8.76, 107.9] },
  { model: 'Astra', suite: 'Science', baseline: [58.1, 12.99, 35.3], freehand: [63.8, 8.54, 58.8] },
  { model: 'Opus', suite: 'Science', baseline: [54.3, 12.86, 132.9], freehand: [55.2, 8.16, 129.7] },
  { model: 'Astra', suite: 'ALE', baseline: [63.6, 4.64, 13.4], freehand: [67.5, 2.06, 14.4] },
  { model: 'Opus', suite: 'ALE', baseline: [62.2, 2.29, 31.2], freehand: [66.5, 1.2, 25.7] },
  { model: 'Astra', suite: 'OSWorld', baseline: [68.3, 15.33, 23.2], freehand: [76.2, 4.51, 12] },
  { model: 'Opus', suite: 'OSWorld', baseline: [74.9, 4.47, 28.2], freehand: [80.1, 2.09, 15.5] },
  { model: 'Astra', suite: 'Automation', baseline: [44.8, 0.89, 2.2], freehand: [49.5, 0.61, 2] },
  { model: 'Opus', suite: 'Automation', baseline: [47.9, 0.27, 1], freehand: [54.4, 0.19, 0.9] },
]
export type Filter = 'all' | keyof typeof models | keyof typeof suites
export type Weight = 'macro' | 'micro'
export function compare(filter: Filter, weight: Weight) {
  const rows = pairs.filter((r) => filter === 'all' || r.model === filter || r.suite === filter)
  const w = (r: Pair) => (weight === 'macro' ? 1 : suites[r.suite][1])
  const total = rows.reduce((sum, r) => sum + w(r), 0)
  const mean = (fn: (r: Pair) => number) => rows.reduce((sum, r) => sum + w(r) * fn(r), 0) / total
  const baseCost = mean((r) => r.baseline[1])
  const newCost = mean((r) => r.freehand[1])
  return {
    rows,
    baseCost,
    newCost,
    points: mean((r) => r.freehand[0] - r.baseline[0]),
    minutes: mean((r) => r.freehand[2] - r.baseline[2]),
    reduction: 100 * (1 - newCost / baseCost),
    perRow: mean((r) => 100 * (1 - r.freehand[1] / r.baseline[1])),
  }
}
