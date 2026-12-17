import { ExternalLink, Github, BookOpen } from 'lucide-react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import type { Lang } from '@/data/papers'
import {
  AVAILABILITY_FACTS,
  CRITIQUE_NOTES,
  GENICE_META,
  REFERENCES,
  TABLE1_GROUPS,
  TABLE2_ROWS,
} from '../data/geniceData'

export function ReferenceSection({ lang, isDark }: { lang: Lang; isDark: boolean }) {
  const zh = lang === 'zh'

  return (
    <section id="genice3-reference" className="flex scroll-mt-24 flex-col gap-6">
      {/* Table 1 */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '07 · 原文 Table 1（p. 14）' : '07 · Paper Table 1 (p. 14)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? 'GenIce3 对象的响应式接口全表' : 'The full reactive interface of the GenIce3 object'}
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {zh
            ? '输入是用户赋值的普通 Python 属性（如 genice.seed = 42），结果是只读属性、由包保持最新，方法是更适合“逐个追加”的输入入口。位点与键用 lattice_sites 与 graph 的整数索引寻址。'
            : 'Inputs are ordinary Python attributes the user assigns (e.g. genice.seed = 42); results are attributes the user only reads and the package keeps current; methods are functions called on the object for inputs more naturally extended than overwritten. Sites and bonds are addressed by the integer indices of lattice_sites and graph.'}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TABLE1_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-black/8 pb-2 dark:border-white/10">
                <span className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {group.heading[lang]}
                </span>
                <span className="rounded-full border border-black/10 px-2 py-0.5 font-mono-tech text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400">
                  {group.rows.length}
                </span>
              </div>
              <ul className="mt-2 flex flex-col gap-2.5">
                {group.rows.map((row) => (
                  <li key={row.name}>
                    <div className="font-mono-tech text-[11.5px] font-semibold break-words text-blue-800 dark:text-blue-300">
                      {row.name}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {zh ? row.zh : row.en}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Table 2 */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '原文 Table 2（p. 16）' : 'Paper Table 2 (p. 16)'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? 'GenIce2 与 GenIce3 的差异' : 'Differences between GenIce2 and GenIce3'}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] border-separate border-spacing-0 text-left text-xs">
            <thead>
              <tr className="text-[11px] text-slate-500 uppercase dark:text-slate-400">
                <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">
                  {zh ? '任务' : 'Task'}
                </th>
                <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">GenIce2</th>
                <th className="border-b border-black/10 px-3 py-2 font-semibold dark:border-white/12">GenIce3</th>
              </tr>
            </thead>
            <tbody>
              {TABLE2_ROWS.map((row, i) => (
                <tr key={i} className="align-top">
                  <td className="border-b border-black/6 px-3 py-2.5 font-semibold text-slate-900 dark:border-white/8 dark:text-slate-100">
                    {zh ? row.task.zh : row.task.en}
                  </td>
                  <td className="border-b border-black/6 px-3 py-2.5 text-slate-600 dark:border-white/8 dark:text-slate-400">
                    {zh ? row.genice2.zh : row.genice2.en}
                  </td>
                  <td className="border-b border-black/6 px-3 py-2.5 text-slate-800 dark:border-white/8 dark:text-slate-200">
                    {zh ? row.genice3.zh : row.genice3.en}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          {zh
            ? '注：Table 2 中“晶胞内离子”与“超胞内点离子”两行的 GenIce3 列为空，即沿用 GenIce2 的 -a/-c 与 -A/-C；其余单元格逐条按原文转录。'
            : 'Note: the GenIce3 cells for “Ions in the unit cell” and “Spot ions in the supercell” are empty in the paper, i.e. the -a/-c and -A/-C flags are unchanged; all other cells are transcribed verbatim.'}
        </p>
      </GlassCard>

      {/* Availability */}
      <GlassCard blur={6} tint={isDark ? 0.64 : 0.78} className="rounded-[28px] p-6 sm:p-9">
        <p className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '§5 可用性与可复现性' : '§5 Availability and reproducibility'}
        </p>
        <h2 className="font-editorial mt-2 text-2xl text-slate-950 sm:text-3xl dark:text-white">
          {zh ? '版本、许可、环境与“同输入同输出”的承诺' : 'Version, license, runtime and the same-in-same-out promise'}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {AVAILABILITY_FACTS.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-black/8 bg-white/55 p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {f.label[lang]}
              </div>
              <div className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">{f.value[lang]}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <GlassButton asChild size="sm" icon={<Github />} iconPosition="start">
            <a href={GENICE_META.repoUrl} target="_blank" rel="noreferrer">
              github.com/genice-dev/GenIce3
            </a>
          </GlassButton>
          <GlassButton asChild size="sm" icon={<BookOpen />} iconPosition="start">
            <a href={GENICE_META.manualUrl} target="_blank" rel="noreferrer">
              {zh ? '在线手册（含 llms.txt）' : 'Online manual (with llms.txt)'}
            </a>
          </GlassButton>
          <GlassButton asChild size="sm" icon={<ExternalLink />}>
            <a href={GENICE_META.doiUrl} target="_blank" rel="noreferrer">
              DOI: {GENICE_META.doi}
            </a>
          </GlassButton>
        </div>
        <div className="mt-4 rounded-2xl border border-black/8 bg-white/55 p-4 dark:border-white/10 dark:bg-white/[0.04]">
          <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {zh ? '复现条件（原文）' : 'Reproducibility conditions (paper)'}
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {zh
              ? '给定完全相同的输入参数（包括随机种子），在相同版本的 GenIce3、genice-core 与 Python 依赖下，GenIce3 输出完全相同的原子坐标——论文以 GenIce3 3.1.3 与 genice-core 1.6.0 验证。引用时请引本文，并配合 Ref. 4（原始设计）与 Ref. 6（冰规则流程）。'
              : 'Given identical input parameters including the random seed, under the same versions of GenIce3, genice-core and Python dependencies, GenIce3 outputs identical atomic coordinates — verified with GenIce3 3.1.3 and genice-core 1.6.0. Please cite this note together with Ref. 4 for the original design and Ref. 6 when the ice-rule procedure is the subject.'}
          </p>
        </div>
      </GlassCard>

      {/* Critique */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '审读笔记 · 论文没有说什么' : 'Critical notes · what the paper does not show'}
        </div>
        <ul className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {CRITIQUE_NOTES.map((n, i) => (
            <li
              key={i}
              className="flex items-start gap-2 rounded-xl border border-black/8 bg-white/50 p-3 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>{zh ? n.zh : n.en}</span>
            </li>
          ))}
        </ul>
      </GlassCard>

      {/* References */}
      <GlassCard blur={5} tint={isDark ? 0.64 : 0.78} className="rounded-[24px] p-5 sm:p-6">
        <div className="font-mono-tech text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {zh ? '原文参考文献（11 条）' : 'References (11)'}
        </div>
        <ol className="mt-3 grid grid-cols-1 gap-1.5 text-[11.5px] leading-relaxed text-slate-600 md:grid-cols-2 dark:text-slate-400">
          {REFERENCES.map((r) => (
            <li key={r.id} className="flex gap-2">
              <span className="font-mono-tech shrink-0 text-slate-500 dark:text-slate-500">[{r.id}]</span>
              <span>{r.text}</span>
            </li>
          ))}
        </ol>
      </GlassCard>
    </section>
  )
}
