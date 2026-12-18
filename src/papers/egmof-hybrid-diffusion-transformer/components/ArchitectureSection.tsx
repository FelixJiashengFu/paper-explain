import { AlertCircle, CheckCircle2, Layers } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import type { Lang } from '@/data/paperTypes'
import { DESCRIPTOR_GROUPS, VOCAB_BREAKDOWN } from '../data/egmofData'
import {
  PADDED_INPUT_DIM,
  TOTAL_DESCRIPTORS,
  TOTAL_VOCAB_SIZE,
  validateMofTokenSequence,
} from '../engine/egmofEngine'

const SEQUENCE_PRESETS = [
  {
    id: 'valid-selfies',
    label: { zh: '合法 SELFIES 边', en: 'Valid SELFIES Edge' },
    seq: 'pcu [CN2] [Lr] [C] [=CHO] [Ring1] [=C] [Lr] [SEP]',
    prob: 0.8,
    invalidMass: 0.04,
  },
  {
    id: 'valid-node',
    label: { zh: '合法金属节点', en: 'Valid Metal Node' },
    seq: 'acs [CN6] N179 [SEP]',
    prob: 0.86,
    invalidMass: 0.02,
  },
  {
    id: 'bad-lr',
    label: { zh: '[Lr] 连接数失配', en: '[Lr] Mismatch' },
    seq: 'pcu [CN6] [Lr] [C] [=C] [Lr] [SEP]',
    prob: 0.45,
    invalidMass: 0.35,
  },
] as const

