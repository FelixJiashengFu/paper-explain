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
  COLLECTION_EXCLUSION_SPLIT,
  TABLE1_METRICS,
  TABLE2_EXCLUSIONS,
} from '../data/validationData'

export function RaxEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  return (
    <section id="rax-endmatter" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 07 · 部署细节、局限边界与完整统计表' : 'Module 07 · Release Scope, Limitations & Audit Tables'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '坦诚的研究边界、开源裁剪范围与完整 Table 1 / Table 2 核查弹窗'
                  : 'Methodological Scope, Trimmed MIT Release & Full Tables 1–2 Audit'}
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
              <GlassDialogContent className="!w-[min(56rem,calc(100%-2rem))]">
                <GlassDialogIcon>
                  <Table2 />
                </GlassDialogIcon>
                <GlassDialogTitle>
                  {lang === 'zh'
                    ? 'RaX-DT 端到端验证数据总表 (Tables 1 & 2 + 列联拆解)'
                    : 'RaX-DT End-to-End Validation Audit (Tables 1 & 2)'}
                </GlassDialogTitle>
                <GlassDialogDescription>
                  {lang === 'zh'
                    ? '逐条对照论文第 15–16 页与第 19 页原文数值整理。'
                    : 'Reproduced verbatim from pages 15–16 and Section 4 of the manuscript.'}
                </GlassDialogDescription>

                <div className="min-h-0 max-h-[56vh] space-y-5 overflow-y-auto rounded-2xl border border-black/10 bg-white/60 p-4 font-mono-tech text-xs dark:border-white/10 dark:bg-slate-950/50">
                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 1. Pose-Accuracy Validation (2.0 Å RMSD Threshold)
                    </div>
                    <table className="w-full border-collapse text-left">
                      <tbody className="divide-y divide-black/8 dark:divide-white/10">
                        <tr><td className="py-1.5">Structures attempted</td><td className="py-1.5 text-right font-semibold">{TABLE1_METRICS.attempted}</td></tr>
                        <tr><td className="py-1.5">Structures completed</td><td className="py-1.5 text-right font-semibold">{TABLE1_METRICS.completed} ({TABLE1_METRICS.dudeCompleted} DUD-E + {TABLE1_METRICS.litPcbaCompleted} LIT-PCBA)</td></tr>
                        <tr><td className="py-1.5">SR0 — top-ranked pose within 2.0 Å</td><td className="py-1.5 text-right font-semibold">{TABLE1_METRICS.sr0Count}/{TABLE1_METRICS.completed} ({TABLE1_METRICS.sr0Pct}%)</td></tr>
                        <tr><td className="py-1.5">SR5 — best of five top poses within 2.0 Å</td><td className="py-1.5 text-right font-semibold">{TABLE1_METRICS.sr5Count}/{TABLE1_METRICS.completed} ({TABLE1_METRICS.sr5Pct}%)</td></tr>
                        <tr><td className="py-1.5">Mean / Median RMSD (top-ranked)</td><td className="py-1.5 text-right font-semibold">{TABLE1_METRICS.meanRmsdTop1.toFixed(2)} Å / {TABLE1_METRICS.medianRmsdTop1.toFixed(2)} Å</td></tr>
                        <tr><td className="py-1.5">Mean / Median RMSD (best of five)</td><td className="py-1.5 text-right font-semibold">{TABLE1_METRICS.meanRmsdTop5.toFixed(2)} Å / {TABLE1_METRICS.medianRmsdTop5.toFixed(2)} Å</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Table 2. Causes of 45 Excluded Structures (19.5%)
                    </div>
                    <table className="w-full border-collapse text-left">
                      <tbody className="divide-y divide-black/8 dark:divide-white/10">
                        {TABLE2_EXCLUSIONS.map((e) => (
                          <tr key={e.id}>
                            <td className="py-1.5">{e.cause.en}</td>
                            <td className="py-1.5 text-right font-semibold">{e.count}</td>
                          </tr>
                        ))}
                        <tr className="font-semibold">
                          <td className="py-1.5">Total upstream failures (0 GNINA engine failures)</td>
                          <td className="py-1.5 text-right">45</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div className="mb-2 font-semibold text-slate-900 dark:text-white">
                      Collection Breakdown (Fisher Exact p = 0.0124)
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-[11px]">
                      <div className="rounded-xl border border-black/10 p-2.5 dark:border-white/10">
                        DUD-E: {COLLECTION_EXCLUSION_SPLIT.dude.completed} completed / {COLLECTION_EXCLUSION_SPLIT.dude.failed} failed ({COLLECTION_EXCLUSION_SPLIT.dude.failPct.toFixed(1)}%)
                      </div>
                      <div className="rounded-xl border border-black/10 p-2.5 dark:border-white/10">
                        LIT-PCBA: {COLLECTION_EXCLUSION_SPLIT.litPcba.completed} completed / {COLLECTION_EXCLUSION_SPLIT.litPcba.failed} failed ({COLLECTION_EXCLUSION_SPLIT.litPcba.failPct.toFixed(1)}%)
                      </div>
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

          <GlassAccordion variant="tiles" defaultValue={['scope']} collapsible>
            <GlassAccordionItem value="scope">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '1. 开源发布版本（RaX-DT-Open-Source）的裁剪边界与硬件环境'
                  : '1. Trimmed Single-User MIT Release & Hardware Deployment Scope'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '• 单用户本地化设计：开源仓库（MIT 许可）移除了多租户登录、账户系统以及完整版中预加载的本地化合物库搜索工具，保留完整的文件上传、PubChem/RCSB 查询、准备、GNINA 对接与 3D 可视化功能，仅需一条 docker compose up 即可拉起。'
                      : '• Single-user deployment: the MIT open-source build omits login/accounts and the preloaded compound library, while keeping direct file upload, PubChem/RCSB lookup, full prep, GNINA docking, and NGL 3D visualization via one `docker compose up` command.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 计算规模测试范围：本研究在单节点 NVIDIA GPU 工作站上验证完成；虽然 Celery + Redis 架构原生支持多节点扩展，但多节点吞吐基准不在本次实验范围内。'
                      : '• Hardware tested: benchmarked on a single-node workstation with an NVIDIA GPU; multi-node Celery worker scaling is supported architecturally but was not benchmarked.'}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="limitations">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '2. 验证方法的诚实边界：为何 65.1%/77.4% 不代表盲对接或富集因子'
                  : '2. Honest Validation Scope: Pocket-Directed, Single-Pass & Non-Enrichment'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '• 仅检验已知口袋红对接精度：验证实验将搜索框居中在原共晶配体位置，因此 65.1% SR0 与 77.4% SR5 代表“已给出正确结合位点下的自动化管线构象精度”，不可误读为未知位点盲对接精度。'
                      : '• Pocket-directed redocking only: search boxes were centered on the known crystal ligand position; SR0/SR5 measure pose accuracy given a known site, not blind-docking performance.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 未使用虚拟筛选富集指标：DUD-E 与 LIT-PCBA 仅作为共晶结构来源，论文未汇报 AUROC、Enrichment Factor 或 BEDROC，且为单轮（single-pass）验证，未给出多随机种子方差估计。'
                      : '• No enrichment metrics: DUD-E and LIT-PCBA served solely as co-crystal structure sources (no AUROC, EF, or BEDROC reported), run in a single pass without multi-seed variance estimates.'}
                  </p>
                </div>
              </GlassAccordionContent>
            </GlassAccordionItem>

            <GlassAccordionItem value="ethics">
              <GlassAccordionTrigger>
                {lang === 'zh'
                  ? '3. 资助声明、生成式 AI 使用披露与未来工作路线'
                  : '3. Funding, Generative AI Disclosure & Future Work'}
              </GlassAccordionTrigger>
              <GlassAccordionContent>
                <div className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>
                    {lang === 'zh'
                      ? '• 未来工作：作者计划补充（1）结合 P2Rank/Fpocket 的全盲对接验证，（2）231 结构的多种子重复方差评估，以及（3）剖析导致 DUD-E 与 LIT-PCBA SMILES 解析失败率差异的分子描述符特征。'
                      : '• Future work: (1) blind-docking validation via P2Rank/Fpocket, (2) multi-seed repeat runs across the 231 structures, and (3) molecular-property analysis explaining the DUD-E vs LIT-PCBA SMILES parsing gap.'}
                  </p>
                  <p>
                    {lang === 'zh'
                      ? '• 资助与 AI 声明：本研究未接受公共、商业或非营利专项经费；作者披露在手稿语言润色阶段使用了 Claude AI 辅助润色并人工核实全部科学内容与结论。'
                      : '• Funding & disclosure: No specific grant received; authors acknowledge Claude AI for manuscript language refinement with full authorial verification of all results.'}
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
