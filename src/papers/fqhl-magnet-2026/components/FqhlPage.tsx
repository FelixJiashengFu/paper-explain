import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { Readings, Slider } from '../../_shared/Study'
import {
  APPENDIX_D_ENERGIES,
  FQHL_ARXIV,
  FQHL_BIBTEX,
  FQHL_META,
  FQHL_NAV_SECTIONS,
} from '../data/fqhlData'
import {
  checkWinding,
  kappaToRs,
  magneticTranslationSign,
  normalizeAppendixDEnergy,
} from '../engine/fqhlEngine'

export function FqhlPage({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [kappa, setKappa] = useState(15)
  const [nuChoice, setNuChoice] = useState<'1/3' | '0.3'>('1/3')
  const [nPhi, setNPhi] = useState(36)
  const [antiVort, setAntiVort] = useState(2)
  const [mLat, setMLat] = useState(1)
  const [nLat, setNLat] = useState(1)

  const nu = nuChoice === '1/3' ? 1 / 3 : 0.3
  const rs = useMemo(() => kappaToRs(kappa, nu), [kappa, nu])
  const signVal = useMemo(() => magneticTranslationSign(mLat, nLat, nPhi), [mLat, nLat, nPhi])
  const wind = useMemo(() => checkWinding(nPhi + antiVort, antiVort, nPhi), [nPhi, antiVort])

  async function copyBib() {
    try {
      await navigator.clipboard.writeText(FQHL_BIBTEX)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const cardCls =
    'space-y-5 rounded-[28px] p-5 text-[15px] leading-7 text-slate-800 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]! dark:text-slate-200'
  const tint = isDark ? 0.68 : 0.82

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={FQHL_NAV_SECTIONS}
      ariaLabel={zh ? 'MagNet 2026 章节导览' : 'MagNet 2026 sections'}
      footer={
        zh
          ? `依据 Abouelkomsan & Fu (arXiv:${FQHL_ARXIV}v2, 2026-08-24; PRX Intelligence DOI ${FQHL_META.doi}) 编写；κ↔r_s 换算、磁平移相位与 Appendix D 能量归一化均在浏览器内实时计算。`
          : `Built from Abouelkomsan & Fu (arXiv:${FQHL_ARXIV}v2; PRX Intelligence DOI ${FQHL_META.doi}). κ↔r_s conversion, magnetic phases, and Appendix D normalizations run live in-browser.`
      }
    >
      {/* 00 Hero */}
      <section id="overview" className="scroll-mt-24">
        <GlassCard blur={7} tint={tint} className={cardCls}>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <GlassBadge>{FQHL_META.badge}</GlassBadge>
            <span>{FQHL_META.venue}</span>
            <span>· {FQHL_META.date}</span>
            <span>· {FQHL_META.license}</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.6rem] dark:text-white">
              {FQHL_META.title[lang]}
            </h1>
            {zh && <p className="text-sm text-slate-600 dark:text-slate-300">{FQHL_META.originalTitle}</p>}
          </div>
          <div className="text-sm">
            <strong className="text-slate-900 dark:text-white">{FQHL_META.authors}</strong>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{FQHL_META.affiliation[lang]}</p>
          </div>
          <p className="max-w-4xl">{FQHL_META.summary[lang]}</p>
          <Readings items={FQHL_META.metrics.map((m) => [m.label[lang], m.value[lang]])} />
          <div className="flex flex-wrap gap-2">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={FQHL_META.doiUrl} target="_blank" rel="noreferrer">{zh ? 'PRX Intelligence 原文' : 'PRX Intelligence'}</a>
            </GlassButton>
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={`https://arxiv.org/abs/${FQHL_ARXIV}`} target="_blank" rel="noreferrer">arXiv:{FQHL_ARXIV}</a>
            </GlassButton>
            <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} onClick={copyBib}>
              {copied ? (zh ? '已复制' : 'Copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </GlassButton>
          </div>
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs leading-5 text-emerald-900 dark:text-emerald-200">
            {zh
              ? '时效更新核查：2026 年 2 月 arXiv 首发后，该论文已于 2026 年 8 月更新至 v2 并正式发表于 PRX Intelligence（DOI: 10.1103/9qlr-jp6x）。'
              : 'Status update: originally posted on arXiv in Feb 2026, updated to v2 on 24 Aug 2026 and published in PRX Intelligence (DOI: 10.1103/9qlr-jp6x).'}
          </div>
        </GlassCard>
      </section>

      {/* 01 MagNet & Magnetic Translation */}
      <section id="magnet-ansatz" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">01</span>
            <span>{zh ? '环面磁平移边界与可学习零点 MagNet 架构（Eqs. 3–8）' : 'Magnetic translations & MagNet zero-map ansatz'}</span>
          </h2>
          <MathFormula
            tex={String.raw`\phi_j^n(\mathbf{r}_i; \{\mathbf{r}_{\neq i}\}) = F_j^n(\mathbf{r}_i; \{\mathbf{r}_{\neq i}\}) \prod_{\alpha=1}^{N_\phi} f\!\Big(z_i - \eta_j^{(n,\alpha)}(\{\mathbf{r}\})\Big), \qquad e^{i\xi_{\mathbf{L}}(\mathbf{r})} = (-1)^{N_\phi(mn+m+n)} e^{i(\mathbf{r}\times\mathbf{L})/2\ell_B^2}`}
            display
          />
          <p className="text-sm leading-7">
            {zh
              ? '如果零点 η_j^(n,α) 是常数，χ 仅张成最低朗道能级（LLL）全纯轨道；MagNet 用 4 层自注意力（N_heads=4, d_L=256, N_det=2, KFAC 优化 15–20M 步）将 η 升级为依赖全体坐标的周期对称函数，自然引入反全纯 z̄ 依赖与任意高朗道能级混合，无需截断。'
              : 'Constant zeros η span only holomorphic LLL orbitals. MagNet’s 4-layer self-attention (N_heads=4, d_L=256, N_det=2, KFAC for 15–20M steps) promotes η to symmetric many-body functions of all coordinates, capturing non-holomorphic LL mixing without truncation.'}
          </p>
          <div className="grid gap-4 rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 md:grid-cols-2 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="space-y-3">
              <Slider label={zh ? '磁通量子数 N_φ' : 'Flux quanta N_φ'} value={nPhi} min={3} max={40} onChange={setNPhi} />
              <Slider label={zh ? '涡旋-反涡旋对数 N_z̄' : 'Vortex–antivortex pairs'} value={antiVort} min={0} max={8} onChange={setAntiVort} />
              <div className="grid grid-cols-2 gap-3">
                <Slider label="m (L₁)" value={mLat} min={0} max={3} onChange={setMLat} />
                <Slider label="n (L₂)" value={nLat} min={0} max={3} onChange={setNLat} />
              </div>
            </div>
            <Readings
              items={[
                [zh ? '磁平移符号因子' : 'MT sign factor', signVal > 0 ? '+1' : '−1'],
                [zh ? '正涡旋数 N_z' : 'Vortices N_z', String(nPhi + antiVort)],
                [zh ? '净绕数 N_z − N_z̄' : 'Net winding W', String(wind.netWinding)],
                [zh ? '拓扑约束 W = N_φ' : 'Matches N_φ?', wind.valid ? '✓ OK' : '✗ Invalid'],
              ]}
            />
          </div>
        </GlassCard>
      </section>

      {/* 02 Kappa-rs Phase Explorer */}
      <section id="phase-lab" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">02</span>
            <span>{zh ? '朗道能级混合 κ ↔ r_s 换算与 ν = 1/3 晶化窗口对比' : 'LL-mixing κ ↔ r_s & ν = 1/3 phase window'}</span>
          </h2>
          <MathFormula tex={String.raw`\kappa = \frac{U}{K} = \frac{e^2/(4\pi\epsilon\ell_B)}{\hbar\omega_c} = r_s \sqrt{\frac{\nu}{2}}`} display />
          <div className="flex flex-wrap items-center gap-3">
            <GlassTabs aria-label={zh ? '填充因子选择' : 'Filling factor'} value={nuChoice} onValueChange={(v) => setNuChoice(v as '1/3' | '0.3')} options={[{ value: '1/3', label: 'ν = 1/3 (N_φ=36)' }, { value: '0.3', label: 'ν = 0.3 (N_φ=40)' }]} />
          </div>
          <Slider label={zh ? 'LL 混合强度 κ = U/K' : 'LL mixing κ = U/K'} value={kappa} min={1} max={24} step={0.5} digits={1} onChange={setKappa} />
          <Readings
            items={[
              ['ν', nuChoice],
              ['κ', kappa.toFixed(1)],
              ['r_s = κ√(2/ν)', rs.toFixed(2)],
              [
                zh ? 'MagNet 判定' : 'MagNet regime',
                nuChoice === '0.3'
                  ? kappa >= 9 ? (zh ? '已晶化 (9)' : 'Crystal (≥9)') : (zh ? '未测' : 'Untested')
                  : kappa >= 20 ? (zh ? '长程晶化' : 'Crystal') : kappa >= 12 ? (zh ? '初萌序窗口' : 'Incipient/trans.') : (zh ? 'FQH 液体' : 'FQH liquid'),
              ],
            ]}
          />
          {/* Horizontal phase window SVG */}
          <svg viewBox="0 0 600 130" className="block w-full rounded-2xl border border-black/10 bg-white/75 p-2 font-mono-tech text-[11px] dark:border-white/10 dark:bg-slate-950/50" role="img" aria-label="nu=1/3 crystallization threshold comparison">
            <line x1="60" x2="560" y1="98" y2="98" stroke="currentColor" opacity={0.3} />
            {[0, 5, 10, 15, 20, 25].map((t) => {
              const x = 60 + (t / 25) * 500
              return (
                <g key={t}>
                  <line x1={x} x2={x} y1="94" y2="102" stroke="currentColor" opacity={0.4} />
                  <text x={x} y="118" textAnchor="middle" fill="currentColor">{t}</text>
                </g>
              )
            })}
            {/* Price 1993 */}
            <circle cx={60 + (9 / 25) * 500} cy="28" r="6" fill="#64748b" />
            <text x={60 + (9 / 25) * 500 + 10} y="32" fill="currentColor" fontSize="10.5">Price 1993 (κ≈9, r_s≈22)</text>
            {/* Zhao DMC 2018 */}
            <line x1="60" x2={60 + (18 / 25) * 500} y1="52" y2="52" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
            <text x={60 + (18 / 25) * 500 + 8} y="56" fill="#1d4ed8" fontSize="10.5">DMC 2018 (no crystal ≤18)</text>
            {/* MagNet 2026 */}
            <rect x={60 + (15 / 25) * 500} y="70" width={(5 / 25) * 500} height="14" rx="4" fill="#059669" />
            <text x={60 + (15 / 25) * 500 - 8} y="81" textAnchor="end" fill="#047857" fontSize="10.5" fontWeight="700">MagNet 2026 (κ∈[15,20])</text>
            {/* Live cursor */}
            <line x1={60 + (kappa / 25) * 500} x2={60 + (kappa / 25) * 500} y1="12" y2="98" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
        </GlassCard>
      </section>

      {/* 03 Appendix D Table & Limits */}
      <section id="energies" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">03</span>
            <span>{zh ? 'Appendix D 变分能量表（ν=1/3）与未解问题' : 'Appendix D energies (ν=1/3) & open questions'}</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className="w-full text-left text-xs tabular-nums">
              <caption className="bg-slate-500/5 px-3.5 py-2 text-left font-semibold">
                {zh ? '不含有限环面 Madelung 常数，单位 ħω_c 及库仑尺度 U=κħω_c' : 'Excl. Madelung constant; ħω_c and Coulomb U = κħω_c'}
              </caption>
              <thead className="bg-slate-500/10">
                <tr>
                  <th className="px-3 py-2">κ</th>
                  <th className="px-3 py-2">N=9 (ħω_c)</th>
                  <th className="px-3 py-2">N=12 (ħω_c)</th>
                  <th className="px-3 py-2">E/(12U)</th>
                  <th className="px-3 py-2">{zh ? '结构因子相态' : 'S(K) phase'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {APPENDIX_D_ENERGIES.map((row) => {
                  const norm = normalizeAppendixDEnergy(row.n12, 12, row.kappa)
                  return (
                    <tr key={row.kappa} className={row.kappa === 20 ? 'bg-emerald-500/10 font-semibold' : ''}>
                      <td className="px-3 py-2 font-mono-tech">{row.kappa}</td>
                      <td className="px-3 py-2 font-mono-tech">{`${row.n9} (${row.n9Err})`}</td>
                      <td className="px-3 py-2 font-mono-tech">{`${row.n12} (${row.n12Err})`}</td>
                      <td className="px-3 py-2 font-mono-tech">{norm.perElectronU.toFixed(5)}</td>
                      <td className="px-3 py-2">{row.phase[lang]}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-6 text-slate-600 dark:text-slate-400">
            {zh
              ? '诚实边界（原文 Discussion）：虽然 κ=20 出现与 N 近似线性的 S(K) 布拉格峰，但晶体相的精确本质尚未定论（平庸 Wigner 晶体 vs 复合费米子晶体 vs 量子化霍尔晶体？）。此外研究仅覆盖 N=9, 12、自旋完全极化、无无序零厚度二维平面，且仅算了 ν=1/3 与 ν=0.3（未涉及其它填充如 2/5, 1/5）。'
              : 'Honest limits (Discussion): although S(K) scales nearly linearly with N at κ=20, the crystal’s exact identity (Wigner vs composite-fermion vs Hall crystal) remains open. Runs cover idealized spinless, disorder-free, zero-thickness planes at N=9, 12 and ν=1/3, 0.3 only.'}
          </p>
        </GlassCard>
      </section>
    </PaperWalkthroughShell>
  )
}

export default FqhlPage
