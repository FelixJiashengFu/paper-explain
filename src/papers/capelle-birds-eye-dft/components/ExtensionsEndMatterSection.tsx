import { AlertTriangle, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { CRITICAL_ERRATA, DFT_BIBTEX, EXTENSIONS_DATA } from '../data/dftData'

export function ExtensionsEndMatterSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [extId, setExtId] = useState<string>('sdft')
  const [copied, setCopied] = useState(false)

  const activeExt = EXTENSIONS_DATA.find((e) => e.id === extId) ?? EXTENSIONS_DATA[0]

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(DFT_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="dft-extensions" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '第 6 章 · 现代拓展、开放问题与审读溯源审计' : 'Section 6 · Modern Extensions & Critical Audit'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从电荷 DFT 出发的六大疆域，以及全篇公式审读勘误表'
            : 'Six Frontiers Beyond Charge-Only DFT & Line-by-Line Critical Audit'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '原文第 6 章指出，最先提出的“纯电荷 DFT”在实际计算中反而不是主力——绝大多数计算实际用的是自旋极化 SDFT；面对重元素自旋-轨道耦合需要相对论 RDFT，研究核磁共振与量子霍尔需要流 DFT (CDFT)，研究激发态需要含时 TD-DFT 或系综 DFT，还有用于模型哈密顿量与反应性概念化学的两个独特分支。'
            : 'Section 6 emphasizes that charge-only DFT is rarely used unmodified: practical codes mostly run SDFT, heavy-element spin-orbit physics demands RDFT, magnetic orbital currents need CDFT, excitations use TD-DFT or ensemble DFT, alongside DFT for lattice models and conceptual chemical reactivity indices.'}
        </p>

        {/* Extensions Interactive Selector */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '六大 DFT 现代分支切换器' : 'Six DFT Extension Frameworks'}
            </h3>
            <GlassTabs<string>
              aria-label="DFT extensions selector"
              size="sm"
              value={extId}
              onValueChange={setExtId}
              options={EXTENSIONS_DATA.map((e) => ({
                value: e.id,
                label: e.acronym,
              }))}
            />
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-semibold text-slate-950 dark:text-white">
                {activeExt.title[lang]}
              </h4>
              <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-400">
                {activeExt.eqRefs}
              </span>
            </div>
            <div className="inline-block rounded-lg bg-black/[0.05] px-2.5 py-1 font-mono-tech text-xs text-slate-700 dark:bg-white/[0.08] dark:text-slate-200">
              {activeExt.conjugateVars[lang]}
            </div>
            <MathFormula display tex={activeExt.tex} />
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {activeExt.summary[lang]}
            </p>
            <div className="rounded-xl border border-black/8 bg-white/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
              {activeExt.milestone[lang]}
            </div>
          </div>
        </div>

        {/* Critical Audit & Verified Errata */}
        <div className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
            <AlertTriangle className="size-4 shrink-0" />
            <h3 className="text-sm font-semibold">
              {zh
                ? '精读审校与排印勘误清单（对照原文与一线公式检验）'
                : 'Deep-Read Critical Audit & Verified Errata in arXiv:cond-mat/0211443v5'}
            </h3>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '作者在脚注 1 中坦承 v5 修订后仍难免留有少量印刷瑕疵。我们在逐式推演与单测核验中定位到以下 4 处值得读者留意的公式排印笔误与表述边界：'
              : 'In Footnote 1 Capelle notes minor typos may survive revision v5. Line-by-line verification identifies four exact print slips and wording subtleties to watch out for:'}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
            {CRITICAL_ERRATA.map((err) => (
              <div
                key={err.id}
                className="rounded-xl border border-black/10 bg-white/80 p-3.5 dark:border-white/10 dark:bg-slate-900/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-semibold text-rose-700 dark:text-rose-300">
                    {err.location}
                  </span>
                  <span className="rounded-full bg-rose-500/12 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                    {zh ? '审读核查' : 'Audited'}
                  </span>
                </div>
                <div className="mt-1.5 rounded bg-black/[0.04] px-2 py-1 font-mono-tech text-[11px] text-slate-700 dark:bg-white/[0.05] dark:text-slate-300">
                  {zh ? '原文印刷：' : 'Printed: '}
                  {err.printedText}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {err.auditFinding[lang]}
                </p>
                <MathFormula display tex={err.verifiedFixTex} />
              </div>
            ))}
          </div>
        </div>

        {/* Provenance & BibTeX Footer */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '溯源说明与规范引用 (BibTeX)' : 'Provenance Summary & BibTeX Citation'}
            </h3>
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
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '本页面所有公式编号（Eqs. 1–101）、脚注细节（Fn. 1–56）、Table 1 氩原子数据及 Fig. 1–3 结构严格核对自 arXiv:cond-mat/0211443v5（共 69 页）；其中 1D 实空间 Kohn–Sham 求解器与 Perdew–Zunger 1981 QMC 标度核验脚本为配合精讲独立编写的教学模型，所有计算结论均与原文理论严格一致。'
              : 'All equation numbers (Eqs. 1–101), footnotes (Fn. 1–56), Table 1 Argon data, and Figs. 1–3 follow arXiv:cond-mat/0211443v5 (69 pp) verbatim. The 1D real-space KS solver and PZ81 exact-constraint verifiers are pedagogical browser tools grounded directly in the manuscript equations.'}
          </p>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-black/8 bg-slate-900/5 p-3 font-mono-tech text-[11px] leading-relaxed text-slate-800 dark:border-white/10 dark:bg-black/40 dark:text-slate-200">
            {DFT_BIBTEX}
          </pre>
        </div>
      </GlassCard>
    </section>
  )
}
