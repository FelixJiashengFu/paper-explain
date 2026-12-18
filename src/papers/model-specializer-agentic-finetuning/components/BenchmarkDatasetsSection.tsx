import { Database } from 'lucide-react'
import { useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { TABLE2_PRIMARY, TABLE3_BREADTH } from '../data/specializerData'

export function BenchmarkDatasetsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [view, setView] = useState<'primary' | 'breadth'>('primary')

  return (
    <section id="ms-benchmarks" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Database className="size-3.5" />
          <span>{lang === 'zh' ? '§5 · 13 数据集端到端任务增益（Table 2–3）' : '§5 · 13-Dataset End-to-End Gains (Tables 2–3)'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '开源模型均增 +11.65 pp、闭源 +7.53 pp，广度 8 库均增 +4.35 pp'
            : 'Open Models +11.65 pp, API +7.53 pp, Breadth Suite +4.35 pp'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '所有任务均遵循阶段 8 基线保留规则：若微调后不如零样本基线则回退基线，报告截断增益 '
            : 'Stage 8 enforces baseline retention, flooring negative deltas at zero: '}
          <MathFormula tex="\Delta = \max(0, M_{\mathrm{opt}} - M_{\mathrm{base}})" />
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {view === 'primary'
              ? lang === 'zh'
                ? 'Table 2 · 5 个主任务（50 次运行，开源 vs 闭源）'
                : 'Table 2 · 5 Primary Tasks (50 Runs, Open vs Closed)'
              : lang === 'zh'
                ? 'Table 3 · 8 个广度泛化任务（48 次运行，开源）'
                : 'Table 3 · 8 Breadth Tasks (48 Runs, Open-Weight)'}
          </h3>
          <GlassTabs
            aria-label={lang === 'zh' ? '切换数据集组' : 'Switch benchmark suite'}
            options={[
              { value: 'primary', label: lang === 'zh' ? '主任务 (5)' : 'Primary (5)' },
              { value: 'breadth', label: lang === 'zh' ? '广度库 (8)' : 'Breadth (8)' },
            ]}
            value={view}
            onValueChange={(v) => setView(v as 'primary' | 'breadth')}
            size="sm"
          />
        </div>

        {view === 'primary' ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '数据集' : 'Dataset'}</th>
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '关键坑点 / 切分' : 'Split / Challenge'}</th>
                  <th className="py-2 pr-3 font-semibold">Open (Base → Δ)</th>
                  <th className="py-2 pr-3 font-semibold">Closed (Base → Δ)</th>
                  <th className="py-2 font-semibold">{lang === 'zh' ? '耗时 (min)' : 'Time (m)'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                {TABLE2_PRIMARY.map((r) => (
                  <tr key={r.dataset}>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold text-slate-950 dark:text-white">{r.dataset}</div>
                      <div className="font-mono-tech text-[10px] text-slate-500">N={r.n.toLocaleString()} · {r.metric}</div>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">
                      <div className="font-mono-tech text-[10px] text-blue-700 dark:text-blue-400">{r.split}</div>
                      <div>{r.challenge}</div>
                    </td>
                    <td className="py-2.5 pr-3 font-mono-tech">
                      <span className="text-slate-500">{r.openBase.toFixed(2)}</span>{' '}
                      <span className="font-bold text-rose-600 dark:text-rose-400">+{r.openDelta.toFixed(2)}%</span>
                      <div className="text-[10px] text-slate-400">±{r.openStd.toFixed(2)}%</div>
                    </td>
                    <td className="py-2.5 pr-3 font-mono-tech">
                      <span className="text-slate-500">{r.closedBase.toFixed(2)}</span>{' '}
                      <span className="font-bold text-blue-700 dark:text-blue-400">+{r.closedDelta.toFixed(2)}%</span>
                      <div className="text-[10px] text-slate-400">±{r.closedStd.toFixed(2)}%</div>
                    </td>
                    <td className="py-2.5 font-mono-tech text-slate-600 dark:text-slate-300">
                      {r.openTimeMin} / {r.closedTimeMin}
                    </td>
                  </tr>
                ))}
                <tr className="bg-black/[0.03] font-semibold dark:bg-white/[0.04]">
                  <td className="py-2.5 pr-3" colSpan={2}>{lang === 'zh' ? '5 任务均值 (Avg)' : 'Average (All 5)'}</td>
                  <td className="py-2.5 pr-3 font-mono-tech text-rose-600 dark:text-rose-400">0.50 → +11.65%</td>
                  <td className="py-2.5 pr-3 font-mono-tech text-blue-700 dark:text-blue-400">0.63 → +7.53%</td>
                  <td className="py-2.5 font-mono-tech text-slate-700 dark:text-slate-300">64.7 / 76.1</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '数据集' : 'Dataset'}</th>
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '执行通过' : 'Exec.'}</th>
                  <th className="py-2 pr-3 font-semibold">Base → Opt</th>
                  <th className="py-2 pr-3 font-semibold">Δ (Floored)</th>
                  <th className="py-2 font-semibold">{lang === 'zh' ? '沙箱发现的数据陷阱 / 处理' : 'Discovered Quirk / Mitigation'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                {TABLE3_BREADTH.map((r) => (
                  <tr key={r.dataset}>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold text-slate-950 dark:text-white">{r.dataset}</div>
                      <div className="font-mono-tech text-[10px] text-slate-500">N={r.n.toLocaleString()} · {r.timeMin}m</div>
                    </td>
                    <td className={`py-2.5 pr-3 font-mono-tech font-semibold ${r.execPass < 100 ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                      {r.execPass.toFixed(1)}%
                    </td>
                    <td className="py-2.5 pr-3 font-mono-tech text-slate-700 dark:text-slate-300">
                      {r.base.toFixed(2)} → {r.opt.toFixed(2)}
                    </td>
                    <td className="py-2.5 pr-3 font-mono-tech font-bold text-blue-700 dark:text-blue-400">
                      +{r.deltaPct.toFixed(2)}%
                    </td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-300">{r.quirk[lang]}</td>
                  </tr>
                ))}
                <tr className="bg-black/[0.03] font-semibold dark:bg-white/[0.04]">
                  <td className="py-2.5 pr-3">{lang === 'zh' ? '8 任务均值' : 'Average (All 8)'}</td>
                  <td className="py-2.5 pr-3 font-mono-tech">95.8%</td>
                  <td className="py-2.5 pr-3 font-mono-tech">0.39 → 0.43</td>
                  <td className="py-2.5 pr-3 font-mono-tech text-blue-700 dark:text-blue-400">+4.35%</td>
                  <td className="py-2.5 font-mono-tech text-slate-500">Avg 93.7 min · 5.2 turns</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="rounded-xl border border-black/8 bg-white/45 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
          {lang === 'zh'
            ? '关键机制对比（TNER BC5CDR）：两类模型共用同一份 Gemini 3.5 Flash 编排的数据清洗与切分脚本，但闭源 Gemini 3.1 Flash Lite 在 JSON 严格实体边界上均增 +12.32%，而 4B 开源 MedGemma 1.5 在 88.54% 背景 token 下过拟合非实体，导致实体级 Macro-F1 退化为 0.00%（截断）±20.64%。'
            : 'Mechanism (TNER BC5CDR): Both used identical Gemini 3.5 Flash preprocessing, yet closed Gemini 3.1 Flash Lite preserved strict JSON spans (+12.32%), while 4B MedGemma overfit 88.54% background tokens (0.00% floored ±20.64%).'}
        </div>
      </GlassCard>
    </section>
  )
}
