import { useState } from 'react'
import type { PaperPageProps } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { Study, DataTable, Readings, Slider, Options, panel, labGrid, linkStyle } from '../../_shared/Study'
import { bibtex, meta, sections } from '../data/study'
import { baseline, balance, type Fluxes } from '../engine/budget'

function Allocation({ zh, flux }: { zh: boolean; flux: Fluxes }) {
  const { emissions, uptake, allocated } = balance(flux)
  const items = [
    [zh ? '化石与工业' : 'Fossil & industry', flux.fossil, 'text-amber-700 dark:text-amber-300'],
    [zh ? '土地利用变化' : 'Land use', flux.landUse, 'text-rose-700 dark:text-rose-300'],
    [zh ? '大气增加' : 'Atmosphere', flux.atmosphere, 'text-violet-700 dark:text-violet-300'],
    [zh ? '海洋吸收' : 'Ocean', flux.ocean, 'text-blue-700 dark:text-blue-300'],
    [zh ? '陆地吸收' : 'Land', uptake, 'text-teal-700 dark:text-teal-300'],
  ] as const
  const starts = [0, flux.fossil, 0, flux.atmosphere, flux.atmosphere + flux.ocean]
  const title = zh ? '排放与去向 · GtC/年' : 'Emissions and partitioning · GtC/yr'
  return (
    <figure className={panel}>
      <figcaption className="text-sm font-semibold">{title}</figcaption>
      <svg viewBox="0 0 470 184" role="img" aria-label={title} className="w-full text-[18px] tabular-nums">
        {[0, 3, 6, 9, 12, 15].map((x) => (
          <g key={x}>
            <line x1={17 + x * 29} x2={17 + x * 29} y1="30" y2="146" stroke="currentColor" opacity=".2" />
            <text x={17 + x * 29} y="174" fill="currentColor" textAnchor="middle">
              {x}
            </text>
          </g>
        ))}
        <text x="17" y="23" fill="currentColor">
          {zh ? '总排放' : 'Emissions'} · {emissions.toFixed(1)}
        </text>
        <text x="17" y="104" fill="currentColor">
          {zh ? '去向合计' : 'Allocated'} · {allocated.toFixed(1)}
        </text>
        {items.map(([label, value, color], i) => (
          <rect
            key={label}
            x={17 + starts[i] * 29}
            y={i < 2 ? 32 : 112}
            height="32"
            width={29 * Math.max(0, value)}
            fill="currentColor"
            className={color}
          />
        ))}
        <line
          x1={17 + emissions * 29}
          x2={17 + emissions * 29}
          y1="27"
          y2="149"
          stroke="currentColor"
          strokeDasharray="5 4"
          strokeWidth="2"
        />
      </svg>
      <ul className="grid gap-2 text-sm tabular-nums">
        {items.map(([label, value, color]) => (
          <li key={label} className="flex items-center gap-2">
            <span className={'size-3 rounded-sm bg-current ' + color} />
            {label}
            <strong className="ml-auto">{value.toFixed(1)}</strong>
          </li>
        ))}
      </ul>
      <p className="text-xs leading-5">
        {zh
          ? '虚线标出排放总量，两条色带末端的差就是收支不平衡量。'
          : 'The dashed line marks total emissions. The gap between bar ends is the imbalance.'}
      </p>
    </figure>
  )
}

