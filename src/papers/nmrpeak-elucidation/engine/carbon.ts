// Carbon-only branch of Xu et al., Eqs. (1)–(3), (5), (6), (8)–(12).
// This small interactive example enumerates assignments instead of using
// the paper's Hungarian solver. It minimizes exactly the same stage-I cost.
const similarity = (d: number) => Math.exp(-d / 5)

export function matchCarbon(a: number[], b: number[]) {
  if (!a.length || !b.length || Math.max(a.length, b.length) > 8 || ![...a, ...b].every(Number.isFinite))
    throw new RangeError('Expected 1–8 finite shifts per spectrum')
  const [short, long] = a.length <= b.length ? [a, b] : [b, a]
  const assignment: number[] = []
  let best: number[] = []
  let minCost = Infinity
  function search(cost: number) {
    if (cost >= minCost) return
    const i = assignment.length
    if (i === short.length) {
      minCost = cost
      best = [...assignment]
      return
    }
    for (let j = 0; j < long.length; j++) {
      if (assignment.includes(j)) continue
      assignment.push(j)
      search(cost + (1 - similarity(Math.abs(short[i] - long[j]))))
      assignment.pop()
    }
  }
  search(0)

  const pairs = long.map((shift, j) => {
    let i = best.indexOf(j)
    const greedy = i === -1
    if (greedy) {
      i = short.reduce(
        (idx, candidate, k) => (Math.abs(candidate - shift) < Math.abs(short[idx] - shift) ? k : idx),
        0,
      )
    }
    const distance = Math.abs(short[i] - shift)
    const valid = distance <= 20
    const credit = valid ? similarity(distance) * (greedy ? 0.8 : 1) : 0
    return { a: short === a ? i : j, b: short === a ? j : i, distance, greedy, valid, credit }
  })
  const n = long.length
  const validFirst = pairs.filter((p) => !p.greedy && p.valid).length
  const penalty = n / (n + (n - short.length) + (n - validFirst))
  const mean = pairs.reduce((s, p) => s + p.credit, 0) / n
  return { pairs, mean, penalty, validFirst, score: 0.8 * mean + 0.2 * penalty }
}
