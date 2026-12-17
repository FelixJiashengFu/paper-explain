import { useMemo, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass'
import { MathFormula } from '@/components/MathFormula'
import type { Lang } from '@/data/papers'
import {
  EXPORT_WITHOUT_CACHE_S,
  EXPORT_WITH_CACHE_S,
  PAPER_POLARIZED_CASE,
  exportSpeedup,
  exportTimeSavedFraction,
  supercellWaterCount,
} from '../engine/geniceEngine'
import {
  ONE_CELL_WATERS,
  buildGeniceCommand,
  type CliExporter,
  type CliOptions,
  type CliUnitCell,
} from '../engine/cliCommand'
import {
  CLI_EXAMPLES,
  PYTHON_EXAMPLE,
  PYTHON_NOTES,
  YAML_ANNOTATIONS,
  YAML_EXAMPLE,
} from '../data/geniceData'
import { CodeBlock } from './CodeBlock'

type LayersOption = 'hh' | 'hc' | 'hch'

const EXPORTERS: Array<{ value: CliExporter; label: string }> = [
  { value: 'gromacs', label: 'gromacs' },
  { value: 'cif', label: 'cif' },
  { value: 'lammps', label: 'lammps' },
]

const LAYERS_OPTIONS: Array<{ value: LayersOption; label: string; zh: string; en: string }> = [
  { value: 'hh', label: 'hh', zh: '冰 Ih（默认）', en: 'ice Ih (default)' },
  { value: 'hc', label: 'hc', zh: '混合堆垛（堆垛无序冰 I）', en: 'mixed stacking (stacking-disordered ice I)' },
  { value: 'hch', label: 'hch', zh: '另一混合序列', en: 'another mixed sequence' },
]

function pill(active: boolean) {
  return `rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
    active
      ? 'border-blue-600 bg-blue-600 text-white'
      : 'border-black/10 bg-white/60 text-slate-700 hover:bg-white dark:border-white/15 dark:bg-white/[0.05] dark:text-slate-300'
  }`
}

export function InterfacesSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'
  const [unitcell, setUnitcell] = useState<CliUnitCell>('one')
  const [repSize, setRepSize] = useState(2)
  const [layers, setLayers] = useState<LayersOption>('hh')
  const [guestA12, setGuestA12] = useState(true)
  const [guestA16, setGuestA16] = useState(true)
  const [polarized, setPolarized] = useState(false)
  const [exporter, setExporter] = useState<CliExporter>('gromacs')

  const options: CliOptions = useMemo(() => {
    if (unitcell === 'one') {
      const rep: [number, number, number] = polarized ? [6, 6, 6] : [repSize, repSize, repSize]
      return {
        unitcell,
        rep,
        layers,
        guests: { A12: guestA12, A16: guestA16 },
        exporter,
        ...(polarized
          ? {
              seed: PAPER_POLARIZED_CASE.seed,
              polLoop1: PAPER_POLARIZED_CASE.polLoop1,
              polLoop2: PAPER_POLARIZED_CASE.polLoop2,
              targetPol: PAPER_POLARIZED_CASE.target,
            }
          : {}),
      }
    }
    return {
      unitcell,
      rep: [repSize, repSize, repSize],
      layers: 'hh',
      guests: { A12: guestA12, A16: guestA16 },
      exporter,
    }
  }, [unitcell, repSize, layers, guestA12, guestA16, polarized, exporter])

  const command = useMemo(() => buildGeniceCommand(options), [options])
  const waterCount = unitcell === 'one' ? supercellWaterCount(ONE_CELL_WATERS, options.rep) : null

  const applyExample = (id: string) => {
    if (id === 'ice') {
      setUnitcell('one')
      setRepSize(2)
      setLayers('hh')
      setPolarized(false)
      setExporter('gromacs')
    } else if (id === 'cs2') {
      setUnitcell('CS2')
      setRepSize(2)
      setGuestA12(true)
      setGuestA16(true)
      setPolarized(false)
      setExporter('gromacs')
    } else {
      setUnitcell('one')
      setLayers('hh')
      setPolarized(true)
      setExporter('gromacs')
    }
  }

  return (
    <section id="genice3-interfaces" className="flex scroll-mt-24 flex-col gap-6">
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '06 · 三种接口与实作示例（§4）' : '06 · Three interfaces and worked examples (§4)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '命令行、YAML、Python API：配置的是同一个 GenIce3 对象' : 'CLI, YAML, Python API: one GenIce3 object behind all three'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '命令行适合一次性的简单结构；YAML 适合批量生成参数相近的多个结构（命令行旗标会覆盖文件里的设置，用 -Y / --config 指定文件）；Python API 适合在同一次会话里做多次检查、修改与导出。三者最终配置的是同一个 GenIce3 实例，再由一个或多个导出器写出结果（Fig. 3）。'
            : 'The command line suits one-off generation of a simple structure; YAML suits batches of similar structures (CLI flags override the file, passed with -Y / --config); the Python API suits multiple inspections, modifications and exports within one session. All three configure the same GenIce3 instance, from which one or more exporters write output (Fig. 3).'}
        </p>

        {/* ---------------- CLI builder ---------------- */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {zh ? '§4.1 命令行构建器：逐字复现原文三条命令' : '§4.1 CLI builder: reproduce the three paper commands verbatim'}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {zh
                  ? '选择晶胞、扩胞、堆垛、客体与导出格式，下方命令实时生成；三条预设分别对应 §4.1 的三个例子（单元测试逐字核对过）。'
                  : 'Pick a unit cell, replication, stacking, guests and exporter; the command updates live. The three presets are the three §4.1 examples (checked verbatim by unit tests).'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {CLI_EXAMPLES.map((ex) => (
                <button key={ex.id} type="button" onClick={() => applyExample(ex.id)} className={pill(false)}>
                  {zh ? `原文例：${ex.title.zh}` : `Paper: ${ex.title.en}`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="w-20 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {zh ? '晶胞' : 'Unit cell'}
                </span>
                {(['one', 'CS2', 'CS1'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      setUnitcell(u)
                      if (u !== 'one') setPolarized(false)
                    }}
                    className={`${pill(unitcell === u)} font-mono-tech`}
                  >
                    {u}
                  </button>
                ))}
              </div>

              {unitcell === 'one' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="w-20 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {zh ? '堆垛 --layers' : 'Stacking --layers'}
                  </span>
                  {LAYERS_OPTIONS.map((l) => (
                    <button
                      key={l.value}
                      type="button"
                      title={zh ? l.zh : l.en}
                      onClick={() => setLayers(l.value)}
                      className={`${pill(layers === l.value)} font-mono-tech`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              )}

              {unitcell === 'CS2' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="w-20 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {zh ? '客体 -g' : 'Guests -g'}
                  </span>
                  <button type="button" onClick={() => setGuestA12((v) => !v)} className={`${pill(guestA12)} font-mono-tech`}>
                    A12=me {guestA12 ? '✓' : '✗'}
                  </button>
                  <button type="button" onClick={() => setGuestA16((v) => !v)} className={`${pill(guestA16)} font-mono-tech`}>
                    A16=me {guestA16 ? '✓' : '✗'}
                  </button>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">me = {zh ? '联合原子甲烷' : 'united-atom methane'}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="w-20 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {zh ? '扩胞 --rep' : 'Replication'}
                </span>
                {unitcell === 'one' && polarized ? (
                  <span className="font-mono-tech text-xs text-slate-700 dark:text-slate-300">6 6 6（锁定：原文算例）</span>
                ) : (
                  [2, 3].map((n) => (
                    <button key={n} type="button" onClick={() => setRepSize(n)} className={`${pill(repSize === n)} font-mono-tech`}>
                      {n} {n} {n}
                    </button>
                  ))
                )}
              </div>

              {unitcell === 'one' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="w-20 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    {zh ? '强极化' : 'Polarize'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPolarized((v) => !v)}
                    className={pill(polarized)}
                  >
                    {zh ? '目标 (0,0,72) · seed 114 · pol_loop 1000/10000' : 'target (0,0,72) · seed 114 · pol_loop 1000/10000'}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="w-20 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  {zh ? '导出 -e' : 'Exporter -e'}
                </span>
                {EXPORTERS.map((e) => (
                  <button key={e.value} type="button" onClick={() => setExporter(e.value)} className={`${pill(exporter === e.value)} font-mono-tech`}>
                    {e.label}
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-black/8 bg-white/60 px-3 py-2 text-[11.5px] leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">
                {unitcell === 'one' && waterCount !== null && (
                  <div>
                    {zh
                      ? `水分子数 = 16 × ${options.rep.join(' × ')} = ${waterCount}`
                      : `Waters = 16 × ${options.rep.join(' × ')} = ${waterCount}`}
                    {waterCount === 3456 && (zh ? '（与原文 §4.1 的 3456 一致 ✓）' : ' (matches 3456 in §4.1 ✓)')}
                    {waterCount === 128 && (zh ? '（2×2×2 × 16 水/晶胞）' : ' (2×2×2 × 16 waters/cell)')}
                  </div>
                )}
                {unitcell === 'one' && polarized && (
                  <div>
                    {zh
                      ? '种子 114：阶段 1 停在 (4,−2,12)，阶段 2 再经 6251 次试验命中精确目标 (0,0,72)。'
                      : 'Seed 114: stage 1 stops at (4,−2,12); stage 2 reaches the exact target (0,0,72) after 6251 trials.'}
                  </div>
                )}
                {unitcell === 'one' && !polarized && layers !== 'hh' && (
                  <div>
                    {zh
                      ? '混合 c/h 序列构造堆垛无序冰 I：--layers 接受任意立方（c）/ 六方（h）层堆垛序列。'
                      : 'A mixed c/h sequence builds stacking-disordered ice I: --layers accepts an arbitrary stacking sequence of cubic (c) and hexagonal (h) layers.'}
                  </div>
                )}
                {unitcell === 'CS2' && (
                  <div>
                    {zh
                      ? 'CS-II 含 A12 与 A16 两类笼；-g A12=me -g A16=me 让两类笼都装入联合原子甲烷。晶胞水分子数原文未给出，故不显示总数。'
                      : 'CS-II has cages A12 and A16; -g A12=me -g A16=me fills both with united-atom methane. The paper does not state the CS-II cell water count, so no total is shown.'}
                  </div>
                )}
                {unitcell === 'CS1' && (
                  <div>
                    {zh
                      ? 'CS-I（立方结构 I）在 §4.3 的 Python 示例里配合 3site 水模型导出 gromacs 与 cif 两份文件。'
                      : 'CS-I (cubic structure I) appears in the §4.3 Python example, exported to gromacs and cif with the 3site water model.'}
                  </div>
                )}
                {exporter !== 'gromacs' && (
                  <div className="mt-1 text-slate-500 dark:text-slate-400">
                    {zh
                      ? '文件名与扩展名（.gro / .cif / .lmp）仅为演示重定向，原文只固定了 gromacs 的例子。'
                      : 'File name and extension (.gro / .cif / .lmp) are illustrative redirection only; the paper fixes only the gromacs examples.'}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <CodeBlock
                code={command}
                lang={lang}
                wrap
                label={zh ? '生成命令（点击右上角复制）' : 'generated command (copy top-right)'}
              />
              <div className="rounded-xl border border-black/8 bg-white/60 px-3 py-2 text-[11.5px] leading-relaxed text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-400">
                {zh
                  ? 'one 晶胞按 c 轴堆垛 c（立方）/ h（六方）层，默认 --layers hh 即冰 Ih；论文推荐新工作用 one，旧的 1h 插件只为向后兼容保留（历史晶轴取向与标准 c 轴约定不同）。'
                  : 'The one cell stacks cubic (c) and hexagonal (h) layers along c, defaulting to --layers hh = ice Ih; it is the recommended cell for new work, while the legacy 1h plugin is kept only for backward compatibility (its historical crystal-axis orientation differs from the standard c-axis convention).'}
              </div>
            </div>
          </div>

          {/* verbatim examples */}
          <div className="mt-4 grid grid-cols-1 gap-3">
            {CLI_EXAMPLES.map((ex) => (
              <CodeBlock
                key={ex.id}
                code={ex.command}
                lang={lang}
                wrap
                label={zh ? `原文逐字 · ${ex.title.zh}` : `verbatim · ${ex.title.en}`}
                footer={zh ? ex.note.zh : ex.note.en}
              />
            ))}
          </div>
        </div>

        {/* ---------------- YAML + Python ---------------- */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <CodeBlock
              code={YAML_EXAMPLE}
              lang={lang}
              label="YAML · genice3 -Y config.yaml"
              caption={
                zh
                  ? '§4.2 用 Na⁺ / Cl⁻ 替换每个 CS-II 晶胞里的 0、1 号水位点（空笼）。'
                  : '§4.2 Replace water sites 0 and 1 with Na⁺ / Cl⁻ in every CS-II unit cell (empty cages).'
              }
            />
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {YAML_ANNOTATIONS.map((a) => (
                <li key={a.line} className="flex flex-col gap-0.5 rounded-lg border border-black/6 bg-white/50 px-2.5 py-1.5 dark:border-white/8 dark:bg-white/[0.03]">
                  <span className="font-mono-tech text-[11px] font-semibold text-slate-800 dark:text-slate-200">{a.line}</span>
                  <span>{zh ? a.zh : a.en}</span>
                </li>
              ))}
              <li className="pt-1 text-[11.5px]">
                {zh
                  ? '命令行旗标覆盖 YAML 文件里的同名设置；配置文件用 -Y 或 --config 指定。'
                  : 'CLI flags override settings in the file; pass the file with -Y or --config.'}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-7">
            <CodeBlock
              code={PYTHON_EXAMPLE}
              lang={lang}
              label="Python API · §4.3"
              caption={
                zh
                  ? '2×2×2 CS1 笼形水合物，放入一个 H₃O⁺ 与一个 OH⁻，再用 3site 水模型同时导出 GROMACS 与 CIF。'
                  : 'A 2×2×2 CS1 clathrate hydrate with one H₃O⁺ and one OH⁻, exported to both GROMACS and CIF with the 3site water model.'
              }
            />
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {PYTHON_NOTES.map((n, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-60" />
                  <span>{zh ? n.zh : n.en}</span>
                </li>
              ))}
              <li className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-current opacity-60" />
                <span>
                  {zh
                    ? '配套仓库与手册还提供交互式 notebook：强极化冰、Bjerrum 缺陷，以及可在浏览器里运行的 CS-II 甲烷水合物演示。'
                    : 'Interactive notebooks accompany the repository and manual: strongly polarized ice, Bjerrum defects, and a browser-runnable CS-II methane hydrate demonstration.'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* caching callout */}
        <div className="mt-5 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
              {zh ? '缓存复用值多少？§2.2 的实测：3456 分子强极化晶胞' : 'What is caching worth? §2.2 measurement on the 3456-molecule polarized cell'}
            </h3>
            <span className="font-mono-tech text-[11px] text-slate-500 dark:text-slate-400">
              “on a standard laptop”（原文未给硬件细节）
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="space-y-2.5 md:col-span-7">
              <div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>{zh ? '从头重算（换格式 / 换水模型）' : 'From scratch (new format / water model)'}</span>
                  <span className="font-mono-tech">{EXPORT_WITHOUT_CACHE_S.toFixed(2)} s</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                  <div className="h-full rounded-full bg-rose-500" style={{ width: '100%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                  <span>{zh ? '复用缓存的网络与取向' : 'Reusing cached network and orientations'}</span>
                  <span className="font-mono-tech">{EXPORT_WITH_CACHE_S.toFixed(2)} s</span>
                </div>
                <div className="mt-1 h-3 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${(EXPORT_WITH_CACHE_S / EXPORT_WITHOUT_CACHE_S) * 100}%` }}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 md:col-span-5">
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                  {exportSpeedup().toFixed(0)}×
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">{zh ? '加速比' : 'speed-up'}</div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                  {(exportTimeSavedFraction() * 100).toFixed(0)}%
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">{zh ? '省下的时间' : 'time saved'}</div>
              </div>
              <div className="rounded-xl border border-black/8 bg-white/60 p-2.5 text-center dark:border-white/10 dark:bg-white/[0.03]">
                <div className="font-mono-tech text-2xl font-semibold text-slate-950 dark:text-white">
                  {(EXPORT_WITHOUT_CACHE_S - EXPORT_WITH_CACHE_S).toFixed(2)}
                </div>
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400">{zh ? '秒 / 次' : 's per export'}</div>
              </div>
            </div>
          </div>
          <MathFormula
            display
            tex={String.raw`\frac{t_{\text{no cache}}}{t_{\text{cache}}}=\frac{1.5\ \text{s}}{0.06\ \text{s}}=25,\qquad \frac{t_{\text{no cache}}-t_{\text{cache}}}{t_{\text{no cache}}}=96\%`}
          />
        </div>
      </GlassCard>
    </section>
  )
}
