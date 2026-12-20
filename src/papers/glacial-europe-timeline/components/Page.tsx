import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, Slider, Options, Readings, linkStyle, panel } from '../../_shared/Study'
import { meta, bibtex, fullText, sections } from '../data/paper'
import { specimens } from '../data/sites'
import { estimate } from '../engine/model'

export default function Page({ lang, isDark }: PaperPageProps) {
  const t = (z: string, e: string) => (lang === 'zh' ? z : e)
  const [event, setEvent] = useState('3')
  const [years, setYears] = useState(29)
  const early = estimate(3, years),
    late = estimate(4, years)
  const result = event === '3' ? early : late
  const left = event === '3' ? 21000 : 16000
  const x = (n: number) => 132 + (left - n) * 0.094
  return (
    <Study
      {...{ lang, isDark, meta, bibtex, fullText, sections }}
      related={[
        ['antarctic-cavity-tipping', t('气候转变', 'Climate transitions')],
        ['trial-participation-gap', t('样本与代表性', 'Representation')],
      ]}
      content={{
        model: (
          <>
            <p>
              {t(
                '法国西南部的六个个体提供了六个观察时点。最早的 CuzoulVers 与法国西南部与伊比利亚避难所（FIR）、巴尔干–意大利避难所（BIR）和古北欧亚人群（ANE）三类参考祖源都有联系。后来的样本中，这种三方组合消失，BIR 信号却在不同时段再次出现。',
                'Six individuals from southwestern France offer six snapshots. The oldest, CuzoulVers, shows affinities with Franco-Iberian (FIR), Balko-Italian (BIR) and Ancient North Eurasian (ANE) sources. The three-way combination disappears in later samples, while BIR appears again at distinct times.',
              )}
            </p>
            <DataTable
              caption={t(
                '补充表 1 · 校正后的放射性碳年代区间（2σ）',
                'Supplementary Table 1 · calibrated radiocarbon intervals (2σ)',
              )}
              head={[t('样本', 'Sample'), 'cal BP', t('覆盖度', 'Coverage')]}
              rows={specimens.map(([s, a, b, c]) => [s, b + '–' + a, c.toFixed(2) + '×'])}
            />
            <p>
              {t(
                '例如，Lalinde 比 Chancelade 晚了约三千年，却更接近 FIR 祖源。只按时间向前排，并不会得到 BIR 成分逐步增长的简单轨迹。',
                'Lalinde lived around three millennia after Chancelade yet shows a stronger FIR profile. The sequence does not show a simple steady rise in BIR ancestry.',
              )}
            </p>
          </>
        ),
        lab: (
          <>
            <p>
              {t(
                '遗骸测年告诉我们这个人生活在什么时候。祖先之间的混合发生得更早，研究者用 DATES 估算相隔的代数。BP 以距今计，越早数值越大，因此把代数 g 乘代长 L 后加在样本年代上。',
                'Radiocarbon dating places an individual in time. DATES estimates how many generations earlier admixture occurred. An older event has a larger age in years before present (BP), so add generations g times years per generation L.',
              )}
            </p>
            <MathFormula display tex="A_i=B_i+g_iL,\qquad \sigma_{A_i}=L\sigma_{g_i}" />
            <Options
              label={t('按论文图 3 编号', 'Event IDs from Fig. 3')}
              choices={[
                ['3', t('事件 3 · 法国与西班牙', 'Event 3 · Franco-Cantabria')],
                ['4', t('事件 4 · 西欧', 'Event 4 · western Europe')],
              ]}
              value={event}
              onChange={setEvent}
            />
            <div className={panel}>
              <Slider
                value={years}
                onChange={setYears}
                min={20}
                max={35}
                label={t('每代年数', 'Years per generation')}
              />
              <button className={linkStyle} onClick={() => setYears(29)}>
                {t('恢复论文假设（29 年）', 'Restore 29 years')}
              </button>
              <svg
                viewBox="0 0 540 236"
                role="img"
                aria-label={t(
                  '各遗址的样本年代与估计混合年代',
                  'Sample dates and admixture estimates by site',
                )}
                className="mx-auto w-full max-w-2xl font-mono-tech text-[16px]"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i}>
                    <path d={'M' + x(left - i * 1000) + ' 10v184'} stroke="currentColor" opacity=".15" />
                    <text x={x(left - i * 1000)} y="220" textAnchor="middle" fill="currentColor">
                      {left - i * 1000}
                    </text>
                  </g>
                ))}
                {result.rows.map((s, i) => (
                  <g key={s.name} transform={'translate(0 ' + (33 + i * 45) + ')'}>
                    <text x={0} y="5" fill="currentColor">
                      {s.name}
                    </text>
                    <path stroke="currentColor" opacity=".5" d={'M' + x(s.age) + ' 0H' + x(s.bp)} />
                    <line
                      x1={x(s.age - s.error)}
                      x2={x(s.age + s.error)}
                      y1="0"
                      y2="0"
                      strokeWidth="10"
                      className="stroke-blue-500/30"
                    />
                    <circle cx={x(s.bp)} r={5} className="fill-amber-500" />
                    <circle cx={x(s.age)} r={6} className="fill-blue-600 dark:fill-blue-300" />
                  </g>
                ))}
              </svg>
              <p className="text-sm">
                {t(
                  '从左到右由早到晚（年 BP）。橙点为样本，蓝点为混合年代，色带只反映代数的 ±1 个标准差。',
                  'Older to younger, in years BP. Amber marks the sample. Blue marks admixture. Bands show ±1 SD from the generation estimate alone.',
                )}
              </p>
            </div>
            <Readings
              items={[
                [t('所选事件均值', 'Mean BP'), result.mean.toFixed(0)],
                [t('地点间标准差', 'Across-site SD'), result.spread.toFixed(0)],
                [t('两次相隔（年）', 'Gap in years'), (early.mean - late.mean).toFixed(0)],
                [t('代长设定', 'Assumption'), years === 29 ? t('论文值', 'Paper') : t('自选', 'Custom')],
              ]}
            />
          </>
        ),
        results: (
          <>
            <DataTable
              caption={t(
                '补充表 9 · 最后一列始终保留原文的 29 年代长',
                'Supplementary Table 9 · last column always uses the published 29 years',
              )}
              head={[
                t('遗址', 'Site'),
                t('样本 BP', 'Sample BP'),
                'g ± SD',
                t('重算 BP', 'Derived BP'),
                t('原表 BP', 'Paper BP'),
              ]}
              rows={result.rows.map((s) => [
                s.name,
                s.bp,
                s.g + ' ± ' + s.sd,
                s.age.toFixed(s.pulse === 3 ? 2 : 1),
                s.published,
              ])}
            />
            <MathFormula
              display
              tex="\bar A=\tfrac14\sum_{i=1}^{4}A_i,\quad s=\sqrt{\tfrac13\sum_{i=1}^{4}(A_i-\bar A)^2}"
            />
            <p>
              {t(
                '每组四个遗址等权。按原文代长，得到 19,175 ± 214 和 14,207 ± 203 年 BP。这里的标准差描述地点间的离散性。表 9 另含发表过的比较样本，年代取该表的 Date BP 列，不能直接用表 1 的区间中点替换。',
                'Equal weights across four sites per group give 19,175 ± 214 and 14,207 ± 203 years BP at the original generation length. SD describes between-site scatter. Table 9 includes published comparison samples and uses its own Date BP column, which can differ from Table 1 interval midpoints.',
              )}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {t(
                '这些时期分别与末次盛冰期结束以及后来的显著升温相近。时间相近提供了迁移假说的线索，样本本身无法证明气候是唯一驱动因素。参考祖源是统计模型采用的比较对象，不能直接等同于考古文化。',
                'The pulses fall near the end of the Last Glacial Maximum and a later warming. Timing motivates migration hypotheses but cannot isolate climate as a cause. Ancestry proxies in a statistical model do not map directly to archaeological cultures.',
              )}
            </p>
            <p>
              {t(
                '这里只换算已发表的代数和日期，未重新拟合古 DNA 数据。按表 9 的精度取整后，八处遗址的重算年代与原表一致。',
                'The lab converts published generation estimates without refitting ancient DNA. All eight sites agree at the precision reported in Table 9.',
              )}{' '}
              <a href={fullText + '#MOESM3'} className={linkStyle}>
                {t('补充表 1–12', 'Supplementary Tables 1–12')}
              </a>
            </p>
          </>
        ),
      }}
    />
  )
}
