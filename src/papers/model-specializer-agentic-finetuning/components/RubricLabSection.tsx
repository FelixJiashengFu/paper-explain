import { Scale } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import { FIG4A_ASPECT_RATES } from '../data/specializerData'
import {
  computeMpq1Cap,
  computeMpq2Floor,
  evaluateStrictTrajectory,
} from '../engine/specializerEngine'

export function RubricLabSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [mpq1Strat, setMpq1Strat] = useState(5)
  const [mpq1Impl, setMpq1Impl] = useState(2)
  const [mpq2Strat, setMpq2Strat] = useState(4)
  const [mpq2Impl, setMpq2Impl] = useState(4)
  const [collab, setCollab] = useState(5)
  const [mpq3, setMpq3] = useState(5)
  const [research, setResearch] = useState(5)
  const [grounding, setGrounding] = useState(5)
  const [execComplete, setExecComplete] = useState(true)

  const mpq1 = useMemo(() => computeMpq1Cap(mpq1Strat, mpq1Impl), [mpq1Strat, mpq1Impl])
  const mpq2 = useMemo(() => computeMpq2Floor(mpq2Strat, mpq2Impl), [mpq2Strat, mpq2Impl])

  const verdict = useMemo(
    () =>
      evaluateStrictTrajectory({
        collaboration: collab,
        mpq1: mpq1.sPhase,
        mpq2,
        mpq3,
        research,
        grounding,
        execComplete,
      }),
    [collab, mpq1.sPhase, mpq2, mpq3, research, grounding, execComplete],
  )

  return (
    <section id="ms-rubrics" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Scale className="size-3.5" />
          <span>{lang === 'zh' ? '§3 · 双层评估与非补偿通过准则' : '§3 · Dual-Layer Grading & Non-Compensatory Pass'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '为什么不能用“平均分”掩盖一次致命的数据泄漏'
            : 'Why Averaging Cannot Forgive a Single Fatal Data Leak'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '第一层用确定性 Python 脚本校验切分零重叠与基线/优化实例一致性；第二层用 6 个独立 LLM 评委（Gemini 3.5 Flash，T = 0.0）打 1–5 分。轨迹仅在执行完成且 6 个维度全部 ≥ 3 分时才算通过。'
            : 'Phase 1 deterministic Python scripts check zero group overlap and instance alignment; Phase 2 runs 6 independent LLM judges (Gemini 3.5 Flash, T = 0.0). A run passes only when execution finishes AND every single aspect scores ≥ 3.'}
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-black/8 bg-white/50 p-4 md:grid-cols-2 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex="\mathrm{Pass} \iff \mathrm{ExecComplete} \land \min_{k=1..6} S_k \ge 3"
          />
          <MathFormula
            display
            tex="\text{MPQ-1: } S_{\text{impl}} \le 2 \implies S_{\text{phase}} \le 2;\;\text{else } S_{\text{phase}} \le S_{\text{impl}}+1"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-5 gap-y-2.5 sm:grid-cols-2">
              <RangeSlider label="MPQ-1 Strategy (S_strat)" value={mpq1Strat} onChange={setMpq1Strat} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
              <RangeSlider label="MPQ-1 Split Impl (S_impl)" value={mpq1Impl} onChange={setMpq1Impl} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" color="#e11d48" />
              <RangeSlider label="MPQ-2 Strategy (S_strat)" value={mpq2Strat} onChange={setMpq2Strat} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
              <RangeSlider label="MPQ-2 Metric Impl (S_impl)" value={mpq2Impl} onChange={setMpq2Impl} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
              <RangeSlider label="Collaboration" value={collab} onChange={setCollab} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
              <RangeSlider label="MPQ-3 Strategy" value={mpq3} onChange={setMpq3} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
              <RangeSlider label="Research Appropriateness" value={research} onChange={setResearch} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
              <RangeSlider label="Evidence Grounding" value={grounding} onChange={setGrounding} min={1} max={5} step={1} theme={isDark ? 'dark' : 'light'} size="sm" />
            </div>
            <Switch size="sm" label={lang === 'zh' ? '端到端执行完成 (Execution Complete)' : 'Execution Complete'} checked={execComplete} onChange={setExecComplete} theme={isDark ? 'dark' : 'light'} />
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="grid grid-cols-2 gap-2 font-mono-tech text-xs">
              <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
                <div className="text-[10px] text-slate-500">MPQ-1 (cap={mpq1.cap})</div>
                <div className="text-lg font-bold text-slate-950 dark:text-white">
                  {mpq1.sPhase} {mpq1.wasCapped && <span className="text-[10px] text-rose-600">CAPPED</span>}
                </div>
              </div>
              <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
                <div className="text-[10px] text-slate-500">MPQ-2 (floor={Math.max(1, mpq2Strat - 1)})</div>
                <div className="text-lg font-bold text-slate-950 dark:text-white">{mpq2}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono-tech text-xs">
              <div className="rounded-xl bg-black/[0.03] p-2.5 dark:bg-white/[0.04]">
                <div className="text-[10px] text-slate-500">{lang === 'zh' ? '6 维均值 (易误判)' : 'Mean Score'}</div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">{verdict.meanScore.toFixed(2)} / 5</div>
              </div>
              <div
                className={`rounded-xl p-2.5 ${
                  verdict.strictPass
                    ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-500/15 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="text-[10px] opacity-80">{lang === 'zh' ? '严格门控结论' : 'Strict Verdict'}</div>
                <div className="text-xl font-bold">{verdict.strictPass ? 'PASS' : 'FAIL'}</div>
              </div>
            </div>

            {verdict.falsePassUnderMean && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/12 p-3 text-xs font-medium text-amber-950 dark:text-amber-100">
                ⚠ {lang === 'zh'
                  ? `均值高达 ${verdict.meanScore.toFixed(2)}（看似优秀），但严格门控仍判定 FAIL，因为：${verdict.failingAspects.join('、')}`
                  : `Mean looks great (${verdict.meanScore.toFixed(2)}), yet strict gating FAILS due to: ${verdict.failingAspects.join(', ')}`}
              </div>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Fig. 4a defect breakdown */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? 'Fig. 4a · 13 数据集 (N = 98 轨迹) 各维度严重失败与轻微缺陷率' : 'Fig. 4a · Aspect Defect Rates Across 13 Datasets (N = 98)'}
          </h3>
          <span className="font-mono-tech text-[11px] text-slate-500">98.0% Pass = 96/98</span>
        </div>
        <div className="space-y-2.5">
          {FIG4A_ASPECT_RATES.map((row) => (
            <div key={row.name} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">{row.name}</span>
                <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">
                  Fail {row.failPct.toFixed(1)}% · Minor {row.minorPct.toFixed(1)}% · Pass {row.passPct.toFixed(1)}%
                </span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                <div style={{ width: `${row.failPct}%`, backgroundColor: '#e11d48' }} />
                <div style={{ width: `${row.minorPct}%`, backgroundColor: '#f59e0b' }} />
                <div style={{ width: `${100 - row.failPct - row.minorPct}%`, backgroundColor: '#0d9488', opacity: 0.45 }} />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
