import { useMemo, useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass'
import type { Lang } from '@/data/paperTypes'
import {
  simulateCircuitProgram,
  simulateGraphStateProgram,
  type CircuitGate,
  type CircuitProgramId,
  type GraphProgramId,
} from '../engine/metadesignEngine'
import { MetaCodeBox, MetricTile, SafeSlider, SectionCard } from './SharedUi'

function CircuitDiagramSvg({
  numQubits,
  gates,
  zh,
}: {
  numQubits: number
  gates: CircuitGate[]
  zh: boolean
}) {
  const stepX = 36
  const startX = 68
  const width = Math.max(460, startX + gates.length * stepX + 36)
  const rowH = 34
  const height = numQubits * rowH + 30
  const wireY = (q: number) => 22 + q * rowH

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block w-full font-mono-tech"
      role="img"
      aria-label={zh ? '自动生成的量子电路图' : 'Expanded quantum circuit diagram'}
    >
      {/* Qubit wires */}
      {Array.from({ length: numQubits }, (_, q) => (
        <g key={q}>
          <text x="16" y={wireY(q) + 4} fontSize="11" fill="currentColor" opacity={0.8}>
            {`q${q} |0⟩`}
          </text>
          <line
            x1="54"
            x2={width - 14}
            y1={wireY(q)}
            y2={wireY(q)}
            stroke="currentColor"
            strokeOpacity={0.28}
            strokeWidth={1.6}
          />
        </g>
      ))}

      {/* Gates */}
      {gates.map((g, i) => {
        const cx = startX + i * stepX + 12
        const bgLoop = g.inLoop ? (
          <rect
            x={cx - 14}
            y={8}
            width={28}
            height={height - 16}
            rx={6}
            fill="#10b981"
            fillOpacity={0.12}
          />
        ) : null

        if (g.type === 'CNOT') {
          const [c, t] = g.qubits as [number, number]
          return (
            <g key={i}>
              {bgLoop}
              <line x1={cx} x2={cx} y1={wireY(c)} y2={wireY(t)} stroke="#0284c7" strokeWidth={2.2} />
              <circle cx={cx} cy={wireY(c)} r={4.5} fill="#0284c7" />
              <circle cx={cx} cy={wireY(t)} r={9.5} fill="#0284c7" />
              <path d={`M${cx - 5},${wireY(t)} H${cx + 5} M${cx},${wireY(t) - 5} V${wireY(t) + 5}`} stroke="#fff" strokeWidth={1.8} />
            </g>
          )
        }

        const q = g.qubits[0]
        const color = g.type === 'H' ? '#c026d3' : g.type === 'X' ? '#0284c7' : '#0d9488'
        return (
          <g key={i}>
            {bgLoop}
            <rect x={cx - 11} y={wireY(q) - 11} width={22} height={22} rx={5} fill={color} />
            <text x={cx} y={wireY(q) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
              {g.type}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function GraphStateSvg({
  programId,
  numQubits,
  edges,
  zh,
}: {
  programId: GraphProgramId
  numQubits: number
  edges: [number, number][]
  zh: boolean
}) {
  const width = 460
  const height = 220
  const cx = width / 2
  const cy = height / 2

  const coords: [number, number][] = Array.from({ length: numQubits }, (_, i) => {
    if (programId === 'linear') {
      const span = Math.min(360, (numQubits - 1) * 58)
      const x = cx - span / 2 + (numQubits > 1 ? (i * span) / (numQubits - 1) : 0)
      return [x, cy]
    }
    if (programId === 'ring') {
      const r = 74
      const angle = (i / numQubits) * Math.PI * 2 - Math.PI / 2
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]
    }
    // Star: node 0 in center
    if (i === 0) return [cx, cy]
    const leaves = numQubits - 1
    const r = 78
    const angle = ((i - 1) / leaves) * Math.PI * 2 - Math.PI / 2
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)]
  })

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block w-full font-mono-tech" role="img" aria-label={zh ? '量子图态拓扑' : 'Quantum graph state topology'}>
      {edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={coords[a][0]}
          y1={coords[a][1]}
          x2={coords[b][0]}
          y2={coords[b][1]}
          stroke="#0284c7"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      ))}
      {coords.map(([x, y], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={i === 0 && programId === 'star' ? 16 : 13}
            fill={i === 0 && programId === 'star' ? '#0f766e' : '#2563eb'}
            stroke="#ffffff"
            strokeWidth={2.2}
          />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
            {i}
          </text>
        </g>
      ))}
      {edges.length === 0 && (
        <text x={cx} y={height - 16} textAnchor="middle" fontSize="11" fill="#d97706" fontWeight="700">
          {zh ? 'CZ² = I：6 次 qCZ(1,0) 两两抵消 → 0 条边（|+⟩⊗|+⟩）' : 'CZ² = I: six qCZ(1,0) calls cancel → 0 edges (|+⟩⊗|+⟩)'}
        </text>
      )}
    </svg>
  )
}

export function CircuitsAndGraphsLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [domain, setDomain] = useState<'circuit' | 'graph'>('circuit')
  const [circuitId, setCircuitId] = useState<CircuitProgramId>('ghz')
  const [graphId, setGraphId] = useState<GraphProgramId>('ring')
  const [NN, setNN] = useState(1)

  const circuitRes = useMemo(() => simulateCircuitProgram(circuitId, NN), [circuitId, NN])
  const graphRes = useMemo(() => simulateGraphStateProgram(graphId, NN), [graphId, NN])

  return (
    <SectionCard
      id="circuits-lab"
      index="04"
      isDark={isDark}
      title={zh ? '拓展任务实验室：量子电路与量子图态（Fig. 5）' : 'Transfer tasks lab: Quantum circuits & graph states (Fig. 5)'}
      subtitle={
        zh
          ? '用 12 层 89M 参数 Seq2Seq（9.6M 样本，8×V100 训练 3 天）迁移至 Qiskit 门电路与受控 Z 图态，并在浏览器内做精确态矢量核验。'
          : '12-layer 89M-parameter Seq2Seq models (9.6M samples, 3 days on 8×V100) evaluated via exact in-browser statevector & CZ-parity simulation.'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <GlassTabs
          aria-label={zh ? '拓展任务切换' : 'Transfer task selector'}
          value={domain}
          onValueChange={(v) => setDomain(v as 'circuit' | 'graph')}
          options={[
            { value: 'circuit', label: zh ? '量子电路 (Fig. 5a)' : 'Quantum circuits (Fig. 5a)' },
            { value: 'graph', label: zh ? '量子图态 (Fig. 5b)' : 'Graph states (Fig. 5b)' },
          ]}
        />

        {domain === 'circuit' ? (
          <GlassTabs
            aria-label={zh ? '量子电路目标态' : 'Circuit target state'}
            value={circuitId}
            onValueChange={(v) => setCircuitId(v as CircuitProgramId)}
            options={[
              { value: 'ghz', label: 'GHZ' },
              { value: 'aklt', label: 'AKLT' },
              { value: 'mg', label: 'MG state' },
            ]}
          />
        ) : (
          <GlassTabs
            aria-label={zh ? '量子图态类别' : 'Graph state class'}
            value={graphId}
            onValueChange={(v) => setGraphId(v as GraphProgramId)}
            options={[
              { value: 'linear', label: zh ? 'Linear 链' : 'Linear' },
              { value: 'ring', label: zh ? 'Ring 环' : 'Ring' },
              { value: 'star', label: zh ? 'Star 星' : 'Star' },
            ]}
          />
        )}
      </div>

      <SafeSlider
        label={
          zh
            ? `尺度参数 NN（${2 * NN + 2} 量子比特 · ${NN <= 2 ? '训练区间' : '外推区间'}）`
            : `Scale index NN (${2 * NN + 2} qubits · ${NN <= 2 ? 'train' : 'extrapolation'})`
        }
        value={NN}
        min={0}
        max={3}
        onChange={setNN}
      />

      {domain === 'circuit' ? (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)]">
          <div className="space-y-4">
            <MetaCodeBox lines={circuitRes.codeLines} caption={`Fig. 5a · ${circuitId.toUpperCase()} circuit`} />
            <div className="grid grid-cols-2 gap-2">
              <MetricTile
                label={zh ? '相对 SI Table 7 保真度' : 'Fidelity vs SI Table 7'}
                value={circuitRes.fidelity.toFixed(4)}
                accent="emerald"
              />
              <MetricTile
                label={zh ? '展开门数 / 非零项数' : 'Gates / Non-zero kets'}
                value={`${circuitRes.gates.length} / ${circuitRes.stateTerms.length}`}
              />
            </div>
            {(circuitId === 'aklt' || circuitId === 'mg') && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs leading-5 text-amber-900 dark:text-amber-200">
                {zh
                  ? '审稿提示：SI Table 7 中电路版 AKLT 与 MG 列出了完全相同的二聚化量子比特单态串 (|XY⟩−|YX⟩)^⊗(NN+1)，与主任务（Table 3–4）里自旋-1 AKLT 和周期海森堡链 MG 不同；本模拟器严格核验 SI Table 7。'
                  : 'Audit note: SI Table 7 lists the identical dimerized qubit singlet (|XY⟩−|YX⟩)^⊗(NN+1) for both AKLT and MG, distinct from the spin-1 AKLT and periodic Heisenberg MG states in main-task SI Tables 3–4.'}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-950/50">
              <CircuitDiagramSvg numQubits={circuitRes.numQubits} gates={circuitRes.gates} zh={zh} />
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {zh ? `实时模拟态矢量（整数化，前 16 项 / 共 ${circuitRes.stateTerms.length} 项）` : `Live simulated statevector (first 16 / ${circuitRes.stateTerms.length} terms)`}
              </div>
              <div className="font-mono text-xs leading-6 text-slate-800 dark:text-slate-200">
                {circuitRes.stateTerms
                  .slice(0, 16)
                  .map((t) => `${t.coeff > 0 ? '+' : ''}${t.coeff}|${t.ket}⟩`)
                  .join(' ')}
                {circuitRes.stateTerms.length > 16 ? ` … (+${circuitRes.stateTerms.length - 16})` : ''}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div className="space-y-4">
            <MetaCodeBox lines={graphRes.codeLines} caption={`Fig. 5b · ${graphId} graph state`} />
            <div className="grid grid-cols-3 gap-2">
              <MetricTile
                label={zh ? '拓扑一致度' : 'SI Table 8 match'}
                value={graphRes.fidelityVsCanonical === 1 ? '1.0000' : '0.0000'}
                accent="emerald"
              />
              <MetricTile
                label={zh ? '原始 / 约化 CZ' : 'Raw / Reduced CZ'}
                value={`${graphRes.rawCalls.length} / ${graphRes.reducedEdges.length}`}
              />
              <MetricTile
                label={zh ? 'CZ²=I 抵消对数' : 'Canceled pairs'}
                value={String(graphRes.canceledPairCount)}
                accent="amber"
              />
            </div>
            <p className="text-xs leading-5 text-slate-600 dark:text-slate-400">
              {zh
                ? '与主任务 Dyck 1 含无效晶体类似，模型在图态任务中也常写出偶数次重复的 qCZ（例如 Linear 开头连写 4 次 qCZ(1+2×NN, 2×NN)）。由于 CZ² = I，这些冗余调用精确抵消。'
                : 'Just like Dyck 1’s inactive crystals, the model emits even-multiplicity redundant qCZ calls (e.g., four identical calls at the start of Linear) that cancel exactly via CZ² = I.'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-black/10 bg-white/75 p-3 dark:border-white/10 dark:bg-slate-950/50">
              <GraphStateSvg
                programId={graphId}
                numQubits={graphRes.numQubits}
                edges={graphRes.reducedEdges}
                zh={zh}
              />
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/55 p-3 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                {zh ? `图态振幅符号（|+⟩^⊗n 经 CZ，共 ${graphRes.stateTerms.length} 项，展示前 16 项）` : `Graph-state signs (first 16 / ${graphRes.stateTerms.length} terms)`}
              </div>
              <div className="font-mono text-xs leading-6 text-slate-800 dark:text-slate-200">
                {graphRes.stateTerms
                  .slice(0, 16)
                  .map((t) => `${t.coeff > 0 ? '+' : ''}${t.coeff}|${t.ket}⟩`)
                  .join(' ')}
                {graphRes.stateTerms.length > 16 ? ` … (+${graphRes.stateTerms.length - 16})` : ''}
              </div>
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  )
}
