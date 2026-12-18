import { Check, Copy, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { AUDIT_LEDGER, SPECIALIZER_BIBTEX } from '../data/specializerData'

const TAG_STYLE: Record<string, string> = {
  原文: 'border-emerald-500/30 bg-emerald-500/12 text-emerald-800 dark:text-emerald-200',
  审读推导: 'border-amber-500/30 bg-amber-500/12 text-amber-800 dark:text-amber-200',
  口径提示: 'border-blue-500/30 bg-blue-500/12 text-blue-800 dark:text-blue-200',
  原文笔误: 'border-rose-500/30 bg-rose-500/12 text-rose-800 dark:text-rose-200',
}

export function AuditLedgerSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SPECIALIZER_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="ms-audit" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <ShieldCheck className="size-3.5" />
          <span>{lang === 'zh' ? '§7 · 逐项核查台账与引用信息' : '§7 · Provenance Audit Ledger & Citation'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh' ? '复算校验、隐藏注记与原文细节提示' : 'Independent Arithmetic Checks, Footnotes & Preprint Artifacts'}
        </h2>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-black/10 text-slate-500 dark:border-white/10 dark:text-slate-400">
                <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '标签' : 'Tag'}</th>
                <th className="py-2 pr-3 font-semibold">{lang === 'zh' ? '核查项' : 'Item'}</th>
                <th className="py-2 font-semibold">{lang === 'zh' ? '依据与复算说明' : 'Evidence & Verification'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 dark:divide-white/8">
              {AUDIT_LEDGER.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-3 pr-3 align-top">
                    <span className={`inline-flex whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold ${TAG_STYLE[row.tag]}`}>
                      {row.tag}
                    </span>
                  </td>
                  <td className="py-3 pr-3 align-top font-semibold text-slate-900 dark:text-white">
                    {row.item[lang]}
                  </td>
                  <td className="py-3 align-top leading-relaxed text-slate-600 dark:text-slate-400">
                    {row.detail[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-slate-950 dark:text-white">BibTeX</span>
          <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} iconPosition="start" onClick={handleCopy}>
            {copied ? (lang === 'zh' ? '已复制' : 'Copied') : (lang === 'zh' ? '复制' : 'Copy')}
          </GlassButton>
        </div>
        <pre className="overflow-x-auto rounded-xl border border-black/8 bg-white/55 p-3.5 font-mono-tech text-[11px] leading-relaxed text-slate-800 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200">
          {SPECIALIZER_BIBTEX}
        </pre>
      </GlassCard>
    </section>
  )
}