export function ArchitectureSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [presetId, setPresetId] = useState<string>('valid-selfies')
  const [customSeq, setCustomSeq] = useState<string>(SEQUENCE_PRESETS[0].seq)
  const [targetProbPct, setTargetProbPct] = useState(80)
  const [invalidMassPct, setInvalidMassPct] = useState(4)

  const handlePreset = (next: string) => {
    setPresetId(next)
    const found = SEQUENCE_PRESETS.find((p) => p.id === next)
    if (found) {
      setCustomSeq(found.seq)
      setTargetProbPct(Math.round(found.prob * 100))
      setInvalidMassPct(Math.round(found.invalidMass * 100))
    }
  }

  const validation = useMemo(
    () => validateMofTokenSequence(customSeq, targetProbPct / 100, invalidMassPct / 100),
    [customSeq, targetProbPct, invalidMassPct],
  )

  const strokeMain = isDark ? '#e2e8f0' : '#0f172a'
  const strokeMuted = isDark ? '#64748b' : '#94a3b8'
  const boxBgA = isDark ? 'rgba(37,99,235,0.16)' : 'rgba(219,234,254,0.85)'
  const boxBgB = isDark ? 'rgba(13,148,136,0.16)' : 'rgba(204,251,241,0.85)'
  const boxBgN = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.8)'

  return (
    <section id="egmof-architecture" className="scroll-mt-24 space-y-5">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
          <Layers className="size-3.5" />
          <span>{lang === 'zh' ? '§2 · 解耦架构与符号化表示' : '§2 · Modular Architecture & Tokenization'}</span>
        </div>
        <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {lang === 'zh'
            ? 'Prop2Desc + Desc2MOF：为何“描述符居中”更省数据与算力'
            : 'Prop2Desc + Desc2MOF: Why a Descriptor Bottleneck Saves Data & Compute'}
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? '一个目标性质通常对应多种合法晶体结构（典型的一对多逆问题）。EGMOF 把逆向映射拆成两步：由 1D 扩散模型采样多组化学合理的 183 维描述符，再交给在 50 万假设 MOF 上预训练一次的 3 层编码器–解码器 Transformer 生成 PORMAKE 结构序列与 SELFIES 有机积木。'
            : 'A single target property admits many valid crystals (a one-to-many inverse problem). EGMOF splits generation into stochastic 1D diffusion over 183-D descriptors followed by a pre-trained 3-layer encoder–decoder transformer emitting PORMAKE tokens and SELFIES organic linkers.'}
        </p>
      </div>

      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? '图 1 架构重绘 · 双阶段解耦流水线' : 'Fig. 1 Redrawn · Two-Stage Decoupled Pipeline'}
          </h3>
          <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
            {lang === 'zh' ? '原文 p.6, p.22–24' : 'Paper pp.6, 22–24'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 880 215"
            className="w-full min-w-[660px]"
            role="img"
            aria-label={lang === 'zh' ? 'EGMOF 双阶段架构示意图' : 'EGMOF two-stage architecture diagram'}
          >
            <defs>
              <marker id="egmof-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={strokeMain} />
              </marker>
            </defs>

            {/* Target Property */}
            <rect x="12" y="54" width="120" height="84" rx="16" fill={boxBgN} stroke={strokeMuted} strokeWidth="1.5" />
            <text x="72" y="84" textAnchor="middle" fill={strokeMain} fontSize="13" fontWeight="700">
              {lang === 'zh' ? '目标性质 y' : 'Target y'}
            </text>
            <text x="72" y="104" textAnchor="middle" fill={strokeMuted} fontSize="11">
              H₂ 30 g/L
            </text>
            <text x="72" y="121" textAnchor="middle" fill={strokeMuted} fontSize="11">
              Bandgap 3.25 eV
            </text>

            <line x1="132" y1="96" x2="170" y2="96" stroke={strokeMain} strokeWidth="1.8" markerEnd="url(#egmof-arrow)" />
            <text x="151" y="85" textAnchor="middle" fill={strokeMuted} fontSize="10">concat</text>

            {/* Prop2Desc */}
            <rect x="174" y="24" width="218" height="146" rx="18" fill={boxBgA} stroke="#2563eb" strokeWidth="1.8" />
            <text x="283" y="50" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="14" fontWeight="700">
              Prop2Desc (1D DDPM)
            </text>
            <text x="283" y="70" textAnchor="middle" fill={strokeMain} fontSize="11.5">
              1D U-Net · T = 1,000 steps
            </text>
            <text x="283" y="90" textAnchor="middle" fill={strokeMuted} fontSize="11">
              x_T ~ N(0, I) → x₀ ∈ ℝ¹⁸³ (pad 184)
            </text>
            <rect x="198" y="108" width="170" height="44" rx="10" fill={isDark ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.75)'} stroke="#2563eb" strokeOpacity="0.4" />
            <text x="283" y="127" textAnchor="middle" fill={isDark ? '#bfdbfe' : '#1e40af'} fontSize="10.5" fontWeight="600">
              {lang === 'zh' ? '✓ 新性质仅重训此模块' : '✓ Retrain ONLY this module'}
            </text>
            <text x="283" y="143" textAnchor="middle" fill={strokeMuted} fontSize="10">
              {lang === 'zh' ? '耗时 −53% · 显存 −82%' : 'Time −53% · VRAM −82%'}
            </text>

            <line x1="392" y1="96" x2="430" y2="96" stroke={strokeMain} strokeWidth="1.8" markerEnd="url(#egmof-arrow)" />

            {/* Descriptor Intermediary */}
            <rect x="434" y="42" width="112" height="108" rx="14" fill={boxBgN} stroke="#0ea5e9" strokeWidth="1.6" strokeDasharray="5 3" />
            <text x="490" y="68" textAnchor="middle" fill={strokeMain} fontSize="12" fontWeight="700">
              {lang === 'zh' ? '183 维描述符' : '183-D Desc.'}
            </text>
            <text x="490" y="88" textAnchor="middle" fill="#2563eb" fontSize="11" fontWeight="600">176 RAC</text>
            <text x="490" y="105" textAnchor="middle" fill="#0d9488" fontSize="11" fontWeight="600">7 Zeo++</text>
            <text x="490" y="126" textAnchor="middle" fill={strokeMuted} fontSize="10">
              {lang === 'zh' ? 'VF, SA, χ…' : 'VF, SA, χ…'}
            </text>

            <line x1="546" y1="96" x2="584" y2="96" stroke={strokeMain} strokeWidth="1.8" markerEnd="url(#egmof-arrow)" />

            {/* Desc2MOF */}
            <rect x="588" y="24" width="186" height="146" rx="18" fill={boxBgB} stroke="#0d9488" strokeWidth="1.8" />
            <text x="681" y="50" textAnchor="middle" fill={isDark ? '#5eead4' : '#0f766e'} fontSize="14" fontWeight="700">
              Desc2MOF (Transf.)
            </text>
            <text x="681" y="70" textAnchor="middle" fill={strokeMain} fontSize="11.5">
              3 Enc + 3 Dec · 8 heads · d=256
            </text>
            <text x="681" y="90" textAnchor="middle" fill={strokeMuted} fontSize="11">
              Vocab = 1,885 tokens
            </text>
            <rect x="606" y="108" width="150" height="44" rx="10" fill={isDark ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.75)'} stroke="#0d9488" strokeOpacity="0.4" />
            <text x="681" y="127" textAnchor="middle" fill={isDark ? '#99f6e4' : '#115e59'} fontSize="10.5" fontWeight="600">
              {lang === 'zh' ? '预训练 50 万假设 MOF' : 'Pre-trained ~500k hMOFs'}
            </text>
            <text x="681" y="143" textAnchor="middle" fill={strokeMuted} fontSize="10">
              {lang === 'zh' ? '固定复用 · token acc 0.80' : 'Frozen · token acc 0.80'}
            </text>

            <line x1="774" y1="96" x2="796" y2="96" stroke={strokeMain} strokeWidth="1.8" markerEnd="url(#egmof-arrow)" />

            {/* Output */}
            <rect x="798" y="48" width="72" height="96" rx="14" fill={boxBgN} stroke={strokeMuted} strokeWidth="1.5" />
            <text x="834" y="80" textAnchor="middle" fill={strokeMain} fontSize="11.5" fontWeight="700">PORMAKE</text>
            <text x="834" y="98" textAnchor="middle" fill={strokeMuted} fontSize="10.5">xTB + UFF</text>
            <text x="834" y="116" textAnchor="middle" fill={strokeMain} fontSize="11.5" fontWeight="700">3D MOF</text>

            {/* Bottom caption bar */}
            <text x="440" y="196" textAnchor="middle" fill={strokeMuted} fontSize="11">
              {lang === 'zh'
                ? '推理阶段可选 Guided Decoding：Beam Width = 5 → MOF2Desc 预测 → 计算 WMSE(x, x̂) 选择最低误差候选（阈值 < 0.5）'
                : 'Optional inference-time Guided Decoding: Beam Width = 5 → MOF2Desc → pick lowest WMSE(x, x̂) candidate (threshold < 0.5)'}
            </text>
          </svg>
        </div>
      </GlassCard>

      {/* Descriptor & Vocabulary Breakdown */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? '输入描述符组成' : 'Input Descriptor Composition'}
            </h3>
            <span className="font-mono-tech text-xs font-semibold text-blue-700 dark:text-blue-400">
              {TOTAL_DESCRIPTORS} D (pad → {PADDED_INPUT_DIM} D)
            </span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
            {DESCRIPTOR_GROUPS.map((g) => (
              <div
                key={g.id}
                style={{ width: `${(g.count / PADDED_INPUT_DIM) * 100}%`, backgroundColor: g.color }}
                title={`${g.label[lang]}: ${g.count}`}
              />
            ))}
          </div>
          <div className="space-y-2.5">
            {DESCRIPTOR_GROUPS.map((g) => (
              <div key={g.id} className="rounded-xl border border-black/6 bg-white/45 p-3 text-xs dark:border-white/8 dark:bg-white/[0.03]">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: g.color }} />
                    {g.label[lang]}
                  </span>
                  <span className="font-mono-tech text-slate-600 dark:text-slate-300">
                    {g.count} · {g.tool}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">{g.detail[lang]}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh' ? 'Desc2MOF 结构词表精确求和' : 'Desc2MOF Vocabulary Exact Sum'}
            </h3>
            <span className="font-mono-tech text-xs font-semibold text-teal-700 dark:text-teal-400">
              Σ = {TOTAL_VOCAB_SIZE.toLocaleString()} tokens
            </span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
            {VOCAB_BREAKDOWN.map((v) => (
              <div
                key={v.id}
                style={{ width: `${Math.max(1.2, (v.count / TOTAL_VOCAB_SIZE) * 100)}%`, backgroundColor: v.color }}
                title={`${v.label[lang]}: ${v.count}`}
              />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {VOCAB_BREAKDOWN.map((v) => (
              <div
                key={v.id}
                className="flex flex-col gap-0.5 rounded-xl border border-black/6 bg-white/45 px-3 py-2 text-xs dark:border-white/8 dark:bg-white/[0.03]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                    <span className="size-2 rounded-full" style={{ backgroundColor: v.color }} />
                    {v.label[lang]}
                  </span>
                  <span className="font-mono-tech font-semibold text-slate-800 dark:text-slate-200">
                    {v.count}
                  </span>
                </div>
                <span className="font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
                  {v.example}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {lang === 'zh'
              ? '验证：1,286 + 534 + 30 + 20 + 11 + 4 = 1,885，与原文 Methods p.23 完全一致。每条序列最多含 2 个节点与 2 条边。'
              : 'Exact check: 1,286 + 534 + 30 + 20 + 11 + 4 = 1,885 (Methods p.23). Up to 2 node tokens and 2 edge tokens per sequence.'}
          </p>
        </GlassCard>
      </div>

      {/* Live Token Sequence & Loss Validator */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {lang === 'zh'
                ? '交互实验台 1 · 序列格式校验与组合损失 (L_CE + L_combo)'
                : 'Lab 1 · Sequence Syntax Validator & Loss Calculator (L_CE + L_combo)'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '编辑 token 序列或调节目标/非法概率质量，实时检验 [Lr] 占位符数与配位数 [CN#] 是否匹配。'
                : 'Edit the token sequence or adjust probability mass to check [Lr] vs [CN#] connectivity and loss terms.'}
            </p>
          </div>
          <GlassTabs
            aria-label={lang === 'zh' ? '序列预设' : 'Sequence presets'}
            options={SEQUENCE_PRESETS.map((p) => ({ value: p.id, label: p.label[lang] }))}
            value={presetId}
            onValueChange={handlePreset}
            size="sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-black/8 bg-white/50 p-4 md:grid-cols-2 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex="\mathcal{L}_{\mathrm{CE}} = -\frac{1}{N}\sum_{i=1}^{B}\sum_{t=1}^{T}\mathbb{1}[y_{i,t}\neq \mathrm{PAD}]\,\log p_{i,t,y_{i,t}}"
          />
          <MathFormula
            display
            tex="\mathcal{L}_{\mathrm{combo}} = \frac{1}{B}\sum_{i=1}^{B}\sum_{t=1}^{T}\sum_{v\notin V_{i,t}} p_{i,t,v}"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh' ? 'MOF Token 序列（空格分隔）' : 'MOF Token Sequence (space-separated)'}
              </span>
              <input
                type="text"
                value={customSeq}
                onChange={(e) => setCustomSeq(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-white/75 px-3.5 py-2.5 font-mono-tech text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-slate-100"
              />
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RangeSlider
                label={lang === 'zh' ? '目标 token 概率 p (%)' : 'Target token prob p (%)'}
                value={targetProbPct}
                onChange={setTargetProbPct}
                min={5}
                max={99}
                step={1}
                theme={isDark ? 'dark' : 'light'}
                size="sm"
              />
              <RangeSlider
                label={lang === 'zh' ? '非法词表概率质量 Σp (%)' : 'Invalid vocab mass Σp (%)'}
                value={invalidMassPct}
                onChange={setInvalidMassPct}
                min={0}
                max={80}
                step={1}
                theme={isDark ? 'dark' : 'light'}
                size="sm"
                color="#e11d48"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-2">
              {validation.isValid ? (
                <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertCircle className="size-4 text-rose-600 dark:text-rose-400" />
              )}
              <span className="text-xs font-semibold text-slate-950 dark:text-white">
                {validation.isValid
                  ? lang === 'zh'
                    ? '语法与连接数校验通过'
                    : 'Syntax & [Lr] check passed'
                  : lang === 'zh'
                    ? '发现结构约束错误'
                    : 'Structural constraint error'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono-tech text-xs">
              <div className="rounded-xl bg-black/[0.03] p-2 dark:bg-white/[0.04]">
                <div className="text-[10px] text-slate-500">Topology</div>
                <div className="font-semibold text-slate-900 dark:text-white">{validation.topology ?? '—'}</div>
              </div>
              <div className="rounded-xl bg-black/[0.03] p-2 dark:bg-white/[0.04]">
                <div className="text-[10px] text-slate-500">CN / [Lr]</div>
                <div className="font-semibold text-slate-900 dark:text-white">
                  {validation.cnCount ?? '—'} / {validation.lrCount}
                </div>
              </div>
              <div className="rounded-xl bg-black/[0.03] p-2 dark:bg-white/[0.04]">
                <div className="text-[10px] text-slate-500">SELFIES</div>
                <div className="font-semibold text-slate-900 dark:text-white">{validation.selfiesTokens.length}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono-tech text-xs">
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/8 p-2.5">
                <div className="text-[10px] text-blue-700 dark:text-blue-300">L_CE = −ln(p)</div>
                <div className="text-base font-bold text-slate-950 dark:text-white">
                  {validation.ceLoss.toFixed(3)}
                </div>
              </div>
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/8 p-2.5">
                <div className="text-[10px] text-rose-700 dark:text-rose-300">L_combo (1 step)</div>
                <div className="text-base font-bold text-slate-950 dark:text-white">
                  {validation.comboLoss.toFixed(2)}
                </div>
              </div>
            </div>

            {validation.errors.length > 0 && (
              <ul className="space-y-1 text-[11px] text-rose-700 dark:text-rose-300">
                {validation.errors.map((err, i) => (
                  <li key={i}>• {err}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
