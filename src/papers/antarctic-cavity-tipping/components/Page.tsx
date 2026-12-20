import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, Slider, Options, Readings, labGrid, panel } from '../../_shared/Study'
import { meta, bibtex, fullText, sections } from '../data/paper'
import { band, events, shelves, zone } from '../engine/model'
import { Plot } from '../../_shared/Plot'

export default function Page({ lang, isDark }: PaperPageProps) {
  const t = (z: string, e: string) => (lang === 'zh' ? z : e)
  const [peak, setPeak] = useState(4.2)
  const [show, setShow] = useState('central')
  const [rebound, setRebound] = useState(-1.8)
  const series = [-2.1, -2.05, -1.9, -1.5, -1.2, -1.65, -2, rebound, -2.05, -2.1]
  const { start, recovery } = events(series)
  const states = { below: t('下方', 'Below'), mixed: t('区间内', 'Inside'), above: t('上方', 'Above') }
  const full = show === 'full'
  return (
    <Study
      {...{ lang, isDark, meta, bibtex, fullText, sections }}
      related={[
        ['global-carbon-budget-2026', t('全球碳收支', 'Global Carbon Budget')],
        ['carbon-rebate-lottery', t('碳返现实验', 'Carbon rebate experiment')],
        ['glacial-europe-timeline', t('冰期西欧', 'Ice Age Europe')],
      ]}
      content={{
        model: (
          <>
            <p>
              {t(
                '海冰形成会排盐，使陆架水又冷又密，阻止较暖的绕极深层水进入冰架下方。陆架水逐渐变淡，密度差反转，暖水就能沿海槽流入，从底部加速融冰。',
                'Sea ice formation releases salt, creating cold, dense shelf water that keeps warmer Circumpolar Deep Water out. Freshening can reverse that density gradient, allowing warm water to enter along troughs and increase basal melting.',
              )}
            </p>
            <p>
              {t(
                '先分清两种温度。图 2 用冰架下空腔内的海水位温识别转变。图 5 再问，全球地表气温相对工业化前升高多少时，可能触发这种转变？',
                'Figure 2 identifies the regime from ocean potential temperature in each cavity. Figure 5 asks a different question. How much global surface warming above pre-industrial levels could trigger that shift?',
              )}
            </p>
            <MathFormula display tex="t_*=\min\{t:\bar T_{5\,\mathrm{yr}}(t)>-1.9^\circ\mathrm C\}" />
            <p>
              {t(
                '作者先对空腔内体积平均的月度位温做五年滑动平均。第一次严格高于表面冰点算转变，重新低于冰点且一直持续到模拟结束才算恢复。',
                'The authors smooth monthly volume-averaged potential temperature over five years. Tipping occurs on the first strict crossing. Recovery requires staying below the threshold through the end of the run.',
              )}
            </p>
          </>
        ),
        lab: (
          <>
            <Options
              label={t('比较图 5 的峰值区间', 'Peak ranges from Fig. 5')}
              choices={[
                ['central', t('中心校正', 'Central adjustment')],
                ['full', t('计入校正不确定性', 'Include uncertainty')],
              ]}
              value={show}
              onChange={setShow}
            />
            <Slider
              label={t('相对工业化前的峰值升温（°C）', 'Peak warming above pre-industrial (°C)')}
              min={0}
              max={8}
              step={0.1}
              digits={1}
              value={peak}
              onChange={setPeak}
            />
            <div className={panel}>
              {shelves.map((s) => {
                const { min, max } = full ? band(s) : { min: s.low, max: s.high }
                return (
                  <div key={s.name}>
                    <div className="flex flex-wrap justify-between gap-x-2 text-sm">
                      <b>{s.name}</b>
                      <span>
                        {min.toFixed(2)}–{max.toFixed(2)} °C ·{' '}
                        {states[zone({ ...s, low: min, high: max }, peak)]}
                      </span>
                    </div>
                    <svg className="w-full" viewBox="0 0 520 54" role="img" aria-label={s.name + ' °C'}>
                      <rect x="20" y="9" width="480" height="14" rx="7" fill="currentColor" opacity=".1" />
                      <rect
                        x={20 + 60 * min}
                        y="9"
                        width={60 * (max - min)}
                        height="14"
                        rx="6"
                        className="fill-amber-500/80"
                      />
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((v) => (
                        <text
                          key={v}
                          x={20 + v * 60}
                          y="45"
                          textAnchor="middle"
                          fontSize="16"
                          fill="currentColor"
                        >
                          {v}
                        </text>
                      ))}
                      <path
                        d={'M' + (20 + peak * 60) + ' 3v27'}
                        strokeWidth="4"
                        className="stroke-blue-700 dark:stroke-blue-300"
                      />
                    </svg>
                  </div>
                )
              })}
            </div>
            <p>
              {full
                ? t(
                    '橙带现在包含校正量第 10–90 百分位造成的移动。它表示阈值估计范围，不能用来读出转变概率。',
                    'Orange now includes the 10th–90th percentile spread of the adjustment. It is a threshold envelope, not a probability.',
                  )
                : t(
                    '在这组模拟里，峰值在橙带下方的轨迹都没有转变，上方的都最终转变。落在带内时，持续时长、降温速率和气候内部变率都会影响结果。',
                    'In this ensemble, trajectories below the band never tipped and those above it eventually did. Inside the band, duration, cooling rate and internal variability mattered.',
                  )}
            </p>
            <MathFormula
              display
              tex="\Delta T=\frac{0.152\ \mathrm{psu}}{0.098\ \mathrm{psu}/^\circ\mathrm C}\simeq 1.55^\circ\mathrm C"
            />
            <p>
              {t(
                '模拟的陆架盐度偏低。用偏差除以每度升温的淡化幅度，得到中心校正。图 5 已包含这 1.55 °C，因此扩大范围时要先减掉它，再分别加 0.58 和 2.41 °C（扩展图 6–8）。',
                'Divide the fresh bias by the magnitude of freshening per degree. Figure 5 already includes this 1.55 °C adjustment, so remove it before adding 0.58 and 2.41 °C at the two ends (Extended Data Figs. 6–8).',
              )}
            </p>
            <MathFormula display tex="[L-1.55+0.58,\ U-1.55+2.41]" />
            <Readings
              items={shelves.flatMap((s) => {
                const b = band(s)
                return [
                  [s.name, b.mid.toFixed(1) + ' ± ' + b.half.toFixed(1) + ' °C'],
                  [s.name + t(' · 滞后温差', ' · gap'), (s.tip - s.cold).toFixed(1) + ' °C'],
                ] as [string, string][]
              })}
            />
          </>
        ),
        results: (
          <>
            <DataTable
              caption={t(
                '图 5 · 事件发生时的平均有效升温及独立事件数',
                'Fig. 5 · mean effective warming at each event and unique event counts',
              )}
              head={[t('冰架', 'Shelf'), t('转变', 'Tipping'), t('恢复', 'Recovery'), t('温差', 'Gap')]}
              rows={shelves.map((s) => [
                s.name,
                s.tip + ' °C (n=' + s.nTip + ')',
                s.cold + ' °C (n=' + s.nCold + ')',
                (s.tip - s.cold).toFixed(1) + ' °C',
              ])}
            />
            <p>
              {t(
                '海洋有滞后，实际发生转变时的平均升温可以高于触发转变所需的峰值阈值估计。试着调整下方第 8 个点，看看一次短暂回暖如何推迟恢复判定。',
                'Ocean adjustment takes time. Mean warming at the event can exceed the estimated trigger threshold. Move point 8 below to see how a warm interruption delays recovery.',
              )}
            </p>
            <div className={labGrid}>
              <div className={panel}>
                <Slider
                  label={t('第 8 点位温（°C）', 'Point 8 temperature (°C)')}
                  value={rebound}
                  onChange={setRebound}
                  min={-2.1}
                  max={-1.3}
                  step={0.05}
                  digits={2}
                />
                <p>
                  {t('转变点', 'Tipping')} #{start! + 1} · {t('恢复点', 'Recovery')} #{recovery! + 1}
                </p>
              </div>
              <Plot
                title={t('教学序列 · 已平滑的位温（°C）', 'Illustrative smoothed temperatures (°C)')}
                xLabel={t('采样点', 'Sample')}
                xTicks={[1, 4, 7, 8, 10]}
                yTicks={[-2.2, -1.9, -1.6, -1.3, -1]}
                cursor={8}
                curves={[
                  { name: t('示意', 'Example'), markers: true, points: series.map((v, i) => [i + 1, v]) },
                  {
                    name: t('冰点', 'Freezing'),
                    points: [
                      [1, -1.9],
                      [10, -1.9],
                    ],
                    dash: '5 5',
                  },
                ]}
              />
            </div>
          </>
        ),
        limits: (
          <>
            <p>
              {t(
                '图 6 中，两流域转变后的平均海平面贡献分别为每世纪 1.6 和 5.4 厘米。空腔冷却后冰量损失仍可能持续。作者在部分轨迹上观察到，海平面贡献最快也要在恢复后 200–300 年才趋稳。',
                'In Fig. 6 the catchments contributed an average 1.6 and 5.4 cm per century after tipping. Loss can continue after ocean recovery. Even in favourable runs, contributions only stabilized 200–300 years later.',
              )}
            </p>
            <p>
              {t(
                '53 条轨迹来自同一套 UKESM 模型。页面重算校正范围并演示事件判据，没有重新运行冰盖模型。阈值不能当作所有模型一致的安全线。',
                'All 53 trajectories use UKESM. This page reconstructs the correction and illustrates event detection without rerunning the ice sheet model. Other models could yield different thresholds.',
              )}
            </p>
          </>
        ),
      }}
    />
  )
}
