import { Table2 } from 'lucide-react'
import { GlassCard } from '@/components/liquid-glass'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import type { Lang } from '@/data/papers'
import {
  LIMITATIONS,
  LIGNIN_META,
  TABLE1_DESCRIPTORS,
  TABLE2_DIVERSITY,
} from '../data/ligninData'

function cell(row: (typeof TABLE1_DESCRIPTORS)[number], mean: number, sd: number) {
  if (row.kind === 'mass') return `${Math.round(mean).toLocaleString()} ± ${Math.round(sd)} Da`
  if (row.kind === 'branch') return `${mean.toFixed(2)} ± ${sd.toFixed(2)}`
  return `${mean.toFixed(1)} ± ${sd.toFixed(1)} %`
}

export function LigninEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  return (
    <section id="lignin-endmatter" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 08 · 研究边界、完整数据总表与可复现资源' : 'Module 08 · Scope, Full Audit Tables & Reproducible Resources'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '六项明确的研究边界，以及逐字对照原文的 Table 1 / Table 2 审计弹窗'
                  : 'Six Honest Scope Boundaries and a Verbatim Tables 1–2 Audit Modal'}
              </h2>
            </div>

            <GlassDialog>
              <GlassDialogTrigger
                material="tinted"
                size="md"
                className="bg-slate-900 text-white dark:bg-blue-600"
                icon={<Table2 />}
                iconPosition="start"
              >
                {lang === 'zh' ? '查看完整 Table 1 & Table 2 数据表' : 'Inspect Full Tables 1 & 2'}
              </GlassDialogTrigger>
              <GlassDialogContent className="!w-[min(60rem,calc(100%-2rem))]">
                <GlassDialogIcon>
                  <Table2 />
                </GlassDialogIcon>
                <GlassDialogTitle>
                  {lang === 'zh'
                    ? 'LigninPAGE 数据总表 (Table 1 描述符 · Table 2 多样性)'
                    : 'LigninPAGE Audit Tables (Table 1 Descriptors · Table 2 Diversity)'}
                </GlassDialogTitle>
                <GlassDialogDescription>
                  {lang === 'zh'
                    ? '逐条对照论文第 9–12 页原文数值整理；数值未做任何改动。'
                    : 'Reproduced verbatim from pages 9–12 of the manuscript; no values altered.'}
                </GlassDialogDescription>

                <div className="min-h-0 max-h-[56vh] space-y-5 overflow-y-auto rounded-2xl border border-black/10 bg-white/60 p-4 font-mono-tech text-xs dark:border-white/10 dark:bg-slate-950/50">
                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 1. Miscanthus conditioning — 20 runs × 1,000 molecules (mean ± sd)
                    </div>
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-black/10 text-[10px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                          <th className="py-1.5 pr-2">{lang === 'zh' ? '描述符' : 'Descriptor'}</th>
                          <th className="py-1.5 pr-2 text-right">{lang === 'zh' ? '目标 ± 容差' : 'Target ± tol.'}</th>
                          <th className="py-1.5 pr-2 text-right">LigninPAGE</th>
                          <th className="py-1.5 text-right">LigninGraphs</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/8 dark:divide-white/10">
                        {TABLE1_DESCRIPTORS.map((row) => (
                          <tr key={row.id}>
                            <td className="py-1.5 pr-2">{row.label.en}</td>
                            <td className="py-1.5 pr-2 text-right">
                              {row.kind === 'mass'
                                ? `${row.target.toLocaleString()} ± ${row.tolerance} Da`
                                : row.kind === 'branch'
                                  ? `${row.target.toFixed(2)} ± ${row.tolerance.toFixed(2)}`
                                  : `${row.target} ± ${row.tolerance} %`}
                            </td>
                            <td className="py-1.5 pr-2 text-right font-semibold">
                              {cell(row, row.ligninPageMean, row.ligninPageSd)}
                            </td>
                            <td className="py-1.5 text-right text-slate-600 dark:text-slate-400">
                              {cell(row, row.ligninGraphsMean, row.ligninGraphsSd)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 2. Sampling diversity of the Miscanthus-conditioned generator (%)
                    </div>
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-black/10 text-[10px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                          <th className="py-1.5 pr-2">N</th>
                          <th className="py-1.5 pr-2 text-right">Validity</th>
                          <th className="py-1.5 pr-2 text-right">Uniqueness</th>
                          <th className="py-1.5 text-right">Novelty</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/8 dark:divide-white/10">
                        {TABLE2_DIVERSITY.map((r) => (
                          <tr key={r.n}>
                            <td className="py-1.5 pr-2 font-semibold">{r.n.toLocaleString()}</td>
                            <td className="py-1.5 pr-2 text-right">{r.validity.toFixed(2)} ± {r.validitySd.toFixed(2)}</td>
                            <td className="py-1.5 pr-2 text-right">{r.uniqueness.toFixed(2)} ± {r.uniquenessSd.toFixed(2)}</td>
                            <td className="py-1.5 text-right">{r.novelty.toFixed(2)} ± {r.noveltySd.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    <div>
                      Prior (3 runs × 100,000 SMILES): valid 88.9 ± 0.2 % · unique 99.928 ± 0.005 % · novel 98.637 ± 0.002 % · DP &gt; 100: 0.49 ± 0.02 % (max DP 143)
                    </div>
                    <div>
                      Replicate 2: 88,625 valid of 100,000 · 88,557 valid &amp; unique. Training set: 1,168,476 canonical SMILES, DP ≤ 100, branching 0–0.4, β-1 share 0.62 %.
                    </div>
                  </div>
                </div>

                <GlassDialogFooter>
                  <GlassDialogClose variant="solid">
                    {lang === 'zh' ? '关闭数据表' : 'Close Tables'}
                  </GlassDialogClose>
                </GlassDialogFooter>
              </GlassDialogContent>
            </GlassDialog>
          </div>

          <GlassAccordion variant="tiles" defaultValue={['lim-0']} collapsible>
            {LIMITATIONS.map((lim, i) => (
              <GlassAccordionItem key={i} value={`lim-${i}`}>
                <GlassAccordionTrigger>
                  {`${i + 1}. ${lim.title[lang]}`}
                </GlassAccordionTrigger>
                <GlassAccordionContent>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{lim.body[lang]}</p>
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}
            <GlassAccordionItem value="resources">
              <GlassAccordionTrigger>
                {lang === 'zh' ? '7. 数据、代码、资助与 AI 使用披露' : '7. Data, Code, Funding & AI Disclosure'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? `• 代码：github.com/antble/LigninPAGE；数据：Zenodo doi:10.5281/zenodo.24079989；通讯作者：${LIGNIN_META.contactEmail}。`
                      : `• Code: github.com/antble/LigninPAGE; data: Zenodo doi:10.5281/zenodo.24079989; corresponding author: ${LIGNIN_META.contactEmail}.`}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• AI 使用披露：作者声明使用 Claude Opus 5.5 辅助编写代码、开展实验与撰写稿件。'
                      : '• AI disclosure: the authors state that Claude Opus 5.5 was used to help write code, run experiments and write the manuscript.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? `• 许可：论文以 ${LIGNIN_META.license} 发布（${LIGNIN_META.venue}，${LIGNIN_META.date}，预印本未经同行评审）。`
                      : `• Licence: ${LIGNIN_META.license} (${LIGNIN_META.venue}, ${LIGNIN_META.date}; preprint, not peer reviewed).`}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>
          </GlassAccordion>
        </div>
      </GlassCard>
    </section>
  )
}
