import { useId } from 'react'

type Point = [number, number | null]
type Curve = { name: string; points: Point[]; dash?: string; markers?: boolean }
const palette = [
  'text-blue-700 dark:text-blue-300',
  'text-amber-700 dark:text-amber-300',
  'text-teal-700 dark:text-teal-300',
  'text-violet-700 dark:text-violet-300',
  'text-slate-500 dark:text-slate-400',
]

export function sample(min: number, max: number, steps: number, fn: (x: number) => number | null): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const x = Number((min + ((max - min) * i) / steps).toPrecision(12))
    return [x, fn(x)]
  })
}

// A null value lifts the pen at a pole or jump. Clip the axes without clamping the data.
export function Plot({
  title,
  xLabel,
  xTicks,
  yTicks,
  curves,
  cursor,
}: {
  title: string
  xLabel: string
  xTicks: number[]
  yTicks: number[]
  curves: Curve[]
  cursor?: number
}) {
  const clipId = useId()
  const leftPad = Math.max(0, ...yTicks.map((v) => String(v).length * 12 - 50))
  const x = (v: number) => 62 + (456 * (v - xTicks[0])) / (xTicks.at(-1)! - xTicks[0])
  const y = (v: number) => 228 - (210 * (v - yTicks[0])) / (yTicks.at(-1)! - yTicks[0])
  return (
    <figure className="min-w-0 rounded-2xl border border-black/10 bg-white/50 p-2 sm:p-4 dark:border-white/10 dark:bg-slate-950/40">
      <figcaption className="px-1 text-sm font-semibold">{title}</figcaption>
      <svg
        className="mx-auto block w-full max-w-2xl font-mono-tech text-[19px] tabular-nums sm:text-[15px]"
        viewBox={[-leftPad, 0, 548 + leftPad, 284].join(' ')}
        role="img"
        aria-label={title + ' · ' + xLabel}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="61" y="15" width="458" height="216" />
          </clipPath>
        </defs>
        {yTicks.map((v) => (
          <g key={v}>
            <line
              x1="62"
              x2="518"
              y1={y(v)}
              y2={y(v)}
              stroke="currentColor"
              opacity={v === 0 ? 0.45 : 0.14}
            />
            <text x="54" y={y(v) + 5} textAnchor="end" fill="currentColor">
              {v}
            </text>
          </g>
        ))}
        {xTicks.map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1="18" y2="228" stroke="currentColor" opacity=".12" />
            <text x={x(v)} y="250" textAnchor="middle" fill="currentColor">
              {v}
            </text>
          </g>
        ))}
        <text x="290" y="277" textAnchor="middle" fill="currentColor">
          {xLabel}
        </text>
        <g clipPath={'url(#' + clipId + ')'}>
          {cursor !== undefined && (
            <line
              x1={x(cursor)}
              x2={x(cursor)}
              y1="18"
              y2="228"
              stroke="currentColor"
              strokeDasharray="4 4"
              opacity=".65"
            />
          )}
          {curves.map(({ points, name, dash, markers }, i) => (
            <g key={name} className={palette[i]}>
              <path
                d={points
                  .map(([a, b], j) =>
                    b === null
                      ? ''
                      : (j === 0 || points[j - 1][1] === null ? 'M' : 'L') +
                        x(a).toFixed(2) +
                        ' ' +
                        y(b).toFixed(2),
                  )
                  .join(' ')}
                stroke="currentColor"
                strokeWidth="2.8"
                strokeDasharray={dash}
                fill="none"
                strokeLinejoin="round"
              />
              {points.map(([a, b], j) =>
                b !== null && (markers || a === cursor) ? (
                  <circle key={j} cx={x(a)} cy={y(b)} r={a === cursor ? 5.5 : 3.2} fill="currentColor" />
                ) : null,
              )}
            </g>
          ))}
        </g>
      </svg>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium">
        {curves.map(({ name, dash }, i) => (
          <span key={name} className={'inline-flex items-center gap-1 ' + palette[i]}>
            <svg width="24" height="8" aria-hidden="true">
              <path d="M0 4H24" stroke="currentColor" strokeWidth="3" strokeDasharray={dash} />
            </svg>
            {name}
          </span>
        ))}
      </div>
    </figure>
  )
}
