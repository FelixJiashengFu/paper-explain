import { hydrogen } from '../engine/plane'

function point(n: number, fraction: number) {
  const { alpha, beta, energy } = hydrogen(n, fraction)
  return [230 + 179 * (beta - alpha), 30 + 60 * n - 224 * energy]
}

export function Surface({ n, share, zh }: { n: number; share: number; zh: boolean }) {
  const [cx, cy] = point(n, share)
  const line = (a: number, b: number, c: number, d: number) => 'M' + point(a, b) + ' L' + point(c, d)
  return (
    <figure className="min-w-0">
      <svg
        viewBox="0 0 460 330"
        role="img"
        aria-label={
          zh ? '氢原子的两个能量平面和当前占据点' : 'Two hydrogen energy planes and current occupation'
        }
        className="w-full text-[14px] font-medium"
      >
        <polygon
          points={[point(0, 0), point(1, 0), point(1, 1)].join(' ')}
          className="fill-blue-400/20 stroke-blue-600 dark:stroke-blue-300"
        />
        <polygon
          points={[point(2, 0), point(1, 0), point(1, 1)].join(' ')}
          className="fill-teal-400/20 stroke-teal-600 dark:stroke-teal-300"
        />
        {Array.from({ length: 9 }, (_, i) => {
          const q = (i + 1) / 10
          return (
            <g key={q} stroke="currentColor" fill="none" opacity=".21">
              <path d={line(q, 0, q, 1) + line(1 + q, 0, 1 + q, 1)} />
              <path
                d={line(q, 0, 1, 1 - q) + line(q, 1, 1, q) + line(1, 1 - q, 2 - q, 0) + line(1, q, 2 - q, 1)}
              />
            </g>
          )
        })}
        <path
          d={line(0, 0.5, 1, 0.5) + line(1, 0.5, 2, 0.5)}
          stroke="currentColor"
          strokeDasharray="5 5"
          fill="none"
        />
        <path d={line(1, 0, 1, 1)} stroke="currentColor" strokeWidth="2.5" />
        <path d={line(n, 0, n, 1)} className="stroke-amber-600 dark:stroke-amber-300" strokeWidth="4" />
        <circle cx={cx} cy={cy} r="7" className="fill-blue-700 stroke-white" strokeWidth="3" />
        <g textAnchor="middle" fill="currentColor">
          <text x="230" y="18">
            H⁺ [0, 0]
          </text>
          <text x="48" y="226">
            H [1, 0]
          </text>
          <text x="412" y="226">
            H [0, 1]
          </text>
          <text x="230" y="298">
            H⁻ [1, 1]
          </text>
          <text x="100" y="105">
            nα
          </text>
          <text x="360" y="105">
            nβ
          </text>
        </g>
      </svg>
      <figcaption className="text-center text-xs leading-5">
        {zh
          ? '图 1 重绘 · 橙线等电子数，虚线等自旋占据，蓝点为当前状态。'
          : 'Fig. 1 reconstruction · Orange fixes n, dashes trace equal spin populations, blue marks the state.'}
      </figcaption>
    </figure>
  )
}
