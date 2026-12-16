import { ArrowUpRight, ExternalLink, FolderPlus, Github, Layers, Search, Terminal } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassTabs,
} from '@/components/liquid-glass'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { PAPER_CATALOG, PAPER_CATEGORIES, type Lang } from '@/data/papers'

export interface CollectionHubProps {
  lang: Lang
  isDark: boolean
  onOpenPaper: (slug: string) => void
}

export function CollectionHub({ lang, isDark, onOpenPaper }: CollectionHubProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PAPER_CATALOG.filter((paper) => {
      if (category !== 'all' && paper.category !== category) return false
      if (!q) return true
      return (
        paper.title.zh.toLowerCase().includes(q) ||
        paper.title.en.toLowerCase().includes(q) ||
        paper.authors.toLowerCase().includes(q) ||
        paper.summary[lang].toLowerCase().includes(q) ||
        paper.doi.toLowerCase().includes(q) ||
        paper.venue.toLowerCase().includes(q) ||
        paper.slug.toLowerCase().includes(q) ||
        paper.categoryLabel.zh.toLowerCase().includes(q) ||
        paper.categoryLabel.en.toLowerCase().includes(q)
      )
    })
  }, [query, category, lang])

  const tabOptions = useMemo(
    () => [
      {
        value: 'all',
        label: lang === 'zh' ? `全部 (${PAPER_CATALOG.length})` : `All (${PAPER_CATALOG.length})`,
      },
      ...PAPER_CATEGORIES.map((cat) => ({
        value: cat.value,
        label: cat.shortLabel[lang],
      })),
    ],
    [lang],
  )

  const selectOptions = useMemo(
    () => [
      {
        value: 'all',
        label: lang === 'zh' ? `全部领域 (${PAPER_CATALOG.length})` : `All Fields (${PAPER_CATALOG.length})`,
      },
      ...PAPER_CATEGORIES.map((cat) => ({
        value: cat.value,
        label: `${cat.shortLabel[lang]} (${cat.count})`,
      })),
    ],
    [lang],
  )

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-9 px-4 pt-6 pb-20 sm:px-6">
      {/* Authoritative Editorial Header */}
      <section className="pt-2">
        <GlassCard
          blur={7}
          tint={isDark ? 0.64 : 0.78}
          className="relative rounded-[28px] p-6 sm:p-10"
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-400">
              <Terminal className="size-3.5 text-blue-700 dark:text-blue-400" />
              <span>
                {lang === 'zh'
                  ? 'FELIXJIASHENGFU · 科学文献交互式精讲档案库'
                  : 'FELIXJIASHENGFU · INTERACTIVE SCIENTIFIC PAPER ARCHIVE'}
              </span>
            </div>

            <h1 className="font-editorial text-3xl leading-[1.15] font-normal tracking-tight text-slate-950 sm:text-5xl dark:text-white">
              {lang === 'zh'
                ? '将高密度论文重构为可验证、可推演的交互式研究工作台'
                : 'Reconstructing Research Papers into Reproducible Interactive Workbenches'}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-slate-700 sm:text-[17px] dark:text-slate-300">
              {lang === 'zh'
                ? '每一篇精讲页均结合 WebGL2 Liquid Glass 光学折射组件、KaTeX 数学排版与浏览器端实时数值核验引擎；所有数据表、边界条件与失败案例均逐条对照原始文献与附录核实。'
                : 'Every walkthrough pairs verbatim WebGL2 Liquid Glass components with KaTeX derivations and live browser-side analytical solvers, verified row-by-row against each manuscript and its supporting tables.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GlassDialog>
                <GlassDialogTrigger size="md" icon={<FolderPlus />} iconPosition="start">
                  {lang === 'zh' ? '仓库扩展规范' : 'Repository Schema'}
                </GlassDialogTrigger>
                <GlassDialogContent>
                  <GlassDialogIcon>
                    <Layers />
                  </GlassDialogIcon>
                  <GlassDialogTitle>
                    {lang === 'zh' ? '插件化自动发现架构' : 'Auto-Discovered Paper Modules'}
                  </GlassDialogTitle>
                  <GlassDialogDescription>
                    {lang === 'zh'
                      ? '每篇论文只需在 src/papers/<slug>/index.ts 导出 paperModule，即可由 Vite 自动发现、按篇懒加载分包、自动生成学科分类与路由，无需改动 App.tsx 或 CollectionHub.tsx。'
                      : 'Add a self-contained module exporting paperModule at src/papers/<slug>/index.ts. Catalog cards, discipline filters, and lazy hash routes are auto-discovered without editing App.tsx.'}
                  </GlassDialogDescription>
                  <div className="min-h-0 overflow-y-auto rounded-2xl border border-black/10 bg-black/[0.04] p-3.5 font-mono-tech text-xs leading-relaxed text-slate-800 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200">
                    <div>paper-explain/src/</div>
                    <div>├── components/liquid-glass/     # Verbatim WebGL2 kit</div>
                    <div>├── components/PaperWalkthroughShell.tsx</div>
                    <div>├── data/paperTypes.ts &amp; papers.ts # import.meta.glob auto-registry</div>
                    <div>└── papers/&lt;slug&gt;/</div>
                    <div>    ├── index.ts                 # meta + lazy loadPage()</div>
                    <div>    ├── data/                    # Verified tables &amp; copy</div>
                    <div>    ├── engine/                  # Browser solver + Vitest</div>
                    <div>    └── components/              # Interactive walkthrough sections</div>
                  </div>
                  <GlassDialogFooter>
                    <GlassDialogClose variant="solid">
                      {lang === 'zh' ? '确定' : 'Close'}
                    </GlassDialogClose>
                  </GlassDialogFooter>
                </GlassDialogContent>
              </GlassDialog>

              <GlassButton asChild size="md" icon={<Github />} iconPosition="start">
                <a
                  href="https://github.com/FelixJiashengFu/paper-explain"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Repository
                </a>
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Filter & Search Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        {PAPER_CATEGORIES.length <= 5 ? (
          <div className="max-w-full overflow-x-auto pb-0.5">
            <GlassTabs<string>
              aria-label={lang === 'zh' ? '论文领域筛选' : 'Filter papers by field'}
              value={category}
              onValueChange={setCategory}
              options={tabOptions}
            />
          </div>
        ) : (
          <GlassSelect
            label={<span className="sr-only">{lang === 'zh' ? '论文领域筛选' : 'Filter papers by field'}</span>}
            value={category}
            onValueChange={(next) => setCategory(next ?? 'all')}
            options={selectOptions}
            className="w-full sm:w-64"
          />
        )}

        <GlassInput
          size="md"
          value={query}
          onValueChange={setQuery}
          start={<Search className="size-4 opacity-60" />}
          placeholder={lang === 'zh' ? '检索标题、作者、DOI…' : 'Search title, authors, DOI…'}
          clearLabel={lang === 'zh' ? '清除检索' : 'Clear search'}
          className="w-full sm:w-72"
        />
      </section>

      {/* Catalog Grid */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {filtered.length === 0 ? (
          <GlassCard className="col-span-full rounded-3xl p-8 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {lang === 'zh'
                ? '没有匹配当前检索词的论文，请清除搜索条件。'
                : 'No papers match your search query.'}
            </p>
          </GlassCard>
        ) : (
          filtered.map((paper) => (
            <GlassCard
              key={paper.slug}
              blur={6}
              tint={isDark ? 0.64 : 0.78}
              className="relative flex flex-col justify-between rounded-[28px] p-6 sm:p-7"
            >
              <GlassBadge className="absolute -top-2.5 right-6 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950">
                {paper.badge}
              </GlassBadge>

              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <span className="rounded-full border border-slate-900/15 bg-slate-900/[0.05] px-2.5 py-0.5 text-slate-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200">
                    {paper.categoryLabel[lang]}
                  </span>
                  <span>·</span>
                  <span className="font-mono-tech">{paper.date}</span>
                  <span>·</span>
                  <span>{paper.license}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-editorial text-2xl leading-snug text-slate-950 sm:text-[26px] dark:text-white">
                    {paper.title[lang]}
                  </h2>
                  {lang === 'zh' && (
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {paper.originalTitle}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">{paper.authors}</span> — {paper.affiliation[lang]}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {paper.summary[lang]}
                </p>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 gap-2.5">
                  {paper.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-black/8 bg-white/55 px-3 py-2 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <div className="font-mono-tech text-base font-semibold text-slate-950 dark:text-white">
                        {m.value[lang]}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {paper.highlights[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4 dark:border-white/10">
                <a
                  href={paper.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-slate-600 underline decoration-slate-400/50 underline-offset-4 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-300"
                >
                  {paper.doi}
                  <ExternalLink className="size-3" />
                </a>

                <div className="flex flex-wrap items-center gap-2.5">
                  <GlassButton size="sm" icon={<ArrowUpRight />} onClick={() => onOpenPaper(paper.slug)}>
                    {lang === 'zh' ? '阅读' : 'Open'}
                  </GlassButton>

                  <GlassActionButton
                    material="tinted"
                    size="sm"
                    className="bg-slate-900 text-white dark:bg-blue-600"
                    pendingLabel={lang === 'zh' ? '载入中' : 'Loading'}
                    successLabel={lang === 'zh' ? '已打开' : 'Opened'}
                    sweep={{
                      change: () => onOpenPaper(paper.slug),
                      from: 'right',
                    }}
                    onAction={async () => {
                      await new Promise((r) => setTimeout(r, 220))
                    }}
                  >
                    {lang === 'zh' ? '进入精讲' : 'Walkthrough'}
                  </GlassActionButton>
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </section>
    </main>
  )
}
