import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink, Github, Database } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  METADESIGN_BIBTEX,
  METADESIGN_GITHUB,
  METADESIGN_META,
  METADESIGN_ZENODO_CODE,
  METADESIGN_ZENODO_DATA,
} from '../data/metadesignData'
import {
  computeAmplitudeFidelity,
  computeDirectOptScaling,
  formatSci,
} from '../engine/metadesignEngine'
import { MetricTile, SafeSlider, SectionCard } from './SharedUi'

const ANCHOR_NS = [4, 6, 8, 10, 12, 14, 16, 18, 20] as const

export function HeroAndOverview({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState<'idle' | 'ok' | 'manual'>('idle')

  async function onCopyBib() {
    try {
      await navigator.clipboard.writeText(METADESIGN_BIBTEX)
      setCopied('ok')
      window.setTimeout(() => setCopied('idle'), 2000)
    } catch {
      setCopied('manual')
    }
  }

  return (
    <section id="overview" className="scroll-mt-24">
      <GlassCard
        blur={7}
        tint={isDark ? 0.68 : 0.82}
        className="space-y-6 rounded-[28px] p-5 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]!"
      >
        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
          <GlassBadge>{METADESIGN_META.badge}</GlassBadge>
          <span>{METADESIGN_META.venue}</span>
          <span>· {METADESIGN_META.date}</span>
          <span>· {METADESIGN_META.license}</span>
          <span>· Received 2024-12-10 · Accepted 2025-11-05</span>
        </div>

        <div className="space-y-2">
          <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.7rem] dark:text-white">
            {METADESIGN_META.title[lang]}
          </h1>
          {zh && (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {METADESIGN_META.originalTitle}
            </p>
          )}
        </div>

        <div className="text-sm">
          <div className="font-semibold text-slate-900 dark:text-white">
            {METADESIGN_META.authors}
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {METADESIGN_META.affiliation[lang]}
          </p>
        </div>

        <p className="max-w-4xl text-[15px] leading-7 text-slate-800 dark:text-slate-200">
          {METADESIGN_META.summary[lang]}
        </p>

        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {METADESIGN_META.metrics.map((m) => (
            <MetricTile key={m.label.en} label={m.label[lang]} value={m.value[lang]} />
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <GlassButton asChild size="sm" icon={<ExternalLink />}>
            <a href={METADESIGN_META.doiUrl} target="_blank" rel="noreferrer">
              {zh ? 'Nature 原文' : 'Nature Article'}
            </a>
          </GlassButton>
          <GlassButton asChild size="sm" icon={<Github />}>
            <a href={METADESIGN_GITHUB} target="_blank" rel="noreferrer">
              {zh ? '官方代码' : 'GitHub Repo'}
            </a>
          </GlassButton>
          <GlassButton asChild size="sm" icon={<Database />}>
            <a href={METADESIGN_ZENODO_DATA} target="_blank" rel="noreferrer">
              {zh ? 'Zenodo 权重与数据' : 'Checkpoints (Zenodo)'}
            </a>
          </GlassButton>
          <GlassButton size="sm" icon={copied === 'ok' ? <Check /> : <Copy />} onClick={onCopyBib}>
            {copied === 'ok' ? (zh ? '已复制 BibTeX' : 'Copied BibTeX') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
          </GlassButton>
        </div>

        {copied === 'manual' && (
          <textarea
            aria-label="BibTeX"
            readOnly
            value={METADESIGN_BIBTEX}
            onFocus={(e) => e.target.select()}
            className="h-36 w-full rounded-xl border border-black/15 bg-white/80 p-3 font-mono text-xs dark:border-white/20 dark:bg-slate-900/80"
          />
        )}

        {/* Asymmetric Cost Diagram (Fig. 2 conceptual walkthrough) */}
        <div className="rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-slate-950/40">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <strong className="text-slate-900 dark:text-white">
              {zh ? '核心范式：利用正向模拟与逆向设计的算力不对称性（对照 Fig. 2）' : 'Core paradigm: Exploiting asymmetric forward vs inverse cost (Fig. 2)'}
            </strong>
            <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
              {zh ? '类比：求导易 vs 求积分难 (Lample & Charton 2020)' : 'Analogy: differentiation (easy) vs integration (hard)'}
            </span>
          </div>
          <svg
            viewBox="0 0 820 198"
            className="block w-full font-sans"
            role="img"
            aria-label={zh ? '正向造数与逆向推理流程图' : 'Asymmetric synthetic data generation and model inference diagram'}
          >
            <defs>
              <marker id="md-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0L10 5L0 10Z" fill="#059669" />
              </marker>
              <marker id="md-arr-inv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0L10 5L0 10Z" fill="#2563eb" />
              </marker>
            </defs>

            {/* Top easy arrow */}
            <path d="M196 34 C320 6, 485 6, 614 34" fill="none" stroke="#059669" strokeWidth="2.4" markerEnd="url(#md-arr-ok)" />
            <rect x="295" y="4" width="230" height="22" rx="11" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
            <text x="410" y="19" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#065f46">
              {zh ? 'B → A：计算容易（直接生成 5,600 万条）' : 'B → A: Easy (56M synthetic pairs)'}
            </text>

            {/* Sequence B box */}
            <rect x="18" y="44" width="176" height="106" rx="14" className="fill-indigo-50 stroke-indigo-300 dark:fill-indigo-950/60 dark:stroke-indigo-500/60" strokeWidth="1.5" />
            <text x="106" y="67" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-indigo-900 dark:fill-indigo-200">
              {zh ? 'Sequence B · 元解代码' : 'Sequence B · Meta-program'}
            </text>
            <text x="106" y="90" textAnchor="middle" fontSize="11" fontFamily="monospace" className="fill-indigo-800 dark:fill-indigo-300">construct_setup(N)</text>
            <text x="106" y="110" textAnchor="middle" fontSize="10.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-400">for ii in range(N):</text>
            <text x="106" y="126" textAnchor="middle" fontSize="10.5" fontFamily="monospace" className="fill-slate-600 dark:fill-slate-400">  e(u(N,ii), v(N,ii), ...)</text>

            {/* Middle 3 setups */}
            {[0, 1, 2].map((n, idx) => {
              const y = 46 + idx * 36
              return (
                <g key={n}>
                  <line x1="194" y1={97} x2="256" y2={y + 15} stroke="#059669" strokeWidth="1.6" markerEnd="url(#md-arr-ok)" />
                  <rect x="262" y={y} width="166" height="30" rx="8" className="fill-amber-50 stroke-amber-300 dark:fill-amber-950/50 dark:stroke-amber-500/60" strokeWidth="1.2" />
                  <text x="345" y={y + 19} textAnchor="middle" fontSize="11" fontWeight="600" className="fill-amber-900 dark:fill-amber-200">
                    {`N = ${n} → ${zh ? `装置 ${n + 1} (${2 * n + 4} 光子)` : `Setup ${n + 1} (${2 * n + 4}p)`}`}
                  </text>
                  <line x1="428" y1={y + 15} x2="500" y2={y + 15} stroke="#059669" strokeWidth="1.6" markerEnd="url(#md-arr-ok)" />
                  <text x="464" y={y + 10} textAnchor="middle" fontSize="9.5" className="fill-emerald-700 dark:fill-emerald-300">
                    {zh ? '模拟' : 'Sim'}
                  </text>
                  <rect x="506" y={y} width="110" height="30" rx="8" className="fill-rose-50 stroke-rose-300 dark:fill-rose-950/50 dark:stroke-rose-500/60" strokeWidth="1.2" />
                  <text x="561" y={y + 19} textAnchor="middle" fontSize="11" fontWeight="600" className="fill-rose-900 dark:fill-rose-200">
                    {`|ψ(${n})⟩`}
                  </text>
                </g>
              )
            })}

            {/* Sequence A box */}
            <rect x="634" y="44" width="168" height="106" rx="14" className="fill-rose-50/90 stroke-rose-300 dark:fill-rose-950/60 dark:stroke-rose-500/60" strokeWidth="1.5" />
            <text x="718" y="67" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-rose-900 dark:fill-rose-200">
              {zh ? 'Sequence A · 输入提示' : 'Sequence A · Prompt'}
            </text>
            <text x="718" y="92" textAnchor="middle" fontSize="10.5" fontFamily="monospace" className="fill-rose-800 dark:fill-rose-300">[state 1] | [state 2]</text>
            <text x="718" y="109" textAnchor="middle" fontSize="10.5" fontFamily="monospace" className="fill-rose-800 dark:fill-rose-300">| [state 3]</text>
            <text x="718" y="132" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">
              {zh ? '仅看 N = 0, 1, 2 (4/6/8 光子)' : 'Only N = 0, 1, 2 (4/6/8p)'}
            </text>
            <line x1="616" y1="97" x2="632" y2="97" stroke="#059669" strokeWidth="1.6" markerEnd="url(#md-arr-ok)" />

            {/* Bottom hard inverse arrow */}
            <path d="M718 152 C600 192, 220 192, 106 154" fill="none" stroke="#2563eb" strokeWidth="2.6" strokeDasharray="6 4" markerEnd="url(#md-arr-inv)" />
            <rect x="260" y="168" width="300" height="24" rx="12" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.2" />
            <text x="410" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e40af">
              {zh ? 'A → B：计算极难 → 训练 1.33 亿参数 Transformer 推理' : 'A → B: Hard → Train 133M Transformer to invert'}
            </text>
          </svg>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {zh ? '其他归档：' : 'Archives: '}
          <a className="underline underline-offset-4 hover:text-blue-600" href={METADESIGN_ZENODO_CODE} target="_blank" rel="noreferrer">
            Zenodo Code v1.0 (10.5281/zenodo.17287889)
          </a>
          {' · '}
          <a className="underline underline-offset-4 hover:text-blue-600" href="https://arxiv.org/abs/2406.02470" target="_blank" rel="noreferrer">
            arXiv:2406.02470
          </a>
        </p>
      </GlassCard>
    </section>
  )
}

export function ScalingAndFidelitySection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [dimK, setDimK] = useState<'2' | '3'>('3')
  const [nParticles, setNParticles] = useState(8)
  const [noiseAmp, setNoiseAmp] = useState(0.5)
  const [coeffY, setCoeffY] = useState(0.5)

  const k = Number(dimK)
  const current = useMemo(() => computeDirectOptScaling(nParticles, k), [nParticles, k])
  const series = useMemo(() => ANCHOR_NS.map((n) => computeDirectOptScaling(n, k)), [k])
  const maxLog = Math.log10(computeDirectOptScaling(20, 3).flopsApprox)

  // Normalized candidate |psi> proportional to 1/sqrt(2)|0000> + coeffY|1111> + noiseAmp|1100>
  const fidResult = useMemo(() => {
    const c0 = Math.SQRT1_2
    const norm = Math.sqrt(c0 * c0 + coeffY * coeffY + noiseAmp * noiseAmp)
    const fidelity = computeAmplitudeFidelity(
      [Math.SQRT1_2, Math.SQRT1_2, 0],
      [c0 / norm, coeffY / norm, noiseAmp / norm],
    )
    return { norm, fidelity, isExactPaper: Math.abs(coeffY - 0.5) < 1e-6 && Math.abs(noiseAmp - 0.5) < 1e-6 }
  }, [coeffY, noiseAmp])

  return (
    <SectionCard
      id="cost"
      index="01"
      isDark={isDark}
      title={zh ? '为什么“逐个设计”会算力爆炸？—— FLOPs 与保真度推导' : 'Why per-instance design explodes — FLOPs & fidelity'}
      subtitle={
        zh
          ? '对照正文 Eq. (1)–(2)、Methods p. 8 保真度计算与 Supplementary Section 1 Eq. (1)–(4)。'
          : 'Main text Eqs. (1)–(2), Methods p. 8 fidelity worked example, and Supplementary Section 1 Eqs. (1)–(4).'
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-black/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {zh ? '叠加态与 GHZ 纠缠态（正文 Eq. 1–2）' : 'Superposition & GHZ entanglement (Eqs. 1–2)'}
          </div>
          <MathFormula tex={String.raw`|\psi\rangle = |0\rangle + |1\rangle \qquad |\mathrm{GHZ}_3\rangle = |000\rangle + |111\rangle`} display />
          <p className="text-xs leading-6 text-slate-600 dark:text-slate-400">
            {zh
              ? '论文为可读性省略归一化因子。光量子实验使用概率性光子对源（双光子同时产生），因此图表示只能产生偶数个光子 2N + 4。'
              : 'Normalization factors are omitted in the paper for readability. Probabilistic photon-pair sources emit pairs simultaneously, restricting setups to even particle counts 2N + 4.'}
          </p>
        </div>

        <div className="rounded-2xl border border-black/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {zh ? '单次 Loss 下界：Hafnian 完美匹配复杂度（SI Eq. 4）' : 'Single loss-eval lower bound: Hafnian complexity (SI Eq. 4)'}
          </div>
          <MathFormula
            tex={String.raw`\mathrm{FLOP}\big(|\psi(\omega)\rangle\big) \approx k^N \cdot \frac{N}{2} \cdot (N-1)!! \qquad N_{\mathrm{param}} = k^2 \binom{N}{2}`}
            display
          />
          <p className="text-xs leading-6 text-slate-600 dark:text-slate-400">
            {zh
              ? 'N 粒子 k 模式共有 k^N 个基矢振幅，每个振幅需对 (N−1)!! 个完美匹配求边权乘积之和（#P-hard），减去每项少一次加法的 −1 得精确值 k^N((N/2)(N−1)!!−1)。'
              : 'A k-mode, N-photon state has k^N basis amplitudes. Each amplitude sums products over (N−1)!! perfect matchings (#P-hard). Subtracting 1 addition per amplitude gives k^N((N/2)(N−1)!!−1).'}
          </p>
        </div>
      </div>

      {/* Interactive FLOP Explorer */}
      <div className="grid gap-5 rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] dark:border-white/10 dark:bg-white/[0.04]">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {zh ? '光子模式维度 k（qubit / qutrit）' : 'Mode dimensionality k'}
            </div>
            <GlassTabs
              aria-label={zh ? '模式维度 k' : 'Mode dimensionality k'}
              value={dimK}
              onValueChange={(v) => setDimK(v as '2' | '3')}
              options={[
                { value: '2', label: zh ? 'k = 2 (qubit)' : 'k = 2 (qubit)' },
                { value: '3', label: zh ? 'k = 3 (qutrit · Fig. 1)' : 'k = 3 (qutrit · Fig. 1)' },
              ]}
            />
          </div>

          <SafeSlider
            label={zh ? '光子数 N（偶数）' : 'Photons N (even)'}
            value={nParticles}
            min={4}
            max={20}
            step={2}
            onChange={setNParticles}
          />

          <div className="grid grid-cols-2 gap-2">
            <MetricTile
              label={zh ? 'SI 近似 FLOPs' : 'SI approx FLOPs'}
              value={formatSci(current.flopsApprox, 3)}
              accent="rose"
            />
            <MetricTile
              label={zh ? '精确 (−1/振幅)' : 'Exact (−1/amp)'}
              value={formatSci(current.flopsExact, 3)}
              accent="amber"
            />
            <MetricTile
              label={zh ? '完美匹配数 (N−1)!!' : 'Matchings (N−1)!!'}
              value={formatSci(current.perfectMatchings, 3)}
              accent="blue"
            />
            <MetricTile
              label={zh ? '自由边权 N_param' : 'Free weights N_param'}
              value={current.freeParams.toLocaleString('en-US')}
            />
          </div>

          <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
            {zh
              ? '注：k=3, N=4 时精确值 405 四舍五入即 Fig. 1 的 4×10²（SI 近似式为 486）；N=20 时高达 2.28×10¹⁹（约 2×10¹⁹），且每一步优化迭代都要反复计算 Loss。元解只需推理一次 Python 程序即可生成任意大 N 的装置。'
              : 'Note: at k=3, N=4 the exact count 405 rounds to Fig. 1’s 4×10² (SI approx: 486). At N=20 a single loss evaluation takes ~2.28×10¹⁹ FLOPs, whereas a meta-solution prints designs for arbitrary N in one pass.'}
          </p>
        </div>

        {/* Log-scale SVG plot */}
        <figure className="flex flex-col justify-center rounded-2xl border border-black/10 bg-white/70 p-3 dark:border-white/10 dark:bg-slate-950/50">
          <figcaption className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>{zh ? `log₁₀(FLOPs) 随粒子数爆炸曲线（k=${k}）` : `log₁₀(FLOPs) scaling curve (k=${k})`}</span>
            <span className="font-mono-tech text-[11px] text-rose-600 dark:text-rose-400">
              {`10^${Math.log10(current.flopsApprox).toFixed(2)} FLOPs`}
            </span>
          </figcaption>
          <svg viewBox="0 0 540 235" className="block w-full font-mono-tech text-[11px]" role="img" aria-label="Log FLOPs versus photon count">
            {[0, 5, 10, 15, 20].map((tick) => {
              const y = 198 - (tick / maxLog) * 172
              return (
                <g key={tick}>
                  <line x1="56" x2="516" y1={y} y2={y} stroke="currentColor" opacity={0.14} />
                  <text x="48" y={y + 4} textAnchor="end" fill="currentColor" opacity={0.75}>
                    {`1e${tick}`}
                  </text>
                </g>
              )
            })}
            {series.map((pt) => {
              const x = 70 + ((pt.nParticles - 4) / 16) * 432
              const logVal = Math.log10(pt.flopsApprox)
              const y = 198 - (logVal / maxLog) * 172
              const active = pt.nParticles === nParticles
              const isFig1Anchor = k === 3 && (pt.nParticles === 4 || pt.nParticles === 6 || pt.nParticles === 8 || pt.nParticles === 20)
              return (
                <g key={pt.nParticles} className="cursor-pointer" onClick={() => setNParticles(pt.nParticles)}>
                  <line x1={x} x2={x} y1={y} y2="198" stroke={active ? '#e11d48' : '#3b82f6'} strokeOpacity={active ? 0.45 : 0.14} strokeDasharray="3 3" />
                  <circle
                    cx={x}
                    cy={y}
                    r={active ? 7 : isFig1Anchor ? 5 : 3.5}
                    fill={active ? '#e11d48' : isFig1Anchor ? '#0f766e' : '#3b82f6'}
                    stroke="#ffffff"
                    strokeWidth={active ? 2 : 1}
                  />
                  <text x={x} y="216" textAnchor="middle" fill="currentColor" opacity={active ? 1 : 0.7} fontWeight={active ? 700 : 400}>
                    {pt.nParticles}
                  </text>
                  {isFig1Anchor && (
                    <text x={x} y={Math.max(16, y - 10)} textAnchor="middle" fontSize="9.5" fill={active ? '#e11d48' : '#0f766e'} fontWeight="700">
                      {formatSci(pt.nParticles === 4 ? pt.flopsExact : pt.flopsApprox, 1)}
                    </text>
                  )}
                </g>
              )
            })}
            <path
              d={series
                .map((pt, i) => {
                  const x = 70 + ((pt.nParticles - 4) / 16) * 432
                  const y = 198 - (Math.log10(pt.flopsApprox) / maxLog) * 172
                  return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
                })
                .join(' ')}
              fill="none"
              stroke={k === 3 ? '#e11d48' : '#2563eb'}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <text x="286" y="232" textAnchor="middle" fill="currentColor" opacity={0.75}>
              {zh ? '光子数 N（点击圆点可跳转）' : 'Photon count N (click any marker)'}
            </text>
          </svg>
        </figure>
      </div>

      {/* Interactive Fidelity Calculator (Methods p. 8) */}
      <div className="rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <strong className="text-sm text-slate-900 dark:text-white">
            {zh ? '保真度计算实验台（对照 Methods p. 8 四光子示例）' : 'State fidelity sandbox (Methods p. 8 four-photon example)'}
          </strong>
          {!fidResult.isExactPaper && (
            <button
              type="button"
              onClick={() => {
                setCoeffY(0.5)
                setNoiseAmp(0.5)
              }}
              className="cursor-pointer rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-500/20 dark:text-blue-300"
            >
              {zh ? '重置为原文数值' : 'Reset to paper example'}
            </button>
          )}
        </div>
        <MathFormula
          tex={String.raw`F_{|\mathrm{GHZ}_4\rangle}(|\psi\rangle) = \left|\frac{1}{\sqrt{2}}\cdot\frac{1}{\sqrt{2}} + \frac{1}{\sqrt{2}}\cdot\frac{1}{2} + 0\right|^2 = \frac{3 + 2\sqrt{2}}{8} \approx 0.728553`}
          display
        />
        <div className="mt-3 grid items-center gap-4 md:grid-cols-[1fr_1fr_auto]">
          <SafeSlider
            label={zh ? '|1111⟩ 相对振幅 c₁₁₁₁' : '|1111⟩ relative coeff c₁₁₁₁'}
            value={coeffY}
            min={0}
            max={1}
            step={0.05}
            digits={2}
            onChange={setCoeffY}
          />
          <SafeSlider
            label={zh ? '杂散项 |1100⟩ 振幅 c₁₁₀₀' : 'Spurious |1100⟩ coeff c₁₁₀₀'}
            value={noiseAmp}
            min={0}
            max={1}
            step={0.05}
            digits={2}
            onChange={setNoiseAmp}
          />
          <MetricTile
            label={zh ? '归一化后 F' : 'Normalized F'}
            value={fidResult.fidelity.toFixed(6)}
            hint={fidResult.isExactPaper ? (zh ? '= (3+2√2)/8 ✓' : '= (3+2√2)/8 ✓') : `‖ψ‖ = ${fidResult.norm.toFixed(3)}`}
            accent={fidResult.fidelity > 0.99 ? 'emerald' : 'blue'}
          />
        </div>
      </div>
    </SectionCard>
  )
}
