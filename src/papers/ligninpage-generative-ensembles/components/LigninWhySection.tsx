import { AlertTriangle, Scale, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { createRng, molecularWeightStats } from '../engine/ligninEngine'

type Mode = 'molecule' | 'population'

/** Monte-Carlo illustration: what a per-molecule target does to the ensemble spread. */
function simulateDispersity(seed: number, sigma: number, targetMn: number, perMolecule: boolean) {
  const rng = createRng(seed)
  const n = 400
  const weights: number[] = []
  for (let i = 0; i < n; i++) {
    let u = 0
    let v = 0
    while (u === 0) u = rng()
    while (v === 0) v = rng()
    const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
    const native = targetMn * Math.exp(sigma * z - 0.5 * sigma * sigma)
    // A molecule-level reward pushes each chain toward the target Mn; with a tight
    // residual tolerance the ensemble collapses around the target.
    weights.push(perMolecule ? targetMn + (native - targetMn) * 0.04 : native)
  }
  return molecularWeightStats(weights)
}

export function LigninWhySection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [sigma, setSigma] = useState(0.55)
  const [perMolecule, setPerMolecule] = useState(false)

  const stats = useMemo(
    () => simulateDispersity(17, sigma, 1240, perMolecule),
    [sigma, perMolecule],
  )
  const natural = useMemo(() => simulateDispersity(17, sigma, 1240, false), [sigma])

  const failures: Array<{
    icon: string
    title: Record<Lang, string>
    body: Record<Lang, string>
    evidence: Record<Lang, string>
  }> = [
    {
      icon: '∂',
      title: { zh: '群体量对孤立分子无定义', en: 'Population quantities are undefined for one molecule' },
      body: {
        zh: 'PDI = Mw / Mn 只有在“一批分子”上才有意义；键型频率、H/G/S 组成与平均支化同样是整批统计量。给单条 SMILES 打一个标量分，无法表达“这条链应该偏轻还是偏重”。',
        en: 'PDI = Mw / Mn only exists for a batch; linkage frequencies, H/G/S composition and mean branching are ensemble statistics too. A scalar score on a single SMILES cannot express whether that chain should be light or heavy.',
      },
      evidence: { zh: 'Eq. (1)–(3) 全部对 N 个分子求和', en: 'Eqs. (1)–(3) all sum over N molecules' },
    },
    {
      icon: '↯',
      title: { zh: '逐链拉向目标 Mn 会把分散度压塌', en: 'Pulling every chain to target Mn collapses dispersity' },
      body: {
        zh: '如果奖励要求每条链都接近 1,240 Da，模型就学会只生成一种长度的链：PDI 从群体感知的 1.72 塌缩到 1.01（几乎单分散），分子量分布变窄，不再是真实木质素。',
        en: 'If the reward asks every chain to sit near 1,240 Da, the model learns to emit one chain length: PDI collapses from 1.72 (population-aware) to 1.01 (nearly monodisperse), and the molecular-weight distribution is no longer a real lignin.',
      },
      evidence: { zh: '论文对比：分子中心 RL PDI 1.01 vs LigninPAGE 1.72', en: 'Paper comparison: molecule-centered RL PDI 1.01 vs LigninPAGE 1.72' },
    },
    {
      icon: '⧉',
      title: { zh: '筛选 / 重加权也救不了', en: 'Selection and reweighting fail too' },
      body: {
        zh: '从先验里大量采样、只保留“最接近目标”的分子（拒绝采样 / 重加权），唯一比例跌到约 13 %（目标实验 50 %），因为被保留的都是同一批高概率结构。',
        en: 'Sampling many candidates from the prior and keeping the closest to target (rejection / reweighting) drops uniqueness to ~13 % against a 50 % experimental target, because the survivors are the same high-probability structures.',
      },
      evidence: { zh: '论文报告：筛选法唯一性 13 % vs 目标 50 %', en: 'Reported: selection uniqueness 13 % vs 50 % target' },
    },
  ]

  return (
    <section id="lignin-why" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '模块 02 · 为什么“逐分子打分”行不通' : 'Module 02 · Why Molecule-Level Scoring Fails'}
            </div>
            <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '木质素的实验目标是一组群体统计量，而不是某一条链的性质'
                : 'Lignin Targets Are Ensemble Statistics, Not Properties of One Chain'}
            </h2>
            <p className="max-w-4xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {lang === 'zh'
                ? '一条木质素链本身没有“Mn = 1,240 Da”或“PDI = 1.86”这样的属性——这些量只有在把 N 条链放在一起时才出现。常规分子生成 RL 为每条序列打一个标量奖励，这迫使模型把群体目标误当成单分子目标。'
                : 'No single lignin chain has “Mn = 1,240 Da” or “PDI = 1.86”; these numbers only exist when N chains are pooled. Conventional molecule-level RL gives each sequence a scalar reward, which forces the model to mistake ensemble targets for single-molecule targets.'}
            </p>
          </div>

          {/* Equations 1-3 */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="mb-1 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {lang === 'zh' ? '论文 Eq. (1)–(3) · 分子量分布的前两阶矩' : 'Paper Eqs. (1)–(3) · First two moments of the molar-mass distribution'}
            </div>
            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-3">
              <MathFormula display tex={String.raw`M_n = \frac{1}{N}\sum_{i=1}^{N} M_i`} />
              <MathFormula display tex={String.raw`M_w = \frac{\sum_{i=1}^{N} M_i^2}{\sum_{i=1}^{N} M_i}`} />
              <MathFormula display tex={String.raw`\mathrm{PDI} = \frac{M_w}{M_n} = 1 + \frac{\mathrm{Var}(M)}{\bar{M}^2}`} />
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '右侧的 PDI 恒等式说明：PDI 只取决于分子量分布的相对方差。要让 PDI 大（宽分布），就必须允许一部分链远轻于或远重于平均值——这正是逐链拉向目标 Mn 会破坏的东西。'
                : 'The PDI identity on the right shows dispersity depends only on the relative variance of the molar-mass distribution. A large PDI requires some chains to be far lighter or heavier than the mean — exactly what per-chain pulling toward target Mn destroys.'}
            </p>
          </div>

          {/* Interactive dispersity collapse */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {lang === 'zh' ? '交互演示：逐分子打分如何压塌 PDI' : 'Interactive: how per-molecule scoring collapses PDI'}
              </h3>
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300">
                    {lang === 'zh' ? '先验链长离散度 σ (log 分子量)' : 'Prior chain-length spread σ (log molar mass)'}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{sigma.toFixed(2)}</span>
                </div>
                <RangeSlider
                  aria-label="Prior chain-length spread sigma"
                  label=""
                  showValue={false}
                  size="sm"
                  theme={isDark ? 'dark' : 'light'}
                  color="#1d4ed8"
                  min={0.15}
                  max={0.9}
                  step={0.05}
                  value={sigma}
                  onChange={setSigma}
                />
              </div>

              <div className="flex flex-col gap-2">
                {(
                  [
                    { id: 'population' as Mode, label: { zh: '群体感知（保留宽分布）', en: 'Population-aware (keep the spread)' } },
                    { id: 'molecule' as Mode, label: { zh: '逐分子打分（每条链拉向目标 Mn）', en: 'Per-molecule (pull every chain to target Mn)' } },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPerMolecule(opt.id === 'molecule')}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      (opt.id === 'molecule') === perMolecule
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-black/10 bg-white/60 text-slate-700 hover:bg-black/[0.04] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.07]'
                    }`}
                  >
                    {opt.id === 'molecule' ? <X className="size-3.5" /> : <Scale className="size-3.5" />}
                    {opt.label[lang]}
                  </button>
                ))}
              </div>

              <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                {lang === 'zh'
                  ? '示意性蒙特卡洛（400 条链、目标 Mn = 1,240 Da）：逐分子模式下每条链被拉向目标值，只保留 4 % 的原始离散度。'
                  : 'Illustrative Monte Carlo (400 chains, target Mn = 1,240 Da): per-molecule mode pulls each chain toward the target, retaining only 4 % of its native spread.'}
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Mn', value: stats.mn.toFixed(0), unit: 'Da', compare: natural.mn.toFixed(0) },
                  { label: 'Mw', value: stats.mw.toFixed(0), unit: 'Da', compare: natural.mw.toFixed(0) },
                  { label: 'PDI', value: stats.pdi.toFixed(2), unit: '', compare: natural.pdi.toFixed(2) },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">{m.label}</div>
                    <div
                      className={`font-mono-tech text-xl font-semibold ${
                        perMolecule ? 'text-rose-700 dark:text-rose-400' : 'text-blue-700 dark:text-blue-400'
                      }`}
                    >
                      {m.value}
                      <span className="ml-1 text-[11px] font-normal">{m.unit}</span>
                    </div>
                    <div className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      {lang === 'zh' ? `群体模式: ${m.compare}` : `population mode: ${m.compare}`}
                    </div>
                  </div>
                ))}
              </div>

              {/* Ranked-chain bar visual */}
              <div>
                <div className="mb-1 flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>{lang === 'zh' ? '40 条代表性链的分子量（按大小排序）' : '40 representative chains, sorted by molar mass'}</span>
                  <span className="font-mono-tech">Mn target 1,240 Da</span>
                </div>
                <div className="relative flex h-28 items-end gap-[3px] rounded-xl border border-black/8 bg-black/[0.02] px-2 pt-4 pb-1 dark:border-white/10 dark:bg-white/[0.02]">
                  {Array.from({ length: 40 }).map((_, i) => {
                    const u = (i + 0.5) / 40
                    // quantile of a log-normal, normalised to max for display
                    const zq = Math.sqrt(2) * erfinv(2 * u - 1)
                    const native = Math.exp(sigma * zq - 0.5 * sigma * sigma)
                    const collapsed = 1 + (native - 1) * 0.04
                    const maxNative = Math.exp(sigma * 1.9)
                    const h = perMolecule ? (collapsed / maxNative) * 100 : (native / maxNative) * 100
                    return (
                      <div
                        key={i}
                        className={`flex-1 rounded-t-sm ${perMolecule ? 'bg-rose-600/80' : 'bg-blue-600/75'}`}
                        style={{ height: `${Math.max(2, Math.min(100, h))}%` }}
                      />
                    )
                  })}
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-amber-600/25 bg-amber-500/[0.08] p-3 text-[11px] leading-relaxed text-amber-900 dark:border-amber-400/25 dark:text-amber-200">
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  {lang === 'zh'
                    ? '论文实测：分子中心 RL 把 PDI 压到 1.01（几乎单分散），而 LigninPAGE 的群体奖励保留了 1.72 的分散度；实验目标为 1.86（Mw 2,310 / Mn 1,240）。'
                    : 'Reported: molecule-centered RL collapses PDI to 1.01 (nearly monodisperse), while the LigninPAGE population reward preserves 1.72; the experimental target is 1.86 (Mw 2,310 / Mn 1,240).'}
                </span>
              </div>
            </div>
          </div>

          {/* Three failure modes */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {failures.map((f, i) => (
              <div
                key={i}
                className="flex flex-col gap-2 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-full bg-rose-700/10 font-mono-tech text-sm font-semibold text-rose-800 dark:bg-rose-400/15 dark:text-rose-300">
                    {f.icon}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-950 dark:text-white">{f.title[lang]}</h4>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">{f.body[lang]}</p>
                <div className="mt-auto pt-1 font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                  {f.evidence[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

/** Inverse error function (Winitzki approximation), good to ~1e-4 for |x| < 1. */
function erfinv(x: number): number {
  const a = 0.147
  const ln = Math.log(1 - x * x)
  const t1 = 2 / (Math.PI * a) + ln / 2
  const t2 = ln / a
  return Math.sign(x) * Math.sqrt(Math.sqrt(t1 * t1 - t2) - t1)
}
