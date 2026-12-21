import type { Lang, PaperCatalogItem } from './paperTypes'

export interface CollectionChapter {
  id: string
  label: Record<Lang, string>
  title: Record<Lang, string>
  authors: string
  reference: string
  /** Optional pre-existing standalone walkthrough for this source. */
  relatedSlug?: string
}

export function chapterHref(slug: string, chapter?: string) {
  return `#/paper/${slug}${chapter ? '?chapter=' + encodeURIComponent(chapter) : ''}`
}

export function resolveReadingRoute(route: string, catalog: readonly PaperCatalogItem[]) {
  const [path, query] = route.split('?')
  const paper = catalog.find(({ slug }) => path === '/paper/' + slug)
  const id = new URLSearchParams(query).get('chapter')
  const chapter = paper?.chapters?.find((item) => item.id === id)
  return { paper, chapter }
}

export function filterCatalog(
  catalog: readonly PaperCatalogItem[],
  category: string,
  query: string,
  collectionsOnly: boolean,
) {
  const term = query.trim().toLowerCase()
    .replace(/^https?:\/\/(?:www\.)?arxiv\.org\/(?:abs|pdf)\//, '')
    .replace(/^10\.48550\/arxiv\./, '').replace(/\.pdf$/, '')
  return catalog.filter((paper) => {
    if (collectionsOnly && !paper.chapters?.length) return false
    if (category !== 'all' && paper.category !== category) return false
    if (!term) return true
    const fields = [
      paper.title.zh, paper.title.en, paper.originalTitle, paper.authors,
      paper.summary.zh, paper.summary.en, paper.doi, paper.venue, paper.slug,
      paper.categoryLabel.zh, paper.categoryLabel.en,
      ...(paper.chapters?.flatMap((c) => [
        c.id, c.relatedSlug ?? '', c.label.zh, c.label.en, c.title.zh, c.title.en, c.reference, c.authors,
      ]) ?? []),
    ]
    return fields.some((value) => value.toLowerCase().includes(term))
  })
}
