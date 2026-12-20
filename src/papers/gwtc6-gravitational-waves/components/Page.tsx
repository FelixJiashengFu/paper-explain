import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { Study, DataTable, Readings, Slider, Options, panel, labGrid, linkStyle } from '../../_shared/Study'
import { bibtex, meta, sections } from '../data/study'
import { events, pipelines } from '../data/events'
import { classify, tally, type Search } from '../engine/catalog'

function Explorer({ zh }: { zh: boolean }) {
  const [search, setSearch] = useState<Search>('any')
  const [minimum, setMinimum] = useState(0.5)
  const [limit, setLimit] = useState('1')
  const [index, setIndex] = useState(7)
  const stats = tally(search, minimum, +limit)
  const labels = {
    high: zh ? '双门槛通过' : 'Both cuts',
    other: zh ? '仅概率通过' : 'Probability only',
    veto: zh ? '验证否决' : 'Vetoed',
    below: zh ? '未通过概率门槛' : 'Below or absent',
  }
  const colors = {
    high: 'text-blue-700 dark:text-blue-300',
    other: 'text-teal-700 dark:text-teal-300',
    veto: 'text-orange-700 dark:text-orange-300',
    below: 'text-slate-400 dark:text-slate-600',
  }
  const [id, ...cells] = events[index]
  const status = classify(events[index], search, minimum, +limit)
  return (
    <>
      <p>
        {zh
          ? '每个符号代表表 2、3 的一行，点击可查阅原值。先切换到 GstLAL，再调高概率下限，观察哪些事件消失。默认参数与目录一致，其他设置只用于比较。'
          : 'Select any symbol to inspect a row from Tables 2–3. Try GstLAL, then raise the probability floor and see which events drop out. Only the defaults match the catalog selection.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <Options<Search>
            label={zh ? '搜索程序' : 'Search'}
            choices={[['any', zh ? '任意一套' : 'Any'], ...pipelines.map((p) => [p, p] as const)]}
            value={search}
            onChange={setSearch}
          />
          <Slider
            label={zh ? '天体起源概率下限' : 'Minimum astrophysical probability'}
            min={0.5}
            max={0.99}
            value={minimum}
            step={0.01}
            digits={2}
            onChange={setMinimum}
          />
          <Options
            label={zh ? '误报率上限（严格小于，次/年）' : 'FAR below (per year)'}
            choices={['0.01', '0.1', '1', '10', '100'].map((t) => [t, t] as const)}
            value={limit}
            onChange={setLimit}
          />
          <button
            className={linkStyle}
            onClick={() => {
              setSearch('any')
              setMinimum(0.5)
              setLimit('1')
              setIndex(7)
            }}
          >
            {zh ? '恢复目录条件' : 'Restore catalog cuts'}
          </button>
        </div>
        <div className={panel}>
          <svg
            role="img"
            viewBox="0 0 390 240"
            aria-label={
              zh
                ? '表 2 与表 3 的筛选结果，圆圈标记所选事件'
                : 'Selection by table, with a ring around the chosen event'
            }
          >
            {events.map((row, i) => {
              const kind = classify(row, search, minimum, +limit)
              const j = i < 68 ? i : i - 68
              return (
                <g
                  key={row[0]}
                  className="cursor-pointer"
                  onClick={() => setIndex(i)}
                  transform={
                    'translate(' +
                    (15 + (j % 17) * 22.5) +
                    ',' +
                    ((i < 68 ? 38 : 166) + Math.floor(j / 17) * 24) +
                    ')'
                  }
                >
                  <title>{row[0] + ' · ' + labels[kind]}</title>
                  <circle r="11" fill="transparent" />
                  {i === index && <circle r="10" stroke="currentColor" strokeWidth="1.5" fill="none" />}
                  {kind === 'high' ? (
                    <circle r="6" fill="currentColor" className={colors.high} />
                  ) : kind === 'other' ? (
                    <path d="M0 -7L7 0 0 7 -7 0Z" fill="currentColor" className={colors.other} />
                  ) : kind === 'veto' ? (
                    <path
                      d="M-5 -5L5 5M-5 5L5 -5"
                      stroke="currentColor"
                      strokeWidth="3"
                      className={colors.veto}
                    />
                  ) : (
                    <circle r="2" fill="currentColor" className={colors.below} />
                  )}
                </g>
              )
            })}
            <text x="6" y="16" fill="currentColor" fontSize="13">
              {zh ? '表 2 · 68 行，含 1 次否决' : 'Table 2 · 68 rows including one veto'}
            </text>
            <text x="6" y="144" fill="currentColor" fontSize="13">
              {zh ? '表 3 · 33 行' : 'Table 3 · 33 rows'}
            </text>
          </svg>
          <div className="flex flex-wrap gap-3 text-xs">
            {(['high', 'other', 'veto', 'below'] as const).map((kind, i) => (
              <span key={kind}>
                <strong className={colors[kind]}>{['●', '◆', '×', '·'][i]}</strong> {labels[kind]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Readings
        items={[
          [zh ? '通过概率门槛（否决前）' : 'Above floor before veto', String(events.length - stats.below)],
          [labels.veto, String(stats.veto)],
          [labels.high, String(stats.high)],
          [labels.other, String(stats.other)],
        ]}
      />
      <label className="flex flex-wrap items-center gap-3 text-sm">
        {zh ? '查看任一事件' : 'Inspect any event'}
        <select
          className="rounded-xl border border-slate-400/50 bg-white px-3 py-2 dark:bg-slate-900"
          value={index}
          onChange={(e) => setIndex(+e.target.value)}
        >
          {events.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
        <strong>{labels[status]}</strong>
      </label>
      <DataTable
        caption={id + (zh ? ' · 原表数值，横线表示未找到' : ' · Published values, dash for no trigger')}
        head={[zh ? '搜索' : 'Search', 'FAR (yr⁻¹)', 'p_astro']}
        rows={cells.map((c, i) => [pipelines[i], c?.[0] ?? '–', c?.[1] ?? '–'])}
        active={pipelines.findIndex((p) => p === search)}
      />
    </>
  )
}

export default function Page(props: PaperPageProps) {
  const zh = props.lang === 'zh'
  return (
    <Study
      {...props}
      meta={meta}
      bibtex={bibtex}
      fullText="https://arxiv.org/pdf/2612.23563v1"
      sections={sections}
      related={[
        ['atlas-instanton-search', zh ? 'ATLAS 的背景估计' : 'ATLAS background estimation'],
        ['millimeter-qubit-readout', zh ? '量子读出中的条件概率' : 'Conditional probability in qubit readout'],
      ]}
      content={{
        rules: (
          <>
            <p>
              {zh
                ? '一个波形像黑洞并合，还要问两件事。纯噪声多久会产生一次同等或更强的触发？这个候选来自天体的概率又是多少？前者是误报率 FAR，带时间单位。后者是无量纲的天体起源概率，依赖背景、天体事件率及搜索灵敏度。'
                : 'A merger-like waveform raises two questions. How often would noise alone produce an equally or more highly ranked trigger? How likely is this candidate to have an astrophysical origin? The first is a false-alarm rate (FAR) with units of inverse time. The second is a probability that depends on the noise background, astrophysical rates and search sensitivity.'}
            </p>
            <MathFormula display tex="C = \{i \notin V : \exists k,\ p_{ik}\geq 0.5\}" />
            <MathFormula
              display
              tex="H = \{ i \in C : \exists k,\ p_{ik}\geq 0.5 \land \mathrm{FAR}_{ik} < 1\,\mathrm{yr}^{-1} \}"
            />
            <p>
              {zh
                ? '把第 2.1、3 节写成集合。i 是事件，k 是搜索程序，V 是验证中被否决的事件。先按事件去重，满足概率条件并通过验证的计入 C。高纯度集合 H 还要求同一套程序同时过两道门槛。'
                : 'In this notation for Sections 2.1 and 3, i indexes an event, k a pipeline and V the vetoes. Count each event once in C when a search meets the probability floor and the event survives validation. The high-purity subset H requires one pipeline to meet both thresholds.'}
            </p>
          </>
        ),
        lab: <Explorer zh={zh} />,
        events: (
          <>
            <DataTable
              caption={zh ? '表 2、3 与正文第 2.1、3.3 节' : 'Tables 2–3 and Sections 2.1, 3.3'}
              head={[zh ? '事件' : 'Event', zh ? '关键证据' : 'Evidence', zh ? '处理' : 'Outcome']}
              rows={[
                [
                  'GW250210_123213',
                  'GstLAL · 0.94 yr⁻¹ · p = 0.91',
                  zh ? '与 Hanford 的强瞬态噪声重叠，否决' : 'Vetoed after a loud glitch at Hanford',
                ],
                [
                  'GW250206_212530',
                  'MBTA · 2.7 yr⁻¹ · p = 0.75',
                  zh
                    ? '保留并额外估计源参数，未进高纯度子集'
                    : 'Extra source analysis outside the high-purity set',
                ],
                [
                  'GW250830_102418',
                  zh ? '90% 可信天区仅 3 平方度' : '90% credible sky area of just 3 deg²',
                  zh ? '高纯度样本，定位最精确' : 'Best sky localization, high-purity sample',
                ],
              ]}
            />
            <p>
              {zh
                ? '最响亮和定位最准是两回事。O4c 最强事件 GW250207_115645 的网络匹配滤波信噪比为 68.9。它来自源参数分析，不能用表 2 中某一搜索程序的信噪比替代。'
                : 'Loudness and localization are distinct. GW250207_115645 had the largest network matched-filter SNR in O4c, 68.9, from the source analysis. Individual search SNRs in Table 2 answer a different question.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '在 1,423 个触发中，1,322 个低于概率门槛，1 个被否决，留下 67 + 33 = 100 个。第 2.1.4 节估计这 100 个的纯度为 0.897，低于门槛的触发中也可能有约 29 个真信号。候选数不能直接当作真实并合数。'
                : 'Of 1,423 triggers, 1,322 fall below the floor and one was vetoed, leaving 67 + 33 = 100. Section 2.1.4 estimates a purity of 0.897 for the 100, and about 29 real signals among the subthreshold triggers. Candidate counts alone do not measure the number of real mergers.'}
            </p>
            <p>
              {zh
                ? '入选缘由是第四轮观测的最终目录发布。实验台使用预印本 v1 表 2、3 刊出的舍入值和不等号，未重跑应变搜索或重估概率；更改门槛只重分这 101 行。'
                : 'Selected for the catalog release closing the fourth observing run. The lab uses rounded values and bounds from preprint v1 Tables 2–3. Changing cuts reclassifies only these 101 rows. No strain search or probability estimation is rerun.'}{' '}
              <a
                className={linkStyle}
                href="https://ligo.org/science-summaries/O4c_catalog_omnibus/"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? 'LIGO 合作组发布解读' : 'LIGO release summary'} ↗
              </a>
            </p>
          </>
        ),
      }}
    />
  )
}
