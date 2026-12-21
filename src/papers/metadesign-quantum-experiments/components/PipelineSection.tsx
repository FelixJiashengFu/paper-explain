import { useMemo, useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { HYPERPARAM_AXES } from '../data/metadesignData'
import {
  computeLlamaMemory,
  estimateSeq2SeqParams,
  tokenizeMainSequence,
} from '../engine/metadesignEngine'
import { MetricTile, SafeSlider, SectionCard } from './SharedUi'

const TOK_PRESETS = [
  {
    id: 'ghz-state',
    label: { zh: 'GHZ 输入态 (含位置前缀)', en: 'GHZ state (with positions)' },
    text: '+1[axbxcxdx]+1[aybycydy]|+1[axbxcxdxexfx]+1[aybycydyeyfy]',
  },
  {
    id: 'ghz-code',
    label: { zh: 'for 循环元解代码', en: 'for-loop meta-program' },
    text: 'e(0,1,0,0,1)\nfor ii in range(N):\n    e(1+2*ii,2+2*ii,1,1,1)\n    e(2+2*ii,3+2*ii,0,0,1)',
  },
  {
    id: 'fig6-ex',
    label: { zh: 'Fig. 6 样本 (DIM3)', en: 'Fig. 6 sample (DIM3)' },
    text: '+1[axbyczdz]-1[azbxczdy]|+1[azbxcydezefz]+1[azbxczdeyefz]',
  },
] as const

const CAT_STYLES: Record<string, string> = {
  special: 'bg-violet-500/15 text-violet-800 border-violet-500/30 dark:text-violet-200',
  digit: 'bg-blue-500/15 text-blue-800 border-blue-500/30 dark:text-blue-200',
  mode: 'bg-emerald-500/15 text-emerald-800 border-emerald-500/30 dark:text-emerald-200',
  operator: 'bg-amber-500/15 text-amber-800 border-amber-500/30 dark:text-amber-200',
  syntax: 'bg-slate-500/15 text-slate-800 border-slate-500/30 dark:text-slate-200',
  unknown: 'bg-rose-500/20 text-rose-800 border-rose-500/40 dark:text-rose-200',
}

export function PipelineSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [rawText, setRawText] = useState<string>(TOK_PRESETS[1].text)
  const [batchN, setBatchN] = useState<number>(8)
  const [mode, setMode] = useState<'qlora' | 'full'>('qlora')

  const tokResult = useMemo(() => tokenizeMainSequence(rawText), [rawText])
  const mem = useMemo(() => computeLlamaMemory(batchN, mode), [batchN, mode])
  const mainParams = useMemo(
    () => estimateSeq2SeqParams({ nEmb: 512, nLayer: 18, vocabSize: 51, srcLen: 640, tgtLen: 640 }),
    [],
  )
  const mainParamsBias = useMemo(
    () => estimateSeq2SeqParams({ nEmb: 512, nLayer: 18, vocabSize: 51, srcLen: 640, tgtLen: 640, bias: true }),
    [],
  )
  const auxParams = useMemo(
    () => estimateSeq2SeqParams({ nEmb: 512, nLayer: 12, vocabSize: 32, srcLen: 640, tgtLen: 640 }),
    [],
  )

  return (
    <SectionCard
      id="pipeline"
      index="02"
      isDark={isDark}
      title={zh ? '5,600 万合成数据管线、51-token 词表与模型架构' : '56M synthetic pipeline, 51-token vocab & model architecture'}
      subtitle={
        zh
          ? '对照 Fig. 6、Methods p. 7、SI Section 2.1（data_main/tok.json）与 SI Section 3 Tables 1–2。'
          : 'Fig. 6, Methods p. 7, SI Section 2.1 (data_main/tok.json), and SI Section 3 Tables 1–2.'
      }
    >
      {/* Two-stage workflow SVG */}
      <div className="rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-slate-950/40">
        <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
          {zh ? '两阶段数据生成（解耦慢速拓扑搜索与快速模式/权重采样 · Fig. 6）' : 'Two-stage generation (decoupling slow topology search from fast state sampling · Fig. 6)'}
        </div>
        <svg viewBox="0 0 820 120" className="block w-full font-sans" role="img" aria-label="Topology workflow feeding State workflow">
          <defs>
            <marker id="pl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0L10 5L0 10Z" fill="#64748b" />
            </marker>
          </defs>
          {[
            { x: 10, w: 180, title: zh ? '① 定义代码骨架' : '1. Code skeleton', sub: zh ? 'n₀ 行循环外 + n₁ 行循环内' : 'n₀ base + n₁ loop lines', cls: 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600' },
            { x: 214, w: 186, title: zh ? '② 拓扑筛选 (DEG1/2)' : '2. Topology pool', sub: zh ? 'a+b·N+c·ii，每配置 <10万张图' : 'a+b·N+c·ii; <100k graphs/cfg', cls: 'fill-emerald-50 stroke-emerald-300 dark:fill-emerald-950/50 dark:stroke-emerald-500/60' },
            { x: 424, w: 186, title: zh ? '③ 填充模式与权重' : '3. Modes & weights', sub: zh ? '模式 {0,1,(2)} · 权重 {−1,+1}' : 'Modes {0,1,(2)} · w ∈ {−1,+1}', cls: 'fill-blue-50 stroke-blue-300 dark:fill-blue-950/50 dark:stroke-blue-500/60' },
            { x: 634, w: 176, title: zh ? '④ 32 桶均衡混合' : '4. 32-bucket mix', sub: zh ? '2⁵ × 175万 = 5,600万条' : '2⁵ × 1.75M = 56M samples', cls: 'fill-indigo-50 stroke-indigo-300 dark:fill-indigo-950/50 dark:stroke-indigo-500/60' },
          ].map((b, i) => (
            <g key={b.title}>
              <rect x={b.x} y="16" width={b.w} height="86" rx="14" className={b.cls} strokeWidth="1.4" />
              <text x={b.x + b.w / 2} y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-900 dark:fill-white">
                {b.title}
              </text>
              <text x={b.x + b.w / 2} y="71" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">
                {b.sub}
              </text>
              {i < 3 && (
                <line x1={b.x + b.w + 2} y1="59" x2={b.x + b.w + 22} y2="59" stroke="#64748b" strokeWidth="1.8" markerEnd="url(#pl-arr)" />
              )}
            </g>
          ))}
        </svg>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-black/10 text-slate-600 dark:border-white/10 dark:text-slate-400">
              <tr>
                <th className="py-1.5 pr-4">{zh ? '超参数轴（5 项二分 → 2⁵ = 32 个子数据集）' : 'Hyperparameter axis (2⁵ = 32 datasets)'}</th>
                <th className="py-1.5 pr-4">{zh ? '选项 A（防稀缺子空间被淹没）' : 'Option A (protects sparse subspace)'}</th>
                <th className="py-1.5">{zh ? '选项 B（更复杂 / 通用）' : 'Option B (richer / general)'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {HYPERPARAM_AXES.map((ax) => (
                <tr key={ax.key}>
                  <td className="py-1.5 pr-4 font-semibold">{zh ? ax.zh : ax.en}</td>
                  <td className="py-1.5 pr-4 font-mono-tech text-[11px]">{ax.a[lang]}</td>
                  <td className="py-1.5 font-mono-tech text-[11px]">{ax.b[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
          {zh
            ? '为什么必须显式分桶？因为随机采样的 3 模式（DIM3）或加权分布极少撞见纯 2 模式（DIM2）或无相位（UNWEIGHTED）的简洁好态，若不分桶训练，模型在看似更简单的子空间反而会失效（Ref. 50）。总计耗时约 50,000 CPU 小时，单序列最长 640 token。'
            : 'Why stratify? Random DIM3 / weighted distributions rarely sample pure DIM2 or unweighted subspaces, hurting generalization on simpler targets (Ref. 50). Total cost: ~50,000 CPU hours; max length 640 tokens.'}
        </p>
      </div>

      {/* Interactive Main-Task Tokenizer */}
      <div className="space-y-3 rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="text-sm text-slate-900 dark:text-white">
            {zh ? '实时 51-token 贪心分词器（官方 data_main/tok.json，ID 0–50）' : 'Live 51-token greedy tokenizer (official data_main/tok.json, IDs 0–50)'}
          </strong>
          <div className="flex flex-wrap gap-1.5">
            {TOK_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setRawText(p.text)}
                className="cursor-pointer rounded-lg border border-black/10 bg-white/70 px-2.5 py-1 text-[11px] font-medium hover:border-blue-500 dark:border-white/15 dark:bg-slate-900/70"
              >
                {p.label[lang]}
              </button>
            ))}
          </div>
        </div>
        <textarea
          aria-label={zh ? '输入量子态或代码字符串' : 'Quantum state or code string'}
          rows={3}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          className="w-full rounded-xl border border-black/15 bg-white/80 p-2.5 font-mono text-xs text-slate-900 dark:border-white/20 dark:bg-slate-950/80 dark:text-slate-100"
        />
        <div className="flex flex-wrap gap-1.5">
          {tokResult.tokens.map((ch, idx) => (
            <span
              key={idx}
              className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[11px] ${CAT_STYLES[ch.category]}`}
            >
              <span>{ch.token === '\n' ? '↵' : ch.token === '    ' ? '␣␣␣␣' : ch.token}</span>
              <span className="opacity-65">{ch.id >= 0 ? ch.id : '?'}</span>
            </span>
          ))}
        </div>
        <div className="text-[11px] text-slate-600 dark:text-slate-400">
          {zh
            ? `共 ${tokResult.tokens.length} 个 tokens（含 <SOS>=1 与 <EOS>=2）· 未知字符：${tokResult.unknownChars.length}。注：SI Table 3–5 省略了位置字母 a–h，实际训练词表要求 ax–hz 成对编码。`
            : `${tokResult.tokens.length} tokens (incl. <SOS>=1, <EOS>=2) · Unknown chars: ${tokResult.unknownChars.length}. Note: SI Tables 3–5 omit position letters a–h for readability; raw inputs encode ax–hz pairs.`}
        </div>
      </div>

      {/* Model specs + QLoRA Memory Audit */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left text-xs tabular-nums">
            <caption className="bg-slate-500/5 px-3.5 py-2.5 text-left font-semibold">
              {zh ? '三大模型配置与独立参数量核算' : 'Model configurations & independent parameter audit'}
            </caption>
            <thead className="bg-slate-500/10">
              <tr>
                <th className="px-3 py-2">{zh ? '模型' : 'Model'}</th>
                <th className="px-3 py-2">{zh ? '层/头/维' : 'L / H / d'}</th>
                <th className="px-3 py-2">{zh ? '报告 / 核算' : 'Reported / Audit'}</th>
                <th className="px-3 py-2">{zh ? '硬件 / 数据' : 'Compute / Data'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              <tr>
                <td className="px-3 py-2 font-semibold">{zh ? '主任务 Seq2Seq' : 'Main Seq2Seq'}</td>
                <td className="px-3 py-2 font-mono-tech">18 / 8 / 512</td>
                <td className="px-3 py-2 font-mono-tech">{`≈133M / ${(mainParams / 1e6).toFixed(2)}–${(mainParamsBias / 1e6).toFixed(2)}M`}</td>
                <td className="px-3 py-2">4×A100-40GB · 56M</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold">{zh ? '电路 / 图态 Seq2Seq' : 'Circuit / Graph'}</td>
                <td className="px-3 py-2 font-mono-tech">12 / 8 / 512</td>
                <td className="px-3 py-2 font-mono-tech">{`89M / ${(auxParams / 1e6).toFixed(2)}M+`}</td>
                <td className="px-3 py-2">8×V100 · 3d · 9.6M</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-semibold">Llama-3-8B (QLoRA)</td>
                <td className="px-3 py-2 font-mono-tech">8B · r=64</td>
                <td className="px-3 py-2 font-mono-tech">2.5% trainable</td>
                <td className="px-3 py-2">{zh ? '单卡 40GB · 未超越自研小模型' : '1×40GB · trails scratch model'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-xs text-slate-900 dark:text-white">
              {zh ? 'Llama-3-8B 单卡 40GB 显存核算（SI Tables 1–2）' : 'Llama-3-8B 40 GB GPU memory check (SI Tables 1–2)'}
            </strong>
            <GlassTabs
              aria-label={zh ? 'Llama-3-8B 微调模式' : 'Llama-3-8B fine-tuning regime'}
              value={mode}
              onValueChange={(v) => setMode(v as 'qlora' | 'full')}
              options={[
                { value: 'qlora', label: 'QLoRA (NF4)' },
                { value: 'full', label: zh ? '全精度 bf16' : 'Full bf16' },
              ]}
            />
          </div>
          <SafeSlider
            label={zh ? '打包序列 Batch N（≈8192 tok/条）' : 'Packed batch size N (~8192 tok)'}
            value={batchN}
            min={1}
            max={28}
            onChange={setBatchN}
          />
          <div className="grid grid-cols-3 gap-2">
            <MetricTile label={zh ? '静态占用' : 'Static'} value={`${mem.staticTotalGb.toFixed(1)} GB`} />
            <MetricTile label={zh ? '激活值 1.5×N' : 'Activations'} value={`${mem.activationsGb.toFixed(1)} GB`} />
            <MetricTile
              label={zh ? '总显存' : 'Total'}
              value={`${mem.grandTotalGb.toFixed(1)} GB`}
              hint={mem.fitsSingle40Gb ? (zh ? '≤ 40 GB 可装下' : 'Fits 40 GB') : (zh ? '超出单卡 40 GB' : 'Exceeds 40 GB')}
              accent={mem.fitsSingle40Gb ? 'emerald' : 'rose'}
            />
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className={`h-full transition-all ${mem.fitsSingle40Gb ? 'bg-emerald-500' : 'bg-rose-500'}`}
              style={{ width: `${Math.min(100, (mem.grandTotalGb / 120) * 100)}%` }}
            />
          </div>
          <div className="flex justify-between font-mono-tech text-[10px] text-slate-500 dark:text-slate-400">
            <span>0 GB</span>
            <span className="font-bold text-amber-600 dark:text-amber-400">40 GB A100</span>
            <span>80 GB</span>
            <span>120 GB</span>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
