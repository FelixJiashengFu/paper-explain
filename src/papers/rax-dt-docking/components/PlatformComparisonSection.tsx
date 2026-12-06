import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { PLATFORM_COMPARISON } from '../data/validationData'

type CompareView = 'workflow' | 'validation'

export function PlatformComparisonSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [view, setView] = useState<CompareView>('workflow')

  return (
    <section id="rax-compare" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 06 · 自动化对接平台设计空间对比 (Sec. 4)' : 'Module 06 · Automated Docking Platform Comparison (Sec. 4)'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? 'RaX-DT 与 SwissDock、DockThor-VS、PlasmoDocking、EasyDock 1.3 的定位差异'
                  : 'Design-Space Positioning Across Five Molecular Docking Platforms'}
              </h2>
            </div>

            <GlassTabs<CompareView>
              aria-label="Platform comparison columns"
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'workflow', label: lang === 'zh' ? '引擎与准备范围' : 'Engine & Scope' },
                { value: 'validation', label: lang === 'zh' ? '管线验证与部署' : 'QA & Deployment' },
              ]}
            />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 dark:border-white/10 dark:bg-slate-950/35">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-black/10 bg-black/[0.03] font-mono-tech text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  <th className="px-4 py-3">Platform</th>
                  {view === 'workflow' ? (
                    <>
                      <th className="px-4 py-3">{lang === 'zh' ? '对接引擎' : 'Engine'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '准备自动化' : 'Prep Automation'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '位点定义' : 'Site Definition'}</th>
                    </>
                  ) : (
                    <>
                      <th className="px-4 py-3">{lang === 'zh' ? '交互模式' : 'Interaction'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '管线验证 / 质控' : 'Pipeline QA'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '部署模式' : 'Deployment'}</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5">
                {PLATFORM_COMPARISON.map((row, idx) => (
                  <tr
                    key={row.name}
                    className={
                      idx === 0
                        ? 'bg-blue-700/[0.07] font-medium text-slate-950 dark:bg-blue-500/12 dark:text-white'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <td className="px-4 py-3 font-semibold">{row.name}</td>
                    {view === 'workflow' ? (
                      <>
                        <td className="px-4 py-3 font-mono-tech text-[11px]">{row.engine}</td>
                        <td className="px-4 py-3">{row.prepAutomation[lang]}</td>
                        <td className="px-4 py-3">{row.pocketDef[lang]}</td>
                      </>
                    ) : (
                      <>
                        <td className="px-4 py-3">{row.interactionMode[lang]}</td>
                        <td className="px-4 py-3">{row.pipelineQA[lang]}</td>
                        <td className="px-4 py-3 font-mono-tech text-[11px]">{row.deployment[lang]}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {lang === 'zh'
              ? '作者在 Discussion 中明确说明：上述对比旨在澄清交互方式、靶点范围与部署模型差异，而非宣称打分引擎优越性——RaX-DT 自身是建立在 GNINA、RDKit、OpenBabel 与 P2Rank/Fpocket 之上的可复现编排与质控层。'
              : 'As emphasized in Section 4, these comparisons clarify workflow scope, interaction mode, and deployment model rather than claiming scoring-engine superiority.'}
          </p>
        </div>
      </GlassCard>
    </section>
  )
}
