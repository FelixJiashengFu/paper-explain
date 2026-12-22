import { useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { PROVENANCE_ITEMS, type ProvenanceAuditItem } from '../data/uniMacro2Data'

export function ProvenanceAuditSection({
  lang,
  isDark,
}: {
  lang: Lang
  isDark: boolean
}) {
  const [filter, setFilter] = useState<'all' | ProvenanceAuditItem['status']>('all')

  const filtered =
    filter === 'all' ? PROVENANCE_ITEMS : PROVENANCE_ITEMS.filter((it) => it.status === filter)

  const badgeStyle = (status: ProvenanceAuditItem['status']) => {
    switch (status) {
      case 'verified':
        return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
      case 'derived-nuance':
        return 'border-blue-500/30 bg-blue-500/10 text-blue-800 dark:text-blue-300'
      case 'unverified-si':
        return 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
    }
  }

  const badgeText = (status: ProvenanceAuditItem['status']) => {
    switch (status) {
      case 'verified':
        return lang === 'zh' ? '原文复算核验' : 'Verified Calculation'
      case 'derived-nuance':
        return lang === 'zh' ? '审读细节发现' : 'Deep-Read Nuance'
      case 'unverified-si':
        return lang === 'zh' ? '未附 SI · 不可核实' : 'Unattached SI'
    }
  }

  return (
    <section id="um2-audit" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {lang === 'zh' ? '溯源审计与展望 · Provenance & Outlook' : 'Provenance Audit & Outlook'}
            </span>
            <h2 className="mt-1 font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '数值复算台账、深度审读发现与未附补充材料边界'
                : 'Arithmetic Verification Ledger, Deep-Read Nuances & Unattached SI Scope'}
            </h2>
          </div>
          <GlassTabs
            aria-label="Provenance filter"
            size="sm"
            value={filter}
            onValueChange={setFilter}
            options={[
              { value: 'all', label: lang === 'zh' ? '全部' : 'All' },
              { value: 'verified', label: lang === 'zh' ? '精确核验' : 'Verified' },
              { value: 'derived-nuance', label: lang === 'zh' ? '审读发现' : 'Nuances' },
              { value: 'unverified-si', label: lang === 'zh' ? '未附 SI' : 'Missing SI' },
            ]}
          />
        </div>

        <div className="space-y-3">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold ${badgeStyle(item.status)}`}
                >
                  {badgeText(item.status)}
                </span>
                <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                  {item.source}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-950 dark:text-white">
                {item.claim[lang]}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.audit[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Outlook from Page 11 */}
        <div className="mt-6 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {lang === 'zh' ? '原文未来展望（Summary and Outlook, Page 11）' : 'Authors’ Outlook (Page 11)'}
          </h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 text-xs leading-relaxed text-slate-700 md:grid-cols-3 dark:text-slate-300">
            <li className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/[0.04]">
              <strong className="block text-slate-900 dark:text-white">
                {lang === 'zh' ? '1. 合成可达序列约束' : '1. Synthesis-Constrained Search'}
              </strong>
              {lang === 'zh'
                ? '将高通量序列筛选限定在特定聚合反应路径实际可合成的排列集合内，并对随机共聚按反应条件决定的序列分布做系综加权平均。'
                : 'Restrict sequence searches to arrangements accessible via a given polymerization route, and average stochastic copolymer predictions over reaction-conditioned sequence distributions.'}
            </li>
            <li className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/[0.04]">
              <strong className="block text-slate-900 dark:text-white">
                {lang === 'zh' ? '2. 链构象与加工历史拓展' : '2. Conformation & Processing History'}
              </strong>
              {lang === 'zh'
                ? '当前表示仍止步于二维单链连接图；若进一步纳入三维链构象与链间堆积信息，将有望区分“连接拓扑相同但加工热历史不同”的聚合物材料。'
                : 'Extending beyond 2D single-chain connectivity to 3D chain conformations and interchain packing will distinguish polymers sharing identical topology but different processing histories.'}
            </li>
            <li className="rounded-xl bg-black/[0.03] p-3 dark:bg-white/[0.04]">
              <strong className="block text-slate-900 dark:text-white">
                {lang === 'zh' ? '3. 序列可控聚合物实验验证' : '3. Experimental Sequence-Controlled Tests'}
              </strong>
              {lang === 'zh'
                ? '直接对序列精准可控合成的寡聚物/高分子开展光电或热力学测量，以实测数据检验跨尺度预测模型的排序与外推可靠性。'
                : 'Direct experimental measurements on sequence-controlled polymers will provide an empirical benchmark for the model’s sequence-resolved predictions.'}
            </li>
          </ul>
        </div>
      </GlassCard>
    </section>
  )
}
