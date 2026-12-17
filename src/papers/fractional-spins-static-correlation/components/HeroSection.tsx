import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { FSPIN_BIBTEX, FSPIN_META, HERO_CARDS, HERO_KPIS } from '../data/fspinData'
import { clamp, fractionalSpinState, niceTicks } from '../engine/fspinEngine'

/* ------------------------------------------------------------------ */
/*  Orbital occupancy strip                                            */
/* ------------------------------------------------------------------ */

function OrbitalStrip({
  orbitals,
  label,
}: {
  orbitals: number[]
  label: string
}) {
  const W = 320
  const H = 118
  const baseY = 92
  const top = 16
  const bw = Math.min(40, (W - 24) / orbitals.length - 8)
  const gap = (W - 24 - orbitals.length * bw) / Math.max(1, orbitals.length - 1)
  const full = top + (baseY - top) * 0.55
  const low = top + (baseY - top) * 0.45
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
      {orbitals.map((n, i) => {
        const x = 12 + i * (bw + gap)
        const cx = x + bw / 2
        const up = Math.min(1, n)
        const down = Math.min(1, Math.max(0, n - 1))
        const upH = (baseY - full) * up
        const downH = (low - top) * down
        return (
          <g key={i}>
            {/* full-capacity outlines */}
            <rect x={x} y={full} width={bw} height={baseY - full} rx={3} className="fill-slate-200/70 dark:fill-white/10" />
            <rect x={x} y={top} width={bw} height={low - top} rx={3} className="fill-slate-200/70 dark:fill-white/10" />
            {/* filled α (up) */}
            <rect x={x} y={baseY - upH} width={bw} height={upH} rx={3} className="fill-rose-500" />
            {/* filled β (down) */}
            <rect x={x} y={top} width={bw} height={downH} rx={3} className="fill-sky-500" />
            <text x={cx} y={baseY + 13} textAnchor="middle" fontSize={9.5} className="fill-slate-600 dark:fill-slate-300">
              {n.toFixed(2)} α
            </text>
            <text x={cx} y={baseY + 24} textAnchor="middle" fontSize={9.5} className="fill-slate-500 dark:fill-slate-400">
              {(Math.max(0, 1 - n)).toFixed(2)} β
            </text>
          </g>
        )
      })}
      <line x1={6} y1={baseY} x2={W - 6} y2={baseY} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                             */
/* ------------------------------------------------------------------ */

export function HeroSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [S, setS] = useState(1.5)
  const [x, setX] = useState(0)
  const [picked, setPicked] = useState<'up' | 'down' | 'mid' | 'spin'>('mid')

  const st = useMemo(() => fractionalSpinState(S, x * 2 * S), [S, x])
  const orbitals = useMemo(() => Array.from({ length: st.homoCouples }, () => st.nAlpha), [st])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(FSPIN_BIBTEX)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const pickPreset = (key: 'up' | 'down' | 'mid' | 'spin') => {
    setPicked(key)
    if (key === 'up') {
      setX(0.5)
      setS(0.5)
    } else if (key === 'down') {
      setX(-0.5)
      setS(0.5)
    } else if (key === 'mid') {
      setX(0)
    } else {
      setX(0.3)
    }
  }

  const presets: Array<{ key: 'up' | 'down' | 'mid' | 'spin'; label: string }> = [
    { key: 'up', label: zh ? 'H 原子 α (S=½, γ=+½)' : 'H α (S=½, γ=+½)' },
    { key: 'down', label: zh ? 'H 原子 β (S=½, γ=−½)' : 'H β (S=½, γ=−½)' },
    { key: 'mid', label: zh ? '中点 γ = 0（½α + ½β）' : 'Midpoint γ = 0 (½α + ½β)' },
    { key: 'spin', label: zh ? '任意分数自旋 γ = 0.3' : 'Any fractional spin γ = 0.3' },
  ]

  return (
    <section id="fspin-hero" className="relative flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={7} tint={isDark ? 0.64 : 0.78} className="relative rounded-[28px] p-6 sm:p-10">
        <span className="absolute -top-3 right-6 inline-flex rounded-full bg-slate-900 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold tracking-wider text-white uppercase dark:bg-slate-100 dark:text-slate-950">
          JCP 2008
        </span>

        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
            <span>{FSPIN_META.journalShort}</span>
            <span>·</span>
            <span>{zh ? '在线 2008-09-26' : 'online 2008-09-26'}</span>
            <span>·</span>
            <span>{FSPIN_META.arxiv}</span>
            <span>·</span>
            <span>{zh ? 'DOI ' : 'DOI '}{FSPIN_META.doi}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-editorial text-3xl leading-[1.15] text-slate-950 sm:text-5xl dark:text-white">
              {FSPIN_META.title[lang]}
            </h1>
            {zh && (
              <p className="text-sm font-medium text-slate-500 sm:text-base dark:text-slate-400">
                {FSPIN_META.title.en}
              </p>
            )}
            <p className="max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
              {FSPIN_META.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-700 sm:text-sm dark:text-slate-300">
            <div className="font-semibold text-slate-950 dark:text-white">{FSPIN_META.authors}</div>
            <div className="text-slate-600 dark:text-slate-400">{FSPIN_META.affiliation[lang]}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 lg:grid-cols-4">
            {HERO_KPIS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="font-mono-tech text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-balance text-slate-800 dark:text-slate-200">
                  {item.label[lang]}
                </div>
                <div className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {item.note[lang]}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={FSPIN_META.doiUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/10"
            >
              DOI: {FSPIN_META.doi}
            </a>
            <a
              href={FSPIN_META.arxivUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/10"
            >
              arXiv:0805.1724
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-white dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/10"
            >
              {copied ? (zh ? '已复制 BibTeX' : 'BibTeX copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </button>
          </div>
        </div>
      </GlassCard>

      {/* ---------------- Three core cards ---------------- */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {HERO_CARDS.map((col, idx) => (
          <GlassCard
            key={idx}
            blur={5}
            tint={isDark ? 0.64 : 0.78}
            className="flex flex-col justify-between gap-4 rounded-[24px] p-5"
          >
            <div className="space-y-2.5">
              <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${col.tone}`}>
                {col.badge[lang]}
              </span>
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">{col.title[lang]}</h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{col.verdict[lang]}</p>
            </div>
            <ul className="space-y-1.5 border-t border-black/8 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
              {col.points[lang].map((pt, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-60" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>

      {/* ---------------- Interactive fractional-spin builder ---------------- */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '动手 · 分数自旋态构造器（Eq. 2 / 4 / 6）' : 'Hands-on · Fractional-spin state builder (Eqs. 2 / 4 / 6)'}
            </p>
            <h2 className="font-editorial mt-1 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh ? '把 α 和 β 的电子数拧到任意分数' : 'Dial the α and β electron counts to any fraction'}
            </h2>
          </div>
          <div className="w-full sm:w-auto">
            <GlassTabs
              aria-label={zh ? '总自旋 S' : 'Total spin S'}
              value={String(S)}
              onValueChange={(v) => setS(Number(v))}
              size="sm"
              options={[
                { value: '0.5', label: 'S = ½ (H)' },
                { value: '1', label: 'S = 1 (C)' },
                { value: '1.5', label: 'S = 3/2 (N)' },
                { value: '3', label: 'S = 3 (Cr)' },
              ]}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <RangeSlider
                label={zh ? `归一化自旋 x = γ/(2S) = ${x.toFixed(3)}` : `Normalised spin x = γ/(2S) = ${x.toFixed(3)}`}
                value={x}
                onChange={(v) => {
                  setX(v)
                  setPicked(v === 0.5 ? 'up' : v === -0.5 ? 'down' : 'spin')
                }}
                min={-0.5}
                max={0.5}
                step={0.005}
                size="sm"
                color="#2563eb"
              />
              <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                <span>−0.5</span>
                <span>0</span>
                <span>+0.5</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => pickPreset(p.key)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                    picked === p.key
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-black/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
              <MathFormula
                display
                tex={String.raw`\rho_{\mathrm{fs}}(S,\gamma) = \left(\tfrac{1}{2}+\tfrac{\gamma}{2S}\right)\rho(S,S) + \left(\tfrac{1}{2}-\tfrac{\gamma}{2S}\right)\rho(S,-S)`}
              />
              <MathFormula
                display
                tex={String.raw`n_{\mathrm{HOMO}}^{\alpha} = \tfrac{1}{2}+\tfrac{\gamma}{2S} = ${st.nAlpha.toFixed(3)},\qquad n_{\mathrm{HOMO}}^{\beta} = \tfrac{1}{2}-\tfrac{\gamma}{2S} = ${st.nBeta.toFixed(3)}`}
              />
              <p>
                {zh
                  ? `当前 S = ${S}，共 ${st.homoCouples} 个简并 HOMO，每个轨道占 ${st.nAlpha.toFixed(3)} 个 α 电子与 ${st.nBeta.toFixed(3)} 个 β 电子；壳层合计 α ${st.shellAlpha.toFixed(2)} + β ${st.shellBeta.toFixed(2)} = ${(st.shellAlpha + st.shellBeta).toFixed(1)} 个电子，净自旋 z 分量 2γ = ${st.netSpinZ.toFixed(2)}。`
                  : `At S = ${S} there are ${st.homoCouples} degenerate HOMOs, each holding ${st.nAlpha.toFixed(3)} α and ${st.nBeta.toFixed(3)} β electrons; the shell totals α ${st.shellAlpha.toFixed(2)} + β ${st.shellBeta.toFixed(2)} = ${(st.shellAlpha + st.shellBeta).toFixed(1)} electrons, net spin-z 2γ = ${st.netSpinZ.toFixed(2)}.`}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {zh ? '2S 个简并 HOMO 的分数占据' : 'Fractional occupation of the 2S degenerate HOMOs'}
                </h3>
                <div className="flex items-center gap-3 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <span className="size-2 rounded-sm bg-rose-500" /> α
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="size-2 rounded-sm bg-sky-500" /> β
                  </span>
                </div>
              </div>
              <div className="mt-2">
                <OrbitalStrip orbitals={orbitals} label={zh ? 'HOMO 分数占据条形图' : 'Fractional HOMO occupation bars'} />
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '每个柱子上半格为 α 满占据（1 个电子）、下半格为 β 满占据；灰色底框是整数自旋原子的参考。γ = ±S 时回到纯态整数占据，γ = 0 时每个轨道 ½α + ½β、自旋密度处处为零。'
                  : 'The upper half of each column is α capacity (one electron), the lower half β; the grey outline is the integer-spin atom reference. γ = ±S returns to pure integer occupations; at γ = 0 each orbital holds ½α + ½β and the spin density vanishes everywhere.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: zh ? 'γ' : 'γ', v: (x * 2 * S).toFixed(3) },
                { k: zh ? '系综权重 w₊' : 'Ensemble weight w₊', v: st.wPlus.toFixed(3) },
                { k: zh ? '系综权重 w₋' : 'Ensemble weight w₋', v: st.wMinus.toFixed(3) },
                { k: zh ? '净自旋 ⟨S_z⟩ = 2γ' : 'Net spin ⟨S_z⟩ = 2γ', v: st.netSpinZ.toFixed(2) },
              ].map((m) => (
                <div key={m.k} className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">{m.k}</div>
                  <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">{m.v}</div>
                </div>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? `当前 x = γ/(2S) = ${clamp(x, -0.5, 0.5).toFixed(3)}，即图 2 右侧面板的横坐标；图 1 的横坐标就是 γ 本身（S = ½）。${niceTicks(-0.5, 0.5, 4).join(' / ')} 是图 2 横轴的刻度位置。`
                : `Here x = γ/(2S) = ${clamp(x, -0.5, 0.5).toFixed(3)} — the x-axis of the Fig. 2 right panels; Fig. 1 uses γ itself (S = ½). Ticks at ${niceTicks(-0.5, 0.5, 4).join(' / ')}.`}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
