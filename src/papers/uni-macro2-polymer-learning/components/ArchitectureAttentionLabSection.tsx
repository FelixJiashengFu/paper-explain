import { useMemo, useState } from 'react'
import { MathFormula } from '@/components/MathFormula'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { Lang } from '@/data/paperTypes'
import {
  buildChainGraph,
  computeStage2Attention,
  type ChainTopologyId,
  type SequencePatternId,
} from '../engine/uniMacro2Engine'

const TOPOLOGY_LABELS: Record<ChainTopologyId, Record<Lang, string>> = {
  linear: { zh: '线性 Linear', en: 'Linear' },
  cyclic: { zh: '环形 Cyclic', en: 'Cyclic' },
  branched: { zh: '支化 Branched', en: 'Branched' },
  comb: { zh: '梳状 Comb', en: 'Comb' },
  star: { zh: '星形 Star', en: 'Star' },
}

const PATTERN_LABELS: Record<SequencePatternId, Record<Lang, string>> = {
  block: { zh: '嵌段 Block', en: 'Block' },
  alternating: { zh: '交替 Alt', en: 'Alternating' },
  gradient: { zh: '梯度 Gradient', en: 'Gradient' },
  random: { zh: '无规 Random', en: 'Random' },
  'junction-enriched': { zh: '节点富集 Junction', en: 'Junction' },
}

