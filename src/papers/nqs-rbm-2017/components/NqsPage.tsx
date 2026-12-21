import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import {
  NQS_ARXIV,
  NQS_BENCHMARKS,
  NQS_BIBTEX,
  NQS_LIMITATIONS,
  NQS_META,
  NQS_NAV_SECTIONS,
} from '../data/nqsData'
import {
  hilbertDimension,
  rbmParamCount,
  trainExactTfiRbm,
} from '../engine/nqsEngine'
import { MetricTile, SafeSlider, SectionCard } from './SharedUi'

const HILBERT_ROWS = [10, 20, 50, 100] as const

export function NqsPage({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [nSpins, setNSpins] = useState<'4' | '6' | '8'>('6')
  const [hField, setHField] = useState(1.0)
  const [alpha, setAlpha] = useState<'1' | '2' | '4'>('2')
  const [optimizer, setOptimizer] = useState<'sr' | 'gd'>('sr')
  const [calcN, setCalcN] = useState(50)

  const N = Number(nSpins)
  const a = Number(alpha)

  const runSr = useMemo(
    () => trainExactTfiRbm({ nSpins: N, h: hField, alpha: a, optimizer: 'sr', steps: 70, seed: 42 }),
    [N, hField, a],
  )
  const runGd = useMemo(
    () => trainExactTfiRbm({ nSpins: N, h: hField, alpha: a, optimizer: 'gd', steps: 70, seed: 42 }),
    [N, hField, a],
  )
  const activeRun = optimizer === 'sr' ? runSr : runGd

  const fmtDim = (n: number) => {
    const val = hilbertDimension(n)
    return val < 1e8 ? val.toLocaleString('en-US') : val.toExponential(2).replace('e+', ' × 10^')
  }

  async function copyBib() {
    try {
      await navigator.clipboard.writeText(NQS_BIBTEX)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const maxLogErr = -1
  const minLogErr = -7
  const yOfErr = (err: number) => {
    const le = Math.max(minLogErr, Math.min(maxLogErr, Math.log10(Math.max(err, 1e-8))))
    return 20 + ((maxLogErr - le) / (maxLogErr - minLogErr)) * 165
  }

  const curvePath = (steps: typeof runSr.history) =>
    steps
      .map((pt, i) => {
        const x = 52 + (i / (steps.length - 1)) * 448
        const y = yOfErr(pt.relError)
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={NQS_NAV_SECTIONS}
      ariaLabel={zh ? 'NQS 2017 章节导览' : 'NQS 2017 sections'}
      footer={
        zh
          ? `依据 Carleo & Troyer (Science 355, 602–606, 2017 · arXiv:${NQS_ARXIV}v1) 编写；1D TFI 精确对角化与平移不变 RBM-SR 训练均在浏览器内实时求解。`
          : `Built from Carleo & Troyer (Science 355, 602–606, 2017 · arXiv:${NQS_ARXIV}v1). Exact ED and translation-invariant RBM-SR run live in-browser.`
      }
    >
      {/* 00 Hero */}
      <section id="overview" className="scroll-mt-24">
        <GlassCard blur={7} tint={isDark ? 0.68 : 0.82} className="space-y-6 rounded-[28px] p-5 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]!">
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <GlassBadge>{NQS_META.badge}</GlassBadge>
            <span>{NQS_META.venue}</span>
            <span>· {NQS_META.date}</span>
            <span>· {NQS_META.license}</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.6rem] dark:text-white">
              {NQS_META.title[lang]}
            </h1>
            {zh && <p className="text-sm text-slate-600 dark:text-slate-300">{NQS_META.originalTitle}</p>}
          </div>
          <div className="text-sm">
            <strong className="text-slate-900 dark:text-white">{NQS_META.authors}</strong>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{NQS_META.affiliation[lang]}</p>
          </div>
          <p className="max-w-4xl text-[15px] leading-7 text-slate-800 dark:text-slate-200">{NQS_META.summary[lang]}</p>
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {NQS_META.metrics.map((m) => (
              <MetricTile key={m.label.en} label={m.label[lang]} value={m.value[lang]} />
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={NQS_META.doiUrl} target="_blank" rel="noreferrer">{zh ? 'Science 原文' : 'Science DOI'}</a>
            </GlassButton>
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={`https://arxiv.org/abs/${NQS_ARXIV}`} target="_blank" rel="noreferrer">arXiv:{NQS_ARXIV}</a>
            </GlassButton>
            <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} onClick={copyBib}>
              {copied ? (zh ? '已复制' : 'Copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </GlassButton>
          </div>

          {/* Hilbert Space Explosion Table & Slider */}
          <div className="grid gap-4 rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 lg:grid-cols-2 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums">
                <thead className="border-b border-black/10 text-slate-600 dark:border-white/10 dark:text-slate-400">
                  <tr>
                    <th className="py-1.5 pr-4">{zh ? '自旋-1/2 粒子数 N' : 'Spin-1/2 count N'}</th>
                    <th className="py-1.5 pr-4">{zh ? '希尔伯特维度 2^N' : 'Hilbert dim 2^N'}</th>
                    <th className="py-1.5">{zh ? '平移不变 RBM (α=4)' : 'TI-RBM params (α=4)'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {HILBERT_ROWS.map((r) => (
                    <tr key={r} className={r === calcN ? 'bg-blue-500/10 font-semibold' : ''}>
                      <td className="py-1.5 pr-4 font-mono-tech">{r}</td>
                      <td className="py-1.5 pr-4 font-mono-tech">{fmtDim(r)}</td>
                      <td className="py-1.5 font-mono-tech text-emerald-700 dark:text-emerald-300">
                        {rbmParamCount(r, 4, true).toLocaleString('en-US')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="space-y-3">
              <SafeSlider label={zh ? '自旋粒子数 N' : 'Spins N'} value={calcN} min={4} max={100} step={2} onChange={setCalcN} />
              <div className="grid grid-cols-2 gap-2">
                <MetricTile label="2^N" value={fmtDim(calcN)} accent="rose" />
                <MetricTile
                  label={zh ? 'RBM (平移不变, α=4)' : 'TI-RBM (α=4)'}
                  value={rbmParamCount(calcN, 4, true).toLocaleString('en-US')}
                  hint={`${zh ? '无对称性' : 'No sym'}: ${rbmParamCount(calcN, 4, false).toLocaleString('en-US')}`}
                  accent="emerald"
                />
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 01 Ansatz */}
      <SectionCard
        id="ansatz"
        index="01"
        isDark={isDark}
        title={zh ? 'RBM 神经量子态与隐层解析积分（Eqs. C1–C5, E1–E2）' : 'RBM wavefunction ansatz & analytic trace-out'}
        subtitle={zh ? '由于隐层神经元之间无连接，可精确对 h_i ∈ {−1, +1} 求和消元，得到闭式连乘表达式。' : 'Because hidden spins have no intra-layer couplings, tracing them out yields an exact closed-form product.'}
      >
        <MathFormula
          tex={String.raw`\Psi_M(\mathcal{S}; \mathcal{W}) = \sum_{\{h_j = \pm 1\}} \exp\!\left(\sum_i a_i \sigma_i^z + \sum_j b_j h_j + \sum_{ij} W_{ij} \sigma_i^z h_j\right) = e^{\sum_i a_i \sigma_i^z} \prod_{j=1}^{M} 2\cosh \theta_j(\mathcal{S})`}
          display
        />
        <MathFormula
          tex={String.raw`\theta_j(\mathcal{S}) = b_j + \sum_{i=1}^N W_{ij}\sigma_i^z, \qquad O_{a_i} = \sigma_i^z, \quad O_{b_j} = \tanh\theta_j, \quad O_{W_{ij}} = \sigma_i^z \tanh\theta_j`}
          display
        />
        <p className="text-sm leading-7">
          {zh
            ? '当体系具有平移对称性时（Appendix E），只需 α 个特征滤波器 W_j^(f)（将参数量从 αN² 压至 αN），令有效角度在所有格点平移下共享权重。复数权重允许同时编码振幅与量子相位（例如反铁磁海森堡模型的符号结构）。每次单自旋翻转后，隐层角度只需 O(M) 增量更新 θ_j ← θ_j − 2 W_{sj} σ_s^z（Eq. C7）。'
            : 'With lattice translational symmetry (Appendix E), α shared convolutional filters W_j^(f) cut weights from αN² down to αN. Complex weights encode both amplitude and phase. Single-spin flips update effective angles incrementally in O(M) via θ_j ← θ_j − 2 W_{sj} σ_s^z (Eq. C7).'}
        </p>
      </SectionCard>

      {/* 02 Optimization */}
      <SectionCard
        id="optimization"
        index="02"
        isDark={isDark}
        title={zh ? '随机重配置（SR）与含时变分原理（t-VMC）' : 'Stochastic reconfiguration (SR) & real-time t-VMC'}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {zh ? '基态：随机重配置（Eqs. A3–A5，等价虚时演化 / 自然梯度）' : 'Ground state: SR (Eqs. A3–A5, quantum natural gradient)'}
            </div>
            <MathFormula tex={String.raw`\mathcal{W}(p+1) = \mathcal{W}(p) - \gamma S_{\mathrm{reg}}^{-1}(p) F(p)`} display />
            <MathFormula tex={String.raw`S_{kk'} = \langle O_k^\star O_{k'}\rangle - \langle O_k^\star\rangle\langle O_{k'}\rangle, \quad F_k = \langle E_{\mathrm{loc}} O_k^\star\rangle - \langle E_{\mathrm{loc}}\rangle\langle O_k^\star\rangle`} display />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {zh ? '论文采用乘性对角正则化 S^reg_{kk} = S_{kk}(1 + λ(p))，λ(p) = max(100·0.9^p, 10⁻⁴)。' : 'Multiplicative shift: S^reg_{kk} = S_{kk}(1 + λ(p)), λ(p) = max(100·0.9^p, 10⁻⁴).'}
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {zh ? '动力学：Fubini–Study 距离最小化（Eq. 3, Eqs. B1–B3）' : 'Real-time quench: Fubini–Study t-VMC (Eq. 3, Eqs. B1–B3)'}
            </div>
            <MathFormula tex={String.raw`\dot{\mathcal{W}}(t) = -i S^{-1}(t) F(t)`} display />
            <MathFormula tex={String.raw`H_{\mathrm{TFI}} = -h\sum_i \sigma_i^x - \sum_{\langle i,j\rangle}\sigma_i^z \sigma_j^z`} display />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {zh ? '注意 t-VMC 通常不能使用对角位移正则化，需借助 Moore–Penrose 伪逆（MINRES-QLP）。' : 'Diagonal regularization generally breaks t-VMC; Moore–Penrose pseudo-inversion (MINRES-QLP) is required.'}
            </p>
          </div>
        </div>
      </SectionCard>

      {/* 03 Live RBM-SR Lab */}
      <SectionCard
        id="rbm-lab"
        index="03"
        isDark={isDark}
        title={zh ? '实时 1D TFI 平移不变 RBM-SR 训练实验室' : 'Live 1D TFI translation-invariant RBM-SR lab'}
        subtitle={
          zh
            ? '采用精确 2^N 期望求和（消除蒙特卡洛噪声），对比 SR（蓝/绿）与普通梯度下降 GD（橙虚线）逼近精确对角化基态的差距，并实时绘制自学习滤波器 W_j^(f)（对照 Fig. 2）。'
            : 'Uses exact 2^N expectations (zero MC noise) to isolate SR vs vanilla GD against exact diagonalization and visualizes learned filters W_j^(f) (mirroring Fig. 2).'
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <GlassTabs aria-label={zh ? '自旋粒子数 N' : 'Spin count N'} value={nSpins} onValueChange={(v) => setNSpins(v as '4' | '6' | '8')} options={[{ value: '4', label: 'N = 4' }, { value: '6', label: 'N = 6' }, { value: '8', label: 'N = 8' }]} />
          <GlassTabs aria-label={zh ? '隐层密度 α' : 'Hidden density α'} value={alpha} onValueChange={(v) => setAlpha(v as '1' | '2' | '4')} options={[{ value: '1', label: 'α = 1' }, { value: '2', label: 'α = 2' }, { value: '4', label: 'α = 4' }]} />
          <GlassTabs aria-label={zh ? '优化器高亮' : 'Optimizer highlight'} value={optimizer} onValueChange={(v) => setOptimizer(v as 'sr' | 'gd')} options={[{ value: 'sr', label: zh ? '高亮 SR (自然梯度)' : 'Highlight SR' }, { value: 'gd', label: zh ? '高亮 GD (普通梯度)' : 'Highlight GD' }]} />
        </div>
        <SafeSlider label={zh ? '横向场 h（h=1.0 为量子临界点）' : 'Transverse field h (h=1.0 critical)'} value={hField} min={0.4} max={2.0} step={0.1} digits={1} onChange={setHField} />

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <MetricTile label={zh ? '精确基态 E_exact/N' : 'Exact E/N'} value={runSr.exactEnergyPerSpin.toFixed(6)} />
          <MetricTile label={zh ? 'SR 相对误差 ε_rel' : 'SR rel. error'} value={runSr.finalRelError.toExponential(2)} accent={runSr.finalRelError < 1e-3 ? 'emerald' : 'amber'} />
          <MetricTile label={zh ? 'GD 相对误差 ε_rel' : 'GD rel. error'} value={runGd.finalRelError.toExponential(2)} accent="amber" />
          <MetricTile label={zh ? 'TI-RBM 参数量' : 'TI-RBM params'} value={String(runSr.paramCount)} hint={`${zh ? '无对称性' : 'Full'}: ${rbmParamCount(N, a, false)}`} accent="blue" />
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          {/* Log convergence plot */}
          <figure className="rounded-2xl border border-black/10 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-950/50">
            <figcaption className="mb-2 flex justify-between text-xs font-semibold">
              <span>{zh ? 'log₁₀ 相对能量误差 ε_rel(p) 收敛曲线（70 步）' : 'log₁₀ relative energy error ε_rel(p) (70 steps)'}</span>
              <span className="font-mono-tech text-[11px] text-emerald-700 dark:text-emerald-300">SR vs GD</span>
            </figcaption>
            <svg viewBox="0 0 520 218" className="block w-full font-mono-tech text-[11px]" role="img" aria-label="RBM SR vs GD convergence">
              {[-1, -2, -3, -4, -5, -6, -7].map((tick) => {
                const y = 20 + ((maxLogErr - tick) / (maxLogErr - minLogErr)) * 165
                return (
                  <g key={tick}>
                    <line x1="52" x2="500" y1={y} y2={y} stroke="currentColor" opacity={0.14} />
                    <text x="44" y={y + 4} textAnchor="end" fill="currentColor" opacity={0.75}>{`1e${tick}`}</text>
                  </g>
                )
              })}
              <path d={curvePath(runGd.history)} fill="none" stroke="#d97706" strokeWidth={optimizer === 'gd' ? 3 : 2} strokeDasharray="5 4" opacity={optimizer === 'gd' ? 1 : 0.7} />
              <path d={curvePath(runSr.history)} fill="none" stroke="#059669" strokeWidth={optimizer === 'sr' ? 3 : 2} opacity={optimizer === 'sr' ? 1 : 0.7} />
              <text x="276" y="210" textAnchor="middle" fill="currentColor" opacity={0.75}>{zh ? '优化步数 p' : 'Optimization step p'}</text>
            </svg>
          </figure>

          {/* Learned Filter Map */}
          <div className="rounded-2xl border border-black/10 bg-white/75 p-3.5 dark:border-white/10 dark:bg-slate-950/50">
            <div className="mb-2 text-xs font-semibold">
              {zh ? `自学习平移不变滤波器 W_j^(f)（${optimizer.toUpperCase()}，对照 Fig. 2）` : `Learned TI filters W_j^(f) (${optimizer.toUpperCase()}, Fig. 2)`}
            </div>
            <div className="space-y-2.5">
              {activeRun.filters.map((row, f) => {
                const maxAbs = Math.max(0.1, ...row.map(Math.abs))
                return (
                  <div key={f} className="space-y-1">
                    <div className="flex justify-between font-mono-tech text-[10.5px] text-slate-500">
                      <span>{`Feature f=${f + 1}`}</span>
                      <span>{`b=${activeRun.hiddenBiases[f].toFixed(2)}`}</span>
                    </div>
                    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
                      {row.map((w, j) => {
                        const intensity = Math.min(1, Math.abs(w) / maxAbs)
                        const bg = w >= 0 ? `rgba(37,99,235,${0.18 + 0.78 * intensity})` : `rgba(225,29,72,${0.18 + 0.78 * intensity})`
                        return (
                          <div
                            key={j}
                            title={`W[${f + 1},${j}] = ${w.toFixed(3)}`}
                            className="flex h-8 items-center justify-center rounded-md font-mono-tech text-[10px] font-bold text-white"
                            style={{ backgroundColor: bg }}
                          >
                            {w.toFixed(2)}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
              {zh ? '蓝=正权、红=负权；可观察到 h=0.5 铁磁相趋向同号近邻耦合，h=2.0 顺磁相权重幅度显著收窄。' : 'Blue = positive, red = negative; weights strengthen locally in the ferromagnetic phase (h=0.5) and weaken in the paramagnetic phase (h=2.0).'}
            </p>
          </div>
        </div>
      </SectionCard>

      {/* 04 Benchmarks & Limitations */}
      <SectionCard
        id="benchmarks"
        index="04"
        isDark={isDark}
        title={zh ? '原文献定量基准与开放局限' : 'Paper benchmarks & open limitations'}
      >
        <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-500/10">
              <tr>
                <th className="px-3 py-2">{zh ? '模型' : 'Model'}</th>
                <th className="px-3 py-2">{zh ? '参数' : 'Settings'}</th>
                <th className="px-3 py-2">{zh ? '正文定量结果与核查说明' : 'Reported result & provenance'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {NQS_BENCHMARKS.map((b) => (
                <tr key={b.model.en}>
                  <td className="whitespace-nowrap px-3 py-2 font-semibold">{b.model[lang]}</td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono-tech text-[11px]">{b.params}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{b.claim[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1.5 text-xs leading-6 text-slate-700 dark:text-slate-300">
          {NQS_LIMITATIONS.map((item) => (
            <li key={item.en}>• {item[lang]}</li>
          ))}
        </ul>
      </SectionCard>
    </PaperWalkthroughShell>
  )
}

export default NqsPage
