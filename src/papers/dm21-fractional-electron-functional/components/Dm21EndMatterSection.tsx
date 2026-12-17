import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  ABLATION_VARIANTS,
  BENCHMARK_ROWS,
  DATASET_COUNTS,
  DM21_META,
  HOMO_IP_DEVIATION,
  HOMO_IP_ELEMENTS,
  LIMITATIONS,
  PROVENANCE_NOTES,
  TABLE_S1_COL_STD,
  TABLE_S1_ENERGY_FUNCTIONALS,
  TABLE_S1_ROWS,
  TABLE_S6_FUNCTIONALS,
  TABLE_S6_ROWS,
} from '../data/dm21Data'
import { mean, populationStd } from '../engine/dm21Engine'

export function Dm21EndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const thCls = 'px-2.5 py-2 text-left font-semibold text-slate-500 dark:text-slate-400'
  const tdCls = 'px-2.5 py-2 font-mono-tech text-slate-800 dark:text-slate-100'

  const meanB3 = mean(HOMO_IP_DEVIATION.b3lyp)
  const meanDm = mean(HOMO_IP_DEVIATION.dm21)

  return (
    <section id="dm21-tables" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 核验全表、争议与边界' : '06 · Verified tables, debate and boundaries'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '把原文、SI 与跨表口径放在同一页上逐格复核'
            : 'Main text, SI and cross-table conventions checked cell by cell on one page'}
        </h2>

        {/* Fig. S7 table */}
        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh
            ? 'Fig. S7（p. 52）· 18 个原子 H–Ar：HOMO 投影线在 f = 1 处相对零线的偏离（eV）'
            : 'Fig. S7 (p. 52) · 18 atoms H–Ar: HOMO-projection deviation from the zero line at f = 1 (eV)'}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {zh
            ? '读法：实线 E(N) 的偏离（“很少超过几十 meV”）与这张表的数字不是一回事。表中数值是虚线（用中性原子 HOMO 能量做线性外推 E(0) + f·ε_HOMO）在 f = 1 处相对精确分段线的偏离，等价于 |ε_HOMO + IP_ΔSCF|。均值 3.7（B3LYP）与 2.4（DM21）由本页引擎对 18 个原子重算并复核一致；加粗红框标出 DM21 反而更差的 Be 与 F。'
            : 'How to read it: the deviation of the full E(N) curves (“rarely more than tens of meV”) is not what this table lists. These numbers are the dashed HOMO-projection line (E(0) + f·ε_HOMO) relative to the exact piecewise line at f = 1, i.e. |ε_HOMO + IP_ΔSCF|. The means 3.7 (B3LYP) and 2.4 (DM21) are recomputed here from the 18 atoms and match; red boxes mark Be and F, where DM21 is actually worse.'}
        </p>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[720px] text-xs">
            <thead className="bg-white/60 dark:bg-white/[0.05]">
              <tr>
                <th className={thCls}>{zh ? '泛函' : 'Functional'}</th>
                {HOMO_IP_ELEMENTS.map((el) => (
                  <th key={el} className="px-1.5 py-2 text-right font-semibold text-slate-500 dark:text-slate-400">
                    {el}
                  </th>
                ))}
                <th className="px-2 py-2 text-right font-semibold text-slate-900 dark:text-white">mean</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">B3LYP</td>
                {HOMO_IP_DEVIATION.b3lyp.map((v, i) => (
                  <td key={i} className="px-1.5 py-2 text-right font-mono-tech text-slate-700 dark:text-slate-300">
                    {v.toFixed(1)}
                  </td>
                ))}
                <td className="px-2 py-2 text-right font-mono-tech font-semibold text-slate-950 dark:text-white">
                  {meanB3.toFixed(1)} <span className="font-normal text-slate-500">({HOMO_IP_DEVIATION.reportedMean.b3lyp})</span>
                </td>
              </tr>
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 font-medium text-emerald-700 dark:text-emerald-400">DM21</td>
                {HOMO_IP_DEVIATION.dm21.map((v, i) => {
                  const worse = v > HOMO_IP_DEVIATION.b3lyp[i]
                  return (
                    <td
                      key={i}
                      className={`px-1.5 py-2 text-right font-mono-tech ${
                        worse
                          ? 'rounded bg-rose-500/15 font-semibold text-rose-700 dark:text-rose-300'
                          : 'text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      {v.toFixed(1)}
                    </td>
                  )
                })}
                <td className="px-2 py-2 text-right font-mono-tech font-semibold text-emerald-700 dark:text-emerald-400">
                  {meanDm.toFixed(1)} <span className="font-normal text-slate-500">({HOMO_IP_DEVIATION.reportedMean.dm21})</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          {zh
            ? `引擎复算：B3LYP 均值 ${meanB3.toFixed(3)} → 表列 3.7；DM21 均值 ${meanDm.toFixed(3)} → 表列 2.4。DM21 有 2 个原子（Be、F）偏离大于 B3LYP，16 个更小。`
            : `Engine recomputation: B3LYP mean ${meanB3.toFixed(3)} → printed 3.7; DM21 mean ${meanDm.toFixed(3)} → printed 2.4. DM21 is worse than B3LYP on 2 atoms (Be, F) and better on 16.`}
        </p>

        {/* Table S1 */}
        <h3 className="mt-7 text-sm font-semibold text-slate-950 dark:text-white">
          {zh
            ? 'Table S1（p. 48）· W4-11 误差矩阵：固定泛函换密度 vs 固定密度换能量泛函（kcal/mol）'
            : 'Table S1 (p. 48) · W4-11 error matrix: swap density at fixed functional vs swap energy functional at fixed density (kcal/mol)'}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {zh
            ? '行 = 提供密度的泛函/基组；列 = 用来计算能量的泛函。列底 st.dev. 是同一能量泛函下换密度的敏感度（0.10–0.65）；行末 st.dev. 是同一密度下换能量泛函的敏感度（3.83–4.24）。本页用总体标准差对 7×8 矩阵逐行逐列重算，与原文印出的 st.dev. 全部吻合到 0.01 以内。'
            : 'Rows = functional/basis supplying the density; columns = functional used to evaluate the energy. Bottom st.dev. per column is density sensitivity at a fixed energy functional (0.10–0.65); st.dev. at the row end is energy-functional sensitivity at a fixed density (3.83–4.24). Population standard deviations recomputed here for every row and column of the 7×8 matrix match all printed st.dev. values within 0.01.'}
        </p>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[760px] text-xs">
            <thead className="bg-white/60 dark:bg-white/[0.05]">
              <tr>
                <th className={thCls}>{zh ? '密度来源' : 'Density'}</th>
                <th className={thCls}>{zh ? '基组' : 'Basis'}</th>
                {TABLE_S1_ENERGY_FUNCTIONALS.map((f) => (
                  <th key={f} className="px-2 py-2 text-right font-semibold text-slate-500 dark:text-slate-400">
                    {f}
                  </th>
                ))}
                <th className="px-2 py-2 text-right font-semibold text-slate-900 dark:text-white">st.dev.</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_S1_ROWS.map((row) => (
                <tr key={`${row.density}-${row.basis}`} className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">{row.density}</td>
                  <td className="px-2.5 py-2 font-mono-tech text-slate-600 dark:text-slate-400">{row.basis}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className="px-2 py-2 text-right font-mono-tech text-slate-800 dark:text-slate-100">
                      {v.toFixed(2)}
                    </td>
                  ))}
                  <td className="px-2 py-2 text-right font-mono-tech font-semibold text-amber-700 dark:text-amber-400">
                    {populationStd(row.values).toFixed(2)} <span className="font-normal text-slate-500">({row.rowStd})</span>
                  </td>
                </tr>
              ))}
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 font-semibold text-slate-900 dark:text-white" colSpan={2}>
                  {zh ? 'st.dev.（换密度）' : 'st.dev. (swap density)'}
                </td>
                {TABLE_S1_COL_STD.map((_, c) => {
                  const col = TABLE_S1_ROWS.map((r) => r.values[c])
                  return (
                    <td key={c} className="px-2 py-2 text-right font-mono-tech font-semibold text-blue-700 dark:text-blue-400">
                      {populationStd(col).toFixed(2)} <span className="font-normal text-slate-500">({TABLE_S1_COL_STD[c]})</span>
                    </td>
                  )
                })}
                <td className="px-2 py-2 text-right text-slate-500">—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          {zh
            ? `平均行 st.dev.（能量泛函敏感度）= ${mean(TABLE_S1_ROWS.map((r) => r.rowStd)).toFixed(2)} kcal/mol；平均列 st.dev.（密度敏感度）= ${mean(TABLE_S1_COL_STD).toFixed(2)} kcal/mol；相差约 ${(mean(TABLE_S1_ROWS.map((r) => r.rowStd)) / mean(TABLE_S1_COL_STD)).toFixed(0)} 倍。Table S2 在 BH76 与 MB08 上重复此分析，行 st.dev. 0.20–0.45、列 st.dev. 0.07–0.41，结论相同。`
            : `Mean row st.dev. (energy-functional sensitivity) = ${mean(TABLE_S1_ROWS.map((r) => r.rowStd)).toFixed(2)} kcal/mol; mean column st.dev. (density sensitivity) = ${mean(TABLE_S1_COL_STD).toFixed(2)} kcal/mol; ≈${(mean(TABLE_S1_ROWS.map((r) => r.rowStd)) / mean(TABLE_S1_COL_STD)).toFixed(0)}× apart. Table S2 repeats this on BH76 and MB08 (row st.dev. 0.20–0.45, column st.dev. 0.07–0.41), same conclusion.`}
        </p>

        {/* Cross-table summary */}
        <h3 className="mt-7 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '跨表口径对照：同一指标在不同位置印了什么' : 'Cross-table check: what each location prints for the same metric'}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[680px] text-xs">
            <thead className="bg-white/60 dark:bg-white/[0.05]">
              <tr>
                <th className={thCls}>{zh ? '来源' : 'Source'}</th>
                <th className={thCls}>{zh ? '对象' : 'Object'}</th>
                <th className={thCls}>BBB</th>
                <th className={thCls}>GMTKN55</th>
                <th className={thCls}>QM9</th>
                <th className={thCls}>{zh ? '备注' : 'Note'}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 text-slate-700 dark:text-slate-300">Fig. 4B (p. 21)</td>
                <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">DM21</td>
                <td className={tdCls}>13.20</td>
                <td className={tdCls}>1.50</td>
                <td className={tdCls}>1.66</td>
                <td className="px-2.5 py-2 text-[11px] text-slate-500">{zh ? '主文主图' : 'main headline'}</td>
              </tr>
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 text-slate-700 dark:text-slate-300">Fig. S4B (p. 44)</td>
                <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">DM21</td>
                <td className={tdCls}>15.55</td>
                <td className={tdCls}>1.50</td>
                <td className={tdCls}>1.66</td>
                <td className="px-2.5 py-2 text-[11px] text-amber-700 dark:text-amber-400">
                  {zh ? 'BBB 与 Fig. 4B 不一致' : 'BBB conflicts with Fig. 4B'}
                </td>
              </tr>
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 text-slate-700 dark:text-slate-300">Table S6 (p. 59)</td>
                <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">DM21</td>
                <td className="px-2.5 py-2 text-slate-500">—</td>
                <td className={tdCls}>1.50 MoM · 1.99 W1 · 3.97 W2</td>
                <td className={tdCls}>—</td>
                <td className="px-2.5 py-2 text-[11px] text-slate-500">{zh ? 'MoM 与 Fig. 4B 一致' : 'MoM matches Fig. 4B'}</td>
              </tr>
              {ABLATION_VARIANTS.filter((v) => v.id !== 'DM21').map((v) => (
                <tr key={v.id} className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-2 text-slate-700 dark:text-slate-300">Fig. S4B / Table S6</td>
                  <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">{v.id}</td>
                  <td className={tdCls}>{v.bbb.toFixed(2)}</td>
                  <td className={tdCls}>{v.gmtkn55.toFixed(2)}</td>
                  <td className={tdCls}>{v.qm9.toFixed(2)}</td>
                  <td className="px-2.5 py-2 text-[11px] text-slate-500">{zh ? '两表一致' : 'agree across tables'}</td>
                </tr>
              ))}
              <tr className="border-t border-black/8 dark:border-white/10">
                <td className="px-2.5 py-2 text-slate-700 dark:text-slate-300">Table S6 (p. 59)</td>
                <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">DSD-PBEP86:D3BJ</td>
                <td className="px-2.5 py-2 text-slate-500">—</td>
                <td className={tdCls}>1.35 MoM · 1.81 W1 · 3.16 W2</td>
                <td className={tdCls}>—</td>
                <td className="px-2.5 py-2 text-[11px] text-slate-500">{zh ? '双杂化参照' : 'double-hybrid reference'}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          {zh
            ? `Fig. 4B 的五个泛函：${BENCHMARK_ROWS.map((r) => `${r.label} ${r.gmtkn55}/${r.bbb}/${r.qm9}`).join('；')}（GMTKN55/BBB/QM9，kcal/mol）。Table S6 的 12 列依次为：${TABLE_S6_FUNCTIONALS.join('、')}；共 ${TABLE_S6_ROWS.length} 个已核验子集行（原表 55 行 + 3 个汇总行，本页只收录摘要与 DM21 强/弱项子集）。`
            : `Fig. 4B rows: ${BENCHMARK_ROWS.map((r) => `${r.label} ${r.gmtkn55}/${r.bbb}/${r.qm9}`).join('; ')} (GMTKN55/BBB/QM9, kcal/mol). Table S6 columns in order: ${TABLE_S6_FUNCTIONALS.join(', ')}; ${TABLE_S6_ROWS.length} verified subset rows are transcribed here (the original has 55 subsets + 3 aggregate rows; this page keeps the aggregates and DM21-strong/weak subsets).`}
        </p>

        {/* Dataset counts */}
        <h3 className="mt-7 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? 'Fig. S2（p. 32）· 数据集规模（方括号内为化学反应数）' : 'Fig. S2 (p. 32) · dataset sizes (bracketed numbers = distinct reactions)'}
        </h3>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {DATASET_COUNTS.map((d) => (
            <span
              key={d.name}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] ${
                d.group === 'train-constraint'
                  ? 'border-violet-500/30 bg-violet-500/[0.08] text-violet-800 dark:text-violet-300'
                  : d.group === 'train-chem'
                    ? 'border-blue-500/30 bg-blue-500/[0.08] text-blue-800 dark:text-blue-300'
                    : 'border-slate-500/25 bg-slate-500/[0.06] text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="font-medium">{d.name}</span>
              <span className="font-mono-tech">{d.count.toLocaleString()}</span>
            </span>
          ))}
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
          {zh
            ? '蓝 = 分子训练数据，紫 = 约束数据（FC 570 + FS 504 = 1,074；UEG 5,150 仅用于 DM21mu），灰 = 测试/基准。图注另注明：178 个反应在训练集与 GMTKN55 中重复，13 个反应在 W4-17 与 QM9 中重复（< 0.01% QM9）。'
            : 'Blue = molecular training data, violet = constraint data (FC 570 + FS 504 = 1,074; UEG 5,150 used only by DM21mu), grey = test/benchmark. The caption also notes 178 reactions duplicated between training and GMTKN55 and 13 shared by W4-17 and QM9 (< 0.01% of QM9).'}
        </p>

        {/* Provenance notes */}
        <h3 className="mt-7 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '原文内部不一致（逐条列出，不替作者取舍）' : 'Internal inconsistencies in the paper (listed, not resolved)'}
        </h3>
        <div className="mt-2 flex flex-col gap-3">
          {PROVENANCE_NOTES.map((n, i) => (
            <div key={i} className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.05] p-4">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">{n.title[lang]}</h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{n.body[lang]}</p>
            </div>
          ))}
        </div>

        {/* Limitations */}
        <h3 className="mt-7 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '局限、边界与发表后争议（请连同结论一起读）' : 'Limitations, boundaries and post-publication debate (read with the conclusions)'}
        </h3>
        <div className="mt-2 flex flex-col gap-3">
          {LIMITATIONS.map((lim, i) => (
            <div key={i} className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                {i + 1}. {lim.title[lang]}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{lim.body[lang]}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-dashed border-black/15 p-4 text-xs leading-relaxed text-slate-600 dark:border-white/20 dark:text-slate-400">
          {zh
            ? `溯源说明：本页所有定量数据逐条对照用户提供的 61 页 PDF（Science 正文 17 页 + Supplementary Materials 44 页）核验：Fig. 4B（p. 21）、Fig. S4B（p. 44）、Table S1–S2（p. 48）、Fig. S7（p. 52）、Table S4（p. 54）、Table S6（p. 59）。Table S6 的 55 个子集中只转录了 MOM、WTMAD-1/2 与 9 个代表性子集；Table S5 只取 ⟨S²⟩ 两值。模拟器里的曲率 κ、两站点二聚体、Morse 拉伸曲线、MLP 参数逐层计数与 SCF 两能级模型均为明确标注的教学重构，其公式由本页引擎实时计算并由 Vitest 单测核验，不冒充原文数据。论文 DOI ${DM21_META.doi}；DM21 代码以 Apache-2.0 发布于 Zenodo ${DM21_META.codeDoi}。`
            : `Provenance: every quantitative value was checked against the supplied 61-page PDF (17 pages of Science main text + 44 pages of Supplementary Materials): Fig. 4B (p. 21), Fig. S4B (p. 44), Tables S1–S2 (p. 48), Fig. S7 (p. 52), Table S4 (p. 54), Table S6 (p. 59). Of Table S6’s 55 subsets only MOM, WTMAD-1/2 and 9 representative subsets are transcribed; Table S5 contributes only its two ⟨S²⟩ values. Simulator parameters (curvature κ, two-site dimer, Morse stretch curves, layer-by-layer MLP count, two-level SCF model) are explicitly labelled teaching reconstructions computed live by this page’s engine and checked by Vitest — they are never presented as paper data. Paper DOI ${DM21_META.doi}; DM21 code released under Apache-2.0 at Zenodo ${DM21_META.codeDoi}.`}
        </div>
      </GlassCard>
    </section>
  )
}
