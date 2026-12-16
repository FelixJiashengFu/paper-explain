import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  COST_ANALYSIS,
  DFT_AEM_OVERPOTENTIALS,
  DFT_LOM_OVERPOTENTIALS,
  DFT_SYSTEMS,
  FIGURE2_PDS_ARROWS_EV,
  LIMITATIONS,
  STABILITY_72H,
  SYNTHESIS_AND_MODEL,
  TABLE1_CATALYSTS,
} from '../data/mno2Data'
import { catalystRatios, maxStepFromOverpotential } from '../engine/mno2Engine'

export function Mno2EndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const thCls = 'px-2.5 py-2 text-left font-semibold text-slate-500 dark:text-slate-400'
  const tdCls = 'px-2.5 py-2 font-mono-tech text-slate-800 dark:text-slate-100'
  return (
    <section id="mno2-tables" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '05 · 核验全表与边界' : '05 · Verified Tables & Scope'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? 'Table 1–4 逐行对照原文，并画出“测到了／没测到”的边界'
            : 'Tables 1–4 checked line by line, with the measured/unmeasured boundary drawn'}
        </h2>

        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? 'Table 1（p. 10）· 实验性能全表（C_s = 0.04 mF/cm²；比活性在 1.6 V vs RHE、按 ECSA 归一）' : 'Table 1 (p. 10) · full experimental set (C_s = 0.04 mF/cm²; specific activity at 1.6 V vs RHE, ECSA-normalised)'}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-white/60 dark:bg-white/[0.05]">
              <tr>
                <th className={thCls}>{zh ? '催化剂' : 'Catalyst'}</th>
                <th className={thCls}>η₁₀ (mV)</th>
                <th className={thCls}>ECSA (cm²)</th>
                <th className={thCls}>Tafel (mV/dec)</th>
                <th className={thCls}>µA/cm²_ECSA</th>
                <th className={thCls}>{zh ? '派生比值（相对原样）' : 'Derived (vs pristine)'}</th>
              </tr>
            </thead>
            <tbody>
              {TABLE1_CATALYSTS.map((c) => {
                const r = catalystRatios(c.etaMv, c.ecsaCm2, c.specificActivity)
                return (
                  <tr key={c.id} className="border-t border-black/8 dark:border-white/10">
                    <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">{c.label}</td>
                    <td className={tdCls}>{c.etaMv}</td>
                    <td className={tdCls}>{c.ecsaCm2}</td>
                    <td className={tdCls}>{c.tafelMvPerDec}</td>
                    <td className={tdCls}>{c.specificActivity.toFixed(2)}</td>
                    <td className="px-2.5 py-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
                      {c.id === 'pristine'
                        ? '—'
                        : `Δη −${r.etaImprovementMv} mV · ECSA ×${r.ecsaRatio.toFixed(2)} · 比活 ×${r.specificActivityRatio.toFixed(2)}`}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
          {zh
            ? '“派生比值”一列由本页引擎自 Table 1 原值计算：Co₀.₁₅ 比活性 ×3.86（正文“3.9×”）、ECSA 全部 ×1.24–1.56（正文“1.2–1.6×”）均可对回。'
            : 'The derived-ratio column is computed by this page’s engine from the Table 1 values: Co₀.₁₅ specific activity ×3.86 (paper “3.9×”) and ECSA ×1.24–1.56 (paper “1.2–1.6×”) both check out.'}
        </p>

        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? 'DFT 过电位（§3.1.1 / Fig. 2）：AEM 全错方向、LOM 全面对齐（含 Fig. 2 箭头复核）' : 'DFT overpotentials (§3.1.1 / Fig. 2): AEM wrong direction, LOM aligned (Fig. 2 arrows rechecked)'}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-white/60 dark:bg-white/[0.05]">
              <tr>
                <th className={thCls}>{zh ? '体系' : 'System'}</th>
                <th className={thCls}>{zh ? 'AEM η (mV)' : 'AEM η (mV)'}</th>
                <th className={thCls}>{zh ? 'AEM 最大步（η+1.23）' : 'AEM max step (η+1.23)'}</th>
                <th className={thCls}>{zh ? 'LOM η (mV)' : 'LOM η (mV)'}</th>
                <th className={thCls}>{zh ? 'LOM 最大步（η+1.23）' : 'LOM max step (η+1.23)'}</th>
                <th className={thCls}>{zh ? '读法' : 'Reading'}</th>
              </tr>
            </thead>
            <tbody>
              {DFT_SYSTEMS.map((s) => {
                const aem = DFT_AEM_OVERPOTENTIALS[s.key]
                const lom = DFT_LOM_OVERPOTENTIALS[s.key]
                return (
                  <tr key={s.key} className="border-t border-black/8 dark:border-white/10">
                    <td className="px-2.5 py-2 font-medium text-slate-900 dark:text-white">{s.label}</td>
                    <td className={tdCls}>{aem}</td>
                    <td className={tdCls}>
                      {maxStepFromOverpotential(aem).toFixed(2)} eV
                      <span className="ml-1 text-[11px] text-slate-500">
                        ({zh ? 'Fig.2 箭头' : 'Fig.2 arrow'} {FIGURE2_PDS_ARROWS_EV[`AEM:${s.key}`].toFixed(2)})
                      </span>
                    </td>
                    <td className={tdCls}>{lom}</td>
                    <td className={tdCls}>
                      {maxStepFromOverpotential(lom).toFixed(2)} eV
                      <span className="ml-1 text-[11px] text-slate-500">
                        ({zh ? 'Fig.2 箭头' : 'Fig.2 arrow'} {FIGURE2_PDS_ARROWS_EV[`LOM:${s.key}`].toFixed(2)})
                      </span>
                    </td>
                    <td className="px-2.5 py-2 text-xs text-slate-600 dark:text-slate-300">
                      {s.key === 'N' && (zh ? '过结合，AEM/LOM 都最难' : 'over-binding; hardest under both')}
                      {s.key === 'N-Ni' && (zh ? 'AEM 更差，LOM 大降 493' : 'AEM worse; LOM drops 493')}
                      {s.key === 'N-Co' && (zh ? '唯一 AEM 同向改善' : 'only AEM-consistent gain')}
                      {s.key === 'NN' && (zh ? '近火山顶，两机理接近' : 'near apex; mechanisms converge')}
                      {s.key === 'NN-Ni' && (zh ? 'AEM +391，LOM −374' : 'AEM +391, LOM −374')}
                      {s.key === 'NN-Co' && (zh ? 'LOM 全场最低 298' : 'LOM best in set, 298')}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? `稳定性：72 h 恒电位（${STABILITY_72H.potentialV} V vs RHE，Fig. 4）` : `Stability: 72 h hold at ${STABILITY_72H.potentialV} V vs RHE (Fig. 4)`}
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm text-slate-700 dark:text-slate-300">
              {STABILITY_72H.retained.map((r) => (
                <li key={r.id}>
                  <strong className="text-slate-950 dark:text-white">{r.label}</strong> —{' '}
                  {zh ? `72 h 后保留初始电流的 ${r.retainedPct}%` : `retains ${r.retainedPct}% of initial current after 72 h`}
                  {`（N 相 ${r.nativePct}%）`}
                </li>
              ))}
              <li className="text-slate-600 dark:text-slate-400">{STABILITY_72H.pristineNote[lang]}</li>
            </ul>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '关键细节：两者的 N 相分数差约一倍（24% 对 48%），保持率却都在 96–98%——作者结论是稳定性 = 相组成 × 局域晶格化学（取代偏体相、空位/Mn³⁺循环补给），不能只归因于 N 相分数。仅测了 7 个催化剂中的 3 个。'
                : 'Key detail: their N fractions differ twofold (24% vs 48%) yet both retain 96–98% — the authors conclude stability = phase composition × local lattice chemistry (bulk-preferring substituents, vacancy/Mn³⁺ cycling), not phase fraction alone. Only 3 of the 7 catalysts were held.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '成本指数（正文报告，SI §2 未提供，未独立复算）' : 'Cost indices (main-text values; SI §2 not supplied, not recomputed)'}
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-2.5 text-center">
              {[
                { v: '0.90', l: zh ? 'Ni₀.₁₅ cost-to-activity' : 'Ni₀.₁₅ cost-to-activity' },
                { v: '1.12', l: zh ? 'Co₀.₁₅ cost-to-activity' : 'Co₀.₁₅ cost-to-activity' },
                { v: '0.40', l: zh ? 'Ni₀.₁₅ 性能指数' : 'Ni₀.₁₅ performance index' },
                { v: '0.44', l: zh ? 'Co₀.₁₅ 性能指数' : 'Co₀.₁₅ performance index' },
              ].map((m) => (
                <div key={m.l} className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">{m.v}</div>
                  <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">{m.l}</div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? `正文结论：两者的综合成本指数相对原样下降约 ${COST_ANALYSIS.overallDecreasePct}%（含 ${COST_ANALYSIS.stabilityFactor} 稳定性因子），尽管原料成本为 ${COST_ANALYSIS.rawMaterialCostMultipliers}（原文按 Ni、Co 顺序并列、未逐一标注，本页不自行对应）。Co₀.₁₅ 以接近最优的成本效益拿到最高绝对活性。`
                : `Main-text conclusion: both cut the overall cost index by ≈${COST_ANALYSIS.overallDecreasePct}% vs pristine (incl. a ${COST_ANALYSIS.stabilityFactor} stability factor), despite raw-material costs of ${COST_ANALYSIS.rawMaterialCostMultipliers} (listed Ni-then-Co without per-metal assignment; not attributed here). Co₀.₁₅ pairs near-optimal cost-effectiveness with the highest absolute activity.`}
            </p>
          </div>
        </div>

        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '合成与计算条件（§1–2 摘要）' : 'Synthesis & modelling conditions (§§1–2 digest)'}
        </h3>
        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {SYNTHESIS_AND_MODEL.map((s) => (
            <div key={s.label.zh} className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">{s.label[lang]}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{s.value[lang]}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-slate-950 dark:text-white">
          {zh ? '局限与未核验清单（请连同结论一起读）' : 'Limitations & unverified items (read with the conclusions)'}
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
            ? '溯源说明：本页数值逐条对照 ChemRxiv v2 正文（35 页；引言把 NN-AEM 舍入为 330 mV，§3.1.1 正文为 328 mV，本页采用后者并在图注标明；Bader 电荷、ΔG_*O−ΔG_*OH 横轴坐标、成本模型细节等在正文未列表者均标“未核验/示意”，未编造）。阶梯模拟器的最大步由 η+1.23 反推并已与 Fig. 2 箭头逐项复核，其余步均分仅为教学重构。AOS 仅按趋势解读（作者口径）；氧空位为 XPS 趋势 + 缺陷化学推断，无定量计数、无原位证据。'
            : 'Provenance: every number here is checked against the ChemRxiv v2 main text (35 pp.; the introduction rounds NN-AEM to 330 mV vs 328 mV in §3.1.1 — the latter is used and flagged; Bader charges, volcano x-coordinates and cost-model details not tabulated in the main text are marked unverified/schematic, never invented). Ladder-simulator maxima are derived as η+1.23 and cross-checked against every Fig. 2 arrow; the equal split of remaining steps is a teaching reconstruction only. AOS is read as trend-only (authors’ stance); oxygen vacancies rest on XPS trends plus defect-chemistry inference, with no quantitative counting and no operando evidence.'}
        </div>
      </GlassCard>
    </section>
  )
}
