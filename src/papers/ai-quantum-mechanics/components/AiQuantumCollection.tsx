import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import { chapterHref } from '@/data/collections'
import type { PaperPageProps } from '@/data/paperTypes'
import { Readings } from '../../_shared/Study'
import { AI_QM_CHAPTERS, ALL_SIX_BIBTEX, meta, sections } from '../data/collection'

const CHAPTER_NOTES: Record<string, { role: { zh: string; en: string }; audit: { zh: string; en: string } }> = {
  'nqs-2017': {
    role: { zh: '起点：用 RBM 紧凑表示多体波函数 Ψ_M(S; W)，结合 SR 与 t-VMC 在 1D 临界 TFI/AFH 上实现 ~10⁻⁶ 精度。', en: 'Origin: compact RBM wavefunction Ψ_M(S; W) with SR & t-VMC reaching ~10⁻⁶ on 1D TFI/AFH.' },
    audit: { zh: '独立实验台：1D TFI 精确对角化 + 平移不变 RBM-SR 实时训练器（对比 GD）。', en: 'Live lab: exact 1D TFI ED + translation-invariant RBM-SR trainer vs GD.' },
  },
  'superfluid-2024': {
    role: { zh: '配对突破：用 AGPs 单态行列式取代块对角 Slater FermiNet，重现幺正费米气体能隙 Δ=0.804 E_FG 与凝聚分数 0.52(1)。', en: 'Pairing breakthrough: AGPs FermiNet recovers UFG gap Δ=0.804 E_FG and condensate fraction 0.52(1).' },
    audit: { zh: '纠偏：实算采用 AGPs 而非 Pfaffian；严格在幺正点（无 BCS–BEC 全交叉能量表）。', en: 'Audit: uses AGPs (not Pfaffian); simulated strictly at unitarity (no crossover table).' },
  },
  'qiankun-2025': {
    role: { zh: '分子扩展：二次量子化离散比特串自回归 Transformer + KV 缓存 + 四叉树守恒采样，单卡 A100 达 92 自旋轨道。', en: 'Chemistry scale: second-quantized autoregressive Transformer + KV cache + tree pruning up to 92 spin-orbitals.' },
    audit: { zh: '纠偏：非连续实空间网络；N₂/cc-pVDZ 距 DMRG 3.3 mHa（高于常规 1.6 mHa 化学精度线）。', en: 'Audit: discrete Fock space (not real-space); N₂/cc-pVDZ is 3.3 mHa above DMRG (vs 1.6 mHa standard).' },
  },
  'fnqs-2025': {
    role: { zh: '基础模型：把耦合 γ 编码进 ViT Embedding，固定总预算 M=10,000 跨 R≤6,000 哈密顿量联合优化并自动微分算 χ_ij(γ)。', en: 'Foundation model: ViT conditioned on γ jointly optimizes R≤6,000 Hamiltonians at fixed M and autodiffs χ_ij(γ).' },
    audit: { zh: '实测边界：J₂L=J₂R OOD 误差从 0.1 的 10⁻⁵ 升至 0.6 的 10⁻¹；当前均为零样本。', en: 'OOD limit: error rises from 10⁻⁵ (J₂=0.1) to 10⁻¹ (J₂=0.6) off the training axes.' },
  },
  'fqhl-2026': {
    role: { zh: '物态发现：环面修正 Weierstrass σ 零点可学习网络 MagNet 无需 LL 截断，在 ν=1/3、κ∈[15,20] 发现长程晶化。', en: 'Phase discovery: torus Weierstrass-σ MagNet finds ν=1/3 crystallization between κ=15 and κ=20 without LL truncation.' },
    audit: { zh: '更新：除 2026-02 预印本外，已更新 v2（2026-08）并发表于 PRX Intelligence；晶体类型本身仍待定论。', en: 'Update: updated to v2 (Aug 2026) and published in PRX Intelligence; crystal identity remains open.' },
  },
  'metadesign-2026': {
    role: { zh: '规则发现：133M 参数 Seq2Seq 输出可读 Python 元解程序，在 20 类量子态中完美外推 6 类（含 Spin-½ 与 MG 首次发现）。', en: 'Rule discovery: 133M Seq2Seq emits readable Python meta-programs, solving 6/20 classes (incl. novel Spin-½ & MG).' },
    audit: { zh: '实算核查：Fig. 1 印刷循环边色号笔误导致 N=1 时 F=0（对调修复）；Dyck 1 在 N=3 实算 10/14=0.7143。', en: 'Audit: Fig. 1 printed loop colors collide at N=1 (fixed via toggle); Dyck 1 hits 10/14 at N=3.' },
  },
}

const FOUR_TIERS = [
  { tier: 'L1', name: { zh: '已知物理定律', en: 'Known laws' }, status: { zh: '基石', en: 'Foundation' }, desc: { zh: '薛定谔方程、量子力学公理已确立百年。', en: 'Schrödinger equation & axioms established ~100 years ago.' }, cls: 'bg-slate-500/15' },
  { tier: 'L2', name: { zh: 'AI 求解物理定律', en: 'Solving known laws' }, status: { zh: '重大突破 ✓', en: 'Major advance ✓' }, desc: { zh: 'NQS、FermiNet / AGPs、QiankunNet、FNQS 突破波函数表达与采样瓶颈。', en: 'NQS, FermiNet/AGPs, QiankunNet, FNQS push many-body limits.' }, cls: 'bg-emerald-500/15' },
  { tier: 'L3', name: { zh: 'AI 发现未知现象与规律', en: 'Discovering phenomena & rules' }, status: { zh: '实质突破 ✓', en: 'Active discovery ✓' }, desc: { zh: 'MagNet 找到 FQH 液体晶化窗口；Meta-design 发现通用量子实验代码规律。', en: 'MagNet crystallization window; Meta-design general experimental rules.' }, cls: 'bg-blue-500/15' },
  { tier: 'L4', name: { zh: 'AI 创造新基本定律', en: 'New fundamental axioms' }, status: { zh: '尚未突破 ✗', en: 'Unachieved ✗' }, desc: { zh: '测量/波函数坍缩本质、量子引力与统一理论尚无决定性 AI 突破。', en: 'No decisive AI breakthrough on measurement problem or quantum gravity.' }, cls: 'bg-amber-500/15' },
] as const

