import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import { DISTRIBUTION_STATS, TABLE1_QCSCHEMA_EXTRAS } from '../data/tae25Data'

export function PipelineAndFilteringSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const thCls = 'px-3 py-2 text-left text-[11px] font-semibold text-slate-500 uppercase dark:text-slate-400'
  const tdCls = 'px-3 py-2 text-xs text-slate-800 dark:text-slate-100'

  const graphStrategies: Array<{ title: Record<Lang, string>; detail: Record<Lang, string>; scope: string }> = [
    {
      title: { zh: 'Version 1 · 暴力组合穷举', en: 'Version 1 · Brute-Force Enumeration' },
      detail: {
        zh: '从无修饰骨架模板图出发，穷举全部重原子组合、单/双/三键类型，再饱和氢原子',
        en: 'Enumerates bare template graphs, atom assignments, and single/double/triple bonds before saturating H',
      },
      scope: zh ? '≤ 4 非氢原子全穷举' : 'Exhaustive for ≤ 4 heavy atoms',
    },
    {
      title: { zh: 'Version 2 & 3 · 度序列采样', en: 'Version 2 & 3 · Degree-Sequence Sampling' },
      detail: {
        zh: 'V2 先按重原子可用空余价态采样再加隐式氢；V3 把氢原子直接纳入显式度序列采样，覆盖非常规成键',
        en: 'V2 samples heavy-atom degree sequences then adds implicit H; V3 includes explicit H in degree sampling',
      },
      scope: zh ? '扩展至 5 非氢原子' : 'Scales to 5 heavy atoms',
    },
    {
      title: { zh: 'GPT-2 SMILES 生成器补充', en: 'GPT-2 Autoregressive SMILES Model' },
      detail: {
        zh: `在约 ${(DISTRIBUTION_STATS.gptTrainCountApprox / 1e6).toFixed(0)}M 个 B3LYP 成功优化的 5 重原子 SMILES 上训练，采样 ${(DISTRIBUTION_STATS.gptSampleCountApprox / 1e6).toFixed(1)}M 新图（${DISTRIBUTION_STATS.gptNoveltyRatePct}% 不在训练集内）`,
        en: `Trained on ~6M converged 5-heavy SMILES; sampled ~1.5M graphs at ${DISTRIBUTION_STATS.gptNoveltyRatePct}% novelty`,
      },
      scope: zh ? `贡献 5 重原子结构约 ${DISTRIBUTION_STATS.gptShareIn5HeavyPct}%` : `~${DISTRIBUTION_STATS.gptShareIn5HeavyPct}% of final 5-heavy structures`,
    },
  ]

  return (
    <section id="tae25-pipeline" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '02 · 端到端数据生成管线（Fig. 1 & Table 1）' : '02 · End-to-End Structure Generation, Filtering & QCSchema (Fig. 1 & Table 1)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh
            ? '从 ~600 万分子图到 73,040 个 W1-F12 平衡态单参考标号'
            : 'From Millions of Graphs to 73,040 W1-F12 Single-Reference Equilibrium Labels'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '论文用自下而上（bottom-up）的多策略图生成替代传统只从已知药物库提取片段（top-down）的思路：仅约束总电荷为 0、电子数为偶数且各元素不超过最高允许价态，随后通过由低到高的量子化学级联优化，并按全局图拓扑 + TAE 索引全程去重与合并重复构型。'
            : 'Rather than extracting top-down fragments from known drug databases, MSR-ACC builds candidate graphs bottom-up under minimal rules—zero charge, even electron count, and element max valencies—followed by an escalating 3D refinement cascade with global graph + TAE deduplication.'}
        </p>

        {/* Fig. 1 Pipeline SVG */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {zh ? 'Fig. 1 复现 · 图生成 → 3D 级联优化 → 三重物理筛选 → W1-F12 标记' : 'Fig. 1 Architecture · Graph Enumeration → 3D Cascade → Screening → W1-F12'}
            </span>
            <span className="font-mono-tech text-[11px]">
              OpenBabel + xtb + ORCA + Molpro 2024.1
            </span>
          </div>

          <svg
            viewBox="0 0 880 230"
            className="w-full min-w-[720px]"
            role="img"
            aria-label={zh ? 'MSR-ACC/TAE25 端到端数据生成流程图' : 'MSR-ACC/TAE25 end-to-end generation pipeline'}
          >
            <defs>
              <marker id="tae-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
            </defs>

            {/* Stage 1: Graph gen */}
            <rect x="12" y="18" width="166" height="92" rx="14" fill={isDark ? 'rgba(59,130,246,0.14)' : 'rgba(59,130,246,0.1)'} stroke={isDark ? '#60a5fa' : '#2563eb'} strokeWidth="1.2" />
            <text x="95" y="38" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '1. SMILES 图生成' : '1. SMILES Graph Gen'}
            </text>
            <text x="95" y="56" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              V1 (≤4) + V2/V3 deg-seq
            </text>
            <text x="95" y="72" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              + GPT-2 (1.5M @ 85% novel)
            </text>
            <text x="95" y="92" textAnchor="middle" fill={isDark ? '#93c5fd' : '#1d4ed8'} fontSize="9.5" fontWeight="600">
              {zh ? '仅限偶电子 · 零电荷 · 最高价' : 'Even e⁻ · Q=0 · max valency'}
            </text>

            <line x1="178" y1="64" x2="206" y2="64" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#tae-arrow)" />

            {/* Stage 2: 3D Cascade */}
            <rect x="208" y="18" width="194" height="92" rx="14" fill={isDark ? 'rgba(16,185,129,0.14)' : 'rgba(16,185,129,0.1)'} stroke={isDark ? '#34d399' : '#059669'} strokeWidth="1.2" />
            <text x="305" y="38" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '2. 3D 级联优化与构象搜索' : '2. 3D Cascade & Conformers'}
            </text>
            <text x="305" y="56" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              UFF (OpenBabel) → GFN2-xTB
            </text>
            <text x="305" y="72" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              → r²SCAN-3c → B3LYP/TZVPP
            </text>
            <text x="305" y="92" textAnchor="middle" fill={isDark ? '#6ee7b7' : '#047857'} fontSize="9.5" fontWeight="600">
              {zh ? '全实频验证 + 全局去重 (~1M)' : 'All-real freq + global index (~1M)'}
            </text>

            <line x1="402" y1="64" x2="430" y2="64" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#tae-arrow)" />

            {/* Stage 3: Filtering & Subsampling */}
            <rect x="432" y="18" width="212" height="92" rx="14" fill={isDark ? 'rgba(244,63,94,0.14)' : 'rgba(244,63,94,0.09)'} stroke={isDark ? '#fb7185' : '#e11d48'} strokeWidth="1.3" />
            <text x="538" y="38" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '3. 三重物理筛选与三维抽样' : '3. Screening & 3-Axis Subsample'}
            </text>
            <text x="538" y="56" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              GFN-FF + R_cov 单连通图
            </text>
            <text x="538" y="72" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              S₀–T₁ &gt; 0 (~5%↓) · %TAE[(T)]≤6% (~5%↓)
            </text>
            <text x="538" y="92" textAnchor="middle" fill={isDark ? '#fda4af' : '#be123c'} fontSize="9.5" fontWeight="600">
              {zh ? '重原子数 × s区 × 第3周期分层' : 'Heavy count × s-block × 3rd-row'}
            </text>

            <line x1="644" y1="64" x2="672" y2="64" stroke={isDark ? '#94a3b8' : '#475569'} strokeWidth="1.4" markerEnd="url(#tae-arrow)" />

            {/* Stage 4: W1-F12 + Zenodo */}
            <rect x="674" y="18" width="194" height="92" rx="14" fill={isDark ? 'rgba(245,158,11,0.15)' : 'rgba(245,158,11,0.1)'} stroke={isDark ? '#fbbf24' : '#d97706'} strokeWidth="1.3" />
            <text x="771" y="38" textAnchor="middle" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '4. W1-F12 与 QCSchema 发布' : '4. W1-F12 & QCSchema'}
            </text>
            <text x="771" y="56" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              Molpro 2024.1 · 73,040 分子
            </text>
            <text x="771" y="72" textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5" fontFamily="var(--font-mono)">
              + 99% / 1% 脱漏划分 + DFT TAE
            </text>
            <text x="771" y="92" textAnchor="middle" fill={isDark ? '#fcd34d' : '#b45309'} fontSize="9.5" fontWeight="600">
              {zh ? '复核 W1-F12 %TAE[(T)] ≤ 6%' : 'Re-verify %TAE[(T)]@W1-F12 ≤ 6%'}
            </text>

            {/* Bottom sub-strip: Deduplication & Subsampling rules */}
            <rect
              x="12"
              y="128"
              width="856"
              height="86"
              rx="14"
              fill={isDark ? 'rgba(15,23,42,0.5)' : 'rgba(248,250,252,0.88)'}
              stroke={isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.12)'}
              strokeDasharray="4 4"
            />
            <text x="26" y="150" fill={isDark ? '#f8fafc' : '#0f172a'} fontSize="11" fontWeight="700">
              {zh ? '关键工程保障：全局去重 + 预算驱动三维抽样 + 基准脱漏' : 'Engineering Guarantees: Global Deduplication + Budget-Optimal Subsampling + De-leaking'}
            </text>
            <text x="26" y="171" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              • {zh ? '每步优化后以（GFN-FF 重建分子图 + 当前理论级别 TAE）查全局索引去重合并；所有入选分子均完成 B3LYP-D3(BJ)/def2-TZVPP 谐频检验（无虚频）' : 'Each optimization stage merges duplicates matching reconstructed molecular graph + TAE; all final species pass harmonic-frequency minimum verification'}
            </text>
            <text x="26" y="191" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="10" fontFamily="var(--font-mono)">
              • {zh ? '≤4 非氢原子全量标记，5 非氢原子按（重原子数 × 是否含 s 区元素 × 是否含第 3 周期）固定算力预算分层抽样；发布前剔除与 W4-17/GMTKN55 重合反应' : 'All ≤4-heavy species labeled; 5-heavy subsampled by (size × s-block × 3rd-period) cost brackets; graph-matched overlaps with W4-17/GMTKN55 removed'}
            </text>
          </svg>
        </div>

        {/* 3 Graph Strategies Cards */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {graphStrategies.map((g) => (
            <div key={g.title.en} className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="text-sm font-semibold text-slate-950 dark:text-white">{g.title[lang]}</div>
              <div className="mt-1 font-mono-tech text-[11px] font-semibold text-blue-700 dark:text-blue-300">{g.scope}</div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{g.detail[lang]}</p>
            </div>
          ))}
        </div>

        {/* Table 1: QCSchema extras */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            Table 1 (p. 5) · {zh ? 'QCSchema 数据记录中的 extras 扩展字段（含几何坐标为 bohr）' : 'Labels Included in the QCSchema extras Field (Coordinates in Bohr)'}
          </h3>
          <div className="mt-2 overflow-x-auto rounded-2xl border border-black/8 dark:border-white/10">
            <table className="w-full min-w-[600px] text-xs">
              <thead className="bg-white/60 dark:bg-white/[0.04]">
                <tr>
                  <th className={thCls}>{zh ? '字段键名 (Key)' : 'Key'}</th>
                  <th className={thCls}>{zh ? '含义说明' : 'Description'}</th>
                  <th className={thCls}>{zh ? '单位 / 格式' : 'Unit'}</th>
                </tr>
              </thead>
              <tbody>
                {TABLE1_QCSCHEMA_EXTRAS.map((row) => (
                  <tr key={row.key} className="border-t border-black/8 dark:border-white/10">
                    <td className={`${tdCls} font-mono-tech font-semibold text-blue-700 dark:text-blue-300`}>{row.key}</td>
                    <td className={tdCls}>{row.description[lang]}</td>
                    <td className={`${tdCls} font-mono-tech text-slate-600 dark:text-slate-400`}>{row.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {zh
              ? '注：每条记录标准 QCSchema 主字段包含 geometry（bohr 单位笛卡尔坐标）、symbols（元素符号）、molecular_charge（0）与 molecular_multiplicity（1，闭壳层单重态）。'
              : 'Standard top-level QCSchema fields record Cartesian coordinates in bohr (geometry), element symbols (symbols), molecular_charge (0), and molecular_multiplicity (1).'}
          </p>
        </div>
      </GlassCard>
    </section>
  )
}
