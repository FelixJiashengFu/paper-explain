import katex from 'katex'
import { useMemo } from 'react'

export interface MathFormulaProps {
  tex: string
  display?: boolean
  className?: string
}

export function MathFormula({ tex, display = false, className = '' }: MathFormulaProps) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      }),
    [tex, display],
  )

  if (display) {
    return (
      <div
        className={`katex-display my-3 overflow-x-auto text-slate-900 dark:text-slate-100 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    )
  }

  return (
    <span
      className={`inline-block align-baseline text-slate-900 dark:text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
