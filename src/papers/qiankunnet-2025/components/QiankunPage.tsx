import { useMemo, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import { PaperWalkthroughShell } from '@/components/PaperWalkthroughShell'
import type { PaperPageProps } from '@/data/paperTypes'
import { Readings, Slider } from '../../_shared/Study'
import {
  QIANKUN_BENCHMARKS,
  QIANKUN_BIBTEX,
  QIANKUN_FIGSHARE,
  QIANKUN_META,
  QIANKUN_NAV_SECTIONS,
} from '../data/qiankunData'
import {
  analyzeQuaternaryTree,
  fmtHugeCount,
  haDiffToUnits,
  spinConservingLog10,
} from '../engine/qiankunEngine'

export function QiankunPage({ lang, isDark }: PaperPageProps) {
  const zh = lang === 'zh'
  const [copied, setCopied] = useState(false)
  const [nSpatial, setNSpatial] = useState(6)
  const [nElec, setNElec] = useState(6)

  const clampedElec = Math.min(nElec, 2 * nSpatial)
  const tree = useMemo(() => analyzeQuaternaryTree(nSpatial, clampedElec), [nSpatial, clampedElec])
  const spinLog = useMemo(() => spinConservingLog10(nSpatial, clampedElec), [nSpatial, clampedElec])
  const n2Check = haDiffToUnits(-109.2788, -109.2821)

  async function copyBib() {
    try {
      await navigator.clipboard.writeText(QIANKUN_BIBTEX)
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
      sections={QIANKUN_NAV_SECTIONS}
      ariaLabel={zh ? 'QiankunNet 2025 章节导览' : 'QiankunNet 2025 sections'}
      footer={
        zh
          ? `依据 Shang et al., Nature Communications 16, 8464 (2025) · DOI ${QIANKUN_META.doi}；四叉树守恒剪枝计数与能量单位换算均在浏览器内精确复算。`
          : `Built from Shang et al., Nature Communications 16, 8464 (2025) · DOI ${QIANKUN_META.doi}. Quaternary-tree pruning counts and energy conversions run live in-browser.`
      }
    >
      {/* 00 Hero */}
      <section id="overview" className="scroll-mt-24">
        <GlassCard blur={7} tint={tint} className={cardCls}>
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-slate-600 dark:text-slate-300">
            <GlassBadge>{QIANKUN_META.badge}</GlassBadge>
            <span>{QIANKUN_META.venue}</span>
            <span>· {QIANKUN_META.date}</span>
            <span>· {QIANKUN_META.license}</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl leading-tight text-balance text-slate-950 sm:text-[2.6rem] dark:text-white">
              {QIANKUN_META.title[lang]}
            </h1>
            {zh && <p className="text-sm text-slate-600 dark:text-slate-300">{QIANKUN_META.originalTitle}</p>}
          </div>
          <div className="text-sm">
            <strong className="text-slate-900 dark:text-white">{QIANKUN_META.authors}</strong>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{QIANKUN_META.affiliation[lang]}</p>
          </div>
          <p className="max-w-4xl">{QIANKUN_META.summary[lang]}</p>
          <Readings items={QIANKUN_META.metrics.map((m) => [m.label[lang], m.value[lang]])} />
          <div className="flex flex-wrap gap-2">
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={QIANKUN_META.doiUrl} target="_blank" rel="noreferrer">{zh ? 'Nature Commun. 原文' : 'Article DOI'}</a>
            </GlassButton>
            <GlassButton asChild size="sm" icon={<ExternalLink />}>
              <a href={QIANKUN_FIGSHARE} target="_blank" rel="noreferrer">Figshare Data</a>
            </GlassButton>
            <GlassButton size="sm" icon={copied ? <Check /> : <Copy />} onClick={copyBib}>
              {copied ? (zh ? '已复制' : 'Copied') : zh ? '复制 BibTeX' : 'Copy BibTeX'}
            </GlassButton>
          </div>
          <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 text-xs leading-5 text-blue-900 dark:text-blue-200">
            {zh
              ? '关键范式区分：QiankunNet 不是 FermiNet/Psiformer 那类“连续实空间 + 神经 Slater 行列式”模型，而是“二次量子化离散占据比特串 + 自回归 Decoder-only Transformer + MLP 相位网络”，靠 Jordan–Wigner 变换处理费米反对称性，用 KV 缓存与无回溯四叉树采样取代 MCMC。'
              : 'Paradigm clarification: unlike continuous real-space FermiNet/Psiformer, QiankunNet is a second-quantized discrete occupation-bitstring autoregressive Transformer (with MLP phase) using Jordan–Wigner antisymmetry and KV-cached tree sampling instead of MCMC.'}
          </div>
        </GlassCard>
      </section>

      {/* 01 Architecture */}
      <section id="arch" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">01</span>
            <span>{zh ? '二次量子化哈密顿量与幅值–相位分解（Eqs. 1–15）' : 'Second quantization & autoregressive factorization'}</span>
          </h2>
          <MathFormula
            tex={String.raw`\hat{H}^e = \sum_{p,q} h_q^p \hat{a}_p^\dagger \hat{a}_q + \tfrac{1}{2}\sum_{p,q,r,s} g_{r,s}^{p,q} \hat{a}_p^\dagger \hat{a}_q^\dagger \hat{a}_r \hat{a}_s \xrightarrow{\mathrm{JW}} \sum_{i=1}^{N_h} w_i \sigma_i`}
            display
          />
          <MathFormula
            tex={String.raw`\Psi(\mathbf{x}) = \sqrt{P(\mathbf{x})}\, e^{i\phi(\mathbf{x})}, \qquad P(\mathbf{x}) = \prod_{i=1}^n P(x_i \mid x_1, \ldots, x_{i-1})`}
            display
          />
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-2xl border border-black/10 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <strong className="text-slate-900 dark:text-white">{zh ? '幅值子网：Decoder Transformer' : 'Amplitude: Decoder Transformer'}</strong>
              <p className="mt-1 leading-5 text-slate-600 dark:text-slate-300">
                {zh ? '可学习绝对位置编码（非 RoPE）+ Pre-LN 因果自注意力 + GeLU FFN + KV 缓存。参数量独立于轨道数。' : 'Learnable absolute positional embeddings, Pre-LN causal attention, GeLU FFN, KV caching. Weights independent of system size.'}
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <strong className="text-slate-900 dark:text-white">{zh ? '相位子网：MLP + AdamW' : 'Phase: MLP + AdamW'}</strong>
              <p className="mt-1 leading-5 text-slate-600 dark:text-slate-300">
                {zh ? '输入占据比特串输出实数相位 φ(x)，使用 AdamW 直接最小化能量期望（未使用 SR / KFAC），可用截断 CI 预初始化。' : 'Maps bitstring x to real phase φ(x), optimized with AdamW (no SR/KFAC) and optional truncated-CI initialization.'}
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <strong className="text-slate-900 dark:text-white">{zh ? '代码开放与可复现性' : 'Code availability'}</strong>
              <p className="mt-1 leading-5 text-slate-600 dark:text-slate-300">
                {zh ? '完整生产代码未开源（需学术非商用协议申请）；补充材料仅含最小示例脚本与 Figshare 数据。' : 'Full production code is closed (academic SLA request); SI provides a minimal working script and Figshare data.'}
              </p>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* 02 MCTS Tree Pruning Lab */}
      <section id="tree-lab" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">02</span>
            <span>{zh ? '四叉树 BFS/DFS 采样与电子数守恒剪枝实验台' : 'Quaternary-tree MCTS electron-conservation pruner'}</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {zh
              ? '每 2 个自旋轨道打包为 1 个空间轨道（四选一：00, 01, 10, 11），树深从 2N 减半为 N；在每层动态剪除无法凑齐 N_e 电子的死分支。'
              : 'Grouping 2 spin-orbitals per spatial orbital (00, 01, 10, 11) halves tree depth from 2N to N while pruning branches that violate electron conservation.'}
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setNSpatial(4); setNElec(4) }} className="cursor-pointer rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-300">
              {zh ? '示例：4 轨道 4 电子' : 'Demo: 4o, 4e'}
            </button>
            <button type="button" onClick={() => { setNSpatial(7); setNElec(10) }} className="cursor-pointer rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              H₂O / STO-3G (7o, 10e)
            </button>
            <button type="button" onClick={() => { setNSpatial(15); setNElec(14) }} className="cursor-pointer rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              Li₂O (15o, 14e)
            </button>
            <button type="button" onClick={() => { setNSpatial(28); setNElec(14) }} className="cursor-pointer rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
              N₂ / cc-pVDZ (28o, 14e)
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Slider label={zh ? '空间轨道数 N_orb' : 'Spatial orbitals N_orb'} value={nSpatial} min={2} max={28} onChange={setNSpatial} />
            <Slider label={zh ? '总电子数 N_e' : 'Electrons N_e'} value={clampedElec} min={1} max={Math.min(46, 2 * nSpatial)} onChange={setNElec} />
          </div>
          <Readings
            items={[
              [zh ? '总自旋轨道 2N' : 'Spin-orbitals 2N', String(tree.totalSpinOrbs)],
              [zh ? '无约束空间 2^(2N)' : 'Raw 2^(2N)', fmtHugeCount(tree.rawHilbertLog10)],
              [zh ? 'N_e 守恒 C(2N,N_e)' : 'Fixed-N_e', fmtHugeCount(tree.conservingLog10)],
              [zh ? '自旋守恒 C(N,N↑)C(N,N↓)' : 'Spin-conserving', fmtHugeCount(spinLog)],
            ]}
          />
          {nSpatial <= 10 && (
            <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
              <table className="w-full text-left text-xs tabular-nums">
                <thead className="bg-slate-500/10">
                  <tr>
                    <th className="px-3 py-1.5">{zh ? '层 (空间轨道)' : 'Level'}</th>
                    <th className="px-3 py-1.5">{zh ? '待扩节点 ×4' : 'Expanded ×4'}</th>
                    <th className="px-3 py-1.5">{zh ? '保留合法节点' : 'Surviving'}</th>
                    <th className="px-3 py-1.5">{zh ? '守恒剪除分支' : 'Pruned'}</th>
                    <th className="px-3 py-1.5">{zh ? '允许电子区间' : 'Allowed e⁻'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {tree.levels.map((lv) => (
                    <tr key={lv.level}>
                      <td className="px-3 py-1.5 font-mono-tech">{lv.level}</td>
                      <td className="px-3 py-1.5 font-mono-tech">{lv.rawNodes.toLocaleString('en-US')}</td>
                      <td className="px-3 py-1.5 font-mono-tech text-emerald-700 dark:text-emerald-300">{lv.validNodes.toLocaleString('en-US')}</td>
                      <td className="px-3 py-1.5 font-mono-tech text-rose-700 dark:text-rose-300">{lv.prunedNodes.toLocaleString('en-US')}</td>
                      <td className="px-3 py-1.5 font-mono-tech">{`[${lv.minElecAllowed}, ${lv.maxElecAllowed}]`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {zh
              ? '验证：选定 N₂/cc-pVDZ (28o, 14e) 时，自旋守恒组态数精确为 C(28,7)² = 1.402 × 10¹²，与正文第 33 行完全吻合！'
              : 'Verification: at N₂/cc-pVDZ (28o, 14e), spin-conserving configurations equal C(28,7)² = 1.402 × 10¹², matching the paper verbatim.'}
          </p>
        </GlassCard>
      </section>

      {/* 03 Benchmarks & Audit */}
      <section id="benchmarks" className="scroll-mt-24">
        <GlassCard blur={6} tint={tint} className={cardCls}>
          <h2 className="flex items-baseline gap-3 text-xl font-semibold text-slate-950 sm:text-2xl dark:text-white">
            <span className="font-mono-tech text-sm font-bold text-blue-700 dark:text-blue-400">03</span>
            <span>{zh ? '已核实定量基准与审稿批注' : 'Verified benchmarks & audit notes'}</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-500/10">
                <tr>
                  <th className="px-3 py-2">{zh ? '体系' : 'System'}</th>
                  <th className="px-3 py-2">{zh ? '规模' : 'Scale'}</th>
                  <th className="px-3 py-2">{zh ? '实测指标' : 'Reported metrics'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {QIANKUN_BENCHMARKS.map((b) => (
                  <tr key={b.system}>
                    <td className="px-3 py-2 font-semibold">{b.system}</td>
                    <td className="px-3 py-2 font-mono-tech text-[11px]">{b.size}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{b.metric[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs leading-5 text-amber-900 dark:text-amber-200">
            {zh
              ? `审稿注：N₂/cc-pVDZ 与 DMRG 的差值为 ${n2Check.mHa.toFixed(1)} mHa（约 ${n2Check.kcalMol.toFixed(2)} kcal/mol）。正文称之为“within chemical precision (3.3 mHa)”，但量子化学通行的化学精度标准是 1 kcal/mol ≈ 1.6 mHa。此外，小于 24 自旋轨道时 NAQS 反而更快，且 Transformer 详细超参数与 Table 1 逐分子数值位于外部补充文件（未在本地 HTML 正文中）。`
              : `Audit note: the N₂/cc-pVDZ gap vs DMRG is ${n2Check.mHa.toFixed(1)} mHa (${n2Check.kcalMol.toFixed(2)} kcal/mol). Although the paper calls this "within chemical precision", standard chemical accuracy is 1 kcal/mol ≈ 1.6 mHa. Below 24 spin-orbitals NAQS is faster; per-molecule Table 1 rows and exact Transformer hyperparameters live in external SI files.`}
          </div>
        </GlassCard>
      </section>
    </PaperWalkthroughShell>
  )
}

export default QiankunPage
