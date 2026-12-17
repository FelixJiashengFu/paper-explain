import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import { HOLDOUT_DATASETS, OPTIMIZER_HYPERPARAMS, TRAINING_DATASETS } from '../data/skalaData'
import { computeRelUpdate, cosineLrSchedule } from '../engine/skalaEngine'

const REL_DOMAINS = HOLDOUT_DATASETS.slice(0, 6).map((h) => ({
  name: h.name,
  n: h.n,
  baselineMaes: [h.revPBE, h.r2SCAN, h.B97M_V, h.B3LYP, h.M06_2X, h.wB97X_V, h.wB97M_V],
  skalaFinalMae: h.Skala_1_1,
}))

export function TrainingProtocolLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Interactive REL simulator state (Eqs. 32-33)
  const [eta, setEta] = useState(0.025)
  const [sliderMaes, setSliderMaes] = useState<number[]>(() =>
    REL_DOMAINS.map((d) => Number((d.skalaFinalMae * 1.6 + 0.35).toFixed(2))),
  )
  const [probs, setProbs] = useState<number[]>(() => REL_DOMAINS.map(() => 1 / REL_DOMAINS.length))
  const [stepCount, setStepCount] = useState(0)

  // Dataset table category filter
  const [catFilter, setCatFilter] = useState<'ALL' | 'A' | 'B' | 'C'>('ALL')

  const relResult = useMemo(
    () => computeRelUpdate(REL_DOMAINS, sliderMaes, probs, eta),
    [sliderMaes, probs, eta],
  )

  const handleApplyStep = () => {
    setProbs(relResult.rows.map((r) => r.nextProb))
    setStepCount((s) => s + 25000)
  }

  const handleResetRel = () => {
    setEta(0.025)
    setSliderMaes(REL_DOMAINS.map((d) => Number((d.skalaFinalMae * 1.6 + 0.35).toFixed(2))))
    setProbs(REL_DOMAINS.map(() => 1 / REL_DOMAINS.length))
    setStepCount(0)
  }

  // Cosine LR SVG path (Eq. 34, Table 2)
  const lrSamples = useMemo(() => Array.from({ length: 81 }, (_, i) => (i / 80) * 1000000), [])
  const muonPath = useMemo(() => {
    return (
      'M ' +
      lrSamples
        .map((t) => {
          const x = 44 + (t / 1000000) * 320
          const lr = cosineLrSchedule(t, 0.0007, 0, 50000, 1000000)
          const y = 136 - (lr / 0.0007) * 106
          return `${x.toFixed(1)},${y.toFixed(1)}`
        })
        .join(' L ')
    )
  }, [lrSamples])
  const adamPath = useMemo(() => {
    return (
      'M ' +
      lrSamples
        .map((t) => {
          const x = 44 + (t / 1000000) * 320
          const lr = cosineLrSchedule(t, 0.00015, 0, 50000, 1000000)
          const y = 136 - (lr / 0.0007) * 106
          return `${x.toFixed(1)},${y.toFixed(1)}`
        })
        .join(' L ')
    )
  }, [lrSamples])

  const filteredDatasets = useMemo(
    () => (catFilter === 'ALL' ? TRAINING_DATASETS : TRAINING_DATASETS.filter((d) => d.cat === catFilter)),
    [catFilter],
  )
  const filteredFullSum = filteredDatasets.reduce((a, r) => a + r.full, 0)
  const filteredTrainSum = filteredDatasets.reduce((a, r) => a + r.training, 0)

  const thCls = 'px-2.5 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-2.5 py-2 font-mono-tech text-xs text-slate-800 dark:text-slate-100'

  return (
    <section id="skala-training-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '04 · 交互实验室 2 · 两阶段训练协议与 40.9 万数据工程' : '04 · Interactive Lab 2 · Two-Stage Training & 409k Data Scaling'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '用包络定理免除 SCF 反向传播，再用 REL 自适应采样避开参考噪声过拟合'
            : 'Envelope Theorem Skips SCF Backprop While REL Adaptive Sampling Steers Capacity'}
        </h2>

        {/* Two-Stage Training Explainer + Envelope Theorem */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '阶段 1（100 万步预训练）vs 阶段 2（2 万步在线 SCF 微调）' : 'Stage 1 (1M-step Pre-training) vs Stage 2 (20k-step On-the-Fly SCF Fine-tuning)'}
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <li>
                <strong className="text-slate-950 dark:text-white">{zh ? 'Stage 1 · 固定 B3LYP 密度预训练：' : 'Stage 1 · Fixed B3LYP-density pre-training: '}</strong>
                {zh
                  ? '用 B3LYP/def2-QZVP（阴离子加 ma-def2-QZVP）密度作为代理，把其它 KS 能量项与 D3(BJ) 固定预计算，仅单次前向替换 E_xc 并以反应能差加权 MSE（Eq. 31）训练 10⁶ 步（PySCF 格点级 1 + 4 种径向积分增强）。'
                  : 'Evaluates Skala on precomputed B3LYP/def2-QZVP densities (with D3(BJ) and remaining KS terms fixed) using weighted reaction-energy MSE (Eq. 31) for 1M steps on PySCF grid level 1 with 4 radial quadrature schemes.'}
              </li>
              <li>
                <strong className="text-slate-950 dark:text-white">{zh ? 'Stage 2 · 在线 SCF 微调（Fig. 3a）：' : 'Stage 2 · On-the-fly SCF fine-tuning (Fig. 3a): '}</strong>
                {zh
                  ? '以固定学习率 10⁻⁵、grid level 3 实时运行 PySCF DIIS（最多 40 步）生成自身自洽密度 ρ_Skala 微调 20,000 步。前 ~2,000 步 SCF 收敛尚不稳定，之后全数据集收敛，且能量 MAE 与偶极矩密度误差同步下降。'
                  : 'Switches to grid level 3 and generates on-the-fly SCF densities via PySCF DIIS (≤40 cycles) at LR = 10⁻⁵ for 20k steps. After ~2k erratic steps, all systems converge and both energies and dipole densities improve simultaneously.'}
              </li>
            </ul>
            <MathFormula
              display
              tex={String.raw`E_{\mathrm{tot}} = \min_C E_{\mathrm{tot}}^{\theta}[C] \;\Longrightarrow\; \nabla_\theta E_{\mathrm{tot}} = \nabla_\theta E_{\mathrm{tot}}^{\theta}[C^*] \quad (\text{Eq. 36, Envelope Theorem})`}
            />
            <MathFormula
              display
              tex={String.raw`\mathcal{L}(\theta) = \mathbb{E}\!\left[\frac{|\Delta E - \Delta E^{\mathrm{ref}}|^2}{10^{-4}\,E_{\mathrm{h}} + |\Delta E^{\mathrm{ref}}|}\right] \quad (\text{Eq. 31})`}
            />
          </div>

          {/* Muon-Adam Cosine LR SVG & Table 2 */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'Muon + Adam 混合优化器与余弦学习率曲线（Eq. 34, Table 2）' : 'Combined Muon–Adam Optimizer & Cosine LR Schedule (Eq. 34, Table 2)'}
            </h3>
            <svg viewBox="0 0 385 162" className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]" role="img" aria-label="Muon and Adam cosine learning rate schedule">
              {[0, 250, 500, 750, 1000].map((kStep) => {
                const x = 44 + (kStep / 1000) * 320
                return (
                  <g key={kStep}>
                    <line x1={x} y1={20} x2={x} y2={136} stroke={isDark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)'} />
                    <text x={x} y={151} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="10" fontFamily="var(--font-mono)">
                      {kStep}k
                    </text>
                  </g>
                )
              })}
              <line x1={44} y1={136} x2={364} y2={136} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={44} y1={20} x2={44} y2={136} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={44 + (50 / 1000) * 320} y1={20} x2={44 + (50 / 1000) * 320} y2={136} stroke="#f59e0b" strokeDasharray="3 3" />
              <path d={muonPath} fill="none" stroke="#e11d48" strokeWidth="2.2" />
              <path d={adamPath} fill="none" stroke="#2563eb" strokeWidth="2.2" />
              <text x={358} y={32} textAnchor="end" fill="#e11d48" fontSize="10" fontFamily="var(--font-mono)">
                Muon (≥2D hidden): peak 7×10⁻⁴
              </text>
              <text x={358} y={46} textAnchor="end" fill="#2563eb" fontSize="10" fontFamily="var(--font-mono)">
                Adam (bias + final): peak 1.5×10⁻⁴
              </text>
              <text x={65} y={28} fill="#d97706" fontSize="9.5" fontFamily="var(--font-mono)">
                warmup 50k
              </text>
            </svg>
            <div className="grid grid-cols-2 gap-1.5 text-[11px]">
              {OPTIMIZER_HYPERPARAMS.slice(0, 8).map((hp) => (
                <div key={hp.key.en} className="flex items-center justify-between rounded-lg bg-black/[0.03] px-2 py-1 dark:bg-white/[0.03]">
                  <span className="text-slate-600 dark:text-slate-400">{hp.key[lang]}</span>
                  <span className="font-mono-tech font-semibold text-slate-900 dark:text-white">{hp.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live REL Adaptive Sampling Simulator */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? '实时 REL 自适应采样模拟器（Eqs. 32–33 · 基于 Extended Data Fig. 7 真实基准）'
                  : 'Live REL Adaptive Sampling Simulator (Eqs. 32–33 · Real Extended Data Fig. 7 Baselines)'}
              </h3>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '当模型某数据集误差 ℓ_i 已低于 7 个基线泛函最小值 t_i 时，R_i = 0 不再加权（把最佳基线作为软上限，避免拟合 CCSD(T)/W1w 的数值噪声）；仍落后的领域（R_i > 0）按 exp(η R_i) 自动提升采样概率。'
                  : 'Once model MAE ℓ_i drops below the best baseline t_i, REL clamps to R_i = 0—treating best-baseline accuracy as a soft target to prevent overfitting finite reference noise—while lagging datasets (R_i > 0) grow exponentially via exp(η R_i).'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GlassButton size="sm" material="tinted" className="bg-blue-600 text-white" onClick={handleApplyStep}>
                {zh ? `推进一步 (+25k 步 · 当前 ${stepCount.toLocaleString()})` : `Advance +25k steps (${stepCount.toLocaleString()})`}
              </GlassButton>
              <GlassButton size="sm" icon={<RotateCcw />} onClick={handleResetRel}>
                {zh ? '重置' : 'Reset'}
              </GlassButton>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <MathFormula
              display
              tex={String.raw`\mathcal{R}_i = \frac{\max(\ell_i - t_i,\, 0)}{n_i},\quad p_i \leftarrow \frac{p_i \exp(\eta\mathcal{R}_i)}{\sum_j p_j \exp(\eta\mathcal{R}_j)}`}
            />
            <div className="flex flex-col justify-center gap-2">
              <RangeSlider
                label={`${zh ? '指数更新步长 η' : 'Exponential update step size η'} = ${eta.toFixed(3)} (${zh ? '论文默认 0.025' : 'paper default 0.025'})`}
                value={eta}
                onChange={setEta}
                min={0.005}
                max={0.2}
                step={0.005}
                size="sm"
                color="#2563eb"
              />
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-slate-700 dark:text-slate-300">
                <span>
                  {zh ? '总软未达标集数 ∑R_i =' : 'Total REL ∑R_i ='}{' '}
                  <strong className="text-slate-950 dark:text-white">{relResult.totalRel.toFixed(2)}</strong>
                </span>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setSliderMaes(REL_DOMAINS.map((d) => d.skalaFinalMae))}
                  className="underline decoration-blue-500/60 underline-offset-4 hover:text-blue-600 dark:hover:text-blue-300"
                >
                  {zh ? '一键载入 Skala-1.1 最终 Holdout MAE' : 'Load Skala-1.1 final holdout MAEs'}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {relResult.rows.map((row, idx) => (
              <div key={row.name} className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-bold text-slate-950 dark:text-white">{row.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-semibold ${
                      row.rel === 0
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    R={row.rel.toFixed(2)}
                  </span>
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                  t_min={row.tMin.toFixed(2)} · med={row.median.toFixed(2)} · n={row.nSpread.toFixed(2)}
                </div>
                <div className="mt-2">
                  <RangeSlider
                    label={`MAE ℓ = ${row.currentMae.toFixed(2)} kcal/mol`}
                    value={sliderMaes[idx]}
                    onChange={(v) =>
                      setSliderMaes((prev) => prev.map((old, j) => (j === idx ? Number(v.toFixed(2)) : old)))
                    }
                    min={0.05}
                    max={Number((row.median * 1.6).toFixed(2))}
                    step={0.05}
                    size="sm"
                    color={row.rel === 0 ? '#059669' : '#d97706'}
                  />
                </div>
                <div className="mt-1 flex items-center justify-between font-mono-tech text-[11px] text-slate-700 dark:text-slate-300">
                  <span>p: {(row.prevProb * 100).toFixed(1)}% → {(row.nextProb * 100).toFixed(1)}%</span>
                  <span className={row.deltaProbPct >= 0 ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300'}>
                    {row.deltaProbPct >= 0 ? '+' : ''}
                    {row.deltaProbPct.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Extended Data Fig. 6 Training Datasets + Fig. 2a Ablation */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh
                ? 'Extended Data Fig. 6（p. 23）· 24 个训练子集全表（按 Fig. 2a 消融分组 A / B / C 筛选）'
                : 'Extended Data Fig. 6 (p. 23) · All 24 Training Subsets (Filter by Fig. 2a Ablation Set A / B / C)'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {zh
                ? 'A = 热化学/基本性质/畸变/原子过渡金属；B = 反应能垒与路径；C = 非共价作用与构象。脱漏 GMTKN55 与 W4-17 后总计 409,424 / 475,165 (86.2%)。'
                : 'Set A = thermochemistry/basic/distortions/atomic TM; Set B = barriers & reaction paths; Set C = NCI & conformers. After GMTKN55 & W4-17 graph subtraction: 409,424 / 475,165 (86.2%).'}
            </p>
          </div>
          <GlassTabs<'ALL' | 'A' | 'B' | 'C'>
            aria-label="Filter training datasets by ablation category"
            size="sm"
            value={catFilter}
            onValueChange={setCatFilter}
            options={[
              { value: 'ALL', label: zh ? '全部 (24)' : 'All (24)' },
              { value: 'A', label: 'Set A' },
              { value: 'B', label: 'Set B' },
              { value: 'C', label: 'Set C' },
            ]}
          />
        </div>

        <div className="mt-3 max-h-[380px] overflow-auto rounded-2xl border border-black/8 dark:border-white/10">
          <table className="w-full min-w-[680px] text-xs">
            <thead className="sticky top-0 bg-slate-100/95 backdrop-blur dark:bg-slate-900/95">
              <tr>
                <th className={thCls}>{zh ? '数据集' : 'Dataset'}</th>
                <th className={thCls}>{zh ? '原始数 Full' : 'Full'}</th>
                <th className={thCls}>{zh ? '训练数 Training (%)' : 'Training (%)'}</th>
                <th className={thCls}>Cat.</th>
                <th className={thCls}>Avg |E|</th>
                <th className={thCls}>{zh ? '元素范围' : 'Elements'}</th>
                <th className={thCls}>{zh ? '内容说明' : 'Description'}</th>
              </tr>
            </thead>
            <tbody>
              {filteredDatasets.map((row) => (
                <tr key={`${row.group}${row.name}`} className="border-t border-black/8 dark:border-white/10">
                  <td className="px-2.5 py-1.5 font-mono-tech font-semibold text-slate-950 dark:text-white">
                    {row.group}
                    {row.name}
                  </td>
                  <td className={tdCls}>{row.full.toLocaleString()}</td>
                  <td className={tdCls}>
                    {row.training.toLocaleString()} ({row.pct.toFixed(1)}%)
                  </td>
                  <td className={tdCls}>{row.cat}</td>
                  <td className={tdCls}>{row.avgAbsE === null ? '—' : row.avgAbsE.toFixed(1)}</td>
                  <td className="px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-600 dark:text-slate-300">{row.elements}</td>
                  <td className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300">{row.description[lang]}</td>
                </tr>
              ))}
              <tr className="border-t-2 border-black/15 bg-black/[0.03] font-semibold dark:border-white/20 dark:bg-white/[0.04]">
                <td className="px-2.5 py-2 text-slate-950 dark:text-white">
                  {zh ? '当前筛选合计' : 'Filtered Total'} ({filteredDatasets.length})
                </td>
                <td className={tdCls}>{filteredFullSum.toLocaleString()}</td>
                <td className={tdCls}>
                  {filteredTrainSum.toLocaleString()} ({((filteredTrainSum / filteredFullSum) * 100).toFixed(1)}%)
                </td>
                <td className={tdCls}>—</td>
                <td className={tdCls}>—</td>
                <td className={tdCls}>H–Xe</td>
                <td className="px-2.5 py-2 text-slate-600 dark:text-slate-400">
                  {catFilter === 'ALL'
                    ? zh
                      ? '与 Extended Data Fig. 6 合计行 475,165 / 409,424 (86.2%) 精确一致'
                      : 'Matches Extended Data Fig. 6 totals 475,165 / 409,424 (86.2%) exactly'
                    : ''}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </GlassCard>
    </section>
  )
}
