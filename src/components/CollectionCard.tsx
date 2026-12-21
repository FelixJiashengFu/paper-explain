import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react'
import { GlassButton } from '@/components/liquid-glass'
import { chapterHref } from '@/data/collections'
import type { Lang, PaperCatalogItem } from '@/data/paperTypes'

export function CollectionCard({ paper, lang }: { paper: PaperCatalogItem; lang: Lang }) {
  const zh = lang === 'zh'
  if (!paper.chapters) return null
  return (
    <article className="relative col-span-full grid items-center gap-6 overflow-hidden rounded-[28px] border border-teal-700/20 bg-linear-to-br from-teal-50 via-white to-sky-50 p-5 text-slate-950 shadow-lg shadow-slate-900/5 sm:p-8 lg:grid-cols-[1fr_0.95fr] lg:gap-10 dark:border-teal-200/20 dark:from-teal-950 dark:via-slate-950 dark:to-slate-900 dark:text-slate-100">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-200">
          <Layers className="size-4" />
          {zh ? `专题合集 · ${paper.chapters.length} 篇` : `Collection · ${paper.chapters.length} papers`}
          <span className="font-normal text-slate-600 dark:text-slate-300">{paper.categoryShortLabel?.[lang] ?? paper.categoryLabel[lang]}</span>
        </div>
        <h2 className="mt-3 text-2xl leading-snug font-semibold tracking-tight text-balance sm:text-3xl">
          <a className="hover:underline" href={chapterHref(paper.slug)}>{paper.title[lang]}</a>
        </h2>
        <p className="mt-3 mb-5 text-sm leading-6 text-slate-700 dark:text-slate-300">{paper.summary[lang]}</p>
        <GlassButton asChild material="tinted" className="bg-teal-800 text-white dark:bg-teal-700" icon={<ArrowRight />}>
          <a href={chapterHref(paper.slug)}>{zh ? '进入合集' : 'Open collection'}</a>
        </GlassButton>
      </div>
      <ol className="divide-y divide-teal-800/15 border-y border-teal-800/15 dark:divide-teal-100/20 dark:border-teal-100/20">
        {paper.chapters.map((chapter, index) => (
          <li key={chapter.id}>
            <a href={chapterHref(paper.slug, chapter.id)} className="group flex items-center gap-3 py-3 text-sm hover:text-teal-800 dark:hover:text-teal-200">
              <span className="font-mono-tech text-xs text-teal-700 dark:text-teal-300">{String(index + 1).padStart(2, '0')}</span>
              <span className="flex-1 font-medium">{chapter.label[lang]}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </li>
        ))}
      </ol>
    </article>
  )
}
