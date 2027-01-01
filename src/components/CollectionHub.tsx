import { chapterHref, filterCatalog } from '@/data/collections'
import { CollectionCard } from './CollectionCard'
import { ArrowUpRight, ExternalLink, FolderPlus, Layers, Search, Star, Terminal } from 'lucide-react'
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

const collections = PAPER_CATALOG.filter((paper) => paper.chapters?.length)
const companions = new Map(collections.flatMap((paper) =>
  (paper.chapters ?? []).flatMap((c) => c.relatedSlug
    ? [[c.relatedSlug, { href: chapterHref(paper.slug, c.id), title: paper.title }] as const]
    : []),
))

export interface CollectionHubProps {
  collectionsOnly?: boolean
  lang: Lang
  isDark: boolean
  onOpenPaper: (slug: string) => void
}

export function CollectionHub({ lang, isDark, onOpenPaper, collectionsOnly = false }: CollectionHubProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('all')

  const filtered = useMemo(
    () => filterCatalog(PAPER_CATALOG, category, query, collectionsOnly),
    [query, category, collectionsOnly],
  )
  const categories = useMemo(() => collectionsOnly
    ? PAPER_CATEGORIES.map((item) => ({
        ...item, count: collections.filter((paper) => paper.category === item.value).length,
      })).filter((item) => item.count > 0)
    : PAPER_CATEGORIES, [collectionsOnly])
  const count = collectionsOnly ? collections.length : PAPER_CATALOG.length

  const tabOptions = useMemo(
    () => [
      {
        value: 'all',
        label: lang === 'zh' ? `全部 (${count})` : `All (${count})`,
      },
      ...categories.map((cat) => ({
        value: cat.value,
        label: cat.shortLabel[lang],
      })),
    ],
    [lang, categories, count],
  )

  const selectOptions = useMemo(
    () => [
      {
        value: 'all',
        label: lang === 'zh' ? `全部领域 (${count})` : `All Fields (${count})`,
      },
      ...categories.map((cat) => ({
        value: cat.value,
        label: `${cat.shortLabel[lang]} (${cat.count})`,
      })),
    ],
    [lang, categories, count],
  )

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-9 px-4 pt-6 pb-20 sm:px-6">
      {/* Authoritative Editorial Header */}
      {collectionsOnly ? (
        <section className="space-y-3 pt-2">
          <a href="#/" className="text-sm font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-300">
            {lang === 'zh' ? '← 全部精讲' : '← All walkthroughs'}
          </a>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{lang === 'zh' ? '专题合集' : 'Collections'}</h1>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {lang === 'zh' ? '围绕一个问题连读多篇论文。选择合集从头读，或点击篇名直达对应章节。' : 'Explore a question across papers. Open a collection or choose a chapter to start there.'}
          </p>
        </section>
      ) : (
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
              {collections.length > 0 && (
                <GlassButton asChild material="tinted" className="bg-teal-800 text-white dark:bg-teal-700" icon={<Layers />} iconPosition="start">
                  <a href="#/collections">{lang === 'zh' ? '专题合集' : 'Collections'} · {collections.length}</a>
                </GlassButton>
              )}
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
                      ? '每篇论文只需在 src/papers/<slug>/index.ts 导出 paperModule，即可由 Vite 自动发现、按篇懒加载分包、自动生成学科分类与路由，在 meta.chapters 列出多篇论文即可生成专题合集。'
                      : 'Add a self-contained module exporting paperModule at src/papers/<slug>/index.ts. Catalog cards, discipline filters, and lazy hash routes are auto-discovered. List papers in meta.chapters to create a collection.'}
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

              <GlassButton asChild size="md" icon={<Star aria-hidden="true" />} iconPosition="start">
                <a
                  href="https://github.com/FelixJiashengFu/paper-explain"
                  target="_blank"
                  rel="noreferrer"
                >
                  {lang === 'zh' ? '去 GitHub 点星' : 'Star on GitHub'}
                </a>
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </section>

      )}

      {/* Filter & Search Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4 dark:[&_[data-glass-popup]]:text-white">
        {categories.length <= 5 ? (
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
          aria-label={lang === 'zh' ? '检索论文与合集' : 'Search papers and collections'}
          placeholder={lang === 'zh' ? '检索篇名、作者、arXiv 或 DOI…' : 'Title, author, arXiv or DOI…'}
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
          filtered.map((paper) => paper.chapters?.length ? (
            <CollectionCard key={paper.slug} lang={lang} paper={paper} />
          ) : (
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

                {companions.has(paper.slug) && (
                  <a href={companions.get(paper.slug)!.href} className="flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline dark:text-teal-300">
                    <Layers className="size-4 shrink-0" />
                    {lang === 'zh' ? '收录于' : 'In'} {companions.get(paper.slug)!.title[lang]}
                  </a>
                )}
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