function BudgetLab({ zh }: { zh: boolean }) {
  const [year, setYear] = useState<'2025' | '2026'>('2025')
  const [flux, setFlux] = useState(baseline['2025'])
  const result = balance(flux)
  const isProjection = year === '2026'
  const edited = flux !== baseline[year]
  function choose(next: typeof year) {
    setYear(next)
    setFlux(baseline[next])
  }
  const controls = [
    ['fossil', zh ? '化石与工业' : 'Fossil & industry', 9.5, 11.5],
    ['landUse', zh ? '土地利用变化' : 'Land-use change', 0.5, 2],
    ['atmosphere', zh ? '大气增加' : 'Atmospheric growth', 3, 6],
    ['ocean', zh ? '海洋吸收' : 'Ocean uptake', 2, 4],
    ['land', zh ? '陆地吸收' : 'Land uptake', 2, 5],
  ] as const
  return (
    <>
      <p>
        {zh
          ? '下式沿用论文式 (1)，全部以每年十亿吨碳（GtC/年）计。先将两项来源相加，再减去大气增加量、海洋和陆地的净吸收量。若差额为正，估计排放高于已解释的去向总和。'
          : 'Equation (1) uses billions of tonnes of carbon per year (GtC/yr). Add fossil and land-use emissions, then subtract atmospheric growth and net uptake by ocean and land. A positive imbalance means estimated emissions exceed the total accounted for.'}
      </p>
      <MathFormula
        className="max-sm:text-[13px]"
        display
        tex="B_{\rm IM}=E_{\rm FOS}+E_{\rm LUC}-G_{\rm ATM}-S_{\rm OCEAN}-S_{\rm LAND}"
      />
      <Options<typeof year>
        label={zh ? '选择表 7 的核算方式' : 'Choose the Table 7 method'}
        choices={[
          ['2025', zh ? '2025 · 独立估计' : '2025 · Independent estimates'],
          ['2026', zh ? '2026 · 初步预测' : '2026 · Projection'],
        ]}
        value={year}
        onChange={choose}
      />
      <p>
        {isProjection
          ? zh
            ? '2026 年把陆地碳汇作为剩余项反推。把大气增加量从 4.6 调至 5.6，观察陆地项如何变化。差额按定义为零。'
            : 'For 2026 the land sink is calculated by subtraction. Move atmospheric growth from 4.6 to 5.6 and watch the land term respond. The balance closes by construction.'
          : zh
            ? '2025 年陆地碳汇由动态植被模型独立估计。把大气增加量从 4.4 调至 5.4，其他项不变，观察差额如何从正变负。'
            : 'For 2025 dynamic vegetation models independently estimate land uptake. Change atmospheric growth from 4.4 to 5.4 while holding other terms fixed and watch the imbalance change sign.'}
      </p>
      <div className={labGrid}>
        <div className={panel}>
          <strong className="text-sm">
            {edited
              ? zh
                ? '假设情景'
                : 'Hypothetical scenario'
              : zh
                ? '原表中心值'
                : 'Published central values'}{' '}
            · GtC/{zh ? '年' : 'yr'}
          </strong>
          {controls.map(([key, label, min, max]) => {
            const value = flux[key]
            return value === null ? (
              <p className="text-sm font-semibold" key={key}>
                {zh ? '反推陆地碳汇' : 'Residual land sink'} · {result.uptake.toFixed(1)}
              </p>
            ) : (
              <Slider
                key={key}
                label={label}
                min={min}
                max={max}
                value={value}
                step={0.1}
                digits={1}
                onChange={(v) => setFlux((current) => ({ ...current, [key]: v }))}
              />
            )
          })}
          <button className={linkStyle} onClick={() => choose(year)}>
            {zh ? '恢复原表数值' : 'Restore published values'}
          </button>
        </div>
        <Allocation zh={zh} flux={flux} />
      </div>
      <Readings
        items={[
          [zh ? '排放合计' : 'Emissions', result.emissions.toFixed(1) + ' GtC'],
          [
            zh ? '收支差额' : 'Imbalance',
            (Math.abs(result.imbalance) < 0.001 ? 0 : result.imbalance).toFixed(1) + ' GtC',
          ],
          [zh ? '折算总排放' : 'Converted total', result.co2Mass.toFixed(2) + ' GtCO₂'],
          [zh ? '折算浓度增量' : 'Converted growth', result.growthPpm.toFixed(2) + ' ppm'],
        ]}
      />
      <MathFormula
        className="max-sm:text-[13px]"
        display
        tex="1\ \mathrm{GtC}=3.664\ \mathrm{GtCO_2},\qquad 1\ \mathrm{ppm}\simeq2.124\ \mathrm{GtC}"
      />
      <p>
        {zh
          ? '表 1 的第一项换算把氧的质量也计入，第二项用于混合均匀的大气。上面的读数按一年计算。用表 7 舍入后的 11.7、11.8 GtC 换算得到 42.87、43.24 GtCO₂，和论文报告的 42.8、43.3 略有出入。'
          : 'The first conversion in Table 1 includes the mass of oxygen. The second assumes a well-mixed atmosphere. Readings cover one year. Converting the rounded Table 7 totals of 11.7 and 11.8 GtC gives 42.87 and 43.24 GtCO₂, slightly different from the reported 42.8 and 43.3.'}
      </p>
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
      sections={sections}
      fullText="https://essd.copernicus.org/preprints/essd-2026-895/essd-2026-895.pdf"
      related={[
        [
          'antarctic-cavity-tipping',
          zh ? '南极冰架下的海洋变化' : 'Ocean change beneath Antarctic ice shelves',
        ],
        ['tandem-vehicle-pv', zh ? '车载叠层光伏' : 'Tandem vehicle photovoltaics'],
      ]}
      content={{
        emissions: (
          <>
            <p>
              {zh
                ? '化石与工业排放依据能源、工业生产等数据估算，计入水泥碳化吸收。土地利用变化项把砍伐、森林恢复等过程合并为净排放。另列的陆地碳汇排除了这部分，避免把植被恢复重复计算。'
                : 'Fossil and industrial emissions draw on energy and production data and account for cement carbonation. The land-use term nets processes such as forest clearing and regrowth. The separately estimated terrestrial sink excludes that term to avoid double counting.'}
            </p>
            <DataTable
              caption={zh ? '执行摘要与第 3.4 节 · GtCO₂/年' : 'Executive summary and Section 3.4 · GtCO₂/yr'}
              head={[
                zh ? '来源' : 'Source',
                zh ? '2025 估计' : '2025 estimate',
                zh ? '2026 预测' : '2026 projection',
              ]}
              rows={[
                [zh ? '化石与工业' : 'Fossil & industry', '38.4 ± 1.8', '38.2'],
                [zh ? '土地利用变化' : 'Land-use change', zh ? '≈ 4.4（差值）' : '≈ 4.4 (difference)', '5.1'],
                [zh ? '总计' : 'Total', '42.8 ± 3.2', '43.3'],
              ]}
            />
            <p>
              {zh
                ? '按表中显示的精度计算，化石项预计减少约 0.2 GtCO₂，土地利用项增加约 0.7，合计增加约 0.5。作者报告的化石项增速预测区间是 −1.5% 至 +0.6%，跨过零。土地利用预测部分依赖火灾数据做代理，可信度也较低。'
                : 'At the displayed precision, fossil emissions fall by about 0.2 GtCO₂ while land-use emissions rise by about 0.7, giving a net increase of about 0.5. The projected fossil growth range, −1.5% to +0.6%, spans zero. The land-use projection also carries low confidence because it relies in part on fire activity as a proxy.'}
            </p>
          </>
        ),
        lab: <BudgetLab zh={zh} />,
        revision: (
          <>
            <MathFormula
              className="max-sm:text-[13px]"
              display
              tex="S_{\rm LAND}^{2026}=10.4+1.4-4.6-3.1=4.1\ \mathrm{GtC\,yr^{-1}}"
            />
            <p>
              {zh
                ? '第 2.6.2 节说明了关键区别。2026 年陆地碳汇是由其余四项算出的剩余量，因此任何一项的预测误差都会传入陆地碳汇。2025 年的 0.5 GtC 差额反映多个独立估计并不完全吻合，不能据此断言某处漏排了 0.5 GtC。'
                : 'Section 2.6.2 explains the difference. Projected land uptake in 2026 is the residual of the other four terms and inherits their errors. The 2025 imbalance of 0.5 GtC records disagreement between estimates and cannot locate a missing source.'}
            </p>
            <DataTable
              caption={
                zh
                  ? '补充表 S7 · 同一个 2025 年在两次发布中的中心值（GtC/年）'
                  : 'Supplement Table S7 · Two vintages for 2025, central values in GtC/yr'
              }
              head={[
                zh ? '分量' : 'Component',
                zh ? '2025 年内预测' : 'Projected in 2025',
                zh ? '2026 年复核' : 'Assessed in 2026',
              ]}
              rows={[
                [zh ? '大气增加' : 'Atmospheric growth', '4.9', '4.4'],
                [zh ? '海洋吸收' : 'Ocean uptake', '3.2', '3.2'],
                [zh ? '陆地吸收' : 'Land uptake', '3.4', '3.6'],
              ]}
            />
            <p>
              {zh
                ? '同一个年份，补入完整观测和模型结果后，大气增量下修了 0.5 GtC，海洋吸收的中心值没有变。解读年度预测时应一并注明发布版本。'
                : 'For the same year, fuller observations and models revised atmospheric growth down by 0.5 GtC and left the central ocean estimate unchanged. A projection needs both a target year and a release date.'}
            </p>
          </>
        ),
        limits: (
          <>
            <p>
              {zh
                ? '这是 2026 年 11 月 10 日进入公开讨论的预印本。表 7 和第 3.7.4 节对 2026 年陆地碳汇给出相同的 4.1 GtC 中心值，但不确定度分别为 ±1.4 和 ±0.7 GtC。本页仅用中心值复算，保留这项分歧。实验台调整的是算术关系，不模拟气候反馈。'
                : 'This preprint opened for discussion on 10 November 2026. Table 7 and Section 3.7.4 agree on the 2026 land sink of 4.1 GtC but give different uncertainties, ±1.4 and ±0.7 GtC respectively. The lab uses central values only and leaves that discrepancy unresolved. It models accounting identities without climate feedbacks.'}
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a
                className={linkStyle}
                href="https://globalcarbonbudget.org/fossil-co2-emissions-decrease-in-2026/"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? '全球碳计划年度发布' : 'Global Carbon Project annual release'} ↗
              </a>
              <a
                className={linkStyle}
                href="https://doi.org/10.5194/essd-2026-895-supplement"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? '补充材料（ZIP）' : 'Supplement (ZIP)'} ↗
              </a>
              <a
                className={linkStyle}
                href="https://doi.org/10.18160/GCP-2026"
                target="_blank"
                rel="noreferrer"
              >
                {zh ? '原始数据集' : 'Data release'} ↗
              </a>
            </div>
          </>
        ),
      }}
    />
  )
}
