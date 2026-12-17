import { Cpu, FileCheck2, Network, ShieldAlert } from 'lucide-react'
import { GlassBadge, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { PROVENANCE_AUDIT } from '../data/schurCaspt2Data'

export function SchurOutlookSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  return (
    <section id="schur-outlook" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.62 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-purple-700 uppercase dark:text-purple-400">
              <Network className="size-3.5" />
              <span>
                {zh
                  ? '§4.4 & §5 · 分布式并行通讯预期、SGS 预条件器与学术溯源审计'
                  : '§4.4 & §5 · Parallel Outlook, SGS Preconditioner & Provenance Audit'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '下一步瓶颈在哪里？跨节点通信与对称 Gauss–Seidel 预条件器'
                : 'What Comes Next? Inter-Node Communication & Symmetric Gauss–Seidel'}
            </h2>
          </div>
        </div>

        {/* Two outlook cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/60 p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-slate-950 dark:text-white">
                <Network className="size-4 text-blue-700 dark:text-blue-400" />
                <span>{zh ? '1. 分布式并行 CASPT2 的节点间通信缩减' : '1. Distributed Parallel CASPT2 Communication'}</span>
              </div>
              <GlassBadge className="bg-amber-500/15 text-amber-800 dark:text-amber-300">
                {zh ? '正确性已验 · 加速待实测' : 'Correct on 2–3 Procs · Scaling Unmeasured'}
              </GlassBadge>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
              {zh
                ? '在 Vancoillie 等人（2013）的分布式并行实现中，振幅按块分散在集群各节点，节点间交换的数据恰好对应串行中读写磁盘的数据。由于 Case H 不再参与 PCG 向量操作，作者预期节点间每步迭代通信量将按串行 I/O 同比例缩减（FeP 约 5 倍），而此前并行扩展恰恰受限于内存与网络带宽而非核数。当前已在 2 与 3 进程下验证与串行结果一致，大规模并行实测留待后续。'
                : 'In Vancoillie et al.’s distributed CASPT2, amplitude vectors sit across cluster nodes so network traffic mirrors serial disk I/O. Because Case H leaves PCG vector ops, inter-node communication per iteration is expected to shrink proportionally (~5× for FeP), directly relieving the known memory/I-O bandwidth bottleneck. Results match serial runs on 2–3 processes; multi-node speedups will be quantified in future work.'}
            </p>
          </div>

          <div className="rounded-2xl border border-black/8 bg-white/60 p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-slate-950 dark:text-white">
                <Cpu className="size-4 text-emerald-700 dark:text-emerald-400" />
                <span>{zh ? '2. 下一靶点：对称 Gauss–Seidel (SGS) 块预条件器' : '2. Next Target: Symmetric Gauss–Seidel Preconditioner'}</span>
              </div>
              <GlassBadge className="bg-emerald-600/15 text-emerald-800 dark:text-emerald-300">
                {zh ? '初测：迭代 −60% · FeP −40%' : 'Prelim: −60% Iters · −40% FeP Solve'}
              </GlassBadge>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
              {zh
                ? 'Schur 补并不改变 PCG 的迭代步数（二茂铁同为 5 步，FeP 同为 8 步）。自然延伸的下一步是利用 2008 年未刊笔记（Ref. 24）中 UDL 三角分解的剩余部分：跨激发类的对称 Gauss–Seidel（SGS）扫描预条件器。结合 Eisenstat 技巧后每步仅耗约 1 次 σ 运算，初步测试可令迭代步数削减约 60%，FeP 求解提速约 40%、二茂铁提速 20–25%，将另文专门报道。'
                : 'Because Schur elimination keeps the iteration count unchanged (5 for ferrocene, 8 for FeP), the iterations themselves become the next target: applying the remaining part of Malmqvist’s 2008 UDL factorization—a symmetric Gauss–Seidel sweep across excitation classes using Eisenstat’s trick (≈1 σ cost per iter). Preliminary ANO-RCC-VDZP tests cut iterations by ~60% and solve time by ~40% (FeP) and 20–25% (ferrocene), to be reported separately.'}
            </p>
          </div>
        </div>

        {/* Provenance & Unverified Audit */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/60 p-5 sm:p-6 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-4 flex items-center gap-2">
            <FileCheck2 className="size-4 text-slate-800 dark:text-slate-200" />
            <h3 className="text-base font-semibold text-slate-950 dark:text-white">
              {zh ? '原文溯源、边界条件与未核实声明（论文精读审计）' : 'Provenance, Boundaries & Unverified Items Audit'}
            </h3>
          </div>

          <div className="space-y-3">
            {PROVENANCE_AUDIT.map((item, idx) => {
              const badgeStyles =
                item.tag === 'paper'
                  ? 'bg-blue-600/15 text-blue-800 dark:bg-blue-400/15 dark:text-blue-300'
                  : item.tag === 'derivation'
                    ? 'bg-emerald-600/15 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-300'
                    : 'bg-rose-600/15 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'

              const tagLabel =
                item.tag === 'paper'
                  ? zh
                    ? '原文'
                    : 'Paper'
                  : item.tag === 'derivation'
                    ? zh
                      ? '审读推导'
                      : 'Derivation'
                    : zh
                      ? '未提供 / 待实测'
                      : 'Unverified'

              return (
                <div
                  key={idx}
                  className="rounded-xl border border-black/8 bg-white/75 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[10.5px] font-bold uppercase ${badgeStyles}`}
                    >
                      {item.tag === 'unverified' && <ShieldAlert className="size-3" />}
                      {tagLabel}
                    </span>
                    <span className="text-xs font-semibold text-slate-950 sm:text-sm dark:text-white">
                      {item.title[lang]}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.detail[lang]}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
