import { useMemo, useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  AUDIT_NOTES,
  CIRCUIT_TARGET_CLASSES,
  GRAPH_TARGET_CLASSES,
  MAIN_TARGET_CLASSES,
} from '../data/metadesignData'
import { MetricTile, SectionCard } from './SharedUi'

const GROUP_BADGE: Record<string, { cls: string; zh: string; en: string }> = {
  solved: {
    cls: 'bg-emerald-500/15 text-emerald-800 border-emerald-500/35 dark:text-emerald-200',
    zh: '∞ 完美外推',
    en: '∞ Exact',
  },
  unexpected: {
    cls: 'bg-blue-500/15 text-blue-800 border-blue-500/35 dark:text-blue-200',
    zh: '前 3 态吻合',
    en: 'N≤2 match',
  },
  partial2: {
    cls: 'bg-amber-500/15 text-amber-800 border-amber-500/35 dark:text-amber-200',
    zh: '前 2 态吻合',
    en: 'N≤1 match',
  },
  partial1: {
    cls: 'bg-rose-500/15 text-rose-800 border-rose-500/35 dark:text-rose-200',
    zh: '仅 N=0 吻合',
    en: 'N=0 only',
  },
}

const AUDIT_TAG_CLS: Record<string, { cls: string; zh: string; en: string }> = {
  erratum: { cls: 'bg-rose-500/15 text-rose-800 dark:text-rose-200', zh: '原图笔误', en: 'Figure typo' },
  arithmetic: { cls: 'bg-amber-500/15 text-amber-800 dark:text-amber-200', zh: '算术核算', en: 'Arithmetic' },
  'si-anomaly': { cls: 'bg-violet-500/15 text-violet-800 dark:text-violet-200', zh: 'SI 差异', en: 'SI note' },
  insight: { cls: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-200', zh: '机理复现', en: 'Mechanism' },
}

export function ResultsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [filter, setFilter] = useState<'all' | 'solved' | 'unexpected' | 'partial'>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return MAIN_TARGET_CLASSES
    if (filter === 'partial') return MAIN_TARGET_CLASSES.filter((r) => r.group === 'partial1' || r.group === 'partial2')
    return MAIN_TARGET_CLASSES.filter((r) => r.group === filter)
  }, [filter])

  return (
    <SectionCard
      id="results"
      index="05"
      isDark={isDark}
      title={zh ? '20 类主任务量子态 + 14 电路态 + 3 图态总览' : 'All 20 optical, 14 circuit & 3 graph-state benchmarks'}
      subtitle={
        zh
          ? '完整收录 Supplementary Tables 3–8，并标注已知/首次发现属性、辅助光子数量与物理不可实现边界。'
          : 'Complete ledger from Supplementary Tables 3–8 with novelty status, ancilla notes, and physical feasibility bounds.'
      }
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <MetricTile label={zh ? '主任务完美外推 (∞)' : 'Optical exact (∞)'} value="6 / 20" hint={zh ? '含 2 项首次发现' : '2 novel discoveries'} accent="emerald" />
        <MetricTile label={zh ? '意外泛化 (N≤2 全对)' : 'Unexpected (N≤2)'} value="6 / 20" hint={zh ? '有限前缀歧义' : 'Prefix ambiguity'} accent="blue" />
        <MetricTile label={zh ? '量子电路完美外推' : 'Circuits exact (∞)'} value="5 / 14" hint={zh ? '含 1 项 0 匹配 (Spin-½)' : 'Spin-1/2: 0 match'} accent="emerald" />
        <MetricTile label={zh ? '量子图态完美外推' : 'Graph states exact'} value="3 / 3" hint="Linear · Ring · Star" accent="emerald" />
      </div>

      {/* Category breakdown stacked bar */}
      <div className="space-y-2 rounded-2xl border border-black/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span>{zh ? '20 类主任务结果分布（对照 Fig. 3 & Extended Data Fig. 2）' : 'Main-task 20-class distribution (Fig. 3 & ED Fig. 2)'}</span>
          <span className="font-mono-tech text-[11px] font-normal text-slate-500">
            {zh ? '采样成本：RTX 6000 4h/类（800–2500 样本，p=0.5, T=0.2）' : 'Sampling: 4h/class on RTX 6000 (800–2,500 samples, p=0.5, T=0.2)'}
          </span>
        </div>
        <div className="flex h-6 w-full overflow-hidden rounded-full text-[11px] font-bold text-white">
          <div className="flex items-center justify-center bg-emerald-600" style={{ width: '30%' }}>6 ∞</div>
          <div className="flex items-center justify-center bg-blue-600" style={{ width: '30%' }}>6 (N≤2)</div>
          <div className="flex items-center justify-center bg-amber-500" style={{ width: '20%' }}>4 (N≤1)</div>
          <div className="flex items-center justify-center bg-rose-600" style={{ width: '20%' }}>4 (N=0)</div>
        </div>
        <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
          {zh
            ? '训练集查重（ED Fig. 3 & 5）排除了“死记硬背”：在 5,600 万训练样本里虽偶然出现过一条在 N=0,1,2 吻合 GHZ 的代码，但它在 N=3 的保真度跌至 0.25，无法外推。而模型在所有 20 类、所有 N 上均超过训练集中最接近样本。'
            : 'Overlap checks against all 56M training samples (ED Figs. 3 & 5) rule out memorization: one training code matched GHZ for N=0,1,2 but fell to F=0.25 at N=3. Best model outputs beat the closest training sample across every target class and N.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <GlassTabs
          aria-label={zh ? '按外推结果筛选' : 'Filter by extrapolation status'}
          value={filter}
          onValueChange={(v) => setFilter(v as typeof filter)}
          options={[
            { value: 'all', label: zh ? '全部 (20)' : 'All (20)' },
            { value: 'solved', label: zh ? '完美外推 (6)' : 'Exact (6)' },
            { value: 'unexpected', label: zh ? '意外泛化 (6)' : 'N≤2 (6)' },
            { value: 'partial', label: zh ? '失败 (8)' : 'Failed (8)' },
          ]}
        />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-500/10 text-slate-700 dark:text-slate-200">
            <tr>
              <th className="whitespace-nowrap px-3 py-2">{zh ? '量子态类' : 'State class'}</th>
              <th className="whitespace-nowrap px-3 py-2">{zh ? '外推结果' : 'Status'}</th>
              <th className="whitespace-nowrap px-3 py-2">{zh ? '此前已知？' : 'Prior rule?'}</th>
              <th className="whitespace-nowrap px-3 py-2">{zh ? '维数' : 'Dim'}</th>
              <th className="px-3 py-2">{zh ? '物理说明与 SI 备注' : 'Physics & SI notes'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10 dark:divide-white/10">
            {filtered.map((row) => {
              const badge = GROUP_BADGE[row.group]
              return (
                <tr key={row.id} className="hover:bg-slate-500/[0.04]">
                  <td className="whitespace-nowrap px-3 py-2 font-semibold text-slate-900 dark:text-white">
                    {row.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <span className={`inline-block rounded-full border px-2 py-0.5 font-mono-tech text-[10.5px] font-semibold ${badge.cls}`}>
                      {badge[lang]}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {row.known ? (zh ? '已知（基线）' : 'Known') : <strong className="text-emerald-700 dark:text-emerald-300">{zh ? '未知' : 'Unknown'}</strong>}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 font-mono-tech">{`DIM${row.dim}`}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">
                    <div>{row.physicalNote[lang]}</div>
                    {row.ancillaNote && (
                      <div className="mt-0.5 text-[11px] text-amber-700 dark:text-amber-300">
                        {row.ancillaNote[lang]}
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Compact circuit & graph summary */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-black/10 bg-white/50 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
            {zh ? '量子电路 14 类结果（SI Tables 6–7）' : 'Circuit 14 classes (SI Tables 6–7)'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CIRCUIT_TARGET_CLASSES.map((c) => (
              <span
                key={c.name}
                className={`rounded-md border px-2 py-0.5 font-mono-tech text-[11px] ${
                  c.correctStates === 'inf'
                    ? 'border-emerald-500/35 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                    : c.correctStates === 2
                      ? 'border-amber-500/35 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                      : 'border-rose-500/35 bg-rose-500/15 text-rose-800 dark:text-rose-200'
                }`}
              >
                {c.name}: {c.correctStates === 'inf' ? '∞' : c.correctStates}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white/50 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="mb-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
            {zh ? '量子图态 3 类结果（SI Table 8）' : 'Graph-state 3 classes (SI Table 8)'}
          </div>
          <div className="space-y-1.5 text-xs">
            {GRAPH_TARGET_CLASSES.map((g) => (
              <div key={g.name} className="flex items-baseline justify-between gap-2 rounded-lg bg-emerald-500/10 px-2.5 py-1">
                <span className="font-mono-tech font-bold text-emerald-800 dark:text-emerald-200">{g.name} (∞)</span>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">{g.note[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  )
}

export function AuditAndLimitsSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  return (
    <SectionCard
      id="audit"
      index="06"
      isDark={isDark}
      title={zh ? '审稿级核查批注、开放局限与物理启示' : 'Referee-grade audit notes, limits & open questions'}
      subtitle={
        zh
          ? '逐项记录本地独立复算对原文/补充信息/官方代码仓库的交叉核验结果，以及论文 Discussion 指出的 4 个未解问题。'
          : 'Cross-checks across manuscript, Supplementary Information, and official GitHub repo, plus the 4 open questions in Discussion.'
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        {AUDIT_NOTES.map((note) => {
          const tag = AUDIT_TAG_CLS[note.tag]
          return (
            <article
              key={note.id}
              className="space-y-1.5 rounded-2xl border border-black/10 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex items-center gap-2">
                <span className={`rounded-md px-1.5 py-0.5 font-mono-tech text-[10px] font-bold ${tag.cls}`}>
                  {tag[lang]}
                </span>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">{note.title[lang]}</h3>
              </div>
              <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">{note.detail[lang]}</p>
            </article>
          )
        })}
      </div>

      <div className="rounded-2xl border border-black/10 bg-slate-500/[0.05] p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <h3 className="mb-2 text-sm font-bold text-slate-900 dark:text-white">
          {zh ? '论文指出的 4 个开放问题（Discussion, p. 7）' : 'Four open questions from Discussion (p. 7)'}
        </h3>
        <ol className="grid gap-2 text-xs leading-6 text-slate-700 md:grid-cols-2 dark:text-slate-300">
          <li>
            <strong>1. {zh ? '连续参数生成：' : 'Continuous parameters:'}</strong>{' '}
            {zh
              ? '目前仅支持离散特殊常数（整数、√2 等），难以高效输出任意实数相位或角度。'
              : 'Currently limited to discrete special numbers (integers, √2); continuous parameterization remains inefficient.'}
          </li>
          <li>
            <strong>2. {zh ? '样本效率：' : 'Data efficiency:'}</strong>{' '}
            {zh
              ? '依赖 5,600 万条廉价正演样本；对于正演模拟本身昂贵的物理领域需改进采样效率。'
              : 'Relies on 56M cheap forward simulations; domains with costly simulators need higher sample efficiency.'}
          </li>
          <li>
            <strong>3. {zh ? '符号任务缩放律：' : 'Symbolic scaling laws:'}</strong>{' '}
            {zh
              ? '自然语言 LLM 的神经缩放律如何迁移至符号数学/代码元解任务，尚无清晰理论。'
              : 'How Kaplan-style neural scaling laws translate to symbolic/mathematical discovery tasks is still unclear.'}
          </li>
          <li>
            <strong>4. {zh ? '跨学科迁移：' : 'Cross-domain generalization:'}</strong>{' '}
            {zh
              ? '可直接推广至超分辨显微术 (XLuminA)、引力波干涉仪、高能物理探测器与功能分子设计。'
              : 'Directly applicable to microscopy (XLuminA), gravitational-wave detectors, HEP hardware, and molecular design.'}
          </li>
        </ol>
      </div>
    </SectionCard>
  )
}
