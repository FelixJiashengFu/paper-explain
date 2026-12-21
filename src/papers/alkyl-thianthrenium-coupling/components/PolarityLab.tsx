import { useState } from 'react'
import type { Lang } from '@/data/paperTypes'
import { MathFormula } from '@/components/MathFormula'
import { DataTable, Options, Readings, Slider, labGrid, linkStyle, panel } from '../../_shared/Study'
import { radicals } from '../data/study'
import { compareRoutes, reportedCrossover, type Radical } from '../engine/polarity'

function YieldChart({ lang, selected, threshold }: { lang: Lang; selected: Radical; threshold: number }) {
  const zh = lang === 'zh'
  const x = (omega: number) => 42 + (omega - 0.9) * 400
  const y = (value: number) => 209 - value * 1.72
  const pida = 'text-blue-700 dark:text-blue-300'
  const barton = 'text-amber-800 dark:text-amber-300'
  const title = zh ? '图 2c · 制盐的 ¹H NMR 产率 (%)' : 'Fig. 2c · ¹H NMR yield of salt (%)'
  return (
    <figure className="min-w-0 rounded-2xl border border-slate-400/30 bg-white/50 p-2 sm:p-4 dark:bg-slate-950/30">
      <figcaption className="px-1 text-sm font-semibold">{title}</figcaption>
      <svg viewBox="0 0 424 264" role="img" aria-label={title + ' · ' + selected[lang]}
        className="block w-full font-mono-tech text-[19px] tabular-nums sm:text-[14px]" fill="currentColor">
        <rect x="42" y="37" width={x(threshold) - 42} height="172" fill="currentColor" className={barton} opacity=".065" />
        <rect x={x(threshold)} y="37" width={Math.max(0, 402 - x(threshold))} height="172" fill="currentColor" className={pida} opacity=".065" />
        {[0, 25, 50, 75, 100].map((tick) => (
          <g key={tick}>
            <path d={'M42 ' + y(tick) + ' H402'} stroke="currentColor" opacity={tick ? 0.17 : 0.45} />
            <text x="35" y={y(tick) + 5} textAnchor="end">{tick}</text>
          </g>
        ))}
        {[0.9, 1.2, 1.5, 1.8].map((tick) => (
          <text key={tick} x={x(tick)} y="230" textAnchor="middle">{tick.toFixed(1)}</text>
        ))}
        <text x="222" y="255" textAnchor="middle">{zh ? '自由基亲电性 ω (eV)' : 'Electrophilicity ω (eV)'}</text>
        <path d={'M' + x(threshold) + ' 30 V209'} stroke="currentColor" strokeDasharray="5 4" strokeWidth="1.6" />
        {radicals.map((r) => {
          const active = r.id === selected.id
          return (
            <g key={r.id} transform={'translate(' + x(r.omega) + ' 0)'}>
              <title>{r[lang] + ' · PIDA ' + r.pida + '% · Barton ' + r.barton + '%'}</title>
              {active && <rect x="-12" y="3" width="24" height="212" rx="9" opacity=".12" />}
              <text y="21" textAnchor="middle" fontWeight={active ? 800 : 400}>{r.id}</text>
              <circle cy={y(r.pida)} r={active ? 7 : 5} className={pida} />
              {r.barton === '<5'
                ? <path d="M-6 199 H6 L0 207 Z" fill="none" stroke="currentColor" strokeWidth="2" className={barton} />
                : <rect x="-5" y={y(r.barton) - 5} width="10" height="10" rx="1" className={barton} />}
            </g>
          )
        })}
      </svg>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-semibold">
        <span className={pida}>● PIDA</span>
        <span className={barton}>■ Barton</span>
        <span className={barton}>▽ Barton &lt;5%</span>
        <span>{zh ? '虚线' : 'Dashed'} · {threshold.toFixed(2)} eV</span>
      </div>
    </figure>
  )
}

