import { Play, RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  batchAgreement,
  MISCANTHUS_TARGETS,
  runPopulationRL,
  type MiscanthusTargets,
} from '../engine/populationRL'

type ToggleKey = 'composition' | 'linkages' | 'mass' | 'branching'

function cloneTargets(src: MiscanthusTargets): MiscanthusTargets {
  return {
    monomer: { ...src.monomer },
    linkages: { ...src.linkages },
    mn: { ...src.mn },
    mw: { ...src.mw },
    branching: { ...src.branching },
  }
}

function applyToggles(base: MiscanthusTargets, on: Record<ToggleKey, boolean>): MiscanthusTargets {
  const t = cloneTargets(base)
  t.monomer.H.enabled = on.composition
  t.monomer.S.enabled = on.composition
  t.monomer.G.enabled = on.composition
  t.linkages.bO4.enabled = on.linkages
  t.linkages.b5.enabled = on.linkages
  t.linkages.bb.enabled = on.linkages
  t.mn.enabled = on.mass
  t.mw.enabled = on.mass
  t.branching.enabled = on.branching
  return t
}

interface MiniChartProps {
  data: number[]
  target: number
  tolerance: number
  color: string
  label: string
  unit?: string
  height?: number
  digits?: number
}

function MiniChart({ data, target, tolerance, color, label, unit = '', height = 86, digits = 1 }: MiniChartProps) {
  const w = 240
  const h = height
  const pad = 4
  const values = [...data, target - tolerance, target + tolerance]
  const lo = Math.min(...values)
  const hi = Math.max(...values)
  const span = hi - lo || 1
  const y = (v: number) => pad + (1 - (v - lo) / span) * (h - 2 * pad)
  const x = (i: number) => pad + (i / Math.max(1, data.length - 1)) * (w - 2 * pad)
  const path = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const last = data[data.length - 1]
  return (
    <div className="rounded-xl border border-black/8 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{label}</span>
        <span className="font-mono-tech text-[11px] font-semibold text-slate-950 dark:text-white">
          {last.toFixed(digits)}
          {unit}
          <span className="ml-1 font-normal text-slate-500 dark:text-slate-400">
            / {target.toFixed(digits)}
            {unit}
          </span>
        </span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label={label}>
        {/* tolerance band */}
        <rect
          x={0}
          y={Math.min(y(target + tolerance), y(target - tolerance))}
          width={w}
          height={Math.max(1, Math.abs(y(target - tolerance) - y(target + tolerance)))}
          className="fill-emerald-500/15"
        />
        <line x1={0} x2={w} y1={y(target)} y2={y(target)} stroke="currentColor" strokeWidth={0.8} strokeDasharray="3 3" className="text-slate-500/70" />
        <path d={path} fill="none" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={x(data.length - 1)} cy={y(last)} r={2.6} fill={color} />
      </svg>
    </div>
  )
}