export function ArchitectureAttentionLabSection({
  lang,
  isDark,
}: {
  lang: Lang
  isDark: boolean
}) {
  const [topology, setTopology] = useState<ChainTopologyId>('linear')
  const [pattern, setPattern] = useState<SequencePatternId>('block')
  const [queryNode, setQueryNode] = useState<number>(0)
  const [betaScaled, setBetaScaled] = useState<number>(35) // 0.35
  const [affinityScaled, setAffinityScaled] = useState<number>(120) // +1.20 (range -200..200)
  const [twoHopOnly, setTwoHopOnly] = useState<boolean>(false)
  const [matrixMode, setMatrixMode] = useState<'attention' | 'distance'>('attention')

  const beta = betaScaled / 100
  const affinityContrast = affinityScaled / 100

  const graph = useMemo(() => buildChainGraph(topology, pattern), [topology, pattern])
  const attn = useMemo(
    () =>
      computeStage2Attention(graph, queryNode, {
        beta,
        affinityContrast,
        twoHopOnly,
      }),
    [graph, queryNode, beta, affinityContrast, twoHopOnly],
  )

  const maxWeight = useMemo(
    () => Math.max(...attn.queryWeights, 0.001),
    [attn.queryWeights],
  )

  return (
    <section id="um2-arch-lab" className="flex scroll-mt-24 flex-col gap-6">
      {/* Architecture Diagram Card */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {lang === 'zh' ? '架构拆解 · Figure 1' : 'Architecture · Figure 1'}
            </span>
            <h2 className="mt-1 font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {lang === 'zh'
                ? '双阶段跨尺度耦合：从原子化学到全局链拓扑'
                : 'Two-Stage Cross-Scale Coupling: Atom Semantics to Global Chain Graph'}
            </h2>
          </div>
          <span className="rounded-full border border-teal-600/30 bg-teal-600/10 px-3 py-1 font-mono-tech text-[11px] font-semibold text-teal-800 dark:border-teal-400/30 dark:text-teal-300">
            2L Stage-1 + 2L Stage-2 · 0.28 M Params
          </span>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {lang === 'zh'
            ? 'Uni-Macro2 避免把整条高分子的所有原子直接丢进全局注意力（那会导致 O(N_atom²) 显存爆炸），而是先对“去重后的单体种类”运行轻量原子级 Transformer（Stage-1，218,460 参数），得到每种单体的紧凑嵌入 V₁, V₂；再将其挂载到显式单链连接图的对应单体节点上，经局部邻域消息传递与带图距离偏置的全局链级 Transformer（Stage-2）端到端联合训练。'
            : 'Instead of running O(N_atom²) attention over every atom in a macromolecule, Uni-Macro2 first encodes each distinct monomer species once via a lightweight atomic Transformer (Stage-1, 218,460 params) to yield compact vectors V₁, V₂. It then maps those embeddings onto every monomer instance of the explicit polymer connectivity graph and applies local message passing plus distance-biased global self-attention (Stage-2) end-to-end.'}
        </p>

        {/* Clean Vector Architecture Schematic (Figure 1a-d) */}
        <div className="overflow-x-auto rounded-2xl border border-black/8 bg-white/60 p-4 dark:border-white/10 dark:bg-slate-950/40">
          <svg
            viewBox="0 0 860 235"
            className="mx-auto w-full min-w-[680px]"
            role="img"
            aria-label={
              lang === 'zh'
                ? 'Uni-Macro2 双阶段跨尺度架构示意图'
                : 'Uni-Macro2 two-stage cross-scale architecture diagram'
            }
          >
            <defs>
              <marker
                id="um2-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#94a3b8' : '#475569'} />
              </marker>
            </defs>

            {/* Box 1: Distinct Monomer Molecular Graphs */}
            <rect
              x="12"
              y="26"
              width="162"
              height="145"
              rx="16"
              fill={isDark ? 'rgba(15,23,42,0.75)' : 'rgba(248,250,252,0.95)'}
              stroke={isDark ? 'rgba(148,163,184,0.3)' : 'rgba(15,23,42,0.16)'}
            />
            <text
              x="93"
              y="48"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={isDark ? '#5eead4' : '#0f766e'}
            >
              {lang === 'zh' ? '1. 去重单体图' : '1. Unique Monomers'}
            </text>
            {/* Monomer A mini hex */}
            <polygon
              points="52,70 68,61 84,70 84,88 68,97 52,88"
              fill="rgba(37,99,235,0.16)"
              stroke="#2563eb"
              strokeWidth="1.8"
            />
            <text x="68" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2563eb">
              A
            </text>
            {/* Monomer B mini pent */}
            <polygon
              points="118,64 137,74 131,94 105,94 99,74"
              fill="rgba(234,88,12,0.16)"
              stroke="#ea580c"
              strokeWidth="1.8"
            />
            <text x="118" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ea580c">
              B
            </text>
            <text
              x="93"
              y="120"
              textAnchor="middle"
              fontSize="9.5"
              fill={isDark ? '#cbd5e1' : '#334155'}
            >
              {lang === 'zh' ? '原子描述符 + 键级' : 'Atom feats + Bond order'}
            </text>
            <text
              x="93"
              y="135"
              textAnchor="middle"
              fontSize="9.5"
              fill={isDark ? '#cbd5e1' : '#334155'}
            >
              {lang === 'zh' ? '原子最短路径距离矩阵' : 'Intra-monomer graph dist'}
            </text>
            <text
              x="93"
              y="156"
              textAnchor="middle"
              fontSize="9"
              fontFamily="monospace"
              fill={isDark ? '#94a3b8' : '#64748b'}
            >
              O(N_unique_monomers)
            </text>

            {/* Arrow 1 -> 2 */}
            <line
              x1="174"
              y1="98"
              x2="202"
              y2="98"
              stroke={isDark ? '#94a3b8' : '#475569'}
              strokeWidth="1.8"
              markerEnd="url(#um2-arrow)"
            />

            {/* Box 2: Stage-1 Monomer Semantic Encoder */}
            <rect
              x="206"
              y="26"
              width="192"
              height="145"
              rx="16"
              fill={isDark ? 'rgba(30,58,138,0.28)' : 'rgba(239,246,255,0.92)'}
              stroke={isDark ? 'rgba(96,165,250,0.45)' : 'rgba(37,99,235,0.35)'}
            />
            <text
              x="302"
              y="48"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={isDark ? '#93c5fd' : '#1d4ed8'}
            >
              {lang === 'zh' ? 'Stage-1：单体语义编码器' : 'Stage-1: Monomer Encoder'}
            </text>
            <rect
              x="222"
              y="58"
              width="160"
              height="28"
              rx="8"
              fill={isDark ? 'rgba(15,23,42,0.65)' : 'rgba(255,255,255,0.85)'}
              stroke={isDark ? 'rgba(147,197,253,0.35)' : 'rgba(37,99,235,0.22)'}
            />
            <text
              x="302"
              y="76"
              textAnchor="middle"
              fontSize="10"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
            >
              {lang === 'zh' ? '轻量 Uni-Macro Transformer (2L)' : 'Lightweight Uni-Macro (2L)'}
            </text>
            <rect
              x="222"
              y="93"
              width="160"
              height="28"
              rx="8"
              fill={isDark ? 'rgba(15,23,42,0.65)' : 'rgba(255,255,255,0.85)'}
              stroke={isDark ? 'rgba(147,197,253,0.35)' : 'rgba(37,99,235,0.22)'}
            />
            <text
              x="302"
              y="111"
              textAnchor="middle"
              fontSize="10"
              fill={isDark ? '#e2e8f0' : '#1e293b'}
            >
              {lang === 'zh' ? '邻域消息传递 + 原子子结构嵌入' : 'Local MP + Substructure Emb'}
            </text>
            {/* Output vectors V1, V2 */}
            <rect x="234" y="132" width="60" height="24" rx="7" fill="#2563eb" />
            <text x="264" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
              Emb V₁
            </text>
            <rect x="310" y="132" width="60" height="24" rx="7" fill="#ea580c" />
            <text x="340" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
              Emb V₂
            </text>

            {/* Arrow 2 -> 3 */}
            <line
              x1="398"
              y1="98"
              x2="426"
              y2="98"
              stroke={isDark ? '#94a3b8' : '#475569'}
              strokeWidth="1.8"
              markerEnd="url(#um2-arrow)"
            />

            {/* Box 3: Stage-2 Polymer Backbone Encoder */}
            <rect
              x="430"
              y="26"
              width="244"
              height="145"
              rx="16"
              fill={isDark ? 'rgba(19,78,74,0.32)' : 'rgba(240,253,250,0.95)'}
              stroke={isDark ? 'rgba(45,212,191,0.45)' : 'rgba(15,118,110,0.38)'}
            />
            <text
              x="552"
              y="48"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={isDark ? '#5eead4' : '#0f766e'}
            >
              {lang === 'zh' ? 'Stage-2：链拓扑全局编码器' : 'Stage-2: Backbone Encoder'}
            </text>
            {/* Mini polymer graph mapped with V1/V2 */}
            <line x1="458" y1="74" x2="646" y2="74" stroke={isDark ? '#64748b' : '#94a3b8'} strokeWidth="2" />
            <line x1="552" y1="74" x2="552" y2="96" stroke={isDark ? '#64748b' : '#94a3b8'} strokeWidth="2" />
            {[
              { x: 458, y: 74, c: '#2563eb' },
              { x: 505, y: 74, c: '#ea580c' },
              { x: 552, y: 74, c: '#2563eb' },
              { x: 599, y: 74, c: '#2563eb' },
              { x: 646, y: 74, c: '#ea580c' },
              { x: 552, y: 96, c: '#ea580c' },
            ].map((nd, idx) => (
              <circle key={idx} cx={nd.x} cy={nd.y} r="7" fill={nd.c} stroke="#fff" strokeWidth="1.5" />
            ))}
            <rect
              x="448"
              y="112"
              width="208"
              height="48"
              rx="9"
              fill={isDark ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.88)'}
              stroke={isDark ? 'rgba(45,212,191,0.35)' : 'rgba(15,118,110,0.24)'}
            />
            <text
              x="552"
              y="131"
              textAnchor="middle"
              fontSize="10"
              fontWeight="600"
              fill={isDark ? '#e2e8f0' : '#0f172a'}
            >
              {lang === 'zh' ? '局部消息传递 → 全局链 Transformer (2L)' : 'Local MP → Global Chain Transformer (2L)'}
            </text>
            <text
              x="552"
              y="149"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="monospace"
              fill={isDark ? '#5eead4' : '#0f766e'}
            >
              Attention Bias: −βₕ · Dᵢⱼ (shortest path)
            </text>

            {/* Arrow 3 -> 4 */}
            <line
              x1="674"
              y1="98"
              x2="702"
              y2="98"
              stroke={isDark ? '#94a3b8' : '#475569'}
              strokeWidth="1.8"
              markerEnd="url(#um2-arrow)"
            />

            {/* Box 4: Full-Resolution Property Readout */}
            <rect
              x="706"
              y="26"
              width="142"
              height="145"
              rx="16"
              fill={isDark ? 'rgba(15,23,42,0.75)' : 'rgba(248,250,252,0.95)'}
              stroke={isDark ? 'rgba(148,163,184,0.3)' : 'rgba(15,23,42,0.16)'}
            />
            <text
              x="777"
              y="48"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill={isDark ? '#f8fafc' : '#0f172a'}
            >
              {lang === 'zh' ? '4. 全分辨率预测' : '4. Readout Head'}
            </text>
            <text
              x="777"
              y="74"
              textAnchor="middle"
              fontSize="9.5"
              fill={isDark ? '#cbd5e1' : '#334155'}
            >
              {lang === 'zh' ? '池化单体 + 池化链表示' : 'Pooled monomer + chain'}
            </text>
            <text
              x="777"
              y="91"
              textAnchor="middle"
              fontSize="9.5"
              fill={isDark ? '#cbd5e1' : '#334155'}
            >
              {lang === 'zh' ? '+ 组成比例 + 链描述符' : '+ composition + chain desc.'}
            </text>
            <rect
              x="722"
              y="108"
              width="110"
              height="48"
              rx="9"
              fill={isDark ? 'rgba(20,184,166,0.18)' : 'rgba(204,251,241,0.75)'}
              stroke={isDark ? 'rgba(45,212,191,0.4)' : 'rgba(15,118,110,0.3)'}
            />
            <text
              x="777"
              y="128"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill={isDark ? '#99f6e4' : '#115e59'}
            >
              EA · IP · ρ · R_g
            </text>
            <text
              x="777"
              y="145"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill={isDark ? '#99f6e4' : '#115e59'}
            >
              log₁₀D · S(q) · ε_r · n
            </text>

            {/* Bottom Ablation Footnote Bar (Fig 1d) */}
            <rect
              x="12"
              y="186"
              width="836"
              height="38"
              rx="10"
              fill={isDark ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)'}
            />
            <text
              x="28"
              y="209"
              fontSize="10"
              fontWeight="600"
              fill={isDark ? '#cbd5e1' : '#334155'}
            >
              {lang === 'zh'
                ? '图 1d 消融对照：Stage-1 Only = 按组成池化 V₁/V₂（无链图，218,460 参数） · Stage-2 Only = 可训练单体 ID 嵌入 + 链编码器（未见单体回退均值嵌入）'
                : 'Fig. 1d Ablations: Stage-1 Only = composition-pooled V₁/V₂ (no chain graph, 218,460 params) · Stage-2 Only = trainable monomer-ID table + chain encoder'}
            </text>
          </svg>
        </div>

        {/* Core Equation Box (Page 12) */}
        <div className="mt-5 rounded-2xl border border-teal-600/20 bg-teal-50/60 p-4 dark:border-teal-400/20 dark:bg-teal-950/25">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-teal-900 dark:text-teal-200">
            <span>
              {lang === 'zh'
                ? '核心方程 · Stage-2 距离偏置全局自注意力（Methods, Page 12）'
                : 'Core Equation · Stage-2 Distance-Biased Global Self-Attention (Methods, Page 12)'}
            </span>
            <span className="font-mono-tech text-[11px] opacity-80">
              {lang === 'zh' ? '距离矩阵 Dᵢⱼ 同时调制注意力分数与节点更新' : 'Dᵢⱼ modulates both attention scores & node updates'}
            </span>
          </div>
          <MathFormula
            display
            tex="a_{ij}^{(h)} = \operatorname{softmax}_j\!\left(\frac{\left(q_i^{(h)}\right)^T k_j^{(h)}}{\sqrt{d_h}} - \beta_h D_{ij}\right)"
          />
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {lang === 'zh'
              ? '其中 qᵢ⁽ʰ⁾, kⱼ⁽ʰ⁾ ∈ ℝ^{d_h} 是单体节点 i, j 在注意力头 h 下的查询与键向量，Dᵢⱼ 是沿高分子主链连接图的最短路径跳数，βₕ 控制该头的距离衰减偏置。当 Dᵢⱼ 被限制在 ≤ 2 时，即退化为表 4 中的 Two-hop attention 消融模型。'
              : 'Here qᵢ⁽ʰ⁾, kⱼ⁽ʰ⁾ ∈ ℝ^{d_h} are head-h query and key vectors, Dᵢⱼ is the shortest-path hop distance along the polymer chain graph, and βₕ controls the distance-decay bias. Masking logits with Dᵢⱼ > 2 reproduces the Table 4 two-hop attention ablation.'}
          </p>
        </div>
      </GlassCard>

      {/* Interactive Lab 1: Stage-2 Topology & Distance-Biased Attention Workbench */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
              {lang === 'zh' ? '交互实验室 1 · 实时求解器' : 'Interactive Lab 1 · Live Solver'}
            </span>
            <h3 className="mt-1 font-editorial text-xl text-slate-950 sm:text-2xl dark:text-white">
              {lang === 'zh'
                ? '五种高分子链拓扑、最短路径矩阵 Dᵢⱼ 与全局 vs 两跳注意力'
                : 'Five Polymer Topologies, Shortest-Path Dᵢⱼ & Global vs Two-Hop Attention'}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {lang === 'zh'
                ? '点击任意单体节点作为查询点 i，拖动距离偏置 βₕ 与化学亲和对比度，并切换“两跳截断”直观感受 GNN 局域感受野瓶颈与全局注意力的差异（教学演示：12-mer 链图精确 BFS + Page 12 方程）。'
                : 'Click any monomer node as query i, sweep distance bias βₕ and chemical affinity contrast, and toggle Two-Hop Mask to visualize the local receptive-field bottleneck vs global attention (12-mer exact BFS + Page 12 Eq.).'}
            </p>
          </div>
          <GlassTabs
            aria-label="Matrix display mode"
            size="sm"
            value={matrixMode}
            onValueChange={setMatrixMode}
            options={[
              { value: 'attention', label: lang === 'zh' ? '注意力矩阵 aᵢⱼ' : 'Attention aᵢⱼ' },
              { value: 'distance', label: lang === 'zh' ? '最短路径 Dᵢⱼ' : 'Shortest Path Dᵢⱼ' },
            ]}
          />
        </div>

        {/* Topology & Sequence Controls */}
        <div className="mb-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 shrink-0 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '链拓扑' : 'Topology'}
            </span>
            <div className="overflow-x-auto">
              <GlassTabs
                aria-label="Chain topology"
                size="sm"
                value={topology}
                onValueChange={setTopology}
                options={(Object.keys(TOPOLOGY_LABELS) as ChainTopologyId[]).map((t) => ({
                  value: t,
                  label: TOPOLOGY_LABELS[t][lang],
                }))}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="w-20 shrink-0 text-xs font-semibold text-slate-600 dark:text-slate-400">
              {lang === 'zh' ? '序列模式' : 'Sequence'}
            </span>
            <div className="overflow-x-auto">
              <GlassTabs
                aria-label="Sequence pattern"
                size="sm"
                value={pattern}
                onValueChange={setPattern}
                options={(Object.keys(PATTERN_LABELS) as SequencePatternId[]).map((p) => ({
                  value: p,
                  label: PATTERN_LABELS[p][lang],
                }))}
              />
            </div>
          </div>
        </div>

        {/* Sliders + Switch */}
        <div className="mb-6 grid grid-cols-1 gap-4 rounded-2xl border border-black/8 bg-white/55 p-4 md:grid-cols-3 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-800 dark:text-slate-200">
                {lang === 'zh' ? '距离衰减偏置 βₕ' : 'Distance Bias βₕ'}
              </span>
              <span className="font-mono-tech font-semibold text-teal-700 dark:text-teal-300">
                {beta.toFixed(2)}
              </span>
            </div>
            <RangeSlider
              label=""
              showValue={false}
              min={0}
              max={150}
              step={5}
              value={betaScaled}
              onChange={setBetaScaled}
              size="sm"
              color="#0f766e"
            />
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'zh'
                ? 'βₕ = 0：无距离惩罚；βₕ 越大越偏局域'
                : 'βₕ = 0: pure global; larger βₕ localizes attention'}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-800 dark:text-slate-200">
                {lang === 'zh' ? '同类单体语义亲和 (qᵀk/√d)' : 'Same-Type Semantic Affinity'}
              </span>
              <span className="font-mono-tech font-semibold text-blue-700 dark:text-blue-300">
                {affinityContrast >= 0 ? `+${affinityContrast.toFixed(2)}` : affinityContrast.toFixed(2)}
              </span>
            </div>
            <RangeSlider
              label=""
              showValue={false}
              min={-200}
              max={200}
              step={10}
              value={affinityScaled}
              onChange={setAffinityScaled}
              size="sm"
              color="#2563eb"
            />
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'zh'
                ? '正值偏好同类单体（A↔A），负值偏好异类耦合（A↔B）'
                : 'Positive favors same chemistry (A↔A); negative favors A↔B'}
            </span>
          </div>

          <div className="flex flex-col justify-center gap-2 border-t border-black/8 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-4 dark:border-white/10">
            <Switch
              checked={twoHopOnly}
              onChange={setTwoHopOnly}
              size="sm"
              color="#e11d48"
              label={
                lang === 'zh'
                  ? '两跳注意力截断 (Dᵢⱼ ≤ 2)'
                  : 'Two-Hop Mask (Dᵢⱼ ≤ 2)'
              }
              description={
                lang === 'zh'
                  ? '复现表 4 Two-hop 消融（VIPEA 50.91→56.45 meV）'
                  : 'Table 4 ablation (VIPEA 50.91→56.45 meV)'
              }
            />
          </div>
        </div>

        {/* Visual Split: Left Polymer Graph, Right 12x12 Matrix */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Interactive SVG Polymer Chain */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/65 p-4 lg:col-span-7 dark:border-white/10 dark:bg-slate-950/45">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'zh'
                  ? `点击节点切换查询单体 i（当前：节点 #${queryNode} · 单体 ${graph.nodes[queryNode].monomerType}）`
                  : `Click any node to set query i (Selected: #${queryNode} · Monomer ${graph.nodes[queryNode].monomerType})`}
              </span>
              <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'zh' ? '蓝=A · 橙=B · 青弧=注意力权重' : 'Blue=A · Orange=B · Teal arcs=aᵢⱼ'}
              </span>
            </div>

            <svg viewBox="0 0 360 220" className="w-full select-none">
              {/* Attention arcs from queryNode to every node j */}
              {graph.nodes.map((target) => {
                if (target.id === queryNode) return null
                const w = attn.queryWeights[target.id]
                if (w <= 0.002) return null
                const src = graph.nodes[queryNode]
                const mx = (src.x + target.x) / 2
                const my = (src.y + target.y) / 2 - 24 * Math.sign(target.id - queryNode || 1)
                const rel = w / maxWeight
                return (
                  <path
                    key={`attn-${target.id}`}
                    d={`M ${src.x} ${src.y} Q ${mx} ${my} ${target.x} ${target.y}`}
                    fill="none"
                    stroke={isDark ? '#2dd4bf' : '#0d9488'}
                    strokeWidth={1 + 4.2 * rel}
                    strokeOpacity={0.18 + 0.72 * rel}
                    strokeLinecap="round"
                  />
                )
              })}

              {/* Backbone covalent edges */}
              {graph.edges.map(([u, v], idx) => (
                <line
                  key={`edge-${idx}`}
                  x1={graph.nodes[u].x}
                  y1={graph.nodes[u].y}
                  x2={graph.nodes[v].x}
                  y2={graph.nodes[v].y}
                  stroke={isDark ? 'rgba(203,213,225,0.45)' : 'rgba(51,65,85,0.42)'}
                  strokeWidth="2.4"
                />
              ))}

              {/* Polymer Monomer Nodes */}
              {graph.nodes.map((node) => {
                const isQuery = node.id === queryNode
                const d = graph.distances[queryNode][node.id]
                const masked = twoHopOnly && d > 2
                const w = attn.queryWeights[node.id]
                const fill =
                  node.monomerType === 'A'
                    ? masked
                      ? '#94a3b8'
                      : '#2563eb'
                    : masked
                      ? '#94a3b8'
                      : '#ea580c'
                return (
                  <g
                    key={node.id}
                    onClick={() => setQueryNode(node.id)}
                    className="cursor-pointer"
                  >
                    {isQuery && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="18"
                        fill="none"
                        stroke={isDark ? '#5eead4' : '#0f766e'}
                        strokeWidth="2.4"
                        strokeDasharray="3 2"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isQuery ? 12.5 : 10.5}
                      fill={fill}
                      fillOpacity={masked ? 0.35 : 0.92}
                      stroke={isDark ? '#0f172a' : '#ffffff'}
                      strokeWidth="2"
                    />
                    <text
                      x={node.x}
                      y={node.y + 3.5}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="700"
                      fill="#ffffff"
                    >
                      {node.id}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 22}
                      textAnchor="middle"
                      fontSize="8"
                      fontFamily="monospace"
                      fill={isDark ? '#cbd5e1' : '#334155'}
                    >
                      {masked ? '×' : `${(w * 100).toFixed(0)}%`}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Live Quantitative Readouts */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-xl border border-black/8 bg-white/70 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                  {graph.diameter} / {graph.meanPathLength.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'zh' ? '图直径 / 均跳距' : 'Diameter / Mean D'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/70 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="font-mono-tech text-base font-semibold text-teal-700 dark:text-teal-300">
                  {(attn.longRangeShare * 100).toFixed(1)}%
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'zh' ? '长程权重 (D > 2)' : 'Long-Range (D > 2)'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/70 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="font-mono-tech text-base font-semibold text-blue-700 dark:text-blue-300">
                  {(attn.oneLayerReachFraction * 100).toFixed(0)}% → {(attn.twoLayerReachFraction * 100).toFixed(0)}%
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'zh' ? '1 层 → 2 层可达率' : '1L → 2L Reach'}
                </div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/70 p-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                  {attn.entropyBits.toFixed(2)} bit
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? `注意力熵 · E[D]=${attn.maxAttentionDistance.toFixed(2)}`
                    : `Entropy · E[D]=${attn.maxAttentionDistance.toFixed(2)}`}
                </div>
              </div>
            </div>
          </div>

          {/* Right 12x12 Heatmap */}
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/8 bg-white/65 p-4 lg:col-span-5 dark:border-white/10 dark:bg-slate-950/45">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {matrixMode === 'attention'
                  ? lang === 'zh'
                    ? '12×12 注意力权重矩阵 aᵢⱼ'
                    : '12×12 Attention Matrix aᵢⱼ'
                  : lang === 'zh'
                    ? '12×12 最短路径矩阵 Dᵢⱼ（跳数）'
                    : '12×12 Shortest-Path Matrix Dᵢⱼ'}
              </span>
              <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
                {lang === 'zh' ? `高亮行 i = ${queryNode}` : `Highlight row i = ${queryNode}`}
              </span>
            </div>

            <svg viewBox="0 0 280 280" className="mx-auto w-full max-w-[270px]">
              {graph.nodes.map((rowNode, r) =>
                graph.nodes.map((colNode, c) => {
                  const x = 24 + c * 21
                  const y = 24 + r * 21
                  const d = graph.distances[r][c]
                  const w = attn.weights[r][c]
                  const isActiveRow = r === queryNode

                  let fill: string
                  let txt: string
                  if (matrixMode === 'attention') {
                    const masked = twoHopOnly && d > 2
                    const alpha = masked ? 0.04 : Math.min(1, 0.08 + w * 2.6)
                    fill = masked
                      ? isDark
                        ? 'rgba(148,163,184,0.08)'
                        : 'rgba(15,23,42,0.05)'
                      : `rgba(13, 148, 136, ${alpha.toFixed(2)})`
                    txt = masked ? '·' : Math.round(w * 100).toString()
                  } else {
                    const norm = graph.diameter > 0 ? d / graph.diameter : 0
                    fill = isDark
                      ? `rgba(59, 130, 246, ${(0.12 + 0.72 * norm).toFixed(2)})`
                      : `rgba(37, 99, 235, ${(0.08 + 0.65 * norm).toFixed(2)})`
                    txt = String(d)
                  }

                  return (
                    <g
                      key={`${rowNode.id}-${colNode.id}`}
                      onClick={() => setQueryNode(r)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x}
                        y={y}
                        width="19.5"
                        height="19.5"
                        rx="3"
                        fill={fill}
                        stroke={
                          isActiveRow
                            ? isDark
                              ? '#5eead4'
                              : '#0f766e'
                            : 'transparent'
                        }
                        strokeWidth={isActiveRow ? 1.2 : 0}
                      />
                      <text
                        x={x + 9.75}
                        y={y + 12.5}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontFamily="monospace"
                        fill={
                          matrixMode === 'attention' && w > 0.22
                            ? '#ffffff'
                            : isDark
                              ? '#e2e8f0'
                              : '#1e293b'
                        }
                      >
                        {txt}
                      </text>
                    </g>
                  )
                }),
              )}
              {/* Axis indices */}
              {graph.nodes.map((nd, idx) => (
                <g key={`lbl-${nd.id}`}>
                  <text
                    x={33.5 + idx * 21}
                    y="16"
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    fill={nd.monomerType === 'A' ? '#2563eb' : '#ea580c'}
                  >
                    {idx}
                  </text>
                  <text
                    x="13"
                    y={36.5 + idx * 21}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="600"
                    fill={nd.monomerType === 'A' ? '#2563eb' : '#ea580c'}
                  >
                    {idx}
                  </text>
                </g>
              ))}
            </svg>

            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {twoHopOnly
                ? lang === 'zh'
                  ? `两跳截断开启：在线性链端节点 #0 处，单层仅能触达 25% 节点，双层（与 Stage-2 深度一致）也仅触达 42%；环形或星形拓扑虽然直径缩短为 6，仍无法像全局注意力那样一次跨链直连。`
                  : `Two-hop active: from linear end #0, 1 layer reaches only 25% of nodes and 2 layers (Stage-2 depth) reach 42%. Global attention directly links distant monomers in a single hop.`
                : lang === 'zh'
                  ? `全局注意力开启：任意单体一步直连全链 100% 节点，由学习到的 βₕ 决定信息聚合范围，避免深层局域消息传递的过挤压（over-squashing）。`
                  : `Global attention active: every monomer attends across 100% of the chain in one layer while learned βₕ controls spatial locality, bypassing GNN over-squashing.`}
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
