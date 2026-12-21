import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { Readings, Slider } from '../../_shared/Study'
import {
  FNQS_BENCHMARK_SUMMARY,
  FNQS_BIBTEX,
  FNQS_HF_URL,
  FNQS_META,
  FNQS_NAV_SECTIONS,
  FNQS_OOD_POINTS,
} from '../data/fnqsData'
import {
  RTFIM_ETA_EXACT,
  multiSystemSrVariance,
  rtfimCriticalCorr,
  scaledCollapsePoint,
  tfimExactEnergyPerSpin,
  tfimFidelitySusceptibility,
  tfimMagnetizationSqThermo,
} from '../engine/fnqsEngine'

const SIZES = [40, 80, 100] as const
const SIZE_COLORS: Record<number, string> = { 40: '#2563eb', 80: '#d97706', 100: '#059669' }

export function FnqsPage({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [hc, setHc] = useState(1.0)
  const [nu, setNu] = useState(1.0)
  const [hQuery, setHQuery] = useState(1.0)
  const [numR, setNumR] = useState(100)
  const [viewMode, setViewMode] = useState<'collapse' | 'raw'>('collapse')

  const hGrid = useMemo(() => Array.from({ length: 41 }, (_, i) => 0.8 + i * 0.01), [])
  const srVar = useMemo(() => multiSystemSrVariance(10_000, numR), [numR])
  const rGrid = useMemo(() => [1, 2, 4, 8, 12, 16, 24, 32], [])

  async function copyBib() {
    try {
      await navigator.clipboard.writeText(FNQS_BIBTEX)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  // Collapse plot coordinate mapping
  const xMin = viewMode === 'collapse' ? -8 : 0.8
  const xMax = viewMode === 'collapse' ? 8 : 1.2
  const yMax = useMemo(() => {
    if (viewMode === 'raw') {
      return Math.max(...SIZES.map((n) => tfimFidelitySusceptibility(n, 1.0))) * 1.1
    }
    return Math.max(...SIZES.map((n) => scaledCollapsePoint(n, 1.0, hc, nu).y)) * 1.15
  }, [viewMode, hc, nu])

  const cardCls =
    'space-y-5 rounded-[28px] p-5 text-[15px] leading-7 text-slate-800 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]! dark:text-slate-200'
  const tint = isDark ? 0.68 : 0.82

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={FNQS_NAV_SECTIONS}
      ariaLabel={zh ? 'FNQS 2025 章节导览' : 'FNQS 2025 sections'}
      footer={
        zh
          ? `依据 Rende et al., Nature Communications 16, 7213 (2025) · DOI ${FNQS_META.doi}；TFIM 能量、保真度磁化率 χ(h/J) 与有限尺寸坍缩均通过精确 Jordan–Wigner 自由费米子在浏览器内计算。`
          : `Built from Rende et al., Nature Communications 16, 7213 (2025) · DOI ${FNQS_META.doi}. Exact Jordan–Wigner TFIM energies, χ(h/J), and finite-size collapse run live in-browser.`
      }
    >
      {/* 00 Hero */}
      <section id="overview" className="scroll-mt-24">
        <GlassCard blur={7} tint={tint} className={cardCls}>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <GlassBadge>{FNQS_META.badge}</GlassBadge>
            <span>{FNQS_META.venue}</span>
            <span>· {FNQS_META.date}</span>
            <span>· {FNQS_META.license}</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.6rem] dark:text-white">
              {FNQS_META.title[lang]}
            </h1>
            {zh && <p className="text-sm text-slate-600 dark:text-slate-300">{FNQS_META.originalTitle}</p>}
          </div>
          <div className="text-sm">
            <strong className="text-slate-900 dark:text-white">{FNQS_META.authors}</strong>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{FNQS_META.affiliation[lang]}</p>
          </div>
          <p className="max-w-4xl">{FNQS_META.summary[lang]}</p>
          <Readings items={FNQS_META.metrics.map((m) => [m.label[lang], m.value[lang]])} />
          <div className="flex flex-wrap gap-2">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={FNQS_META.doiUrl} target="_blank" rel="noreferrer">{zh ? 'Nature Commun. 原文' : 'Article DOI'}</a>
            </GlassButton>
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={FNQS_HF_URL} target="_blank" rel="noreferrer">Hugging Face: nqs-models</a>
            </GlassButton>
            <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} onClick={copyBib}>
              {copied ? (zh ? '已复制' : 'Copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </GlassButton>
          </div>
        </GlassCard>
      </section>

      {/* 01 Multi-system SR & Chi */}
      <section id="equations" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">01</span>
            <span>{zh ? '多模态条件化、多系统 SR 与广义保真度磁化率' : 'Conditioning, multi-system SR & generalized χ_ij(γ)'}</span>
          </h2>
          <MathFormula
            tex={String.raw`\mathcal{L}(\theta) = \int d\boldsymbol{\gamma}\,\mathcal{P}(\boldsymbol{\gamma})\,\frac{\langle \psi_\theta(\boldsymbol{\gamma})|\hat{H}_{\boldsymbol{\gamma}}|\psi_\theta(\boldsymbol{\gamma})\rangle}{\langle \psi_\theta(\boldsymbol{\gamma})|\psi_\theta(\boldsymbol{\gamma})\rangle}, \qquad \boldsymbol{\delta\theta} = -\eta(\mathcal{S} + \lambda\mathbb{I})^{-1}\mathcal{G}`}
            display
          />
          <MathFormula
            tex={String.raw`\chi_{ij}(\boldsymbol{\gamma}) = \Re\!\left\{\langle \hat{\mathcal{O}}_{\boldsymbol{\gamma},i}^\dagger \hat{\mathcal{O}}_{\boldsymbol{\gamma},j}\rangle_{\boldsymbol{\gamma}} - \langle \hat{\mathcal{O}}_{\boldsymbol{\gamma},i}^\dagger\rangle_{\boldsymbol{\gamma}}\langle \hat{\mathcal{O}}_{\boldsymbol{\gamma},j}\rangle_{\boldsymbol{\gamma}}\right\}, \quad \hat{\mathcal{O}}_{\boldsymbol{\gamma},i} = \frac{\partial \operatorname{Log}\psi_\theta(\boldsymbol{\sigma}\mid\boldsymbol{\gamma})}{\partial \gamma^{(i)}}`}
            display
          />
          <div className="grid gap-4 rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 md:grid-cols-[1fr_1.1fr] dark:border-white/10 dark:bg-white/[0.04]">
            <div className="space-y-3">
              <strong className="block text-sm">
                {zh ? '固定总采样预算 M = 10,000 下的 P(γ) 加权方差对比（Eqs. 10–17）' : 'Fixed-budget M=10,000 SR variance: P(γ)-weighted vs unweighted'}
              </strong>
              <Slider label={zh ? '联合训练哈密顿量数 R' : 'Hamiltonians R'} value={numR} min={5} max={2000} step={5} onChange={setNumR} />
              <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
                {zh
                  ? '仅修改 ViT 的 Embedding 层：O(1) 耦合（如 h/J）直接拼接到每个晶格 patch；O(N) 无序场 h_i 则用双嵌入矩阵各投至 ℝ^(d/2) 再拼接。P(γ) 加权平均 QGT 防止方差随 R 爆炸。'
                  : 'Only the ViT embedding changes: O(1) couplings concatenate to every patch, while O(N) disorder fields use dual embeddings into ℝ^(d/2). Weighting S by P(γ) keeps variance bounded as R grows.'}
              </p>
            </div>
            <Readings
              items={[
                [zh ? '每体系样本 M/R' : 'Samples/system', srVar.samplesPerSystem.toFixed(1)],
                [zh ? 'P(γ) 加权方差' : 'Weighted var', srVar.weightedRelVar.toExponential(1)],
                [zh ? '无加权方差' : 'Unweighted var', srVar.unweightedRelVar.toExponential(2)],
                [zh ? '方差放大倍数 R²' : 'Blowup R²', `${srVar.ratio.toLocaleString('en-US')}×`],
              ]}
            />
          </div>
        </GlassCard>
      </section>

      {/* 02 TFIM Collapse & RTFIM */}
      <section id="tfim-lab" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">02</span>
            <span>{zh ? '1D TFIM 保真度磁化率标度坍缩 & RTFIM 临界关联实验' : '1D TFIM fidelity susceptibility collapse & RTFIM lab'}</span>
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <GlassTabs
              aria-label={zh ? '磁化率视图模式' : 'Susceptibility view mode'}
              value={viewMode}
              onValueChange={(v) => setViewMode(v as 'collapse' | 'raw')}
              options={[
                { value: 'collapse', label: zh ? '有限尺寸标度坍缩 χ/N^(2/ν)' : 'Scaling collapse χ/N^(2/ν)' },
                { value: 'raw', label: zh ? '原始磁化率 χ(N, h/J)' : 'Raw χ(N, h/J)' },
              ]}
            />
            <button
              type="button"
              onClick={() => {
                setHc(1.0)
                setNu(1.0)
              }}
              className="cursor-pointer rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300"
            >
              {zh ? '对齐论文临界值 (h_c=1.00, ν=1.00)' : 'Snap to paper (h_c=1.00, ν=1.00)'}
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Slider label="h_c / J" value={hc} min={0.9} max={1.1} step={0.01} digits={2} onChange={setHc} />
            <Slider label={zh ? '临界指数 ν' : 'Exponent ν'} value={nu} min={0.7} max={1.4} step={0.02} digits={2} onChange={setNu} />
            <Slider label={zh ? '查询点 h / J' : 'Query h / J'} value={hQuery} min={0.8} max={1.2} step={0.01} digits={2} onChange={setHQuery} />
          </div>
          <Readings
            items={[
              ['E₀/N (N=100)', tfimExactEnergyPerSpin(100, hQuery).toFixed(5)],
              [zh ? '热力学 m²' : 'Thermo m²', tfimMagnetizationSqThermo(hQuery).toFixed(4)],
              ['χ (N=40)', tfimFidelitySusceptibility(40, hQuery).toFixed(2)],
              ['χ (N=100)', tfimFidelitySusceptibility(100, hQuery).toFixed(2)],
            ]}
          />
          <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
            <figure className="rounded-2xl border border-black/10 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-950/50">
              <figcaption className="mb-2 text-xs font-semibold">
                {viewMode === 'collapse'
                  ? zh ? '调整 (h_c, ν) 令 N=40, 80, 100 三条曲线重合（论文：h_c=1.00(1), ν=1.00(2)）' : 'Tune (h_c, ν) to collapse N=40, 80, 100 curves'
                  : zh ? '原始保真度磁化率峰值按 N² 发散' : 'Raw χ peak diverges as N²'}
              </figcaption>
              <svg viewBox="0 0 520 225" className="block w-full font-mono-tech text-[11px]" role="img" aria-label="TFIM fidelity susceptibility collapse">
                <line x1="48" x2="500" y1="190" y2="190" stroke="currentColor" opacity={0.25} />
                <line x1="274" x2="274" y1="16" y2="190" stroke="currentColor" opacity={0.18} strokeDasharray="4 4" />
                {SIZES.map((n) => {
                  const pts = hGrid
                    .map((h) => {
                      const sc = scaledCollapsePoint(n, h, hc, nu)
                      const xv = viewMode === 'collapse' ? sc.x : h
                      const yv = viewMode === 'collapse' ? sc.y : sc.chiRaw
                      if (xv < xMin || xv > xMax) return null
                      const px = 48 + ((xv - xMin) / (xMax - xMin)) * 452
                      const py = 190 - Math.min(1, yv / yMax) * 168
                      return [px, py] as const
                    })
                    .filter((p): p is readonly [number, number] => p !== null)
                  if (pts.length < 2) return null
                  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
                  return <path key={n} d={d} fill="none" stroke={SIZE_COLORS[n]} strokeWidth={2.5} opacity={0.9} />
                })}
                <text x="274" y="214" textAnchor="middle" fill="currentColor" opacity={0.75}>
                  {viewMode === 'collapse' ? `(h/J − h_c) · N^(1/ν)` : 'h / J'}
                </text>
              </svg>
              <div className="flex justify-center gap-4 text-[11px] font-semibold">
                {SIZES.map((n) => (
                  <span key={n} style={{ color: SIZE_COLORS[n] }}>{`— N = ${n}`}</span>
                ))}
              </div>
            </figure>

            <div className="rounded-2xl border border-black/10 bg-white/60 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-2 text-xs font-semibold">
                {zh ? `1D 随机 TFIM 临界关联理论幂律（h₀=1, η=${RTFIM_ETA_EXACT.toFixed(4)}）` : `1D RTFIM critical decay (h₀=1, η=${RTFIM_ETA_EXACT.toFixed(4)})`}
              </div>
              <MathFormula tex={String.raw`C_{\mathrm{av}}(r) \propto r^{-\eta}, \qquad \eta = \frac{3 - \sqrt{5}}{2} \approx 0.382`} display />
              <div className="grid grid-cols-4 gap-1.5 text-center font-mono-tech text-[11px]">
                {rGrid.map((r) => (
                  <div key={r} className="rounded-lg bg-slate-500/10 py-1.5">
                    <div className="text-[10px] text-slate-500">{`r=${r}`}</div>
                    <div className="font-bold text-blue-700 dark:text-blue-300">{rtfimCriticalCorr(r).toFixed(3)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 03 OOD & Summary */}
      <section id="ood" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">03</span>
            <span>{zh ? 'J₂L = J₂R 分布外（OOD）误差与核心基准表' : 'OOD breakdown & benchmark summary'}</span>
          </h2>
          <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
            <figure className="rounded-2xl border border-black/10 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-950/50">
              <figcaption className="mb-2 text-xs font-semibold">
                {zh ? '沿未见对角线 J₂L=J₂R 的相对能量误差量级（6×6）' : 'OOD relative energy error along J₂L=J₂R (6×6)'}
              </figcaption>
              <svg viewBox="0 0 380 185" className="block w-full font-mono-tech text-[11px]" role="img" aria-label="FNQS OOD error curve">
                {[-5, -4, -3, -2, -1].map((exp) => {
                  const y = 20 + ((-1 - exp) / 4) * 130
                  return (
                    <g key={exp}>
                      <line x1="56" x2="352" y1={y} y2={y} stroke="currentColor" opacity={0.14} />
                      <text x="48" y={y + 4} textAnchor="end" fill="currentColor" opacity={0.75}>{`1e${exp}`}</text>
                    </g>
                  )
                })}
                <path
                  d={FNQS_OOD_POINTS.map((p, i) => {
                    const x = 80 + ((p.j2 - 0.1) / 0.5) * 250
                    const y = 20 + ((-1 - Math.log10(p.relErrOrder)) / 4) * 130
                    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
                  }).join(' ')}
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth={2.6}
                />
                {FNQS_OOD_POINTS.map((p) => {
                  const x = 80 + ((p.j2 - 0.1) / 0.5) * 250
                  const y = 20 + ((-1 - Math.log10(p.relErrOrder)) / 4) * 130
                  return (
                    <g key={p.j2}>
                      <circle cx={x} cy={y} r={5} fill="#e11d48" stroke="#fff" strokeWidth={1.5} />
                      <text x={x} y="168" textAnchor="middle" fill="currentColor">{`J₂=${p.j2}`}</text>
                      <text x={x} y={y - 9} textAnchor="middle" fontSize="9.5" fill="#be123c" fontWeight="700">{p.label}</text>
                    </g>
                  )
                })}
              </svg>
            </figure>
            <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-500/10">
                  <tr>
                    <th className="px-3 py-2">{zh ? '模型' : 'Model'}</th>
                    <th className="px-3 py-2">{zh ? '主要结果' : 'Key results'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 dark:divide-white/10">
                  {FNQS_BENCHMARK_SUMMARY.map((row) => (
                    <tr key={row.model}>
                      <td className="px-3 py-2 align-top font-semibold">
                        <div>{row.model}</div>
                        <div className="font-mono-tech text-[10.5px] font-normal text-slate-500">{row.setup}</div>
                      </td>
                      <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{row.result[lang]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs leading-6 text-slate-600 dark:text-slate-400">
            {zh
              ? '核查与局限：正文中未直接列出 ViT 隐藏维度/层数/参数量 P 与学习率超参（位于补充信息）；所有定量泛化结果均为零样本（未含微调加速倍数表）；Eq. (15) TDVP 推导假设实参数而末层为复权重；推广至费米子、分子与含时演化仍属未来方向。'
              : 'Provenance & limits: exact ViT width/layers/param count P and learning rates are not printed in the main HTML (likely in SI). All reported generalization results are zero-shot; Eq. (15) assumes real parameters while the final layer is complex; fermionic, molecular, and real-time extensions remain open.'}
          </p>
        </GlassCard>
      </section>
    </PaperWalkthroughShell>
  )
}

export default FnqsPage
