import { RotateCcw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/paperTypes'
import {
  CONNECTED_SIMPLE_GRAPHS_UP_TO_5,
  checkValencyAndElectronParity,
  computePercentTaeT,
  evaluateScreeningPipeline,
  naiveCombinatorialSpaceBound,
  reconstructMolecularGraph,
  type Atom3D,
} from '../engine/tae25Engine'

type ScreenPresetKey = 'valid' | 'f2-mr' | 'hidden-mr' | 'triplet' | 'saddle'

const SCREEN_PRESETS: Record<
  ScreenPresetKey,
  {
    label: Record<Lang, string>
    singleFrag: boolean
    realFreq: boolean
    s0t1: number
    taeCcsd: number
    deltaT: number
    basisRatio: number
  }
> = {
  valid: {
    label: { zh: '典型闭壳层单参考', en: 'Valid Closed-Shell' },
    singleFrag: true,
    realFreq: true,
    s0t1: 2.3,
    taeCcsd: 490.0,
    deltaT: 10.5,
    basisRatio: 0.82,
  },
  'f2-mr': {
    label: { zh: 'F₂（>6% 剔除）', en: 'F₂ (>6% MR)' },
    singleFrag: true,
    realFreq: true,
    s0t1: 3.1,
    taeCcsd: 31.0,
    deltaT: 6.2,
    basisRatio: 0.78,
  },
  'hidden-mr': {
    label: { zh: '6-31G* 漏网→W1-F12 拦截', en: 'Caught at W1-F12' },
    singleFrag: true,
    realFreq: true,
    s0t1: 1.9,
    taeCcsd: 140.0,
    deltaT: 11.4,
    basisRatio: 0.68,
  },
  triplet: {
    label: { zh: '三重态基态 (S₀–T₁ < 0)', en: 'Triplet Ground State' },
    singleFrag: true,
    realFreq: true,
    s0t1: -0.35,
    taeCcsd: 185.0,
    deltaT: 5.2,
    basisRatio: 0.85,
  },
  saddle: {
    label: { zh: '鞍点虚频（如 H₂O₂ / N₂H₄）', en: 'Saddle Point (H₂O₂-like)' },
    singleFrag: true,
    realFreq: false,
    s0t1: 4.2,
    taeCcsd: 256.0,
    deltaT: 5.8,
    basisRatio: 0.84,
  },
}

type MoleculeKey = 'isopentane-skel' | 'sf4' | 'hf-dimer' | 'ch3-radical' | 'lina'

interface MoleculeTemplate {
  label: Record<Lang, string>
  atoms: (stretch: number) => Atom3D[]
  bondOrderSums: number[]
  note: Record<Lang, string>
}

const MOLECULE_TEMPLATES: Record<MoleculeKey, MoleculeTemplate> = {
  'isopentane-skel': {
    label: { zh: '异戊烷碳骨架 (C₅H₁₂, 5 重原子)', en: 'Isopentane (C₅H₁₂, 5 heavy)' },
    atoms: (stretch) => [
      { symbol: 'C', x: 0.0, y: 0.0, z: 0 },
      { symbol: 'C', x: 1.54, y: 0.0, z: 0 },
      { symbol: 'C', x: 2.31, y: 1.33, z: 0 },
      { symbol: 'C', x: 2.31, y: -1.33, z: 0 },
      { symbol: 'C', x: -0.77 * stretch, y: 1.33 * stretch, z: 0 },
      // Attach 12 hydrogens around the 5 carbons (compact 2D-projected coordinates matching C-H ~1.09 A)
      { symbol: 'H', x: -0.5, y: -0.95, z: 0 },
      { symbol: 'H', x: 0.0, y: 0.0, z: 1.09 },
      { symbol: 'H', x: 1.54, y: 0.0, z: 1.09 },
      { symbol: 'H', x: 3.38, y: 1.33, z: 0 },
      { symbol: 'H', x: 2.0, y: 2.25, z: 0.5 },
      { symbol: 'H', x: 2.0, y: 2.25, z: -0.5 },
      { symbol: 'H', x: 3.38, y: -1.33, z: 0 },
      { symbol: 'H', x: 2.0, y: -2.25, z: 0.5 },
      { symbol: 'H', x: 2.0, y: -2.25, z: -0.5 },
      { symbol: 'H', x: -0.77 * stretch - 0.9, y: 1.33 * stretch, z: 0.6 },
      { symbol: 'H', x: -0.77 * stretch - 0.9, y: 1.33 * stretch, z: -0.6 },
      { symbol: 'H', x: -0.77 * stretch + 0.5, y: 1.33 * stretch + 0.95, z: 0 },
    ],
    bondOrderSums: [4, 4, 4, 4, 4, ...Array(12).fill(1)],
    note: {
      zh: 'TAE25 最大总原子数代表（17 原子、5 重原子、42 电子偶闭壳层、最高 TAE = 1560 kcal/mol）；拉大拉伸系数会触发断键分片拦截。',
      en: 'Largest total atom count in TAE25 (17 atoms, 5 heavy, 42 e⁻ even, max TAE = 1560 kcal/mol); large stretch breaks connectivity.',
    },
  },
  sf4: {
    label: { zh: 'SF₄ (超价第3周期, 5 重原子)', en: 'SF₄ (3rd-row hypervalent)' },
    atoms: (stretch) => [
      { symbol: 'S', x: 0, y: 0, z: 0 },
      { symbol: 'F', x: 1.65, y: 0, z: 0 },
      { symbol: 'F', x: -1.65, y: 0, z: 0 },
      { symbol: 'F', x: 0, y: 1.55, z: 0 },
      { symbol: 'F', x: 0, y: -1.55 * stretch, z: 0 },
    ],
    bondOrderSums: [4, 1, 1, 1, 1],
    note: {
      zh: 'S 处于第 3 周期（最高允许价态 = 6 > 4），电子数 = 16 + 4×9 = 52（偶数）。',
      en: 'Sulfur sits in period 3 (max valency 6 ≥ 4); total electrons = 16 + 4×9 = 52 (even closed-shell).',
    },
  },
  'hf-dimer': {
    label: { zh: '2×HF 解离复合物 (多碎片拦截)', en: '2×HF Dissociating Pair' },
    atoms: (stretch) => [
      { symbol: 'F', x: -1.4 * stretch, y: 0, z: 0 },
      { symbol: 'H', x: -1.4 * stretch + 0.92, y: 0, z: 0 },
      { symbol: 'F', x: 1.4 * stretch, y: 0, z: 0 },
      { symbol: 'H', x: 1.4 * stretch + 0.92, y: 0, z: 0 },
    ],
    bondOrderSums: [1, 1, 1, 1],
    note: {
      zh: '模拟优化过程中分子解离成 2 个不共价相连的碎片（connectedComponents = 2），被 Gate 1 剔除。',
      en: 'Models dissociation into 2 disconnected fragments during optimization, caught by Gate 1.',
    },
  },
  'ch3-radical': {
    label: { zh: '·CH₃ 甲基自由基 (奇电子拒收)', en: '·CH₃ Radical (Odd e⁻ Reject)' },
    atoms: (stretch) => [
      { symbol: 'C', x: 0, y: 0, z: 0 },
      { symbol: 'H', x: 1.08 * stretch, y: 0, z: 0 },
      { symbol: 'H', x: -0.54, y: 0.94, z: 0 },
      { symbol: 'H', x: -0.54, y: -0.94, z: 0 },
    ],
    bondOrderSums: [3, 1, 1, 1],
    note: {
      zh: '总电子数 = 6 + 3 = 9（奇数），违反闭壳层中性偶数电子先验约束，不进入图枚举。',
      en: 'Total electrons = 6 + 3 = 9 (odd), violating the closed-shell even-electron constraint.',
    },
  },
  lina: {
    label: { zh: 'LiNa (s区最低 TAE=20.1)', en: 'LiNa (Min TAE = 20.1)' },
    atoms: (stretch) => [
      { symbol: 'Li', x: -1.4 * stretch, y: 0, z: 0 },
      { symbol: 'Na', x: 1.4 * stretch, y: 0, z: 0 },
    ],
    bondOrderSums: [1, 1],
    note: {
      zh: '全集最低 TAE（20.1 kcal/mol），仅 2 价电子（Δ(T) 严格为 0），属于 s 区双原子极限案例。',
      en: 'Smallest TAE in TAE25 (20.1 kcal/mol) with only 2 valence electrons (exact Δ(T) = 0).',
    },
  },
}

const ATOM_COLORS: Record<string, string> = {
  H: '#94a3b8',
  C: '#334155',
  F: '#10b981',
  S: '#eab308',
  Li: '#a855f7',
  Na: '#6366f1',
}

export function ScreeningAndGraphLab({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  // Panel A: Screening simulator state
  const [screenPreset, setScreenPreset] = useState<ScreenPresetKey>('valid')
  const [singleFrag, setSingleFrag] = useState(SCREEN_PRESETS.valid.singleFrag)
  const [realFreq, setRealFreq] = useState(SCREEN_PRESETS.valid.realFreq)
  const [s0t1, setS0t1] = useState(SCREEN_PRESETS.valid.s0t1)
  const [taeCcsd, setTaeCcsd] = useState(SCREEN_PRESETS.valid.taeCcsd)
  const [deltaT, setDeltaT] = useState(SCREEN_PRESETS.valid.deltaT)
  const [basisRatio, setBasisRatio] = useState(SCREEN_PRESETS.valid.basisRatio)

  // Panel B: Molecular graph & valency state
  const [molKey, setMolKey] = useState<MoleculeKey>('isopentane-skel')
  const [stretch, setStretch] = useState(1.0)
  const [covScale, setCovScale] = useState(1.25)

  const applyScreenPreset = (k: ScreenPresetKey) => {
    setScreenPreset(k)
    const p = SCREEN_PRESETS[k]
    setSingleFrag(p.singleFrag)
    setRealFreq(p.realFreq)
    setS0t1(p.s0t1)
    setTaeCcsd(p.taeCcsd)
    setDeltaT(p.deltaT)
    setBasisRatio(p.basisRatio)
  }

  const mrDiag = useMemo(() => computePercentTaeT(taeCcsd, taeCcsd + deltaT), [taeCcsd, deltaT])
  const pct631G = mrDiag.percentT * basisRatio
  const screenRes = useMemo(
    () =>
      evaluateScreeningPipeline({
        isSingleConnectedFragment: singleFrag,
        hasAllRealFrequencies: realFreq,
        s0T1GapB3lypEv: s0t1,
        pctTaeT631G: pct631G,
        pctTaeTW1F12: mrDiag.percentT,
      }),
    [singleFrag, realFreq, s0t1, pct631G, mrDiag.percentT],
  )

  const molTemplate = MOLECULE_TEMPLATES[molKey]
  const currentAtoms = useMemo(() => molTemplate.atoms(stretch), [molTemplate, stretch])
  const graphRes = useMemo(
    () => reconstructMolecularGraph(currentAtoms, covScale),
    [currentAtoms, covScale],
  )
  const valencyRes = useMemo(
    () =>
      checkValencyAndElectronParity(
        currentAtoms.map((a) => a.symbol),
        molTemplate.bondOrderSums,
      ),
    [currentAtoms, molTemplate],
  )

  // Map Fig. 5a coordinate box: x = pctW1F12 in [0, 18], y = pct631G in [0, 18]
  const fig5X = (v: number) => 44 + (Math.min(18, Math.max(0, v)) / 18) * 186
  const fig5Y = (v: number) => 152 - (Math.min(18, Math.max(0, v)) / 18) * 124

  // Project currentAtoms onto SVG box [0..340] x [0..176]
  const molSvgPts = useMemo(() => {
    const xs = currentAtoms.map((a) => a.x)
    const ys = currentAtoms.map((a) => a.y)
    const minX = Math.min(...xs) - 0.8
    const maxX = Math.max(...xs) + 0.8
    const minY = Math.min(...ys) - 0.8
    const maxY = Math.max(...ys) + 0.8
    const span = Math.max(maxX - minX, maxY - minY, 2.5)
    const cx = (minX + maxX) / 2
    const cy = (minY + maxY) / 2
    return currentAtoms.map((a) => ({
      symbol: a.symbol,
      px: 170 + ((a.x - cx) / span) * 240,
      py: 88 - ((a.y - cy) / span) * 135,
    }))
  }, [currentAtoms])

  return (
    <section id="tae25-screening-lab" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {zh ? '04 · 交互实验室 2 · 多参考诊断筛选与共价图重建' : '04 · Interactive Lab 2 · %TAE[(T)] Screening & Covalent Graph Reconstruction'}
            </p>
            <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
              {zh
                ? '保守单参考门控（%TAE[(T)] ≤ 6%）+ GFN-FF/共价半径连通图与化合价枚举'
                : 'Conservative %TAE[(T)] ≤ 6% / S₀–T₁ Gates + Covalent-Radius Bond Graph & Valency Checker'}
            </h2>
          </div>

          <GlassButton
            size="sm"
            icon={<RotateCcw />}
            onClick={() => {
              applyScreenPreset('valid')
              setMolKey('isopentane-skel')
              setStretch(1.0)
              setCovScale(1.25)
            }}
          >
            {zh ? '重置全部' : 'Reset All'}
          </GlassButton>
        </div>

        {/* Formula box */}
        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <MathFormula
            display
            tex={String.raw`\%\mathrm{TAE}[(\mathrm{T})] = 100\% \times \frac{\mathrm{TAE}[\mathrm{CCSD(T)}] - \mathrm{TAE}[\mathrm{CCSD}]}{\mathrm{TAE}[\mathrm{CCSD(T)}]} \le 6\% \quad\text{(p. 7–8)}`}
          />
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {zh
              ? '文献经验标定表明：%TAE[(T)] ≤ 5% 通常对应后 CCSD(T) 贡献不超过 ~0.5 kcal/mol；本工作放宽至 6% 作为硬阈值（Fig. 4a 在 6% 处截断，峰值约 2%）。先用廉价 CCSD(T)/6-31G(d) 预筛（剔除 ~5%），在 W1-F12 算完后再以 CBS 级 %TAE[(T)] 复核一次。'
              : 'Up to ~5% %TAE[(T)] generally limits post-CCSD(T) errors within ~0.5 kcal/mol; TAE25 places the cutoff at 6% (Fig. 4a peaks around 2%). Pre-screening at CCSD(T)/6-31G(d) removes ~5%, and W1-F12 CBS values are re-checked afterward.'}
          </p>
        </div>

        {/* Row 1: Panel A Screening Gate & Fig 5a Simulator */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? 'A. 四重物理筛选门控与 6-31G* vs CBS 相图模拟器' : 'A. 4-Gate Screening & 6-31G* vs CBS Concordance Simulator'}
            </h3>

            <div className="max-w-full overflow-x-auto pb-0.5">
              <GlassTabs<ScreenPresetKey>
                aria-label="Screening presets"
                size="sm"
                value={screenPreset}
                onValueChange={applyScreenPreset}
                options={(Object.keys(SCREEN_PRESETS) as ScreenPresetKey[]).map((k) => ({
                  value: k,
                  label: SCREEN_PRESETS[k].label[lang],
                }))}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Switch
                checked={singleFrag}
                onChange={setSingleFrag}
                size="sm"
                label={zh ? '单连通共价图 (Gate 1)' : 'Single Fragment (Gate 1)'}
              />
              <Switch
                checked={realFreq}
                onChange={setRealFreq}
                size="sm"
                label={zh ? '全实谐频极小值 (Gate 2)' : 'All-Real Freqs (Gate 2)'}
              />
            </div>

            <RangeSlider
              label={`B3LYP/def2-TZVP S₀–T₁ ${zh ? '能隙' : 'gap'} = ${s0t1.toFixed(2)} eV (${s0t1 > 0 ? '> 0 PASS' : '≤ 0 Triplet Reject'})`}
              value={s0t1}
              onChange={setS0t1}
              min={-1.5}
              max={6.0}
              step={0.05}
              showValue={false}
              size="sm"
              color="#2563eb"
            />
            <RangeSlider
              label={`TAE[CCSD] = ${taeCcsd.toFixed(0)} kcal/mol · Δ(T) = ${deltaT.toFixed(1)} kcal/mol`}
              value={taeCcsd}
              onChange={setTaeCcsd}
              min={20}
              max={900}
              step={5}
              showValue={false}
              size="sm"
              color="#059669"
            />
            <RangeSlider
              label={`Δ(T) = ${deltaT.toFixed(1)} kcal/mol → %TAE[(T)]@W1-F12 = ${mrDiag.percentT.toFixed(2)}%`}
              value={deltaT}
              onChange={setDeltaT}
              min={0}
              max={35}
              step={0.2}
              showValue={false}
              size="sm"
              color="#e11d48"
            />
            <RangeSlider
              label={`6-31G(d) / CBS ${zh ? '低估系数' : 'underestimation ratio'} = ${basisRatio.toFixed(2)} → %TAE@6-31G* = ${pct631G.toFixed(2)}%`}
              value={basisRatio}
              onChange={setBasisRatio}
              min={0.5}
              max={1.05}
              step={0.01}
              showValue={false}
              size="sm"
              color="#7c3aed"
            />
          </div>

          {/* Right side: Decision status & Fig 5a SVG */}
          <div className="flex flex-col gap-3 rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <div
              className={`rounded-xl border p-3 ${
                screenRes.acceptedIntoDataset
                  ? 'border-emerald-600/30 bg-emerald-500/12 text-emerald-900 dark:border-emerald-400/30 dark:text-emerald-200'
                  : 'border-rose-600/30 bg-rose-500/12 text-rose-900 dark:border-rose-400/30 dark:text-rose-200'
              }`}
            >
              <div className="font-mono-tech text-xs font-bold uppercase">
                {screenRes.acceptedIntoDataset
                  ? zh
                    ? '✓ 入选 MSR-ACC/TAE25（全部 4 道门控通过）'
                    : '✓ ACCEPTED INTO MSR-ACC/TAE25'
                  : zh
                    ? `✕ 被拦截 · 阶段: ${screenRes.rejectedAtStage}`
                    : `✕ REJECTED AT STAGE: ${screenRes.rejectedAtStage}`}
              </div>
              <div className="mt-1 font-mono-tech text-[11px]">
                {zh ? '小基组 vs CBS 诊断一致区：' : '6-31G(d) vs CBS diagnostic: '}
                <strong>{screenRes.basisConcordance}</strong>
              </div>
            </div>

            <svg
              viewBox="0 0 250 182"
              className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
              role="img"
              aria-label="Fig 5a 6-31G(d) vs W4/CBS %TAE[(T)] screening plane"
            >
              {/* Shaded accepted box (x <= 6, y <= 6) */}
              <rect
                x={fig5X(0)}
                y={fig5Y(6)}
                width={fig5X(6) - fig5X(0)}
                height={fig5Y(0) - fig5Y(6)}
                fill={isDark ? 'rgba(16,185,129,0.16)' : 'rgba(16,185,129,0.14)'}
              />
              {/* Bottom-right caught-later box (x > 6, y <= 6) */}
              <rect
                x={fig5X(6)}
                y={fig5Y(6)}
                width={fig5X(18) - fig5X(6)}
                height={fig5Y(0) - fig5Y(6)}
                fill={isDark ? 'rgba(245,158,11,0.12)' : 'rgba(245,158,11,0.10)'}
              />

              {/* Axes & diagonal */}
              <line x1={44} y1={152} x2={230} y2={152} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={44} y1={28} x2={44} y2={152} stroke={isDark ? '#64748b' : '#94a3b8'} />
              <line x1={fig5X(0)} y1={fig5Y(0)} x2={fig5X(18)} y2={fig5Y(18)} stroke={isDark ? '#94a3b8' : '#64748b'} strokeDasharray="3 3" />

              {/* 6% cutoffs */}
              <line x1={fig5X(6)} y1={28} x2={fig5X(6)} y2={152} stroke="#e11d48" strokeDasharray="4 3" />
              <line x1={44} y1={fig5Y(6)} x2={230} y2={fig5Y(6)} stroke="#e11d48" strokeDasharray="4 3" />

              {/* Current point */}
              <circle
                cx={fig5X(mrDiag.percentT)}
                cy={fig5Y(pct631G)}
                r={5.5}
                fill={mrDiag.percentT <= 6 ? '#10b981' : '#e11d48'}
                stroke={isDark ? '#0f172a' : '#ffffff'}
                strokeWidth={2}
              />

              {[0, 6, 12, 18].map((t) => (
                <g key={t}>
                  <text x={fig5X(t)} y={165} textAnchor="middle" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9" fontFamily="var(--font-mono)">
                    {t}%
                  </text>
                  <text x={38} y={fig5Y(t) + 3} textAnchor="end" fill={isDark ? '#94a3b8' : '#475569'} fontSize="9" fontFamily="var(--font-mono)">
                    {t}%
                  </text>
                </g>
              ))}
              <text x={137} y={178} textAnchor="middle" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5">
                %TAE[(T)] @ W1-F12 / W4
              </text>
              <text x={12} y={90} textAnchor="middle" transform="rotate(-90 12 90)" fill={isDark ? '#cbd5e1' : '#334155'} fontSize="9.5">
                @ 6-31G*
              </text>
              <text x={fig5X(12)} y={fig5Y(2.8)} textAnchor="middle" fill={isDark ? '#fcd34d' : '#b45309'} fontSize="8">
                {zh ? '漏网→W1-F12 拦截' : 'Caught at W1-F12'}
              </text>
            </svg>
            <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">
              {zh
                ? '如 Fig. 5a 所示：点几乎全在对角线下方（6-31G* < W4），这意味着单参考分子几乎不会被错杀，而被漏掉的多参考分子会在 W1-F12 完成后被二次 6% 阈值精准拦下。'
                : 'Matching Fig. 5a, points stay below the diagonal (6-31G* < W4), preventing false exclusions of true single-reference species while W1-F12 catches borderline multireference leftovers.'}
            </p>
          </div>
        </div>

        {/* Row 2: Panel B Molecular Graph Reconstruction & Valency Combinatorics */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 sm:p-5 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh
                  ? 'B. 共价半径分子图重建（Table 1 `graph:all` / `graph:non-h`）与偶电子化合价检验'
                  : 'B. Covalent-Radius Graph Reconstruction (Table 1 `graph:all`/`graph:non-h`) & Valency Parity'}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {molTemplate.note[lang]}
              </p>
            </div>
          </div>

          <div className="mt-3 max-w-full overflow-x-auto pb-0.5">
            <GlassTabs<MoleculeKey>
              aria-label="Molecule topology presets"
              size="sm"
              value={molKey}
              onValueChange={(k) => {
                setMolKey(k)
                setStretch(k === 'hf-dimer' ? 1.8 : 1.0)
              }}
              options={(Object.keys(MOLECULE_TEMPLATES) as MoleculeKey[]).map((k) => ({
                value: k,
                label: MOLECULE_TEMPLATES[k].label[lang],
              }))}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-6">
              <svg
                viewBox="0 0 340 176"
                className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.02]"
                role="img"
                aria-label="Reconstructed molecular graph"
              >
                {graphRes.edgesAll.map(([u, v], idx) => (
                  <line
                    key={idx}
                    x1={molSvgPts[u].px}
                    y1={molSvgPts[u].py}
                    x2={molSvgPts[v].px}
                    y2={molSvgPts[v].py}
                    stroke={isDark ? '#94a3b8' : '#475569'}
                    strokeWidth={currentAtoms[u].symbol !== 'H' && currentAtoms[v].symbol !== 'H' ? 2.8 : 1.5}
                  />
                ))}
                {molSvgPts.map((pt, idx) => (
                  <g key={idx}>
                    <circle
                      cx={pt.px}
                      cy={pt.py}
                      r={pt.symbol === 'H' ? 8 : 13}
                      fill={ATOM_COLORS[pt.symbol] ?? '#2563eb'}
                      stroke={isDark ? '#0f172a' : '#ffffff'}
                      strokeWidth={1.5}
                    />
                    <text
                      x={pt.px}
                      y={pt.py + 3.5}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize={pt.symbol === 'H' ? '8' : '9.5'}
                      fontWeight="700"
                      fontFamily="var(--font-mono)"
                    >
                      {pt.symbol}
                      {idx}
                    </text>
                  </g>
                ))}
              </svg>

              <RangeSlider
                label={`${zh ? '键长拉伸倍率' : 'Bond stretch multiplier'} = ${stretch.toFixed(2)}×`}
                value={stretch}
                onChange={setStretch}
                min={0.8}
                max={2.4}
                step={0.05}
                showValue={false}
                size="sm"
                color="#e11d48"
              />
              <RangeSlider
                label={`${zh ? '共价半径求和容差因子 k_cov' : 'Covalent sum factor k_cov'} = ${covScale.toFixed(2)}`}
                value={covScale}
                onChange={setCovScale}
                min={1.05}
                max={1.45}
                step={0.05}
                showValue={false}
                size="sm"
                color="#2563eb"
              />
            </div>

            <div className="flex flex-col justify-between gap-3 lg:col-span-6">
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="text-[11px] text-slate-500">{zh ? '连通分量数' : 'Connected components'}</div>
                  <div
                    className={`mt-0.5 font-mono-tech text-base font-bold ${
                      graphRes.isSingleFragment ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {graphRes.connectedComponentsAll} ({graphRes.isSingleFragment ? 'Single' : 'Dissociated'})
                  </div>
                </div>

                <div className="rounded-xl border border-black/8 bg-white/65 p-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="text-[11px] text-slate-500">{zh ? '总电子数 / 闭壳层奇偶' : 'Total e⁻ / Parity'}</div>
                  <div
                    className={`mt-0.5 font-mono-tech text-base font-bold ${
                      valencyRes.isClosedShellEvenElectrons ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {valencyRes.totalElectrons} e⁻ ({valencyRes.isClosedShellEvenElectrons ? 'Even' : 'Odd!'})
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-black/8 bg-white/65 p-3 font-mono-tech text-[11px] dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-semibold text-slate-900 dark:text-white">
                  QCSchema Table 1 {zh ? '实时输出预览：' : 'Live Preview:'}
                </div>
                <div className="mt-1 break-all text-slate-600 dark:text-slate-300">
                  graph:non-h = {JSON.stringify(graphRes.adjacencyNonH)}
                </div>
                <div className="mt-1 max-h-16 overflow-y-auto break-all text-slate-500 dark:text-slate-400">
                  graph:all = {JSON.stringify(graphRes.adjacencyAll)}
                </div>
              </div>

              {/* Combinatorial blowup strip */}
              <div className="rounded-xl border border-black/8 bg-white/65 p-3 text-xs dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-semibold text-slate-900 dark:text-white">
                  {zh ? '为什么 Version 1 暴力穷举只做到 4 非氢原子，第 5 颗需度采样 + GPT-2？' : 'Why Version 1 Brute-Force Stops at 4 Heavy Atoms:'}
                </div>
                <div className="mt-1.5 grid grid-cols-5 gap-1.5 text-center font-mono-tech text-[10px]">
                  {([1, 2, 3, 4, 5] as const).map((nH) => (
                    <div key={nH} className="rounded-lg bg-black/[0.04] p-1.5 dark:bg-white/[0.04]">
                      <div className="font-bold text-slate-900 dark:text-white">n={nH}</div>
                      <div className="text-slate-500">{CONNECTED_SIMPLE_GRAPHS_UP_TO_5[nH]} topo</div>
                      <div className="text-blue-700 dark:text-blue-300">
                        ~{(naiveCombinatorialSpaceBound(nH, nH) / 1e6).toFixed(1)}M
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}
