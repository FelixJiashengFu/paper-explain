import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  EQUATION_SHEET,
  FIG_DIGITIZATION_NOTE,
  FIG_NOTES,
  FSPIN_BIBTEX,
  FSPIN_META,
  KEY_REFERENCES,
  VERIFICATION_ROWS,
  type VerificationStatus,
} from '../data/fspinData'

const STATUS_STYLE: Record<VerificationStatus, { label: Record<Lang, string>; cls: string }> = {
  match: {
    label: { zh: '一致', en: 'Match' },
    cls: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  note: {
    label: { zh: '有出入', en: 'Discrepancy' },
    cls: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  context: {
    label: { zh: '背景', en: 'Context' },
    cls: 'border-slate-400/30 bg-slate-500/10 text-slate-600 dark:text-slate-300',
  },
}

type RefTab = 'equations' | 'verify' | 'refs'

export function ReferenceSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [tab, setTab] = useState<RefTab>('verify')
  const [copied, setCopied] = useState(false)
  const [statusFilter, setStatusFilter] = useState<'all' | VerificationStatus>('all')

  const rows = useMemo(
    () => (statusFilter === 'all' ? VERIFICATION_ROWS : VERIFICATION_ROWS.filter((r) => r.status === statusFilter)),
    [statusFilter],
  )
  const counts = useMemo(() => {
    const c: Record<VerificationStatus, number> = { match: 0, note: 0, context: 0 }
    for (const r of VERIFICATION_ROWS) c[r.status] += 1
    return c
  }, [])

  const copyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(FSPIN_BIBTEX)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="fspin-reference" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '09 · 公式表、核验与出处' : '09 · Equations, verification & provenance'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '一页带走：全部公式、逐条核验、原始出处' : 'Take it with you: every equation, every claim checked, every source'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '原文只有 4 页正文加两个附录，公式编号从 (1) 到 (11)、附录 (A3)–(A6)。下表把每条正文数值声明与从 arXiv PDF 数字化得到的图形读数逐条对照，并把任何不一致如实标出。'
            : 'The paper is four pages plus two appendices, with equations (1)–(11) and appendix (A3)–(A6). Below, every numerical claim in the text is set against the digitised figure readings from the arXiv PDF, and any discrepancy is flagged honestly.'}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <GlassTabs<RefTab>
            aria-label={zh ? '出处视图' : 'Provenance view'}
            value={tab}
            onValueChange={setTab}
            size="sm"
            options={[
              { value: 'equations', label: zh ? `公式表 (${EQUATION_SHEET.length})` : `Equations (${EQUATION_SHEET.length})` },
              { value: 'verify', label: zh ? `核验 (${VERIFICATION_ROWS.length})` : `Verification (${VERIFICATION_ROWS.length})` },
              { value: 'refs', label: zh ? `文献 (${KEY_REFERENCES.length})` : `References (${KEY_REFERENCES.length})` },
            ]}
          />
          <a
            href={FSPIN_META.doiUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/10 px-3 py-1 font-mono-tech text-[11px] text-slate-600 transition-colors hover:bg-black/[0.05] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.08]"
          >
            DOI: {FSPIN_META.doi}
          </a>
          <a
            href={FSPIN_META.arxivUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/10 px-3 py-1 font-mono-tech text-[11px] text-slate-600 transition-colors hover:bg-black/[0.05] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.08]"
          >
            arXiv:0805.1724
          </a>
          <button
            type="button"
            onClick={copyBibtex}
            className="rounded-full border border-black/10 px-3 py-1 font-mono-tech text-[11px] text-slate-600 transition-colors hover:bg-black/[0.05] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.08]"
          >
            {copied ? (zh ? '已复制 ✓' : 'Copied ✓') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
          </button>
        </div>

        {/* ---------------- Equations ---------------- */}
        {tab === 'equations' && (
          <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
            {EQUATION_SHEET.map((eq) => (
              <div
                key={eq.tag}
                className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-black/10 px-2 py-0.5 font-mono-tech text-[10px] text-slate-600 dark:border-white/15 dark:text-slate-300">
                    Eq. {eq.tag}
                  </span>
                </div>
                <div className="mt-2 overflow-x-auto">
                  <MathFormula tex={eq.tex} display />
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{zh ? eq.zh : eq.en}</p>
              </div>
            ))}
          </div>
        )}

        {/* ---------------- Verification ---------------- */}
        {tab === 'verify' && (
          <>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {(['all', 'match', 'note', 'context'] as const).map((s) => {
                const active = statusFilter === s
                const label =
                  s === 'all'
                    ? zh
                      ? `全部 ${VERIFICATION_ROWS.length}`
                      : `All ${VERIFICATION_ROWS.length}`
                    : `${STATUS_STYLE[s].label[lang]} ${counts[s]}`
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    className={`rounded-full border px-3 py-1 font-mono-tech text-[11px] transition-colors ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-black/10 text-slate-600 hover:bg-black/[0.05] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/[0.08]'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[760px] border-separate border-spacing-0 text-left text-xs">
                <thead>
                  <tr className="text-[11px] text-slate-500 uppercase dark:text-slate-400">
                    <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">#</th>
                    <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                      {zh ? '正文声明' : 'Claim in the paper'}
                    </th>
                    <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                      {zh ? '图形数字化读数' : 'Digitised figure reading'}
                    </th>
                    <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                      {zh ? '判定' : 'Verdict'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const st = STATUS_STYLE[r.status]
                    return (
                      <tr key={r.id} className="align-top">
                        <td className="border-b border-black/8 px-3 py-2.5 font-mono-tech text-[10px] text-slate-400 dark:border-white/8">
                          {r.id}
                        </td>
                        <td className="border-b border-black/8 px-3 py-2.5 dark:border-white/8">
                          <div className="font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
                            {zh ? r.claimZh : r.claimEn}
                          </div>
                          <div className="mt-1 font-mono-tech text-[10px] text-slate-400">{r.source}</div>
                        </td>
                        <td className="border-b border-black/8 px-3 py-2.5 leading-relaxed text-slate-600 dark:border-white/8 dark:text-slate-400">
                          {zh ? r.readingZh : r.readingEn}
                        </td>
                        <td className="border-b border-black/8 px-3 py-2.5 dark:border-white/8">
                          <span className={`inline-block rounded-full border px-2 py-0.5 font-mono-tech text-[10px] font-semibold ${st.cls}`}>
                            {st.label[lang]}
                          </span>
                          {(zh ? r.noteZh : r.noteEn) && (
                            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                              {zh ? r.noteZh : r.noteEn}
                            </p>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {zh ? '数字化方法' : 'Digitisation method'}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {FIG_DIGITIZATION_NOTE[lang]}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{FIG_NOTES.nearDegeneracy[lang]}</p>
            </div>
          </>
        )}

        {/* ---------------- References ---------------- */}
        {tab === 'refs' && (
          <div className="mt-5 flex flex-col gap-2.5">
            {KEY_REFERENCES.map((ref) => (
              <div
                key={ref.tag}
                className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 rounded-full border border-black/10 px-2 py-0.5 font-mono-tech text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                    {ref.tag}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[11.5px] leading-relaxed break-words text-slate-800 dark:text-slate-100">
                      {ref.citation}
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {zh ? ref.roleZh : ref.roleEn}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {/* Provenance card */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '原始出处' : 'Original publication'}
            </p>
            <div className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
              <div className="font-semibold">{FSPIN_META.title.en}</div>
              <div className="mt-1 text-slate-600 dark:text-slate-400">{FSPIN_META.authors}</div>
              <div className="mt-1 text-slate-600 dark:text-slate-400">{FSPIN_META.affiliation[lang]}</div>
              <div className="mt-2 font-mono-tech text-[11.5px] text-slate-500 dark:text-slate-400">
                {FSPIN_META.journal} · {FSPIN_META.arxiv}
              </div>
              <div className="mt-1 font-mono-tech text-[11px] text-slate-400 dark:text-slate-500">{FSPIN_META.license}</div>
            </div>
          </div>
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              BibTeX
            </p>
            <pre className="mt-2 overflow-x-auto rounded-2xl border border-black/8 bg-white/60 p-3.5 font-mono-tech text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
              {FSPIN_BIBTEX}
            </pre>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
