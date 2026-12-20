import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import type { PaperPageProps } from '@/data/paperTypes'
import { Study, DataTable, Slider, linkStyle, labGrid, panel } from '../../_shared/Study'
import { meta, bibtex, fullText, sections } from '../data/paper'
import { representation, omissions, reduction } from '../engine/model'

export default function Page({ lang, isDark }: PaperPageProps) {
  const t = (z: string, e: string) => (lang === 'zh' ? z : e)
  const [enrol, setEnrol] = useState(41)
  const [burden, setBurden] = useState(98.4)
  const reset = () => {
    setEnrol(41)
    setBurden(98.4)
  }
  const south = representation(enrol, burden)
  const north = representation(100 - enrol, 100 - burden)
  const sample = enrol === 41 && burden === 98.4
  const groupA = t('全球南方', 'Global South'),
    groupB = t('全球北方', 'Global North')
  return (
    <Study
      {...{ lang, isDark, meta, bibtex, fullText, sections }}
      related={[
        ['carbon-rebate-lottery', t('实验中的分组与估计', 'Experimental groups')],
        ['navigation-cortex', t('脑成像样本', 'Neuroimaging samples')],
      ]}
      content={{
        model: (
          <>
            <p>
              {t(
                '假设一种疾病造成的全球健康损失有四分之一发生在某地，当地却只占相关临床试验入组人数的十分之一。相对疾病负担，该地的参与比例只有 0.10 ÷ 0.25 = 0.4。',
                'Suppose a region bears one quarter of global health loss from a disease but accounts for one tenth of trial participants for that disease. Its participation-to-burden ratio is 0.10 ÷ 0.25 = 0.4.',
              )}
            </p>
            <MathFormula display tex="\mathrm{PBR}_{c,d,t}=\frac{P_{c,d,t}/P_{g,d,t}}{B_{c,d,t}/B_{g,d,t}}" />
            <p>
              {t(
                '原文在同一疾病 d、同一年 t 下比较国家 c 和全球 g。P 是参加随机对照试验的人数，B 是用伤残调整寿命年（DALY）衡量的健康损失。比值为 1 表示两个份额一致。',
                'For disease d and year t, compare country c with the globe g. P counts randomized trial participants. B measures health loss in disability-adjusted life years (DALYs). A ratio of one indicates proportional representation.',
              )}
            </p>
          </>
        ),
        lab: (
          <>
            <p>
              {t(
                '以图 1b 正文和补充表 6 的孕产妇与新生儿疾病为起点。全球南方承担 98.4% 的疾病负担，全球北方占入组人数的 59%。用补数得到另外两项。',
                'Start from maternal and neonatal disorders in the text accompanying Fig. 1b and Supplementary Table 6. The Global South bears 98.4% of the burden. The Global North accounts for 59% of enrolment. Take complements to obtain the other shares.',
              )}
            </p>
            <div className={labGrid}>
              <div className={panel}>
                <Slider
                  label={groupA + t('入组份额 (%)', ' enrolment (%)')}
                  min={0}
                  max={100}
                  step={0.1}
                  digits={1}
                  value={enrol}
                  onChange={setEnrol}
                />
                <Slider
                  label={groupA + t('负担份额 (%)', ' burden (%)')}
                  min={0.1}
                  max={99.9}
                  step={0.1}
                  digits={1}
                  value={burden}
                  onChange={setBurden}
                />
                <div className="flex flex-wrap gap-4">
                  <button className={linkStyle} onClick={() => setEnrol(burden)}>
                    {t('按负担分配', 'Match burden')}
                  </button>
                  <button className={linkStyle} onClick={reset}>
                    {t('恢复原例', 'Reset')}
                  </button>
                </div>
              </div>
              <figure className={panel}>
                <figcaption>
                  {sample
                    ? t('原文份额 · 两地区合并计算', 'Reported shares · regional calculation')
                    : t('自选情景', 'Hypothetical scenario')}
                </figcaption>
                {[
                  [t('入组', 'Enrolment'), enrol],
                  [t('负担', 'Burden'), burden],
                ].map(([label, v]) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm">
                      <span>{label}</span>
                      <b>
                        {Number(v).toFixed(1)}% / {(100 - Number(v)).toFixed(1)}%
                      </b>
                    </div>
                    <svg
                      viewBox="0 0 400 23"
                      className="w-full"
                      aria-label={label + ' · ' + v + '%'}
                      role="img"
                    >
                      <rect width="400" height="23" className="fill-amber-500" />
                      <rect width={Number(v) * 4} height="23" className="fill-blue-600" />
                    </svg>
                  </div>
                ))}
                <div className="flex flex-wrap gap-4 text-sm">
                  <span>
                    <b className="text-blue-600 dark:text-blue-400">■</b> {groupA}
                  </span>
                  <span>
                    <b className="text-amber-500">■</b> {groupB}
                  </span>
                </div>
              </figure>
            </div>
            <DataTable
              caption={t(
                '由两地区份额推导 · 原文模型使用国家层面的数据',
                'Derived from regional shares · the study model uses country-level data',
              )}
              head={[
                t('地区', 'Region'),
                'PBR',
                'ln(PBR)',
                t('入组减负担（百分点）', 'Gap (percentage points)'),
              ]}
              rows={[south, north].map((r, i) => [
                i ? groupB : groupA,
                r.ratio?.toFixed(3),
                r.log?.toFixed(2) ?? t('无定义', 'Undefined'),
                r.gap.toFixed(1),
              ])}
            />
            <p>
              {t(
                '当分母接近零时，比值会很大。点“按负担分配”可同时把两组 PBR 调到 1。这里由取整后的份额推算，结果不等于各国 PBR 的简单平均。',
                'A small denominator magnifies the ratio. Match burden to bring both PBRs to one. These are ratios derived from rounded group shares, not averages of country ratios.',
              )}
            </p>
          </>
        ),
        results: (
          <>
            <p>
              {t(
                '2000–2024 年间，固定效应模型已经解释的变异中，国家占 88.9%，疾病占 3.4%，时间占 7.7%（扩展图 4b）。88.9% 的分母是已解释部分，不能当成全部变异，也不能用来认定因果。',
                'For 2000–2024, country, disease and time accounted for 88.9%, 3.4% and 7.7% of variation explained by the fixed-effects model (Extended Data Fig. 4b). These shares partition explained variation only and do not establish causality.',
              )}
            </p>
            <MathFormula display tex="\Delta G_{\%}=100\,(G_0-G_1)/G_0" />
            <DataTable
              caption={t(
                '图 2b、d · 按各自基线复算基尼系数降幅',
                'Fig. 2b,d · Gini reductions against separate baselines',
              )}
              head={[t('剔除对象', 'Exclusion'), t('数量', 'Count'), 'G₀', 'G₁', t('降幅', 'Reduction')]}
              rows={omissions.map((d, i) => [
                i ? t('入组人数最多的国家', 'Highest enrolment') : t('CIS 最高的疾病', 'Highest disease CIS'),
                d.removed + ' / ' + d.total,
                d.before,
                d.after,
                reduction(d.before, d.after).toFixed(1) + '%',
              ])}
            />
            <p>
              {t(
                'CIS 衡量单个疾病对不平等的贡献。两次分析的排序依据和起始基尼系数都不同。剔除样本是敏感性检验，不能直接推断把资源转移到某地的实际效果。',
                'CIS measures the contribution to inequality. The exclusion exercises differ in ranking criterion and baseline Gini. They test sensitivity to composition and cannot estimate the effect of shifting resources.',
              )}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {t(
                '样本来自 PubMed 收录并有完整地域、入组和疾病资料的已发表试验。多国试验的参与者按报告国家的人口比例分摊。这个假设可能掩盖实际招募差异。',
                'The sample uses published PubMed trials with complete geography, enrolment and disease information. The study apportioned multinational trial participants by population across reported countries, potentially masking recruitment differences.',
              )}
            </p>
            <p>
              {t(
                '本页根据方法部分重算比例和基尼系数降幅，未重建 78,117 项试验的原始记录或回归模型。',
                'Calculations cover ratios and Gini reductions. The underlying trial database and regressions have not been reconstructed.',
              )}
            </p>
          </>
        ),
      }}
    />
  )
}