export function PopulationRewardLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [learningRate, setLearningRate] = useState(0.06)
  const [steps, setSteps] = useState(60)
  const [batchSize, setBatchSize] = useState(400)
  const [seed, setSeed] = useState(7)
  const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
    composition: true,
    linkages: true,
    mass: true,
    branching: true,
  })

  const targets = useMemo(() => applyToggles(MISCANTHUS_TARGETS, toggles), [toggles])
  const result = useMemo(
    () => runPopulationRL({ steps, batchSize, learningRate, seed, targets }),
    [steps, batchSize, learningRate, seed, targets],
  )
  const traj = result.trajectory
  const first = traj[0]
  const last = traj[traj.length - 1]
  const convergedStep = traj.findIndex((p) => p.converged)
  const agreement = batchAgreement(result.finalBreakdown.stats, MISCANTHUS_TARGETS)
  const rewards = result.finalBreakdown.rewards

  // reward histogram (20 bins over [0, 1])
  const bins = useMemo(() => {
    const counts = new Array(20).fill(0)
    for (const r of rewards) {
      const idx = Math.min(19, Math.max(0, Math.floor(r * 20)))
      counts[idx] += 1
    }
    return counts
  }, [rewards])
  const maxBin = Math.max(1, ...bins)

  const series = (key: keyof typeof first) => traj.map((p) => p[key] as number)

  return (
    <section id="lignin-reward" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '模块 04 · 群体奖励实验室（浏览器端实时求解）' : 'Module 04 · Population Reward Lab (live in-browser solver)'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '整批测量误差 → 每个分子按“修正还是放大误差”获得有界奖励'
                : 'Measure the batch error → give each molecule a bounded reward for correcting or amplifying it'}
            </h2>
          </div>

          {/* Reward equations */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {lang === 'zh' ? '方向性贡献与 Eq. (4) 有界得分' : 'Directional contribution & Eq. (4) bounded score'}
              </div>
              <MathFormula display tex={String.raw`c_{i,k}(B) = f_{i,k}\cdot\big(t_k - p_k(B)\big)`} />
              <MathFormula display tex={String.raw`s_{i,k} = \mathrm{clip}\!\left(\frac{1}{2} + \frac{c_{i,k}(B)}{2\,\tau_k},\; 0,\; 1\right)`} />
              <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? 'f_{i,k} 是分子 i 的组分占比，p_k(B) 是整批的平均占比，t_k 是实验目标。若整批某组分不足（t_k > p_k），含该组分多的分子得到 > 0.5 的奖励；0.5 为中性。'
                  : 'f_{i,k} is molecule i’s fraction, p_k(B) the batch mean, t_k the experimental target. If the batch is short of component k (t_k > p_k), molecules rich in k earn > 0.5; 0.5 is neutral.'}
              </p>
            </div>
            <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {lang === 'zh' ? 'Eq. (5) 加权汇总 · 分子量三组与支化' : 'Eq. (5) aggregation · MW groups & branching'}
              </div>
              <MathFormula display tex={String.raw`R_i = \frac{\sum_k \alpha_k\, s_{i,k}}{\sum_k \alpha_k} \in [0,1]`} />
              <MathFormula display tex={String.raw`c_{i,M}(B) = \mathrm{sgn}(T_g - \bar m_g)\,(m_i - \bar m_g),\quad c_{i,b}(B)=\mathrm{sgn}(\bar b - b_t)(b_i-\bar b)`} />
              <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '分子量：按质量排序后固定比例分为轻 51.3 % / 中 28.7 % / 重 20 % 三组（芒草参照 389 / 1,240 / 3,425 Da），每组各自朝参照值校正，于是同时控制 Mn 与 Mw。'
                  : 'Molar mass: after ranking, fixed proportions 51.3 % light / 28.7 % intermediate / 20 % heavy (Miscanthus references 389 / 1,240 / 3,425 Da), each group corrected toward its reference — controlling Mn and Mw at once.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Controls */}
            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-4 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '实验参数' : 'Lab parameters'}
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? '学习率' : 'Learning rate'}</span>
                  <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{learningRate.toFixed(2)}</span>
                </div>
                <RangeSlider
                  aria-label="Learning rate"
                  label=""
                  showValue={false}
                  size="sm"
                  theme={isDark ? 'dark' : 'light'}
                  color="#1d4ed8"
                  min={0.01}
                  max={0.12}
                  step={0.01}
                  value={learningRate}
                  onChange={setLearningRate}
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? '强化学习步数' : 'RL steps'}</span>
                  <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{steps}</span>
                </div>
                <RangeSlider
                  aria-label="RL steps"
                  label=""
                  showValue={false}
                  size="sm"
                  theme={isDark ? 'dark' : 'light'}
                  color="#334155"
                  min={10}
                  max={120}
                  step={5}
                  value={steps}
                  onChange={setSteps}
                />
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? '每步群体规模' : 'Population per step'}</span>
                  <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{batchSize}</span>
                </div>
                <RangeSlider
                  aria-label="Population size per step"
                  label=""
                  showValue={false}
                  size="sm"
                  theme={isDark ? 'dark' : 'light'}
                  color="#0f766e"
                  min={100}
                  max={800}
                  step={50}
                  value={batchSize}
                  onChange={setBatchSize}
                />
              </div>

              <div className="space-y-2 border-t border-black/8 pt-3 dark:border-white/10">
                <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {lang === 'zh' ? '启用的描述符组' : 'Enabled descriptor groups'}
                </div>
                {(
                  [
                    { key: 'composition' as ToggleKey, label: { zh: 'H / S / G 组成', en: 'H / S / G composition' } },
                    { key: 'linkages' as ToggleKey, label: { zh: 'β-O-4 / β-5 / β-β 键型', en: 'β-O-4 / β-5 / β-β linkages' } },
                    { key: 'mass' as ToggleKey, label: { zh: 'Mn / Mw 分子量三组', en: 'Mn / Mw mass groups' } },
                    { key: 'branching' as ToggleKey, label: { zh: '支化系数', en: 'Branching coefficient' } },
                  ] as const
                ).map((t) => (
                  <Switch
                    key={t.key}
                    size="sm"
                    theme={isDark ? 'dark' : 'light'}
                    color="#1d4ed8"
                    checked={toggles[t.key]}
                    onChange={(v) => setToggles((prev) => ({ ...prev, [t.key]: v }))}
                    label={t.label[lang]}
                  />
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <GlassButton size="sm" icon={<Play />} iconPosition="start" onClick={() => setSeed((s) => s + 1)}>
                  {lang === 'zh' ? '换一个随机种子' : 'New random seed'}
                </GlassButton>
                <GlassButton
                  size="sm"
                  icon={<RotateCcw />}
                  iconPosition="start"
                  onClick={() => {
                    setLearningRate(0.06)
                    setSteps(60)
                    setBatchSize(400)
                    setSeed(7)
                    setToggles({ composition: true, linkages: true, mass: true, branching: true })
                  }}
                >
                  {lang === 'zh' ? '重置' : 'Reset'}
                </GlassButton>
              </div>

              <div className="rounded-xl border border-black/8 bg-black/[0.035] p-3 font-mono-tech text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                <div>
                  seed: <span className="font-semibold text-slate-950 dark:text-white">{seed}</span> ·{' '}
                  {lang === 'zh' ? '平均奖励' : 'mean reward'}:{' '}
                  <span className="font-semibold text-slate-950 dark:text-white">{last.meanReward.toFixed(3)}</span>
                </div>
                <div>
                  {lang === 'zh' ? '收敛步' : 'converged at step'}:{' '}
                  <span className="font-semibold text-slate-950 dark:text-white">
                    {convergedStep >= 0 ? convergedStep : lang === 'zh' ? '未收敛' : 'not yet'}
                  </span>
                </div>
              </div>
            </div>

            {/* Charts */}
            <div className="flex flex-col gap-4 lg:col-span-8">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <MiniChart
                  data={series('H')}
                  target={MISCANTHUS_TARGETS.monomer.H.value}
                  tolerance={MISCANTHUS_TARGETS.monomer.H.tolerance}
                  color="#1d4ed8"
                  label={lang === 'zh' ? 'H 比例（对羟基苯基）' : 'H fraction'}
                  digits={3}
                />
                <MiniChart
                  data={series('S')}
                  target={MISCANTHUS_TARGETS.monomer.S.value}
                  tolerance={MISCANTHUS_TARGETS.monomer.S.tolerance}
                  color="#0f766e"
                  label={lang === 'zh' ? 'S 比例（紫丁香基）' : 'S fraction'}
                  digits={3}
                />
                <MiniChart
                  data={series('bO4')}
                  target={MISCANTHUS_TARGETS.linkages.bO4.value}
                  tolerance={MISCANTHUS_TARGETS.linkages.bO4.tolerance}
                  color="#7c3aed"
                  label={lang === 'zh' ? 'β-O-4 键比例' : 'β-O-4 fraction'}
                  digits={3}
                />
                <MiniChart
                  data={series('b5')}
                  target={MISCANTHUS_TARGETS.linkages.b5.value}
                  tolerance={MISCANTHUS_TARGETS.linkages.b5.tolerance}
                  color="#b45309"
                  label={lang === 'zh' ? 'β-5 键比例' : 'β-5 fraction'}
                  digits={3}
                />
                <MiniChart
                  data={series('mn')}
                  target={MISCANTHUS_TARGETS.mn.value}
                  tolerance={MISCANTHUS_TARGETS.mn.tolerance}
                  color="#0369a1"
                  label="Mn"
                  unit=" Da"
                  digits={0}
                />
                <MiniChart
                  data={series('mw')}
                  target={MISCANTHUS_TARGETS.mw.value}
                  tolerance={MISCANTHUS_TARGETS.mw.tolerance}
                  color="#be123c"
                  label="Mw"
                  unit=" Da"
                  digits={0}
                />
                <MiniChart
                  data={series('pdi')}
                  target={MISCANTHUS_TARGETS.mw.value / MISCANTHUS_TARGETS.mn.value}
                  tolerance={0.35}
                  color="#4f46e5"
                  label="PDI (Mw / Mn)"
                  digits={2}
                />
                <MiniChart
                  data={series('branching')}
                  target={MISCANTHUS_TARGETS.branching.value}
                  tolerance={MISCANTHUS_TARGETS.branching.tolerance}
                  color="#475569"
                  label={lang === 'zh' ? '平均支化系数' : 'Mean branching'}
                  digits={3}
                />
              </div>

              {/* Reward histogram */}
              <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {lang === 'zh' ? '最后一步中每个分子的 Eq. (5) 奖励分布（0.5 = 中性）' : 'Eq. (5) reward distribution across molecules in the final step (0.5 = neutral)'}
                  </span>
                  <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                    n = {rewards.length}
                  </span>
                </div>
                <div className="flex h-24 items-end gap-[3px]">
                  {bins.map((c, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t-sm ${i < 10 ? 'bg-rose-500/70' : 'bg-blue-600/75'}`}
                      style={{ height: `${(c / maxBin) * 100}%` }}
                      title={`R ∈ [${(i * 0.05).toFixed(2)}, ${((i + 1) * 0.05).toFixed(2)}): ${c}`}
                    />
                  ))}
                </div>
                <div className="mt-1 flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                  <span>0</span>
                  <span>0.5</span>
                  <span>1</span>
                </div>
              </div>

              {/* Final state vs targets */}
              <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/55 dark:border-white/10 dark:bg-slate-950/35">
                <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-black/10 bg-black/[0.03] font-mono-tech text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                      <th className="px-4 py-2.5">{lang === 'zh' ? '描述符' : 'Descriptor'}</th>
                      <th className="px-3 py-2.5 text-right">{lang === 'zh' ? '先验起点' : 'Prior (step 0)'}</th>
                      <th className="px-3 py-2.5 text-right">{lang === 'zh' ? '最终种群' : 'Final population'}</th>
                      <th className="px-3 py-2.5 text-right">{lang === 'zh' ? '目标' : 'Target'}</th>
                      <th className="px-3 py-2.5 text-right">{lang === 'zh' ? 'Fig. 5 一致度' : 'Fig. 5 agreement'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5 dark:divide-white/5">
                    {(
                      [
                        { label: { zh: 'H / S / G 组成', en: 'H / S / G composition' }, f: first.H, l: last.H, t: 0.04, a: agreement.monomer, pct: true },
                        { label: { zh: 'β-O-4 键比例', en: 'β-O-4 fraction' }, f: first.bO4, l: last.bO4, t: 0.68, a: agreement.linkage, pct: true },
                        { label: { zh: 'Mn', en: 'Mn' }, f: first.mn, l: last.mn, t: 1240, a: agreement.mn, pct: false },
                        { label: { zh: 'Mw', en: 'Mw' }, f: first.mw, l: last.mw, t: 2310, a: agreement.mw, pct: false },
                        { label: { zh: '支化系数', en: 'Branching' }, f: first.branching, l: last.branching, t: 0, a: agreement.branching, pct: false },
                      ] as Array<{ label: Record<Lang, string>; f: number; l: number; t: number; a: number; pct: boolean }>
                    ).map((row, i) => (
                      <tr key={i} className="text-slate-700 dark:text-slate-300">
                        <td className="px-4 py-2 font-medium text-slate-950 dark:text-white">{row.label[lang]}</td>
                        <td className="px-3 py-2 text-right font-mono-tech">
                          {row.f.toFixed(row.pct ? 3 : 0)}
                          {row.pct ? ' %' : ''}
                        </td>
                        <td className="px-3 py-2 text-right font-mono-tech font-semibold text-blue-800 dark:text-blue-300">
                          {row.l.toFixed(row.pct ? 3 : 0)}
                          {row.pct ? ' %' : ''}
                        </td>
                        <td className="px-3 py-2 text-right font-mono-tech">
                          {row.t.toFixed(row.pct ? 3 : 0)}
                          {row.pct ? ' %' : ''}
                        </td>
                        <td className="px-3 py-2 text-right font-mono-tech">{row.a.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-amber-600/25 bg-amber-500/[0.08] p-3 text-[11px] leading-relaxed text-amber-900 dark:border-amber-400/25 dark:text-amber-200">
            <span className="font-mono-tech font-semibold">NOTE</span>
            <span>
              {lang === 'zh'
                ? '本实验室用参数化种群替代物（log-normal 分子量 + Dirichlet 组成/键型）在浏览器中实时演示 Eq. (4)–(5) 的奖励机制；它不是论文的 LSTM 模型。论文的真实结果是 20 次采样 × 1,000 分子：H 8.1±0.1 %、S 46.5±0.8 %、G 45.4±0.9 %、β-O-4 71.0±0.8 %、β-5 16.1±1.0 %、β-β 12.7±0.3 %、Mn 1,265±45 Da、Mw 2,268±72 Da。'
                : 'This lab uses a parametric population surrogate (log-normal molar mass + Dirichlet composition/linkages) to demonstrate the Eq. (4)–(5) reward mechanism live; it is not the paper’s LSTM. The paper’s actual result is 20 runs × 1,000 molecules: H 8.1±0.1 %, S 46.5±0.8 %, G 45.4±0.9 %, β-O-4 71.0±0.8 %, β-5 16.1±1.0 %, β-β 12.7±0.3 %, Mn 1,265±45 Da, Mw 2,268±72 Da.'}
            </span>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
