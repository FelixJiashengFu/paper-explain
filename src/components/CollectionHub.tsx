import { ArrowUpRight, ExternalLink, FolderPlus, Github, Layers, Search, Sparkles } from 'lucide-react'
import { useMemo, useState, type CSSProperties } from 'react'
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
import { PAPER_CATALOG, type Lang } from '@/data/papers'

export interface CollectionHubProps {
  lang: Lang
  isDark: boolean
  onOpenPaper: (slug: string) => void
}

type CategoryFilter = 'all' | 'stat-mech'

const STRIP_COLORS = ['#0284c7', '#f59e0b', '#0d9488', '#38bdf8', '#fb923c', '#0ea5e9']

function MarqueeRibbon({ shift, seconds, reverse = false }: { shift: number; seconds: number; reverse?: boolean }) {
  const pills = [...STRIP_COLORS, ...STRIP_COLORS].map(
    (_, idx) => STRIP_COLORS[(idx + shift) % STRIP_COLORS.length],
  )
  return (
    <div
      data-glass-marquee=""
      className="flex w-max"
      style={
        {
          '--glass-marquee-duration': `${seconds}s`,
          animationDirection: reverse ? 'reverse' : undefined,
        } as CSSProperties
      }
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-4 pr-4">
          {pills.map((color, i) => (
            <span
              key={i}
              className="h-10 w-28 shrink-0 rounded-full opacity-55"
              style={{ background: color }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export function CollectionHub({ lang, isDark, onOpenPaper }: CollectionHubProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')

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
        paper.doi.toLowerCase().includes(q)
      )
    })
  }, [query, category, lang])

  const openPaperWithSweep = (slug: string) => {
    onOpenPaper(slug)
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pt-6 pb-20 sm:px-6">
      {/* Editorial Hero Banner with live WebGL2 Liquid Glass refraction */}
      <section className="relative flex flex-col gap-6 pt-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 flex flex-col gap-4 overflow-hidden opacity-35 dark:opacity-30"
        >
          <MarqueeRibbon shift={0} seconds={44} />
          <MarqueeRibbon shift={2} seconds={52} reverse />
        </div>

        <GlassCard
          live
          blur={6}
          tint={isDark ? 0.56 : 0.72}
          className="relative rounded-[32px] p-6 sm:p-10"
        >
          <GlassBadge className="absolute -top-3 right-6 bg-sky-600 text-white">
            WebGL2
          </GlassBadge>

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-sky-800 uppercase dark:text-sky-300">
              <Sparkles className="size-3.5" />
              <span>
                {lang === 'zh'
                  ? 'FelixJiashengFu · 交互式学术论文精讲馆'
                  : 'FelixJiashengFu · Interactive Paper Explainer Archive'}
              </span>
            </div>

            <h1 className="font-editorial text-3xl leading-[1.15] font-normal tracking-tight text-slate-950 sm:text-5xl dark:text-white">
              {lang === 'zh'
                ? '把硬核论文拆成可推演、可调参、可折射的透明物理实验台'
                : 'Turning Research Papers into Live, Refracting Interactive Laboratories'}
            </h1>

            <p className="max-w-3xl text-base leading-relaxed text-slate-700 sm:text-[17px] dark:text-slate-300">
              {lang === 'zh'
                ? '本仓库以原版 WebGL2 Liquid Glass UI 透明界面构建每一篇论文的交互式精讲页面：公式由 KaTeX 排版，数值模型在浏览器中直接运行论文原始热化学表与解析电路方程，所有结论对照原文核验。'
                : 'Built with verbatim WebGL2 Liquid Glass UI components, every explainer in this repository pairs faithful mathematical derivations with live browser-side physics engines backed directly by each paper’s raw tables and equations.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GlassDialog>
                <GlassDialogTrigger size="md" icon={<FolderPlus />} iconPosition="start">
                  {lang === 'zh' ? '如何新增下一篇论文' : 'How to Add Next Paper'}
                </GlassDialogTrigger>
                <GlassDialogContent>
                  <GlassDialogIcon>
                    <Layers />
                  </GlassDialogIcon>
                  <GlassDialogTitle>
                    {lang === 'zh' ? '可扩展的论文仓库结构' : 'Extensible Paper Registry'}
                  </GlassDialogTitle>
                  <GlassDialogDescription>
                    {lang === 'zh'
                      ? '每篇新论文只需放入 src/papers/<slug>/ 并在 src/data/papers.ts 注册元数据即可自动出现在合集首页。'
                      : 'Add any new explainer under src/papers/<slug>/ and register its metadata entry in src/data/papers.ts.'}
                  </GlassDialogDescription>
                  <div className="min-h-0 overflow-y-auto rounded-2xl border border-black/10 bg-black/[0.04] p-3.5 font-mono-tech text-xs leading-relaxed text-slate-800 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200">
                    <div>paper-explainer/</div>
                    <div>├── src/components/liquid-glass/  # 36 WebGL2 kit files</div>
                    <div>├── src/data/papers.ts            # Catalog registry</div>
                    <div>└── src/papers/</div>
                    <div>    └── binary-nucleation-circuit/</div>
                    <div>        ├── data/thermochemistry.ts</div>
                    <div>        ├── engine/nucleationSolver.ts</div>
                    <div>        └── components/</div>
                  </div>
                  <GlassDialogFooter>
                    <GlassDialogClose variant="solid">
                      {lang === 'zh' ? '知道了' : 'Got it'}
                    </GlassDialogClose>
                  </GlassDialogFooter>
                </GlassDialogContent>
              </GlassDialog>

              <GlassButton
                asChild
                size="md"
                icon={<Github />}
                iconPosition="start"
              >
                <a
                  href="https://github.com/FelixJiashengFu/paper-explainer"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Repo
                </a>
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Filter & Search Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <GlassTabs<CategoryFilter>
          aria-label={lang === 'zh' ? '论文领域筛选' : 'Filter papers by field'}
          value={category}
          onValueChange={setCategory}
          options={[
            { value: 'all', label: lang === 'zh' ? `全部收录 (${PAPER_CATALOG.length})` : `All (${PAPER_CATALOG.length})` },
            {
              value: 'stat-mech',
              label: lang === 'zh' ? '统计力学与成核' : 'Stat. Mech. & Nucleation',
            },
          ]}
        />

        <GlassInput
          size="md"
          value={query}
          onValueChange={setQuery}
          start={<Search className="size-4 opacity-60" />}
          placeholder={lang === 'zh' ? '搜索标题、作者、DOI…' : 'Search title, authors, DOI…'}
          clearLabel={lang === 'zh' ? '清除搜索' : 'Clear search'}
          className="w-full sm:w-72"
        />
      </section>

      {/* Catalog Grid */}
      <section className="grid grid-cols-1 gap-6">
        {filtered.length === 0 ? (
          <GlassCard className="rounded-3xl p-8 text-center">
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
              blur={5}
              tint={isDark ? 0.56 : 0.76}
              className="relative rounded-[30px] p-6 sm:p-8"
            >
              <GlassBadge className="absolute -top-2.5 right-6 bg-amber-600 text-white">
                2026
              </GlassBadge>

              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-sky-800 dark:text-sky-300">
                    {paper.categoryLabel[lang]}
                  </span>
                  <span>·</span>
                  <span>{paper.date}</span>
                  <span>·</span>
                  <span>{paper.license}</span>
                </div>

                <div className="space-y-2">
                  <h2 className="font-editorial text-2xl leading-snug text-slate-950 sm:text-3xl dark:text-white">
                    {paper.title[lang]}
                  </h2>
                  {lang === 'zh' && (
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {paper.originalTitle}
                    </p>
                  )}
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">{paper.authors}</span> — {paper.affiliation[lang]}
                  </p>
                </div>

                <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {paper.summary[lang]}
                </p>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {paper.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-black/8 bg-white/45 px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <div className="font-mono-tech text-lg font-semibold text-slate-950 dark:text-white">
                        {m.value[lang]}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2 dark:text-slate-300">
                  {paper.highlights[lang].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4 dark:border-white/10">
                  <a
                    href={paper.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-slate-600 underline decoration-slate-400/50 underline-offset-4 hover:text-sky-700 dark:text-slate-400 dark:hover:text-sky-300"
                  >
                    DOI: {paper.doi}
                    <ExternalLink className="size-3.5" />
                  </a>

                  <div className="flex flex-wrap items-center gap-3">
                    <GlassButton
                      size="md"
                      icon={<ArrowUpRight />}
                      onClick={() => onOpenPaper(paper.slug)}
                    >
                      {lang === 'zh' ? '直接阅读' : 'Open Directly'}
                    </GlassButton>

                    <GlassActionButton
                      material="tinted"
                      size="md"
                      className="bg-sky-600 text-white"
                      pendingLabel={lang === 'zh' ? '折射展开中' : 'Opening'}
                      successLabel={lang === 'zh' ? '已进入' : 'Opened'}
                      sweep={{
                        change: () => openPaperWithSweep(paper.slug),
                        from: 'right',
                      }}
                      onAction={async () => {
                        await new Promise((r) => setTimeout(r, 260))
                      }}
                    >
                      {lang === 'zh' ? '液态转场进入精讲' : 'Enter Walkthrough'}
                    </GlassActionButton>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))
        )}
      </section>
    </main>
  )
}
