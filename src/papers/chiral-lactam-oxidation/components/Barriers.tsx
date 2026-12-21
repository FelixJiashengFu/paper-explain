import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { Slider, labGrid, linkStyle, panel } from '../../_shared/Study'
import { competition, paths } from '../engine/selectivity'

export function Barriers({ zh }: { zh: boolean }) {
  const [temperature, setTemperature] = useState(4)
  const [penalty, setPenalty] = useState(0)
  const { energies, shares, preferred, crossover } = competition(temperature, penalty)
  return (
    <>
      <p>
        {zh
          ? '图 4d、e 的密度泛函理论（DFT）计算换用了底物 S2 和 (S)-C12。两侧各有两个可转移的氢，共四个过渡态。两个通向 (1R,5S) 亚胺鎓离子的相对活化自由能为 0 和 0.6 kcal/mol，另两个为 1.2 和 1.7 kcal/mol。'
          : 'The density functional theory (DFT) calculations in Fig. 4d,e use S2 and (S)-C12. Two transferable hydrogens on each side give four transition states. The paths to the (1R,5S) iminium have relative barriers of 0 and 0.6 kcal/mol. The other pair lies at 1.2 and 1.7 kcal/mol.'}
      </p>
      <p>
        {zh
          ? '最低能过渡态中，底物 β 位的氢与催化剂均三甲苯基的环心相距 2.34 Å。作者把这归因于有利的 C–H⋯π 作用。底物在这一过渡态中所需的几何形变也最小。两种效应都可能帮助催化剂选边。'
          : 'In the lowest transition state, a β hydrogen sits 2.34 Å from the centre of the catalyst’s mesityl ring. The authors interpret this as a favourable C–H⋯π contact. This path also requires the least substrate distortion. Both effects may help select one side.'}
      </p>
      <p>
        <strong>{zh ? '模型推导。' : 'Model derivation. '}</strong>
        {zh
          ? '假定各路径的指前因子相同，给每条路径一个随能垒指数衰减的权重。把通向同一产物的权重相加，再除以总权重，就得到预测比例。'
          : 'Assume equal prefactors and weight each path exponentially by its barrier. Sum the weights for paths to the same product and divide by the total weight to get its predicted share.'}
      </p>
      <MathFormula display className="max-[360px]:text-[13px]" tex="w_i=e^{-\Delta\Delta G_i^{\ddagger}/(RT)},\quad p_{1R,5S}=\frac{w_1+w_2}{\sum_{i=1}^{4}w_i}" />
      <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
        {zh
          ? 'R 取 0.001987 kcal·mol⁻¹·K⁻¹，T 用开尔文。cis 和 trans 分别表示待转移氢与环丙烷处于同侧和异侧。'
          : 'Use R = 0.001987 kcal·mol⁻¹·K⁻¹ and T in kelvin. Cis and trans locate the transferred hydrogen on the same or opposite side relative to the cyclopropane.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Slider label={zh ? '温度 (°C)' : 'Temperature (°C)'} min={0} max={40} value={temperature} onChange={setTemperature} />
          <Slider label={zh ? '前两条能垒增量 (kcal/mol)' : 'Paths 1 & 2 · add kcal/mol'}
            min={0} max={2} step={0.01} digits={2} value={penalty} onChange={setPenalty} />
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <button type="button" className={linkStyle} onClick={() => { setTemperature(4); setPenalty(0) }}>
              {zh ? '恢复原始能垒' : 'Reset barriers'}
            </button>
            <button type="button" className={linkStyle} onClick={() => setPenalty(+crossover.toFixed(2))}>
              {zh ? '接近等量' : 'Near 50:50'}
            </button>
          </div>
          <p className="text-sm leading-6">
            {zh
              ? '同时抬高前两条路径的能垒，模拟它们失去部分稳定作用。增量是假设值。调温时假设自由能差不变。'
              : 'Raise the first two barriers together to imitate a loss of stabilization. The added energy is hypothetical. The temperature sweep holds the free-energy gaps fixed.'}
          </p>
        </div>
        <figure className="min-w-0 space-y-4 rounded-2xl border border-slate-500/20 bg-white/50 p-4 dark:bg-slate-950/35">
          <figcaption className="text-xs font-semibold">
            {zh ? '当前能垒 (kcal/mol) 与各路径贡献' : 'Current barriers (kcal/mol) and pathway shares'}
          </figcaption>
          {paths.map((path, i) => (
            <div key={path.name} className="space-y-1">
              <div className="flex flex-wrap justify-between gap-x-3 text-[13px] leading-5 tabular-nums">
                <span>{i + 1} · {path.name}</span>
                <span>{energies[i].toFixed(2)}　<strong>{shares[i].toFixed(1)}%</strong></span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-500/15" aria-hidden="true">
                <div style={{ width: shares[i] + '%' }}
                  className={'h-full rounded-full ' + (i < 2 ? 'bg-blue-700 dark:bg-blue-400' : 'bg-amber-600 dark:bg-amber-400')} />
              </div>
            </div>
          ))}
          <div className="flex flex-wrap justify-between gap-x-3 border-t border-slate-400/25 pt-3 text-sm font-semibold tabular-nums" aria-live="polite">
            <span className="text-blue-700 dark:text-blue-300">(1R,5S) · {preferred.toFixed(1)}%</span>
            <span className="text-amber-800 dark:text-amber-300">(1S,5R) · {(100 - preferred).toFixed(1)}%</span>
          </div>
        </figure>
      </div>
      <p>
        {zh
          ? '取 4 °C（277.15 K），用原文给出的四个能垒估算，优势路径合计占 89.4%，表 2 中产物 2 的实测值为 94%。模型选对了方向，低估了选择性。这里使用图中取整后的相对能垒，未重新计算溶剂或构象效应。'
          : 'At 4 °C (277.15 K) the four reported barriers give a combined 89.4% share for the preferred product. Table 2 reports 94% for lactam 2. The model favours the correct product but underestimates the selectivity. This estimate uses rounded barriers without recalculating solvent or conformational effects.'}
      </p>
    </>
  )
}
