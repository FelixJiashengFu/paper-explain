import { Boxes, FlaskConical } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard, GlassTabs } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import { MD_SYSTEM } from '../data/ligninData'
import { countTanimoto, countTanimotoDistance, createRng, gaussian } from '../engine/ligninEngine'

type View = 'space' | 'md'

/** Synthetic sparse atom-pair count vectors for the two toy molecules in the Tanimoto widget. */
function makePairVectors(shared: number, onlyA: number, onlyB: number, seed: number) {
  const rng = createRng(seed)
  const dim = 64
  const a = new Array(dim).fill(0)
  const b = new Array(dim).fill(0)
  for (let k = 0; k < shared; k++) {
    const v = 1 + Math.floor(rng() * 4)
    const i = Math.floor(rng() * dim)
    a[i] += v
    b[i] += v
  }
  for (let k = 0; k < onlyA; k++) a[Math.floor(rng() * dim)] += 1 + Math.floor(rng() * 4)
  for (let k = 0; k < onlyB; k++) b[Math.floor(rng() * dim)] += 1 + Math.floor(rng() * 4)
  return [a, b] as const
}

export function ChemicalSpaceMdSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const [view, setView] = useState<View>('space')
  const [shared, setShared] = useState(14)
  const [extra, setExtra] = useState(8)

  const { sim, dist } = useMemo(() => {
    const [a, b] = makePairVectors(shared, extra, extra, 42)
    return { sim: countTanimoto(a, b), dist: countTanimotoDistance(a, b) }
  }, [shared, extra])

  // Synthetic UMAP-like cloud: two partially overlapping clusters (Region I & II)
  const cloud = useMemo(() => {
    const rng = createRng(2026)
    const pts: Array<{ x: number; y: number; region: 1 | 2; kind: 'train' | 'gen' }> = []
    for (let i = 0; i < 260; i++) {
      const region = rng() < 0.22 ? 1 : 2
      const cx = region === 1 ? -0.55 : 0.15
      const cy = region === 1 ? 0.25 : -0.05
      const spread = region === 1 ? 0.22 : 0.5
      pts.push({ x: gaussian(rng, cx, spread), y: gaussian(rng, cy, spread * 0.7), region, kind: 'train' })
    }
    for (let i = 0; i < 160; i++) {
      const region = rng() < 0.12 ? 1 : 2
      const cx = region === 1 ? -0.5 : 0.22
      const cy = region === 1 ? 0.2 : -0.02
      const spread = region === 1 ? 0.26 : 0.46
      pts.push({ x: gaussian(rng, cx, spread), y: gaussian(rng, cy, spread * 0.72), region, kind: 'gen' })
    }
    return pts
  }, [])

  const md = MD_SYSTEM

  return (
    <section id="lignin-space" className="scroll-mt-24">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono-tech text-xs font-semibold tracking-wider text-blue-700 uppercase dark:text-blue-400">
                {lang === 'zh' ? '模块 07 · 化学空间覆盖与原子尺度 MD 体系' : 'Module 07 · Chemical-Space Coverage & Atomistic MD System'}
              </div>
              <h2 className="font-editorial text-2xl text-slate-950 sm:text-3xl dark:text-white">
                {lang === 'zh'
                  ? '生成的结构落在木质素化学空间内；997 条链拼成约 460 万原子的盒子，300 K / 1 atm 下 4 ns 内稳定'
                  : 'Generated structures stay inside lignin chemical space; 997 chains pack into a ~4.6 M-atom box that stabilises within 4 ns at 300 K / 1 atm'}
              </h2>
            </div>
            <GlassTabs<View>
              aria-label="Chemical space or MD view"
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'space', label: lang === 'zh' ? '化学空间' : 'Chemical space' },
                { value: 'md', label: lang === 'zh' ? 'MD 体系' : 'MD system' },
              ]}
            />
          </div>

          {view === 'space' ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* UMAP-like map */}
              <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {lang === 'zh' ? 'UMAP 投影示意：训练集 vs 条件化生成的 17,194 个唯一结构' : 'UMAP sketch: training set vs 17,194 unique conditioned structures'}
                </h3>
                <div className="relative overflow-hidden rounded-xl border border-black/8 bg-black/[0.02] dark:border-white/10 dark:bg-white/[0.02]">
                  <svg viewBox="-1.4 -1 2.8 2" className="h-auto w-full" role="img" aria-label="Chemical space map">
                    <ellipse cx="-0.45" cy="0.22" rx="0.55" ry="0.36" className="fill-emerald-500/10" />
                    <ellipse cx="0.18" cy="-0.04" rx="0.95" ry="0.6" className="fill-blue-500/10" />
                    {cloud.map((p, i) => (
                      <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r={p.kind === 'gen' ? 0.017 : 0.014}
                        className={
                          p.kind === 'gen'
                            ? 'fill-blue-700 dark:fill-blue-400'
                            : p.region === 1
                              ? 'fill-emerald-700/70 dark:fill-emerald-400/70'
                              : 'fill-slate-500/60 dark:fill-slate-400/60'
                        }
                      />
                    ))}
                    <text x="-0.95" y="0.62" fontSize={0.075} className="fill-emerald-800 dark:fill-emerald-300">
                      {lang === 'zh' ? '区域 I · 短寡聚体' : 'Region I · short oligomers'}
                    </text>
                    <text x="0.55" y="-0.7" fontSize={0.075} className="fill-blue-800 dark:fill-blue-300">
                      {lang === 'zh' ? '区域 II · 大多数生成分子' : 'Region II · most generated'}
                    </text>
                  </svg>
                </div>
                <div className="flex flex-wrap gap-4 font-mono-tech text-[10px] text-slate-600 dark:text-slate-400">
                  <span className="text-slate-500">● {lang === 'zh' ? '训练集（50k 拟合 UMAP）' : 'Training (50k fit UMAP)'}</span>
                  <span className="text-blue-700 dark:text-blue-400">● {lang === 'zh' ? '芒草条件化生成' : 'Miscanthus-conditioned'}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '论文在 RDKit 稀疏原子对指纹上用计数 Tanimoto 距离做 UMAP（15 邻居、min_dist 0.1）。区域 I 是短寡聚体，生成分子能与训练集精确匹配；区域 II 覆盖大多数生成分子；六种原料占据部分重叠的区域。配对 A/B、C/D（区域 I）与 E/F（DP-18，组成与键型计数相同、仅 S/G 序列不同）展示模型能生成统计相同但序列不同的结构。'
                    : 'UMAP on RDKit sparse atom-pair fingerprints with count-Tanimoto distance (15 neighbours, min_dist 0.1). Region I holds short oligomers where generated molecules exactly match training data; Region II covers most generated molecules; six feedstocks occupy partially overlapping regions. Pairs A/B, C/D (Region I) and E/F (DP-18, identical composition and linkage counts, different S/G sequence) show the model produces statistically matched but sequence-distinct structures.'}
                </p>
              </div>

              {/* Tanimoto distance widget */}
              <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-6 dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                  {lang === 'zh' ? '计数 Tanimoto 相似度：两分子共享多少原子对' : 'Count-Tanimoto similarity: how many atom pairs two molecules share'}
                </h3>
                <MathFormula
                  display
                  tex={String.raw`S_C(A,B) = \frac{\sum_k \min(a_k, b_k)}{\sum_k \max(a_k, b_k)},\qquad d_C = 1 - S_C`}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? '共享原子对种类' : 'Shared atom-pair bins'}</span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{shared}</span>
                    </div>
                    <RangeSlider
                      aria-label="Shared atom-pair bins"
                      label=""
                      showValue={false}
                      size="sm"
                      theme={isDark ? 'dark' : 'light'}
                      color="#1d4ed8"
                      min={0}
                      max={24}
                      step={1}
                      value={shared}
                      onChange={setShared}
                    />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-700 dark:text-slate-300">{lang === 'zh' ? '各自独有原子对' : 'Unique to each molecule'}</span>
                      <span className="font-mono-tech font-semibold text-slate-950 dark:text-white">{extra}</span>
                    </div>
                    <RangeSlider
                      aria-label="Unique atom-pair bins"
                      label=""
                      showValue={false}
                      size="sm"
                      theme={isDark ? 'dark' : 'light'}
                      color="#0f766e"
                      min={0}
                      max={20}
                      step={1}
                      value={extra}
                      onChange={setExtra}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">S_C</div>
                    <div className="font-mono-tech text-2xl font-semibold text-blue-800 dark:text-blue-300">{sim.toFixed(3)}</div>
                  </div>
                  <div className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                    <div className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">d_C = 1 − S_C</div>
                    <div className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">{dist.toFixed(3)}</div>
                  </div>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/[0.08]">
                  <div className="h-full rounded-full bg-blue-700 dark:bg-blue-500" style={{ width: `${sim * 100}%` }} />
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? 'a_k、b_k 是两分子原子对指纹第 k 个 bin 的计数。共享 bin 越多 S_C 越接近 1；当两分子只差几个键（如 E/F 的 S/G 序列差异），距离很小但仍非零。'
                    : 'a_k, b_k are the counts in bin k of each molecule’s atom-pair fingerprint. More shared bins push S_C toward 1; molecules differing by a few linkages (like the E/F S/G sequence swap) have small but non-zero distance.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* MD pipeline numbers */}
              <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2">
                  <Boxes className="size-4 text-blue-700 dark:text-blue-400" />
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {lang === 'zh' ? '从 SMILES 到 NPT 模拟盒子' : 'From SMILES to an NPT simulation box'}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { v: `${md.valid}/${md.sampled}`, l: { zh: '成功构建拓扑', en: 'Topologies built' } },
                    { v: md.totalAtomsApprox, l: { zh: '盒子总原子数', en: 'Total atoms' } },
                    { v: md.ligninAtoms.toLocaleString(), l: { zh: '木质素原子', en: 'Lignin atoms' } },
                    { v: md.waterMoleculesApprox, l: { zh: '水分子', en: 'Water molecules' } },
                    { v: md.minimizationSteps.toLocaleString(), l: { zh: '最小化步数', en: 'Minimisation steps' } },
                    { v: `${md.replicates} × ${md.nsPerReplicate} ns`, l: { zh: 'NPT 重复', en: 'NPT replicates' } },
                    { v: `${md.temperatureK} K / ${md.pressureAtm} atm`, l: { zh: '温压条件', en: 'T / P' } },
                    { v: `≤ ${md.relaxedWithinNs} ns`, l: { zh: '能量 / 密度松弛', en: 'Energy / density relax' } },
                  ].map((m, i) => (
                    <div key={i} className="rounded-xl bg-black/[0.035] p-3 dark:bg-white/[0.05]">
                      <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">{m.v}</div>
                      <div className="text-[10px] text-slate-600 dark:text-slate-400">{m.l[lang]}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-black/8 bg-black/[0.025] p-3 font-mono-tech text-[11px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                  <div>{md.engine}</div>
                  <div className="mt-1 text-slate-500 dark:text-slate-400">{md.forceField}</div>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '流程：校验 SMILES 是含 N 个单体、N−1 条可识别键的连通木质素 → LigninBuilder 映射到 CHARMM 残基 / 补丁 → 按分子量从大到小随机插入，原子间距 ≥ 2.0 Å → 约 150 万 TIP3P 水溶剂化 → 50,000 步最小化 → NAMD 3.0.2 跑 3 条独立 10 ns NPT（Langevin 恒温、Nosé–Hoover Langevin 活塞、PME、10–12 Å 切换）。'
                    : 'Pipeline: validate that each SMILES is a connected lignin with N units and N−1 recognised linkages → map to CHARMM residues/patches via LigninBuilder → random insertion largest-first with ≥ 2.0 Å clearance → solvate with ~1.5 M TIP3P waters → 50,000-step minimisation → NAMD 3.0.2, three independent 10 ns NPT runs (Langevin thermostat, Nosé–Hoover Langevin piston, PME, 10–12 Å switching).'}
                </p>
              </div>

              {/* Relaxation + caveats */}
              <div className="flex flex-col gap-4 rounded-2xl border border-black/8 bg-white/55 p-5 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2">
                  <FlaskConical className="size-4 text-teal-700 dark:text-teal-400" />
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                    {lang === 'zh' ? '势能与密度的时间线（3 条重复）' : 'Potential energy & density timeline (3 replicates)'}
                  </h3>
                </div>
                {/* qualitative relaxation sketch: E drops in first 4 ns, then plateaus */}
                <svg viewBox="0 0 300 120" className="h-auto w-full" role="img" aria-label="Relaxation sketch">
                  <line x1="30" y1="100" x2="290" y2="100" stroke="currentColor" strokeWidth="0.8" className="text-slate-400/60" />
                  <line x1="30" y1="100" x2="30" y2="12" stroke="currentColor" strokeWidth="0.8" className="text-slate-400/60" />
                  <rect x="30" y="12" width="104" height="88" className="fill-amber-400/10" />
                  <path
                    d="M30,22 C50,30 60,58 80,68 C100,76 120,80 134,81 L290,82"
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="2"
                  />
                  <path
                    d="M30,40 C55,48 70,66 90,74 C110,80 125,82 134,83 L290,83"
                    fill="none"
                    stroke="#0f766e"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <path
                    d="M30,30 C48,36 66,62 86,70 C106,77 122,80 134,81 L290,81.5"
                    fill="none"
                    stroke="#7c3aed"
                    strokeWidth="1.5"
                    strokeDasharray="2 3"
                  />
                  <line x1="134" y1="12" x2="134" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="text-amber-600 dark:text-amber-400" />
                  <text x="136" y="22" fontSize="9" className="fill-amber-700 dark:fill-amber-300">4 ns</text>
                  <text x="150" y="114" fontSize="8" className="fill-slate-500">10 ns</text>
                  <text x="4" y="60" fontSize="8" className="fill-slate-500" transform="rotate(-90 8 60)">E / ρ</text>
                </svg>
                <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'zh'
                    ? '论文报告势能与密度在前 4 ns 内松弛，随后进入平稳段。此图为定性示意（非原图数据）。'
                    : 'The paper reports potential energy and density relaxing within the first 4 ns and then plateauing. This sketch is qualitative, not digitised data.'}
                </p>
                <div className="rounded-xl border border-amber-600/25 bg-amber-500/[0.08] p-3 text-[11px] leading-relaxed text-amber-900 dark:border-amber-400/25 dark:text-amber-200">
                  {lang === 'zh'
                    ? '重要边界：MD 只验证了拓扑与力场能稳定传播（无发散），论文明确未与实测密度、Tg 或聚集形貌对比。此外 3D 构建补回 α-羟基，每个 β-O-4 单元使模拟质量比 SMILES 多 16 Da。'
                    : 'Important boundary: MD tests only that topologies and the force field propagate stably (no blow-up); the paper explicitly does not compare against measured density, Tg or morphology. Also, 3D construction restores the α-hydroxyl, adding 16 Da per β-O-4 unit relative to the SMILES mass.'}
                </div>
              </div>
            </div>
          )}
        </div>
      </GlassCard>
    </section>
  )
}
