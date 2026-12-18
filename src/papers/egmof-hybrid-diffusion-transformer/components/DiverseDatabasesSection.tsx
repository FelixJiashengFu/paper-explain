import { Database } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  type DatasetSource,
  FIG4_PROPERTIES,
  FIG4C_VALIDITY,
  QMOF_BANDGAP_HEAD2HEAD,
  SOURCE_COLORS,
} from '../data/egmofData'

type SourceFilter = 'ALL' | DatasetSource

export function DiverseDatabasesSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('ALL')

  const filtered = useMemo(
    () =>
      sourceFilter === 'ALL'
        ? FIG4_PROPERTIES
        : FIG4_PROPERTIES.filter((item) => item.source === sourceFilter),
    [sourceFilter],
  )

  const avgHit = useMemo(
    () => filtered.reduce((acc, p) => acc + p.hitRateApprox, 0) / Math.max(1, filtered.length),
    [filtered],
  )

  return (
    <section id="egmof-datasets" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Database className="size-3.5" />
          <span>{lang === 'zh' ? '§5 · 跨数据库通用性与实验域迁移' : '§5 · Generalization Across 29 Diverse Datasets'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? '从假设晶体到实验与文献挖掘库：29 项性质全景（Fig. 4）'
            : 'From Hypothetical to Experimental & Text-Mined Databases (Fig. 4)'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '对每个数据集，Prop2Desc 仅针对 mean − σ、mean、mean + σ 三个目标重新训练，随后由固定复用的 Desc2MOF 生成 1,000 个 MOF 并用微调后的 PMTransformer 代理模型评估命中率（部分数据集抽样补充 RASPA GCMC）。'
            : 'For each dataset, Prop2Desc is retrained at mean − σ, mean, and mean + σ while Desc2MOF stays frozen, generating 1,000 structures evaluated primarily via fine-tuned PMTransformer surrogates (with spot-checked RASPA GCMC runs).'}
        </p>
      </div>

      {/* Filterable 29 properties */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh'
                ? `Fig. 4a 命中率筛选视图（当前 ${filtered.length} 项 · 均值 ~${avgHit.toFixed(1)}%）`
                : `Fig. 4a Filterable Hit Rate (${filtered.length} items · avg ~${avgHit.toFixed(1)}%)`}
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'zh'
                ? '数值为原图柱高近似读取 (~)，结论段报告 29 库平均命中率 83%、平均有效率 87%。标 * 为原图拼写/重复标签。'
                : 'Bar heights are visually read (~). Conclusion reports 83% avg hit rate and 87% avg validity across 29 datasets. * marks source figure typos/duplicates.'}
            </p>
          </div>
          <div className="overflow-x-auto">
            <GlassTabs
              aria-label={lang === 'zh' ? '按来源数据库筛选' : 'Filter by dataset source'}
              options={[
                { value: 'ALL', label: lang === 'zh' ? '全部 (29)' : 'All (29)' },
                { value: 'PORMAKE', label: 'PORMAKE' },
                { value: 'hMOF', label: 'hMOF' },
                { value: 'CoREMOF', label: 'CoREMOF' },
                { value: 'QMOF', label: 'QMOF' },
                { value: 'Text-mined', label: 'Text-mined' },
              ]}
              value={sourceFilter}
              onValueChange={(v) => setSourceFilter(v as SourceFilter)}
              size="sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="truncate font-medium text-slate-900 dark:text-slate-100" title={item.note ?? item.label}>
                  <span className="mr-1.5 font-mono-tech text-[10px] text-slate-400">#{item.id}</span>
                  {item.label}
                </span>
                <span className="shrink-0 font-mono-tech text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  ~{item.hitRateApprox}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${item.hitRateApprox}%`,
                    backgroundColor: SOURCE_COLORS[item.source],
                  }}
                />
              </div>
              {item.note && (
                <div className="text-[10px] text-amber-700 dark:text-amber-300">⚠ {item.note}</div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Fig 4c validity by source */}
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? 'Fig. 4c 各数据库平均有效率与 95% 置信区间 (~)' : 'Fig. 4c Avg Validity by Source with 95% CI (~)'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '假设库 (>89%) 明显高于实验与文献库 (69–79%)，印证 Moosavi et al. 指出的“假设–实验描述符空间部分不重合”。'
                : 'Hypothetical sources (>89%) outpace experimental/text-mined sets (69–79%), matching the known partial shift in descriptor space.'}
            </p>
          </div>
          <div className="space-y-3">
            {FIG4C_VALIDITY.map((row) => (
              <div key={row.source} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {row.source} <span className="font-normal text-slate-500">({row.count})</span>
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                    ~{row.mean}% <span className="text-slate-400">[{row.ciLow}–{row.ciHigh}%]</span>
                  </span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-slate-200/80 dark:bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${row.mean}%`, backgroundColor: SOURCE_COLORS[row.source] }}
                  />
                  {/* 95% CI whisker */}
                  <div
                    className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full border-x-2 border-slate-900 bg-slate-900/35 dark:border-white dark:bg-white/40"
                    style={{ left: `${row.ciLow}%`, width: `${Math.max(1, row.ciHigh - row.ciLow)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* QMOF Bandgap head-to-head */}
        <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '硬骨头案例 · QMOF 带隙正面对比（正文 p.14）' : 'Hard Case · QMOF Bandgap Head-to-Head (p.14)'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '实验/DFT 数据库无法直接做积木拆解，EGMOF 依靠描述符中介绕开预处理崩溃，大幅领先现有基线。'
                : 'Experimental/DFT MOFs resist building-block decomposition; EGMOF sidesteps preprocessing loss via descriptors.'}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '模型' : 'Model'}</th>
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '可处理数据' : 'Usable'}</th>
                  <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '有效率' : 'Validity'}</th>
                  <th className="py-2 font-semibold">{lang === 'zh' ? '命中率' : 'Hit Rate'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                {QMOF_BANDGAP_HEAD2HEAD.map((row) => (
                  <tr key={row.model}>
                    <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">{row.model}</td>
                    <td className="py-2.5 pr-3 font-mono-tech text-slate-700 dark:text-slate-300">{row.processed}</td>
                    <td className="py-2.5 pr-3 font-mono-tech text-slate-700 dark:text-slate-300">{row.validity}</td>
                    <td className="py-2.5 font-mono-tech font-semibold text-blue-700 dark:text-blue-400">{row.hitRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="rounded-xl border border-black/6 bg-white/45 p-3 text-[11px] leading-relaxed text-slate-600 dark:border-white/8 dark:bg-white/[0.03] dark:text-slate-400">
            {lang === 'zh'
              ? 'Fig. 4b 规律：随机森林预测 R² 越高，EGMOF 生成命中率也越高（如热稳定性 R²~0.48 → 命中 ~74.5%；Ar 吸附 R²~0.99 → 命中 ~89.5%）。这意味着描述符能否编码目标物理量，直接决定了逆向设计上限。'
              : 'Fig. 4b trend: Higher RF prediction R² predicts higher EGMOF hit rate (e.g., thermal stability R²~0.48 → ~74.5% vs Ar uptake R²~0.99 → ~89.5%), showing descriptor expressiveness bounds inverse design.'}
          </p>
        </GlassCard>
      </div>
    </section>
  )
}
