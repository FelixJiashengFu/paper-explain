import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { labGrid, Options, panel, Readings, Slider } from '../../_shared/Study'
import { fringes } from '../data/measurements'
import { compareFits, intensity } from '../engine/optics'

const colors = ['text-indigo-700 dark:text-indigo-300', 'text-orange-700 dark:text-orange-300']
export function Fringes({ zh }: { zh: boolean }) {
  const [setting, select] = useState('3d')
  const [phase, setPhase] = useState(90)
  const [view, show] = useState('both')
  const { points, fit, qwp, hwp } = fringes.find((f) => f.panel === setting)!
  const { first, second, fraction } = compareFits(fit)
  const rad = (phase * Math.PI) / 180
  const x = (t: number) => 42 + (434 * t) / (2 * Math.PI)
  const y = (v: number) => 246 - 145 * v
  const pct = (n: number) => (n * 100).toFixed(2) + '%'
  return (
    <>
      <p>
        {zh
          ? '图 3a–c 把电子的两条路径重新叠到一起。屏幕上不同位置对应不同相位 φ。把每个电子与约 5 ns 时间窗内的光子配对，再按记录到光子的探测器分组。比较两组条纹，可以看出路径之间是否保留了相干性。'
          : 'In Fig. 3a–c the two electron beams overlap again. Each position on the screen selects a relative phase φ. Electrons are matched to photons in an approximately 5 ns window, then grouped by the photon detector that fired. Their fringes probe coherence between paths.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Options
            label={zh ? '图 3 · 波片组合' : 'Fig. 3 · Wave plates'}
            choices={fringes.map((s) => [s.panel, s.panel] as const)}
            value={setting}
            onChange={select}
          />
          <div className="text-sm tabular-nums">
            QWP {qwp}° · HWP {hwp}°
          </div>
          <Options
            label={zh ? '显示内容' : 'Show'}
            choices={[
              ['both', zh ? '数据与拟合' : 'Data + fits'],
              ['fit', zh ? '只看拟合' : 'Fits only'],
            ]}
            value={view}
            onChange={show}
          />
          <Slider
            label={zh ? '相对相位 φ (°)' : 'Relative phase φ (°)'}
            min={0}
            max={360}
            value={phase}
            onChange={setPhase}
          />
          <div className="flex flex-wrap gap-x-4 text-sm" aria-live="polite">
            {fit.map((p, i) => (
              <strong key={i} className={colors[i]}>
                SPD {i + 1} · {intensity(p, rad).toFixed(3)}
              </strong>
            ))}
          </div>
        </div>
        <figure className="min-w-0 rounded-2xl border border-slate-400/30 bg-white/40 p-3 dark:bg-slate-950/40">
          <figcaption className="text-sm font-semibold">
            {zh ? '图 ' : 'Fig. '}
            {setting} · {zh ? '归一化电子计数' : 'Normalized electron counts'}
          </figcaption>
          <svg
            className="w-full font-mono-tech text-[17px]"
            role="img"
            viewBox="0 0 498 288"
            aria-label={
              zh
                ? '两种光子探测结果对应的电子干涉数据与拟合'
                : 'Coincidence fringes for the two photon outcomes'
            }
          >
            {[0, 0.5, 1, 1.5].map((v) => (
              <g key={v}>
                <line x1="42" x2="476" y1={y(v)} y2={y(v)} stroke="currentColor" opacity=".18" />
                <text x="34" y={y(v) + 6} fill="currentColor" textAnchor="end">
                  {v}
                </text>
              </g>
            ))}
            {['0', 'π/2', 'π', '3π/2', '2π'].map((s, i) => (
              <text key={s} x={x((i * Math.PI) / 2)} y="273" textAnchor="middle" fill="currentColor">
                {s}
              </text>
            ))}
            <line
              x1={x(rad)}
              x2={x(rad)}
              y1="14"
              y2="246"
              stroke="currentColor"
              opacity=".7"
              strokeDasharray="5 4"
            />
            {fit.map((coefs, i) => (
              <g key={i} className={colors[i]}>
                {view === 'both' &&
                  points.map((p, j) => (
                    <circle
                      key={j}
                      cx={x(p[0])}
                      cy={y(p[i + 1])}
                      r="2.35"
                      fill="currentColor"
                      opacity=".33"
                    />
                  ))}
                <path
                  d={Array.from({ length: 161 }, (_, j) => {
                    const t = (j * Math.PI) / 80
                    return (j ? 'L' : 'M') + x(t).toFixed(2) + ' ' + y(intensity(coefs, t)).toFixed(2)
                  }).join(' ')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeDasharray={i ? '7 3' : undefined}
                />
                <circle
                  cx={x(rad)}
                  cy={y(intensity(coefs, rad))}
                  r="5.2"
                  fill="currentColor"
                  stroke="white"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </svg>
          <div className="text-center text-xs">
            {zh ? '电子相对相位 φ（弧度）' : 'Relative electron phase φ (rad)'}
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-x-4 text-xs font-semibold">
            <span className={colors[0]}>{zh ? '实线 · SPD 1' : 'Solid · SPD 1'}</span>
            <span className={colors[1]}>{zh ? '虚线 · SPD 2' : 'Dashed · SPD 2'}</span>
          </div>
        </figure>
      </div>
      <Readings
        items={[
          [zh ? 'SPD 1 可见度' : 'Visibility · SPD 1', pct(first)],
          [zh ? 'SPD 2 可见度' : 'Visibility · SPD 2', pct(second)],
          [zh ? '峰位差占周期的比例' : 'Peak offset / period', pct(fraction)],
          [zh ? '每路相位数据点' : 'Points per channel', String(points.length)],
        ]}
      />
      <p>
        {zh
          ? '在 3d 中，橙色条纹的明暗变化远大于紫色。切到 3e，两路起伏都很明显。到了 3f，两条线都变平缓了。用极大值和极小值计算可见度，就能把这种对比变成数字。'
          : 'In 3d the orange fringe varies much more strongly than the violet one. In 3e both have substantial contrast. In 3f both flatten. Visibility quantifies this contrast using the extrema of each fitted curve.'}
      </p>
      <MathFormula display tex="V=\frac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}}=\frac{\sqrt{B^2+C^2}}{A}" />
      <p className="text-sm">
        {zh
          ? '数据处理 · 散点来自作者公开的分相位符合计数。将作者拟合曲线写成 A + B cos φ + C sin φ，每个面板共用两路拟合采样值中的最大值归一化。图中保留了超过原图纵轴上限 1.3 的点。QWP 和 HWP 分别是四分之一和二分之一波片。'
          : 'Data processing · Dots are the deposited phase-binned coincidences. The authors’ fitted curves are expressed as A + B cos φ + C sin φ. Both channels share the largest sampled fit value per panel. Points above the original plot limit of 1.3 remain visible. QWP and HWP denote quarter- and half-wave plates.'}
      </p>
    </>
  )
}
