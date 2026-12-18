import { BarChart3 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import { AUDIT_LITERATURE_STATS } from '../data/giftersData'
import { computeFisher2x2, verifyMannWhitneyU } from '../engine/giftersEngine'

export function LiteratureAuditLabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  // Illustrative 2×2 counts matching published OR directions (SI Table 1 is unattached)
  const [bayesYes, setBayesYes] = useState(7)
  const [nonBayesYes, setNonBayesYes] = useState(26)

  const mwCheck = useMemo(
    () =>
      verifyMannWhitneyU(
        AUDIT_LITERATURE_STATS.bayesianCount,
        AUDIT_LITERATURE_STATS.nonBayesianCount,
        AUDIT_LITERATURE_STATS.mannWhitneyU,
      ),
    [],
  )

  const fisher = useMemo(
    () =>
      computeFisher2x2(
        bayesYes,
        AUDIT_LITERATURE_STATS.bayesianCount - bayesYes,
        nonBayesYes,
        AUDIT_LITERATURE_STATS.nonBayesianCount - nonBayesYes,
      ),
    [bayesYes, nonBayesYes],
  )

  const funnelRows = [
    {
      label: { zh: '全部编码文献 (31 贝叶斯 + 32 非贝叶斯)', en: 'Total coded corpus (31 Bayes + 32 non-Bayes)' },
      count: 63,
      pct: 100,
      color: isDark ? '#38bdf8' : '#0284c7',
    },
    {
      label: { zh: '宽松公平 F=1 (任何主动去偏措施)', en: 'Lenient Fairness F=1 (any bias mitigation)' },
      count: 32,
      pct: (32 / 63) * 100,
      color: isDark ? '#2dd4bf' : '#0f766e',
    },
    {
      label: { zh: '报告下游子群分层性能 (材料族/成分/来源)', en: 'Reports subgroup-stratified performance' },
      count: 5,
      pct: (5 / 63) * 100,
      color: isDark ? '#fbbf24' : '#d97706',
    },
    {
      label: { zh: '严格公平 (上游去偏 + 下游子群验证)', en: 'Strict Fairness (mitigation + subgroup check)' },
      count: 2,
      pct: (2 / 63) * 100,
      color: isDark ? '#fb7185' : '#e11d48',
    },
    {
      label: { zh: '报告软件工程质量 / 单元测试指标', en: 'Reports software quality / unit-test metrics' },
      count: 0,
      pct: 0,
      color: '#64748b',
    },
  ]

  return (
    <section id="gf-audit" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
          <BarChart3 className="size-3.5" />
          <span>{lang === 'zh' ? '§4 · 63 篇文献 GIFTERS 统计审计实验室' : '§4 · 63-Paper GIFTERS Audit Lab'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '中位数 5/7、公平漏斗塌陷与贝叶斯 Odds Ratio 错配'
            : 'Median 5/7, Fairness Collapse & Bayesian OR Divergence'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '按正文引文号核计：贝叶斯 31 篇（refs 85, 90, 91, 93, 94, 97–122），非贝叶斯 32 篇（refs 39, 51, 65, 70, 95, 96, 123–148）。两类总分无显著差异，但分项发生强烈极化。'
            : 'Counting verbatim citations gives 31 Bayesian (refs 85, 90, 91, 93, 94, 97–122) and 32 non-Bayesian (refs 39, 51, 65, 70, 95, 96, 123–148) studies — identical totals, starkly opposing attribute profiles.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-4 rounded-[24px] p-5 lg:col-span-6">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? '公平性与软件质量断层漏斗（原文 p. 7）' : 'Fairness & Software QA Funnel (p. 7)'}
          </h3>
          <div className="space-y-3">
            {funnelRows.map((row, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-700 dark:text-slate-300">{row.label[lang]}</span>
                  <span className="font-mono-tech font-bold whitespace-nowrap text-slate-950 dark:text-white">
                    {row.count}/63 ({row.pct.toFixed(0)}%)
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.max(row.count === 0 ? 0 : 2.5, row.pct)}%`,
                      backgroundColor: row.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-black/8 bg-white/50 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? 'Mann–Whitney U 独立复算校验' : 'Mann–Whitney U Independent Check'}
            </div>
            <div className="my-2">
              <MathFormula
                tex={`E[U]=\\frac{31\\times 32}{2}=${mwCheck.uExpected},\\quad \\sigma_U=${mwCheck.sigmaU.toFixed(2)},\\quad z=${mwCheck.zScore.toFixed(3)}`}
              />
            </div>
            <div className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? `原文报告 U = 523, P = 0.69（含并列秩修正）；未作并列修正的正态近似给出 P ≈ ${mwCheck.twoSidedPApprox.toFixed(2)}，完全自洽。`
                : `Published: U = 523, P = 0.69 (tie-corrected). Uncorrected normal approximation yields P ≈ ${mwCheck.twoSidedPApprox.toFixed(2)}, closely aligned.`}
            </div>
          </div>
        </GlassCard>

        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="space-y-4 rounded-[24px] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {lang === 'zh' ? 'Fisher 精确检验 2×2 沙盒（示意场景）' : 'Fisher 2×2 Odds-Ratio Sandbox'}
              </h3>
              <p className="text-[11px] text-amber-800 dark:text-amber-300">
                {lang === 'zh'
                  ? '注：精确计数在 SI Table 1（未附），此处用 n₁=31, n₂=32 还原发表 OR 方向'
                  : 'Note: Exact SI Table 1 counts unattached; presets illustrate published ORs'}
              </p>
            </div>
            <div className="flex gap-1.5">
              <GlassButton size="sm" onClick={() => { setBayesYes(7); setNonBayesYes(26) }}>
                F (OR≈0.06)
              </GlassButton>
              <GlassButton size="sm" onClick={() => { setBayesYes(25); setNonBayesYes(15) }}>
                R (OR≈4.5)
              </GlassButton>
              <GlassButton size="sm" onClick={() => { setBayesYes(16); setNonBayesYes(16) }}>
                Null
              </GlassButton>
            </div>
          </div>

          <div className="space-y-2.5">
            <RangeSlider
              label={lang === 'zh' ? `贝叶斯组达标数 a (n₁ = 31)` : `Bayesian pass count a (n₁ = 31)`}
              value={bayesYes}
              onChange={setBayesYes}
              min={1}
              max={30}
              step={1}
              size="sm"
              theme={isDark ? 'dark' : 'light'}
              color="#0284c7"
            />
            <RangeSlider
              label={lang === 'zh' ? `非贝叶斯组达标数 c (n₂ = 32)` : `Non-Bayesian pass count c (n₂ = 32)`}
              value={nonBayesYes}
              onChange={setNonBayesYes}
              min={1}
              max={31}
              step={1}
              size="sm"
              theme={isDark ? 'dark' : 'light'}
              color="#7c3aed"
            />
          </div>

          <table className="w-full overflow-hidden rounded-xl border border-black/8 text-center font-mono-tech text-xs dark:border-white/10">
            <thead className="bg-black/[0.04] dark:bg-white/[0.05]">
              <tr>
                <th className="py-2 text-left pl-3">{lang === 'zh' ? '组别' : 'Group'}</th>
                <th className="py-2">{lang === 'zh' ? '达标 (1)' : 'Score 1'}</th>
                <th className="py-2">{lang === 'zh' ? '缺失 (0)' : 'Score 0'}</th>
                <th className="py-2">{lang === 'zh' ? '达标率' : 'Rate'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/6">
              <tr>
                <td className="py-2 text-left pl-3 font-sans font-medium">{lang === 'zh' ? '贝叶斯 (n₁=31)' : 'Bayesian (31)'}</td>
                <td className="py-2 font-bold text-sky-700 dark:text-sky-300">{fisher.a}</td>
                <td className="py-2">{fisher.b}</td>
                <td className="py-2">{(fisher.rateBayes * 100).toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="py-2 text-left pl-3 font-sans font-medium">{lang === 'zh' ? '非贝叶斯 (n₂=32)' : 'Non-Bayes (32)'}</td>
                <td className="py-2 font-bold text-violet-700 dark:text-violet-300">{fisher.c}</td>
                <td className="py-2">{fisher.d}</td>
                <td className="py-2">{(fisher.rateNonBayes * 100).toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>

          <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">Odds Ratio</div>
              <div className="text-lg font-bold text-slate-950 dark:text-white">{fisher.oddsRatio.toFixed(2)}</div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">95% CI</div>
              <div className="text-xs font-semibold pt-1 text-slate-900 dark:text-slate-100">
                [{fisher.ciLow.toFixed(2)}, {fisher.ciHigh.toFixed(2)}]
              </div>
            </div>
            <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
              <div className="text-[10px] text-slate-500">Fisher P (2-s)</div>
              <div className="text-sm font-bold pt-0.5 text-slate-950 dark:text-white">
                {fisher.twoSidedP < 0.001 ? '< 0.001' : fisher.twoSidedP.toFixed(4)}
              </div>
            </div>
          </div>

          <div className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
            <MathFormula tex="\mathrm{OR} = \frac{ad}{bc}" /> ·{' '}
            {lang === 'zh'
              ? '原文 BH-FDR 检验结果：Fairness OR = 0.06 (q < 0.001)；Robustness OR = 4.5 (q = 0.049)；其余 5 项不显著。'
              : 'Published BH-FDR results: Fairness OR = 0.06 (q < 0.001); Robustness OR = 4.5 (q = 0.049); remaining 5 attributes n.s.'}
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
