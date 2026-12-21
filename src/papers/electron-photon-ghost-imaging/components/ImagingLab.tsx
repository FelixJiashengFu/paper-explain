import { useId, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { labGrid, linkStyle, Options, panel, Slider } from '../../_shared/Study'
import { fitted } from '../data/study'
import { transmission, witness } from '../engine/ghost'

type Basis = 'position' | 'momentum' | 'mixed'

function Stripes({ zh, basis, ratio }: { zh: boolean; basis: Basis; ratio: number }) {
  const gradientId = useId()
  const mixed = basis === 'mixed'
  const signal = (phase: number) => mixed ? 0.5 : transmission(phase, ratio)
  const samples = Array.from({ length: 241 }, (_, index) => signal(index / 60 - 0.5))
  const contrast = signal(0) - signal(0.5)
  const axis = basis === 'momentum' ? 'kₑ (µm⁻¹)' : 'xₑ (µm)'
  const period = basis === 'momentum' ? 2 : 4
  const title = zh ? '光子掩模与电子符合图像' : 'Photon mask and electron coincidence image'
  return (
    <figure className="min-w-0 rounded-2xl border border-slate-400/30 bg-white/55 p-3 dark:bg-slate-950/50">
      <figcaption className="flex flex-wrap justify-between gap-x-3 text-sm font-semibold">
        <span>{title}</span>
        <span className="text-blue-700 tabular-nums dark:text-blue-300">
          {zh ? '对比度' : 'Contrast'} {(100 * contrast).toFixed(1)}%
        </span>
      </figcaption>
      <svg role="img" viewBox="0 0 336 247" className="mx-auto block w-full max-w-lg text-[13px]" fill="currentColor"
        aria-label={zh ? '上方是亮暗相间的理想光栅，下方是相同横坐标上的模拟亮度和剖面' : 'Ideal mask above the simulated coincidence intensity and line profile'}>
        <defs>
          <linearGradient id={gradientId}>
            {samples.map((v, i) => <stop key={i} offset={i / 240} stopColor="#5eead4" stopOpacity={v} />)}
          </linearGradient>
        </defs>
        <text x="34" y="18">{zh ? '光栅 · 白色透光' : 'Mask · white transmits'}</text>
        <rect x="34" y="26" width="288" height="19" rx="3" fill="#293956" stroke="#94a3b8" />
        {[0, 1, 2, 3].map(i => <rect key={i} x={52 + 72 * i} y="26" width="36" height="19" fill="#f8fafc" stroke="#94a3b8" strokeWidth=".5" />)}
        <text x="34" y="65">{zh ? '符合计数 · 归一化模拟' : 'Coincidences · normalized model'}</text>
        <rect x="34" y="73" width="288" height="43" rx="4" fill="#08153c" />
        <rect x="34" y="73" width="288" height="43" rx="4" fill={'url(#' + gradientId + ')'} />
        {[1, 0.5, 0].map(v => (
          <g key={v}>
            <path d={'M34 ' + (205 - v * 74) + ' h288'} stroke="currentColor" strokeOpacity=".22" strokeDasharray={v === 0.5 ? '4 4' : undefined} />
            <text x="27" y={209 - v * 74} textAnchor="end">{v}</text>
          </g>
        ))}
        {[-2, -1, 0, 1, 2].map(t => (
          <g key={t}>
            <path d={'M' + (178 + t * 72) + ' 131 v74'} stroke="currentColor" strokeOpacity=".12" />
            <text x={178 + t * 72} y="221" textAnchor="middle">{period * t}</text>
          </g>
        ))}
        <polyline points={samples.map((v, i) => (34 + i * 1.2).toFixed(1) + ',' + (205 - v * 74).toFixed(2)).join(' ')}
          className="text-teal-700 dark:text-teal-300" stroke="currentColor" fill="none" strokeWidth="2.4" strokeLinejoin="round" />
        <text x="178" y="241" textAnchor="middle">{axis}</text>
      </svg>
      <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">
        {mixed
          ? zh ? '光子测动量，电子测位置。示意图忽略照明不均，仅展示混合基底下栅线消失的情形。' : 'Photon momentum paired with electron position. The flat trace illustrates loss of the grating under uniform illumination.'
          : zh ? '教学模拟采用均匀照明、等宽明暗条和四个周期。对比度等于峰谷差除以峰谷和。' : 'Teaching model with uniform illumination, four periods and equal slit and bar widths. Contrast is peak minus trough divided by their sum.'}
      </p>
    </figure>
  )
}

export function ImagingLab({ zh }: { zh: boolean }) {
  const [x, setX] = useState(fitted.x)
  const [k, setK] = useState(fitted.k)
  const [basis, setBasis] = useState<Basis>('position')
  const { product, kLimit, below } = witness(x, k)
  const report = x === fitted.x && k === fitted.k
  function preset(xValue: number, kValue: number) {
    setX(xValue)
    setK(kValue)
    setBasis('position')
  }
  return (
    <>
      <p>
        {zh
          ? '图 4b 的栅线越模糊，说明由光子推断电子坐标的误差越大。式 (3) 把掩模 M 与宽度为 σ 的高斯核 G 卷积，再乘上移去掩模时的参考图 I₀。用两组图像分别估计位置和波矢的相关宽度。'
          : 'Blurrier bars in Fig. 4b mean a larger error in predicting the electron coordinate from the photon. Equation (3) convolves the mask M with a Gaussian G of width σ and multiplies by a reference image I₀ taken without a mask. Two datasets give the position and wavevector widths.'}
      </p>
      <MathFormula display tex="I(u)\propto I_0(u)\,(M*G_\sigma)(u)" />
      <p>
        {zh
          ? '先把位置宽度调大，观察条纹变淡。再切换到波矢，保持位置宽度不动，试着让方差乘积越过 1。选择混合基底，观察只改变一个探测器的测量方式会发生什么。'
          : 'Increase the position width to fade the stripes. Switch to wavevector and try to cross 1 while holding the position width fixed. Select mixed bases to see what happens when only one detector changes its measurement.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Options<Basis>
            label={zh ? '图像所用的测量基底' : 'Image basis'}
            value={basis}
            onChange={setBasis}
            choices={[
              ['position', zh ? '位置' : 'Position'],
              ['momentum', zh ? '波矢' : 'Wavevector'],
              ['mixed', zh ? '混合' : 'Mixed'],
            ]}
          />
          <Slider label={zh ? '位置宽度 σₓ (µm)' : 'Position σₓ (µm)'} min={0.4} max={2.5} step={0.001} digits={3} value={x} onChange={setX} />
          <Slider label={zh ? '波矢宽度 σₖ (µm⁻¹)' : 'Wavevector σₖ (µm⁻¹)'} min={0.2} max={1.25} step={0.001} digits={3} value={k} onChange={setK} />
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <button type="button" className={linkStyle} onClick={() => preset(fitted.x, fitted.k)}>{zh ? '恢复图 4' : 'Fig. 4'}</button>
            <button type="button" className={linkStyle} onClick={() => preset(1, 1)}>{zh ? '恰好达界' : 'At the limit'}</button>
            <button type="button" className={linkStyle} onClick={() => preset(1.2, 1)}>{zh ? '越过界限' : 'Above it'}</button>
          </div>
        </div>
        <Stripes zh={zh} basis={basis} ratio={basis === 'momentum' ? k / 2 : x / 4} />
      </div>
      <div className="space-y-2 rounded-2xl border border-slate-400/30 p-4" aria-live="polite">
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {report ? zh ? '图 4d · 拟合中心值复算' : 'Fig. 4d · Recomputed from fitted widths' : zh ? '假设宽度 · 未计入不确定度' : 'Hypothetical widths · no uncertainties'}
        </div>
        <strong className="block text-lg tabular-nums">
          ({x.toFixed(3)} × {k.toFixed(3)})² ≈ {Number(product.toPrecision(5))}
        </strong>
        <p>
          {below
            ? zh ? '上界低于 1。若这两个宽度是可靠的上界，就能排除可分态。' : 'The product falls below 1. If the widths give reliable upper bounds, this excludes separable states.'
            : zh ? '上界达到或超过 1。判据无法确认纠缠，系统仍可能处于纠缠态。' : 'The bound reaches or exceeds 1. This test is inconclusive and the state could still be entangled.'}
        </p>
        <p className="text-sm">
          {zh ? '固定当前 σₓ 时，临界 σₖ 约为 ' : 'At this σₓ the critical σₖ is about '}<span className="whitespace-nowrap">{kLimit.toFixed(3)} µm⁻¹</span>{zh ? '。' : '.'}
          {basis === 'mixed' && (zh ? ' 混合基底只作对照，乘积始终采用两次同基底测量的宽度。' : ' Mixed bases serve as a control. The product always uses the two matched-basis widths.')}
        </p>
      </div>
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        {zh
          ? '模拟说明 · 曲线按式 (3) 的一维周期模型计算，示例坐标周期取 4 µm 或 2 µm⁻¹。实验用的是光路中周期分别为 38.5 和 100 µm 的两块光栅，并对反射镜畸变、照明分布作了二维拟合。这里没有重现相机原始像素。'
          : 'Model note · The curves use a one-dimensional periodic form of Eq. (3), with illustrative periods of 4 µm or 2 µm⁻¹. The physical masks had periods of 38.5 and 100 µm in the optical arm. The experiment used a two-dimensional fit including mirror distortion and illumination. The simulated profiles do not reproduce camera pixels.'}
      </p>
    </>
  )
}