export function AiQuantumCollection({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const cardCls =
    'space-y-5 rounded-[28px] p-5 text-[15px] leading-7 text-slate-800 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]! dark:text-slate-200'
  const tint = isDark ? 0.68 : 0.82

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(ALL_SIX_BIBTEX)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={sections}
      sectionHref={(id) => (AI_QM_CHAPTERS.some((c) => c.id === id) ? chapterHref(meta.slug, id) : undefined)}
      ariaLabel={zh ? 'AI 与量子力学合集导航' : 'AI for Quantum Mechanics collection'}
      footer={
        zh
          ? '本合集串联 6 篇独立可验证精讲页；各篇原始文献、补充信息与核查注记见各自页面。'
          : 'This collection connects 6 standalone verified walkthroughs; see each linked page for primary sources and audit notes.'
      }
    >
      <section id="overview" className="scroll-mt-24">
        <GlassCard blur={7} tint={tint} className={cardCls}>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <GlassBadge>{meta.badge}</GlassBadge>
            <span>{meta.venue}</span>
            <span>· {meta.date}</span>
          </div>
          <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.6rem] dark:text-white">
            {meta.title[lang]}
          </h1>
          <p className="max-w-4xl">{meta.summary[lang]}</p>
          <Readings items={meta.metrics.map((m) => [m.label[lang], m.value[lang]])} />
          <div className="flex flex-wrap gap-2">
            <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} onClick={copyAll}>
              {copied ? (zh ? '已复制 6 条 BibTeX' : 'Copied 6 BibTeX') : zh ? '一次复制全部 6 条 BibTeX' : 'Copy all 6 BibTeX'}
            </GlassButton>
          </div>
        </GlassCard>
      </section>

      {AI_QM_CHAPTERS.map((ch, idx) => {
        const note = CHAPTER_NOTES[ch.id]
        return (
          <section key={ch.id} id={ch.id} className="scroll-mt-24">
            <GlassCard blur={6} tint={tint} className={cardCls}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-mono-tech text-xs font-bold text-blue-700 dark:text-blue-400">
                    {`0${idx + 1} · ${ch.reference}`}
                  </div>
                  <h2 className="text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
                    {ch.title[lang]}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{ch.authors}</p>
                </div>
                {ch.relatedSlug && (
                  <GlassButton asChild size="sm" icon={<ArrowUpRight />}>
                    <a href={`#/paper/${ch.relatedSlug}`} onClick={() => window.scrollTo(0, 0)}>
                      {zh ? '进入交互精讲台' : 'Open live lab'}
                    </a>
                  </GlassButton>
                )}
              </div>
              <p className="text-sm">{note.role[lang]}</p>
              <div className="rounded-xl border border-black/10 bg-slate-500/[0.06] px-3.5 py-2 text-xs leading-5 text-slate-700 dark:border-white/10 dark:text-slate-300">
                {note.audit[lang]}
              </div>
            </GlassCard>
          </section>
        )
      })}

      <section id="synthesis" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">07</span>
            <span>{zh ? '四层物理学标尺与对量子化学 / DFT / PySCF 的启示' : 'Four-tier ladder & quantum-chemistry links'}</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {FOUR_TIERS.map((t) => (
              <div key={t.tier} className={`rounded-2xl border border-black/10 p-3.5 dark:border-white/10 ${t.cls}`}>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{`${t.tier} · ${t.name[lang]}`}</span>
                  <span className="font-mono-tech">{t.status[lang]}</span>
                </div>
                <p className="mt-1.5 text-xs leading-5">{t.desc[lang]}</p>
              </div>
            ))}
          </div>
          <p className="text-sm">
            {zh
              ? '与本站量子化学合集的交叉阅读：在“AI 密度泛函”路线中，可联动阅读 '
              : 'Cross-read with our quantum-chemistry collection: '}
            <a className="font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300" href="#/paper/skala">
              {zh ? 'Skala 四篇合集（Accelerated DFT → TAE25 → Skala-1.1 → PySCF）' : 'Skala 4-paper collection (Accelerated DFT → TAE25 → Skala-1.1 → PySCF)'}
            </a>
            {zh
              ? ' 以及 '
              : ' and '}
            <a className="font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-300" href="#/paper/dm21-fractional-electron-functional">
              DM21
            </a>
            {zh
              ? '——前者代表“用深度学习改进电子结构近似”，本合集的 NQS / AGPs / QiankunNet / FNQS / MagNet 则代表“绕开传统单参考近似、直接紧凑表示多体波函数”，而 Meta-design 更进一步用符号程序把 AI 搜索变成可理解的物理构造规律。'
              : '—comparing learned XC functionals inside SCF against direct compact many-body wavefunction ansätze and interpretable symbolic meta-design.'}
          </p>
        </GlassCard>
      </section>
    </PaperWalkthroughShell>
  )
}

export default AiQuantumCollection
