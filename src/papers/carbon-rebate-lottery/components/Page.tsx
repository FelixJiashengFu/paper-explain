import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, Slider, Options, Readings, linkStyle, labGrid, panel } from '../../_shared/Study'
import { meta, bibtex, fullText, sections } from '../data/paper'
import { Plot } from '../../_shared/Plot'
import { choice, waves, adjusted } from '../engine/model'

export default function Page({ lang, isDark }: PaperPageProps) {
  const t = (z: string, e: string) => (lang === 'zh' ? z : e)
  const [wave, setWave] = useState('2')
  const [prob, setProb] = useState('50')
  const [units, setUnits] = useState(2)
  const { arms, saving, perTonne } = waves[Number(wave) - 1]
  const result = choice(units, Number(prob))
  const options = [0, 1, 2, 3, 4].map((n) => choice(n, Number(prob)).net)
  const best = options.flatMap((v, n) => (v === Math.max(...options) ? [n] : []))
  return (
    <Study
      {...{ lang, isDark, meta, bibtex, fullText, sections }}
      related={[
        ['global-carbon-budget-2026', t('全球碳收支', 'Global Carbon Budget')],
        ['antarctic-cavity-tipping', t('南极冰架', 'Antarctic ice shelves')],
        ['trial-participation-gap', t('临床试验代表性', 'Trial representation')],
      ]}
      content={{
        model: (
          <>
            <p>
              {t(
                '每轮可以买 0 到 4 件商品，每件花 13 美元。第一件值 15 美元，之后每件少值 0.5 美元。少买一件，研究者就多注销相当于 50 磅 CO₂ 的配额。四轮随机抽一轮结算。',
                'Each unit costs $13. The first is worth $15 and each successive one is worth $0.50 less. Each forgone unit retires allowances for 50 lb of CO₂. One of four rounds is randomly selected for payment.',
              )}
            </p>
            <MathFormula display tex="E[R\mid n]=2p(4-n)\,\mathbf{1}_{n\ge1}" />
            <MathFormula display tex="E[\Pi\mid n]=2n-\tfrac14n(n-1)+E[R\mid n]" />
            <p>
              {t(
                '把边际净收益 2、1.5、1、0.5 相加，得到第二式的前两项。第一式的指示函数很关键。一件也不买时可以抵消全部 200 磅，但没有返现资格。因此仅凭平均购买量推不出开支。',
                'Sum the net marginal benefits of 2, 1.5, 1 and 0.5 to get the first two terms. A zero-unit choice offsets 200 lb but disqualifies the participant from any rebate. Mean purchases alone therefore cannot recover spending.',
              )}
            </p>
          </>
        ),
        lab: (
          <>
            <div className={labGrid}>
              <div className={panel}>
                <Options
                  label={t('获得返现的概率', 'Payment probability')}
                  choices={['0', '10', '25', '50', '100'].map((p) => [p, p + '%'] as const)}
                  value={prob}
                  onChange={setProb}
                />
                <Slider label={t('购买量', 'Units')} value={units} onChange={setUnits} min={0} max={4} />
                <p>
                  {t('只考虑期望金钱收益时，最优购买量为 ', 'Maximum expected payoff at ')}
                  <b>{best.join(t(' 或 ', ' or '))}</b>
                  {t(' 件。', ' units.')}
                </p>
              </div>
              <Plot
                title={t('每种选择的期望净收益（美元）', 'Expected net payoff ($)')}
                xLabel={t('购买量', 'Units bought')}
                xTicks={[0, 1, 2, 3, 4]}
                yTicks={[0, 2, 4, 6, 8]}
                cursor={units}
                curves={[
                  {
                    name: t('含返现', 'Including rebate'),
                    markers: true,
                    points: options.map((v, n) => [n, v]),
                  },
                ]}
              />
            </div>
            <Readings
              items={[
                [t('期望返现', 'Expected rebate'), '$' + result.rebate.toFixed(2)],
                [t('期望净收益', 'Expected net'), '$' + result.net.toFixed(2)],
                [t('抵消量', 'CO₂ offset'), result.offset + ' lb'],
                [t('最优收益差', 'Payoff shortfall'), '$' + (Math.max(...options) - result.net).toFixed(2)],
              ]}
            />
            <p>
              {t(
                '试试把中奖率设成 50%，再从两件改成三件。第三件带来 1 美元净收益，刚好抵掉少拿的 1 美元期望返现。这是规则推演，下面才是实际行为。',
                'At 50%, move from two units to three. The extra dollar of surplus cancels a dollar of expected rebate. Compare this payoff calculation with observed behaviour below.',
              )}
            </p>
          </>
        ),
        results: (
          <>
            <Options
              label={t('实验批次', 'Cohort')}
              choices={[
                ['1', t('第一批', 'Wave 1')],
                ['2', t('第二批', 'Wave 2')],
              ]}
              value={wave}
              onChange={setWave}
            />
            <DataTable
              caption={t(
                '图 1 原始记录汇总 · 每轮平均件数和人均预期返现',
                'Fig. 1 observations · units per round and expected rebate per person',
              )}
              head={['p', 'N', 'R1', 'R2', 'R3', 'R4', t('返现', 'Rebate')]}
              rows={arms.map((a) => [
                a.prob + '%',
                a.n,
                ...a.means.map((m) => m.units.toFixed(3)),
                '$' + a.rebate.toFixed(2),
              ])}
            />
            <p>
              {t('50% 组相对保证返现组节省 ', 'Compared with guaranteed payments, the lottery saved ')}
              <b>{(saving * 100).toFixed(1)}%</b>
              {t(
                '。改为保证返现后，每额外抵消一公吨 CO₂ 的增量开支约为 ',
                ' of expected rebates. Switching to guaranteed payments costs about ',
              )}
              <b>US$ {perTonne.toFixed(0)}</b>
              {t(
                '。这是本批次的描述性比较，论文补充材料 A 用第二批估算这一成本。',
                ' per additional metric tonne of CO₂ in this wave. Supplement A uses wave 2 for this comparison.',
              )}
            </p>
            <p>
              {t(
                '数据取自图 1 工作簿的 8,444 次选择，按批次、组别、轮次和购买件数汇总。每人贡献四轮，按式 S1 平均，不能把四轮当作四名参与者。',
                'The Fig. 1 workbook contains 8,444 choices. Frequencies are grouped by wave, treatment, round and quantity and averaged as in S1. Four rounds come from one person.',
              )}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {t(
                '各批次分别随机分组。将两组的购买量差按下式加权，在每人四轮的平衡设计下可还原控制批次后的点估计。',
                'The waves randomized separately. With four rounds per participant, weighting the within-wave differences reproduces the point estimate adjusted for wave.',
              )}
            </p>
            <MathFormula
              display
              tex="w_i=\frac{n_{50,i}n_{100,i}}{n_{50,i}+n_{100,i}},\quad D=\frac{\sum_i w_i(\bar y_{50,i}-\bar y_{100,i})}{\sum_i w_i}"
            />
            <p>
              <b>D = {adjusted.toFixed(3)}</b>
              {t(
                ' 件。原文 95% 置信区间为 [0.163, 0.325]，下限大于零，说明抽奖组购买更多。要证明非劣，上限需小于预注册的 0.18。区间跨过 0.18，未通过这一检验，也不能断言差距一定超过 0.18。',
                ' units. The reported 95% interval [0.163, 0.325] lies above zero. Lottery participants bought more. Non-inferiority required the upper bound to fall below 0.18. The interval straddles that margin, leaving the size of the disadvantage unresolved.',
              )}
            </p>
            <p>
              {t(
                '置信区间引用原文，未重做聚类推断。四轮线上选择不能验证长期政策效果。',
                'The interval comes from the paper. Clustered inference was not rerun. Four online rounds cannot establish long-term policy outcomes.',
              )}{' '}
              <a className={linkStyle} href="https://doi.org/10.5281/zenodo.22233796">
                {t('数据与代码', 'Data and code')}
              </a>
            </p>
          </>
        ),
      }}
    />
  )
}
