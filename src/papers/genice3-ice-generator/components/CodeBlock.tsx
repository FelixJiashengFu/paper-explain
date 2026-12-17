import { Check, Copy } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { Lang } from '@/data/papers'

export interface CodeBlockProps {
  code: string
  lang: Lang
  label?: string
  caption?: ReactNode
  footer?: ReactNode
  /** wrap long lines instead of horizontal scrolling (useful for CLI commands) */
  wrap?: boolean
}

export function CodeBlock({ code, lang, label, caption, footer, wrap = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-900/15 bg-slate-950 text-slate-100 shadow-sm dark:border-white/12">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2">
        <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
          {label ?? 'shell'}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-100 transition-colors hover:bg-white/20"
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制' : 'Copy'}
        </button>
      </div>
      {caption && <div className="border-b border-white/10 px-3.5 py-2 text-[11.5px] text-slate-300">{caption}</div>}
      <pre
        className={`px-3.5 py-3 font-mono-tech text-[12px] leading-relaxed ${
          wrap ? 'break-words whitespace-pre-wrap' : 'overflow-x-auto whitespace-pre'
        }`}
      >
        {code}
      </pre>
      {footer && <div className="border-t border-white/10 px-3.5 py-2 text-[11.5px] leading-relaxed text-slate-300">{footer}</div>}
    </div>
  )
}
