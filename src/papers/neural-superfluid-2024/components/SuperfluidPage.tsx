import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { Readings, Slider } from '../../_shared/Study'
import {
  SUPERFLUID_ARXIV,
  SUPERFLUID_BIBTEX,
  SUPERFLUID_META,
  SUPERFLUID_NAV_SECTIONS,
  TABLE_IV_ENERGIES,
  TABLE_I_CONDENSATE,
} from '../data/superfluidData'
import {
  DELTA_BCS_UNITARITY,
  DELTA_GORKOV_UNITARITY,
  formatBinomial,
  oddEvenPairingGap,
  poschlTeller,
  ufgScales,
  verifyCauchyBinet,
} from '../engine/superfluidEngine'

export function SuperfluidPage({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [pPairs, setPPairs] = useState(2)
  const [rankM, setRankM] = useState(5)
  const [bigP, setBigP] = useState(20)
  const [bigM, setBigM] = useState(200)
  const [mu, setMu] = useState(12)
  const [rs, setRs] = useState(1.0)

  const effectiveM = Math.max(pPairs, rankM)
  const cb = useMemo(() => verifyCauchyBinet(pPairs, effectiveM), [pPairs, effectiveM])
  const scales = useMemo(() => ufgScales(rs, mu), [rs, mu])
  const rGrid = useMemo(() => Array.from({ length: 61 }, (_, i) => (i / 60) * 0.5), [])

  async function copyBib() {
    try {
      await navigator.clipboard.writeText(SUPERFLUID_BIBTEX)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const cardCls =
    'space-y-5 rounded-[28px] p-5 text-[15px] leading-7 text-slate-800 sm:p-8 [&>canvas]:max-w-[calc(100%+16px)]! dark:text-slate-200'
  const tint = isDark ? 0.68 : 0.82
  const u0 = Math.abs(poschlTeller(0, mu, 1))

  return (
    <PaperWalkthroughShell
      lang={lang}
      isDark={isDark}
      sections={SUPERFLUID_NAV_SECTIONS}
      ariaLabel={zh ? 'Superfluid 2024 章节导览' : 'Superfluid 2024 sections'}
      footer={
        zh
          ? `依据 Lou et al., Phys. Rev. X 14, 021030 (2024) · arXiv:${SUPERFLUID_ARXIV}v4 构建；Cauchy–Binet 行列式等价、Pöschl–Teller 势与 Table IV 配对能隙均在浏览器内精确复算。`
          : `Built from Lou et al., Phys. Rev. X 14, 021030 (2024) · arXiv:${SUPERFLUID_ARXIV}v4. Cauchy–Binet expansion, Pöschl–Teller potential, and Table IV gaps run live in-browser.`
      }
    >
      {/* 00 Hero */}
      <section id="overview" className="scroll-mt-24">
        <GlassCard blur={7} tint={tint} className={cardCls}>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <GlassBadge>{SUPERFLUID_META.badge}</GlassBadge>
            <span>{SUPERFLUID_META.venue}</span>
            <span>· {SUPERFLUID_META.date}</span>
            <span>· {SUPERFLUID_META.license}</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.6rem] dark:text-white">
              {SUPERFLUID_META.title[lang]}
            </h1>
            {zh && <p className="text-sm text-slate-600 dark:text-slate-300">{SUPERFLUID_META.originalTitle}</p>}
          </div>
          <div className="text-sm">
            <strong className="text-slate-900 dark:text-white">{SUPERFLUID_META.authors}</strong>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{SUPERFLUID_META.affiliation[lang]}</p>
          </div>
          <p className="max-w-4xl">{SUPERFLUID_META.summary[lang]}</p>
          <Readings items={SUPERFLUID_META.metrics.map((m) => [m.label[lang], m.value[lang]])} />
          <div className="flex flex-wrap gap-2">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={SUPERFLUID_META.doiUrl} target="_blank" rel="noreferrer">{zh ? 'PRX 原文' : 'PRX DOI'}</a>
            </GlassButton>
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={`https://arxiv.org/abs/${SUPERFLUID_ARXIV}`} target="_blank" rel="noreferrer">arXiv:{SUPERFLUID_ARXIV}</a>
            </GlassButton>
            <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} onClick={copyBib}>
              {copied ? (zh ? '已复制' : 'Copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </GlassButton>
          </div>
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs leading-5 text-amber-900 dark:text-amber-200">
            {zh
              ? '事实核查：本文全部模拟严格在幺正点（v₀=1, a_s→∞）进行，不包含 BCS–BEC 全交叉能量表；实算波函数为 AGPs 单态配对行列式，Pfaffian 仅在 Discussion 中作为未来推广至三重态/非 s 波超流的方案提及。'
              : 'Fact check: all simulations sit strictly at unitarity (v₀=1, a_s→∞) without a BCS–BEC crossover energy table. The ansatz used is AGPs (singlet pairing), while Pfaffian is discussed only as future work for triplet / non-s-wave pairing.'}
          </div>
        </GlassCard>
      </section>

      {/* 01 Cauchy-Binet Lab */}
      <section id="cauchy-binet" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">01</span>
            <span>{zh ? '为什么 1 个 AGPs 行列式顶得上 10²⁷ 个 Slater？（Cauchy–Binet）' : 'Why 1 AGPs determinant equals 10²⁷ Slaters (Cauchy–Binet)'}</span>
          </h2>
          <MathFormula
            tex={String.raw`\det\!\big[\varphi(\mathbf{r}_i^\uparrow, \mathbf{r}_j^\downarrow)\big] = \det\!\big[\boldsymbol{\phi}^{\uparrow T}\boldsymbol{\phi}^\downarrow\big] = \sum_{1 \le j_1 < \dots < j_p \le M} \det[\boldsymbol{\phi}^\uparrow_J]\det[\boldsymbol{\phi}^\downarrow_J]`}
            display
          />
          <div className="grid gap-4 rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 lg:grid-cols-2 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="space-y-3">
              <strong className="block text-sm">{zh ? '小矩阵精确验证（Eqs. 28–30）' : 'Live small-matrix verifier (Eqs. 28–30)'}</strong>
              <Slider label={zh ? '电子对数 p = N/2' : 'Pairs p = N/2'} value={pPairs} min={1} max={3} onChange={setPPairs} />
              <Slider label={zh ? '双粒子秩 M (≥ p)' : 'Geminal rank M (≥ p)'} value={effectiveM} min={pPairs} max={6} onChange={setRankM} />
              <Readings
                items={[
                  ['det(φ↑ᵀφ↓)', cb.detGeminal.toFixed(5)],
                  ['Σ det(J)', cb.cauchyBinetSum.toFixed(5)],
                  [zh ? '绝对误差' : 'Abs diff', cb.absDiff.toExponential(1)],
                  [zh ? '展开项数 C(M,p)' : 'Terms C(M,p)', String(cb.termCount)],
                ]}
              />
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {cb.collapsedToSingleSlater
                  ? zh ? '当 M = p 时退化为单个块对角 Slater FermiNet 行列式！' : 'At M = p, AGPs collapses to a single block-diagonal Slater FermiNet determinant!'
                  : zh ? '提高秩 M 立即指数级增加等价 Slater 行列式乘积个数，而网络仍只需计算 1 个 p×p 行列式。' : 'Raising rank M explodes the equivalent Slater sum while evaluating just one p×p determinant.'}
              </p>
            </div>
            <div className="space-y-3">
              <strong className="block text-sm">{zh ? '论文尺度组合爆炸 C(M, p)（Footnote 55）' : 'Paper-scale C(M, p) gauge (Footnote 55)'}</strong>
              <Slider label={zh ? '特征维 M (≤ n_L=512)' : 'Rank M (≤ 512)'} value={bigM} min={20} max={512} step={4} onChange={setBigM} />
              <Slider label={zh ? '电子对数 p = N/2' : 'Pairs p = N/2'} value={bigP} min={4} max={33} onChange={setBigP} />
              <Readings
                items={[
                  [zh ? '对应体系 N=2p' : 'Particles N=2p', String(bigP * 2)],
                  [zh ? '等价 Slater 项数' : 'Slater terms', formatBinomial(bigM, bigP)],
                  [zh ? '论文示例 C(200,20)' : 'Paper C(200,20)', formatBinomial(200, 20)],
                  [zh ? '网络层宽 n_L / L' : 'Width n_L / L', '512 / 4 (D=32)'],
                ]}
              />
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 02 Poschl-Teller Potential */}
      <section id="potential" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">02</span>
            <span>{zh ? 'Pöschl–Teller 幺正吸引势与有限力程效应（Eqs. 32–33）' : 'Pöschl–Teller unitary potential & effective range'}</span>
          </h2>
          <MathFormula tex={String.raw`U(r) = -\frac{2v_0\mu^2}{\cosh^2(\mu r)}, \qquad v_0 = 1 \implies a_s \to \infty,\quad r_e = \frac{2}{\mu}`} display />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setRs(1.0); setMu(12) }} className="cursor-pointer rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
              {zh ? '论文预设 1：r_s=1, μ=12 (k_Fr_e=0.32)' : 'Preset 1: r_s=1, μ=12 (k_Fr_e=0.32)'}
            </button>
            <button type="button" onClick={() => { setRs(Number(Math.pow((9 * Math.PI) / 4, 1 / 3).toFixed(2))); setMu(12) }} className="cursor-pointer rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              {zh ? '论文预设 2：k_F=1, μ=12 (k_Fr_e=0.17)' : 'Preset 2: k_F=1, μ=12 (k_Fr_e=0.17)'}
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Slider label={zh ? '势阱陡度 μ' : 'Inverse range μ'} value={mu} min={4} max={24} step={1} onChange={setMu} />
            <Slider label="r_s" value={rs} min={0.8} max={2.5} step={0.02} digits={2} onChange={setRs} />
          </div>
          <Readings
            items={[
              ['k_F', scales.kF.toFixed(4)],
              ['E_FG (Ha)', scales.eFG.toFixed(4)],
              ['r_e = 2/μ', scales.effectiveRange.toFixed(4)],
              ['k_F · r_e', scales.kFre.toFixed(3)],
            ]}
          />
          <svg viewBox="0 0 540 165" className="block w-full rounded-2xl border border-black/10 bg-white/75 p-2 font-mono-tech text-[11px] dark:border-white/10 dark:bg-slate-950/50" role="img" aria-label="Poschl-Teller potential">
            <line x1="56" x2="516" y1="22" y2="22" stroke="currentColor" opacity={0.3} />
            <path
              d={rGrid
                .map((r, i) => {
                  const x = 56 + (r / 0.5) * 460
                  const y = 22 + (Math.abs(poschlTeller(r, mu, 1)) / u0) * 118
                  return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
                })
                .join(' ')}
              fill="none"
              stroke="#2563eb"
              strokeWidth={2.6}
            />
            <text x="48" y="26" textAnchor="end" fill="currentColor">0</text>
            <text x="48" y="142" textAnchor="end" fill="currentColor">{`−${Math.round(u0)}`}</text>
            <text x="286" y="158" textAnchor="middle" fill="currentColor" opacity={0.75}>r (Bohr)</text>
          </svg>
        </GlassCard>
      </section>

      {/* 03 Table IV & Table I */}
      <section id="tables" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">03</span>
            <span>{zh ? 'Table IV 配对能隙与 Table I 超流凝聚分数核验' : 'Table IV pairing gap & Table I condensate fraction'}</span>
          </h2>
          <MathFormula
            tex={String.raw`\Delta = (-1)^N\!\left(E(N+1) - \tfrac{1}{2}[E(N)+E(N+2)]\right), \quad \Delta_{\mathrm{BCS}} = 1.804\,E_{\mathrm{FG}}, \quad \Delta_{\mathrm{Gorkov}} = 0.815\,E_{\mathrm{FG}}`}
            display
          />
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className="w-full text-left text-xs tabular-nums">
              <caption className="bg-slate-500/5 px-3.5 py-2 text-left font-semibold">
                {zh ? 'Table IV 核验（r_s=1, μ=12，单位 E_FG）' : 'Table IV verified (r_s=1, μ=12, units of E_FG)'}
              </caption>
              <thead className="bg-slate-500/10">
                <tr>
                  <th className="px-3 py-2">{zh ? '波函数类型' : 'Ansatz'}</th>
                  <th className="px-3 py-2">N = 36</th>
                  <th className="px-3 py-2">N = 37</th>
                  <th className="px-3 py-2">N = 38</th>
                  <th className="px-3 py-2">{zh ? '复算 Δ / 原表 Δ' : 'Recomputed / Table IV Δ'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {TABLE_IV_ENERGIES.map((row) => {
                  const calcGap = oddEvenPairingGap(row.e36, row.e37, row.e38)
                  return (
                    <tr key={row.id} className={row.id === 'agps' ? 'bg-emerald-500/10 font-semibold' : ''}>
                      <td className="px-3 py-2">{row.label[lang]}</td>
                      <td className="px-3 py-2 font-mono-tech">{row.e36.toFixed(4)}</td>
                      <td className="px-3 py-2 font-mono-tech">{row.e37.toFixed(4)}</td>
                      <td className="px-3 py-2 font-mono-tech">{row.e38.toFixed(4)}</td>
                      <td className="px-3 py-2 font-mono-tech">{`${calcGap.toFixed(4)} / ${row.gapReported.toFixed(3)}`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {zh
              ? `理论对照：Δ_BCS = ${DELTA_BCS_UNITARITY.toFixed(3)} E_FG，Δ_Gorkov = ${DELTA_GORKOV_UNITARITY.toFixed(3)} E_FG（AGPs 达 0.804，而 Slater 塌缩至 0.121 / 0.180）。`
              : `Theory anchors: Δ_BCS = ${DELTA_BCS_UNITARITY.toFixed(3)} E_FG, Δ_Gorkov = ${DELTA_GORKOV_UNITARITY.toFixed(3)} E_FG (AGPs achieves 0.804 vs Slater 0.121 / 0.180).`}
          </p>

          <div className="space-y-2 rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-xs font-semibold">{zh ? 'Table I：幺正点超流凝聚分数 c 对比（含误差棒）' : 'Table I: Unitarity condensate fraction c'}</div>
            <div className="space-y-1.5">
              {TABLE_I_CONDENSATE.map((item) => {
                const color = item.group === 'ours' ? 'bg-emerald-600' : item.group === 'exp' ? 'bg-blue-600' : 'bg-slate-500'
                return (
                  <div key={item.label} className="grid items-center gap-2 text-[11px] sm:grid-cols-[240px_1fr_70px]">
                    <span className="truncate font-medium">{item.label}</span>
                    <div className="relative h-3 rounded-full bg-slate-200 dark:bg-slate-800">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${(item.value / 0.7) * 100}%` }} />
                    </div>
                    <span className="text-right font-mono-tech font-semibold">{item.err > 0 ? `${item.value.toFixed(2)}(${Math.round(item.err * 100)})` : item.value.toFixed(2)}</span>
                  </div>
                )
              })}
            </div>
          </div>
          <p className="text-xs leading-6 text-slate-600 dark:text-slate-400">
            {zh
              ? '局限说明：μ=12 具有有限有效力程（未外推至 r_e→0）；N=66 仅训练 150k 步（标准为 300k 步）尚未完全收敛；单电子流固定原点打破了显式平移不变性；且原文 Eq. (B3) 存在一处印刷笔误（第一项分母误印为 Ψ(r₁,r₁)）。'
              : 'Limits: finite effective range at μ=12 (no r_e→0 extrapolation); N=66 ran 150k steps (half of standard 300k); box-corner origin breaks explicit translation symmetry; Eq. (B3) contains a minor typo printing Ψ(r₁,r₁) in the denominator.'}
          </p>
        </GlassCard>
      </section>
    </PaperWalkthroughShell>
  )
}

export default SuperfluidPage
