import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { VARIATIONAL_PILLARS } from '../data/fspinData'
import { ensembleVariationalCheck } from '../engine/fspinEngine'

const COLORS = ['#2563eb', '#0d9488', '#d97706', '#7c3aed', '#dc2626']

export function VariationalSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  // Excitation energies relative to ground state E0 = 0 (arbitrary units)
  const [gaps, setGaps] = useState<number[]>([0, 0, 30, 55])
  const [rawWeights, setRawWeights] = useState<number[]>([0.4, 0.3, 0.2, 0.1])

  const energies = useMemo(() => [0, ...gaps.slice(1)], [gaps])
  const sum = rawWeights.reduce((a, b) => a + b, 0)
  const weights = useMemo(() => rawWeights.map((w) => w / sum), [rawWeights, sum])
  const check = useMemo(() => ensembleVariationalCheck(energies, weights), [energies, weights])
  // Also test an "invalid" set: weights not normalised
  const rawCheck = useMemo(() => ensembleVariationalCheck(energies, rawWeights), [energies, rawWeights])

  const W = 480
  const H = 240
  const pad = { l: 44, r: 14, t: 16, b: 36 }
  const yMax = Math.max(70, ...energies) * 1.05
  const sx = (i: number) => pad.l + (i + 0.5) * ((W - pad.l - pad.r) / energies.length)
  const sy = (e: number) => pad.t + ((yMax - e) / yMax) * (H - pad.t - pad.b)
  const eMin = Math.min(...energies)
  const barW = (W - pad.l - pad.r) / energies.length * 0.5

  const reset = () => {
    setGaps([0, 0, 30, 55])
    setRawWeights([0.4, 0.3, 0.2, 0.1])
  }
  const pureGround = () => {
    setRawWeights([0.7, 0.3, 0, 0])
  }
  const addExcited = () => {
    setRawWeights([0.2, 0.2, 0.35, 0.25])
  }

  return (
    <section id="fspin-variational" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '07 · 变分原理与证明边界（Appendix A）' : '07 · Variational principle and proof boundary (Appendix A)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '为什么“任意混合权重都给出同一能量”不是巧合' : 'Why “any mixing weight gives the same energy” is not a coincidence'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? 'Appendix A 用约束搜索给出证明：试探系综密度矩阵 Γ̃ = Σ C_i Γ̃_i 是纯态的凸组合，它的能量是各纯态能量的加权平均，因此永远不低于最低的那个纯态能量 E₀。约束搜索对所有能产生给定 ρ̃ 的 Γ̃ 取极小，得到的 E₀ 与混合系数 {C_i} 无关——这就是系综泛函的变分原理（Eq. A6）。下面用四个任意能级的玩具模型亲手验证。'
            : 'Appendix A proves it by constrained search: a trial ensemble density matrix Γ̃ = Σ C_i Γ̃_i is a convex combination of pure states, so its energy is a weighted average of pure-state energies and can never fall below the lowest one, E₀. The constrained search minimises over all Γ̃ producing a given ρ̃; the resulting E₀ is independent of the mixing weights {C_i} — the ensemble variational principle (Eq. A6). Check it by hand on a four-level toy model below.'}
        </p>

        <div className="mt-4 rounded-2xl border border-black/8 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.02]">
          <MathFormula
            display
            tex={String.raw`\tilde{\Gamma} = \sum_{i=1}^{g} C_i \tilde{\Gamma}_i,\qquad \mathrm{Tr}(\tilde{\Gamma}\hat{H}) = \sum_i C_i E_i \ge E_0,\qquad E_0 = \min_{\tilde{\Gamma}\to\tilde{\rho}} \mathrm{Tr}\!\left(\tilde{\Gamma}(\hat{T}+\hat{V}_{ee})\right) + \int \tilde{\rho}(\mathbf{r})v(\mathbf{r})\,d\mathbf{r}`}
          />
        </div>

        {/* ---------------- Variational toy lab ---------------- */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '玩具模型：四个正交态的能量 E_i 与混合权重 C_i' : 'Toy model: energies E_i and mixing weights C_i of four orthogonal states'}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? 'E₀ 固定为 0。把态 1、2 设为简并基态（E₁ = E₂ = 0），态 3、4 是激发态。权重会自动归一化，也可手动制造不合法权重看检测结果。'
                  : 'E₀ is fixed at 0. States 1 and 2 are set as a degenerate ground pair (E₁ = E₂ = 0); states 3 and 4 are excited. Weights are auto-normalised — or make them illegal by hand and watch the detector.'}
              </p>

              <div className="mt-3 flex flex-col gap-3">
                {energies.map((e, i) => (
                  <div key={i} className="rounded-xl border border-black/8 bg-white/60 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex items-center justify-between text-[11px] font-semibold" style={{ color: COLORS[i] }}>
                      <span>{zh ? `态 ${i + 1}` : `State ${i + 1}`} · E = {e.toFixed(0)}</span>
                      <span className="font-mono-tech text-slate-700 dark:text-slate-300">C = {weights[i].toFixed(3)}</span>
                    </div>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      <RangeSlider
                        label={zh ? `权重 C${i + 1}` : `Weight C${i + 1}`}
                        value={rawWeights[i]}
                        onChange={(v) => setRawWeights((prev) => prev.map((x, j) => (j === i ? v : x)))}
                        min={0}
                        max={1}
                        step={0.01}
                        size="sm"
                        color={COLORS[i]}
                      />
                      {i > 0 && (
                        <RangeSlider
                          label={zh ? `激发能 E${i + 1}` : `Excitation energy E${i + 1}`}
                          value={gaps[i]}
                          onChange={(v) => setGaps((prev) => prev.map((x, j) => (j === i ? v : x)))}
                          min={0}
                          max={70}
                          step={1}
                          size="sm"
                          color="#64748b"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={reset} className="cursor-pointer rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300">
                  {zh ? '重置' : 'Reset'}
                </button>
                <button type="button" onClick={pureGround} className="cursor-pointer rounded-full border border-emerald-600/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300">
                  {zh ? '只混简并基态（饱和下界）' : 'Only degenerate ground states (saturates bound)'}
                </button>
                <button type="button" onClick={addExcited} className="cursor-pointer rounded-full border border-rose-600/40 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-500/20 dark:text-rose-300">
                  {zh ? '混入激发态' : 'Mix in excited states'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">{zh ? '能级与系综能量' : 'Levels and ensemble energy'}</h3>
              <div className="mt-2">
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Ensemble energy chart">
                  <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} className="fill-white/60 dark:fill-white/[0.03]" />
                  {[0, 20, 40, 60].filter((t) => t <= yMax).map((t) => (
                    <g key={t}>
                      <line x1={pad.l} x2={W - pad.r} y1={sy(t)} y2={sy(t)} className="stroke-slate-300/70 dark:stroke-white/10" strokeWidth={0.7} />
                      <text x={pad.l - 5} y={sy(t) + 3.5} textAnchor="end" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
                        {t}
                      </text>
                    </g>
                  ))}
                  <line x1={pad.l} x2={pad.l} y1={pad.t} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
                  <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1} />
                  {/* E0 line */}
                  <line x1={pad.l} x2={W - pad.r} y1={sy(eMin)} y2={sy(eMin)} className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth={1.4} strokeDasharray="5 3" />
                  <text x={W - pad.r - 4} y={sy(eMin) - 4} textAnchor="end" fontSize={9.5} className="fill-emerald-700 dark:fill-emerald-400">
                    E₀ = {eMin.toFixed(0)}
                  </text>
                  {/* state levels */}
                  {energies.map((e, i) => (
                    <g key={i}>
                      <rect x={sx(i) - barW / 2} y={sy(e)} width={barW} height={H - pad.b - sy(e)} fill={COLORS[i]} opacity={0.18 + 0.7 * weights[i]} rx={2} />
                      <line x1={sx(i) - barW / 2 - 4} x2={sx(i) + barW / 2 + 4} y1={sy(e)} y2={sy(e)} stroke={COLORS[i]} strokeWidth={2.5} />
                      <text x={sx(i)} y={sy(e) - 5} textAnchor="middle" fontSize={9.5} className="fill-slate-700 dark:fill-slate-300">
                        E{i + 1}={e.toFixed(0)}
                      </text>
                      <text x={sx(i)} y={H - pad.b + 13} textAnchor="middle" fontSize={9.5} className="fill-slate-600 dark:fill-slate-400">
                        C={weights[i].toFixed(2)}
                      </text>
                    </g>
                  ))}
                  {/* ensemble energy marker */}
                  <line x1={pad.l} x2={W - pad.r} y1={sy(check.energy)} y2={sy(check.energy)} className="stroke-rose-600 dark:stroke-rose-400" strokeWidth={1.6} />
                  <text x={pad.l + 6} y={sy(check.energy) - 4} fontSize={9.5} className="fill-rose-700 dark:fill-rose-400">
                    Tr(Γ̃Ĥ) = {check.energy.toFixed(2)}
                  </text>
                  <text x={pad.l + (W - pad.l - pad.r) / 2} y={H - 4} textAnchor="middle" fontSize={10} className="fill-slate-600 dark:fill-slate-400">
                    {zh ? '正交态 i（柱高 ∝ 权重 C_i）' : 'Orthogonal states i (bar height ∝ weight C_i)'}
                  </text>
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">Tr(Γ̃Ĥ)</div>
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">{check.energy.toFixed(3)}</div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">{zh ? '超出 E₀ 的间隙' : 'Gap above E₀'}</div>
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">{check.gap.toFixed(3)}</div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">{zh ? '激发态总权重' : 'Excited-state weight'}</div>
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">{(check.excitedWeight * 100).toFixed(1)}%</div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="text-[11px] text-slate-600 dark:text-slate-400">{zh ? '权重合法？' : 'Weights valid?'}</div>
                <div className={`font-mono-tech text-lg font-semibold ${check.weightsValid ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                  {check.weightsValid ? '✓ 0≤C≤1, Σ=1' : '✗'}
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border p-4 text-xs leading-relaxed ${check.isGround ? 'border-emerald-600/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300' : 'border-rose-600/30 bg-rose-500/10 text-rose-800 dark:text-rose-300'}`}>
              {check.isGround ? (
                <p>
                  {zh
                    ? `✓ 变分下界饱和：Tr(Γ̃Ĥ) = E₀ = ${check.e0.toFixed(1)}。只有当所有带正权重的态都是简并基态时才成立——这正是 YZA 定理的适用场景：简并基态的任意系综都给出同一个精确能量，与 {C_i} 无关。`
                    : `✓ Variational bound saturated: Tr(Γ̃Ĥ) = E₀ = ${check.e0.toFixed(1)}. This holds only when every state carrying positive weight is a degenerate ground state — exactly the YZA setting: any ensemble of degenerate ground states returns the same exact energy, independent of {C_i}.`}
                </p>
              ) : (
                <p>
                  {zh
                    ? `✗ 高于基态 ${check.gap.toFixed(2)}：${(check.excitedWeight * 100).toFixed(0)}% 的权重落在激发态上。试探系综永远不会低于 E₀（gap ≥ 0），所以约束搜索的极小值只能是 E₀；混合权重改变的是试探能量本身，而不是极小值。这就是 Appendix A 的 Eq. (A6)：E₀ 与 {C_i} 无关。`
                    : `✗ Above the ground state by ${check.gap.toFixed(2)}: ${(check.excitedWeight * 100).toFixed(0)}% of the weight sits on excited states. A trial ensemble never dips below E₀ (gap ≥ 0), so the constrained-search minimum can only be E₀; the mixing weights change the trial energy itself, not the minimum. That is Eq. (A6): E₀ is independent of {C_i}.`}
                </p>
              )}
              {!rawCheck.weightsValid && (
                <p className="mt-1 font-semibold">
                  {zh
                    ? `检测到未归一化权重（Σ = ${sum.toFixed(2)}）：上表用的是归一化后的 C_i，原始输入在数学上不是合法系综。`
                    : `Un-normalised weights detected (Σ = ${sum.toFixed(2)}): the table uses the renormalised C_i; the raw input is not a legal ensemble.`}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ---------------- Pillars ---------------- */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {VARIATIONAL_PILLARS.map((p) => (
            <div key={p.tag} className="rounded-2xl border border-black/8 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <span className="inline-flex rounded-full border border-black/10 bg-white/70 px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-slate-700 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200">
                {p.tag}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-slate-950 dark:text-white">{p.title[lang]}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">{p.body[lang]}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  )
}