export function PolarityLab({ lang }: { lang: Lang }) {
  const zh = lang === 'zh'
  const [id, setId] = useState<Radical['id']>('16')
  const [threshold, setThreshold] = useState(reportedCrossover)
  const { rows, correct, lower, upper } = compareRoutes(threshold)
  const index = rows.findIndex(({ radical }) => radical.id === id)
  const { radical, winner, gap, choice } = rows[index]
  return (
    <>
      <p>
        {zh
          ? '先选 16，再选 15，比较同一个三元环上的甲基和氟。氟吸引电子，算出的自由基亲电性 ω 从 0.93 增至 1.20 eV，产率更高的路线也随之改变。图上方的编号对应表 1 中的盐。'
          : 'Select 16 and then 15 to swap methyl for fluorine on the same three-membered ring. Electron-withdrawing fluorine raises the calculated radical electrophilicity ω from 0.93 to 1.20 eV. The higher-yielding route switches too. Numbers above the plot identify the salts in Table 1.'}
      </p>
      <div className={labGrid}>
        <div className={panel + ' max-sm:[&_fieldset>div]:grid max-sm:[&_fieldset>div]:grid-cols-3'}>
          <Options<Radical['id']>
            label={zh ? '选一个盐的编号' : 'Pick a salt number'}
            value={id}
            choices={radicals.map((r) => [r.id, r.id] as const)}
            onChange={setId}
          />
          <p className="text-sm font-semibold" aria-live="polite">{radical[lang]} · {radical.omega.toFixed(2)} eV</p>
          <Slider label={zh ? '试设分界 t (eV)' : 'Test threshold t (eV)'} min={0.90} max={1.80}
            step={0.01} digits={2} value={threshold} onChange={setThreshold} />
          <p className="text-sm">{zh ? 'ω 低于 t 选 Barton，其余选 PIDA。' : 'Use Barton below t and PIDA at or above t.'}</p>
          <button type="button" className={linkStyle + ' text-sm'} onClick={() => setThreshold(reportedCrossover)}>
            {zh ? '恢复论文分界 ≈ 1.1 eV' : 'Restore paper crossover ≈ 1.1 eV'}
          </button>
        </div>
        <YieldChart lang={lang} selected={radical} threshold={threshold} />
      </div>
      <div aria-live="polite" aria-atomic="true">
        <Readings items={[
          ['PIDA · ' + id, radical.pida + '%'],
          ['Barton · ' + id, radical.barton + '%'],
          [zh ? '按当前分界选择' : 'Threshold choice', choice],
          [zh ? '与较优路线一致' : 'Higher yield chosen', correct + ' / ' + rows.length],
        ]} />
        <p className="mt-3 text-sm">
          {zh
            ? '实测比较 · ' + id + ' 的 ' + winner + ' 路线产率更高，差距为 ' + gap + ' 个百分点。'
            : 'Measured pair · ' + winner + ' gave the higher yield for ' + id + ', by ' + gap + ' percentage points.'}
        </p>
      </div>
      {/* The selected radical name also appears above the chart. Keep all numerical columns on a phone. */}
      <div className="max-sm:[&_tr>:nth-child(2)]:hidden max-sm:[&_th]:px-1 max-sm:[&_td]:px-1 max-sm:[&_th]:text-center max-sm:[&_td]:text-center max-sm:[&_table]:text-xs max-sm:[&_table]:leading-5">
        <DataTable
          caption={zh ? '原文图 2c · ¹H NMR 制盐产率与当前规则的选择' : 'Fig. 2c · Measured ¹H NMR yields and the current route rule'}
          head={[zh ? '盐' : 'Salt', zh ? '自由基' : 'Radical', 'ω (eV)', 'PIDA', 'Barton', zh ? '所选路线' : 'Rule']}
          rows={rows.map(({ radical: r, choice, correct }) => [
            r.id, r[lang], r.omega.toFixed(2), r.pida + '%', r.barton + '%', choice + (correct ? ' ✓' : ' ×'),
          ])}
          active={index}
        />
      </div>
      <p className="text-sm leading-6">
        {zh
          ? '16 的 80% 使用预先分离的 Barton 酯。空心倒三角表示产率低于 5%，因此 15 的差距只能写作大于 92 个百分点。表 1 中带星号的产率按限量试剂计，不能直接当作羧酸的转化率。'
          : 'The 80% entry for 16 used an isolated Barton ester. Open triangles mark yields below 5%, so the gap for 15 can only be stated as greater than 92 percentage points. Starred yields in Table 1 use the limiting reagent as the denominator and do not measure acid conversion.'}
      </p>
      <p>
        <strong>{zh ? '由图推导 · ' : 'Derived from the plot · '}</strong>
        {zh
          ? 'Barton 占优的最高 ω 为 1.09 eV，PIDA 占优的最低 ω 为 1.20 eV。按本页的等号约定，这段区间内的任意分界都能选对六例。'
          : 'The highest ω favouring Barton is 1.09 eV and the lowest favouring PIDA is 1.20 eV. With the equality convention used here, any threshold in this interval picks the higher yield in all six pairs.'}
      </p>
      <MathFormula display tex={lower.toFixed(2) + String.raw` < t / \mathrm{eV} \le ` + upper.toFixed(2)} />
      <p>
        {zh
          ? '试把虚线移到 1.21 eV，15 就会被划给 Barton。移动虚线只改变选择，实测点始终不动。六例只支持一个粗略经验分界，不能给出新底物的产率或反应能垒。'
          : 'Move the line to 1.21 eV and salt 15 switches to Barton. The measurements stay fixed as the rule changes. Six pairs support a rough crossover and cannot supply yields for new substrates or reaction barriers.'}
      </p>
    </>
  )
}
