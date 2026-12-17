import { Check, Copy, Cpu, Database, ExternalLink, GitBranch, HardDrive } from 'lucide-react'
import { useState } from 'react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { HERO_KPIS, SCHUR_BIBTEX, SCHUR_META } from '../data/schurCaspt2Data'

export function SchurHeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(SCHUR_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="schur-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <GlassBadge className="absolute -top-3 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
          {SCHUR_META.badge}
        </GlassBadge>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <HardDrive className="size-3.5 text-blue-700 dark:text-blue-400" />
            <span>{SCHUR_META.venue}</span>
            <span>·</span>
            <span>{SCHUR_META.license}</span>
            <span>·</span>
            <span>{zh ? '10 页预印本（未同行评审）' : '10-pp. Preprint (Not Peer-Reviewed)'}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {SCHUR_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {SCHUR_META.originalTitle}
              </p>
            )}
            <p className="max-w-4xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {SCHUR_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div>
              <span className="font-semibold text-slate-950 dark:text-white">{SCHUR_META.authors}</span>
              <span className="mx-2 text-slate-400">·</span>
              <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                {SCHUR_META.contactEmail}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
              <span>{SCHUR_META.affiliation[lang]}</span>
              <span>·</span>
              <span className="font-mono-tech text-[11px]">{SCHUR_META.funding}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_KPIS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-black/8 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="font-mono-tech text-lg font-semibold text-slate-950 sm:text-xl dark:text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {item.label[lang]}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {item.note[lang]}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={SCHUR_META.doiUrl} target="_blank" rel="noreferrer">
                {SCHUR_META.doi}
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<GitBranch />}>
              <a href={SCHUR_META.gitlabUrl} target="_blank" rel="noreferrer">
                OpenMolcas ({SCHUR_META.benchCommit})
              </a>
            </GlassButton>

            <GlassButton asChild size="sm" icon={<Database />}>
              <a href={SCHUR_META.zenodoUrl} target="_blank" rel="noreferrer">
                Zenodo (25237280)
              </a>
            </GlassButton>

            <GlassButton
              size="sm"
              icon={copied ? <Check /> : <Copy />}
              iconPosition="start"
              onClick={handleCopyBibtex}
            >
              {copied
                ? zh
                  ? '已复制 BibTeX'
                  : 'BibTeX Copied'
                : zh
                  ? '复制 BibTeX'
                  : 'Copy BibTeX'}
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      {/* Why RI-MP2 streams vs Why CASPT2 hits a Disk Wall */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard blur={5} tint={isDark ? 0.58 : 0.74} className="rounded-[24px] p-5 sm:p-6">
          <div className="mb-2 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            <Cpu className="size-3.5" />
            <span>{zh ? '对比基线 · 为什么 RI-MP2 不用存振幅？' : 'Contrast · Why RI-MP2 Streams'}</span>
          </div>
          <h2 className="text-base font-semibold text-slate-950 dark:text-white">
            {zh
              ? '单参考 MP2：零阶哈密顿量严格对角，积分分批即算即弃'
              : 'Single-Reference MP2: Closed-Form Amplitudes, Batch-by-Batch'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '在单参考 MP2 中，零阶哈密顿量天然对角，振幅直接由双电子积分与轨道能差闭式给出；配合 RI 三指标积分近似，积分、振幅与能量贡献可以逐批在线生成并累加，能量算出后振幅即可丢弃，全程无需把振幅矩阵写入磁盘。'
              : 'In single-reference MP2, the zeroth-order Hamiltonian is diagonal so amplitudes follow in closed form from integrals and orbital energy denominators. With RI three-index factorization, integrals and energy terms accumulate batch by batch without ever storing amplitudes on disk.'}
          </p>
        </GlassCard>

        <GlassCard blur={5} tint={isDark ? 0.58 : 0.74} className="rounded-[24px] p-5 sm:p-6">
          <div className="mb-2 flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-400">
            <HardDrive className="size-3.5" />
            <span>{zh ? '痛点根源 · 为什么传统 CASPT2 卡在磁盘？' : 'Bottleneck · Why Standard CASPT2 Stalls on Disk'}</span>
          </div>
          <h2 className="text-base font-semibold text-slate-950 dark:text-white">
            {zh
              ? 'CASPT2：广义 Fock 耦合迫使 PCG 反复读写 4 套全长向量'
              : 'CASPT2: Fock Couplings Force PCG to Stream 4 Full Vectors Every Step'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? 'CASPT2 含活性轨道的激发类非正交且由广义 Fock 算符互相耦合，只能用预条件共轭梯度（PCG）迭代求解。每一步迭代都要在磁盘与内存间多次搬运 4 条全振幅向量（x, r, p, Ap）。而当非活性轨道增多时，仅占 FeP 82.7% 的 Case H 就让每次迭代拖曳近 78 GB 数据！'
              : 'CASPT2 active-space classes are non-orthonormal and coupled by the generalized Fock operator, forcing iterative PCG. Every step reads and writes four full vectors (x, r, p, Ap) on disk—and because Case H (82.7% in FeP) scales as n_i²n_s², each iteration shuffles ~78 GB between disk and RAM.'}
          </p>
        </GlassCard>
      </div>
    </section>
  )
}
