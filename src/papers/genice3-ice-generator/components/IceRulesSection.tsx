import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { ICE_RULES } from '../data/geniceData'
import {
  CALORIMETRIC_ENTROPY,
  GAS_CONSTANT_R,
  PAPER_PAULING_ENTROPY,
  paulingEntropyPerMole,
  paulingLog10Microstates,
  paulingRelativeGap,
  residualEntropyPerMoleculeInKb,
} from '../engine/geniceEngine'

const BOND_ANGLES = [-90, 30, 150, 270] as const
const BOND_LENGTHS = [64, 62, 62, 60] as const
const CX = 120
const CY = 120

function bondEnd(i: number): { x: number; y: number } {
  const rad = (BOND_ANGLES[i] * Math.PI) / 180
  const len = BOND_LENGTHS[i]
  return { x: CX + Math.cos(rad) * len, y: CY + Math.sin(rad) * len }
}

/** The 6 of 16 bit patterns with exactly two H atoms: indices 3, 5, 6, 9, 10, 12. */
const VALID_MASKS = [3, 5, 6, 9, 10, 12]

export function IceRulesSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [hMask, setHMask] = useState<boolean[]>([true, true, false, false])
  const [nMolecules, setNMolecules] = useState(16)

  const hCount = hMask.filter(Boolean).length
  const maskIndex = hMask.reduce((acc, on, i) => (on ? acc | (1 << i) : acc), 0)
  const valid = hCount === 2

  const pauling = paulingEntropyPerMole()
  const log10W = useMemo(() => paulingLog10Microstates(nMolecules), [nMolecules])
  const sPerKb = useMemo(() => residualEntropyPerMoleculeInKb() * nMolecules, [nMolecules])

  const status =
    hCount === 2
      ? {
          tone: 'text-emerald-700 dark:text-emerald-300',
          zh: '恰好 2 个 H → 合法水分子（冰规则 1 满足）',
          en: 'Exactly 2 H → a valid water molecule (ice rule 1 satisfied)',
        }
      : hCount === 3
        ? {
            tone: 'text-amber-700 dark:text-amber-300',
            zh: '3 个 H → 类水合氢离子（多出 1 个供体，+1 失衡）',
            en: '3 H → hydronium-like (one extra donor, +1 imbalance)',
          }
        : hCount === 1
          ? {
              tone: 'text-sky-700 dark:text-sky-300',
              zh: '1 个 H → 类氢氧根离子（少 1 个供体，−1 失衡）',
              en: '1 H → hydroxide-like (one donor short, −1 imbalance)',
            }
          : {
              tone: 'text-rose-700 dark:text-rose-300',
              zh: `${hCount} 个 H → 极端失衡，连“水分子”都不是`,
              en: `${hCount} H → extreme imbalance, not even a water molecule`,
            }

  return (
    <section id="genice3-rules" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '01 · 问题的起点' : '01 · Where the problem starts'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '冰规则、Pauling 的 3.37，以及为什么必须写生成器' : 'The ice rules, Pauling’s 3.37, and why a generator is needed'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '在冰 Ih 中，氧原子固定在晶格位点上，氢原子的位置却不唯一。Bernal 与 Fowler（1933）把它写成两条规则；Pauling（1935）假设所有满足规则的构型等权，估出残余熵；Giauque 与 Stout（1936）的量热值与之惊人地吻合。冰 XI 的氧排列和冰 Ih 完全相同，只是氢的位置被严格定死——这就是“氢无序相”与“氢有序相”的差别。'
            : 'In ice Ih the oxygens sit on lattice sites while the hydrogens do not have unique positions. Bernal and Fowler (1933) captured this in two rules; Pauling (1935) assumed all rule-obeying configurations carry equal weight and estimated the residual entropy; the calorimetric value of Giauque and Stout (1936) agrees remarkably. Ice XI has the same oxygen arrangement as ice Ih, only its hydrogens are strictly ordered — the difference between hydrogen-disordered and hydrogen-ordered phases.'}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* ---------------- tetrahedral water widget ---------------- */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '冰规则 1 · 点选四条半键上带 H 的位置' : 'Ice rule 1 · toggle which of the four half-bonds carry H'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '一个氧有 4 条四面体半键（2 条共价、2 条氢键接受）。规则 1 要求“附近恰好 2 个 H”。'
                : 'An oxygen has four tetrahedral half-bonds (two covalent, two accepted). Rule 1 demands exactly two H nearby.'}
            </p>

            <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row sm:items-center">
              <svg viewBox="0 0 240 240" className="h-52 w-52 shrink-0" role="img" aria-label="tetrahedral water molecule">
                {BOND_ANGLES.map((angle, i) => {
                  const end = bondEnd(i)
                  const on = hMask[i]
                  const rad = (angle * Math.PI) / 180
                  const sx = CX + Math.cos(rad) * 22
                  const sy = CY + Math.sin(rad) * 22
                  return (
                    <g key={i}>
                      <line
                        x1={sx}
                        y1={sy}
                        x2={end.x}
                        y2={end.y}
                        stroke={on ? '#2563eb' : '#94a3b8'}
                        strokeWidth={on ? 5 : 3}
                        strokeDasharray={on ? undefined : '5 5'}
                        strokeLinecap="round"
                      />
                      {/* generous hit area */}
                      <line
                        x1={CX}
                        y1={CY}
                        x2={end.x}
                        y2={end.y}
                        stroke="transparent"
                        strokeWidth={22}
                        className="cursor-pointer"
                        onClick={() => setHMask((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                      />
                      <circle
                        cx={end.x}
                        cy={end.y}
                        r={11}
                        fill={on ? '#2563eb' : 'transparent'}
                        stroke={on ? '#1d4ed8' : '#94a3b8'}
                        strokeWidth={on ? 2 : 1.6}
                        strokeDasharray={on ? undefined : '4 3'}
                        className="cursor-pointer"
                        onClick={() => setHMask((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                      />
                      <text
                        x={end.x}
                        y={end.y + 3.5}
                        textAnchor="middle"
                        fontSize={10.5}
                        fontWeight={700}
                        fill={on ? '#ffffff' : '#64748b'}
                        className="pointer-events-none select-none"
                      >
                        {on ? 'H' : '·'}
                      </text>
                    </g>
                  )
                })}
                <circle cx={CX} cy={CY} r={19} fill="#e2e8f0" stroke="#475569" strokeWidth={2} className="dark:fill-slate-700" />
                <text x={CX} y={CY + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill="currentColor" className="pointer-events-none fill-slate-900 select-none dark:fill-white">
                  O
                </text>
              </svg>

              <div className="flex flex-1 flex-col gap-2">
                <div className={`text-sm font-semibold ${status.tone}`}>{zh ? status.zh : status.en}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {zh ? '当前选中：' : 'Current pattern: '}
                  <span className="font-mono-tech">
                    {(maskIndex + 16).toString(2).slice(1)}₂ = {maskIndex}
                  </span>
                </div>
                <div className="mt-1">
                  <div className="flex flex-wrap gap-1">
                    {Array.from({ length: 16 }, (_, m) => {
                      const ok = VALID_MASKS.includes(m)
                      const active = m === maskIndex
                      return (
                        <button
                          key={m}
                          type="button"
                          title={`mask ${m}${ok ? ' · valid' : ''}`}
                          onClick={() => setHMask([0, 1, 2, 3].map((i) => Boolean(m & (1 << i))))}
                          className={`size-4 rounded-[4px] border transition-transform ${
                            ok
                              ? 'border-emerald-600/60 bg-emerald-500/70'
                              : 'border-slate-400/40 bg-slate-400/20'
                          } ${active ? 'scale-125 ring-2 ring-blue-500' : ''}`}
                        />
                      )
                    })}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                    {zh
                      ? '16 种半键占据中恰有 C(4,2) = 6 种合法（绿）→ 每个水分子“合规”的概率 6/16 = 3/8。'
                      : 'Of the 16 half-bond patterns exactly C(4,2) = 6 are valid (green) → a molecule is “correct” with probability 6/16 = 3/8.'}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 border-t border-black/8 pt-2.5 text-[11.5px] leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
              {zh
                ? '规则 2（每条 O–O 键上恰好 1 个 H）在这里体现为：每条键只画一个箭头、方向由“谁供出这个 H”决定——下一节的环面方冰实验室把这两条规则一起变成“每个节点 2 进 2 出”。'
                : 'Rule 2 (exactly one H on every O–O bond) appears here as one arrow per bond whose direction says who donates the H — the torus lab in Section 03 turns both rules into “2 in / 2 out at every node”.'}
            </p>
          </div>

          {/* ---------------- Pauling entropy lab ---------------- */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'Pauling 计数实验室：W = (3/2)^N，S = R ln(3/2)' : 'Pauling counting lab: W = (3/2)^N, S = R ln(3/2)'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? '2N 条半键各有 2 种朝向 → 2²ᴺ 种排布；每个分子以 3/8 的概率“合规”，于是 W ≈ 2²ᴺ·(3/8)ᴺ = (3/2)ᴺ。拖动 N 看微观状态数如何爆炸，而每个分子的熵贡献始终是 k_B ln(3/2)。'
                : 'Each of the 2N half-bonds has two sides → 2²ᴺ arrangements; each molecule is correct with probability 3/8, so W ≈ 2²ᴺ·(3/8)ᴺ = (3/2)ᴺ. Drag N to watch the microstate count explode while the entropy per molecule stays k_B ln(3/2).'}
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                  {log10W.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? `log₁₀ W（N = ${nMolecules}）` : `log₁₀ W (N = ${nMolecules})`}
                </div>
                <div className="mt-1 font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  W ≈ 10^{log10W.toFixed(2)}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                  {sPerKb.toFixed(2)} k_B
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? 'N 个分子的 S/k_B = N ln(3/2)' : 'S/k_B for N molecules = N ln(3/2)'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                  {pauling.toFixed(4)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {zh ? '每摩尔 R ln(3/2)（J K⁻¹ mol⁻¹）' : 'Per mole R ln(3/2) (J K⁻¹ mol⁻¹)'}
                </div>
              </div>
            </div>

            <div className="mt-3">
              <RangeSlider
                label={zh ? `水分子数 N = ${nMolecules}` : `Molecules N = ${nMolecules}`}
                value={nMolecules}
                onChange={(v) => setNMolecules(Math.round(v))}
                min={1}
                max={64}
                step={1}
                size="sm"
                color="#2563eb"
              />
            </div>

            <MathFormula
              display
              tex={String.raw`W \approx 2^{2N}\left(\frac{6}{16}\right)^{N} = \left(\frac{3}{2}\right)^{N},\qquad S = k_B\ln W = N k_B \ln\frac{3}{2}`}
            />

            <div className="mt-1 rounded-xl border border-black/8 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {zh ? '与量热值对照（每摩尔）' : 'Against the calorimetric value (per mole)'}
                </span>
                <span className="font-mono-tech text-[11px] text-slate-600 dark:text-slate-400">
                  R = {GAS_CONSTANT_R.toFixed(5)} J K⁻¹ mol⁻¹
                </span>
              </div>
              <div className="mt-2 space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                    <span>{zh ? 'Pauling：R ln(3/2)' : 'Pauling: R ln(3/2)'}</span>
                    <span className="font-mono-tech">
                      {pauling.toFixed(3)}（{zh ? '原文取 ' : 'paper: '}
                      {PAPER_PAULING_ENTROPY}）
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${(pauling / CALORIMETRIC_ENTROPY) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                    <span>{zh ? '量热（Giauque & Stout 1936）' : 'Calorimetric (Giauque & Stout 1936)'}</span>
                    <span className="font-mono-tech">{CALORIMETRIC_ENTROPY.toFixed(3)}</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                    <div className="h-full rounded-full bg-emerald-600" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>
              <p className="mt-2 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                {zh
                  ? `Pauling 值比量热值低 ${(paulingRelativeGap() * 100).toFixed(2)}%（差 ${(CALORIMETRIC_ENTROPY - pauling).toFixed(4)} J K⁻¹ mol⁻¹）——论文称之为 “remarkably well”。`
                  : `The Pauling value sits ${(paulingRelativeGap() * 100).toFixed(2)}% below the calorimetric one (a gap of ${(CALORIMETRIC_ENTROPY - pauling).toFixed(4)} J K⁻¹ mol⁻¹) — “remarkably well” in the paper’s words.`}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? 'Bernal–Fowler 冰规则（1933）' : 'Bernal–Fowler ice rules (1933)'}
          </div>
          <ol className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li className="flex gap-2.5">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                1
              </span>
              <span>{ICE_RULES.rule1[lang]}</span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                2
              </span>
              <span>{ICE_RULES.rule2[lang]}</span>
            </li>
          </ol>
          <p className="mt-3 border-t border-black/8 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
            {ICE_RULES.polymorphs[lang]}
          </p>
        </GlassCard>

        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '为什么需要生成器' : 'Why a generator is needed'}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{ICE_RULES.why[lang]}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl border border-black/8 bg-white/55 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-semibold text-slate-900 dark:text-white">Ih → XI</div>
              <div className="mt-0.5 text-slate-600 dark:text-slate-400">
                {zh ? '同一套氧骨架：氢无序 → 氢有序' : 'Same oxygen scaffold: H-disordered → H-ordered'}
              </div>
            </div>
            <div className="rounded-xl border border-black/8 bg-white/55 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="font-semibold text-slate-900 dark:text-white">{zh ? '20+ 种冰相' : '20+ ice polymorphs'}</div>
              <div className="mt-0.5 text-slate-600 dark:text-slate-400">
                {zh ? '约一半为氢无序相' : 'about half hydrogen-disordered'}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
