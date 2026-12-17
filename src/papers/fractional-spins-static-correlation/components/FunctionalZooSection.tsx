import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { FAMILY_LABEL, FIG4_FUNCTIONALS, type FunctionalFamily, type FunctionalRow } from '../data/fspinData'

const FAMILY_COLOR: Record<FunctionalFamily, string> = {
  HF: '#dc2626',
  DE: '#d97706',
  hybrid: '#2563eb',
  GGA: '#0d9488',
  LDA: '#111827',
}

export function FunctionalZooSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [family, setFamily] = useState<'all' | FunctionalFamily>('all')
  const [hovered, setHovered] = useState<string | null>(null)
  const [view, setView] = useState<'rank' | 'table'>('rank')

  const rows = useMemo(
    () => FIG4_FUNCTIONALS.filter((f) => family === 'all' || f.family === family),
    [family],
  )

  const maxVal = 200
  const W = 560
  const rowH = 34
  const pad = { l: 104, r: 64, t: 30, b: 30 }
  const H = pad.t + pad.b + rows.length * rowH
  const sx = (v: number) => pad.l + (v / maxVal) * (W - pad.l - pad.r)

  const families: Array<'all' | FunctionalFamily> = ['all', 'HF', 'DE', 'hybrid', 'GGA', 'LDA']

  const detail: FunctionalRow | undefined = FIG4_FUNCTIONALS.find((f) => f.name === hovered)

  return (
    <section id="fspin-functionals" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '08 · 泛函图鉴与判决（Fig. 4，Appendix B）' : '08 · Functional zoo and verdicts (Fig. 4, Appendix B)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '11 个泛函在分数自旋 H 原子上的判决' : 'Verdicts for 11 functionals on the fractional-spin H atom'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'Appendix B 用同一个分数自旋 H 原子（cc-pVQZ，自旋非限制 KS）测试了 11 个泛函，Fig. 4 画的是整条 ΔE(γ) 曲线。这里取 γ = 0 的峰值按误差从大到小排序。三个结论：(1) HF 最差、LDA 最好、杂化居中；(2) 为修正离域误差（分数电荷直线性）而设计的 MCY3 与 rCAMB3LYP 在分数自旋上反而极差，仅次于 HF；(3) 对整数自旋 H 原子精确的泛函（HF、MCY2、B05）在分数自旋上并不精确。换言之，修好分数电荷不等于修好分数自旋。'
            : 'Appendix B tests 11 functionals on the same fractional-spin H atom (cc-pVQZ, spin-unrestricted KS), and Fig. 4 plots the whole ΔE(γ) curve. Here the γ = 0 peaks are ranked from largest to smallest error. Three findings: (1) HF worst, LDA best, hybrids in between; (2) MCY3 and rCAMB3LYP, designed to fix delocalization error (charge straightness), are terrible for fractional spin — second only to HF; (3) functionals exact for the integer-spin H atom (HF, MCY2, B05) are not exact for fractional spin. Fixing fractional charge is not the same as fixing fractional spin.'}
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {families.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFamily(f)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  family === f
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-black/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                {f === 'all' ? (zh ? '全部 (11)' : 'All (11)') : FAMILY_LABEL[f][lang]}
              </button>
            ))}
          </div>
          <GlassTabs
            aria-label={zh ? '视图' : 'View'}
            value={view}
            onValueChange={(v) => setView(v as 'rank' | 'table')}
            size="sm"
            options={[
              { value: 'rank', label: zh ? '排序条形图' : 'Ranked bars' },
              { value: 'table', label: zh ? '数据表' : 'Table' },
            ]}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {view === 'rank' ? (
              <div className="rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Ranked fractional-spin error by functional">
                  {[0, 50, 100, 150, 200].map((t) => (
                    <g key={t}>
                      <line x1={sx(t)} x2={sx(t)} y1={pad.t - 6} y2={H - pad.b} className="stroke-slate-300/70 dark:stroke-white/10" strokeWidth={0.7} />
                      <text x={sx(t)} y={pad.t - 10} textAnchor="middle" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
                        {t}
                      </text>
                    </g>
                  ))}
                  {rows.map((r, i) => {
                    const y = pad.t + i * rowH
                    const active = hovered === r.name
                    const w = Math.max(2, sx(r.value) - pad.l)
                    return (
                      <g
                        key={r.name}
                        className="cursor-pointer"
                        onMouseEnter={() => setHovered(r.name)}
                        onMouseLeave={() => setHovered((h) => (h === r.name ? null : h))}
                        onClick={() => setHovered(r.name)}
                      >
                        <rect x={0} y={y} width={W} height={rowH} fill={active ? 'rgba(148,163,184,0.18)' : 'transparent'} />
                        <text x={pad.l - 8} y={y + rowH / 2 + 3.5} textAnchor="end" fontSize={11} fontWeight={active ? 700 : 500} className="fill-slate-800 dark:fill-slate-200">
                          {r.name}
                        </text>
                        <rect x={pad.l} y={y + 7} width={w} height={rowH - 14} rx={3} fill={FAMILY_COLOR[r.family]} opacity={active ? 1 : 0.82} />
                        <text x={pad.l + w + 5} y={y + rowH / 2 + 3.5} fontSize={10.5} className="fill-slate-700 dark:fill-slate-300">
                          {r.value.toFixed(1)}
                        </text>
                      </g>
                    )
                  })}
                  <text x={pad.l + (W - pad.l - pad.r) / 2} y={H - 6} textAnchor="middle" fontSize={10.5} className="fill-slate-700 dark:fill-slate-300">
                    {zh ? 'ΔE(γ = 0) / kcal·mol⁻¹（相对整数自旋 H 原子）' : 'ΔE(γ = 0) / kcal·mol⁻¹ (relative to integer-spin H atom)'}
                  </text>
                </svg>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-[11px] text-slate-500 dark:text-slate-400">
                      <th className="py-1.5 pr-2 font-medium">#</th>
                      <th className="py-1.5 pr-2 font-medium">{zh ? '泛函' : 'Functional'}</th>
                      <th className="py-1.5 pr-2 font-medium">{zh ? '家族' : 'Family'}</th>
                      <th className="py-1.5 pr-2 text-right font-medium">ΔE(γ=0)</th>
                      <th className="py-1.5 font-medium">{zh ? '说明' : 'Note'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr key={r.name} className="border-t border-black/5 dark:border-white/8">
                        <td className="py-1.5 pr-2 font-mono-tech text-slate-500">{i + 1}</td>
                        <td className="py-1.5 pr-2 font-semibold text-slate-900 dark:text-white">{r.name}</td>
                        <td className="py-1.5 pr-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-700 dark:text-slate-300">
                            <span className="inline-block size-2 rounded-full" style={{ background: FAMILY_COLOR[r.family] }} />
                            {FAMILY_LABEL[r.family][lang]}
                          </span>
                        </td>
                        <td className="py-1.5 pr-2 text-right font-mono-tech tabular-nums text-slate-900 dark:text-slate-100">{r.value.toFixed(1)}</td>
                        <td className="py-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">{zh ? r.noteZh : r.noteEn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '泛函详情（点击或悬停左侧条目）' : 'Functional detail (click or hover a bar)'}</h3>
              {detail ? (
                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-block size-3 rounded-full" style={{ background: FAMILY_COLOR[detail.family] }} />
                    <span className="text-lg font-semibold text-slate-950 dark:text-white">{detail.name}</span>
                    <span className="ml-auto font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">{detail.value.toFixed(1)}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{zh ? detail.noteZh : detail.noteEn}</p>
                  <div className="mt-3">
                    <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span>0</span>
                      <span>{zh ? `相对 HF 的 ${((detail.value / 185.7) * 100).toFixed(0)}%` : `${((detail.value / 185.7) * 100).toFixed(0)}% of HF`}</span>
                      <span>185.7</span>
                    </div>
                    <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-300/50 dark:bg-white/10">
                      <div className="h-full rounded-full" style={{ width: `${(detail.value / 185.7) * 100}%`, background: FAMILY_COLOR[detail.family] }} />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {zh
                    ? '点任意一条查看它的家族、读数和原文说明。注意 amber 色的两个 DE 改进泛函（rCAMB3LYP、MCY3）排在第 2、3 位。'
                    : 'Click any bar to see its family, reading and note. Note the two amber DE-improved functionals (rCAMB3LYP, MCY3) sitting at ranks 2 and 3.'}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '家族色标' : 'Family legend'}</h3>
              <div className="mt-2 flex flex-col gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                {(Object.keys(FAMILY_LABEL) as FunctionalFamily[]).map((f) => (
                  <div key={f} className="flex items-center gap-2">
                    <span className="inline-block size-2.5 rounded-sm" style={{ background: FAMILY_COLOR[f] }} />
                    <span>{FAMILY_LABEL[f][lang]}</span>
                    <span className="ml-auto font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                      {FIG4_FUNCTIONALS.filter((x) => x.family === f).length}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '曲线的形状' : 'Shape of the curves'}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {zh
                  ? 'Fig. 4 的 11 条 ΔE(γ) 曲线形状几乎相同：γ = ±½ 处归零，γ = 0 处单峰，峰值即上表数值。HF 峰最尖最高（185.7），LDA 最低最平（43.6）；rCAMB3LYP、MCY3 紧随 HF。正文 p.2 概括为“30 到 170 kcal/mol”，与图中读数（44–186）在排序上一致、端点略低，已在核验表中标注。'
                  : 'The 11 ΔE(γ) curves of Fig. 4 have nearly identical shapes: zero at γ = ±½, a single peak at γ = 0 whose height is the number in the table. HF is the tallest and sharpest (185.7), LDA the lowest and flattest (43.6); rCAMB3LYP and MCY3 follow HF. The text (p. 2) summarises the range as “30 to 170 kcal/mol”, which matches the ordering but sits slightly below the plotted readings (44–186); flagged in the verification table.'}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                {zh
                  ? '原文结语：误差“完全在交换相关泛函里”。既然 KS 动能在两种情形下形式相同，违背恒定性的责任只能落在 E_xc[ρ] 上——这给泛函构造提出了与分数电荷直线条件并列的新挑战。'
                  : 'Closing paragraph: the error is “solely in the exchange-correlation functional”. Since the KS kinetic piece is the same in both limits, the blame for violating constancy rests on E_xc[ρ] — a new challenge for functional construction, on a par with the fractional-charge straight-line condition.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
