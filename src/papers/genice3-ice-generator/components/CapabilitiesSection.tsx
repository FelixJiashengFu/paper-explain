import { Minus, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import { cageEuler, cageLabel, classifyCifHydrogens } from '../engine/geniceEngine'
import { CAPABILITY_CARDS, CAGE_PRESETS, CIF_CASES } from '../data/geniceData'

export function CapabilitiesSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [pentagons, setPentagons] = useState(12)
  const [hexagons, setHexagons] = useState(0)
  const [cifCaseId, setCifCaseId] = useState(CIF_CASES[0].id)

  const euler = useMemo(() => cageEuler(pentagons, hexagons), [pentagons, hexagons])
  const cifCase = CIF_CASES.find((c) => c.id === cifCaseId) ?? CIF_CASES[0]
  const verdict = classifyCifHydrogens(cifCase.occupancies)

  const step = (setter: (fn: (v: number) => number) => void, delta: number, max: number) => {
    setter((v) => Math.max(0, Math.min(max, v + delta)))
  }

  return (
    <section id="genice3-capabilities" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '05 · 新能力全景（§3.4–3.8）' : '05 · Capabilities tour (§3.4–3.8)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '笼分析、CIF 输入、结构目录、输出格式与 AI 工作流' : 'Cage analysis, CIF input, the catalog, output formats and AI workflows'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '这些能力大多通过“导出器 / 晶胞插件 / 子选项”暴露，而不是把选项堆进求解器：cage_survey 是一个导出器，CIF 是一种晶胞来源，笼类型按包围它的环数自动命名（A + 环数），默认检测最多 16 个环围成的多面体。'
            : 'Most of these are exposed as exporters, unit-cell plugins or suboptions rather than piled into the solver: cage_survey is an exporter, CIF is a unit-cell source, and cage types are named automatically as A + the number of bounding rings, with polyhedra of up to 16 rings detected by default.'}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* ---------------- cage Euler lab ---------------- */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-7 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '§3.4 笼分析 · 欧拉计数小工具' : '§3.4 Cage analysis · Euler count mini-lab'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {CAGE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPentagons(p.pentagons)
                      setHexagons(p.hexagons)
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      pentagons === p.pentagons && hexagons === p.hexagons
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-black/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'CS-II 笼形水合物有两种笼：十二面体 A12 与十六面体 A16。设一个凸多面体由 p 个五边形与 h 个六边形围成，数一数它的面、棱、顶点，看它能否闭合（欧拉示性数 V − E + F = 2）。'
                : 'CS-II clathrate hydrate has two cage types: the dodecahedron A12 and the hexakaidecahedron A16. Let a convex polyhedron be bounded by p pentagons and h hexagons — count its faces, edges and vertices and check whether it closes (Euler characteristic V − E + F = 2).'}
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { label: zh ? '五边形数 p' : 'Pentagons p', value: pentagons, setter: setPentagons, max: 20 },
                { label: zh ? '六边形数 h' : 'Hexagons h', value: hexagons, setter: setHexagons, max: 12 },
              ].map((ctl) => (
                <div
                  key={ctl.label}
                  className="flex items-center justify-between rounded-xl border border-black/8 bg-white/60 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{ctl.label}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`decrease ${ctl.label}`}
                      onClick={() => step(ctl.setter, -1, ctl.max)}
                      className="inline-flex size-7 items-center justify-center rounded-lg border border-black/10 bg-white/70 text-slate-700 hover:bg-white disabled:opacity-35 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                      disabled={ctl.value === 0}
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-6 text-center font-mono-tech text-sm font-semibold text-slate-950 dark:text-white">
                      {ctl.value}
                    </span>
                    <button
                      type="button"
                      aria-label={`increase ${ctl.label}`}
                      onClick={() => step(ctl.setter, 1, ctl.max)}
                      className="inline-flex size-7 items-center justify-center rounded-lg border border-black/10 bg-white/70 text-slate-700 hover:bg-white disabled:opacity-35 dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-200"
                      disabled={ctl.value === ctl.max}
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                { label: zh ? '笼标签' : 'Cage label', value: cageLabel(euler.faces), strong: true },
                { label: 'F = p + h', value: String(euler.faces) },
                { label: 'E = (5p+6h)/2', value: euler.edges.toFixed(1).replace('.0', '') },
                { label: 'V = 2 + E − F', value: euler.vertices.toFixed(1).replace('.0', '') },
                { label: 'V − E + F', value: euler.eulerCharacteristic.toFixed(1).replace('.0', '') },
              ].map((cell) => (
                <div
                  key={cell.label}
                  className="rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div
                    className={`font-mono-tech text-lg font-semibold ${
                      cell.strong ? 'text-blue-700 dark:text-blue-300' : 'text-slate-950 dark:text-white'
                    }`}
                  >
                    {cell.value}
                  </div>
                  <div className="text-[10.5px] text-slate-600 dark:text-slate-400">{cell.label}</div>
                </div>
              ))}
            </div>

            <p
              className={`mt-2.5 text-xs leading-relaxed ${
                euler.valid
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-amber-700 dark:text-amber-300'
              }`}
            >
              {euler.valid
                ? zh
                  ? `✓ 棱数为整数、顶点数为正：计数上可以闭合。A12（p=12, h=0）给出 20 顶点 / 30 棱，A16（p=12, h=4）给出 28 顶点 / 42 棱——与 CS-II 两种笼的顶点数一致。`
                  : `✓ Integer edge count and positive vertex count: combinatorially consistent. A12 (p=12, h=0) gives 20 vertices / 30 edges and A16 (p=12, h=4) gives 28 vertices / 42 edges, matching the two CS-II cage vertex counts.`
                : zh
                  ? '✗ 5p + 6h 为奇数 → 棱数不是整数，这样的面组合不可能闭合（例如只有 1 个五边形）。整数条件只是必要条件，并不保证几何上可实现。'
                  : '✗ 5p + 6h is odd → the edge count is not an integer, so such a face combination cannot close (e.g. a single pentagon). Integrality is only necessary, not a guarantee of geometric realizability.'}
            </p>

            <ul className="mt-2.5 space-y-1 border-t border-black/8 pt-2.5 text-[11.5px] leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
              <li>
                {zh
                  ? '· cage_survey 导出 JSON：所有检测到的多面体的位置、类型与包围面，分析脚本可直接读取；同类多面体出现多个时加尾字母（如 A12a）。'
                  : '· cage_survey exports JSON with positions, types and bounding faces of all detected polyhedra for analysis scripts; ties in ring count get a trailing letter (e.g. A12a).'}
              </li>
              <li>
                {zh
                  ? '· 默认检测最多 16 个环围成的多面体，更大的空腔用 max_cage_rings 子选项调高。'
                  : '· By default polyhedra bounded by up to 16 rings are detected; raise the limit with the max_cage_rings suboption.'}
              </li>
              <li>
                {zh
                  ? '· 版本差异：v2 用 --assess_cages（短选项 -A）提供类似信息；v3 移除了该旗标，-A 现在表示点阴离子。'
                  : '· Version note: v2 offered similar information via --assess_cages (short -A); v3 removed that flag and -A now designates a spot anion.'}
              </li>
            </ul>
          </div>

          {/* ---------------- CIF classifier ---------------- */}
          <div className="rounded-2xl border border-black/8 bg-white/55 p-4 lg:col-span-5 dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '§3.5 CIF 输入 · 氢位点怎么判定' : '§3.5 CIF input · how hydrogen sites are decided'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {zh
                ? 'GenIce3 可以把外部 CIF 晶体结构当晶胞读入。看相邻两个氧原子之间有哪些氢位点：'
                : 'GenIce3 can read an external CIF crystal structure as a unit cell. Look at the hydrogen sites between two adjacent oxygens:'}
            </p>

            <div className="mt-3 flex flex-col gap-1.5">
              {CIF_CASES.map((c) => {
                const active = c.id === cifCaseId
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCifCaseId(c.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-600/10 text-slate-950 dark:text-white'
                        : 'border-black/8 bg-white/60 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300'
                    }`}
                  >
                    <span>{zh ? c.label.zh : c.label.en}</span>
                    <span className="shrink-0 font-mono-tech text-[10.5px] text-slate-500 dark:text-slate-400">
                      {c.occupancies.length === 0 ? '∅' : `[${c.occupancies.join(', ')}]`}
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              className={`mt-3 rounded-2xl border p-3.5 ${
                verdict === 'solver'
                  ? 'border-blue-500/40 bg-blue-500/10'
                  : verdict === 'fixed'
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-amber-500/40 bg-amber-500/10'
              }`}
            >
              <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                {zh ? '判定' : 'Verdict'}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                {verdict === 'solver'
                  ? zh
                    ? '→ 由 genice-core 决定方向（非固定边）'
                    : '→ genice-core determines the direction (not a fixed edge)'
                  : verdict === 'fixed'
                    ? zh
                      ? '→ 保留为 fixed edge（方向已给定）'
                      : '→ retained as a fixed edge (direction already given)'
                    : zh
                      ? '→ 不在原文规则覆盖的情形内'
                      : '→ not covered by the paper’s rules'}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {verdict === 'solver'
                  ? zh
                    ? 'CIF 里没有氢原子，或两个半占据的氢位点（0.5/0.5，常见于无序相实验精修）：氢位置交给 genice-core 按冰规则补全。'
                    : 'The CIF has no hydrogens, or two half-occupied hydrogen sites (0.5/0.5, typical of experimental refinements of disordered phases): genice-core fills the hydrogens under the ice rules.'
                  : verdict === 'fixed'
                    ? zh
                      ? '恰好一个全占据的氢位点（1.0）：这个 O–O 键的方向被保留为固定边。部分氢有序的结构因此可以按输入文件自动补全。'
                      : 'Exactly one fully occupied hydrogen site (1.0): that O–O bond direction is kept as a fixed edge. Partially hydrogen-ordered structures are thus completed in agreement with the input file.'
                    : zh
                      ? '原文只定义了“无 H / 两个半占据 → 求解器决定”与“恰好一个全占据 → 固定边”两种情形；像 0.7/0.3 这样的组合没有在论文中说明处理方式。'
                      : 'The paper defines only “no H / two half-occupied → solver decides” and “exactly one fully occupied → fixed edge”; patterns such as 0.7/0.3 are not specified.'}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {CAPABILITY_CARDS.map((card) => (
          <GlassCard key={card.id} blur={5} tint={isDark ? 0.64 : 0.78} className="flex flex-col gap-3 rounded-[24px] p-5">
            <div>
              <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {card.kicker[lang]}
              </div>
              <h3 className="mt-1.5 text-base font-semibold text-slate-950 dark:text-white">{card.title[lang]}</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{card.body[lang]}</p>
            <ul className="space-y-1.5 border-t border-black/8 pt-3 text-xs leading-relaxed text-slate-600 dark:border-white/10 dark:text-slate-400">
              {card.bullets[lang].map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-60" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}
