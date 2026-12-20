export const scales = ['113M', '400M', '766M', '1.3B'] as const
export type Scale = (typeof scales)[number]
export const modes = [
  { name: 'Standard', cache: 1, prompt: 1, passes: 1 },
  { name: 'Cached (2)', cache: 1, prompt: 2, passes: 1 },
  { name: 'Cached (3)', cache: 1, prompt: 3, passes: 1 },
  { name: 'Full prefix (2)', cache: 2, prompt: 2, passes: 2 },
  { name: 'Full prefix (3)', cache: 3, prompt: 3, passes: 3 },
] as const
// Appendix Table F.1. Use the authors’ mean before rounding each benchmark score.
type Result = [meanPercent: number, ttftMs: number, rate: number]
const measurements: Record<Scale, Result[]> = {
  '113M': [
    [7.47, 29.8, 942.9],
    [9.38, 58.0, 897.6],
    [8.74, 85.2, 898.2],
    [9.83, 58.6, 816.6],
    [8.87, 88.3, 810.7],
  ],
  '400M': [
    [26.54, 56.5, 389.7],
    [26.99, 110.2, 380.9],
    [27.53, 164.3, 380.9],
    [27.4, 112.5, 354.2],
    [27.62, 168.5, 348.8],
  ],
  '766M': [
    [37.11, 60.9, 236.5],
    [34.17, 117.5, 233.3],
    [34.57, 174.1, 233.1],
    [38.78, 119.2, 218.2],
    [35.62, 179.7, 215.7],
  ],
  '1.3B': [
    [45.1, 111.4, 159.5],
    [48.6, 217.3, 157.6],
    [50.7, 325.6, 157.6],
    [52.67, 220.1, 148.1],
    [50.1, 329.9, 146.1],
  ],
}

export function chooseMode(scale: Scale, cacheLimit: number, maxTTFT: number) {
  const results = measurements[scale]
  const rows = modes.map((mode, i) => {
    const [score, ttft, rate] = results[i]
    return {
      ...mode,
      score,
      ttft,
      rate,
      eligible: mode.cache <= cacheLimit && ttft <= maxTTFT,
      gain: score - results[0][0],
      retained: (100 * rate) / results[0][2],
    }
  })
  const best = rows.filter((r) => r.eligible).sort((a, b) => b.score - a.score || a.ttft - b.ttft)[0]
  return { rows, best }
}

// Eq. 4 has a zero input at k=1 and the start of every document.
// This follows only the explicit feedback edge, not self-attention.
export function previousState(token: number, pass: number, documentStart = 1) {
  return token <= documentStart || pass <= 1 ? null : { token: token - 1, pass: pass - 1 }
}
